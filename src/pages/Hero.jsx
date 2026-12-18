import { useLayoutEffect, useRef, useState, useCallback } from 'react'
import { useScrollProgress } from '../hooks/useScrollProgress'

import CatSprite from '../components/CatSprite/CatSprite'
import { asset } from '../utils/asset'
import styles from './Hero.module.css'

const HEADLINE_1 = 'I design digital products, games,'
const HEADLINE_2 = 'and experiences built for '
const CHAR_DELAY = 32

// Scroll distance over which the hero blurs out, re-read on every update so
// a resize cannot leave a stale value behind.
const HERO_FADE_DISTANCE = () => window.innerHeight * 0.8

// Kept short — the message sits above the cat in a narrow pixel font, so
// anything past ~30 characters starts wrapping into a tall stack.
const STAGE_MESSAGES = [
  "Piggy seems interested in you.",
  "Piggy wants more pets, please.",
  "Piggy is very happy!",
  "Piggy loves you.",
]

function useTypewriter(text, triggerKey, delayMs = 500, onComplete, holdMs = 900) {
  const [count, setCount]           = useState(0)
  const [showCursor, setShowCursor] = useState(false)
  const timerRef = useRef(null)
  const rafRef = useRef(null)

  // Layout effect, not a plain effect: a new trigger changes `text` during
  // render, so resetting `count` in a post-paint effect would let the browser
  // paint one frame of the *new* message revealed to the *old* count — a
  // visible flash of pre-typed text when the cat is petted again mid-message.
  useLayoutEffect(() => {
    if (!triggerKey) return
    clearTimeout(timerRef.current)
    cancelAnimationFrame(rafRef.current)
    setCount(0)
    setShowCursor(false)

    timerRef.current = setTimeout(() => {
      setShowCursor(true)
      let elapsed = 0
      let last = null

      const frame = (now) => {
        // Only accumulate time while the tab is actually visible, so
        // returning to a backgrounded tab resumes smoothly instead of
        // jumping straight to the end. Skip accumulation on the very first
        // frame — `last` would otherwise be the time the timer fired, not
        // the time the browser actually got around to painting, and any
        // gap between those two (scheduling delay, main-thread work) would
        // get counted as already-elapsed typing time.
        if (last !== null && !document.hidden) elapsed += now - last
        last = now

        const i = Math.min(text.length, Math.floor(elapsed / CHAR_DELAY) + 1)
        setCount(i)

        if (i < text.length) {
          rafRef.current = requestAnimationFrame(frame)
        } else {
          timerRef.current = setTimeout(() => {
            setShowCursor(false)
            onComplete?.()
          }, holdMs)
        }
      }
      rafRef.current = requestAnimationFrame(frame)
    }, delayMs)

    return () => {
      clearTimeout(timerRef.current)
      cancelAnimationFrame(rafRef.current)
    }
  }, [triggerKey]) // eslint-disable-line react-hooks/exhaustive-deps

  return [count, showCursor]
}

// Renders the full text up front (so line-wrapping is computed once and
// never reflows mid-animation) and reveals characters via opacity instead
// of growing the string, which avoids the layout jitter that comes from
// the browser re-wrapping lines as partial words change width.
function TypedText({ text, count, showCursor }) {
  const nodes = []
  for (let idx = 0; idx <= text.length; idx++) {
    if (showCursor && idx === count) {
      nodes.push(<span key={`cursor-${idx}`} className={styles.cursor} aria-hidden="true" />)
    }
    if (idx < text.length) {
      nodes.push(
        <span key={idx} style={{ opacity: idx < count ? 1 : 0 }} aria-hidden="true">
          {text[idx]}
        </span>
      )
    }
  }
  return nodes
}

