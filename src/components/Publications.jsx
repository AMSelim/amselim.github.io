import { Fragment, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { R } from '../lib/settings.jsx'
import { t, topicName, asset, IS_AR } from '../i18n.js'

export const TYPE_ORDER = ['Journal', 'Conference', 'Workshop', 'Preprint', 'Dataset', 'Software']
const TYPE_ONE = {
  Journal: 'Journal article',
  Conference: 'Conference paper',
  Workshop: 'Workshop paper',
  Preprint: 'Preprint',
  Dataset: 'Dataset',
  Software: 'Software',
}

// Other parts of the page link to a paper with revealPub(key): the list clears
// any filter hiding it, scrolls to it and marks it briefly.
export function revealPub(key) {
  window.dispatchEvent(new CustomEvent('reveal-pub', { detail: key }))
}

// useLayoutEffect in the browser, useEffect when pre-rendering.
const useIsoLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect

const focusSoon = (selector) =>
  requestAnimationFrame(() =>
    requestAnimationFrame(() => document.querySelector(selector)?.focus()),
  )

function countBy(pubs, pick) {
  const counts = new Map()
  for (const p of pubs) for (const v of pick(p)) counts.set(v, (counts.get(v) || 0) + 1)
  return counts
}

// A count with a spoken separator, so screen readers say "Eye Tracking, 11"
// rather than "Eye Tracking11".
const Count = ({ n, unit }) => (
  <span className="num">
    <span className="visually-hidden">, </span>
    {n}
    {unit && <span className="visually-hidden"> {unit}</span>}
  </span>
)

function FilterGroup({ legend, allLabel, options, counts, total, active, onSelect, labelFor }) {
  return (
    <fieldset className="filter">
      <legend>{legend}</legend>
      <ul>
        {['all', ...options].map((o) => {
          const on = active === o
          const n = o === 'all' ? total : counts.get(o) || 0
          // Options that would show nothing (given the other filter) are
          // disabled instead of leading to an empty list.
          const dead = !on && n === 0
          return (
            <li key={o}>
              <button
                type="button"
                className={`filter-option${on ? ' is-on' : ''}`}
                aria-pressed={on}
                disabled={dead}
                onClick={() => onSelect(o)}
              >
                <span className="mark" aria-hidden="true" />
                <span className="filter-name">{o === 'all' ? allLabel : labelFor(o)}</span>
                <Count n={n} />
              </button>
            </li>
          )
        })}
      </ul>
    </fieldset>
  )
}

// Names of the authors who contributed equally, as a sentence for listeners.
const equalNames = (authors) => {
  const names = authors.filter((a) => a.equal).map((a) => a.text)
  return names.length > 1 ? `${names.slice(0, -1).join(', ')} and ${names.at(-1)} contributed equally.` : ''
}

// Each name stays on one line; lines break only between names. Equal
// contribution is marked with an asterisk, as in the papers themselves.
function Authors({ authors }) {
  const equal = equalNames(authors)
  return (
    <p className="pub-authors">
      {authors.map((a, i) => (
        <Fragment key={i}>
          <span className="author">
            {a.bold ? <strong className="me">{a.text}</strong> : a.text}
            {a.equal && <span aria-hidden="true">*</span>}
            {i < authors.length - 1 ? ',' : ''}
          </span>
          {i < authors.length - 1 ? ' ' : ''}
        </Fragment>
      ))}
      {equal && (
        <>
          {' '}
          <span className="equal-note" aria-hidden="true">
            (*equal contribution)
          </span>
          <span className="visually-hidden">{equal}</span>
        </>
      )}
    </p>
  )
}

// Interface words inside an English entry on the Arabic page.
const AR_TEXT = IS_AR ? { lang: 'ar', dir: 'rtl' } : {}

// Copy BibTeX. If the browser blocks the clipboard, the BibTeX is shown so it
// can be selected and copied by hand.
function CopyBib({ raw, title }) {
  const [state, setState] = useState('idle')
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(raw)
      setState('copied')
      setTimeout(() => setState('idle'), 2200)
    } catch {
      setState('failed')
    }
  }
  return (
    <>
      {/* The entry reads left to right; on the Arabic page the button's own
          words read right to left, so "انسخ" comes before "BibTeX". */}
      <button type="button" className="text-button" onClick={copy} aria-label={t.copyBibAria(title)} {...AR_TEXT}>
        {state === 'copied' ? t.bibCopied : t.copyBib}
      </button>
      <span className="visually-hidden" aria-live="polite">
        {state === 'copied'
          ? t.bibCopiedSpoken
          : state === 'failed'
            ? t.bibBlockedSpoken
            : ''}
      </span>
      {state === 'failed' && (
        <span className="bib-fallback">
          <span className="bib-fallback-note" {...AR_TEXT}>
            {t.bibBlocked}{' '}
            <button type="button" className="text-button" onClick={() => setState('idle')}>
              {t.hide}
            </button>
          </span>
          <textarea readOnly value={raw} rows={Math.min(12, raw.split('\n').length + 1)} aria-label={t.bibFor(title)} onFocus={(e) => e.target.select()} />
        </span>
      )}
    </>
  )
}

