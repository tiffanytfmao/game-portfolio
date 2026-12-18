import CaseStudyLayout, { Section, Milestone } from '../../components/CaseStudyLayout/CaseStudyLayout'
import { asset } from '../../utils/asset'
import cs from './caseStudy.module.css'
import './layouts/single-berky.css'

const BASE = asset('berky assets')

const SECTIONS = [
  { id: 'overview',   label: 'Overview' },
  { id: 'problem',    label: 'The Problem' },
  { id: 'research',   label: 'Research' },
  { id: 'hypothesis', label: 'The Hypothesis' },
  { id: 'ideation',   label: 'Ideation' },
  { id: 'solution',   label: 'The Solution' },
  { id: 'app',        label: 'The App' },
  { id: 'reflection', label: 'Reflection' },
]

const META = [
  { label: 'Year',     value: '2025' },
  { label: 'Role',     value: 'Product Designer · UI Lead' },
  { label: 'Team',     value: 'Elisa, Precious, Skye & Tiffany' },
  { label: 'Timeline', value: '4 weeks · Fall 2025' },
]

const ROLE = [
  {
    title: 'My Role',
    body: 'I worked on ideation and concept direction, user research and synthesis, and the high-fidelity app UI, and I was UI lead for the digital companion.',
  },
  {
    title: 'Team',
    body: 'I worked with Elisa, Precious, and Skye.',
  },
]

const PAIN_POINTS = [
  {
    title: 'The "gross" factor',
    body: 'Indoor bins are perceived as unhygienic, attracting pests and bad smells. Residents are put off by the smell and the pests before they have a composting habit.',
    note: 'They avoid composting.',
  },
  {
    title: 'The effort gap',
    body: 'Manual waste sorting is viewed as tedious, requiring more effort than standard recycling with no visible payoff. Residents put in the work of sorting and see nothing in return.',
    note: 'They stop sorting.',
  },
  {
    title: 'Not knowing where the waste goes',
    body: "Residents often don't know where their waste goes or how to manage it if their building doesn't participate. Those who do compost get no feedback afterwards.",
    note: 'They lose interest in composting.',
  },
]

const RESEARCH_PHOTOS = [
  { src: `${BASE}/berkeley-residents%201.png`, alt: 'Berkeley residents composting' },
  { src: `${BASE}/IMG_4642%202.png`, alt: 'Expert interview' },
  { src: `${BASE}/IMG_4642%201.png`, alt: 'Berkeley Student Food Collective' },
]

const CONCEPTS = [
  {
    title: 'Compost vending machine / locker',
    img: `${BASE}/image%2010.png`,
    desc: 'The locker is a drop-off kiosk with goal tracking and rewards, in a format people already know.',
    selected: false,
  },
  {
    title: 'Community compost worm',
    img: `${BASE}/image%201.png`,
    desc: 'The worm is a large sculpture that works as a composting hub.',
    selected: true,
  },
  {
    title: 'Community cargo monster',
    img: `${BASE}/image%2012.png`,
    desc: 'The cargo monster is a mobile compost collector with a community display that comes to residents on its route.',
    selected: false,
  },
]

const HOW_IT_WORKS = [
  { step: 'Waste drop-off', desc: 'Users drop organic waste directly into Berky at the community garden.' },
  { step: 'Exercise bikes', desc: 'Visitors exercise on built-in bikes that turn the compost, which speeds up decomposition.' },
  { step: 'Viewing window', desc: 'A clear educational window lets passersby see the transformation process firsthand.' },
  { step: 'App tracking', desc: 'Users scan the QR code on Berky to monitor her health, get feeding suggestions, and earn rewards.' },
]

const APP_FEATURES = [
  {
    title: 'Feeding suggestions + shuffle',
    body: 'Berky tells you what she needs right now, so you do not have to work out what is compostable. If you do not have the suggested item, a shuffle button shows other options.',
  },
  {
    title: 'Reward progress bar',
    body: 'The bar shows how close you are to the next reward. We expect people to come back when they see they are almost there. Rewards can be redeemed at local stores such as Berkeley Bowl.',
  },
  {
    title: 'Care-based notifications',
    body: 'The push notifications say that Berky needs you, for example "Berky\'s hungry." We wrote the notifications this way because we expect people to respond more to looking after Berky than to a plain reminder.',
  },
  {
    title: "Berky's status",
    body: 'The app shows live readings of Capacity, C:N Ratio, Moisture, and pH, so people can follow how the compost is doing.',
  },
  {
    title: 'Mascot design',
    body: "We drew Berky as a cute illustrated worm so that residents feel they are looking after something alive.",
  },
]

