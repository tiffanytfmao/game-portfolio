// Fails if anything from private/ can be read in what would be published.
// Runs after every build (npm run build) and on its own (npm run check-leaks).
//
// It looks in two places: the built site in dist/, and every file git would
// commit (tracked files plus new files that are not ignored). In each it
// searches for the draft's sentences and for byte-for-byte copies of the
// draft's images. On a machine with no private/ folder, such as the deploy
// runner, there is nothing to compare against and it passes.
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { fileURLToPath } from 'node:url'
import { dirname, join, extname } from 'node:path'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const priv = join(root, 'private')
if (!existsSync(priv)) { console.log('check-leaks: no private folder here, nothing to check.'); process.exit(0) }

// Sentences that are public on purpose. Each one is on the lock screen.
const PUBLIC_ON_PURPOSE = [
  'Using Product Data to Redesign How Creators Start a Game on Astrocade',
  'Product designer, three days a week',
  'Mobile app first, then desktop',
  'October to December 2026',
  'an app where people make games by describing them to an AI',
]

const walk = (dir) => readdirSync(dir).flatMap((name) => {
  const p = join(dir, name)
  return statSync(p).isDirectory() ? walk(p) : [p]
})
const sha = (buf) => createHash('sha256').update(buf).digest('hex')
const squash = (s) => s.replace(/\s+/g, ' ')
const IMAGE = new Set(['.png', '.jpg', '.jpeg', '.gif', '.webp', '.svg', '.mp4', '.mov'])
const TEXT = new Set(['.js', '.jsx', '.mjs', '.css', '.html', '.json', '.txt', '.md', '.map', '.xml', '.svg', '.yml'])

// What to look for.
const phrases = new Set()
const imageHashes = new Map()
for (const file of walk(priv)) {
  const ext = extname(file).toLowerCase()
  if (IMAGE.has(ext)) { imageHashes.set(sha(readFileSync(file)), file.slice(root.length + 1)); continue }
  if (!/\.(jsx?|txt|md)$/.test(file)) continue
  const text = readFileSync(file, 'utf8')
  // Runs of prose: text between tags, and string literals. Split into
  // windows of eight words so a reworded line break does not hide a match.
  const runs = text.match(/[A-Za-z][^<>{}`=\n]{30,}/g) ?? []
  for (const run of runs) {
    const words = squash(run).replace(/[’']/g, "'").trim().split(' ')
    for (let i = 0; i + 8 <= words.length; i += 4) phrases.add(words.slice(i, i + 8).join(' '))
  }
}
const allowed = PUBLIC_ON_PURPOSE.map((p) => squash(p))
const wanted = [...phrases].filter((p) => /[a-z]{4,}/.test(p) && !allowed.some((a) => a.includes(p) || p.includes(a)))

// Where to look.
const tracked = execFileSync('git', ['ls-files', '-co', '--exclude-standard', '-z'], { cwd: root, maxBuffer: 1 << 28 })
  .toString().split('\0').filter(Boolean).map((f) => join(root, f))
const built = existsSync(join(root, 'dist')) ? walk(join(root, 'dist')) : []
const targets = [...new Set([...tracked, ...built])].filter((f) => existsSync(f) && !f.includes('/node_modules/'))

const leaks = []
for (const file of targets) {
  const ext = extname(file).toLowerCase()
  const rel = file.slice(root.length + 1)
  if (rel === 'scripts/check-leaks.mjs') continue
  const buf = readFileSync(file)
  const twin = imageHashes.get(sha(buf))
  if (twin) leaks.push(`${rel} is a copy of ${twin}`)
  if (!TEXT.has(ext)) continue
  // The sentences that are public on purpose are taken out first, so a
  // window of words that only overlaps one of them does not count.
  let text = squash(buf.toString('utf8')).replace(/[’']/g, "'")
  for (const a of allowed) text = text.split(a).join(' § ')
  const hits = wanted.filter((p) => text.includes(p))
  if (hits.length) leaks.push(`${rel} contains draft text in ${hits.length} place(s), first: "${hits[0]}"`)
}

if (leaks.length) {
  console.error(`check-leaks: FAILED. ${leaks.length} file(s) would publish private content.`)
  for (const l of leaks) console.error('  ' + l)
  process.exit(1)
}
console.log(`check-leaks: passed. Looked for ${wanted.length} phrases and ${imageHashes.size} images in ${targets.length} files.`)
