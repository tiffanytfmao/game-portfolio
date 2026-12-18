import { useRef, useState } from 'react'
import { scrollToId } from '../utils/scroll'
import { asset } from '../utils/asset'
import Piggy from '../components/Piggy/Piggy'
import styles from './Hero.module.css'

function PiggyCorner() {
  const [pets, setPets] = useState(0)
  return (
    <button className={styles.cat} aria-label="Pet Piggy" onClick={() => setPets(n => n + 1)}>
      <Piggy pet={pets} resting />
      {pets > 0 && (
        <span key={pets} className={styles.heart} aria-hidden="true">
          {pets % 5 ? '♡' : '♡ ♥ ♡'}
        </span>
      )}
    </button>
  )
}

export default function Hero() {
  const [lit, setLit] = useState(false)
  const portrait = useRef(null)
  function follow(e) {
    if (e.pointerType !== 'mouse') return
    const x = (e.clientX / e.currentTarget.clientWidth - .5) * -.85
    e.currentTarget.style.setProperty('--shift', x + '%')
  }
  function showWork() {
    document.querySelector('#work button')?.focus({ preventScroll: true })
    scrollToId('work')
  }
  return (
    <section id="hero" className={styles.hero} data-lit={lit}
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
        <button className={styles.work} onClick={showWork}>Selected Work <span aria-hidden="true">↓</span></button>
      </div>
      <div className={styles.objects}>
        <img className={styles.garden} src={asset('companion/garden.webp')} alt="" />
        <img className={styles.sweets} src={asset('companion/sweets.webp')} alt="" />
        <PiggyCorner />
        <div className={styles.desk}>
          <img src={asset('companion/lamp.webp')} alt="" />
          <img className={styles.glow} src={asset('companion/glow.webp')} alt="" />
          <button className={styles.lamp} aria-label="Desk lamp" aria-pressed={lit}
            onClick={() => setLit(v => !v)} />
        </div>
        <button className={styles.art} aria-label="Open sketchbook" onClick={() => portrait.current.showModal()}>
          <img src={asset('companion/drawing.webp')} alt="" />
        </button>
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
