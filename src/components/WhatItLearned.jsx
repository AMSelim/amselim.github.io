import { Fragment, useState } from 'react'
import { createPortal } from 'react-dom'
import { readAttention, resetAttention } from '../lib/attention.js'
import { revealPub } from './Publications.jsx'

// "What this page learned about you": a summary of where the visitor paused,
// which sections and papers held them, and a guess at why they came, with
// their path drawn over the page as a scanpath. The guess says how sure it
// is and stays quiet when it is not sure enough, as a passive system should.

const SECTION_NAMES = {
  about: 'the introduction',
  research: 'Research',
  news: 'News',
  publications: 'Publications',
  supervision: 'Supervision',
  background: 'Background and service',
  contact: 'Contact',
}

const PERSONA = {
  publications: 'someone who came for the papers, probably a researcher',
  research: 'someone curious about what I actually work on',
  supervision: 'a student looking for a thesis, perhaps',
  about: 'someone getting a first impression of me',
  background: 'someone checking my background, maybe for a committee or a collaboration',
  news: 'someone catching up on what is new',
}

const fmt = (ms) => {
  const s = Math.round(ms / 1000)
  if (s < 60) return `${s} s`
  const m = Math.floor(s / 60)
  return `${m} min ${s % 60} s`
}

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-')

function andList(items) {
  if (items.length < 2) return items.join('')
  return `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`
}

function summarise(snap, pubByKey, settings) {
  const total = snap.activeMs
  const sections = Object.entries(snap.sectionMs)
    .filter(([id, ms]) => SECTION_NAMES[id] && ms >= 1000)
    .sort((a, b) => b[1] - a[1])

  // Topics of the papers the visitor lingered on, weighted by time.
  const topicMs = new Map()
  for (const [key, ms] of Object.entries(snap.pubMs)) {
    for (const t of pubByKey.get(key)?.topics || []) topicMs.set(t, (topicMs.get(t) || 0) + ms)
  }
  const topics = [...topicMs.entries()]
    .filter(([, ms]) => ms >= 1500)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 2)
    .map(([t]) => t)
  const [topPubKey, topPubMs] = Object.entries(snap.pubMs).sort((a, b) => b[1] - a[1])[0] || []
  const topPub = topPubMs >= 2000 ? pubByKey.get(topPubKey) : null
  const [topSetId, topSetMs] = Object.entries(snap.settingMs).sort((a, b) => b[1] - a[1])[0] || []
  const topSetting = topSetMs >= 2000 ? settings.find((s) => `setting-${slug(s.title)}` === topSetId) : null

  // The guess ignores Contact, where the visitor is reading this.
  const pool = sections.filter(([id]) => id !== 'contact')
  const poolMs = pool.reduce((s, [, ms]) => s + ms, 0)
  let guess
  if (total < 15000 || poolMs < 10000) guess = { kind: 'early' }
  else {
    const [id, ms] = pool[0]
    const share = ms / poolMs
    guess = {
      kind: share >= 0.4 ? 'sure' : share >= 0.28 ? 'careful' : 'unsure',
      persona: PERSONA[id],
      section: SECTION_NAMES[id],
      pct: Math.round(share * 100),
    }
  }
  return { total, sections, topics, topPub, topSetting, guess }
}

function Scanpath({ fixations }) {
  const recent = fixations.slice(-80)
  if (!recent.length) return null
  const w = document.documentElement.scrollWidth
  const h = document.documentElement.scrollHeight
  const r = (ms) => Math.min(22, 6 + Math.sqrt(ms) * 0.35)
  const points = recent.map((f) => `${f.x.toFixed(1)},${f.y.toFixed(1)}`).join(' ')
  return createPortal(
    <svg className="scanpath" width={w} height={h} viewBox={`0 0 ${w} ${h}`} aria-hidden="true" focusable="false">
      <polyline className="scanpath-line" points={points} pathLength="1" />
      {recent.map((f, i) => (
        <g key={i} className="scanpath-fix" style={{ '--i': i }}>
          <circle cx={f.x} cy={f.y} r={r(f.ms)} />
          <text x={f.x} y={f.y}>
            {i + 1}
          </text>
        </g>
      ))}
    </svg>,
    document.body,
  )
}

