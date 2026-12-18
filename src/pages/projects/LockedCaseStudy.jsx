import { useState } from 'react'
import * as react from 'react'
import * as jsx from 'react/jsx-runtime'
import { Link } from 'react-router-dom'
import ReactGA from 'react-ga4'
import CaseStudyLayout, { Section } from '../../components/CaseStudyLayout/CaseStudyLayout'
import * as layout from '../../components/CaseStudyLayout/CaseStudyLayout'
import cs from './caseStudy.module.css'
import h from './HideAndSqueak.module.css'
import { asset } from '../../utils/asset'

/* A case study whose content is encrypted in this public repo.
   scripts/encrypt-case-study.mjs writes public/locked/<id>.bin from the
   gitignored draft in private/<id>/. Everything in THIS file is public, so
   it may only say what is already public about the project. */

const ITERATIONS = 600000

const LOCKED = {
  'astrocade-creation': {
    title: 'Redesigning How Creators Start a Game on Astrocade',
    breadcrumbLabel: 'Astrocade',
    meta: [
      { label: 'When', value: 'Oct 2026 – Present' },
      { label: 'Role', value: 'Product Designer · Contract' },
      { label: 'Platform', value: 'Mobile app first, then desktop' },
    ],
    tags: ['Product Design', 'AI', 'Prototyping', 'Experiment Design'],
    intro: [
      'Astrocade is an app where people make games by describing them to an AI assistant.',
      'I redesigned the start of game creation, from the first screen to the first playable game.',
      'This redesign hasn’t shipped. The case study is password protected.',
    ],
  },
}

export function isLocked(id) {
  return Boolean(LOCKED[id])
}

async function unlock(id, password) {
  const res = await fetch(asset(`locked/${id}.bin`))
  if (!res.ok) throw new Error('missing')
  const file = new Uint8Array(await res.arrayBuffer())
  if (new TextDecoder().decode(file.slice(0, 4)) !== 'CS01') throw new Error('missing')
  const salt = file.slice(4, 20)
  const iv = file.slice(20, 32)
  const body = file.slice(32)
  const material = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveKey'])
  const key = await crypto.subtle.deriveKey(
    { name: 'PBKDF2', salt, iterations: ITERATIONS, hash: 'SHA-256' },
    material, { name: 'AES-GCM', length: 256 }, false, ['decrypt'],
  )
  // A wrong password fails here, because the file carries an integrity tag.
  const plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, key, body)
  const code = new TextDecoder().decode(plain)
  const shared = { react, jsx, layout, cs: { default: cs }, h: { default: h } }
  // The decrypted script is this site's own page, built by the encrypt script.
  const page = new Function('__CS', `${code}\nreturn __CS_PAGE;`)(shared)
  return page.default
}

export default function LockedCaseStudy({ id }) {
  const info = LOCKED[id]
  const [Page, setPage] = useState(null)
  const [password, setPassword] = useState('')
  const [status, setStatus] = useState('idle')

  if (Page) return <Page />

  async function onSubmit(e) {
    e.preventDefault()
    if (!password || status === 'working') return
    setStatus('working')
    try {
      const Unlocked = await unlock(id, password)
      setPage(() => Unlocked)
      // Records that the case study was opened, never the password. GA ties
      // the event to the visit, so it shows up under that visit's utm_source.
      ReactGA.event('case_study_unlock', { case_study: id })
    } catch (err) {
      setStatus(err.message === 'missing' ? 'missing' : 'wrong')
    }
  }

  const field = {
    font: 'inherit', fontSize: 16, padding: '12px 14px', minHeight: 48, borderRadius: 8,
    border: '1px solid var(--cs-label)', background: 'transparent', color: 'var(--cs-ink)',
  }

  return (
    <CaseStudyLayout
      id={id}
      title={info.title}
      breadcrumbLabel={info.breadcrumbLabel}
      meta={info.meta}
      tags={info.tags}
      heroMedia={{
        src: asset('astrocade assets/thumb.jpg'),
        alt: 'The Create screen in the Astrocade app today, with the question What game would you like to create and an Inspire Me button',
        maxWidth: 1080,
      }}
      sections={[{ id: 'overview', label: 'Overview' }]}
    >
      <Section id="overview" label="Overview">
        {info.intro.map((line) => (
          <p key={line} className={cs.prose}>{line}</p>
        ))}
        <form onSubmit={onSubmit} style={{ margin: '28px 0 0', maxWidth: 420 }}>
          <label htmlFor="case-study-password" className={cs.prose} style={{ display: 'block', margin: '0 0 8px' }}>
            <strong>Password</strong>
          </label>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <input
              id="case-study-password"
              type="password"
              autoComplete="off"
              value={password}
              onChange={(e) => { setPassword(e.target.value); if (status !== 'working') setStatus('idle') }}
              aria-describedby="case-study-password-status"
              aria-invalid={status === 'wrong' ? 'true' : undefined}
              style={{ ...field, flex: '1 1 220px' }}
            />
            <button
              type="submit"
              disabled={status === 'working'}
              style={{ ...field, cursor: 'pointer', background: 'var(--cs-ink)', color: 'var(--color-bg, #fff)', borderColor: 'var(--cs-ink)', padding: '12px 22px' }}
            >
              {status === 'working' ? 'Unlocking' : 'Unlock'}
            </button>
          </div>
          <p id="case-study-password-status" role="status" className={cs.prose} style={{ margin: '12px 0 0', minHeight: '1.62em' }}>
            {status === 'wrong' && 'That password did not work.'}
            {status === 'missing' && 'This case study is not available right now.'}
          </p>
        </form>
        <p className={cs.prose}>
          To request access, email{' '}
          <a className={cs.proseLink} href="mailto:tiffanytfmao@berkeley.edu?subject=Astrocade%20case%20study%20access">
            tiffanytfmao@berkeley.edu
          </a>.
        </p>
        <p className={cs.prose}>
          <Link className={cs.proseLink} to="/projects/cocoon">Read my public Cocoon case study →</Link>
        </p>
      </Section>
    </CaseStudyLayout>
  )
}
