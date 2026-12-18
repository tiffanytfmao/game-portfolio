import CaseStudyLayout, { Section } from '../../components/CaseStudyLayout/CaseStudyLayout'
import { asset } from '../../utils/asset'
import cs from './caseStudy.module.css'
import h from './HideAndSqueak.module.css'
import PeakChart from './PeakChart'

/* Wording on this page is taken from Tiffany's Gate 3 deck and speaker
   notes and from her thesis (docs/thesis-final in the Thesis Game repo).
   Change it there first, or ask her, before rewording it here. */

const BASE = asset('hide and squeak assets')
const PLAY_URL = 'https://hide-and-squeak-1ksq.onrender.com'

const SECTIONS = [
  { id: 'overview',   label: 'Overview' },
  { id: 'terms',      label: 'Four Terms' },
  { id: 'why',        label: 'Why It Matters' },
  { id: 'survey',     label: 'Survey' },
  { id: 'peak',       label: 'Playing PEAK' },
  { id: 'game',       label: 'The Game' },
  { id: 'playtests',  label: 'Playtests' },
  { id: 'guidelines', label: 'Seven Guidelines' },
  { id: 'next',       label: 'Next Steps' },
]

const META = [
  { label: 'When',    value: 'Fall 2026' },
  { label: 'Role',    value: 'Product designer, MDes thesis' },
  { label: 'Advisor', value: 'Yoon Bahk' },
  { label: 'Built',   value: 'Web game, built with an AI coding agent' },
]

const SCOPE = [
  ['Research', 'Survey of 12 co-op players, a PEAK session, 2 practitioner interviews'],
  ['Design', 'Game design, UX and UI, art, four playtest rounds'],
  ['Result', 'A playable web game and seven guidelines. All groups said they found it fun and would play again.'],
]

/* Small pieces of game art beside section headings. Decorative only. */
const DECO = {
  terms:      ['person-1.png'],
  why:        ['monster-wandering.png'],
  survey:     ['person-2.png'],
  peak:       ['monster-listening.png'],
  game:       ['person-4.png', 'key.png'],
  playtests:  ['person-3.png', 'revive-charm.png'],
  guidelines: ['monster-coming-toward-sound.png'],
  next:       ['person-5.png', 'monster-asleep.png'],
}

function Deco({ id }) {
  return (
    <div className={h.deco} aria-hidden="true">
      {DECO[id].map((src) => (
        <img key={src} src={`${BASE}/${src}`} alt="" loading="lazy" className={src.startsWith('person') ? h.decoPerson : src.startsWith('monster') ? h.decoMonster : h.decoItem} />
      ))}
    </div>
  )
}

const TERMS = [
  ['Friendslop', 'Relatively simple co-op games where the majority of the entertainment comes from the group dynamics and improvisation of the players themselves (Wood, 2025).'],
  ['Proximity chat', 'You can only hear nearby characters.'],
  ['DHH', 'Deaf and hard of hearing.'],
  ['Mixed-hearing', 'Friends with different hearing who play together.'],
]

const SURVEY = [
  ['92%', 'usually miss something a teammate says due to several people talking at once.'],
  ['42%', 'said questions directed to them are the worst kind of speech to miss.'],
  ['75%', 'said danger nearby is the worst game sound to miss.'],
  ['25%', 'said they stopped playing a co-op game or felt discouraged because keeping up with voices or sounds was too hard.'],
]

const METHODS = [
  ['Voice', 'Whisper 3.5, talk 7, shout 15', 'None'],
  ['Typed chat', '7, same as talk', 'Typing stops the player'],
  ['Ping', '3.5, plus a team-wide marker', '2-second cooldown'],
  ['Emote', '3.5 to 15', '1-second cooldown'],
  ['Scream', '17.5', '8-second cooldown'],
]

const CHANGES = [
  ['Rings the whole time someone talked', 'One soft glow for each player'],
  ['Caption bubbles with too much text', 'Short captions with the speaker’s name'],
  ['A lobby with too much text', 'A foyer players walk around to try each control'],
]

