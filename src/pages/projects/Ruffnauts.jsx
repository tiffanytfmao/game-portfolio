import { useState } from 'react'
import CaseStudyLayout, { Section } from '../../components/CaseStudyLayout/CaseStudyLayout'
import { asset } from '../../utils/asset'
import cs from './caseStudy.module.css'
import r from './Ruffnauts.module.css'

const src = name => asset(`ruffnauts/${name}.png`)
const sections = [
  { id: 'encounter', label: 'Meet Shellbrr' },
  { id: 'mapping', label: 'Mapping the encounter' },
  { id: 'crowd', label: 'A crowded planet' },
  { id: 'try', label: 'Overlap rules' },
]
const meta = [
  { label: 'Role', value: 'Game UI & UX designer' },
  { label: 'Platform', value: 'Social VR · Meta Quest' },
  { label: 'Design challenge', value: 'Vinci Games · 5-hour limit' },
]

// FigJam order after the current target. All positions are measured from
// the plate's bottom center so a label never slides over another creature.
const priority = [
  { name: 'Boss', art: 515, width: 36 },
  { name: 'Wild in combat', art: 505, width: 27 },
  { name: 'My pet', art: 524, width: 27 },
  { name: 'Friendly pet', art: 521, width: 27 },
  { name: 'Wild', art: 512, width: 27 },
  { name: 'Critter', art: 518, width: 27 },
]
// Put the critter next to the boss to make the priority reversal visible.
const lineup = [1, 2, 3, 4, 0, 5].map(i => priority[i])

function winners(target, spacing) {
  const visible = []
  const order = [target, ...priority.filter(p => p !== target)]
  for (const p of order) {
    const x = 50 + (lineup.indexOf(p) - 2.5) * spacing
    if (visible.every(q => Math.abs(x - q.x) > (p.width + q.width) / 2)) {
      visible.push({ ...p, x })
    }
  }
  return visible
}

function PriorityDemo() {
  const [target, setTarget] = useState(priority[1])
  const [spacing, setSpacing] = useState(11)
  const [prioritize, setPrioritize] = useState(true)
  const visible = winners(target, spacing)
  return (
    <div className={r.demo}>
      <div className={r.field}>
        {lineup.map((p, i) => {
          const show = !prioritize || visible.some(q => q.name === p.name)
          return (
            <div key={p.name} className={r.slot} style={{ left: (50 + (i - 2.5) * spacing) + '%', width: p.width + '%' }}>
              <img src={src(p.art)} alt="" className={show ? r.shown : r.hidden} />
              <button aria-pressed={target === p} aria-label={'Prioritize ' + p.name} onClick={() => setTarget(p)}>{i + 1}</button>
            </div>
          )
        })}
      </div>
      <div className={r.controls}>
        <label>Closer<input aria-label="Space between creatures" type="range" min="9" max="14" step=".1" value={spacing} onChange={e => setSpacing(Number(e.target.value))} />Farther</label>
        <label><input type="checkbox" checked={prioritize} onChange={e => setPrioritize(e.target.checked)} /> Apply priority</label>
      </div>
      <p aria-live="polite">Selected · {target.name} &nbsp; / &nbsp; {prioritize ? visible.length : 6} of 6 labels visible</p>
    </div>
  )
}

const pets = [
  ['My pet', 523, 524, 'Gold paw', 'Health bar'],
  ['Party pet', 520, 521, 'Owner and rarity', 'Level added'],
  ['Wild', 512, 505, 'Level and rarity', 'Targeting me'],
]

function Nameplates() {
  const [combat, setCombat] = useState(true)
  return (
    <figure className={r.trio}>
      <div className={r.switcher} role="group" aria-label="Compare Shellbrr’s nameplates">
        <button aria-pressed={!combat} onClick={() => setCombat(false)}>Exploring</button>
        <button aria-pressed={combat} onClick={() => setCombat(true)}>In combat</button>
      </div>
      <div className={r.plates} aria-live="polite">
        {pets.map(([owner, idle, fighting, exploreCue, combatCue]) => (
          <figure key={owner}>
            <img src={src(combat ? fighting : idle)} alt={owner + ' Shellbrr'} />
            <figcaption>{owner}<span>{combat ? combatCue : exploreCue}</span></figcaption>
          </figure>
        ))}
      </div>
    </figure>
  )
}

function CrowdComparison() {
  const [dense, setDense] = useState(false)
  return (
    <figure className={r.example}>
      <div className={r.switcher} role="group" aria-label="Compare nameplate density">
        {['By context', 'Full details'].map((label, i) => (
          <button key={label} aria-pressed={dense === Boolean(i)} onClick={() => setDense(Boolean(i))}>{label}</button>
        ))}
      </div>
      <div className={r.scene}>
        <img className={r.back} loading="lazy" src={src('crowd')} alt="Friends and creatures sharing the plaza" />
        <img className={r.left} src={src(dense ? 505 : 512)} alt="A nearby wild Shellbrr" />
        {dense ? <img className={r.fullBoss} src={src(515)} alt="Full boss nameplate" />
          : <span className={r.boss} role="img" aria-label="Distant boss marker" />}
        <span className={r.pet} role="img" aria-label="My pet’s distant paw marker" />
        <img className={r.fight} src={src(505)} alt="A wild Shellbrr in combat targeting me" />
      </div>
      <figcaption className={cs.caption} aria-live="polite">Density study using my designs. {dense
        ? 'What if the distant boss and idle Shellbrr showed combat details too?'
        : 'Only the Shellbrr coming after me needs a health bar here.'}</figcaption>
    </figure>
  )
}