const kindOf = (p) => p.track || TYPE_ONE[p.category] || p.category

// Within a year, the main papers come first: full papers and journal
// articles, then short papers, late-breaking work, workshop papers, demos,
// preprints and the rest.
const TRACK_RANK = [
  'Full paper',
  'Journal article',
  'Short paper',
  'Late-breaking work',
  'Workshop paper',
  'Demo',
  'Preprint',
  'Dataset',
  'Software',
]
export function trackRank(p) {
  const i = TRACK_RANK.indexOf(kindOf(p))
  return i === -1 ? TRACK_RANK.length : i
}

function PubEntry({ p }) {
  const links = p.links || {}
  const spoken = `${p.title}. ${p.authors.map((a) => a.text).join(', ')}. ${equalNames(p.authors)} ${p.short || p.venue}, ${p.year}, ${kindOf(p)}.${p.award ? ` ${p.award}.` : ''}`
  return (
    // Papers are listed in English on both pages, so on the Arabic page each
    // entry reads left to right.
    <li className="pub" id={`pub-${p.key}`} lang="en" dir={IS_AR ? 'ltr' : undefined} data-speak data-speak-text={spoken}>
      <h4 className="pub-title">
        <R>{p.title}</R>
      </h4>
      <Authors authors={p.authors} />
      {/* One line: short venue, track and award, then the links. The full
          proceedings name stays in the BibTeX; entries without a short label
          show their venue instead. Topics live in the filters only. */}
      <div className="pub-meta">
        <p className="pub-venue">
          {p.short && <strong>{p.short}</strong>}
          {p.short && ' · '}
          <span className="pub-kind">{kindOf(p)}</span>
          {!p.short && p.venue ? ` · ${p.venue}` : ''}
          {p.award && (
            <span className="pub-award">
              <span className="mark" aria-hidden="true" />
              {p.award}
            </span>
          )}
        </p>
        <p className="pub-links">
          {links.doi && <a href={links.doi}>DOI</a>}
          {links.arxiv && <a href={links.arxiv}>arXiv</a>}
          {links.url && <a href={links.url} {...AR_TEXT}>{t.page}</a>}
          {links.pdf && <a href={links.pdf}>PDF</a>}
          {links.code && <a href={links.code} {...AR_TEXT}>{t.code}</a>}
          <CopyBib raw={p.raw} title={p.title} />
        </p>
      </div>
      {p.note && <p className="pub-note">{p.note}</p>}
    </li>
  )
}

export function PublicationFilters({ pubs, topic, type, setTopic, setType }) {
  // Topic order is fixed (by total), counts follow the other filter.
  const order = useMemo(() => {
    const all = countBy(pubs, (p) => p.topics)
    return [...all.keys()].sort((a, b) => all.get(b) - all.get(a) || a.localeCompare(b))
  }, [pubs])
  const byType = pubs.filter((p) => type === 'all' || p.category === type)
  const byTopic = pubs.filter((p) => topic === 'all' || p.topics.includes(topic))
  const topicCounts = countBy(byType, (p) => p.topics)
  const typeCounts = countBy(byTopic, (p) => [p.category])
  const types = TYPE_ORDER.filter((x) => pubs.some((p) => p.category === x))
  return (
    <div className="filters" data-speak-skip>
      <FilterGroup
        legend={t.topic}
        allLabel={t.allTopics}
        options={order}
        counts={topicCounts}
        total={byType.length}
        active={topic}
        onSelect={setTopic}
        labelFor={(x) => topicName(x)}
      />
      <FilterGroup
        legend={t.type}
        allLabel={t.allTypes}
        options={types}
        counts={typeCounts}
        total={byTopic.length}
        active={type}
        onSelect={setType}
        labelFor={(x) => t.typeMany[x] || x}
      />
    </div>
  )
}

