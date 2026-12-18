import CaseStudyLayout, { Section, Milestone } from '../../components/CaseStudyLayout/CaseStudyLayout'
import { asset } from '../../utils/asset'
import cs from './caseStudy.module.css'
import './layouts/single-nudge.css'

const BASE = asset('nudge assets')

const SECTIONS = [
  { id: 'overview',   label: 'Overview' },
  { id: 'problem',    label: 'The Problem' },
  { id: 'research',   label: 'Research' },
  { id: 'signals',    label: 'Interaction Design' },
  { id: 'build',      label: 'Software' },
  { id: 'final',      label: 'The System' },
  { id: 'reflection', label: 'Reflection' },
]

const META = [
  { label: 'Year',    value: '2025' },
  { label: 'Team',    value: '3 people' },
  { label: 'Course',  value: 'DES INV 202 · UC Berkeley' },
  { label: 'Shipped', value: 'Jacobs Design Showcase' },
]

const ROLE = [
  {
    title: 'My Role',
    body: 'I led research and interaction design, and wrote all the software. On the ESP32, I built the Weather and Google Calendar integration, parsed the data, matched calendar events to hooks, and wrote the logic that decides which reminder fires. I also helped with fabrication, cable management, and the electronics housing.',
  },
  {
    title: 'Team',
    body: 'Joy He and Charlie Duan designed the moving hook mechanism together. Joy also led the LED design and fabrication, and Charlie designed the proximity sensing. They did most of the CAD and CNC work that turned this into real furniture.',
  },
]

const CONTEXT = [
  { title: 'Where', body: 'Nudge sits in the entryway, which is the last place you stand before you leave the house.' },
  { title: 'Constraint', body: 'The furniture has no screen, no app and no text, so it can only signal with light and motion.' },
  { title: 'Risk', body: 'An ambient signal can fail by being too subtle to notice or by startling people enough that they resent it.' },
]

const SIGNALS = [
  { name: 'Glow', means: 'Ambient · low stakes', body: 'The NeoPixel strip fades up slowly in a warm color. You can read it from across the room and ignore it if you already know. Glow is the default signal for weather reminders, such as a cold day or rain later.' },
  { name: 'Tilt', means: 'Directed · specific object', body: 'A hook physically rotates toward you. It points at the one thing you need, which no light can do. Tilt is used only for calendar reminders, where the system is confident about a specific item.' },
  { name: 'Pulse', means: 'Urgent · you are leaving now', body: 'Pulse fires only when the proximity sensor detects someone at the door. It is the last-second reminder and the only signal designed to grab attention.' },
]

const PIPELINE = [
  { title: 'Fetch', body: 'The ESP32 polls OpenWeather and the Google Calendar API over WiFi on a timed loop.' },
  { title: 'Parse', body: "My code strips the JSON down to precipitation probability, low temperature, and today's event titles." },
  { title: 'Match', body: 'Keyword detection maps events to hooks. For example, "climbing" or "bouldering" lights the gear hook. Thresholds decide between cold and rain.' },
  { title: 'Signal', body: 'A coordinator picks one signal per hook so four reminders never fire as noise, then drives servos and LEDs.' },
]

const SYSTEM = [
  {
    name: 'The Hook Box',
    img: `${BASE}/hook-box.png`,
    alt: 'Finished hook box with four character hooks',
    body: 'The hook box has four servo-controlled rotating hooks (cold, rain, go, and climbing), triggered by the live weather forecast and calendar context. Ultrasonic proximity sensing detects someone approaching, and a NeoPixel strip behind an acrylic diffuser gives the ambient glow.',
  },
  {
    name: 'The Table',
    img: `${BASE}/table-glow.png`,
    alt: 'Tulip table glowing from NeoPixels under the top',
    body: 'The table is a CNC-milled plywood tulip table, cut from a single sheet, with a NeoPixel matrix embedded under the tabletop. A pressure sensor detects objects you set down the night before, and it glows to remind you to pick them back up on the way out.',
  },
]

const PRINCIPLES = [
  { title: 'Signal only at the door', body: 'The reminder is silent everywhere except the one spot where you can still act on it.' },
  { title: 'The signal matches the urgency', body: 'Three tiers of signal mean the system can be informative without being demanding.' },
  { title: 'It looks like furniture', body: 'It had to read as an object someone would choose to own, not as an electronics project on a wall.' },
  { title: 'Legible without instruction', body: 'A tilting hook points at the item you need, so nobody needs a manual, onboarding or an app.' },
]

const CREDITS = [
  { src: `${BASE}/table-cad.png`, alt: 'CAD render of the interlocking tulip table base' },
  { src: `${BASE}/cnc.png`, alt: 'CNC mill cutting the table parts in the shop' },
  { src: `${BASE}/mechanism-cad.png`, alt: 'Fusion 360 CAD of the hook rotation mechanism' },
  { src: `${BASE}/table-finished.png`, alt: 'Finished tulip table after sanding and spray paint' },
]