export default function Ruffnauts() {
  return (
    <CaseStudyLayout id="ruffnauts" layout="single" variant="warm" breadcrumbLabel="Ruffnauts"
      title="Ruffnauts — How much fits above a pet’s head?" meta={meta} sections={sections}>
      <figure className={r.hero}>
        <div className={r.scene}>
          <img className={r.back} src={src('arena')} alt="Shellbrr in the Ruffnauts shop plaza" />
          <img className={r.wild} src={src(505)} alt="A crosshair beside level 18 shows that wild Shellbrr is targeting me" />
          <img className={r.ring} src={src('ring')} alt="The ring around Shellbrr shows I’ve targeted him too" />
        </div>
        <figcaption className={cs.caption}>We’re targeting each other. The little crosshair next to Lv 18 means Shellbrr is targeting me. The ring around him means I’m targeting him.</figcaption>
      </figure>
      <Section {...sections[0]} claim="Wait, is that my Shellbrr or is he trying to fight me?">
        <p className={cs.prose}>Vinci Games asked me to redesign the nameplates in Ruffnauts, an open-world VR game for kids. Picture riding past two friends and their pets, three wild creatures and a boss off in the distance. How much can you read before you’ve ridden right past them?</p>
        <p className={cs.prose}>The original plate had eight things on it. Owner, pet name, rarity, HP, XP, level, class and affinity. I started with my own pet. I know who owns him. A gold paw and his name are plenty.</p>
        <Nameplates />
      </Section>
      <Section {...sections[1]} claim="Who’s targeting whom?">
        <div className={r.sequence}>
          {['Far away', 'Nearby', 'He targets me', 'I target him too'].map((label, i) => (
            <figure key={label}>
              <div className={r.scene}>
                <img loading="lazy" className={r.back} src={src('arena')} alt="" />
                {i > 0 && <img className={r.wild} src={src(i === 1 ? 512 : 505)} alt={i === 1 ? 'Level and rarity' : 'Crosshair, class, affinity and health added'} />}
                {i === 3 && <img className={r.ring} src={src('ring')} alt="Target ring added" />}
              </div>
              <figcaption>{label}</figcaption>
            </figure>
          ))}
        </div>
        <figure className={r.diagram}>
          <figcaption>
            <p className={cs.prose}>I got stuck on what “in combat” actually meant. My pet could be attacking Shellbrr. Shellbrr could be coming after me. Or both could be happening at once.</p>
            <p className={cs.prose}>If I switch targets, my ring can disappear. His crosshair needs to stay as long as he’s after me.</p>
            <a href={src('diagram')} target="_blank" rel="noreferrer">Open the full FigJam diagram ↗</a>
          </figcaption>
          <div className={r.branch}>
            <img loading="lazy" src={src('diagram')} alt="My FigJam flow branches by distance, then exploration or combat. Combat splits into your creature targeting them and being targeted by the creature." />
          </div>
        </figure>
      </Section>
      <Section {...sections[2]} claim="And then everyone shows up.">
        <p className={cs.prose}>Up to ten people can play together. If I’m trying to meet my friends at the boss, I still need to find it from across the map. A wild Shellbrr that far away can wait.</p>
        <CrowdComparison />
        <p className={cs.prose}>I’d keep the pink boss marker visible through walls. For other creatures, I’d dim an obstructed label to half opacity so I can tell there’s something between us.</p>
        <figure className={r.matrix}>
          <a href={src('system')} target="_blank" rel="noreferrer"><img loading="lazy" src={src('system')} alt="Five creature types across distance, exploration, combat and targeting, with boss, party, water, tank and ownership icons. Open full size." /></a>
          <figcaption className={cs.caption}>At a distance, my pet and my friends’ pets get markers. Wild creatures and critters disappear from the UI.</figcaption>
        </figure>
      </Section>
      <Section {...sections[3]} claim="What if I’m aiming at the chicken?">
        <p className={cs.prose}>I’d rather lose a chicken’s name for a second than accidentally give it the boss’s health bar. So I kept labels anchored to their creatures. When two overlap, the boss wins. Unless I’m aiming at the chicken.</p>
        <details className={r.matrix}>
          <summary>Try the overlap rules</summary>
          <p className={cs.prose}>I built this demo after the challenge. Pick 6 to target the chicken.</p>
          <PriorityDemo />
          <p className={cs.caption}>First dibs go to my target, then bosses, wild creatures in combat, my pet, party pets, other wild creatures and finally critters.</p>
        </details>
        <p className={cs.prose}>I haven’t tested this in a headset yet. The first thing I’d check is whether the labels flicker in and out when I turn my head, especially around the 15 m cutoff I sketched out.</p>
      </Section>
    </CaseStudyLayout>
  )
}
