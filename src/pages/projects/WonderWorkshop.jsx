import { useState, useEffect, useRef, useCallback } from 'react'
import { Link } from 'react-router-dom'
import CatSprite from '../../components/CatSprite/CatSprite'
import NextCaseStudy from '../../components/NextCaseStudy/NextCaseStudy'
import { asset } from '../../utils/asset'
import { scrollToId } from '../../utils/scroll'
import { useDocumentTitle } from '../../hooks/useDocumentTitle'
import styles from './WonderWorkshop.module.css'
import './layouts/single-wonder.css'

const BASE = asset('wonder workshop assets')

const SECTIONS = [
  { id: 'overview',    label: 'Overview' },
  { id: 'problem',     label: 'The Problem' },
  { id: 'inspiration', label: 'Inspiration' },
  { id: 'pivot',       label: 'The Pivot' },
  { id: 'game',        label: 'The Game' },
  { id: 'access',      label: 'Accessibility' },
  { id: 'decisions',   label: 'Design Decisions' },
  { id: 'try-it',      label: 'Try It' },
  { id: 'research',    label: 'User Testing' },
  { id: 'next-steps',  label: 'Next Steps' },
  { id: 'reflection',  label: 'Reflection' },
]

const TAGS = ['Game Design', 'Education', 'Children 9–12', 'UX/UI', 'Research']

const INSPIRATION = [
  {
    id: 'pokemon',
    name: 'Pokémon TCG Pocket',
    category: 'Battle Card',
    gif: `${BASE}/pokemon-pokemon-tcg-pocket.gif`,
    desc: 'Physical attachment to characters makes abstract mechanics feel personal. This game is also where we first saw the tension between collecting and creating.',
  },
  {
    id: 'kabuto',
    name: 'Kabuto Park',
    category: 'Battle Game',
    gif: `${BASE}/kabuto%20park.gif`,
    desc: 'Kabuto Park showed that handcraft and card battles can share one loop. It also showed where that loop starts to put the battle ahead of the making.',
  },
  {
    id: 'animalcrossing',
    name: 'Animal Crossing',
    category: 'Cozy World',
    gif: `${BASE}/animal%20crossing.gif`,
    desc: 'Animal Crossing was our reference for pacing and tone. Nobody rushes the player, and the game rewards coming back more than grinding.',
  },
  {
    id: 'kiln',
    name: 'Kiln',
    category: 'Creativity Game',
    gif: `${BASE}/kiln.gif`,
    desc: 'In Kiln, what you make has consequences in the game world. It showed us that making works as a game mechanic as well as a teaching method.',
  },
  {
    id: 'deyoungsters',
    name: 'DeYoungsters Studio',
    category: 'Physical Activity',
    gif: `${BASE}/deyoungsters_gif.gif`,
    desc: 'DeYoungsters Studio is an in-museum program where kids make things in a structured but open-ended setting. Watching its facilitators gave us the idea of characters as guides.',
  },
  {
    id: 'sbma',
    name: 'SBMA Piece by Piece',
    category: 'Physical Activity',
    gif: `${BASE}/SBMA%20Piece%20by%20Piece.webp`,
    desc: 'These collage workshops give children a brief and the freedom to interpret it. Every craft assignment in the game follows that structure.',
  },
]

const QUOTES = [
  {
    text: '"I like that you can pick your task. In other games you just get a list of jobs you have to do."',
    insight: 'Kids named choosing their own task as something different from what they expected.',
  },
  {
    text: '"I wish I could move around and go to different places within the workshop."',
    insight: 'Kids consistently wanted to explore beyond one room. They asked for a bigger world, more characters and more areas.',
  },
  {
    text: '"I imagine playing this at home and with friends... doing the crafts together."',
    insight: 'The game is single-player, but kids immediately imagined doing the physical crafts together while each played on their own device.',
  },
]

