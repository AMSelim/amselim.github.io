import { useCallback, useEffect, useRef, useState } from 'react'

// Reads the page aloud with the browser's own speech synthesis, one block at a
// time. A block is any element marked with data-speak. Reading starts at the
// first block in view and marks the block being read, so a reader can follow
// along on screen.

const RATES = { slower: 0.8, normal: 1, faster: 1.25 }

// A voice for the block's language: Egyptian Arabic first on the Arabic page,
// British English for English text (paper titles stay English there too).
function pickVoice(lang = 'en') {
  const voices = window.speechSynthesis?.getVoices() || []
  if (lang.startsWith('ar')) {
    return (
      voices.find((v) => v.lang === 'ar-EG') ||
      voices.find((v) => v.lang?.startsWith('ar')) ||
      null
    )
  }
  return (
    voices.find((v) => v.lang === 'en-GB' && v.localService) ||
    voices.find((v) => v.lang === 'en-GB') ||
    voices.find((v) => v.lang?.startsWith('en')) ||
    null
  )
}

// Bottom edge of the running head while it is on screen (it is sticky), so
// "what the reader can see" starts below it at every text size.
function headBottom() {
  const head = document.querySelector('.head')
  if (!head) return 0
  return Math.max(0, head.getBoundingClientRect().bottom)
}

function textOf(el) {
  return (el.getAttribute('data-speak-text') || el.innerText || '')
    .replace(/\s+/g, ' ')
    .trim()
}

export function useReadAloud(rate = 'normal') {
  const supported = typeof window !== 'undefined' && 'speechSynthesis' in window
  const [status, setStatus] = useState('idle') // idle | speaking | paused
  const queue = useRef([])
  const index = useRef(0)
  const current = useRef(null)
  const rateRef = useRef(rate)
  rateRef.current = rate

  const mark = (el) => {
    current.current?.classList.remove('is-speaking')
    current.current = el
    if (!el) return
    el.classList.add('is-speaking')
    const r = el.getBoundingClientRect()
    if (r.top < headBottom() + 16 || r.bottom > window.innerHeight - 96) {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      el.scrollIntoView({ block: 'center', behavior: reduce ? 'auto' : 'smooth' })
    }
  }

  const stop = useCallback(() => {
    if (!supported) return
    queue.current = []
    window.speechSynthesis.cancel()
    mark(null)
    setStatus('idle')
  }, [supported])

  const speakNext = useCallback(() => {
    const el = queue.current[index.current]
    if (!el) {
      mark(null)
      setStatus('idle')
      return
    }
    const text = textOf(el)
    if (!text) {
      index.current += 1
      speakNext()
      return
    }
    mark(el)
    const u = new SpeechSynthesisUtterance(text)
    const lang = el.closest('[lang]')?.getAttribute('lang') || 'en'
    const voice = pickVoice(lang)
    if (voice) u.voice = voice
    u.lang = voice?.lang || (lang.startsWith('ar') ? 'ar-EG' : 'en-GB')
    u.rate = RATES[rateRef.current] || 1
    u.onend = () => {
      // A stop clears the queue; only continue a reading still in progress.
      if (queue.current.length === 0) return
      index.current += 1
      speakNext()
    }
    u.onerror = (e) => {
      if (e.error === 'interrupted' || e.error === 'canceled') return
      index.current += 1
      speakNext()
    }
    window.speechSynthesis.speak(u)
  }, [])

  const start = useCallback(() => {
    if (!supported) return
    window.speechSynthesis.cancel()
    const blocks = [...document.querySelectorAll('[data-speak]')].filter(
      (el) => el.offsetParent !== null,
    )
    // Begin with the first block that starts below the header, i.e., the
    // text the reader can actually see. The sticky section labels in the
    // margin are skipped as a starting point (they are always "in view"),
    // but still read when the reading reaches the next section.
    const top = headBottom()
    const first = blocks.findIndex(
      (el) => !el.closest('.sec-index') && el.getBoundingClientRect().top >= top - 2,
    )
    queue.current = blocks
    index.current = Math.max(0, first)
    setStatus('speaking')
    speakNext()
  }, [supported, speakNext])

  const pause = useCallback(() => {
    if (!supported) return
    window.speechSynthesis.pause()
    setStatus('paused')
  }, [supported])

  const resume = useCallback(() => {
    if (!supported) return
    window.speechSynthesis.resume()
    setStatus('speaking')
  }, [supported])

  // Stop speaking when the page is left or the component unmounts.
  useEffect(() => {
    if (!supported) return undefined
    const onHide = () => stop()
    window.addEventListener('pagehide', onHide)
    window.speechSynthesis.getVoices()
    return () => {
      window.removeEventListener('pagehide', onHide)
      window.speechSynthesis.cancel()
    }
  }, [supported, stop])

  // One control for pause and resume, so the button keeps keyboard focus.
  const toggle = useCallback(() => {
    if (status === 'speaking') pause()
    else if (status === 'paused') resume()
  }, [status, pause, resume])

  return { supported, status, start, pause, resume, toggle, stop }
}