export default function Hero() {
  const ref = useRef(null)
  // One viewport of scroll takes the hero from sharp to fully receded.
  useScrollProgress(ref, HERO_FADE_DISTANCE)

  // ── Pet mini-game ──
  const [hasPetted, setHasPetted]   = useState(false)
  const [burstCount, setBurstCount] = useState(0)
  const [msgFading, setMsgFading]   = useState(false)
  const fadeTimerRef = useRef(null)

  useLayoutEffect(() => () => clearTimeout(fadeTimerRef.current), [])

  const stageMsg = burstCount > 0 ? STAGE_MESSAGES[(burstCount - 1) % STAGE_MESSAGES.length] : ''

  const handleFirstPet = useCallback(() => setHasPetted(true), [])

  const handleBurst = useCallback(() => {
    clearTimeout(fadeTimerRef.current)
    setMsgFading(false)
    setBurstCount(prev => prev + 1)
  }, [])

  const handleMsgComplete = useCallback(() => {
    fadeTimerRef.current = setTimeout(() => setMsgFading(true), 2000)
  }, [])

  const [stageCount, showStageCursor] = useTypewriter(stageMsg, burstCount, 200, handleMsgComplete)

  return (
    <section id="hero" className={styles.hero} ref={ref}>
      <div className={styles.inner}>

        <p className={styles.greeting}>
          Hi, I'm Tiffany <span className={styles.greetingMark}>:)</span>
        </p>

        <h1 className={styles.headline} aria-label={`${HEADLINE_1} ${HEADLINE_2}play.`}>
          <span className={styles.headlineLine}>
            {HEADLINE_1}
          </span>
          <span className={styles.headlineLine}>
            {HEADLINE_2}
            <span className={styles.playWord}>play</span>
            <span className={styles.playStop}>.</span>
          </span>
        </h1>

        <p className={styles.bioText}>
          Product designer turning complex systems into experiences that feel simple, human, playful, and accessible.
        </p>

        {/* ── Credential row ── */}
        <div className={styles.credRow}>
          {/* Each logo sits in a .credCompany with its name so a wrap can only
              fall between companies, never between a mark and its label. The
              marks are decorative (alt="") because the name is right there. */}
          <span className={styles.credGroup}>
            <span className={styles.credLabel}>Designer @</span>
            <span className={styles.credCompany}>
              <img src={asset('other assets/astrocade-logo.svg')} alt="" className={styles.credLogo} />
              <span className={styles.credLabel}>Astrocade</span>
            </span>
          </span>
          <span className={styles.credDivider} aria-hidden="true" />
          <span className={`${styles.credGroup} ${styles.credGroupPrev}`}>
            <span className={styles.credLabel}>Prev. Engineer @</span>
            <span className={styles.credCompany}>
              <img src={asset('other assets/Meta_Platforms_Inc._logo_(cropped).svg.png')} alt="" className={styles.credLogo} />
              <span className={styles.credLabel}>Meta</span>
            </span>
            <span className={styles.credCompany}>
              <span className={styles.credCocoon} aria-hidden="true" />
              <span className={styles.credLabel}>Cocoon</span>
            </span>
            <span className={styles.credCompany}>
              <img src={asset('other assets/SUSELogo.png')} alt="" className={styles.credLogo} />
              <span className={styles.credLabel}>SUSE</span>
            </span>
          </span>
          <span className={styles.credDivider} aria-hidden="true" />
          <span className={styles.credGroup}>
            <span className={styles.credLabel}>MDes @ UC Berkeley</span>
          </span>
        </div>


      </div>

        <div className={styles.catWrap}>
          <div className={styles.catPromptArea}>
            <CatSprite
              variant="companion"
              size="md"
              onFirstPet={handleFirstPet}
              onBurst={handleBurst}
            />
            <div className={`${styles.petPrompt} ${hasPetted ? styles.petPromptHidden : ''}`}>
              <img src={asset('other assets/arrow.svg')} alt="" className={styles.petArrow} />
              <span className={styles.petLabel}>Pet me?</span>
            </div>
          </div>

          {burstCount > 0 && (
            <p
              className={`${styles.stageMsg} ${msgFading ? styles.stageMsgFading : ''}`}
              aria-live="polite"
              aria-label={stageMsg}
            >
              <TypedText text={stageMsg} count={stageCount} showCursor={showStageCursor} />
            </p>
          )}
        </div>
    </section>
  )
}
