import * as T from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { asset } from '../../utils/asset'

const clamp = T.MathUtils.clamp
const smooth = v => T.MathUtils.smoothstep(v, 0, 1)
let model
// Reproject the painted eye layers onto the cheek ellipsoid while blinking.
function eyeLayer(mesh) {
  mesh.geometry = mesh.geometry.clone()
  const p = mesh.geometry.attributes.position
  const base = p.array.slice()
  const gaze = mesh.name.startsWith('Gaze')
  const surface = (x,y) => .93 * Math.sqrt(Math.max(0, 1 - (x/1.23)**2 - (y/.89)**2))
  return (open, dx, dy) => {
    for (let i=0; i<p.count; i++) {
      const a = base[i*3], b = base[i*3+1]
      const x = a + (gaze ? dx*.022 : 0)
      const y = .075 + (b-.075 + (gaze ? dy*.024 : 0))*open + (1-open)*.052*Math.cos((Math.abs(x)-.478)*5)
      p.setXYZ(i,x,y,base[i*3+2]+surface(x,y)-surface(a,b))
    }
    p.needsUpdate = true
  }
}

export async function mount(host, resting) {
  model ??= new GLTFLoader().loadAsync(asset('companion/piggy.glb'))
  const root = (await model).scene.clone()
  const sit = root.getObjectByName('Sitting')
  const loaf = root.getObjectByName('Loaf')
  const head = sit.children.find(o=>o.name.startsWith('Head'))
  loaf.children.find(o=>o.name.startsWith('Head')).visible = false
  root.add(head)
  const ears = head.children.filter(o=>o.name.startsWith('Ear') && !o.isMesh)
  const eyes = head.children.filter(o=>/^(Eye|Gaze)/.test(o.name))
  const paint = eyes.map(eyeLayer)
  const tail = sit.children.find(o=>o.name.startsWith('Tail'))
  const scene = new T.Scene()
  const camera = new T.OrthographicCamera(-2.35,2.35,2.35,-2.35,.1,40)
  camera.position.set(0,resting ? 7.103 : 3.4,16)
  camera.lookAt(0,1.93,0)
  const key = new T.DirectionalLight(0xfffaf6,resting ? 1.9 : 2.25)
  key.position.set(-2,5,4)
  scene.add(root, new T.HemisphereLight(0xfffaf6,0xe5cac2,1.64), key)
  const renderer = new T.WebGLRenderer({ alpha:true, antialias:true })
  renderer.setSize(resting ? 560 : 360,resting ? 560 : 360,false)
  host.append(renderer.domElement)
  let raf, running=false, last=0, age=0, touched=-20, idle=0
  let x=0, y=0, tx=0, ty=0, near=0, fold=resting?1:0
  const pointer = e => {
    if (!running) return
    const r = host.getBoundingClientRect()
    const dx=e.clientX-r.left-r.width/2, dy=r.top+r.height/2-e.clientY
    tx=clamp(dx/340,-1,1)
    ty=clamp(dy/290,-1,1)
    near=1-smooth(Math.hypot(dx,dy)/190)
    if (!resting || near > .55) idle=0
  }
  const pet = () => { touched=age;idle=0 }
  function frame(now) {
    if (now !== last && now-last < 1000/40) {
      raf=requestAnimationFrame(frame)
      return
    }
    const dt=Math.min(.18,(now-last)/1000)
    last=now

    age+=dt
    idle+=dt
    const since=age-touched
    const joy=Math.sin(Math.PI*clamp(since/.95,0,1))
    const target=resting ? 1 : Number(idle>12)
    fold=clamp(fold+dt*(target?1:-1)*1.5,0,1)
    const f=smooth(fold)
    const blink=Math.max(0,1-Math.abs(age%4.3-3.9)/.13)
    const sleepy=f*smooth((idle-(resting ? 9 : 12))/1.2)
    const open=1-.93*Math.max(sleepy,blink,1-smooth(age/.52),smooth(joy*1.55))
    const ease=1-Math.exp(-dt*5)
    x+=(tx-x)*ease
    y+=(ty-y)*ease
    const breath=.024*Math.sin(age*2.35)
    head.position.set(-.205+.025*f,2.35-1.106*f+breath+.09*joy,.12+.44*f)
    head.rotation.set(-.20*y+.13*sleepy,.31*x,-.224+.259*f+(resting ? .24 : .10)*joy+.04*Math.sin(age*1.1))
    for(const draw of paint) draw(open,tx,ty)
    ears.forEach(e=>{e.rotation.z=Math.sign(e.position.x)*(-.18+.10*near-.14*joy+.05*Math.sin(age*9)*blink)})
    // Pivot the sweep around the base where the curved tail meets the hip.
    const angle=.13*Math.sin(age*1.9)+.08*joy
    tail.rotation.z=angle
    tail.position.set(.79-.79*Math.cos(angle)+.43*Math.sin(angle),.43-.79*Math.sin(angle)-.43*Math.cos(angle),0)
    sit.visible=f<.58
    loaf.visible=!sit.visible
    sit.scale.set(1+.32*f,1-.55*f+breath*.35,1)
    loaf.scale.set(.66+.34*f,1+.4*(1-f)+breath*.5,1)
    renderer.render(scene,camera)
    raf=requestAnimationFrame(frame)
  }
  function run(on) {
    if(running===on)return
    running=on
    if(on) {
      window.addEventListener('pointermove',pointer)
      last=performance.now()
      frame(last)
    } else {
      window.removeEventListener('pointermove',pointer)
      cancelAnimationFrame(raf)
    }
  }
  return { run, pet, dispose(){
    run(false)
    eyes.forEach(o=>o.geometry.dispose())
    renderer.domElement.remove()
    renderer.dispose()
  }}
}