const NEXT_STEPS = [
  { icon: '🏘', title: 'Bigger world', desc: 'Add more areas of the workshop, a larger town and more character types.' },
  { icon: '⚗️', title: 'New learning categories', desc: 'Add science projects and engineering builds alongside basic crafting.' },
  { icon: '📷', title: 'Computer vision', desc: 'Evaluate completed physical crafts through photos, with safety filtering.' },
  { icon: '🤝', title: 'Safe sharing', desc: 'Let kids show finished work to friends or classrooms.' },
  { icon: '🔊', title: 'Character voice-over', desc: 'Read every task and line of dialogue aloud, so a kid who is still learning to read fluently can follow the story.' },
  { icon: '📝', title: 'Transcripts for everything', desc: 'Provide a text version of every spoken line and step-by-step build, so kids can read at their own pace and play without audio.' },
]

/* Accessibility decisions that were made during the build, kept to what the
   team actually did. Voice-over and transcripts are in NEXT_STEPS above,
   because they are the honest gap rather than a shipped feature. */
const ACCESS_NOTES = [
  {
    title: 'Type is sized for a nine-year-old reader',
    body: 'Body copy sits at 16px minimum and dialogue runs larger, in a rounded sans with open counters and unambiguous letterforms. Nothing important is set below 14px, and no line of instruction runs past roughly 60 characters.',
  },
  {
    title: 'Every color pair meets a contrast minimum',
    body: 'The workshop palette is warm and low-saturation, so text and background colors can end up too close to read easily. Text and its background were checked to at least 4.5:1, and interface controls to 3:1, with the hand-painted backgrounds darkened behind any text that sits on them.',
  },
  {
    title: 'Colour is never the only signal',
    body: 'Task states, categories, and character cues carry a shape or a label alongside the color, so nothing depends on telling two warm tones apart.',
  },
  {
    title: 'The game has no timers and no failure states',
    body: 'We first chose this for tone, because we did not want the game to rush the player. It also helps slower readers, because nothing expires, a slow read costs nothing, and a task can be left and returned to.',
  },
]

