import { createContext, useContext, useEffect, useRef, useState } from 'react'
import { IS_AR } from '../i18n.js'

// Reading settings are stored in localStorage and applied to <html> as data
// attributes, which the CSS reads. index.html applies the stored values before
// the first paint, so a returning visitor never sees a flash of the defaults.

const KEY = 'reading-settings'

const prefersHighContrast = () =>
  typeof window !== 'undefined' &&
  window.matchMedia?.('(prefers-contrast: more)').matches

export const DEFAULTS = {
  theme: 'system', // system | light | dark
  text: 'standard', // standard | large | larger
  contrast: 'standard', // standard | high
  easyRead: false,
  rate: 'normal', // slower | normal | faster
}

function load() {
  try {
    const saved = JSON.parse(window.localStorage.getItem(KEY) || 'null')
    if (saved) return { ...DEFAULTS, ...saved }
  } catch {
    /* storage unavailable or corrupt: fall back to defaults */
  }
  return { ...DEFAULTS, contrast: prefersHighContrast() ? 'high' : 'standard' }
}

export function applySettings(s) {
  const root = document.documentElement
  if (s.theme === 'system') root.removeAttribute('data-theme')
  else root.setAttribute('data-theme', s.theme)
  root.setAttribute('data-text', s.text)
  root.setAttribute('data-contrast', s.contrast)
  root.classList.toggle('easy-read', !!s.easyRead)
}

// Settings are saved only once the visitor changes one. Until then, and again
// after "Reset to defaults", nothing is stored, so the page keeps following
// the system's light/dark and contrast preferences.
export function useReadingSettings() {
  const [settings, setSettings] = useState(load)
  const touched = useRef(false)
  useEffect(() => {
    applySettings(settings)
    if (!touched.current) return
    try {
      window.localStorage.setItem(KEY, JSON.stringify(settings))
    } catch {
      /* ignore */
    }
  }, [settings])
  const update = (patch) => {
    touched.current = true
    setSettings((s) => ({ ...s, ...patch }))
  }
  const reset = () => {
    touched.current = false
    try {
      window.localStorage.removeItem(KEY)
    } catch {
      /* ignore */
    }
    setSettings({ ...DEFAULTS, contrast: prefersHighContrast() ? 'high' : 'standard' })
  }
  return { settings, update, reset }
}

// ---------------------------------------------------------------------------
//  Easy-read: bolds the first part of each word, a reading aid that guides the
//  eye. Wrap running text in <R>…</R>; it renders plain text when the aid is
//  off.
// ---------------------------------------------------------------------------
export const EasyReadContext = createContext(false)

// English inside Arabic: each English phrase becomes its own left-to-right
// island (<bdi>), so it cannot reorder the Arabic around it. A phrase is a
// run of Latin words (accented letters included, e.g. Saarbrücken) with
// numbers, apostrophes, hyphens, inner dots, commas between words and
// parentheses that hold no Arabic, e.g. "Intelligence (DFKI)". It ends on a
// letter, digit or ")", so a full stop or Arabic comma after it stays with
// the Arabic sentence. Percentages ("74%") are kept together too. "الـ " and
// other joined prefixes are glued to the next word with a no-break space.
const LAT = '\\p{Script=Latin}'
const W = `[${LAT}0-9’'&@/+\\-]`
const WORD = `[${LAT}0-9’']${W}*(?:\\.(?=[${LAT}0-9])${W}+)*`
const PAREN = `\\([^()\\u0600-\\u06FF]+\\)`
const LATIN_RUN = new RegExp(
  `([${LAT}]${W}*(?:\\.(?=[${LAT}0-9])${W}+)*(?:,?[ \\u00a0]+(?:${PAREN}|${WORD}))*|\\d+(?:\\.\\d+)?%)`,
  'gu',
)

export function Mixed({ children }) {
  if (typeof children !== 'string') return children
  const text = children.replace(/ـ /g, 'ـ\u00a0')
  return text.split(LATIN_RUN).map((part, i) =>
    i % 2 ? (
      <bdi key={i} dir="ltr">
        {part}
      </bdi>
    ) : (
      part
    ),
  )
}

export function R({ children }) {
  const on = useContext(EasyReadContext)
  if (IS_AR) return <Mixed>{children}</Mixed>
  if (!on || typeof children !== 'string') return children
  return children.split(/(\s+)/).map((part, i) => {
    if (!part.trim()) return part
    const head = Math.max(1, Math.ceil(part.length * 0.4))
    return (
      <span key={i}>
        <b className="er">{part.slice(0, head)}</b>
        {part.slice(head)}
      </span>
    )
  })
}
