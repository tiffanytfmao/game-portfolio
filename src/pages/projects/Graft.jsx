import { useEffect, useRef, useState } from 'react'
import CaseStudyLayout, { Section, Milestone } from '../../components/CaseStudyLayout/CaseStudyLayout'
import { asset } from '../../utils/asset'
import cs from './caseStudy.module.css'
import g from './Graft.module.css'

const BASE = asset('graft assets')

const VIDEO_ID = 'tISzqS7Sc_Y'

/* YouTube paints the title, channel, and "Watch on YouTube" over its own
   poster and there's no parameter to turn that off — showinfo was retired in
   2018. So we render our own poster and only mount the iframe once the play
   button is hit, at which point the video is already running and the chrome
   only reappears on hover. */
function VideoEmbed({ title }) {
  const [playing, setPlaying] = useState(false)

  if (playing) {
    return (
      <iframe
        className={g.video}
        src={`https://www.youtube.com/embed/${VIDEO_ID}?autoplay=1&rel=0&modestbranding=1`}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    )
  }

  return (
    <button type="button" className={g.videoFacade} onClick={() => setPlaying(true)}>
      <img
        className={g.videoPoster}
        src={`https://i.ytimg.com/vi/${VIDEO_ID}/maxresdefault.jpg`}
        onError={(e) => { e.currentTarget.src = `https://i.ytimg.com/vi/${VIDEO_ID}/hqdefault.jpg` }}
        alt=""
      />
      <span className={g.videoPlay} aria-hidden="true" />
      <span className={g.srOnly}>{`Play: ${title}`}</span>
    </button>
  )
}

// The designed title screen, looping between its resting and hover states.
// It plays on its own unless the reader has asked for reduced motion.
function HoverClip({ src, poster, label }) {
  const ref = useRef(null)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    ref.current?.play().catch(() => {})
  }, [])
  return <video ref={ref} className={cs.media} src={src} poster={poster} aria-label={label} controls muted loop playsInline preload="metadata" />
}

const SECTIONS = [
  { id: 'overview',    label: 'Overview' },
  { id: 'direction',   label: 'Visual Direction' },
  { id: 'loop',        label: 'The Core Loop' },
  { id: 'grafting',    label: 'Grafting & Traits' },
  { id: 'minigames',   label: 'The Minigames' },
  { id: 'guiding',     label: 'Guiding the Player' },
  { id: 'constraints', label: 'Constraints' },
  { id: 'next',        label: 'Next Steps' },
]

const META = [
  { label: 'When',   value: 'Summer 2026' },
  { label: 'Role',   value: 'UI & UX Designer' },
  { label: 'Team',   value: 'The Bee Team · 6 people' },
  { label: 'Built',  value: 'Unity · Figma' },
  { label: 'Award',  value: "3rd Place Judge's Award · IndieCade Game Jam" },
]

const OWNED = [
  { title: 'All UI/UX design', body: 'I designed every menu, minigame screen, letter and trait panel in the game.' },
  { title: 'Visual direction', body: 'I set the cozy, hand-drawn look and decided how the UI sits on top of the 3D world.' },
  { title: 'UI in Unity', body: 'I built and placed the UI prefabs, then handed them to engineers to wire up.' },
  { title: 'Micro-UX calls', body: 'I made the small feedback and layout decisions and worked with the team on the core systems.' },
]

const CREDITS = [
  { role: 'UI & UX Designer', name: 'Tiffany Mao', me: true },
  { role: 'PM & Narrative Designer', name: 'Pedro Iriarte Ward' },
  { role: 'Programmer & Game Designer', name: 'CJ Iino' },
  { role: 'Programmer & Game Designer', name: 'Issac Greene' },
  { role: 'Music & Sound Designer', name: 'Justus Burdick' },
  { role: '3D & 2D Artist', name: 'Kendall Metcalf' },
]

