// Encrypts a private case study so it can live in this public repo.
//
//   npm run encrypt                     asks for the password, hidden
//   CASE_STUDY_PASSWORD=... npm run encrypt
//
// It bundles private/<id>/index.jsx into one script with its images inlined,
// encrypts that with a key derived from the password, and writes
// public/locked/<id>.bin. Only the .bin file is committed. The readable
// draft stays in private/, which is gitignored.
//
// The bundle leaves React, the case study layout and the shared CSS modules
// out, and takes them from the running site when it is unlocked
// (src/pages/projects/LockedCaseStudy.jsx).
import { build } from 'vite'
import react from '@vitejs/plugin-react'
import { pbkdf2Sync, randomBytes, createCipheriv } from 'node:crypto'
import { writeFileSync, mkdirSync, existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const id = process.argv[2] ?? 'astrocade-creation'
const entry = join(root, 'private', id, 'index.jsx')
if (!existsSync(entry)) { console.error(`No draft at ${entry}`); process.exit(1) }

export const ITERATIONS = 600000
const MIN_LENGTH = 16

function askHidden(question) {
  return new Promise((resolve) => {
    const { stdin, stdout } = process
    stdout.write(question)
    stdin.setRawMode?.(true)
    stdin.resume()
    stdin.setEncoding('utf8')
    let value = ''
    const onData = (ch) => {
      if (ch === '\r' || ch === '\n' || ch === '\u0004') {
        stdin.setRawMode?.(false); stdin.pause(); stdin.off('data', onData)
        stdout.write('\n'); resolve(value)
      } else if (ch === '\u0003') { process.exit(1) }
      else if (ch === '\u007f') { value = value.slice(0, -1) }
      else { value += ch }
    }
    stdin.on('data', onData)
  })
}

const password = process.env.CASE_STUDY_PASSWORD ?? await askHidden('Password for the case study: ')
if (password.length < MIN_LENGTH) {
  console.error(`The password needs at least ${MIN_LENGTH} characters. Anyone can download the encrypted file and guess offline, so use four or more random words.`)
  process.exit(1)
}

// Which imports stay outside the bundle, and the name each one has on the
// object the lock screen hands over.
function shared(source) {
  if (source === 'react') return '__CS.react'
  if (source === 'react/jsx-runtime') return '__CS.jsx'
  if (/CaseStudyLayout(\.jsx)?$/.test(source)) return '__CS.layout'
  if (/caseStudy\.module\.css$/.test(source)) return '__CS.cs'
  if (/HideAndSqueak\.module\.css$/.test(source)) return '__CS.h'
  return null
}

const result = await build({
  root,
  configFile: false,
  logLevel: 'warn',
  plugins: [react()],
  define: { 'process.env.NODE_ENV': '"production"' },
  build: {
    write: false,
    minify: true,
    lib: { entry, formats: ['iife'], name: '__CS_PAGE' },
    rollupOptions: {
      external: (source) => shared(source) !== null,
      output: { globals: (source) => shared(source) ?? source, interop: 'esModule', exports: 'named' },
    },
  },
})

const outputs = (Array.isArray(result) ? result : [result]).flatMap((r) => r.output)
const chunk = outputs.find((o) => o.type === 'chunk')
const extra = outputs.filter((o) => o !== chunk)
if (extra.length) {
  console.error('The draft imports something that did not fit in one script: ' + extra.map((o) => o.fileName).join(', '))
  console.error('A draft may only import the case study layout, the two shared CSS modules, and images.')
  process.exit(1)
}

const plain = Buffer.from(chunk.code, 'utf8')
const salt = randomBytes(16)
const iv = randomBytes(12)
const key = pbkdf2Sync(password, salt, ITERATIONS, 32, 'sha256')
const cipher = createCipheriv('aes-256-gcm', key, iv)
const body = Buffer.concat([cipher.update(plain), cipher.final(), cipher.getAuthTag()])

const outDir = join(root, 'public', 'locked')
mkdirSync(outDir, { recursive: true })
const outFile = join(outDir, `${id}.bin`)
writeFileSync(outFile, Buffer.concat([Buffer.from('CS01'), salt, iv, body]))
console.log(`Encrypted ${(plain.length / 1024).toFixed(0)} KB into public/locked/${id}.bin`)
