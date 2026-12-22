import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { asset } from '../../utils/asset'
import { playCardHover } from '../../sounds/AudioManager'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import styles from './NextCaseStudy.module.css'

// Order drives the "next case study" sequence (wraps around at the end).
// Keep the public sequence free of password gates.
const PROJECTS = [
  {
    id: 'hideandsqueak',
    title: 'Hide & Squeak',
    description: 'Hide & Squeak is a cooperative game designed to support communication between deaf, hard of hearing, and hearing players through its core mechanics.',
    tags: ['Game Design', 'Accessibility', 'Research'],
    accent: '#6B5B95',
    accentLight: '#E6E0F0',
    image: asset('hide and squeak assets/thumb.jpg'),
  },
  {
    id: 'wonder',
    title: 'Wonder Workshop',
    description: 'I designed a cozy game for children about making things by hand.',
    tags: ['Game Design', 'UX/UI', 'Research'],
    accent: '#7AAFC2',
    accentLight: '#C4DFE3',
    video: asset('wonder workshop assets/gameplay video 2.mp4'),
  },
  {
    id: 'ruffnauts',
    title: 'Ruffnauts',
    description: 'Ten players, ten pets, and a boss. How much can you put above everyone’s head before you lose sight of the game?',
    tags: ['Game UI', 'Social VR', 'Design Systems'],
    image: asset('ruffnauts/thumbnail.png'),
    accent: '#6753BB',
    accentLight: '#E5E0FF',
  },
  {
    id: 'graft',
    title: 'Graft!',
    description: 'I designed the UI and UX for a cozy game about grafting plants that we made at a game jam.',
    tags: ['Game Design', 'UX/UI', 'Unity'],
    accent: '#5E8C4E',
    accentLight: '#DCEAD2',
    image: asset('graft assets/title-menu.png'),
  },
  {
    id: 'berky',
    title: 'Berky the Worm',
    description: 'Berky the Worm is a public play structure and organic waste drop-off for Berkeley. I designed its app.',
    tags: ['UX/UI', 'Physical-Digital', 'Sustainability'],
    accent: '#8B9B5A',
    accentLight: '#D4DEAD',
    video: asset('berky assets/berky thumbnail.mov'),
    image: asset('berky assets/mockup berky.png'),
  },
  {
    id: 'nudge',
    title: 'Nudge',
    description: 'Nudge is smart entryway furniture that reminds you before you forget something, without using a screen.',
    tags: ['Physical-Digital', 'Research', 'Interaction Design'],
    accent: '#B9761F',
    accentLight: '#FAFAFA',
    image: asset('nudge assets/hook-box-wall.png'),
  },
  {
    id: 'palbits',
    title: 'Palbits',
    description: 'Palbits is a game controller with collectible bits that change as players progress through games.',
    tags: ['Game Design', 'Physical-Digital', 'Research'],
    accent: '#9B8AB5',
    accentLight: '#E8E2F0',
    image: asset('palbit assets/kids using controller v2.png'),
  },
  {
    id: 'cocoon',
    title: 'Cocoon',
    description: 'I designed and built a leave tracker so startup HR teams can stop managing leave in spreadsheets.',
    tags: ['UX/UI', 'B2B', 'Startup'],
    accent: '#E58BA4',
    accentLight: '#F6D4DD',
    image: asset('cocoon assets/planner.png'),
  },
]

function makeSetVideoRef(reducedMotion) {
  return (el) => {
    if (!el) return
    el.muted = true
    // Calling play() by hand overrides the autoPlay attribute, so the
    // reduced-motion check has to happen here too.
    if (reducedMotion) {
      el.pause()
      return
    }
    el.play().catch(() => {})
  }
}

export default function NextCaseStudy({ currentId }) {
  const cardRef = useRef(null)
  const reducedMotion = usePrefersReducedMotion()
  const index = PROJECTS.findIndex((p) => p.id === currentId)
  if (index === -1) return null
  const next = PROJECTS[(index + 1) % PROJECTS.length]

  return (
    <section
      className={styles.wrap}
      style={{ '--accent': next.accent, '--accent-light': next.accentLight }}
    >
      <p className={styles.eyebrow}>See next</p>

      <Link
        to={`/projects/${next.id}`}
        className={styles.card}
        ref={cardRef}
        onMouseEnter={playCardHover}
      >
        <div className={styles.thumb}>
          {next.video ? (
            <video
              ref={makeSetVideoRef(reducedMotion)}
              className={styles.media}
              src={next.video}
              poster={next.image}
              autoPlay={!reducedMotion}
              loop
              muted
              playsInline
              aria-hidden="true"
            />
          ) : next.image ? (
            <img className={styles.media} src={next.image} alt="" />
          ) : (
            <div className={styles.mediaPlaceholder} />
          )}
        </div>

        <div className={styles.content}>
          <h3 className={styles.title}>{next.title}</h3>
          <p className={styles.desc}>{next.description}</p>
          <div className={styles.tags}>
            {next.tags.map((tag) => (
              <span key={tag} className={styles.tag}>{tag}</span>
            ))}
          </div>
          <span className={styles.cta}>
            View case study <span className={styles.ctaArrow} aria-hidden="true">→</span>
          </span>
        </div>
      </Link>
    </section>
  )
}
