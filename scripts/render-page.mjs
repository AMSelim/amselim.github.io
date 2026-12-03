// Renders one language of the page to HTML and prints it.
// Usage: node scripts/render-page.mjs <en|ar>
// Each language runs in its own process, because the page's language is read
// once when the modules load.
globalThis.__SITE_LANG__ = process.argv[2] || 'en'
const { render } = await import('../dist-ssr/entry-server.js')
process.stdout.write(render())