export function WhatItLearned({ copy, pubByKey, settings }) {
  const [snap, setSnap] = useState(null)
  const [showPath, setShowPath] = useState(true)
  const look = () => {
    setSnap(readAttention())
    setShowPath(true)
  }
  const startOver = () => {
    resetAttention()
    setSnap(null)
  }

  if (!snap) {
    return (
      <div className="peek">
        <p className="peek-prompt" data-speak>
          {copy.prompt}
        </p>
        <p className="peek-actions">
          <button type="button" className="text-button" onClick={look}>
            {copy.button}
          </button>
          <span className="peek-note">{copy.privacy}</span>
        </p>
      </div>
    )
  }

  const s = summarise(snap, pubByKey, settings)
  const max = s.sections[0]?.[1] || 1
  return (
    <div className="peek is-open" aria-live="polite">
      <h3 className="sub-label" data-speak>
        What this page learned about you
      </h3>
      <p className="peek-note" data-speak>
        {copy.disclaimer}
      </p>
      <p data-speak>
        You have been reading for {fmt(s.total)} and paused {snap.fixations.length}{' '}
        {snap.fixations.length === 1 ? 'time' : 'times'}.{' '}
        {snap.mouse
          ? 'Your mouse stood in for your eyes.'
          : 'The middle of your screen stood in for your eyes.'}
      </p>

      {s.sections.length > 0 && (
        <>
          <p data-speak>
            Most of your time went to {s.sections[0] && SECTION_NAMES[s.sections[0][0]]}
            {s.sections[1] ? `, then ${SECTION_NAMES[s.sections[1][0]]}` : ''}.
          </p>
          <ol className="peek-bars" aria-label="Time per section">
            {s.sections.map(([id, ms]) => (
              <li key={id}>
                <span className="peek-bar-name">{SECTION_NAMES[id].replace(/^the /, 'The ')}</span>
                <span className="peek-bar" aria-hidden="true">
                  <span style={{ width: `${Math.max(2, (ms / max) * 100)}%` }} />
                </span>
                <span className="peek-bar-time">{fmt(ms)}</span>
              </li>
            ))}
          </ol>
        </>
      )}

      {(s.topSetting || s.topics.length > 0 || s.topPub) && (
        <p data-speak>
          {s.topSetting && <>In Research, {s.topSetting.title.toLowerCase()} held you longest. </>}
          {s.topics.length > 0 && <>Among the papers, you lingered on {andList(s.topics)}. </>}
          {s.topPub && (
            <>
              The paper that held you longest was{' '}
              <a
                href={`#pub-${s.topPub.key}`}
                onClick={(e) => {
                  e.preventDefault()
                  revealPub(s.topPub.key)
                }}
              >
                {s.topPub.title.includes(':') ? s.topPub.title.split(':')[0] : s.topPub.title}
              </a>
              {s.topPub.short ? ` (${s.topPub.short})` : ''}.
            </>
          )}
        </p>
      )}

      <p className="peek-guess" data-speak>
        {s.guess.kind === 'early' && (
          <>
            You have only been here a short while, so I do not know enough to guess yet. Have a look around and
            ask me again.
          </>
        )}
        {s.guess.kind === 'unsure' && (
          <>
            Your time was spread evenly, so I am not sure enough to guess why you came. I will stay out of your
            way, which is what a polite system should do.
          </>
        )}
        {(s.guess.kind === 'sure' || s.guess.kind === 'careful') && (
          <>
            <strong>My guess, just for fun:</strong> you are {s.guess.persona}.{' '}
            {s.guess.section} took {s.guess.pct}% of your time
            {s.guess.kind === 'sure' ? ', so I am fairly sure.' : ', so this is only a careful guess.'} If I got
            it wrong, you have found the hard part of passive interaction, and the reason real systems should
            let you correct them.
          </>
        )}
      </p>

      <p className="peek-actions">
        {snap.fixations.length > 0 && (
          <button type="button" className="text-button" onClick={() => setShowPath((v) => !v)}>
            {showPath ? 'Hide your path' : 'Show your path'}
          </button>
        )}
        {snap.fixations.length > 0 && showPath && (
          <button type="button" className="text-button" onClick={() => window.scrollTo({ top: 0 })}>
            Follow it from the top
          </button>
        )}
        <button type="button" className="text-button" onClick={look}>
          Look again
        </button>
        <button type="button" className="text-button" onClick={startOver}>
          Forget and start over
        </button>
      </p>
      <p className="peek-note">{copy.privacy}</p>
      {showPath && <Scanpath fixations={snap.fixations} />}
    </div>
  )
}
