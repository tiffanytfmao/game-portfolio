import CaseStudyLayout, { Section, Milestone } from '../../components/CaseStudyLayout/CaseStudyLayout'
import { asset } from '../../utils/asset'
import cs from './caseStudy.module.css'
import './layouts/single-palbits.css'

const BASE = asset('palbit assets')

const SECTIONS = [
  { id: 'overview',   label: 'Overview' },
  { id: 'problem',    label: 'The Problem' },
  { id: 'prototypes', label: 'Prototyping' },
  { id: 'pivot',      label: 'The Pivot' },
  { id: 'final',      label: 'The Solution' },
  { id: 'decisions',  label: 'Design Decisions' },
  { id: 'reflection', label: 'Reflection' },
]

const META = [
  { label: 'Year',    value: '2025' },
  { label: 'Team',    value: '3 people' },
  { label: 'Program', value: 'MDes · UC Berkeley' },
  { label: 'Advisor', value: 'Prof. Ahmed Riaz · Logitech' },
]

const ROLE = [
  {
    title: 'My Role',
    body: 'I was the design lead. I directed concept ideation and interaction design, led all user research sessions, and turned the findings into design pivots.',
  },
  {
    title: 'Team',
    body: 'I worked with two MDes collaborators.',
  },
]

const CONTEXT = [
  {
    title: 'Audience',
    body: 'Children aged 8 to 12 want customization, social validation, and visible markers of growth.',
  },
  {
    title: 'Form factor',
    body: 'We designed a physical game controller.',
  },
  {
    title: 'Challenge',
    body: 'We had to turn "fun" into a physical interaction that changes as the player progresses.',
  },
]

const PROTOTYPES = [
  {
    title: 'Cosmetic evolution',
    img: `${BASE}/initial%20concept%201.png`,
    caption: 'The controller grows cosmetic parts as the player levels up.',
    what: 'I designed the controller to grow horns as players leveled up, cosmetic parts that deployed automatically from the body once a threshold was hit.',
    feedback: 'Users in testing thought it looked cool, but felt the evolving interaction too strictly limited what the game could be.',
  },
  {
    title: 'Difficulty escalation',
    img: `${BASE}/initial%20concept%202.png`,
    caption: 'Parts detach as the player progresses, and the player keeps them as trophies.',
    what: 'Parts physically detached as players progressed. The removed pieces became a trophy to keep.',
    feedback: 'The interaction read as the controller breaking, and it created frustration. We kept the idea of progress the player can hold and changed the form so that pieces are added to the controller.',
  },
]

const PRINCIPLES = [
  { title: 'Discrete evolution', body: 'The controller changes at set points, so a child can count what they have earned.' },
  { title: 'Physical + digital', body: 'Each milestone in the game is matched by a physical bit that the child can hold.' },
  { title: 'Identity & ownership', body: 'Children choose how their bits look, and the controller shows those choices.' },
  { title: 'Upgrades that friends can see', body: 'The bits sit on the outside of the controller, so a child can show friends what they have earned.' },
]

const DECISIONS = [
  {
    title: 'Physical bits you can hold',
    body: 'A digital badge only exists on a screen the player is looking at. A physical bit that slots into the controller can be shown to a friend, compared, even traded. Children aged 8 to 12 play with friends and want to show what they have earned, and a bit they can hold lets them do that.',
    img: `${BASE}/prototype.png`,
    maxWidth: 544,
  },
  {
    title: 'Discrete milestones that snap into place',
    body: 'At each milestone a new bit snaps in and the controller looks different. Testing showed kids responded to the arrival of a milestone as an event.',
    img: `${BASE}/gemini%20mockup.png`,
    maxWidth: 586,
  },
  {
    title: 'Children decide how their bits look',
    body: "Every Palbit can be personalized. The design intent was to give children ownership over what their progression looked like, so the look of their progress was theirs to decide. Research into child development showed autonomy and self-expression are central at this age, part of how kids form identity and confidence.",
  },
  {
    title: 'Social visibility as a core feature',
    body: "We put the bits on the outside of the controller so that friends can see them. For children 8–12, gaming is fundamentally social. Showing a friend your bits, comparing configurations and demonstrating a new unlock are part of the reward loop. We planned for this from the start.",
  },
]

