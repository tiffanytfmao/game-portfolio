import { useRef, useState } from 'react'
import { scrollToId } from '../utils/scroll'
import { asset } from '../utils/asset'
import styles from './Hero.module.css'

function Room({ light }) {
  const image = (prefix='') => asset('companion/' + prefix + light + '.webp')
  return <picture className={styles[light]}>
    <source media="(max-aspect-ratio: 3/5), (max-width: 480px)" srcSet={image('mobile-')} />
    <source media="(max-aspect-ratio: 3/2), (max-width: 900px)" srcSet={image('square-')} />
    <img src={image()} alt="" fetchPriority={light === 'sunlit' ? 'high' : 'low'} />
  </picture>
}

export default function Hero() {
  const [night, setNight] = useState(false)
  const portrait = useRef(null)
  function follow(e) {
    if (e.pointerType !== 'mouse') return
    const x = (e.clientX / e.currentTarget.clientWidth - .5) * -.85
    e.currentTarget.style.setProperty('--shift', x + '%')
  }
  function visit(id, target) {
    document.querySelector(target)?.focus({ preventScroll: true })
    scrollToId(id)
  }
  return (
    <section id="hero" className={styles.hero} data-evening={night}
      onPointerMove={follow} onPointerLeave={e=>e.currentTarget.style.removeProperty('--shift')}>
      <div className={styles.intro}>
        <p className={styles.greeting}>Hi, I’m Tiffany :)</p>
        <h1>I design digital products, games, and experiences built for <em>play.</em></h1>
        <p className={styles.bio}>Product designer turning complex systems into experiences that feel simple, human, playful, and accessible.</p>
        <div className={styles.credits}>
          <span>Designer @ <img src={asset('other assets/astrocade-logo.svg')} alt="" /> Astrocade</span>
          <span>Prev. Engineer @ Meta, Cocoon &amp; SUSE</span>
          <span>MDes @ UC Berkeley</span>
        </div>
        <button className={styles.work} onClick={()=>visit('work', '#work button')}>Selected Work <span aria-hidden="true">↓</span></button>
      </div>
      <div className={styles.objects}>
        <Room light="sunlit" />
        <Room light="moonlit" />
        <button className={styles.cat} onClick={()=>visit('about', '#piggy button')}><span>Pet Piggy</span></button>
        <button className={styles.lamp} aria-label="Evening light" aria-pressed={night} onClick={()=>setNight(v=>!v)}>
        <span>{night ? 'Daylight' : 'Lights on'}</span>
      </button>
        <button className={styles.art} onClick={()=>portrait.current.showModal()}><span>Sketchbook</span></button>
      </div>
      <dialog ref={portrait} className={styles.portrait} aria-label="My drawings"
        onClick={e=>{if(e.target===portrait.current) portrait.current.close()}}>
        <div><img src={asset('cat/idle-small.png')} alt="My drawing of Piggy" />
        <img src={asset('portraits/portrait.png')} alt="My illustrated self-portrait" /></div>
        <p>Piggy &amp; me</p>
        <button onClick={()=>portrait.current.close()} aria-label="Close sketchbook">×</button>
      </dialog>
    </section>
  )
}