const GUIDELINES = [
  {
    text: 'Key sounds that impact gameplay are translated into visuals for everyone directly as part of the game.',
    body: 'In Hide & Squeak the visualized sound is what the monster follows. Hearing and DHH players all rely on the same visual indicators.',
    images: [{ src: 'g1-glow.jpg', alt: 'A player talking in a round: a soft glow shows how far her voice reaches, a caption with her name sits above her, and a marker shows where the monster is' }],
  },
  {
    text: 'Each key sound should get a one-time easily identifiable visual indicator rather than a continuous visual stream.',
    body: 'My first iteration drew rings the whole time someone talked, and testers found it too stimulating, which was backed by previous research (Wuertz et al., 2018). After the last playtest the rings still felt too prominent, so the game now shows each player’s sound as one soft glow.',
    images: [{ src: 'g2-one-glow.jpg', alt: 'Two players in a lit room, one talking and one typing, each with a soft glow around them' }],
  },
  {
    text: 'Captions are short and identify the speaker.',
    body: 'The shorter the time it takes to read and process one, the better, because while you’re reading a long caption you can’t watch the other parts of the game.',
    images: [
      { src: 'g3-caption.jpg', alt: 'A caption bubble in Hide and Squeak: a short line of speech with the speaker’s name and face on a tag above it' },
      { src: 'g3-transcript.jpg', alt: 'The chat transcript in Hide and Squeak: three recent lines in a column, each starting with the speaker’s face and name in their colour' },
    ],
  },
  {
    text: 'Ways to communicate without voice are built into the game itself.',
    body: 'Typed chat, pings and emotes are built into Hide & Squeak. Players should not have to make a game accessible for themselves, since it puts the burden on the people who need it most.',
    images: [{ src: 'g4-foyer-controls.jpg', alt: 'The foyer with the controls listed beside it: ping, emote, scream and chat, while one player types and two talk' }],
  },
  {
    text: 'All methods of communication should have the same impact in game and take similar effort.',
    body: 'A typed line makes the same glow as a spoken one, and pings and emotes take one click or drag while you keep moving.',
    images: [{ src: 'g5-emote-wheel.jpg', alt: 'The emote wheel open around a player: haha, here, a question mark, run and wait, one per direction' }],
  },
  {
    text: 'Succeeding does not depend on speaking, and time-sensitive information should not rely on speech alone.',
    body: null,
    images: [{ src: 'g6-monster-following.jpg', alt: 'A full round screen: the monster follows two players through a hallway with a marker over it, the Settings button at the top, the minimap and the sound controls at the bottom' }],
  },
  {
    stack: true,
    text: 'Allow each player to set volume by source, mono or stereo, and how sensitive the game is to their voice.',
    body: 'People have different ways of processing audio. One DHH player could not monitor his volume and a shout gave away his hiding spot, so I added a mic check to adjust in-game volume perception.',
    images: [
      { src: 'g7-settings-general.png', alt: 'The General tab of Settings: difficulty and text size, with the controls listed below' },
      { src: 'g7-settings-audio.png', alt: 'The Audio tab of Settings: microphone mode, captions, mono or stereo, master, sound effect and music volume, and a Redo Mic Test button' },
    ],
  },
]

function Shot({ src, alt }) {
  return (
    <figure className={cs.figure} style={{ margin: 0 }}>
      <img src={`${BASE}/${src}`} alt={alt} className={cs.media} loading="lazy" />
    </figure>
  )
}

