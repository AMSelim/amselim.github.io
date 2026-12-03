// After `vite build`, writes the rendered page into each HTML file, so the
// published pages contain all their text (research, papers, contact) before
// any JavaScript runs. In the browser, React then takes over the page.
import { execFileSync } from 'node:child_process'
import { readFileSync, writeFileSync } from 'node:fs'

const pages = [
  ['en', 'dist/index.html'],
  ['ar', 'dist/ar/index.html'],
]

for (const [lang, file] of pages) {
  const html = execFileSync(process.execPath, ['scripts/render-page.mjs', lang], {
    encoding: 'utf8',
    maxBuffer: 32 * 1024 * 1024,
  })
  const page = readFileSync(file, 'utf8')
  const slot = '<div id="root"></div>'
  if (!page.includes(slot)) throw new Error(`${file}: no empty #root to fill`)
  writeFileSync(file, page.replace(slot, `<div id="root">${html}</div>`))
  console.log(`pre-rendered ${file} (${lang}, ${Math.round(html.length / 1024)} kB of HTML)`)
}
