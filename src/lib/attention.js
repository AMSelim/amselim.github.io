// ============================================================================
//  A small passive-interaction demo: while the visitor reads, the page notes
//  where they pause, which sections hold them and which papers they linger
//  on. The mouse stands in for the eyes while it is being used; when it is
//  parked and the visitor scrolls, or on touch screens, the middle of the
//  screen does. Pauses are found with the dispersion rule (I-DT) used to
//  detect fixations in eye-tracking data.
//
//  Each pause is stored relative to the element it was on (its position as a
//  fraction of that element's box), so the drawn path still lines up after
//  the window is resized or a list opens and the page reflows.
//
//  Nothing leaves the browser: no storage, no network. Everything lives in
//  this module and is gone when the tab closes.
// ============================================================================

const SAMPLE_MS = 33 // about 30 samples a second
const MIN_FIX_MS = 200 // a pause lasts at least this long (mouse rests are short)
const DISPERSION_PX = 48 // and stays within this spread (x range + y range)
const IDLE_MS = 30000 // no input for this long: the visitor has stepped away
const PARKED_MS = 2500 // mouse still this long while scrolling: follow the screen
const HERE_MS = 3000 // mouse moved over the page this recently: the visitor is here
const MAX_FIXATIONS = 800
const SKIP = '.head, .index-mobile, .reader-bar, .reading-panel, .scanpath'

const state = {
  started: false,
  activeMs: 0,
  lastInput: 0,
  lastPointer: 0,
  lastScroll: 0,
  mouseSeen: false,
  pointerInside: false,
  pointer: { x: 0, y: 0 },
  window: [], // samples of the current candidate pause: {x, y, t, el, fx, fy}
  fixations: [], // {x, y, ms, t, el, fx, fy}; x, y in page coordinates
  sectionMs: {},
  pubMs: {},
  settingMs: {},
  timer: 0,
}

const now = () => performance.now()

// The point standing in for the eyes, in viewport coordinates.
function gazePoint(t) {
  const parked = state.lastScroll > state.lastPointer && t - state.lastPointer > PARKED_MS
  if (state.mouseSeen && state.pointerInside && !parked) return { ...state.pointer }
  return { x: window.innerWidth / 2, y: window.innerHeight * 0.42 }
}

// Where a pause sits within the element under it, as fractions of its box.
function anchor(el, x, y) {
  if (!el) return { el: null, fx: 0, fy: 0 }
  const r = el.getBoundingClientRect()
  if (!r.width || !r.height) return { el: null, fx: 0, fy: 0 }
  const clamp = (v) => Math.min(1, Math.max(0, v))
  return { el, fx: clamp((x - r.left) / r.width), fy: clamp((y - r.top) / r.height) }
}

function summariseWindow(w) {
  const ms = w[w.length - 1].t - w[0].t
  const x = w.reduce((s, p) => s + p.x, 0) / w.length
  const y = w.reduce((s, p) => s + p.y, 0) / w.length
  // Anchor on the sample closest to the centre of the pause.
  let best = w[0]
  for (const p of w) if (Math.hypot(p.x - x, p.y - y) < Math.hypot(best.x - x, best.y - y)) best = p
  return { x, y, ms, t: w[0].t, el: best.el, fx: best.fx, fy: best.fy }
}

function closeWindow() {
  const w = state.window
  if (w.length > 1 && w[w.length - 1].t - w[0].t >= MIN_FIX_MS) {
    state.fixations.push(summariseWindow(w))
    if (state.fixations.length > MAX_FIXATIONS) state.fixations.shift()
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

function attribute(el) {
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
  // Count only while the visitor is here: the tab is visible, there was input
  // recently, and either the window has focus or the mouse is moving over the
  // page (it may be read while developer tools or another panel has focus).
  const here = document.hasFocus() || (state.pointerInside && t - state.lastPointer < HERE_MS)
  if (document.visibilityState !== 'visible' || !here || t - state.lastInput > IDLE_MS) {
    closeWindow()
    return
  }
  state.activeMs += SAMPLE_MS
  const g = gazePoint(t)
  const el = document.elementFromPoint(g.x, g.y)
  // Time over the sticky head or the reading controls is navigation, not
  // reading; it neither counts nor joins the path.
  if (!el || el.closest(SKIP)) {
    closeWindow()
    return
  }
  addSample({ x: g.x + window.scrollX, y: g.y + window.scrollY, t, ...anchor(el, g.x, g.y) })
  attribute(el)
}

const onInput = () => {
  state.lastInput = now()
}
const onScroll = () => {
  state.lastInput = state.lastScroll = now()
}
function onPointerMove(e) {
  state.lastInput = state.lastPointer = now()
  if (e.pointerType !== 'mouse') return
  state.mouseSeen = true
  state.pointerInside = true
  state.pointer = { x: e.clientX, y: e.clientY }
}
const onLeave = () => {
  state.pointerInside = false
}
const onEnter = () => {
  state.pointerInside = state.mouseSeen
}

export function startAttention() {
  if (state.started || typeof window === 'undefined') return
  state.started = true
  state.lastInput = now()
  window.addEventListener('pointermove', onPointerMove, { passive: true })
  window.addEventListener('scroll', onScroll, { passive: true })
  for (const ev of ['wheel', 'keydown', 'touchstart', 'pointerdown']) {
    window.addEventListener(ev, onInput, { passive: true })
  }
  // The mouse leaving the page (to another window or the browser's own bar).
  document.documentElement.addEventListener('mouseleave', onLeave)
  document.documentElement.addEventListener('mouseenter', onEnter)
  window.addEventListener('blur', () => {
    onLeave()
    closeWindow()
  })
  state.timer = window.setInterval(tick, SAMPLE_MS)
}

// Where a stored pause is now, in page coordinates: re-measured from the
// element it was on, so it follows reflows; otherwise where it was recorded.
export function placeFixation(f) {
  if (f.el?.isConnected) {
    const r = f.el.getBoundingClientRect()
    if (r.width && r.height) {
      return { x: r.left + window.scrollX + f.fx * r.width, y: r.top + window.scrollY + f.fy * r.height }
    }
  }
  return { x: f.x, y: f.y }
}

// A copy of what has been noted so far, including the pause in progress.
export function readAttention() {
  const fixations = [...state.fixations]
  const w = state.window
  if (w.length > 1 && w[w.length - 1].t - w[0].t >= MIN_FIX_MS) fixations.push(summariseWindow(w))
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
