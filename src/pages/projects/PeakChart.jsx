import s from './PeakChart.module.css'

/* Hand-drawn chart of the PEAK session (thesis Table 2).
   All of the words are in PEAK below: edit them there. They render as
   real page text in the site font; only the lines and doodles are drawn. */

const PEAK = {
  title: 'P1 rated how connected she felt, from 1 to 5',
  rounds: [
    { round: 'Round 1', audio: 'game audio in mono', score: 2, note: '3 or 4 looking back', icon: 'ear' },
    { round: 'Round 2', audio: 'no audio, implant off', score: 2, note: '', icon: 'earOff' },
    { round: 'Round 3', audio: 'no audio, a friend relaying', score: 1, note: '15 to 20 seconds late', icon: 'relay' },
  ],
}

const INK = '#141414'
const ACCENT = '#6B5B95'

/* Small seeded random so the wobble is the same on every load. */
function makeRand(seed) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function wobblyLine(rand, x1, y1, x2, y2, rough = 1.4) {
  const j = (a) => (rand() * 2 - 1) * a
  const len = Math.hypot(x2 - x1, y2 - y1)
  const bow = Math.min(len * 0.02, 4)
  return `M${x1 + j(rough)},${y1 + j(rough)} Q${(x1 + x2) / 2 + j(bow)},${(y1 + y2) / 2 + j(bow)} ${x2 + j(rough)},${y2 + j(rough)}`
}

function wobblyCircle(rand, cx, cy, r) {
  const start = rand() * 6.28
  const pts = []
  for (let i = 0; i <= 20; i++) {
    const a = start + (i / 18) * 6.28
    const rr = r + (rand() * 2 - 1) * r * 0.07
    pts.push(`${(cx + Math.cos(a) * rr).toFixed(1)},${(cy + Math.sin(a) * rr).toFixed(1)}`)
  }
  return `M${pts.join(' L')}`
}

function Stroke({ d, color = INK, width = 2.4 }) {
  return <path d={d} stroke={color} strokeWidth={width} fill="none" strokeLinecap="round" strokeLinejoin="round" />
}

const EAR_OUTER = 'M46,58 C38,18 86,12 82,48 C80,64 64,62 64,78 C64,88 50,88 48,80'
const EAR_INNER = 'M56,52 C54,34 72,34 70,50'

function Icon({ kind, rand }) {
  return (
    <svg className={s.icon} viewBox="0 0 120 100" aria-hidden="true">
      {kind !== 'relay' && (
        <>
          <Stroke d={EAR_OUTER} width={2.8} />
          <Stroke d={EAR_INNER} />
        </>
      )}
      {kind === 'ear' && <Stroke d="M98,30 q14,22 0,44" color={ACCENT} width={2.8} />}
      {kind === 'earOff' && (
        <>
          <Stroke d={wobblyLine(rand, 28, 16, 100, 92)} color={ACCENT} width={3} />
          <Stroke d={wobblyLine(rand, 28, 16, 100, 92)} color={ACCENT} width={2} />
        </>
      )}
      {kind === 'relay' && (
        <>
          <Stroke d={wobblyCircle(rand, 48, 40, 26)} />
          <Stroke d={wobblyCircle(rand, 48, 40, 26)} width={1.6} />
          <Stroke d="M34,60 L22,80 L48,66" />
          <circle cx="38" cy="42" r="2.6" fill={INK} />
          <circle cx="48" cy="42" r="2.6" fill={INK} />
          <circle cx="58" cy="42" r="2.6" fill={INK} />
          <Stroke d={wobblyCircle(rand, 92, 70, 20)} color={ACCENT} />
          <Stroke d="M92,70 L92,56 M92,70 L103,76" color={ACCENT} />
        </>
      )}
    </svg>
  )
}

/* Vertical position of a score inside the plot, in percent from the top. */
const yFor = (score) => 100 - score * 30

export default function PeakChart() {
  const rand = makeRand(21)
  const { rounds } = PEAK
  const xs = rounds.map((_, i) => ((i + 0.5) / rounds.length) * 100)

  return (
    <figure className={s.chart}>
      <p className={s.title}>{PEAK.title}</p>

      <div className={s.row}>
        {rounds.map((r) => (
          <div key={r.round} className={s.cell}><Icon kind={r.icon} rand={rand} /></div>
        ))}
      </div>

      <div className={s.plot}>
        <svg className={s.lines} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {xs.slice(0, -1).map((x, i) => (
            <g key={i}>
              {[0, 1].map((p) => (
                <path
                  key={p}
                  d={wobblyLine(rand, x, yFor(rounds[i].score), xs[i + 1], yFor(rounds[i + 1].score), 0.6)}
                  stroke={ACCENT}
                  strokeWidth={p ? 2 : 3}
                  vectorEffect="non-scaling-stroke"
                  fill="none"
                  strokeLinecap="round"
                />
              ))}
            </g>
          ))}
        </svg>
        {rounds.map((r, i) => (
          <div
            key={r.round}
            className={s.point}
            style={{ left: `${(i / rounds.length) * 100}%`, width: `${100 / rounds.length}%`, top: `${yFor(r.score)}%` }}
          >
            <span className={s.score}>{r.score}</span>
            <svg className={s.dot} viewBox="0 0 28 28" aria-hidden="true">
              <circle cx="14" cy="14" r="9" fill="#fff" />
              <Stroke d={wobblyCircle(rand, 14, 14, 9)} color={ACCENT} width={3} />
            </svg>
            {r.note && <span className={s.note}>{r.note}</span>}
          </div>
        ))}
      </div>

      <svg className={s.rule} viewBox="0 0 100 4" preserveAspectRatio="none" aria-hidden="true">
        <path d={wobblyLine(rand, 0.5, 2, 99.5, 2, 0.4)} stroke={INK} strokeOpacity="0.5" strokeWidth="2" vectorEffect="non-scaling-stroke" fill="none" />
      </svg>

      <div className={s.row}>
        {rounds.map((r) => (
          <div key={r.round} className={s.cell}>
            <span className={s.round}>{r.round}</span>
            <span className={s.audio}>{r.audio}</span>
          </div>
        ))}
      </div>
    </figure>
  )
}
