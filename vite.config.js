import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

/* private/ holds unpublished case study drafts and is gitignored. A dev
   server may load them; a production build never does, even on a machine
   that has the folder. Without this, a local build copies the drafts'
   images into dist/. scripts/check-leaks.mjs checks the result. */
const keepPrivateOutOfBuilds = {
  name: 'keep-private-out-of-builds',
  apply: 'build',
  enforce: 'pre',
  load(id) {
    if (id.split('?')[0].includes('/private/')) return 'export default null'
  },
}

export default defineConfig({
  plugins: [keepPrivateOutOfBuilds, react()],
  base: '/',
})
