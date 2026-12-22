import { useState } from 'react'
import CaseStudyLayout, { Section } from '../../components/CaseStudyLayout/CaseStudyLayout'
import { asset } from '../../utils/asset'
import cs from './caseStudy.module.css'
import r from './Ruffnauts.module.css'

const src = name => asset(`ruffnauts/${name}.png`)
const sections = [
  { id: 'encounter', label: 'Meet Shellbrr' },
  { id: 'crowd', label: 'A crowded planet' },
  { id: 'try', label: 'Try it' },
]
const meta = [
  { label: 'Role', value: 'Game UI & UX designer' },
  { label: 'Platform', value: 'Social VR · Meta Quest' },
  { label: 'Project', value: 'Nameplate redesign concept' },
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
          <img className={r.wild} src={src(505)} alt="Level 18 Shellbrr with rarity, combat icons and health" />
          <img className={r.ring} src={src('ring')} alt="Target ring around Shellbrr" />
        </div>
        <figcaption className={cs.caption}>My nameplate designs over screenshots from Ruffnauts.</figcaption>
      </figure>
      <Section {...sections[0]} claim="Same little guy. Very different things I need to know.">
        <p className={cs.prose}>In Ruffnauts, you run around tiny planets catching creatures with your friends. If Shellbrr is mine, I just want to find him. If he’s yours, I want to know whose he is. If he’s about to fight me, I’d really like to know his level.</p>
        <div className={r.trio}>
          {[[523, 'My pet', 'Gold paw and name'], [520, 'Your pet', 'Owner, name and rarity'], [505, 'Wild · in combat', 'Level, rarity, combat icons and health']].map(([id, label, alt]) =>
            <figure key={id}><img loading="lazy" src={src(id)} alt={alt} /><figcaption>{label}</figcaption></figure>
          )}
        </div>
        <p className={cs.prose}>I kept wild creatures unlabeled from far away. Bosses got the opposite treatment. A little pink marker gives everyone a place to meet up, even when the boss is behind a wall.</p>
      </Section>
      <Section {...sections[1]} claim="And then everyone shows up.">
        <p className={cs.prose}>Ten players can bring ten pets. Add a few wild ones and suddenly I’m reading a wall of names. I drew out who gets to keep their label when two overlap.</p>
        <figure className={r.example}>
          <div className={r.scene}>
            <img className={r.back} loading="lazy" src={src('crowd')} alt="Friends and creatures sharing the plaza" />
            <img className={r.left} src={src(512)} alt="A nearby wild Shellbrr" />
            <span className={r.boss} role="img" aria-label="Distant boss marker" />
            <img className={r.pet} src={src(524)} alt="My pet and its health bar" />
            <img className={r.fight} src={src(505)} alt="A wild Shellbrr in combat" />
          </div>
          <figcaption className={cs.caption}>The target gets first dibs, followed by bosses, wild creatures in combat, my pet, friendly pets, other wild creatures and finally critters.</figcaption>
        </figure>
        <p className={cs.prose}>I kept each name directly above its creature. I’d rather lose a chicken’s name for a second than accidentally give it the boss’s health bar.</p>
        <details className={r.matrix}><summary>See all five creature types and their states</summary>
          <a href={src('system')} target="_blank" rel="noreferrer"><img loading="lazy" src={src('system')} alt="Original Figma matrix of distant, exploring, engaged and targeted states. Open full size." /></a>
        </details>
      </Section>
      <Section {...sections[2]} claim="What if I’m aiming at the chicken?">
        <p className={cs.prose}>Try picking 6. Even the boss has to give up its spot if I’m aiming at the chicken. Turn priority off to see all six names at once.</p>
        <PriorityDemo />
        <p className={cs.prose}>I haven’t tested this in a headset yet. The first thing I’d check is whether the labels flicker in and out when I turn my head, especially around the 15 m cutoff I sketched out.</p>
      </Section>
    </CaseStudyLayout>
  )
}
