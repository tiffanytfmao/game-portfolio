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

export default function Hero({ dark, onToggleTheme }) {
  const portrait = useRef(null)
  function showWork() {
    document.querySelector('#work button')?.focus({ preventScroll: true })
    scrollToId('work')
  }
  return (
    <section id="hero" className={styles.hero} data-lit={dark}>
      <div className={styles.intro}>
        <p className={styles.greeting}>Hi, I’m Tiffany <span className={styles.greetingMark}>:)</span></p>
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
        <picture className={styles.table}>
          <source media="(max-width: 600px), (max-aspect-ratio: 4/5)" srcSet={asset('companion/mini.webp')} />
          <img src={asset('companion/table.webp')} alt="" />
        </picture>
        <picture className={styles.glow}>
          <source media="(max-width: 600px), (max-aspect-ratio: 4/5)" srcSet={asset('companion/mini-lit.webp')} />
          <img src={asset('companion/table-lit.webp')} alt="" />
        </picture>
        <img className={styles.headset} src={asset('companion/headset.webp')} alt="" />
        <PiggyCorner />
        <button className={styles.lamp} aria-label="Desk lamp — dark mode" aria-pressed={dark}
          onClick={onToggleTheme} />
        <button className={styles.art} aria-label="Open sketchbook" onClick={() => portrait.current.showModal()} />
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
