// Build-time rendering: turns the page into plain HTML so search engines and
// link previews see all the text without running JavaScript. Used only by
// scripts/render-page.mjs; the browser still starts from src/main.jsx.
import { renderToString } from 'react-dom/server'
import App from './App.jsx'

export function render() {
  return renderToString(<App />)
}