const DIRECTION = [
  { title: 'Type', body: 'Labels use IBM Plex Mono, and names and letters use a handwritten face.' },
  { title: 'Color', body: 'The UI uses soft greens and cream so it does not compete with the plants.' },
  { title: 'Shape', body: 'Panels and buttons are rounded and have little sprout tabs, which matches the soft 3D world.' },
  { title: 'Voice', body: 'The writing is warm and in the first person, like handwritten notes from the people you help.' },
]

const LOOP = [
  'A letter arrives asking for a plant with a certain trait.',
  'You cut a scion and a rootstock at the cutting station.',
  'You graft them together and wax the join in a timing minigame.',
  'You pick which trait the hybrid keeps.',
  'You ship it out, and a thank-you letter comes back.',
]

const NEXT = [
  { title: 'More UI inside the game world', body: 'The mail already lives on a cork board. I would do the same for the other screens, with a field journal for traits and a real plant bed for grafting.' },
]

export default function Graft() {
  return (
    <CaseStudyLayout
      id="graft"
      layout="single"
      title="Designing the UI for Graft!, a cozy game about grafting plants"
      breadcrumbLabel="Graft!"
      meta={META}
      heroMedia={{ src: `${BASE}/trait-selection.png`, alt: 'The trait selection screen, with two facing notebook pages listing scion traits on the left and rootstock traits on the right, with one trait selected', maxWidth: 1100 }}
      sections={SECTIONS}
      tags={['Game Design', 'UX/UI', 'Unity']}
      skipTo="grafting"
      skipLabel="Skip to the screens"
      variant="warm"
    >
      {/* ── Overview ── */}
      <Section
        id="overview"
        label="Overview"
        claim="Graft! is a cozy game where you graft two plants into one hybrid and ship it to a garden."
      >
        <p className={cs.prose}>
          We built Graft! in a game jam on the theme <strong>plant a seed</strong>. You play a
          botanist who grafts plants and ships them to gardens that need specific traits. Grafting is
          a real horticultural technique one of our teammates studied, so we built the game around
          teaching it. The climate theme of the game is permaculture, meaning biodiversity, pollinators and green space.
          We wanted players to finish curious enough to look up how grafting works.
        </p>
        <p className={cs.note}>
          Everything shown here is from the jam build.
        </p>
        <p className={cs.prose}>
          <a
            className={cs.proseLink}
            href="https://haslurianexplorer.itch.io/the-bee-team-graft"
            target="_blank"
            rel="noopener noreferrer"
          >
            Play the jam build on itch.io ↗
          </a>
        </p>

        <figure className={cs.figure}>
          <VideoEmbed title="Graft! gameplay" />
          <figcaption className={cs.caption}>This video walks through the greenhouse and the grafting loop.</figcaption>
        </figure>

        <div className={cs.cols2}>
          {OWNED.map((o) => (
            <div key={o.title} className={cs.block}>
              <p className={cs.blockTitle}>{o.title}</p>
              <p className={cs.blockBody}>{o.body}</p>
            </div>
          ))}
        </div>

        <p className={cs.label} style={{ marginTop: 28 }}>The team</p>
        <div className={g.creditsList}>
          {CREDITS.map((c) => (
            <div key={c.name} className={`${g.credit} ${c.me ? g.creditMe : ''}`}>
              <span className={g.creditRole}>{c.role}</span>
              <span className={g.creditName}>{c.name}</span>
            </div>
          ))}
        </div>
      </Section>

      {/* ── Visual Direction ── */}
      <Section
        id="direction"
        label="Visual Direction"
        claim="The game is cozy and gentle, with 2D hand-drawn plants in a soft 3D world."
      >
        <p className={cs.prose}>
          I kept the UI simple so the greenhouse and the grafting stay the center of attention.
        </p>
        <div className={cs.cols2}>
          {DIRECTION.map((d) => (
            <div key={d.title} className={cs.block}>
              <p className={cs.blockTitle}>{d.title}</p>
              <p className={cs.blockBody}>{d.body}</p>
            </div>
          ))}
        </div>
        <div>
          <div className={g.pair}>
            <figure className={cs.figure} style={{ margin: 0 }}>
              <img src={`${BASE}/pause-menu.png`} alt="Pause menu with Resume, Settings, Main Menu, and a Controls card" className={cs.media} />
              <figcaption className={cs.caption}>The pause menu has sprout-topped buttons and a hand-drawn wordmark.</figcaption>
            </figure>
            <figure className={cs.figure} style={{ margin: 0 }}>
              <img src={`${BASE}/settings-menu.png`} alt="Settings menu with Music Volume and SFX Volume sliders and a Close button" className={cs.media} />
              <figcaption className={cs.caption}>The settings menu uses the same rounded buttons and green sliders.</figcaption>
            </figure>
          </div>
        </div>
      </Section>

      {/* ── The Core Loop ── */}
      <Section id="loop" label="The Core Loop" claim="You read a request, graft the plant and ship it.">
        <div className={g.loop}>
          {LOOP.map((step) => (
            <div key={step} className={g.step}>
              <span className={g.stepNum} aria-hidden="true" />
              <span className={g.stepText}>{step}</span>
            </div>
          ))}
        </div>
        <p className={cs.prose} style={{ marginTop: 22 }}>
          I designed each screen to explain its own step.
        </p>
      </Section>

      <Milestone>The Screens for Each Step of the Loop</Milestone>

      {/* ── Grafting & Traits ── */}
      <Section
        id="grafting"
        label="Grafting & Traits"
        claim="The grafting screen teaches a real technique while you play."
      >
        <div className={cs.textAndImage}>
          <p className={cs.prose}>
            The in-game grafting guide names scion and rootstock and walks through the real steps
            that the minigames act out.
          </p>
          <figure className={cs.figure}>
            <img src={`${BASE}/grafting-letter-trim.png`} alt="In-game grafting guide explaining scion, rootstock, and the grafting steps" className={cs.media} />
          </figure>
        </div>
        <p className={cs.prose}>
          After grafting, you choose which trait the hybrid keeps. I laid the traits across two facing
          notebook pages, scion on the left and rootstock on the right, so the choice reads like
          picking from a field journal. Locked traits stay on the page as a <strong>?</strong>, so you
          can always see there is more to earn.
        </p>
        <div className={cs.wide}>
          <div className={g.pair}>
            <figure className={cs.figure} style={{ margin: 0 }}>
              <img src={`${BASE}/trait-selection-locked.png`} alt="Trait selection early on, with only two traits unlocked" className={cs.media} />
              <figcaption className={cs.caption}>Early in the game, two traits are unlocked.</figcaption>
            </figure>
            <figure className={cs.figure} style={{ margin: 0 }}>
              <img src={`${BASE}/trait-selection.png`} alt="Trait selection later, with more traits unlocked and one selected" className={cs.media} />
              <figcaption className={cs.caption}>Later in the game, more traits are unlocked and one is selected.</figcaption>
            </figure>
          </div>
        </div>
      </Section>

      {/* ── The Minigames ── */}
      <Section id="minigames" label="The Minigames" claim="You cut the stem and wax the join in two minigames.">
        <p className={cs.prose}>
          Cutting and waxing are the two hands-on steps. Each screen shows one line of instruction and
          one action.
        </p>
        <div className={cs.wide}>
          <div className={g.pair}>
            <figure className={cs.figure} style={{ margin: 0 }}>
              <img src={`${BASE}/cutting-minigame.png`} alt="The cutting minigame, where you drag scissors along a dotted line across a plant stem" className={cs.media} />
              <figcaption className={cs.caption}>In the cutting minigame, you drag along the dotted line to make the cut.</figcaption>
            </figure>
            <figure className={cs.figure} style={{ margin: 0 }}>
              <img src={`${BASE}/waxing-minigame.png`} alt="The waxing minigame, with three bars to stop inside a green zone and a Go button" className={cs.media} />
              <figcaption className={cs.caption}>In the waxing minigame, you press Go! to stop each bar in the green zone.</figcaption>
            </figure>
          </div>
        </div>
      </Section>

      {/* ── Guiding the Player ── */}
      <Section
        id="guiding"
        label="Guiding the Player"
        claim="I used letters and small notifications to guide the player instead of a busy HUD."
      >
        <p className={cs.prose}>
          Quests arrive as mail. A banner tells you a letter is waiting, a small bubble flags when
          something is new, and a tooltip names what you are holding. I leaned on this notification
          system so most of the screen shows the greenhouse. When something is wrong, like
          a plant that has not been cut yet, the game says so in plain words instead of failing
          silently.
        </p>
        <figure className={cs.figure}>
          <img src={`${BASE}/bulletin-board.png`} alt="In-game cork bulletin board with customer letters and the grafting guide pinned up" className={cs.media} />
          <figcaption className={cs.caption}>
            The letters live on a cork board in the greenhouse, so reading your mail stays part of the world.
          </figcaption>
        </figure>
        <div className={g.pair}>
          <figure className={cs.figure} style={{ margin: 0 }}>
            <img src={`${BASE}/tooltip-notification.png`} alt="The notification system, with a mail banner, an alert bubble, and an in-hand tooltip reading Scion: Pollinates Self" className={cs.media} />
            <figcaption className={cs.caption}>
              The notifications are a mail banner, an alert bubble for something new, and an in-hand
              tooltip that names the trait you are carrying.
            </figcaption>
          </figure>
          <figure className={cs.figure} style={{ margin: 0 }}>
            <img src={`${BASE}/thankyou-letter.png`} alt="A customer's handwritten thank-you letter, signed Granny" className={cs.media} />
            <figcaption className={cs.caption}>The customer sends a thank-you letter once their plant arrives.</figcaption>
          </figure>
        </div>
      </Section>

      {/* ── Constraints ── */}
      <Section id="constraints" label="Constraints" claim="I changed some designs to fit the time the artists and engineers had.">
        <div className={cs.stack} style={{ marginTop: 0 }}>
          <div className={cs.block}>
            <p className={cs.blockTitle}>Limited art time</p>
            <p className={cs.blockBody}>
              I wanted more of the UI to live in the world instead of floating on top of it. With the
              art time we had, we could not model every surface, so some screens stayed as overlays. I
              made those feel handmade, papery and hand-lettered, so they still read as part of the
              world rather than a separate layer.
            </p>
          </div>
          <div className={cs.block}>
            <p className={cs.blockTitle}>Early engineering placeholders</p>
            <p className={cs.blockBody}>
              Some designs had to fit placeholders the engineers built early to save time. On the
              title screen, I simplified my layout to match the placeholder already in the scene
              rather than ask for a rebuild mid-jam.
            </p>
          </div>
        </div>
        <div className={cs.wide}>
          <div className={g.pair}>
            <figure className={cs.figure} style={{ margin: 0 }}>
              <HoverClip
                src={`${BASE}/title-designed-hover.mp4`}
                poster={`${BASE}/title-designed-poster.jpg`}
                label="The title screen as designed, with Start Game, Settings and Exit as paper tabs stacked on the left edge, and Start Game turning green on hover"
              />
              <figcaption className={cs.caption}>In my design the tabs sit on the left edge and turn green on hover.</figcaption>
            </figure>
            <figure className={cs.figure} style={{ margin: 0 }}>
              <img src={`${BASE}/title-menu.png`} alt="Graft! title screen as shipped, with three buttons in a row along the bottom of a soft 3D greenhouse" className={cs.media} />
              <figcaption className={cs.caption}>The shipped title screen has buttons that follow the placeholder row already in the scene.</figcaption>
            </figure>
          </div>
        </div>
      </Section>

      {/* ── What's Next ── */}
      <Section id="next" label="Next Steps" claim="I would move the trait and grafting screens into the game world.">
        {NEXT.map((n) => (
          <p key={n.title} className={cs.prose}>{n.body}</p>
        ))}
      </Section>
    </CaseStudyLayout>
  )
}
