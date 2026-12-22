import { useParams, useSearchParams, Link } from 'react-router-dom'
import CatSprite from '../../components/CatSprite/CatSprite'
import WonderWorkshop from './WonderWorkshop'
import Cocoon from './Cocoon'
import Palbits from './Palbits'
import Berky from './Berky'
import HideAndSqueak from './HideAndSqueak'
import Nudge from './Nudge'
import Ruffnauts from './Ruffnauts'
import Graft from './Graft'
import LockedCaseStudy, { isLocked } from './LockedCaseStudy'
import styles from './ProjectCaseStudy.module.css'

const PROJECT_META = {
  wonder: {
    title: 'Wonder Workshop',
    subtitle: 'Game Design · UX/UI · Research · Children',
    accent: '#7AAFC2',
    accentLight: '#C4DFE3',
    year: '2024',
    blurb: 'Designing a cozy game for encouraging the value of craft in young kids.',
  },
  cocoon: {
    title: 'Cocoon',
    subtitle: 'UX/UI · B2B · Startup',
    accent: '#E58BA4',
    accentLight: '#F6D4DD',
    year: '2023 – 2024',
    blurb: 'Leading the design of an in-product compliant Pregnancy Leave Tracker as lead designer and engineer.',
  },
  berky: {
    title: 'Berky the Worm',
    subtitle: 'UX/UI · Physical-Digital · Sustainability',
    accent: '#8B9B5A',
    accentLight: '#D4DEAD',
    year: '2024',
    blurb: "How we turned Berkeley's composting crisis into a community playground.",
  },
  palbits: {
    title: 'Palbits',
    subtitle: 'Game Design · Physical-Digital · Research',
    accent: '#9B8AB5',
    accentLight: '#E8E2F0',
    year: '2024',
    blurb: 'Transforming game controllers into evolving physical companions.',
  },
}

/* Local-only drafts. private/ is gitignored, so the deployed site never has
   them. They are also left out of every production build, including one
   made on a machine that has the folder, so a build can be checked for
   leaks. In dev, add ?lock to a draft's URL to see its lock screen. */
const LOCAL_DRAFTS = import.meta.env.DEV
  ? import.meta.glob('/private/*/index.jsx', { eager: true })
  : {}

export default function ProjectCaseStudy() {
  const { id } = useParams()
  const [params] = useSearchParams()
  const Draft = params.has('lock') ? null : LOCAL_DRAFTS[`/private/${id}/index.jsx`]?.default
  if (Draft) return <Draft />
  if (isLocked(id)) return <LockedCaseStudy id={id} />
  if (id === 'wonder') return <WonderWorkshop />
  if (id === 'cocoon') return <Cocoon />
  if (id === 'palbits') return <Palbits />
  if (id === 'berky') return <Berky />
  if (id === 'hideandsqueak') return <HideAndSqueak />
  if (id === 'nudge') return <Nudge />
  if (id === 'ruffnauts') return <Ruffnauts />
  if (id === 'graft') return <Graft />
  const meta = PROJECT_META[id] ?? {
    title: 'Project',
    subtitle: '',
    accent: '#E58BA4',
    accentLight: '#F6D4DD',
    year: '',
    blurb: '',
  }

  return (
    <div className={styles.page}>
      {/* Hero banner */}
      <div
        className={styles.heroBanner}
        style={{ '--accent': meta.accent, '--accent-light': meta.accentLight }}
      >
        <Link to="/" className={styles.backBtn}>
          <span className={styles.backDiamond} aria-hidden="true">◆</span>
          Back to Home
        </Link>

        <div className={styles.heroContent}>
            <p className={styles.heroYear}>{meta.year}</p>
          <h1 className={styles.heroTitle}>{meta.title}</h1>
          <p className={styles.heroSubtitle}>{meta.subtitle}</p>
          {meta.blurb && <p className={styles.heroBlurb}>{meta.blurb}</p>}
        </div>
      </div>

      {/* Placeholder body */}
      <div className={styles.body}>
        <div className={styles.comingSoon}>
          <CatSprite variant="idle" size="lg" />
          <div className={styles.comingSoonText}>
            <h2 className={styles.comingSoonTitle}>Case Study Coming Soon</h2>
            <p className={styles.comingSoonDesc}>
              This case study is being crafted with care. Check back soon for the full deep-dive.
            </p>
            <Link to="/" className={styles.homeBtn}>
              <span aria-hidden="true">◆</span>
              Back to Portfolio
              <span aria-hidden="true">◆</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