export default function WonderWorkshop() {
  useDocumentTitle('Wonder Workshop')
  const [activeSection, setActiveSection] = useState('overview')
  const [catY, setCatY] = useState(0)
  const sectionRefs = useRef({})
  const navItemRefs = useRef({})
  const navRef = useRef(null)

  // Track active section via IntersectionObserver
  useEffect(() => {
    const observers = []
    const options = { rootMargin: '-15% 0px -70% 0px', threshold: 0 }
    SECTIONS.forEach(({ id }) => {
      const el = sectionRefs.current[id]
      if (!el) return
      const obs = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) setActiveSection(id)
      }, options)
      obs.observe(el)
      observers.push(obs)
    })
    return () => observers.forEach(o => o.disconnect())
  }, [])

  // Move cat to active nav item
  useEffect(() => {
    const itemEl = navItemRefs.current[activeSection]
    const navEl = navRef.current
    if (!itemEl || !navEl) return
    const navRect = navEl.getBoundingClientRect()
    const itemRect = itemEl.getBoundingClientRect()
    setCatY(itemRect.top - navRect.top + itemRect.height / 2 - 16)
  }, [activeSection])

  const scrollToSection = useCallback((id) => {
    const el = sectionRefs.current[id]
    if (!el) return
    // Lenis owns the scroll position while it is mounted, which makes a raw
    // window.scrollTo a no-op — the sidebar and the skip button were not
    // moving the page at all. utils/scroll.js is the single scroller.
    scrollToId(id, { offset: -80 })
    // Focus follows the scroll. Without this a keyboard user activates a
    // sidebar link and their focus is still in the sidebar, so the next Tab
    // takes them to the following nav item rather than into the section.
    el.focus({ preventScroll: true })
  }, [])

  return (
    <div
      className={styles.page}
      data-cs="page" data-page="wonder"
      // This page has its own shell, so it reads the layout the same way
      // CaseStudyLayout does: ?layout=split shows the earlier layout.
      data-layout={new URLSearchParams(window.location.search).get('layout') || 'single'}
    >
      {/* Back */}
      <Link to="/" className={styles.backBtn}>
        <span className={styles.backDiamond} aria-hidden="true">◆</span> Back
      </Link>

      {/* Title and facts, on the same grid as the body so they line up with the article */}
      <div className={styles.body} style={{ paddingTop: 'var(--space-16)', paddingBottom: 0 }}>
        <div aria-hidden="true" />
        <header>
          <h1 className={styles.projectTitle}>Wonder Workshop</h1>
          <div className={styles.metaRow}>
            <div className={styles.metaItem}><span className={styles.metaKey}>Year</span><span className={styles.metaVal}>2026</span></div>
            <div className={styles.metaItem}><span className={styles.metaKey}>Team</span><span className={styles.metaVal}>4 people</span></div>
            <div className={styles.metaItem}><span className={styles.metaKey}>Class</span><span className={styles.metaVal}>DESINV211 · UC Berkeley</span></div>
            <div className={styles.metaItem}><span className={styles.metaKey}>Platform</span><span className={styles.metaVal}>Browser · Mobile</span></div>
          </div>
        </header>
      </div>

      {/* Hero */}
      <div className={styles.hero}>
        <img
          src={`${BASE}/Hero-animation-WITH%20TITLE.gif`}
          alt="The Wonder Workshop title card shows the hand-painted workshop interior with its craft-material characters moving around it."
          className={styles.heroGif}
        />
        <div className={styles.heroFooter}>
          <div className={styles.tags}>
            {TAGS.map(t => <span key={t} className={styles.tag}>{t}</span>)}
          </div>
          <button
            className={styles.skipBtn}
            onClick={() => scrollToSection('decisions')}
          >
            Skip to solution ◆
          </button>
        </div>
      </div>

      {/* Body */}
      <div className={styles.body}>

        {/* ── Sidebar ── */}
        <aside className={styles.sidebar}>
          <nav ref={navRef} className={styles.sideNav} aria-label="Case study navigation">
            <div
              className={styles.catIndicator}
              style={{ transform: `translateY(${catY}px)` }}
              aria-hidden="true"
            >
              <CatSprite variant="idle" size="sm" />
            </div>
            {SECTIONS.map(({ id, label }) => (
              <button
                key={id}
                ref={el => { navItemRefs.current[id] = el }}
                className={`${styles.navItem} ${activeSection === id ? styles.navActive : ''}`}
                onClick={() => scrollToSection(id)}
                aria-current={activeSection === id ? 'true' : undefined}
              >
                {label}
              </button>
            ))}
          </nav>
        </aside>

        {/* ── Content ── */}
        <article className={styles.content}>

          <img
            src={`${BASE}/gameplay%202.jpeg`}
            alt="In the Wonder Workshop game screen, Barnaby the dog stands in the workshop and asks who needs help today, beside a clipboard with three character cards for Hugh, Puff and Rowan, each listing suggested craft supplies."
            style={{ display: 'block', width: '100%', height: 'auto', borderRadius: 'var(--radius-md)', marginBottom: 'var(--space-10)' }}
          />

          {/* Overview */}
          <section id="overview" ref={el => { sectionRefs.current['overview'] = el }} tabIndex={-1} className={styles.section}>
            <span className={styles.sectionLabel}>Overview</span>
            <p className={styles.tagline}>Characters give children craft tasks, and the children build each one by hand with real materials.</p>

            <p className={styles.prose}>
              Wonder Workshop is a browser-based crafting game for children aged 9 to 12, set inside a hand-built workshop world where kids complete real physical craft tasks alongside material-based creature characters. We set out to design a game that <strong>supports creativity</strong> instead of rewarding consumption.
            </p>

            <div className={styles.roleBlock}>
              <div className={styles.roleCols}>
                <div>
                  <h2 className={styles.sectionLabel}>My Role</h2>
                  <ul className={styles.roleList}>
                    <li>I worked on ideation and concept direction.</li>
                    <li>I pitched the original critter mechanic.</li>
                    <li>I advocated for the pivot.</li>
                    <li>I painted all the background assets by hand.</li>
                    <li>I designed the characters.</li>
                    <li>I designed the full UI, including buttons, icons and interface.</li>
                  </ul>
                </div>
                <div>
                  <h2 className={styles.sectionLabel}>Team</h2>
                  <ul className={styles.roleList}>
                    <li>Ajia Grant</li>
                    <li>Olivia Martinoli Issler</li>
                    <li>Isabella Fiorante</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* The Problem */}
          <section id="problem" ref={el => { sectionRefs.current['problem'] = el }} tabIndex={-1} className={`${styles.section} ${styles.sectionRelative}`}>
            <img src={`${BASE}/happyhugh.gif`} alt="" className={styles.charFloatRight} />
            <h2 className={styles.sectionLabel}>The Problem</h2>

            <p className={styles.prose}>
              Children 9 to 12 are growing up in digital environments optimized for personalization and continuous engagement. These platforms <strong>shape behavior, habits, and identity</strong> at the age when all three are easiest to change. Reward-seeking consistently develops before critical thinking, so children interact with algorithmic systems without understanding how the content they see is selected or why.
            </p>

            <blockquote className={styles.hmw}>
              How might we create a healthy digital space that encourages creativity and critical thinking?
            </blockquote>

            <div className={styles.contextGrid}>
              <div className={styles.contextItem}>
                <span className={styles.contextLabel}>Audience</span>
                <p className={styles.contextText}>Children aged 9 to 12 are early digital natives who are capable of guided learning, reflection and growing creative independence.</p>
              </div>
              <div className={styles.contextItem}>
                <span className={styles.contextLabel}>Setting</span>
                <p className={styles.contextText}>Kids can play it on home devices, at school and with friends, where they already spend time.</p>
              </div>
              <div className={styles.contextItem}>
                <span className={styles.contextLabel}>Age range</span>
                <p className={styles.contextText}>Media habits are forming at this age while creativity is still highly flexible, so we wanted to reach children before those habits set.</p>
              </div>
            </div>
          </section>

          {/* Inspiration */}
          <section id="inspiration" ref={el => { sectionRefs.current['inspiration'] = el }} tabIndex={-1} className={styles.section}>
            <h2 className={styles.sectionLabel}>Inspiration</h2>
            <p className={styles.prose}>We looked at four games and two in-person programs. Each card says what we took from it.</p>

            <div className={styles.inspoGrid}>
              {INSPIRATION.map(item => (
                <div key={item.id} className={styles.inspoCard}>
                  <div className={styles.inspoMedia}>
                    {item.gif
                      ? <img src={item.gif} alt={item.name} className={styles.inspoImg} />
                      : <div className={styles.inspoColor} style={{ background: item.color }} />
                    }
                    <div className={styles.inspoOverlay}>
                      <span className={styles.inspoCategory}>{item.category}</span>
                      <p className={styles.inspoDesc}>{item.desc}</p>
                    </div>
                  </div>
                  <p className={styles.inspoName}>{item.name}</p>
                </div>
              ))}
            </div>
          </section>

          {/* The Pivot */}
          <section id="pivot" ref={el => { sectionRefs.current['pivot'] = el }} tabIndex={-1} className={`${styles.section} ${styles.sectionRelative}`}>
            <h2 className={styles.sectionLabel}>The Pivot</h2>

            <div className={styles.pivotVisual} style={{ flexDirection: 'column', alignItems: 'stretch' }}>
              <figure className={styles.pivotFig}>
                <img src={`${BASE}/skrawl%20screns.png`} alt="These screens come from Skrawl, the initial prototype." className={styles.pivotImg} />
                <figcaption className={styles.pivotCaption}>The initial prototype used a critter battle system.</figcaption>
              </figure>
              <figure className={styles.pivotFig}>
                <img src={`${BASE}/gameplay%201.jpeg`} alt="In the final game, Barnaby the dog stands in the workshop beside a thought bubble that shows a light bulb, three faces and a cracked mug." className={styles.pivotImg} />
                <figcaption className={styles.pivotCaption}>The final game is Wonder Workshop.</figcaption>
              </figure>
            </div>

            <img src={`${BASE}/Mentordog.gif`} alt="" className={`${styles.charFloatRight} ${styles.charFloatRightLow}`} />
            <h3 className={styles.pivotSubhead}>The initial concept</h3>
            <p className={styles.prose}>
              Our original pitch was a Pokédex-style battle card game. Kids craft physical creatures, an app scans them, and the app assigns stats based on how each one was made. It counts the colors used and checks for 3D elements, unusual materials and natural objects. The creatures battle a grey algorithmic antagonist. The game had five stats, turn structures and threat cards. The mechanic was coherent and the concept worked.
            </p>

            <h3 className={styles.pivotSubhead}>Feedback from Common Sense Media</h3>
            <p className={styles.prose}>
              After sharing our concept with experts at Common Sense Media, we started asking whether the battle mechanics were serving our goals or just being the most compelling part of the system. They told us that reward loops built around collecting and leveling stats make children care about the stats more than the making. <strong>We had designed a game where you craft to win.</strong> We wanted a game where children craft because they enjoy crafting.
            </p>

            <p className={styles.prose}>
              We removed the competitive systems and <strong>rebuilt the game with making at its center</strong>. The result was Wonder Workshop, which is slower, narrative-driven and structured around characters and story instead of scores.
            </p>

            <div className={styles.videoCard}>
              <video
                src={`${BASE}/skrawl%20prototype.mp4`}
                controls
                muted
                playsInline
                preload="metadata"
                className={styles.prototypeVideo}
                aria-label="Screen recording of the Skrawl initial prototype"
              />
              <p className={styles.videoCaption}>
                This is the initial prototype, which used critter battles.{' '}
                <span className={styles.videoDesc}>
                  The silent screen recording shows a crafted creature being
                  scanned, given five stats and played against a grey opponent
                  in a turn-based card battle.
                </span>
              </p>
            </div>
          </section>

          {/* The Game */}
          <section id="game" ref={el => { sectionRefs.current['game'] = el }} tabIndex={-1} className={styles.section}>
            <h2 className={styles.sectionLabel}>The Game</h2>

            <p className={styles.prose}>
              Wonder Workshop is a single-player crafting game for kids 9 to 12, set in a cozy workshop world. Characters made of craft materials give you small making tasks. You build the real thing with your own hands and materials, then keep it in a scrapbook. There is no rush and no way to lose.
            </p>

            <div className={styles.contextGrid}>
              <div className={styles.contextItem}>
                <span className={styles.contextLabel}>Choice of task</span>
                <p className={styles.contextText}>You choose what to make next, rather than working down a fixed list of chores.</p>
              </div>
              <div className={styles.contextItem}>
                <span className={styles.contextLabel}>Physical crafts</span>
                <p className={styles.contextText}>Each task is a physical craft you build offline with real materials, guided step by step.</p>
              </div>
              <div className={styles.contextItem}>
                <span className={styles.contextLabel}>Characters give the tasks</span>
                <p className={styles.contextText}>Material-based creatures hand out the tasks and react to what you make, so every craft has a reason behind it.</p>
              </div>
              <div className={styles.contextItem}>
                <span className={styles.contextLabel}>Scrapbook</span>
                <p className={styles.contextText}>Finished crafts go into a personal scrapbook. There are no scores, no grades and no leaderboard.</p>
              </div>
            </div>

            <figure className={styles.pivotFig} style={{ marginTop: 'var(--space-8)', maxWidth: 560, marginInline: 'auto' }}>
              <img src={`${BASE}/gameplay%202.jpeg`} alt="Barnaby the dog stands in the Wonder Workshop world and asks who needs help today." className={styles.pivotImg} />
              <figcaption className={styles.pivotCaption}>A character sets you a task inside the workshop world.</figcaption>
            </figure>
          </section>

          {/* Accessibility */}
          <section id="access" ref={el => { sectionRefs.current['access'] = el }} tabIndex={-1} className={styles.section}>
            <h2 className={styles.sectionLabel}>Accessibility</h2>

            <p className={styles.prose}>
              The audience is nine to twelve, which is a range that contains kids
              reading two grades apart, kids using a tablet at arm's length, and
              kids who have never been asked to read an interface at all. We
              treated the four decisions below as requirements.
            </p>

            <div className={styles.accessGrid}>
              {ACCESS_NOTES.map(note => (
                <div key={note.title} className={styles.accessItem}>
                  <span className={styles.accessDiamond} aria-hidden="true">◆</span>
                  <div>
                    <h3 className={styles.accessTitle}>{note.title}</h3>
                    <p className={styles.accessBody}>{note.body}</p>
                  </div>
                </div>
              ))}
            </div>

          </section>

          {/* Design Decisions */}
          <section id="decisions" ref={el => { sectionRefs.current['decisions'] = el }} tabIndex={-1} className={styles.section}>
            <h2 className={styles.sectionLabel}>Design Decisions</h2>

            <div className={styles.decision}>
              <div className={styles.decisionMeta}>
                <span className={styles.decisionNum}>01</span>
                <h3 className={styles.decisionTitle}>A finished craft goes into the scrapbook and has no other use</h3>
              </div>
              <div className={styles.decisionSplit}>
                <div className={styles.decisionText}>
                  <p className={styles.prose}>Most mechanics give you something to do <em>with</em> what you make, which puts the making second. We removed that layer. A child crafts a thing and puts it in the scrapbook, and the task ends there.</p>
                  <p className={styles.prose}>When points are attached to something a child already enjoys, the points become the reason the child does it, and this is called the overjustification effect. Our first prototype gave every creature five stats, and the experts at Common Sense Media told us that stats like these become the point of the game.</p>
                  <p className={styles.prose}>There is a commercial reason as well. A game that relies on rewards has to keep supplying new ones, and a game built on making does not. We expect parents to pay for a game that gets their child making things.</p>
                </div>
                <img src={`${BASE}/gameplay%201.jpeg`} alt="Barnaby the dog talks about ideas, feelings and little problems, beside a thought bubble that shows a light bulb, three faces and a cracked mug." className={styles.decisionImg} />
              </div>
            </div>

            <div className={styles.decision}>
              <div className={styles.decisionMeta}>
                <span className={styles.decisionNum}>02</span>
                <h3 className={styles.decisionTitle}>A character asks for every task</h3>
              </div>
              <div className={styles.decisionSplit}>
                <img src={`${BASE}/gameplay%202.jpeg`} alt="Barnaby the dog asks who needs help today in the workshop." className={styles.decisionImg} />
                <div className={styles.decisionText}>
                  <p className={styles.prose}>A craft with no context feels like an assignment, so every task comes from a character with a problem. The child folds paper in order to help someone.</p>
                  <p className={styles.prose}>Children are most attached to fictional characters between nine and twelve, and they keep working longer when helping someone than when following an instruction. A wobbly result is also easier to accept, because the child made it for Hugh.</p>
                  <p className={styles.prose}>Kids come back for the characters, so the game does not need a constant supply of new levels.</p>
                </div>
              </div>
            </div>

            <div className={styles.decision}>
              <div className={styles.decisionMeta}>
                <span className={styles.decisionNum}>03</span>
                <h3 className={styles.decisionTitle}>The game has no grades and no failure states</h3>
              </div>
              <div className={styles.decisionSplit}>
                <div className={styles.decisionText}>
                  <p className={styles.prose}>Children make progress by finishing crafts. There is no grading, no leaderboard and no punishment when a craft goes wrong. Finished work goes in a scrapbook.</p>
                  <p className={styles.prose}>Scoring shifts a child from "what if I try this" to "will this be good enough." That suppresses experimentation, and experimentation is what the game is for.</p>
                  <p className={styles.prose}>Streaks can keep more players in the first week. They also drive players away, because a child who breaks a streak has to face how far behind they are when they return. We designed for children who are still playing after six months.</p>
                </div>
                <img src={`${BASE}/gameplay%203.jpeg`} alt="Hugh, a blue character in a white sweater, says that some like to stand out, beside a thought bubble that shows a color wheel." className={styles.decisionImg} />
              </div>
            </div>
          </section>

          {/* Try It */}
          <section id="try-it" ref={el => { sectionRefs.current['try-it'] = el }} tabIndex={-1} className={styles.section}>
            <h2 className={styles.sectionLabel}>Try It</h2>
            <p className={styles.prose}>
              Wonder Workshop is live and you can play it below. When a task says "done," the full version would repopulate with a more complex task in the same category.
            </p>

            <p className={styles.embedNote}>
              <span className={styles.embedNoteIcon} aria-hidden="true">◆</span>
              <span>
                The game below runs in an embedded frame and takes over the arrow
                keys while it has focus. Press <kbd>Esc</kbd> then <kbd>Tab</kbd> to
                step back out to the page, or open it in its own tab using the link
                underneath.
              </span>
            </p>

            <div className={styles.gameCard}>
              <div className={styles.gameFrameWrap}>
                <iframe
                  src="https://liv-iz.github.io/wonder-workshop/"
                  title="Play Wonder Workshop"
                  className={styles.gameFrame}
                  allowFullScreen
                />
              </div>
              <div className={styles.gameCardFooter}>
                <span className={styles.gameNote}>The game works best on mobile or tablet.</span>
                <a
                  href="https://liv-iz.github.io/wonder-workshop/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.gameLink}
                >
                  Open full screen ◆
                </a>
              </div>
            </div>
          </section>

          {/* User Testing */}
          <section id="research" ref={el => { sectionRefs.current['research'] = el }} tabIndex={-1} className={styles.section}>
            <h2 className={styles.sectionLabel}>User Testing</h2>

            <div className={styles.photoRow}>
              <img src={`${BASE}/kids%20in%20action.jpeg`} alt="A child draws with a marker at a table covered with markers and craft supplies during a playtest." className={styles.photo} />
              <img src={`${BASE}/users%20in%20action.jpeg`} alt="A tester builds a craft at a table while the game is open beside them." className={styles.photo} />
            </div>

            <div className={styles.quotesGrid}>
              {QUOTES.map((q, i) => (
                <div key={i} className={styles.quoteCard}>
                  <p className={styles.quoteText}>{q.text}</p>
                  <p className={styles.quoteInsight}>{q.insight}</p>
                </div>
              ))}
            </div>

            <div className={styles.findingsGrid}>
              {[
                'Some material lessons felt familiar to kids, suggesting room to expand into science and engineering projects.',
                'Kids gave positive feedback on the visuals and said they wanted more characters and areas to explore.',
                'Kids absorbed the onboarding text faster than we expected, despite the amount on screen.',
                'Kids spent more time off-screen than on-screen, which was the goal.',
              ].map((f, i) => (
                <div key={i} className={styles.finding}>
                  <span className={styles.findingDiamond} aria-hidden="true">◆</span>
                  <p className={styles.findingText}>{f}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Next Steps */}
          <section id="next-steps" ref={el => { sectionRefs.current['next-steps'] = el }} tabIndex={-1} className={styles.section}>
            <h2 className={styles.sectionLabel}>Next Steps</h2>
            <div className={styles.nextGrid}>
              {NEXT_STEPS.map(n => (
                <div key={n.title} className={styles.nextItem}>
                  <span className={styles.nextIcon} aria-hidden="true">{n.icon}</span>
                  <div>
                    <p className={styles.nextTitle}>{n.title}</p>
                    <p className={styles.nextDesc}>{n.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Reflection */}
          <section id="reflection" ref={el => { sectionRefs.current['reflection'] = el }} tabIndex={-1} className={`${styles.section} ${styles.sectionLast} ${styles.sectionRelative}`}>
            <img src={`${BASE}/Puff.gif`} alt="" className={`${styles.charFloatRight} ${styles.charFloatRightTop}`} />
            <h2 className={styles.sectionLabel}>Reflection</h2>
            <p className={styles.prose}>
              The critter battle system was coherent and technically interesting, and we had to build it before we could see what it was doing to our goals. The research case for craft as an intervention existed before we built our initial prototype, but we did not see it until we got the feedback.
            </p>
            <p className={styles.prose}>
              We kept one belief from the original concept, which is that a digital space can be designed for making things as well as consuming them. The mechanics changed significantly between the two versions, and both were built on that belief.
            </p>
            <p className={styles.closingQuestion}>
              We think digital spaces for children can be designed around creativity, confidence and care, and Wonder Workshop is our attempt at one.
            </p>
          </section>

          <NextCaseStudy currentId="wonder" />

        </article>
      </div>
    </div>
  )
}
