import { useState, useEffect, useRef } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { playNavClick } from '../../sounds/AudioManager'
import styles from './Nav.module.css'
import StatusPill from '../StatusPill/StatusPill'
import { scrollToId, scrollToTop } from '../../utils/scroll'

const TABS = [
  { id: 'home',       label: 'Home' },
  { id: 'work',       label: 'Work' },
  { id: 'about',      label: 'About' },
  { id: 'playground', label: 'Playground' },
  { id: 'resume',     label: 'Resume' },
]

// A plain padlock for password-protected case studies. The words reach
// screen readers; sighted readers get the icon alone.
const LockIcon = () => (
  <>
    <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ marginLeft: 6, flexShrink: 0, verticalAlign: '-1px' }}>
      <rect x="3" y="7" width="10" height="7" rx="1.5" />
      <path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2" />
    </svg>
    <span style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)' }}> (password required)</span>
  </>
)

// Grouped by discipline so the dropdown reads as a small site map rather than
// a flat list. Each project sits under its primary category.
const WORK_GROUPS = [
  {
    label: 'UI/UX',
    projects: [
      { id: 'cocoon',       label: 'Cocoon', star: true },
      { id: 'astrocade-creation', label: 'Astrocade', locked: true },
    ],
  },
  {
    label: 'Games',
    projects: [
      { id: 'hideandsqueak', label: 'Hide & Squeak', star: true },
      { id: 'wonder', label: 'Wonder Workshop', star: true },
      { id: 'ruffnauts', label: 'Ruffnauts' },
      { id: 'graft',  label: 'Graft!' },
    ],
  },
  {
    label: 'Physical-Digital',
    projects: [
      { id: 'berky',   label: 'Berky the Worm' },
      { id: 'nudge',   label: 'Nudge' },
      { id: 'palbits', label: 'Palbits' },
    ],
  },
]

// Same 6-petal flower as the cursor, in ink rather than pink. Marks the
// tab you are currently on.
const FlowerMark = () => <span className={styles.flower} aria-hidden="true" />

// The bold width is reserved by a hidden copy stacked in the same grid
// cell, so the hover weight change cannot shift the tabs beside it.
const TabLabel = ({ children }) => (
  <span className={styles.labelStack} data-label={children}>
    <span className={styles.labelText}>{children}</span>
  </span>
)

