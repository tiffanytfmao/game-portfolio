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
  { id: 'try', label: 'Try it' },
  { id: 'reflection', label: 'What I learned' },
]
const meta = [
  { label: 'Role', value: 'Game UI & UX designer' },
  { label: 'Platform', value: 'Social VR · Meta Quest' },
  { label: 'Design challenge', value: 'Vinci Games' },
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
        <p className={cs.prose}>Vinci Games challenged me to redesign the creature nameplates in Ruffnauts, their open-world VR game. When I’m out catching creatures with friends, I want to know two things at a glance. Whose pet is that? And is it coming for me?</p>
        <div className={r.trio}>
          {[
            ['My pet', 523, 524, 'The gold paw tells me he’s mine. Once he’s fighting, I can keep an eye on his health.'],
            ['A party member’s pet', 520, 521, 'I can see who he belongs to. In a fight, I get his level too.'],
            ['Wild Shellbrr', 512, 505, 'Now he’s targeting me. The crosshair tells me I’m in trouble, and the red bar shows how much health he has left.'],
          ].map(([label, explore, combat, note]) => (
            <div className={r.pair} key={label}>
              <div className={r.context}><strong>{label}</strong><p>{note}</p></div>
              <figure><figcaption>Exploring</figcaption><img loading="lazy" src={src(explore)} alt={label + ' while exploring'} /></figure>
              <figure><figcaption>{combat === 505 ? 'In combat · targeting me' : 'In combat'}</figcaption><img loading="lazy" src={src(combat)} alt={combat === 505 ? 'Wild Shellbrr in combat targeting me, with a crosshair, combat icons and health bar' : label + ' in combat'} /></figure>
            </div>
          ))}
        </div>
        <p className={cs.prose}>I kept wild creatures unlabeled from far away. Bosses got the opposite treatment. A little pink marker gives everyone a place to meet up, even when the boss is behind a wall.</p>
      </Section>
      <Section {...sections[1]} claim="Who’s targeting whom?">
        <figure className={r.diagram}>
          <figcaption>
            <p className={cs.prose}>I got stuck on what “in combat” actually meant. My pet could be attacking Shellbrr. Shellbrr could be coming after me. Or both could be happening at once.</p>
            <p className={cs.prose}>I mapped those paths separately. That’s how I landed on two cues you can see at the same time. The ring belongs to my aim. The crosshair belongs to his.</p>
            <a href={src('diagram')} target="_blank" rel="noreferrer">Open the full FigJam diagram ↗</a>
          </figcaption>
          <div className={r.branch}>
            <img loading="lazy" src={src('diagram')} alt="My FigJam flow branches by distance, then exploration or combat. Combat splits into your creature targeting them and being targeted by the creature." />
          </div>
        </figure>
      </Section>
      <Section {...sections[2]} claim="And then everyone shows up.">
        <p className={cs.prose}>Ten players can bring ten pets. Add a few wild ones and suddenly I’m reading a wall of names. I drew out who gets to keep their label when two overlap.</p>
        <figure className={r.example}>
          <div className={r.scene}>
            <img className={r.back} loading="lazy" src={src('crowd')} alt="Friends and creatures sharing the plaza" />
            <img className={r.left} src={src(512)} alt="A nearby wild Shellbrr" />
            <span className={r.boss} role="img" aria-label="Distant boss marker" />
            <img className={r.pet} src={src(524)} alt="My pet and its health bar" />
            <img className={r.fight} src={src(505)} alt="A wild Shellbrr in combat targeting me" />
          </div>
          <figcaption className={cs.caption}>The target gets first dibs, followed by bosses, wild creatures in combat, my pet, friendly pets, other wild creatures and finally critters.</figcaption>
        </figure>
        <p className={cs.prose}>I kept each name directly above its creature. I’d rather lose a chicken’s name for a second than accidentally give it the boss’s health bar.</p>
        <details className={r.matrix}><summary>See all five creature types and their states</summary>
          <a href={src('system')} target="_blank" rel="noreferrer"><img loading="lazy" src={src('system')} alt="Original Figma matrix of distant, exploring, engaged and targeted states. Open full size." /></a>
        </details>
      </Section>
      <Section {...sections[3]} claim="What if I’m aiming at the chicken?">
        <p className={cs.prose}>After the challenge, I built this demo to try out my priority rules. Pick 6. Even the boss has to give up its spot if I’m aiming at the chicken. Turn priority off to see all six names at once.</p>
        <PriorityDemo />
      </Section>
      <Section {...sections[4]} claim="I’d hide the name. I’d keep the warning.">
        <p className={cs.prose}>When I gave the chicken priority, I lost the boss’s health bar along with its name. I’d mapped out which details mattered on each plate, but once the plates overlapped, my rule treated them as all or nothing.</p>
        <p className={cs.prose}>If Shellbrr’s coming after me, I can live without knowing he’s uncommon. I’d miss that little crosshair. Next I’d try keeping just the warning above him and see if players can tell who’s attacking them while they’re looking around in VR.</p>
        <p className={cs.caption}>I explored these rules in Figma and in the browser. I haven’t tested them in a headset yet.</p>
      </Section>
    </CaseStudyLayout>
  )
}
