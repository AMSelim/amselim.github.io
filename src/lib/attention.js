// ============================================================================
//  A small passive-interaction demo: while the visitor reads, the page notes
//  where they pause, which sections hold them and which papers they linger
//  on. The mouse stands in for the eyes; on touch screens, the middle of the
//  screen does. Pauses are found with the dispersion rule (I-DT) used to
//  detect fixations in eye-tracking data.
//
//  Nothing leaves the browser: no storage, no network. Everything lives in
//  this module and is gone when the tab closes.
// ============================================================================

const SAMPLE_MS = 100 // one sample every 100 ms
const MIN_FIX_MS = 300 // a pause lasts at least this long
const DISPERSION_PX = 48 // and stays within this spread (x range + y range)
const IDLE_MS = 30000 // no input for this long: the visitor has stepped away
const MAX_FIXATIONS = 400

const state = {
  started: false,
  activeMs: 0,
  lastInput: 0,
  mouseSeen: false,
  pointerInside: false,
  pointer: { x: 0, y: 0 },
  window: [], // samples of the current candidate pause: {x, y, t}
  fixations: [], // {x, y, ms, t} in page coordinates
  sectionMs: {},
  pubMs: {},
  settingMs: {},
  timer: 0,
}

function now() {
  return performance.now()
}

// The point standing in for the eyes, in viewport coordinates.
function gazePoint() {
  if (state.mouseSeen && state.pointerInside) return { ...state.pointer }
  return { x: window.innerWidth / 2, y: window.innerHeight * 0.42 }
}

function closeWindow() {
  const w = state.window
  if (w.length > 1) {
    const ms = w[w.length - 1].t - w[0].t
    if (ms >= MIN_FIX_MS) {
      const x = w.reduce((s, p) => s + p.x, 0) / w.length
      const y = w.reduce((s, p) => s + p.y, 0) / w.length
      state.fixations.push({ x, y, ms, t: w[0].t })
      if (state.fixations.length > MAX_FIXATIONS) state.fixations.shift()
    }
  }
  state.window = []
}

function addSample(p) {
  const w = state.window
  w.push(p)
  let minX = Infinity
  let maxX = -Infinity
  let minY = Infinity
  let maxY = -Infinity
  for (const q of w) {
    if (q.x < minX) minX = q.x
    if (q.x > maxX) maxX = q.x
    if (q.y < minY) minY = q.y
    if (q.y > maxY) maxY = q.y
  }
  if (maxX - minX + (maxY - minY) > DISPERSION_PX) {
    // The new sample breaks the pause: close what came before, start afresh.
    w.pop()
    closeWindow()
    state.window = [p]
  }
}

function attribute(clientX, clientY) {
  const el = document.elementFromPoint(clientX, clientY)
  if (!el || el.closest('.head, .index-mobile, .reader-bar, .reading-panel')) return
  const sec = el.closest('section[id], header#about, footer#contact')
  if (sec) state.sectionMs[sec.id] = (state.sectionMs[sec.id] || 0) + SAMPLE_MS
  const pub = el.closest('.pub[id^="pub-"]')
  if (pub) {
    const key = pub.id.slice(4)
    state.pubMs[key] = (state.pubMs[key] || 0) + SAMPLE_MS
  }
  const pick = el.closest('.selected-list li')
  if (pick) {
    const key = pick.querySelector('a')?.getAttribute('href')?.replace('#pub-', '')
    if (key) state.pubMs[key] = (state.pubMs[key] || 0) + SAMPLE_MS
  }
  const setting = el.closest('.setting[id]')
  if (setting) state.settingMs[setting.id] = (state.settingMs[setting.id] || 0) + SAMPLE_MS
}

function tick() {
  const t = now()
  if (document.visibilityState !== 'visible' || t - state.lastInput > IDLE_MS) {
    closeWindow()
    return
  }
  state.activeMs += SAMPLE_MS
  const g = gazePoint()
  addSample({ x: g.x + window.scrollX, y: g.y + window.scrollY, t })
  attribute(g.x, g.y)
}

function onInput() {
  state.lastInput = now()
}

function onPointerMove(e) {
  state.lastInput = now()
  if (e.pointerType !== 'mouse') return
  state.mouseSeen = true
  state.pointerInside = true
  state.pointer = { x: e.clientX, y: e.clientY }
}

function onMouseOut(e) {
  if (!e.relatedTarget) state.pointerInside = false
}

export function startAttention() {
  if (state.started || typeof window === 'undefined') return
  state.started = true
  state.lastInput = now()
  window.addEventListener('pointermove', onPointerMove, { passive: true })
  window.addEventListener('mouseout', onMouseOut, { passive: true })
  for (const ev of ['scroll', 'wheel', 'keydown', 'touchstart', 'pointerdown']) {
    window.addEventListener(ev, onInput, { passive: true })
  }
  state.timer = window.setInterval(tick, SAMPLE_MS)
}

// A copy of what has been noted so far, including the pause in progress.
export function readAttention() {
  const fixations = [...state.fixations]
  const w = state.window
  if (w.length > 1 && w[w.length - 1].t - w[0].t >= MIN_FIX_MS) {
    fixations.push({
      x: w.reduce((s, p) => s + p.x, 0) / w.length,
      y: w.reduce((s, p) => s + p.y, 0) / w.length,
      ms: w[w.length - 1].t - w[0].t,
      t: w[0].t,
    })
  }
  return {
    activeMs: state.activeMs,
    mouse: state.mouseSeen,
    fixations,
    sectionMs: { ...state.sectionMs },
    pubMs: { ...state.pubMs },
    settingMs: { ...state.settingMs },
  }
}

// Forget everything noted so far (the visitor can start over).
export function resetAttention() {
  state.activeMs = 0
  state.window = []
  state.fixations = []
  state.sectionMs = {}
  state.pubMs = {}
  state.settingMs = {}
}
