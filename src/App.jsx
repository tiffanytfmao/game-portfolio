import { useState, useEffect, useRef, useCallback } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import ReactGA from 'react-ga4'
import { scrollToTop } from './utils/scroll'

/* A client-side route change moves the scroll position but not the
   keyboard focus or the screen reader's cursor, so without this a
   navigation is silent: focus stays on the link that was just clicked,
   which now belongs to a page that no longer exists. Sending focus to
   the main landmark makes the new page the starting point, and the live
   region says which page it is. */
function RouteChange({ mainRef }) {
  const { pathname } = useLocation()
  const [announcement, setAnnouncement] = useState('')
  const isFirstRender = useRef(true)

  useEffect(() => {
    // Immediate, not animated: a route change should start at the top, not
    // scroll there. Goes through the helper so Lenis's internal position
    // stays in sync with the document's.
    scrollToTop({ immediate: true })

    // Skip the initial mount — the page was not navigated to, it was loaded.
    // ReactGA.initialize in main.jsx already sent the page view for the load,
    // so sending another here would count the first page twice.
    if (isFirstRender.current) {
      isFirstRender.current = false
      return
    }

    ReactGA.send({ hitType: 'pageview', page: pathname })

    mainRef.current?.focus({ preventScroll: true })
    // Read the title after the new route has set it.
    const t = setTimeout(() => setAnnouncement(document.title), 100)
    return () => clearTimeout(t)
  }, [pathname, mainRef])

  return (
    <div className="visually-hidden" role="status" aria-live="polite">
      {announcement}
    </div>
  )
}
import LoadingScreen from './components/LoadingScreen/LoadingScreen'
import Nav from './components/Nav/Nav'
import PawTrail from './components/PawTrail/PawTrail'
import { useSmoothScroll } from './hooks/useSmoothScroll'
import Hero from './pages/Hero'
import Work from './pages/Work'
import About from './pages/About'
import Playground from './pages/Playground'
import Resume from './pages/Resume'
import Contact from './pages/Contact'
import ProjectCaseStudy from './pages/projects/ProjectCaseStudy'
import { playLoadComplete, getMuted, toggleMute } from './sounds/AudioManager'
import styles from './App.module.css'

// Keep the homepage intro, but let direct project and filter links open immediately.
let hasLoaded = location.pathname !== '/' || Boolean(location.search || location.hash) ||
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

export default function App() {
  // Two flags, not one: the pill starts flying to the nav before the loader
  // is finished, and the page has to be visible underneath it while it does.
  const [booting, setBooting] = useState(!hasLoaded)
  const [revealed, setRevealed] = useState(hasLoaded)
  const [muted, setMutedState] = useState(getMuted())
  const cursorRef = useRef(null)
  const mainRef = useRef(null)

  useSmoothScroll()

  useEffect(() => {
    const el = cursorRef.current
    if (!el) return
    // The flower cursor is hidden by CSS under reduced motion and on coarse
    // pointers; no need to keep tracking it there.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const move = (e) => {
      el.style.left = `${e.clientX}px`
      el.style.top  = `${e.clientY}px`
    }
    window.addEventListener('mousemove', move)
    return () => window.removeEventListener('mousemove', move)
  }, [])

  useEffect(() => {
    // Purely decorative motion. Nothing here conveys information, so under
    // prefers-reduced-motion the whole effect sits out rather than running
    // faster.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let lastSparkle = 0
    const COLORS = ['#E58BA4', '#C0416A', '#F6D4DD', '#C4798A', '#FDF2F5']

    const spawnSparkle = (x, y) => {
      const now = Date.now()
      if (now - lastSparkle < 80) return
      lastSparkle = now

      for (let i = 0; i < 4; i++) {
        const el = document.createElement('div')
        el.className = 'cursor-sparkle'
        const angle = Math.random() * Math.PI * 2
        const dist = 10 + Math.random() * 18
        el.style.left = `${x}px`
        el.style.top = `${y}px`
        el.style.setProperty('--dx', `${Math.cos(angle) * dist}px`)
        el.style.setProperty('--dy', `${Math.sin(angle) * dist}px`)
        el.style.background = COLORS[Math.floor(Math.random() * COLORS.length)]
        const size = 4 + Math.random() * 4
        el.style.width = `${size}px`
        el.style.height = `${size}px`
        el.style.animationDuration = `${0.4 + Math.random() * 0.25}s`
        document.body.appendChild(el)
        setTimeout(() => el.remove(), 700)
      }
    }

    const handleMouseMove = (e) => {
      // Synthetic events can carry a non-element target (window, document),
      // which has no closest().
      const interactive = e.target?.closest?.('a, button, [role="button"], [role="tab"], input, select')
      cursorRef.current?.classList.toggle('hovering', !!interactive)
      if (interactive) {
        spawnSparkle(e.clientX, e.clientY)
      }
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  const handleReveal = useCallback(() => {
    hasLoaded = true
    setRevealed(true)
    playLoadComplete()
  }, [])

  const handleDone = useCallback(() => setBooting(false), [])

  return (
    <>
      <div id="cursor" ref={cursorRef} aria-hidden="true" />
      <PawTrail />

      {booting && <LoadingScreen onReveal={handleReveal} onDone={handleDone} />}

      <div
        className={`${styles.site} ${revealed ? styles.visible : styles.hidden}`}
        {...(revealed ? {} : { inert: '' })}
      >
        <a className="skip-link" href="#main-content">Skip to main content</a>

        <Nav muted={muted} onToggleMute={() => setMutedState(toggleMute())} />

        <button
          className={styles.muteBtn}
          onClick={() => setMutedState(toggleMute())}
          aria-label={muted ? 'Unmute sounds' : 'Mute sounds'}
        >
          {muted ? '🔇' : '🔊'}
        </button>

        <RouteChange mainRef={mainRef} />
        <main id="main-content" ref={mainRef} tabIndex={-1}>
          <Routes>
            <Route path="/" element={
              <>
                <Hero active={revealed} />
                <Work />
                <About />
                <Playground />
                <Resume />
                <Contact />
              </>
            } />
            <Route path="/projects/:id" element={<ProjectCaseStudy />} />
            {/* Any other path used to render an empty <main>. */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </>
  )
}
