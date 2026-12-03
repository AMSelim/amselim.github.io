import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { placeFixation, readAttention, resetAttention } from '../lib/attention.js'
import { revealPub } from './Publications.jsx'
import { IS_AR, topicName } from '../i18n.js'
import { R } from '../lib/settings.jsx'

// "What this page learned about you": a summary of where the visitor paused,
// which sections and papers held them, and a guess at why they came, with
// their path drawn over the page as a scanpath. The guess says how sure it
// is and stays quiet when it is not sure enough, as a passive system should.
// Sentences are built per language, since Arabic word order differs.

const EN = {
  sections: {
    about: 'the introduction',
    research: 'Research',
    news: 'News',
    publications: 'Publications',
    supervision: 'Supervision',
    background: 'Background and service',
    contact: 'Contact',
  },
  persona: {
    publications: 'someone who came for the papers, probably a researcher',
    research: 'someone curious about what I actually work on',
    supervision: 'a student looking for a thesis, perhaps',
    about: 'someone getting a first impression of me',
    background: 'someone checking my background, maybe for a committee or a collaboration',
    news: 'someone catching up on what is new',
  },
  fmt: (ms) => {
    const s = Math.round(ms / 1000)
    if (s < 60) return `${s} s`
    return `${Math.floor(s / 60)} min ${s % 60} s`
  },
  and: (items) => (items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} and ${items.at(-1)}`),
  barName: (name) => name.replace(/^the /, 'The '),
  heading: 'What this page learned about you',
  reading: (time, n) => `You have been reading for ${time} and paused ${n} ${n === 1 ? 'time' : 'times'}.`,
  mouse: 'Your mouse stood in for your eyes.',
  centre: 'The middle of your screen stood in for your eyes.',
  most: (a, b) => `Most of your time went to ${a}${b ? `, then ${b}` : ''}.`,
  barsLabel: 'Time per section',
  setting: (title) => `In Research, ${title.toLowerCase()} held you longest. `,
  topics: (list) => `Among the papers, you lingered on ${list}. `,
  paperBefore: 'The paper that held you longest was ',
  early:
    'You have only been here a short while, so I do not know enough to guess yet. Have a look around and ask me again.',
  unsure:
    'Your time was spread evenly, so I am not sure enough to guess why you came. I will stay out of your way, which is what a polite system should do.',
  guessLabel: 'My guess, just for fun:',
  guess: (persona, section, pct, sure) =>
    ` you are ${persona}. ${section} took ${pct}% of your time${sure ? ', so I am fairly sure.' : ', so this is only a careful guess.'} If I got it wrong, you have found the hard part of passive interaction, and the reason real systems should let you correct them.`,
  hidePath: 'Hide your path',
  showPath: 'Show your path',
  follow: 'Follow it from the top',
  again: 'Look again',
  forget: 'Forget and start over',
}

// Arabic counting: 1 and 2 have their own forms, 3 to 10 take the plural,
// 11 and up take the singular again.
const arCount = (n, one, two, few, many) =>
  n === 1 ? one : n === 2 ? two : n >= 3 && n <= 10 ? `${n} ${few}` : `${n} ${many}`

const AR = {
  sections: {
    about: 'المقدمة',
    research: 'الأبحاث',
    news: 'الأخبار',
    publications: 'الأوراق البحثية',
    supervision: 'الإشراف',
    background: 'الخلفية والخدمة العلمية',
    contact: 'التواصل',
  },
  persona: {
    publications: 'شكلك باحث وجاي مخصوص عشان الأوراق',
    research: 'شكلك مهتم تعرف أنا بشتغل على إيه',
    supervision: 'يمكن تكون طالب بتدور على رسالة أو مشروع تخرج',
    about: 'شكلك بتاخد فكرة سريعة عني',
    background: 'يمكن بتراجع خلفيتي عشان فرصة تعاون',
    news: 'شكلك حابب تعرف إيه الجديد',
  },
  fmt: (ms) => {
    const s = Math.round(ms / 1000)
    const sec = (n) => arCount(n, 'ثانية', 'ثانيتين', 'ثواني', 'ثانية')
    if (s < 60) return sec(s)
    const min = arCount(Math.floor(s / 60), 'دقيقة', 'دقيقتين', 'دقايق', 'دقيقة')
    return s % 60 ? `${min} و${sec(s % 60)}` : min
  },
  and: (items) => (items.length < 2 ? items.join('') : `${items.slice(0, -1).join('، ')} و${items.at(-1)}`),
  barName: (name) => name,
  heading: 'الصفحة عرفت عنك إيه',
  reading: (time, n) => `بقالك ${time} بتقرا، ووقفت ${arCount(n, 'مرة واحدة', 'مرتين', 'مرات', 'مرة')}.`,
  mouse: 'الماوس هنا كان بديل لعينيك.',
  centre: 'نص الشاشة هنا كان بديل لعينيك.',
  most: (a, b) => `أغلب وقتك راح على ${a}${b ? `، وبعدها ${b}` : ''}.`,
  barsLabel: 'الوقت في كل قسم',
  setting: (title) => `في الأبحاث، أكتر حاجة شدتك كانت ${title}. `,
  topics: (list) => `ومن الأوراق، وقفت أكتر عند ${list}. `,
  paperBefore: 'والورقة اللي شدتك أكتر كانت ',
  early: 'لسه بقالك وقت قصير هنا، فالمعلومات مش كفاية عشان أخمن. اتصفح الصفحة شوية وارجع اسألني تاني.',
  unsure:
    'وقتك كان متوزع تقريباً بالتساوي، فمش متأكد كفاية عشان أخمن إنت جاي ليه. وفي الحالة دي الأفضل إن النظام ميخمنش أصلاً، وده بالظبط اللي بحاول أطبقه في شغلي.',
  guessLabel: 'تخميني، للتسلية بس:',
  guess: (persona, section, pct, sure) =>
    ` ${persona}. ${pct}% من وقتك كان في ${section}، ${sure ? 'فأنا متأكد لحد كبير.' : 'فده مجرد تخمين.'} ولو التخمين طلع غلط، فده بالظبط التحدي اللي بشتغل عليه، وعشان كده أي نظام حقيقي لازم يديك فرصة تصححه.`,
  hidePath: 'اخفي مسارك',
  showPath: 'وريني مسارك',
  follow: 'تابعه من الأول',
  again: 'بص تاني',
  forget: 'انسى وابدأ من الأول',
}

const L = IS_AR ? AR : EN

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-')

function summarise(snap, pubByKey, settings) {
  const total = snap.activeMs
  const sections = Object.entries(snap.sectionMs)
    .filter(([id, ms]) => L.sections[id] && ms >= 1000)
    .sort((a, b) => b[1] - a[1])

  // Topics of the papers the visitor lingered on, weighted by time.
  const topicMs = new Map()
  for (const [key, ms] of Object.entries(snap.pubMs)) {
    for (const x of pubByKey.get(key)?.topics || []) topicMs.set(x, (topicMs.get(x) || 0) + ms)
  }
  const topics = [...topicMs.entries()]
    .filter(([, ms]) => ms >= 1500)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 2)
    .map(([x]) => topicName(x))
  const [topPubKey, topPubMs] = Object.entries(snap.pubMs).sort((a, b) => b[1] - a[1])[0] || []
  const topPub = topPubMs >= 2000 ? pubByKey.get(topPubKey) : null
  const [topSetId, topSetMs] = Object.entries(snap.settingMs).sort((a, b) => b[1] - a[1])[0] || []
  const topSetting =
    topSetMs >= 2000 ? settings.find((s) => `setting-${slug(s.key || s.title)}` === topSetId) : null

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
      persona: L.persona[id],
      section: L.sections[id],
      pct: Math.round(share * 100),
    }
  }
  return { total, sections, topics, topPub, topSetting, guess }
}

// The panel's mark: a tiny scanpath, three pauses joined in order, drawn for
// this site in the page's green.
function ScanIcon() {
  return (
    <svg className="peek-icon" viewBox="0 0 34 24" aria-hidden="true" focusable="false">
      <polyline points="5,17 15,6 28,14" />
      <circle cx="5" cy="17" r="3.4" />
      <circle cx="15" cy="6" r="2.6" />
      <circle cx="28" cy="14" r="4.4" />
    </svg>
  )
}

// The path is re-measured from the elements it was recorded on whenever the
// window is resized or the page reflows (a list opens, fonts load), so the
// circles stay on the text the visitor paused on.
function useLayoutTick() {
  const [, setTick] = useState(0)
  useEffect(() => {
    let frame = 0
    const bump = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => setTick((n) => n + 1))
    }
    const ro = new ResizeObserver(bump)
    ro.observe(document.body)
    window.addEventListener('resize', bump)
    return () => {
      cancelAnimationFrame(frame)
      ro.disconnect()
      window.removeEventListener('resize', bump)
    }
  }, [])
}

function Scanpath({ fixations }) {
  useLayoutTick()
  const recent = fixations.slice(-200)
  if (!recent.length) return null
  const w = document.documentElement.scrollWidth
  const h = document.documentElement.scrollHeight
  const r = (ms) => Math.min(22, 6 + Math.sqrt(ms) * 0.35)
  const placed = recent.map((f) => ({ ...placeFixation(f), ms: f.ms }))
  const points = placed.map((f) => `${f.x.toFixed(1)},${f.y.toFixed(1)}`).join(' ')
  return createPortal(
    <svg className="scanpath" width={w} height={h} viewBox={`0 0 ${w} ${h}`} aria-hidden="true" focusable="false">
      <polyline className="scanpath-line" points={points} pathLength="1" />
      {placed.map((f, i) => (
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
      <section className="peek" aria-labelledby="peek-title">
        <h3 className="peek-title" id="peek-title" data-speak>
          <ScanIcon />
          {copy.title}
        </h3>
        <p className="peek-prompt" data-speak>
          <R>{copy.prompt}</R>
        </p>
        <p className="peek-actions">
          <button type="button" className="action" onClick={look}>
            {copy.button}
          </button>
          <span className="peek-note">
            <R>{copy.privacy}</R>
          </span>
        </p>
      </section>
    )
  }

  const s = summarise(snap, pubByKey, settings)
  const max = s.sections[0]?.[1] || 1
  const name = (id) => L.sections[id]
  return (
    <section className="peek is-open" aria-labelledby="peek-title" aria-live="polite">
      <h3 className="peek-title" id="peek-title" data-speak>
        <ScanIcon />
        {L.heading}
      </h3>
      <p className="peek-note" data-speak>
        <R>{copy.disclaimer}</R>
      </p>
      <p data-speak>
        <R>{`${L.reading(L.fmt(s.total), snap.fixations.length)} ${snap.mouse ? L.mouse : L.centre}`}</R>
      </p>

      {s.sections.length > 0 && (
        <>
          <p data-speak>{L.most(name(s.sections[0][0]), s.sections[1] && name(s.sections[1][0]))}</p>
          <ol className="peek-bars" aria-label={L.barsLabel}>
            {s.sections.map(([id, ms]) => (
              <li key={id}>
                <span className="peek-bar-name">{L.barName(name(id))}</span>
                <span className="peek-bar" aria-hidden="true">
                  <span style={{ width: `${Math.max(2, (ms / max) * 100)}%` }} />
                </span>
                <span className="peek-bar-time">{L.fmt(ms)}</span>
              </li>
            ))}
          </ol>
        </>
      )}

      {(s.topSetting || s.topics.length > 0 || s.topPub) && (
        <p data-speak>
          {s.topSetting && <R>{L.setting(s.topSetting.title)}</R>}
          {s.topics.length > 0 && <R>{L.topics(L.and(s.topics))}</R>}
          {s.topPub && (
            <>
              {L.paperBefore}
              <bdi dir="ltr" lang="en">
                <a
                  href={`#pub-${s.topPub.key}`}
                  onClick={(e) => {
                    e.preventDefault()
                    revealPub(s.topPub.key)
                  }}
                >
                  {s.topPub.title.includes(':') ? s.topPub.title.split(':')[0] : s.topPub.title}
                </a>
                {s.topPub.short ? ` (${s.topPub.short})` : ''}
              </bdi>
              .
            </>
          )}
        </p>
      )}

      <p className="peek-guess" data-speak>
        {s.guess.kind === 'early' && <R>{L.early}</R>}
        {s.guess.kind === 'unsure' && <R>{L.unsure}</R>}
        {(s.guess.kind === 'sure' || s.guess.kind === 'careful') && (
          <>
            <strong>{L.guessLabel}</strong>
            <R>{L.guess(s.guess.persona, s.guess.section, s.guess.pct, s.guess.kind === 'sure')}</R>
          </>
        )}
      </p>

      <p className="peek-actions">
        {snap.fixations.length > 0 && (
          <button type="button" className="text-button" onClick={() => setShowPath((v) => !v)}>
            {showPath ? L.hidePath : L.showPath}
          </button>
        )}
        {snap.fixations.length > 0 && showPath && (
          <button type="button" className="text-button" onClick={() => window.scrollTo({ top: 0 })}>
            {L.follow}
          </button>
        )}
        <button type="button" className="text-button" onClick={look}>
          {L.again}
        </button>
        <button type="button" className="text-button" onClick={startOver}>
          {L.forget}
        </button>
      </p>
      <p className="peek-note">
        <R>{copy.privacy}</R>
      </p>
      {showPath && <Scanpath fixations={snap.fixations} />}
    </section>
  )
}
