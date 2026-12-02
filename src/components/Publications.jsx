import { Fragment, useEffect, useMemo, useState } from 'react'
import { R } from '../lib/settings.jsx'

export const TYPE_ORDER = ['Journal', 'Conference', 'Workshop', 'Preprint', 'Dataset', 'Software']
const TYPE_ONE = {
  Journal: 'Journal article',
  Conference: 'Conference paper',
  Workshop: 'Workshop paper',
  Preprint: 'Preprint',
  Dataset: 'Dataset',
  Software: 'Software',
}
const TYPE_MANY = {
  Journal: 'Journal articles',
  Conference: 'Conference papers',
  Workshop: 'Workshop papers',
  Preprint: 'Preprints',
  Dataset: 'Datasets',
  Software: 'Software',
}

// Other parts of the page link to a paper with revealPub(key): the list clears
// any filter hiding it, scrolls to it and marks it briefly.
export function revealPub(key) {
  window.dispatchEvent(new CustomEvent('reveal-pub', { detail: key }))
}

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
      <button type="button" className="text-button" onClick={copy} aria-label={`Copy BibTeX for ${title}`}>
        {state === 'copied' ? 'BibTeX copied' : 'Copy BibTeX'}
      </button>
      <span className="visually-hidden" aria-live="polite">
        {state === 'copied'
          ? 'BibTeX copied to the clipboard.'
          : state === 'failed'
            ? 'Your browser blocked copying. The BibTeX is shown below the links so you can select it.'
            : ''}
      </span>
      {state === 'failed' && (
        <span className="bib-fallback">
          <span className="bib-fallback-note">
            Copying was blocked by your browser, so here it is to select by hand.{' '}
            <button type="button" className="text-button" onClick={() => setState('idle')}>
              Hide
            </button>
          </span>
          <textarea readOnly value={raw} rows={Math.min(12, raw.split('\n').length + 1)} aria-label={`BibTeX for ${title}`} onFocus={(e) => e.target.select()} />
        </span>
      )}
    </>
  )
}

const kindOf = (p) => p.track || TYPE_ONE[p.category] || p.category

function PubEntry({ p }) {
  const links = p.links || {}
  const spoken = `${p.title}. ${p.authors.map((a) => a.text).join(', ')}. ${equalNames(p.authors)} ${p.short || p.venue}, ${p.year}, ${kindOf(p)}.${p.award ? ` ${p.award}.` : ''}`
  return (
    <li className="pub" id={`pub-${p.key}`} data-speak data-speak-text={spoken}>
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
          {links.url && <a href={links.url}>Page</a>}
          {links.pdf && <a href={links.pdf}>PDF</a>}
          {links.code && <a href={links.code}>Code</a>}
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
  const types = TYPE_ORDER.filter((t) => pubs.some((p) => p.category === t))
  return (
    <div className="filters" data-speak-skip>
      <FilterGroup
        legend="Topic"
        allLabel="All topics"
        options={order}
        counts={topicCounts}
        total={byType.length}
        active={topic}
        onSelect={setTopic}
        labelFor={(t) => t}
      />
      <FilterGroup
        legend="Type"
        allLabel="All types"
        options={types}
        counts={typeCounts}
        total={byTopic.length}
        active={type}
        onSelect={setType}
        labelFor={(t) => TYPE_MANY[t] || t}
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
      <h3 className="sub-label">Selected papers</h3>
      <ol className="selected-list">
        {picks.map((p) => (
          <li key={p.key}>
            <a
              href={`#pub-${p.key}`}
              onClick={(e) => {
                e.preventDefault()
                revealPub(p.key)
              }}
            >
              {p.thumb && <img src={p.thumb} alt="" width="900" height="600" loading="lazy" decoding="async" />}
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
        {filtered ? `Showing ${shown.length} of ${total}` : `All ${total} publications, newest first`}
        {filtered && (
          <>
            {' · '}
            <button type="button" className="text-button" onClick={clear}>
              Clear filters
            </button>
          </>
        )}
      </p>
      {shown.length === 0 ? (
        <p className="empty">No publications match both filters. Choose another topic or type, or clear the filters.</p>
      ) : (
        groups.map((g) => (
          <div className="year-group" key={g.year}>
            <h3 className="year">
              {g.year}
              <Count n={g.items.length} unit={g.items.length === 1 ? 'paper' : 'papers'} />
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