export default function HideAndSqueak() {
  return (
    <CaseStudyLayout
      id="hideandsqueak"
      layout="single"
      title="Hide & Squeak: Building Access to Player Talk into a Co-op Game for Mixed-Hearing Groups"
      breadcrumbLabel="Hide & Squeak"
      meta={META}
      heroMedia={{ src: `${BASE}/g1-glow.jpg`, alt: 'A round of Hide and Squeak seen from above: two players stand in a lit circle of the mansion, a soft glow shows how far one player’s voice reaches, a caption with her name, Isabella, sits above her, and a marker in the corner points toward the monster', maxWidth: 1680 }}
      sections={SECTIONS}
      tags={['Game Design', 'Accessibility', 'Research', 'Multiplayer']}
      skipTo="guidelines"
      skipLabel="Skip to the guidelines"
      variant="warm"
    >
      {/* ── Overview ── */}
      <Section
        id="overview"
        label="Overview"
        claim="I designed a co-op game, and seven guidelines for developers, so deaf, hard of hearing, and hearing friends can play together."
      >
        <p className={cs.prose}>
          Many co-op multiplayer games run on voice chat, and players who cannot hear or understand
          it get left out of the fun or end up relying on their friends, while accessibility usually
          gets tacked on at the end of development.
        </p>
        <p className={cs.prose}>
          I wanted to know how a game's own mechanics could help deaf, hard of hearing, and hearing
          friends communicate. I surveyed co-op players, ran a play session of PEAK, interviewed two
          accessibility practitioners and ran four rounds of playtests with friends.
        </p>
        <table className={h.table}>
          <tbody>
            {SCOPE.map(([k, v]) => (
              <tr key={k}><td>{k}</td><td>{v}</td></tr>
            ))}
          </tbody>
        </table>
        <a className={h.title} href={PLAY_URL} target="_blank" rel="noopener noreferrer" aria-label="Play Hide & Squeak (opens the game)">
          <video autoPlay muted loop playsInline poster={`${BASE}/title-screen-poster.jpg`} aria-hidden="true">
            <source src={`${BASE}/title-screen.webm`} type="video/webm" />
            <source src={`${BASE}/title-screen.mp4`} type="video/mp4" />
          </video>
        </a>
        <p className={cs.prose}>
          <a className={cs.proseLink} href={PLAY_URL} target="_blank" rel="noopener noreferrer">
            Play Hide &amp; Squeak ↗
          </a>
        </p>
      </Section>

      {/* ── Four Terms ── */}
      <Section id="terms" aside={<Deco id="terms" />} label="Four Terms" claim="I want to introduce four terms before we start.">
        <table className={h.table}>
          <tbody>
            {TERMS.map(([term, def]) => (
              <tr key={term}><td>{term}</td><td>{def}</td></tr>
            ))}
          </tbody>
        </table>
      </Section>

      {/* ── Why It Matters ── */}
      <Section
        id="why" aside={<Deco id="why" />}
        label="Why It Matters"
        claim="Most of the fun in these games comes from friends talking to each other."
      >
        <p className={cs.prose}>
          Players who did not speak in games were overlooked, and silence could be interpreted as
          hostility (Wadley et al., 2015). So what happens to players who can’t hear or process
          audio when games rely solely on voice chat?
        </p>
        <p className={cs.prose}>
          The answer is usually captions. However, even at larger game companies, accessibility is
          usually tacked on at the end and disabled users are rarely directly tested with.
        </p>
      </Section>

      {/* ── Survey ── */}
      <Section
        id="survey" aside={<Deco id="survey" />}
        label="Survey"
        claim="I surveyed twelve co-op game players, a third of which were DHH or had an audio processing disorder."
      >
        <table className={h.table}>
          <tbody>
            {SURVEY.map(([n, line]) => (
              <tr key={n}><td>{n}</td><td>{line}</td></tr>
            ))}
          </tbody>
        </table>
        <p className={cs.prose}>
          So my question was, how can a cooperative game support communication between deaf, hard
          of hearing, and hearing players through its core mechanics?
        </p>
      </Section>

      {/* ── Playing PEAK ── */}
      <Section
        id="peak" aside={<Deco id="peak" />}
        label="Playing PEAK"
        claim="I ran sessions of PEAK to explore how DHH players interact with friendslop games."
      >
        <p className={cs.prose}>
          PEAK is a co-op climbing game with proximity chat and no text chat. I played it with four
          friends, one of whom, who I’ll call Player 1, is fully deaf and uses a cochlear implant.
          She expects to be babysat or left out in multiplayer games.
        </p>
        <PeakChart />
        <p className={h.quote}>“I could see that people were talking and I was like, damn, that’s too bad.”</p>
        <p className={cs.prose}>
          In the third round a friend played the part of a captioning tool and summarized to P1 what
          the others said. Most information was relayed to her fifteen to twenty seconds late, so it
          often felt no longer useful and she still felt isolated.
        </p>
        <p className={cs.prose}>
          P1 also said she did not want or expect every game to be accessible, just at least one she
          could play with her friends. This pushed me to design one game instead of a universal
          solution.
        </p>
      </Section>

      {/* ── The Game ── */}
      <Section
        id="game" aside={<Deco id="game" />}
        label="The Game"
        claim="I built a game, Hide & Squeak, to test what I had learned."
      >
        <p className={cs.prose}>
          Players sneak through a mansion collecting keys while a monster that only hears hunts them.
          Sounds in the game are drawn on screen so that everyone can see them. Players can also
          type, ping or emote instead of talking, and all of them count as sound to the monster.
        </p>
        <table className={h.table}>
          <thead>
            <tr><th>Method</th><th>Range in tiles</th><th>Cost</th></tr>
          </thead>
          <tbody>
            {METHODS.map(([m, r, c]) => (
              <tr key={m}><td>{m}</td><td>{r}</td><td>{c}</td></tr>
            ))}
          </tbody>
        </table>
        <figure className={cs.figure}>
          <video
            className={cs.media}
            src={`${BASE}/glow-monster.mp4`}
            poster={`${BASE}/glow-monster-poster.jpg`}
            aria-label="In a mansion corridor a speech bubble reading over here appears above the player Tiff, rings of light spread out from her, and the monster turns and walks toward her as she runs away"
            controls muted loop playsInline preload="metadata"
          />
        </figure>
        <figure className={`${cs.figure} ${cs.wide}`}>
          <img src={`${BASE}/mansion-map.jpg`} alt="The full map of the mansion in Hide and Squeak, painted rooms seen from above: bedrooms, a dining room, a conservatory with a fountain, a ballroom and a foyer" className={cs.media} loading="lazy" />
        </figure>
      </Section>

      {/* ── Playtests ── */}
      <Section
        id="playtests" aside={<Deco id="playtests" />}
        label="Playtests"
        claim="All groups said they found it fun and would play again."
      >
        <p className={cs.prose}>
          I ran four playtest rounds with friends. Two players never spoke, one by choice and one who
          is deaf, and both went unheard by the monster and found more keys than anyone else in their
          round. But sizing the sound by loudness can penalise DHH speakers who cannot hear their own
          voice.
        </p>
        <table className={h.table}>
          <thead>
            <tr><th>Before</th><th>After</th></tr>
          </thead>
          <tbody>
            {CHANGES.map(([before, after]) => (
              <tr key={before}><td>{before}</td><td>{after}</td></tr>
            ))}
          </tbody>
        </table>
      </Section>

      {/* ── Seven Guidelines ── */}
      <Section
        id="guidelines" aside={<Deco id="guidelines" />}
        label="Seven Guidelines"
        claim="What I learned from building and testing the game became seven guidelines."
      >
        {GUIDELINES.map((g, i) => (
          <div key={g.text} className={h.guideline}>
            <p className={h.guidelineText}>{`${i + 1}. ${g.text}`}</p>
            {g.body && <p className={cs.prose}>{g.body}</p>}
            {g.images.length === 1 ? (
              <Shot {...g.images[0]} />
            ) : (
              <div className={g.stack ? h.stack : h.pair}>
                {g.images.map((img) => <Shot key={img.src} {...img} />)}
              </div>
            )}
          </div>
        ))}
      </Section>

      {/* ── Next Steps ── */}
      <Section
        id="next"
        label="Next Steps"
        claim="I learned that accessibility is less about adding more features and visuals and more about how to design information directly into the system."
      >
        <p className={cs.prose}>
          Next I want to test with more DHH players in a remote setting, try the guidelines on a
          different kind of co-op game, and work with game developers to iterate on them for a wider
          set of games.
        </p>
        <Deco id="next" />
      </Section>
    </CaseStudyLayout>
  )
}
