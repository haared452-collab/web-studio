import { mkdtemp, readFile, rm, rmdir, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { build } from 'vite'

const project = fileURLToPath(new URL('../', import.meta.url))
const output = new URL('../dist/index.html', import.meta.url)
const placeholder = '<div id="root"></div>'
const template = await readFile(output, 'utf8')

if (!template.includes(placeholder)) {
  throw new Error('Could not find the empty app root in dist/index.html.')
}

const result = await build({
  root: project,
  publicDir: false,
  // Match the browser build's relative URLs when rendering for GitHub Pages.
  define: { 'import.meta.env.BASE_URL': JSON.stringify('./') },
  experimental: { renderBuiltUrl: (filename) => './' + filename },
  build: { ssr: 'src/entry-server.tsx', write: false },
})
const bundle = Array.isArray(result) ? result[0] : result
const entry = bundle.output.find((file) => file.type === 'chunk' && file.isEntry)

if (!entry) throw new Error('Could not find the server entry in the build output.')

const temporary = await mkdtemp(join(project, 'node_modules', '.web-studio-prerender-'))
const renderer = join(temporary, 'render.mjs')

try {
  await writeFile(renderer, entry.code, 'utf8')
  const { render } = await import(pathToFileURL(renderer).href)
  await writeFile(output, template.replace(placeholder, () => '<div id="root">' + render() + '</div>'), 'utf8')
  console.log('Pre-rendered dist/index.html')
} finally {
  await rm(renderer, { force: true })
  await rmdir(temporary)
}
