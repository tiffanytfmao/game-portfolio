import { useRef, useState } from 'react'
import { asset } from '../../utils/asset'
import Piggy from './Piggy'
import css from './Piggy.module.css'

export default function Desk() {
  const [evening, setEvening] = useState(false)
  const [pet, setPet] = useState(0)
  const dialog = useRef(null)
  function parallax(e) {
    if (e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--pan', (0.5 - (e.clientX-r.left)/r.width)*1.7 + '%')
  }
  return <>
    <div className={css.room} data-night={evening}
      onPointerMove={parallax} onPointerLeave={e=>e.currentTarget.style.removeProperty('--pan')}>
      <div className={css.scene}>
        <img className={css.backdrop} loading="lazy" src={asset('companion/day.webp')} alt="Piggy resting on Tiffany’s desk by the window" />
        <img className={css.dark} loading="lazy" src={asset('companion/night.webp')} alt="" />
        <div className={css.light} />
        <button type="button" className={css.friend} aria-label="Pet Piggy on the desk" onClick={()=>setPet(n=>n+1)}>
          <Piggy pet={pet} resting />
          {pet > 0 && <span key={pet} aria-hidden="true">♥</span>}
        </button>
        <button type="button" className={css.lamp} aria-label="Evening light" aria-pressed={evening}
          title={evening ? 'Let the sunshine in' : 'Turn on the desk lamp'} onClick={()=>setEvening(v=>!v)} />
        <button type="button" className={css.picture} aria-label="See Tiffany’s illustrated portrait"
          title="A little self-portrait" onClick={()=>dialog.current.showModal()} />
      </div>
    </div>
    <dialog ref={dialog} className={css.portrait} aria-label="Illustrated self-portrait"
      onClick={e=>{if (e.target===dialog.current) dialog.current.close()}}>
      <img loading="lazy" src={asset('portraits/portrait.png')} alt="An illustration of Tiffany Mao" />
      <p>me, but drawn</p>
      <button type="button" onClick={()=>dialog.current.close()} aria-label="Close portrait">×</button>
    </dialog>
  </>
}
