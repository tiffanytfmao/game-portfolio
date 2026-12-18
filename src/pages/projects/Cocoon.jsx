import CaseStudyLayout, { Section, Milestone } from '../../components/CaseStudyLayout/CaseStudyLayout'
import { asset } from '../../utils/asset'
import cs from './caseStudy.module.css'
import './layouts/single-cocoon.css'

const BASE = asset('cocoon assets')
const PUB = `${BASE}/cocoon%20public`

const SECTIONS = [
  { id: 'context',    label: 'Context' },
  { id: 'role',       label: 'My Role' },
  { id: 'problem',    label: 'The Problem' },
  { id: 'solution',   label: 'Solution' },
  { id: 'discovery',  label: 'Discovery' },
  { id: 'challenge',  label: 'Design Challenge' },
  { id: 'principles', label: 'Principles' },
  { id: 'decisions',  label: 'Design Decisions' },
  { id: 'final',      label: 'Final Design' },
  { id: 'reflection', label: 'Reflection' },
]

const META = [
  { label: 'Year',     value: '2024' },
  { label: 'Role',     value: 'Product Designer + Engineer' },
  { label: 'Company',  value: 'Cocoon · Series A, B2B SaaS' },
  { label: 'Timeline', value: '6 weeks · May–Jun 2024' },
]

const ROLE = [
  {
    title: 'Dual role',
    body: 'I was the product designer for the whole PDL flow and the front-end engineer who built 6 production React components for it.',
  },
  {
    title: 'Cross-functional team',
    body: 'I worked with a PM who scoped requirements and legal review, 2 legal experts on PDL and SHC, and 2 ops managers who were implementation partners.',
  },
  {
    title: 'Constraints',
    body: 'We had 6 weeks from kickoff to launch. Cocoon had no earlier PDL product, and the new one had to fit the existing leave-claim architecture.',
  },
]

const GAPS = [
  {
    title: 'SHC forms required multiple re-submissions',
    body: 'Employees did not know SHC certification was mandatory, or how to file it correctly, so they went back to HR and re-submitted the form several times.',
  },
  {
    title: 'Leave approval had no audit trail',
    body: 'Approval happened over email chains. Neither employer nor employee had a timestamped record of decisions, which was a compliance risk.',
  },
  {
    title: 'Employees could not see the status of their leave',
    body: 'After filing, employees could not see their approval status, estimated pay, or timeline.',
  },
]

const DISCOVERY = [
  {
    title: 'Policy deep dive',
    body: 'I mapped the ADA, California PDL, and SHC eligibility rules into a compliance matrix before I designed any user flows.',
  },
  {
    title: 'Stakeholder interviews',
    body: 'I ran 3 sessions with the PM, the ops lead, and 2 legal experts to learn what was breaking in the current process and why.',
  },
]

const PRINCIPLES = [
  {
    title: 'Handle the legal rules for employees',
    body: 'Handle SHC, ADA, and California PDL correctly. The employee should not have to understand the legal rules to file.',
  },
  {
    title: 'Show status, timeline, and pay',
    body: 'Status, timeline, and pay estimates matter more than fewer clicks, because employees who cannot see them get anxious.',
  },
  {
    title: 'Separate views for HR and employees',
    body: 'HR and employees share a leave case but need different controls, so each group gets its own view.',
  },
  {
    title: 'Fit the existing architecture',
    body: "PDL had to work within the existing leave engine. We didn't have room for a rebuild.",
  },
]

// Shown full-width: both are high-resolution enough to stay crisp at 688px.
const HERO_SCREENS = [
  {
    title: 'Leave timeline planner',
    body: 'The timeline color-codes the pre-birth, post-birth, and bonding segments and marks pay as "subject to approval authority."',
    img: `${BASE}/Leave%20timeline%20-_%20Time%20(2).png`,
    alt: 'Leave timeline planner with color-coded leave segments',
  },
  {
    title: 'Personalized landing',
    body: 'The employee can plan a leave in private. HR is not notified until the employee submits it.',
    img: `${BASE}/EE%20Home%20-_%20Leave%20Approved%201.png`,
    alt: 'Employee home screen showing an approved leave',
  },
]