const CARRY_FORWARD = [
  'Writing the software myself improved my interaction design. Seeing what the calendar data looked like changed what I thought the reminders could do.',
]

const DO_DIFFERENTLY = [
  "I would test the signals with people who hadn't built the thing. We could all read them easily because we designed them, so our own reading was not a fair test.",
  'Keyword matching on calendar titles is fragile, and I knew it while writing it. A real version needs either user-defined mappings or something less brittle than string matching.',
]

export default function Nudge() {
  return (
    <CaseStudyLayout
      id="nudge"
      layout="single"
      title="Entryway furniture that reminds you what to bring by moving and glowing, not by buzzing in your pocket"
      breadcrumbLabel="Nudge"
      meta={META}
      heroMedia={{ src: `${BASE}/nudge.png`, alt: 'The Nudge hook box and table' }}
      sections={SECTIONS}
    >
      {/* ── Overview ── */}
      <Section
        id="overview"
        label="Overview"
        claim="The hook box and table remind you what to bring in the seconds before you leave."
      >
        <div data-nudge="lead">
        <p className={cs.prose}>
          Nudge is a wall-mounted hook box and a companion table that move and glow when you need
          something. When rain is in the forecast, the umbrella hook tilts toward you. When climbing
          is on the calendar at 6pm, the gear hook lights up. The reminder comes from furniture you
          already walk past, so you get it in the last few seconds before you leave.
        </p>
        <figure className={cs.figure}>
          <img
            src={`${BASE}/hook-box-wall.png`}
            alt="Hook box mounted on a wall glowing with a scarf hanging from a hook"
            className={cs.media}
          />
          <figcaption className={cs.caption}>The hook box is mounted on a wall and showing the glow signal.</figcaption>
        </figure>
        <p className={cs.prose}>
          The project started as <em>Perch</em>, a much bigger idea about smart furniture in general.
          We narrowed it to the entryway and the moment you walk out.
        </p>
        </div>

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
        question="How might we deliver a reminder at the exact moment it's actionable, without adding another screen to someone's life?"
      >
        <p className={cs.prose}>
          On the way out, most people run through the same list in their head. They check for keys
          and wallet, and ask themselves whether they need a jacket, whether it will rain and whether
          they have their gym bag. It's small, but it's daily, and it's the kind of
          low-grade cognitive load you stop noticing until you're already on the bus without your
          umbrella.
        </p>
        <p className={cs.prose}>
          Phones already solve this badly. A notification arrives when the phone decides, not when
          you're standing at the door, and it competes with every other notification for the same
          attention. The phone has the information, but{' '}
          <strong>it reaches you at the wrong time and in the wrong way.</strong>
        </p>
        <p className={cs.prose} style={{ fontStyle: 'italic', color: 'var(--cs-ink)' }}>
          The furniture also has to tell you something specific without using words.
        </p>

        <div className={cs.cols3} data-nudge="rows">
          {CONTEXT.map((c) => (
            <div key={c.title} className={cs.block}>
              <p className={cs.blockTitle}>{c.title}</p>
              <p className={cs.blockBody}>{c.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* ── Research ── */}
      <Section
        id="research"
        label="Research"
        claim="People forget things at the door, in the last ten seconds before they leave."
      >
        <p className={cs.prose}>
          We opened with poster presentations and a collaborative FigJam to argue out what the system
          should even include. The early scope was smart furniture for the whole home. My job was to
          cut it down to something we could defend.
        </p>
        <figure className={cs.figure}>
          <img src={`${BASE}/figjam.png`} alt="Collaborative FigJam board for Nudge concept development" className={cs.media} />
          <figcaption className={cs.caption}>
            On this concept board we narrowed "smart furniture" to one room and one moment.
          </figcaption>
        </figure>
        <p className={cs.prose}>
          When we walked through people's actual leaving-the-house routines, we kept seeing that
          the forgetting happens at the door, when there's no time left to fix it. That made the
          entryway the intervention point, and it made <strong>proximity</strong>, rather than time of day,
          the right trigger for anything urgent.
        </p>
        <div className={cs.block}>
          <p className={cs.label}>The system signals only in the entryway</p>
          <p className={cs.blockBody}>
            People dismiss a reminder that comes too early and then forget it, and a reminder that
            comes too late is no use. The entryway is the only place where a reminder is both timely
            and still actionable, so the system stays silent everywhere else.
          </p>
        </div>
      </Section>

      {/* ── Interaction Design ── */}
      <Section
        id="signals"
        label="Interaction Design"
        claim="Without a screen, every reminder has to be a signal made of light or motion."
      >
        <p className={cs.prose}>
          This was the part I owned most directly. Four hooks and a table all sharing light and motion
          get confusing fast if the signals blur together. So I gave the system three signals, each
          for a different level of urgency. Every reminder has to pick one.
        </p>
        <figure className={cs.figure}>
          <video
            className={cs.media}
            src={`${BASE}/hook-glow.mp4`}
            poster={`${BASE}/hook-glow-poster.jpg`}
            aria-label="The wall-mounted hook box with a scarf on one hook, as the light strip behind it fades up to a soft pink glow"
            controls muted loop playsInline preload="metadata"
          />
        </figure>
        <div className={cs.cols3} data-nudge="rows">
          {SIGNALS.map((s) => (
            <div key={s.name} className={cs.block}>
              <p className={cs.blockTitle}>{s.name}</p>
              <p className={cs.label}>{s.means}</p>
              <p className={cs.blockBody} style={{ marginTop: 6 }}>{s.body}</p>
            </div>
          ))}
        </div>
        <p className={cs.prose}>
          Three levels let the system stay quiet most of the time and still get louder when something
          was urgent.
        </p>
        <div className={cs.block}>
          <p className={cs.label}>Tuning decision</p>
          <p className={cs.blockBody}>
            Early servo tests moved fast and snapped into position, which read as a malfunction rather
            than a message. We slowed the rotation and softened the easing until it read as
            deliberate.
          </p>
        </div>
      </Section>

      {/* ── Making It Work ── */}
      <Section
        id="build"
        label="Software"
        claim="The ESP32 reads the weather forecast and Google Calendar, and my software decides which reminder fires."
      >
        <p className={cs.prose}>
          I wrote the software layer end to end: getting an ESP32 onto WiFi, talking to two APIs, and
          turning their responses into the signal vocabulary.
        </p>
        <div className={cs.cols2}>
          {PIPELINE.map((p) => (
            <div key={p.title} className={cs.block}>
              <p className={cs.blockTitle}>{p.title}</p>
              <p className={cs.blockBody}>{p.body}</p>
            </div>
          ))}
        </div>
        <p className={cs.prose}>
          Deciding what to do with the data was harder than making the API calls. The first question
          was how early a reminder should fire. A climbing reminder at 8am for a 6pm session is
          noise. The second was what counts as a match. People write calendar titles in their own
          words, so "bouldering sesh" and "climbing @ IB" both have to land on the same hook. The
          third was what happens when three reminders fire at once. I added a coordination layer for
          that case, so the hooks do not each react on their own. Four hooks tilting at the same
          time would tell you nothing.
        </p>
        <figure className={cs.figure}>
          <img src={`${BASE}/electronics.png`} alt="ESP32 and servo motors wired on a breadboard" className={cs.media} />
          <figcaption className={cs.caption}>
            We tested the servo and LED behavior on the bench against live API data before anything
            went into the furniture.
          </figcaption>
        </figure>
      </Section>

      <Milestone>The System · Shipped at Jacobs Design Showcase</Milestone>

      {/* ── The System ── */}
      <Section id="final" label="The System" claim="We built a hook box and a table, and both worked end to end in the demo.">
        <div className={cs.cols2} style={{ marginTop: 0 }} data-nudge="system">
          {SYSTEM.map((s) => (
            <div key={s.name} className={cs.block}>
              <figure className={cs.figure}>
                <img src={s.img} alt={s.alt} className={cs.media} />
              </figure>
              <p className={cs.blockTitle}>{s.name}</p>
              <p className={cs.blockBody}>{s.body}</p>
            </div>
          ))}
        </div>

        <div className={cs.cols2}>
          {PRINCIPLES.map((p) => (
            <div key={p.title} className={cs.block}>
              <p className={cs.blockTitle}>{p.title}</p>
              <p className={cs.blockBody}>{p.body}</p>
            </div>
          ))}
        </div>

        <p className={cs.label} style={{ marginTop: 8 }}>Built by my teammates</p>
        <div className={cs.cols2} data-nudge="credits">
          {CREDITS.map((c) => (
            <figure key={c.src} className={cs.figure}>
              <img src={c.src} alt={c.alt} className={cs.media} />
            </figure>
          ))}
        </div>
        <p className={cs.note}>
          The CAD and CNC work was Joy and Charlie's. They designed the hook rotation mechanism
          together, and Joy CAD'd the tulip table for single-sheet milling; the fabrication, finishing,
          and enclosure design were theirs. I supported the builds, and my software had to fit the
          mechanisms they made. Servo torque limits and hook travel restricted which signals I could
          use. Joy He took the build photographs.
        </p>
      </Section>

      {/* ── Reflection ── */}
      <Section id="reflection" label="Reflection" claim="I would write the software again and test the signals with people who did not build them.">
        <div className={cs.cols2} style={{ marginTop: 0 }}>
          <div className={cs.block}>
            <p className={cs.blockTitle}>I would do this again</p>
            {CARRY_FORWARD.map((t, i) => (
              <p key={i} className={cs.blockBody} style={{ marginTop: i ? 10 : 6 }}>{t}</p>
            ))}
          </div>
          <div className={cs.block}>
            <p className={cs.blockTitle}>I would change this next time</p>
            {DO_DIFFERENTLY.map((t, i) => (
              <p key={i} className={cs.blockBody} style={{ marginTop: i ? 10 : 6 }}>{t}</p>
            ))}
          </div>
        </div>
      </Section>
    </CaseStudyLayout>
  )
}