const CARRY_FORWARD = [
  'Both prototypes had problems that we saw only when testers held them. Sketches and digital mockups had not shown those problems.',
  'I read child development research, and we changed the audience to children aged 8 to 12. The brief had not asked for that.',
  'We needed a working definition of fun for our audience before we could justify any design decision.',
]

const DO_DIFFERENTLY = [
  'I would test with the target audience earlier. The first two prototypes were evaluated with adults because that\'s who was available. The pivot might have come sooner if kids had been in the room from the start.',
  'I would prototype the digital integration in parallel with the physical form. The physical form got most of the iteration time, and we never designed how the bits connect to the game.',
  'I would document more of the research synthesis. The insights that drove the pivot were only in my notes. I\'d externalize that process earlier for a better paper trail and better team alignment.',
]

export default function Palbits() {
  return (
    <CaseStudyLayout
      id="palbits"
      title="Palbits is a game controller that changes as the player progresses."
      breadcrumbLabel="Palbits"
      meta={META}
      heroMedia={{ src: `${BASE}/hero.png`, alt: 'Palbits evolving controller system' }}
      sections={SECTIONS}
      layout="single"
    >
      {/* ── Overview ── */}
      <Section
        id="overview"
        label="Overview"
        claim="Players insert collectible bits into the controller, and the bits evolve as players progress."
      >
        <p className={cs.prose}>
          Palbits is a physical-digital controller system. It started from a brief to design a
          unique controller. I had a concept immediately. Kids spend hundreds of hours holding a
          controller, and yet no controller on the market had been designed to show signs of those
          hours. I wanted a controller that shows those hours. It took two failed prototypes, child
          development psychology, 3D printing iterations, and a pivot away from our original
          audience to design one.
        </p>

        <div className={cs.cols2}>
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
        question="How might we design a controller that evolves alongside its player?"
      >
        <p className={cs.prose}>
          Most parts of a game grow with the player. The character levels up, the inventory fills
          and the world expands, but the controller stays as it was on day one. We
          set out to make the controller change as the player progresses.
        </p>
        <p className={cs.prose} style={{ fontStyle: 'italic', color: 'var(--cs-ink)' }}>
          We also asked how we might define "fun" and translate it into controller design.
        </p>

        <div className={cs.cols3} data-cs="context">
          {CONTEXT.map((c) => (
            <div key={c.title} className={cs.block}>
              <p className={cs.blockTitle}>{c.title}</p>
              <p className={cs.blockBody}>{c.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* ── Prototyping ── */}
      <Section
        id="prototypes"
        label="Prototyping"
        claim="Both prototypes drew positive reactions, and both had problems that appeared only when people held them."
      >
        <p className={cs.prose}>
          We built two physical prototypes before arriving at the final system, and we 3D printed
          both.
        </p>

        <div className={cs.cols2}>
          {PROTOTYPES.map((p) => (
            <div key={p.title} className={cs.block}>
              <figure className={cs.figure}>
                <img src={p.img} alt={p.title} className={cs.media} />
                <figcaption className={cs.caption}>{p.caption}</figcaption>
              </figure>
              <p className={cs.blockTitle}>{p.title}</p>
              <p className={cs.blockBody}>{p.what}</p>
              <p className={cs.label} style={{ marginTop: 12 }}>Feedback from testing</p>
              <p className={cs.blockBody}>{p.feedback}</p>
            </div>
          ))}
        </div>

        {/* Single layout sets this paragraph beside the sketch. In the
            split layout the wrapper has no styles of its own. */}
        <div data-cs="sketch-row">
          <p className={cs.prose}>
            Between the two prototypes, I saw that we had designed how the reward looks before we
            knew how earning it should feel for these players.
          </p>

          <figure className={cs.figure}>
            <img
              src={`${BASE}/concept%20sketch.png`}
              alt="Early concept sketches"
              className={cs.media}
              style={{ maxWidth: 426 }}
            />
            <figcaption className={cs.caption}>
              These sketches show early ideas for the physical form of the controller.
            </figcaption>
          </figure>
        </div>
      </Section>

      {/* ── The Pivot ── */}
      <Section
        id="pivot"
        label="The Pivot"
        claim="We changed the audience from adults aged 18 to 28 to children aged 8 to 12."
      >
        <p className={cs.prose}>
          We had been designing for adults 18 to 28. That was the comfortable choice, the demographic
          closest to us as student designers. The evolving controller concept kept feeling forced for
          that group.
        </p>
        <p className={cs.prose}>
          Our professor Ahmed, drawing on his experience at Logitech, pushed us to think about a
          wider audience. I went and read more child development research than I expected to for a
          hardware project. After that reading we chose children around 8 to 12, an age when wanting
          to show off what you have earned is developmentally normal.{' '}
          <strong>
            Children this age use customization and visible status to build identity, so a
            controller that changes suited them better than it suited adults.
          </strong>
        </p>
      </Section>

      <Milestone>The Solution · Palbits</Milestone>

      {/* ── The Solution ── */}
      <Section
        id="final"
        label="The Solution"
        claim="Palbits are ability bits that players personalize and insert into the controller."
      >
        <p className={cs.prose}>
          The bits power up as players progress through games. The controller shows what its owner
          has earned and chosen.
        </p>

        <figure className={cs.figure}>
          <img src={`${BASE}/final%20prototype.png`} alt="Palbits final prototype" className={cs.media} />
        </figure>
        <figure className={cs.figure}>
          <img src={`${BASE}/group%20demo.png`} alt="Group demo of Palbits" className={cs.media} />
          <figcaption className={cs.caption}>This photo is from our group demo and final presentation.</figcaption>
        </figure>

        <div className={cs.cols2}>
          {PRINCIPLES.map((p) => (
            <div key={p.title} className={cs.block}>
              <p className={cs.blockTitle}>{p.title}</p>
              <p className={cs.blockBody}>{p.body}</p>
            </div>
          ))}
        </div>

        <p className={cs.label} style={{ marginTop: 8 }}>Concept images of children using the controller</p>
        <div className={cs.cols2}>
          <figure className={cs.figure}>
            <img
              src={`${BASE}/kids%20using%20controller%20v2.png`}
              alt="Concept mockup of children using the Palbits controller"
              className={cs.media}
            />
          </figure>
          <figure className={cs.figure}>
            <img
              src={`${BASE}/kids%20using%20controller.png`}
              alt="Concept mockup of children using the Palbits controller"
              className={cs.media}
            />
          </figure>
        </div>
        <p className={cs.note}>
          These images are AI-generated concept renders of children playing with the controller
          together.
        </p>
      </Section>

      {/* ── Design Decisions ── */}
      <Section
        id="decisions"
        label="Design Decisions"
        claim="We chose physical bits, discrete milestones, customization, and bits that friends can see."
      >
        <div className={cs.stack} style={{ marginTop: 0 }} data-cs="decisions">
          {DECISIONS.map((d) => (
            <div key={d.title} className={cs.block} data-cs={d.img ? 'decision-img' : 'decision'}>
              <p className={cs.blockTitle}>{d.title}</p>
              <p className={cs.blockBody}>{d.body}</p>
              {d.img && (
                <figure className={cs.figure} style={{ marginTop: 14 }}>
                  <img
                    src={d.img}
                    alt={d.title}
                    className={cs.media}
                    style={d.maxWidth ? { maxWidth: d.maxWidth } : undefined}
                  />
                </figure>
              )}
            </div>
          ))}
        </div>
      </Section>

      {/* ── Reflection ── */}
      <Section id="reflection" label="Reflection" claim="I would keep physical prototyping and audience research, and I would test with children earlier.">
        <div className={cs.cols2} style={{ marginTop: 0 }}>
          <div className={cs.block}>
            <p className={cs.blockTitle}>Lessons I will keep</p>
            {CARRY_FORWARD.map((t, i) => (
              <p key={i} className={cs.blockBody} style={{ marginTop: i ? 10 : 6 }}>{t}</p>
            ))}
          </div>
          <div className={cs.block}>
            <p className={cs.blockTitle}>Changes I would make next time</p>
            {DO_DIFFERENTLY.map((t, i) => (
              <p key={i} className={cs.blockBody} style={{ marginTop: i ? 10 : 6 }}>{t}</p>
            ))}
          </div>
        </div>
      </Section>
    </CaseStudyLayout>
  )
}