export default function Cocoon() {
  return (
    <CaseStudyLayout
      id="cocoon"
      layout="single"
      title="Designing a pregnancy disability leave tracker as both the designer and the engineer shipping it"
      breadcrumbLabel="Cocoon"
      meta={META}
      heroMedia={{
        src: `${BASE}/planner.mp4`,
        poster: `${BASE}/planner.png`,
        alt: 'Animated walkthrough of the launched Cocoon PDL leave planner',
        maxWidth: 640,
      }}
      sections={SECTIONS}
    >
      {/* ── Context ── */}
      <Section
        id="context"
        label="Context"
        claim="Cocoon didn't support pregnancy disability leave at all, and it was holding back a client deal."
      >
        <div data-cc="pair">
        <p className={cs.prose}>
          Cocoon automates federal and state leave compliance and payroll for People teams at over
          50 companies. Pregnancy disability leave was absent from that coverage, and a specific
          client deal was blocked on it. That deal set the six-week timeline.
        </p>
        <p className={cs.prose}>
          This was Cocoon's first end-to-end PDL product. I was its first dedicated designer, and
          simultaneously a front-end engineer shipping its components.{' '}
          <a
            href="https://www.linkedin.com/posts/at-cocoon-were-all-about-pushing-the-boundaries-share-7232836636621815810-ImsP/"
            target="_blank"
            rel="noopener noreferrer"
            className={cs.proseLink}
          >
            Cocoon announced the launch in this post
          </a>
          .
        </p>

        <figure className={cs.figure}>
          <img
            src={`${PUB}/cocoon-employee-experience.webp`}
            alt="Cocoon's employee leave experience, with ongoing support from a leave expert"
            className={cs.media}
          />
          <figcaption className={cs.caption}>
            This is the existing Cocoon leave experience I was designing into. The image is courtesy of cocoon.com.
          </figcaption>
        </figure>
        </div>
      </Section>

      {/* ── My Role ── */}
      <Section
        id="role"
        label="My Role"
        claim="I designed and built the feature in six weeks, with two legal experts on the team."
      >
        <div className={cs.cols3} style={{ marginTop: 0 }} data-cc="rows">
          {ROLE.map((r) => (
            <div key={r.title} className={cs.block}>
              <p className={cs.blockTitle}>{r.title}</p>
              <p className={cs.blockBody}>{r.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* ── The Problem ── */}
      <Section
        id="problem"
        label="The Problem"
        claim="Employees re-submitted SHC forms, email approvals left no record, and employees could not see their leave status."
      >
        <div data-cc="pair">
        <p className={cs.prose}>
          With no PDL support, HR handled every case by hand and approved leave over email.
        </p>

        <figure className={cs.figure}>
          <img
            src={`${BASE}/parental%20leave%20gap%20brainstorm%201.png`}
            alt="FigJam brainstorm mapping the parental leave product gaps"
            className={cs.media}
          />
          <figcaption className={cs.caption}>
            I mapped the gaps in FigJam. The image is blurred for privacy.
          </figcaption>
        </figure>
        </div>

        <div className={cs.stack} data-cc="rows">
          {GAPS.map((g) => (
            <div key={g.title} className={cs.block}>
              <p className={cs.blockTitle}>{g.title}</p>
              <p className={cs.blockBody}>{g.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* ── Solution ── */}
      <Section
        id="solution"
        label="Solution"
        claim="We built one planner where employees file their SHC certification, follow their approval, and see their estimated pay."
      >
        <p className={cs.prose}>
          SHC certification, approval, and pay visibility became one flow. The planner reveals fields
          progressively rather than all at intake, routes approval through the employer's existing
          view, and shows a live timeline with an estimated pay range from the first screen.
        </p>
        <figure className={cs.figure}>
          <img
            src={`${BASE}/planner-date-error-pair.png`}
            alt="Overview of the pregnancy disability leave planner flow"
            className={cs.media}
          />
        </figure>
      </Section>

      {/* ── Discovery ── */}
      <Section
        id="discovery"
        label="Discovery"
        claim="Before sketching, I learned the PDL rules and asked the team what was breaking."
      >
        <div className={cs.cols2} style={{ marginTop: 0 }}>
          {DISCOVERY.map((d) => (
            <div key={d.title} className={cs.block}>
              <p className={cs.blockTitle}>{d.title}</p>
              <p className={cs.blockBody}>{d.body}</p>
            </div>
          ))}
        </div>

        <div data-cc="pair">
        <p className={cs.prose}>
          SHC forms, leave approval, and what employees could see about their leave were handled
          separately, with no connection between them.
        </p>

        <figure className={cs.figure}>
          <img
            src={`${BASE}/design%20studio%20sketch.png`}
            alt="Design studio sketches exploring the leave planner"
            className={cs.media}
          />
          <figcaption className={cs.caption}>These are the design studio sketches, blurred for privacy.</figcaption>
        </figure>
        </div>
      </Section>

      {/* ── Design Challenge ── */}
      <Section
        id="challenge"
        label="Design Challenge"
        question="How might we support pregnancy disability leave from start to end, so employees always know what to submit, their approval status, and their estimated pay?"
      >
        <div className={cs.stack} style={{ marginTop: 0 }} data-cc="hmw">
          <p className={cs.blockBody}>
            HMW tell employees what they need to submit to get their full leave entitlement?
          </p>
          <p className={cs.blockBody}>
            HMW make leave approval visible and auditable for HR admins, without adding ops burden?
          </p>
          <p className={cs.blockBody}>
            HMW give employees a live timeline that shows where their leave stands at each stage?
          </p>
        </div>
      </Section>

      {/* ── Principles ── */}
      <Section
        id="principles"
        label="Principles"
        claim="Before sketching, we agreed on four principles to use when a trade-off came up."
      >
        <div className={cs.cols2} style={{ marginTop: 0 }}>
          {PRINCIPLES.map((p) => (
            <div key={p.title} className={cs.block}>
              <p className={cs.blockTitle}>{p.title}</p>
              <p className={cs.blockBody}>{p.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* ── Design Decisions ── */}
      <Section
        id="decisions"
        label="Design Decision"
        claim="We revealed the SHC form one step at a time instead of all at once."
      >
        <div data-cc="pair">
        <p className={cs.prose}>
          If we showed every SHC field at intake, employees would have to read fields they did not
          need yet. We split the form into three contextual steps, surfacing each
          field only when it became relevant. That meant more engineering states to manage, so I cut
          the cost by using a theme-wrapped JSON form already in the codebase.
        </p>
        <figure className={cs.figure}>
          <img
            src={`${BASE}/flow%201.png`}
            alt="Blurred flow of the three-step progressive SHC disclosure form"
            className={cs.media}
          />
          <figcaption className={cs.caption}>This is the three-step SHC form flow, blurred for privacy.</figcaption>
        </figure>
        </div>
      </Section>

      <Section
        id="decision-approval"
        label="Design Decision"
        claim="We kept approval with employers so the system scales as companies onboard."
      >
        <div data-cc="pair">
        <p className={cs.prose}>
          HR already had its own view, so we had to decide where approval should happen.
          We pushed it out to the employer's existing view rather than building it inside our
          product. That meant adding UI to an interface we didn't fully own, but it kept the system
          scalable as we onboarded more companies instead of routing every approval back through us.
        </p>
        <figure className={cs.figure}>
          <img
            src={`${BASE}/flow%202.png`}
            alt="Blurred flow of the employer-side leave approval experience"
            className={cs.media}
          />
          <figcaption className={cs.caption}>This is the employer-side approval flow, blurred for privacy.</figcaption>
        </figure>
        </div>
      </Section>

      <Section
        id="decision-pay"
        label="Design Decision"
        claim="We showed a pay range early and labeled it clearly as an estimate."
      >
        <div data-cc="pair">
        <p className={cs.prose}>
          Employees could not see what they would be paid during leave, and that made them anxious.
          We showed a pay range early, labeled "Estimated, subject to approval authority," with an
          expandable disclaimer.
        </p>
        <figure className={cs.figure}>
          <img
            src={`${BASE}/flow%203.png`}
            alt="Blurred flow showing estimated pay visibility in the leave planner"
            className={cs.media}
          />
          <figcaption className={cs.caption}>This is the estimated pay flow in the leave planner, blurred for privacy.</figcaption>
        </figure>
        </div>
      </Section>

      <Milestone>Milestone 1 · Employee leave planner</Milestone>

      {/* ── Final Design ── */}
      <Section id="final" label="Final Design" claim="The final design is an employee leave planner with a color-coded timeline and a personalized landing screen.">
        {HERO_SCREENS.map((s) => (
          <div key={s.title} className={cs.block} style={{ marginBottom: 34 }} data-cc="screen">
            <figure className={cs.figure}>
              <img src={s.img} alt={s.alt} className={cs.media} />
            </figure>
            <p className={cs.blockTitle}>{s.title}</p>
            <p className={cs.blockBody}>{s.body}</p>
          </div>
        ))}
      </Section>

      {/* ── Reflection ── */}
      <Section id="reflection" label="Reflection" claim="Agreeing on priorities first kept debates short, and building my own designs showed me edge cases.">
        <div className={cs.stack} style={{ marginTop: 0 }} data-cc="two">
          <div className={cs.block}>
            <p className={cs.blockTitle}>
              We agreed on trade-off priorities before we designed anything.
            </p>
            <p className={cs.blockBody}>
              Every time a trade-off came up we went back to them, and that kept debates short instead
              of letting them escalate.
            </p>
          </div>
          <div className={cs.block}>
            <p className={cs.blockTitle}>
              Being both the designer and the engineer showed me edge cases while I built.
            </p>
            <p className={cs.blockBody}>
              My Figma prototype had not covered those edge cases. Building the components also
              kept reminding me to design for how the employee feels at each step.
            </p>
          </div>
        </div>
      </Section>
    </CaseStudyLayout>
  )
}
