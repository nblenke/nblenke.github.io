import {dirname, resolve} from 'node:path'
import {fileURLToPath} from 'node:url'
import {defineConfig} from 'vite'
import react from '@vitejs/plugin-react'
import sirv from 'sirv'

const repo = dirname(fileURLToPath(import.meta.url))

// Images and downloads live in the repo root, outside the Vite root (src/).
// Serve just those file types in dev, so the built index.html files that also
// live in the repo root never shadow the source pages.
const repoStatic = () => ({
  name: 'repo-static',
  configureServer(server) {
    const serve = sirv(repo, {dev: true})
    server.middlewares.use((req, res, next) => {
      const path = req.url.split('?')[0]
      if (/^\/(assets|portfolio|shapes)\/.*\.(png|ico|psd)$/.test(path))
        serve(req, res, next)
      else next()
    })
  },
})

// The source is in src/ and the build is written to the repo root, which is
// what GitHub Pages serves. Commit the output of `npm run build`.
export default defineConfig({
  root: 'src',
  base: '/',
  appType: 'mpa',
  plugins: [react(), repoStatic()],
  build: {
    outDir: '..',
    emptyOutDir: false, // never wipe the repo
    assetsDir: 'build',
    rollupOptions: {
      input: {
        home: resolve(repo, 'src/index.html'),
        portfolio: resolve(repo, 'src/portfolio/index.html'),
        shapes: resolve(repo, 'src/shapes/index.html'),
      },
    },
  },
  server: {
    // Repo is on the Windows drive mounted into WSL2, where file change events
    // don't arrive, so poll to keep hot refresh working.
    watch: {usePolling: true, interval: 100},
  },
})