export default function Nav({ muted, onToggleMute, dark, onToggleTheme }) {
  const [active, setActive] = useState('home')
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const isHome = location.pathname === '/'
  const hamburgerRef = useRef(null)

  // Escape closes the mobile panel and puts focus back on the control that
  // opened it, so keyboard users are not stranded at the top of the page.
  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setMenuOpen(false)
        hamburgerRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!isHome) return
    const onScroll = () => {
      for (const t of [...TABS].reverse()) {
        if (t.id === 'home') continue
        const el = document.getElementById(t.id)
        if (el && el.getBoundingClientRect().top <= 120) {
          setActive(t.id)
          return
        }
      }
      setActive('home')
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [isHome])

  function scrollTo(id) {
    playNavClick()
    setActive(id)
    setMenuOpen(false)
    if (isHome) {
      if (id === 'home') {
        scrollToTop()
      } else {
        scrollToId(id)
      }
    } else {
      // Navigate home first, then scroll to the target section
      navigate('/')
      if (id !== 'home') {
        setTimeout(() => {
          scrollToId(id)
        }, 120)
      }
    }
  }

  function handleLogoClick() {
    playNavClick()
    if (isHome) {
      scrollToTop()
    } else {
      navigate('/')
    }
  }

  return (
    <>
      <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`} aria-label="Main">
        {/* Logo */}
        <button className={styles.logo} onClick={handleLogoClick} aria-label="Tiffany Mao — back to top">
          <img src={`${import.meta.env.BASE_URL}images/icon.svg`} alt="" className={styles.logoImg} />
        </button>

        {/* Sits with the mark rather than in the tab row: it is a status,
            not a destination. */}
        <StatusPill className={styles.statusPill} />

        {/* Tabs (desktop) */}
        <ul className={styles.tabs} role="list">
          {TABS.map(t => (
            <li key={t.id} className={t.id === 'work' ? styles.workWrap : ''}>
              {t.id === 'work' ? (
                <div className={styles.dropdownWrap}>
                  <button
                    className={`${styles.tab} ${active === 'work' && isHome ? styles.tabActive : ''}`}
                    onClick={() => scrollTo('work')}
                    aria-current={active === 'work' && isHome ? 'page' : undefined}
                  >
                    {active === 'work' && isHome && <FlowerMark />}
                    <TabLabel>Work</TabLabel>
                  </button>
                  <div className={styles.dropdown}>
                    <div className={styles.dropdownInner}>
                      {WORK_GROUPS.map(group => (
                        <div key={group.label} className={styles.dropdownGroup}>
                          <span className={styles.dropdownGroupLabel} id={`nav-group-${group.label.replace(/\W/g, '')}`}>
                            {group.label}
                          </span>
                          <ul
                            className={styles.dropdownList}
                            aria-labelledby={`nav-group-${group.label.replace(/\W/g, '')}`}
                          >
                            {group.projects.map(p => (
                              <li key={p.id}>
                                <Link
                                  to={`/projects/${p.id}`}
                                  className={styles.dropdownItem}
                                  onClick={playNavClick}
                                >
                                  {p.label}
                                  {p.star && <span className={styles.dropStar} aria-hidden="true">★</span>}
                                  {p.locked && <LockIcon />}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <button
                  className={`${styles.tab} ${active === t.id && isHome ? styles.tabActive : ''}`}
                  onClick={() => scrollTo(t.id)}
                  aria-current={active === t.id && isHome ? 'page' : undefined}
                >
                  {active === t.id && isHome && <FlowerMark />}
                  <TabLabel>{t.label}</TabLabel>
                </button>
              )}
            </li>
          ))}
        </ul>

        {/* Icon links + hamburger */}
        <div className={styles.right}>
          <div className={styles.settings} role="group" aria-label="Appearance and sound">
            <button type="button" aria-label="Dark mode" aria-pressed={dark}
              title={dark ? 'Switch to light mode' : 'Switch to dark mode'} onClick={onToggleTheme}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                {dark ? <><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/></> :
                  <path d="M20.8 13.4A9 9 0 0 1 10.6 3.2a9 9 0 1 0 10.2 10.2Z"/>}
              </svg>
            </button>
            <button type="button" aria-label={muted ? 'Unmute sounds' : 'Mute sounds'}
              title={muted ? 'Unmute sounds' : 'Mute sounds'} onClick={onToggleMute}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 9h4l5-4v14l-5-4H3Z"/>
                <path d={muted ? 'm16 10 5 5m0-5-5 5' : 'M16 9q3 3 0 6m3-9q6 6 0 12'}/>
              </svg>
            </button>
          </div>
          <a
            className={styles.iconBtn}
            href="mailto:tiffanytfmao@berkeley.edu"
            aria-label="Email"
            title="Email"
          >
            <EmailIcon />
          </a>
          <a
            className={styles.iconBtn}
            href="https://www.linkedin.com/in/tiffanytfmao"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <LinkedInIcon />
          </a>
          <button
            ref={hamburgerRef}
            className={styles.hamburger}
            onClick={() => setMenuOpen(o => !o)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            <span className={menuOpen ? styles.burgerOpen : ''} />
            <span className={menuOpen ? styles.burgerOpen : ''} />
            <span className={menuOpen ? styles.burgerOpen : ''} />
          </button>
        </div>
      </nav>

      {/* Mobile slide-in panel */}
      <div
        id="mobile-menu"
        className={`${styles.mobileMenu} ${menuOpen ? styles.mobileMenuOpen : ''}`}
        {...(menuOpen ? {} : { inert: '' })}
      >
        <ul role="list">
          {TABS.map(t => (
            <li key={t.id}>
              <button
                className={`${styles.mobileTab} ${active === t.id && isHome ? styles.mobileTabActive : ''}`}
                onClick={() => scrollTo(t.id)}
                aria-current={active === t.id && isHome ? 'page' : undefined}
              >
                {active === t.id && isHome && <FlowerMark />}
                {t.label}
              </button>
            </li>
          ))}
          {WORK_GROUPS.map(group => (
            <li key={group.label} className={styles.mobileProjectGroup}>
              <span className={styles.mobileGroupLabel}>{group.label}</span>
              {group.projects.map(p => (
                <Link
                  key={p.id}
                  to={`/projects/${p.id}`}
                  className={styles.mobileProjectItem}
                  onClick={() => { playNavClick(); setMenuOpen(false) }}
                >
                  <span className={styles.mobileTabDiamond} aria-hidden="true">◆</span>
                  {p.label}
                  {p.star && <span className={styles.dropStar} aria-hidden="true">★</span>}
                                  {p.locked && <LockIcon />}
                </Link>
              ))}
            </li>
          ))}
        </ul>
        <div className={styles.mobileLinks}>
          <a href="mailto:tiffanytfmao@berkeley.edu" className={styles.iconBtn}>
            <EmailIcon /> tiffanytfmao@berkeley.edu
          </a>
        </div>
      </div>
      {menuOpen && <div className={styles.overlay} onClick={() => setMenuOpen(false)} aria-hidden="true" />}
    </>
  )
}

function EmailIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  )
}

function LinkedInIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
      <rect x="2" y="9" width="4" height="12"/>
      <circle cx="4" cy="4" r="2"/>
    </svg>
  )
}