export default function Berky() {
  return (
    <CaseStudyLayout
      id="berky"
      title="Making composting a fun, habitual part of Berkeley life through play, art, and a very cute worm"
      breadcrumbLabel="Berky the Worm"
      meta={META}
      heroMedia={{ src: `${BASE}/mockup%20berky.png`, alt: 'Berky the Worm app and installation mockup', maxWidth: 775 }}
      sections={SECTIONS}
      layout="single"
    >
      {/* ── Overview ── */}
      <Section
        id="overview"
        label="Overview"
        claim="Berky is a worm-shaped compost drop-off that people can play on, paired with an app that gives rewards."
      >
        <p className={cs.prose}>
          Berky the Worm is a service design initiative aimed at making composting a fun, habitual
          part of life for the Berkeley community. We paired a physical play structure with a
          digital reward system to make composting a social activity.
        </p>
        <p className={cs.prose}>
          Berky doubles as a public play structure, workout space, and organic waste drop-off, all
          while educating the community about the composting process. My role as UI lead was to
          contribute heavily to initial idea generation and design the high-fidelity app.
        </p>

        <div className={cs.cols2} data-berky="role">
          {ROLE.map((r) => (
            <div key={r.title} className={cs.block}>
              <p className={cs.blockTitle}>{r.title}</p>
              <p className={cs.blockBody}>{r.body}</p>
            </div>
          ))}
        </div>

        <figure className={cs.figure} data-berky="video">
          <video
            src={`${BASE}/berky%20mockup%20demo.mp4`}
            className={cs.media}
            autoPlay
            loop
            muted
            playsInline
            controls
          />
          <figcaption className={cs.caption}>
            This walkthrough of the app goes from feeding the worm to earning a reward.
          </figcaption>
        </figure>
      </Section>

      {/* ── The Problem ── */}
      <Section
        id="problem"
        label="The Problem"
        claim="Residents find composting gross and tedious, and they do not know where their waste goes."
      >
        <p className={cs.prose}>
          Many Berkeley residents do not compost their organic waste. They know about composting,
          but they skip it because it seems dirty and takes effort, and because they never see the
          result.
        </p>

        <div className={cs.stack} data-berky="text">
          {PAIN_POINTS.map((p) => (
            <div key={p.title} className={cs.block}>
              <p className={cs.blockTitle}>{p.title}</p>
              <p className={cs.blockBody}>{p.body}</p>
              <p className={cs.note}>{p.note}</p>
            </div>
          ))}
        </div>

        <p className={cs.prose} style={{ fontStyle: 'italic', color: 'var(--cs-ink)' }}>
          "Maybe it would motivate me if I knew more of the impact I was making by composting, or if
          it could be more fun / less gross somehow."
        </p>
        <p className={cs.note}>Berkeley resident interview</p>
      </Section>

      {/* ── Research ── */}
      <Section id="research" label="Research" claim="We interviewed 6 Berkeley residents and 2 experts about why composting is hard to keep up.">
        <div className={cs.cols2} style={{ marginTop: 0 }}>
          <div className={cs.block}>
            <p className={cs.blockTitle}>Interview goal</p>
            <p className={cs.blockBody}>
              We wanted to understand why composting is inconvenient or unsustainable for urban
              residents, and to identify opportunities to make it easier, cleaner, and more habitual.
            </p>
          </div>
          <div className={cs.block}>
            <p className={cs.blockTitle}>Target interviewees</p>
            <p className={cs.blockBody}>We set out to interview Berkeley residents, community organizers, and business owners.</p>
          </div>
        </div>

        <div className={cs.cols3} data-berky="photos">
          {RESEARCH_PHOTOS.map((p) => (
            <figure key={p.src} className={cs.figure}>
              <img src={p.src} alt={p.alt} className={cs.media} />
            </figure>
          ))}
        </div>

        <div className={cs.block} data-berky="text">
          <p className={cs.label}>Key insight</p>
          <p className={cs.blockBody}>
            Residents were held back by disgust, by effort, and by not knowing where their waste
            goes, and these three barriers were connected. Fixing only one would leave the other
            two in place, so we needed one design that dealt with all three.
          </p>
        </div>
      </Section>

      {/* ── The Hypothesis ── */}
      <Section
        id="hypothesis"
        label="The Hypothesis"
        question="If composting is easier to understand, easier to get to, and gives people a reward, more residents will start composting and keep doing it, and less organic waste will go to landfills."
      >
        <div className={cs.cols2} style={{ marginTop: 0 }} data-berky="sketches">
          <figure className={cs.figure}>
            <img src={`${BASE}/image%2014.png`} alt="Berky scenario storyboard" className={cs.media} />
            <figcaption className={cs.caption}>
              This early storyboard shows how a Berkeley resident composts before Berky and after
              it.
            </figcaption>
          </figure>
          <figure className={cs.figure}>
            <img src={`${BASE}/image%203.png`} alt="Early app wireframe sketches" className={cs.media} />
            <figcaption className={cs.caption}>
              These initial wireframe sketches explore the app's core interactions.
            </figcaption>
          </figure>
        </div>
      </Section>

      {/* ── Ideation ── */}
      <Section id="ideation" label="Ideation" claim="We explored three concepts and chose the community compost worm.">
        <p className={cs.prose}>
          The team explored three initial concepts before converging on the community worm, the only
          direction that could merge infrastructure, education, play, and community identity into a
          single object.
        </p>

        <div className={cs.cols3} data-berky="concepts">
          {CONCEPTS.map((c) => (
            <div key={c.title} className={cs.block}>
              <figure className={cs.figure}>
                <img src={c.img} alt={c.title} className={cs.media} />
              </figure>
              {c.selected && <p className={cs.label}>Selected direction</p>}
              <p className={cs.blockTitle}>{c.title}</p>
              <p className={cs.blockBody}>{c.desc}</p>
            </div>
          ))}
        </div>

        <div className={cs.block} data-berky="text">
          <p className={cs.label}>Reasons for choosing the worm</p>
          <p className={cs.blockBody}>
            After early prototyping, the team chose the community compost worm. The locker felt
            transactional, like an ATM. We liked the cargo monster, but it would have been complex
            to operate.
          </p>
        </div>
      </Section>

      <Milestone>The Installation and the App</Milestone>

      {/* ── The Solution ── */}
      <Section
        id="solution"
        label="The Solution"
        claim="Berky is a worm installation in the community garden where people drop off organic waste and watch it compost."
      >
        <p className={cs.prose}>
          Our goal is to help Berkeley move toward food self-reliance. Berky pairs a physical
          worm installation with a companion app.
        </p>

        <div className={cs.cols2}>
          <div className={cs.block}>
            <p className={cs.blockTitle}>Short-term</p>
            <p className={cs.blockBody}>
              Berky gives the community a playground, a workout area and an organic waste
              drop-off in one place.
            </p>
          </div>
          <div className={cs.block}>
            <p className={cs.blockTitle}>Long-term</p>
            <p className={cs.blockBody}>
              We want Berky to give residents access to compost, revitalize local soils, teach
              people about food systems and make food easier to get.
            </p>
          </div>
        </div>

        <figure className={cs.figure} data-berky="model">
          <img
            src={`${BASE}/Group%204710.png`}
            alt="Annotated Berky physical installation model"
            className={cs.media}
          />
          <figcaption className={cs.caption}>This annotated model shows Berky the Worm as a physical installation.</figcaption>
        </figure>

        <div className={cs.cols2}>
          {HOW_IT_WORKS.map((h) => (
            <div key={h.step} className={cs.block}>
              <p className={cs.blockTitle}>{h.step}</p>
              <p className={cs.blockBody}>{h.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* ── The App ── */}
      <Section id="app" label="The App" claim="The app shows Berky's health, says what to bring, and gives rewards.">
        <p className={cs.prose}>
          Berky is paired with a companion app that people can use when they are away from the
          garden.
          Users can track Berky's health status, see what organic material is needed, monitor
          composting progress, and earn rewards redeemable at local grocery stores. Push
          notifications prompt users when Berky is hungry. We chose a playful, modern look and drew
          Berky in the app as a cute worm so people stay attached to her after they leave the
          playground.
        </p>

        <div className={cs.cols2} data-berky="screens">
          <figure className={cs.figure}>
            <img
              src={`${BASE}/Group%204711.png`}
              alt="Berky app home screen, annotated"
              className={cs.media}
            />
          </figure>
          <figure className={cs.figure}>
            <img src={`${BASE}/reward%20details.png`} alt="Reward earned screen" className={cs.media} />
          </figure>
        </div>

        <div className={cs.stack} data-berky="text">
          {APP_FEATURES.map((f) => (
            <div key={f.title} className={cs.block}>
              <p className={cs.blockTitle}>{f.title}</p>
              <p className={cs.blockBody}>{f.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* ── Reflection ── */}
      <Section id="reflection" label="Reflection" claim="We had to check that the playful parts of Berky changed behavior.">
        <p className={cs.prose}>
          I wanted to design something playful and fun, and that was hard to do with composting
          and with the assignment's requirement to use technology.
        </p>
        <p className={cs.prose}>
          We wanted Berky to feel fun and social, and we knew the fun parts could end up as
          decoration. As a team, we asked whether the playfulness changed behavior, lowered
          friction and gave people a reason to come back, or whether we were using it to justify
          a concept we already liked. After studio critique and user research, we were confident
          that the final product is fun and that the fun serves a purpose.
        </p>
      </Section>
    </CaseStudyLayout>
  )
}