export function usePublicationFilters(pubs) {
  const [topic, setTopic] = useState('all')
  const [type, setType] = useState('all')
  const shown = pubs.filter(
    (p) => (topic === 'all' || p.topics.includes(topic)) && (type === 'all' || p.category === type),
  )

  useEffect(() => {
    const onReveal = (e) => {
      const key = e.detail
      if (!pubs.some((p) => p.key === key)) return
      setTopic('all')
      setType('all')
      // Wait for the cleared list to render before scrolling.
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          const el = document.getElementById(`pub-${key}`)
          if (!el) return
          const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
          el.scrollIntoView({ block: 'center', behavior: reduce ? 'auto' : 'smooth' })
          // Start the highlight once the scroll has (mostly) arrived.
          setTimeout(() => {
            el.classList.remove('is-flash')
            void el.offsetWidth
            el.classList.add('is-flash')
          }, reduce ? 0 : 450)
          el.setAttribute('tabindex', '-1')
          el.focus({ preventScroll: true })
          history.replaceState(null, '', `#pub-${key}`)
        }),
      )
    }
    window.addEventListener('reveal-pub', onReveal)
    return () => window.removeEventListener('reveal-pub', onReveal)
  }, [pubs])

  return { topic, type, setTopic, setType, shown }
}

// A short list of the papers to read first, pinned above the years. Entries
// carry `selected = {1}`, `{2}`, ... in the .bib, which sets their order.
function Selected({ pubs }) {
  const picks = pubs
    .filter((p) => p.selected > 0)
    .sort((a, b) => a.selected - b.selected)
  if (!picks.length) return null
  return (
    <div className="selected">
      <h3 className="sub-label">{t.selected}</h3>
      <ol className="selected-list">
        {picks.map((p) => (
          <li key={p.key} lang="en" dir={IS_AR ? 'ltr' : undefined}>
            <a
              href={`#pub-${p.key}`}
              onClick={(e) => {
                e.preventDefault()
                revealPub(p.key)
              }}
            >
              {p.thumb && <img src={asset(p.thumb)} alt="" width="900" height="600" loading="lazy" decoding="async" />}
              <span className="selected-title">{p.title}</span>
            </a>
            <span className="selected-meta">
              {p.short} · {kindOf(p)}
              {p.award ? ` · ${p.award}` : ''}
            </span>
          </li>
        ))}
      </ol>
    </div>
  )
}

export function PublicationList({ pubs, shown, total, topic, type, setTopic, setType }) {
  const groups = []
  for (const p of shown) {
    const last = groups[groups.length - 1]
    if (last && last.year === p.year) last.items.push(p)
    else groups.push({ year: p.year, items: [p] })
  }
  const filtered = topic !== 'all' || type !== 'all'

  // After a filter change, keep the visitor's place: the filters stay where
  // they are, and if the start of the results has moved out of view (the
  // Selected papers row folds away above it), bring it back just below the
  // running head. The section opts out of the browser's scroll anchoring,
  // which otherwise moved the page by the height of that row.
  const firstRender = useRef(true)
  useIsoLayoutEffect(() => {
    if (firstRender.current) {
      firstRender.current = false
      return
    }
    const start = document.querySelector('#publications .selected, #publications .pub-status')
    if (!start) return
    const head = document.querySelector('.head')
    const headBottom =
      head && getComputedStyle(head).position === 'sticky' ? head.getBoundingClientRect().bottom : 0
    const top = start.getBoundingClientRect().top
    if (top < headBottom + 8 || top > window.innerHeight - 96) {
      window.scrollBy({ top: top - headBottom - 24, behavior: 'instant' })
    }
  }, [topic, type])

  const clear = () => {
    setTopic('all')
    setType('all')
    // The Clear button disappears; keep keyboard focus nearby.
    focusSoon('.filter-option.is-on')
  }

  return (
    <>
      {!filtered && <Selected pubs={pubs} />}
      <p className="pub-status" aria-live="polite">
        {filtered ? t.showing(shown.length, total) : <R>{t.all(total)}</R>}
        {filtered && (
          <>
            {' · '}
            <button type="button" className="text-button" onClick={clear}>
              {t.clear}
            </button>
          </>
        )}
      </p>
      {shown.length === 0 ? (
        <p className="empty">{t.empty}</p>
      ) : (
        groups.map((g) => (
          <div className="year-group" key={g.year}>
            <h3 className="year">
              {g.year}
              <Count n={g.items.length} unit={t.yearCount(g.items.length)} />
            </h3>
            <ol className="pub-list">
              {g.items.map((p) => (
                <PubEntry key={p.key} p={p} />
              ))}
            </ol>
          </div>
        ))
      )}
    </>
  )
}
