import { Fragment, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { profile, research, news, supervision, service, background, peek, privacy } from './content.js'
import { t, IS_AR, OTHER, statusName } from './i18n.js'
import { parseBibtex, toPublication, byDateDesc } from './bibtex.js'
import bibText from './publications.bib?raw'
import { EasyReadContext, R, useReadingSettings } from './lib/settings.jsx'
import { useReadAloud } from './lib/readAloud.js'
import { ReadingOptions, ReaderBar } from './components/ReadingOptions.jsx'
import { Monogram } from './components/Monogram.jsx'
import { WhatItLearned } from './components/WhatItLearned.jsx'
import { startAttention } from './lib/attention.js'
import {
  PublicationFilters,
  PublicationList,
  revealPub,
  trackRank,
  usePublicationFilters,
} from './components/Publications.jsx'

// Parse the .bib once: newest year first, and within a year the main papers
// first (full papers and journals, then short, late-breaking, workshop, demo,
// preprint), newest first within each kind.
const PUBS = parseBibtex(bibText)
  .map((e) => toPublication(e, { highlight: profile.highlightAuthor }))
  .filter((p) => p.title)
  .sort((a, b) => b.year - a.year || trackRank(a) - trackRank(b) || byDateDesc(a, b))
const PUB_BY_KEY = new Map(PUBS.map((p) => [p.key, p]))

// Set at build time (vite.config.js), so the footer date follows each deploy.
const UPDATED = new Date(__BUILD_DATE__).toLocaleDateString(IS_AR ? 'ar-EG' : 'en-GB', {
  month: 'long',
  year: 'numeric',
  numberingSystem: 'latn',
})

// ---------------------------------------------------------------------------
//  Email addresses never appear whole in the page, so scrapers that read the
//  HTML find nothing to harvest. People read "name [at] domain"; the real
//  address is assembled only when someone points at, focuses, taps or clicks
//  the link, or presses Copy.
// ---------------------------------------------------------------------------
const assemble = (e) => [e.user, e.domain].join(String.fromCharCode(64))

function MailLink({ e }) {
  const [armed, setArmed] = useState(false)
  const arm = () => setArmed(true)
  return (
    <a
      href={armed ? `mailto:${assemble(e)}` : '#contact'}
      onPointerEnter={arm}
      onFocus={arm}
      onTouchStart={arm}
      onClick={(ev) => {
        if (armed) return
        ev.preventDefault()
        window.location.href = `mailto:${assemble(e)}`
      }}
      aria-label={t.emailAria(e.user, e.domain)}
    >
      {e.user}
      <span className="mail-break"> </span>
      <span className="mail-domain">[at] {e.domain}</span>
    </a>
  )
}

const NAV = [
  ['research', t.nav.research],
  news?.length && ['news', t.nav.news],
  ['publications', t.nav.publications, PUBS.length],
  supervision?.students?.length && ['supervision', t.nav.supervision, supervision.students.length],
  background?.length && ['background', t.nav.background],
  ['contact', t.nav.contact],
].filter(Boolean)

// A count with a spoken separator: screen readers say "Publications, 28"
// rather than "Publications28".
const Count = ({ n }) => (
  <span className="num">
    <span className="visually-hidden">, </span>
    {n}
  </span>
)

// True below the single-column breakpoint, kept in sync with resizes.
function useNarrow(query = '(max-width: 899px)') {
  const [narrow, setNarrow] = useState(() => typeof window !== 'undefined' && window.matchMedia(query).matches)
  useEffect(() => {
    const mq = window.matchMedia(query)
    const on = () => setNarrow(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [query])
  return narrow
}
const NAV_IDS = NAV.map(([id]) => id)

// ---------------------------------------------------------------------------
//  Small pieces
// ---------------------------------------------------------------------------

// Links to papers in the publication list, labelled by short venue.
// When two papers in one list share a venue label, each is named by the short
// title before its colon instead (e.g. "OpenGazeLab"), so the links differ.
const shortTitle = (p) => {
  const head = p.title.split(':')[0].trim()
  if (head.length <= 32) return head
  const cut = head.slice(0, 30)
  return `${cut.slice(0, cut.lastIndexOf(' ')).trim()}…`
}

function PaperLinks({ keys, label = t.papers }) {
  const papers = (keys || []).map((k) => PUB_BY_KEY.get(k)).filter(Boolean)
  if (!papers.length) return null
  const venueCount = new Map()
  for (const p of papers) venueCount.set(p.short, (venueCount.get(p.short) || 0) + 1)
  const labelFor = (p) => (p.short && venueCount.get(p.short) === 1 ? p.short : shortTitle(p))
  return (
    <p className="paper-links" data-speak-skip>
      <span className="paper-links-label">{label}</span>{' '}
      {papers.map((p, i) => (
        <span key={p.key}>
          <a
            href={`#pub-${p.key}`}
            title={p.title}
            onClick={(e) => {
              e.preventDefault()
              revealPub(p.key)
            }}
          >
            {labelFor(p)}
            <span className="visually-hidden">: {p.title}</span>
          </a>
          {i < papers.length - 1 ? ', ' : ''}
        </span>
      ))}
    </p>
  )
}

function Section({ id, label, count, aside, children }) {
  return (
    <section className="sec" id={id} aria-labelledby={`${id}-label`}>
      <div className="sec-index">
        <h2 className="sec-label" id={`${id}-label`} data-speak>
          {label}
          {count != null && <Count n={count} />}
        </h2>
        {aside}
      </div>
      <div className="sec-body">{children}</div>
    </section>
  )
}

// A small map pin, drawn for this site (no licence needed). Decorative: the
// place name beside it says the same.
function PinIcon() {
  return (
    <svg className="icon" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
      <path d="M8 1.6a4.9 4.9 0 0 0-4.9 4.9c0 3.5 4.9 7.9 4.9 7.9s4.9-4.4 4.9-7.9A4.9 4.9 0 0 0 8 1.6Z" />
      <circle cx="8" cy="6.5" r="1.7" />
    </svg>
  )
}

// Filled: finished. Half: under way. Outline: planned. The kind comes from
// the English status word; the label shown is in the page's language.
function Status({ children, kind }) {
  const k =
    kind ||
    (/complete/i.test(children) ? 'done' : /built|underway|ongoing/i.test(children) ? 'half' : 'open')
  return (
    <span className={`status status-${k}`}>
      <span className="mark" aria-hidden="true" />
      {kind ? children : statusName(children)}
    </span>
  )
}

// ---------------------------------------------------------------------------
//  Running head with the section index
// ---------------------------------------------------------------------------
function useScrollSpy(ids) {
  const [active, setActive] = useState(null)
  useEffect(() => {
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean)
    const seen = new Map()
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) seen.set(e.target.id, e.isIntersecting)
        const current = ids.find((id) => seen.get(id))
        setActive(current || null)
      },
      { rootMargin: '-20% 0px -70% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [ids])
  return active
}

// useLayoutEffect in the browser, useEffect when pre-rendering (no layout there).
const useIsoLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect

function Index({ active }) {
  const list = useRef(null)
  const [marker, setMarker] = useState(null)

  useIsoLayoutEffect(() => {
    const place = () => {
      const link = list.current?.querySelector(`[data-id="${active}"]`)
      if (!link) return setMarker(null)
      // Sit just under the label's text, aligned with its first letter.
      const x = IS_AR ? link.offsetLeft + link.offsetWidth - 8 : link.offsetLeft
      setMarker({ x, y: link.offsetTop + link.offsetHeight })
    }
    place()
    const ro = new ResizeObserver(place)
    if (list.current) ro.observe(list.current)
    return () => ro.disconnect()
  }, [active])

  return (
    <nav className="index" aria-label={t.sections}>
      <ul ref={list}>
        {NAV.map(([id, label, count]) => (
          <li key={id}>
            <a
              href={`#${id}`}
              data-id={id}
              className={active === id ? 'is-current' : undefined}
              aria-current={active === id ? 'location' : undefined}
            >
              {label}
              {count != null && <Count n={count} />}
            </a>
          </li>
        ))}
        <li>
          <a href={profile.cv} className="index-cv">
            {t.cv} <span className="index-cv-note">{t.cvNote}</span>
          </a>
        </li>
        <li
          className="index-marker"
          aria-hidden="true"
          style={
            marker
              ? { transform: `translate(${marker.x}px, ${marker.y}px)`, opacity: 1 }
              : { opacity: 0 }
          }
        />
      </ul>
    </nav>
  )
}

// Phones only: the section links row scrolls away with the page, so the slim
// sticky head carries a "Sections" button that drops the same links down,
// with the CV and the language switch.
function SectionsMenu({ active }) {
  const [open, setOpen] = useState(false)
  const wrap = useRef(null)
  const button = useRef(null)
  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false)
        button.current?.focus()
      }
    }
    const onDown = (e) => {
      if (!wrap.current?.contains(e.target)) setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onDown)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onDown)
    }
  }, [open])
  return (
    <div className="sections" ref={wrap}>
      <button
        ref={button}
        type="button"
        className="reading-toggle sections-toggle"
        aria-expanded={open}
        aria-controls="sections-panel"
        onClick={() => setOpen((o) => !o)}
      >
        {t.sections}
      </button>
      <nav id="sections-panel" className="sections-panel" aria-label={t.sections} hidden={!open}>
        <ul>
          {NAV.map(([id, label, count]) => (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={active === id ? 'location' : undefined}
                onClick={() => setOpen(false)}
              >
                <span className="mark" aria-hidden="true" />
                {label}
                {count != null && <Count n={count} />}
              </a>
            </li>
          ))}
          <li>
            <a href={profile.cv} onClick={() => setOpen(false)}>
              <span className="mark" aria-hidden="true" />
              {t.cvLink}
            </a>
          </li>
        </ul>
        <a className="lang-switch" href={OTHER.href} lang={OTHER.lang} hrefLang={OTHER.lang} title={OTHER.title}>
          {OTHER.label}
        </a>
      </nav>
    </div>
  )
}

// ---------------------------------------------------------------------------
//  Sections
// ---------------------------------------------------------------------------
function Hero() {
  return (
    <header className="hero" id="about">
      {/* The monogram closes the name like a signature. */}
      <h1 className="hero-name" data-speak data-speak-text={profile.name}>
        <span>{(profile.nameLines || ['Abdulrahman'])[0]}</span>{' '}
        <span className="hero-name-last">
          {(profile.nameLines || [null, 'M. Selim'])[1]}
          <Monogram className="hero-mark" />
        </span>
      </h1>

      <div className="colophon">
        <picture className="colophon-photo">
          <source type="image/webp" srcSet={profile.photo.srcSet} sizes="(min-width: 900px) 22vw, 132px" />
          <img src={profile.photo.src} alt={profile.photo.alt} width="480" height="600" />
        </picture>
        {/* Two parts: who (beside the photo on phones, before the intro) and
            more (interests, addresses, links; after the intro on phones). */}
        <div className="colophon-text">
          <div className="colophon-id" lang={IS_AR ? 'en' : undefined} dir={IS_AR ? 'ltr' : undefined}>
            <p>
              <strong>{t.researcher}</strong>
              <br />
              {profile.unit}
              <br />
              {profile.institution}
              <br />
              <span className="colophon-place">
                <PinIcon />
                {profile.city}
              </span>
            </p>
            <p>
              <strong>{t.phd}</strong>
              <br />
              {profile.doctorate}
            </p>
          </div>
          <div className="colophon-more">
          {profile.emails.map((e) => (
            <p className="colophon-mail" key={e.domain}>
              <span className="colophon-role">{e.label}</span>
              <Address e={e} compact />
            </p>
          ))}
          <ul className="colophon-links">
            {profile.links.map((l) => (
              <li key={l.label}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
            <li>
              <a href={profile.cv}>{t.cvLink}</a>
            </li>
          </ul>
          </div>
        </div>
      </div>

      <div className="hero-text">
        {profile.interests?.length > 0 && (
          <p className="interests" data-speak data-speak-text={t.interestsSpoken(profile.interests)}>
            <span className="interests-label">{t.interests}</span>
            {/* Each dot stays with the term before it, so no line starts
                with a dot; lines break only at the space after it. */}
            {profile.interests.map((t, i) => (
              <Fragment key={t}>
                <span className="interest" lang={IS_AR ? 'en' : undefined}>
                  {t}
                  {i < profile.interests.length - 1 && (
                    <>
                      <span className="interest-sep" aria-hidden="true">
                        {' ·'}
                      </span>
                      <span className="visually-hidden">,</span>
                    </>
                  )}
                </span>
                {i < profile.interests.length - 1 && ' '}
              </Fragment>
            ))}
          </p>
        )}
        {profile.langNote && (
          <p className="lang-note" data-speak>
            <R>{profile.langNote}</R>
          </p>
        )}
        <p className="lead" data-speak>
          <R>{profile.lead}</R>
        </p>
        {profile.intro.map((t, i) => (
          <Fragment key={i}>
            <p className="intro" data-speak>
              <R>{t}</R>
            </p>
            {profile.figure && i === profile.figure.afterIntro && <HeroFigure f={profile.figure} />}
          </Fragment>
        ))}
      </div>
    </header>
  )
}

// One figure from the work itself, next to the paragraph it illustrates.
function HeroFigure({ f, className = 'hero-figure' }) {
  const paper = PUB_BY_KEY.get(f.paper)
  return (
    <figure className={className}>
      {className === 'setting-figure' ? (
        // Research figures are kept small on the page; the image opens at
        // full size so its labels can be read (and pinch-zoomed on phones).
        <a className="figure-open" href={f.src}>
          <img src={f.src} alt={f.alt} width={f.width} height={f.height} loading="lazy" decoding="async" />
          <span className="visually-hidden">{t.figureFull}</span>
        </a>
      ) : (
        <img src={f.src} alt={f.alt} width={f.width} height={f.height} loading="lazy" decoding="async" />
      )}
      <figcaption>
        <R>{f.caption}</R>{' '}
        {paper && (
          <a
            href={`#pub-${paper.key}`}
            onClick={(e) => {
              e.preventDefault()
              revealPub(paper.key)
            }}
          >
            {f.linkText || paper.short}
          </a>
        )}
        <R>{f.captionEnd || ''}</R>
      </figcaption>
    </figure>
  )
}

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-')

function Research() {
  return (
    <Section id="research" label={t.nav.research}>
      {research.intro && (
        <p className="section-intro" data-speak>
          <R>{research.intro}</R>
        </p>
      )}
      <ol className="settings">
        {research.settings.map((s) => (
          <li className="setting" key={s.key || s.title} id={`setting-${slug(s.key || s.title)}`}>
            <div className="setting-head" data-speak data-speak-text={`${s.title}. ${s.actor}. ${statusName(s.status)}.`}>
              <h3 lang={IS_AR ? 'en' : undefined}>{s.title}</h3>
              <p className="setting-actor">{s.actor}</p>
              <Status>{s.status}</Status>
            </div>
            <div className="setting-body">
              <p data-speak>
                <R>{s.text}</R>
              </p>
              <PaperLinks keys={s.papers} />
            </div>
            {s.figure && <HeroFigure f={s.figure} className="setting-figure" />}
          </li>
        ))}
      </ol>

      {research.other?.length > 0 && (
        <div className="other">
          <h3 className="sub-label" data-speak>
            {t.furtherWork}
          </h3>
          <ul className="other-list">
            {research.other.map((o) => (
              <li key={o.title}>
                <h4 lang={IS_AR ? 'en' : undefined} data-speak>{o.title}</h4>
                <p data-speak>
                  <R>{o.text}</R>
                </p>
                <PaperLinks keys={o.papers} />
              </li>
            ))}
          </ul>
        </div>
      )}
    </Section>
  )
}

const NEWS_SHOWN = 3

function News() {
  const [moreOpen, setMoreOpen] = useState(false)
  if (!news?.length) return null
  const shown = moreOpen ? news : news.slice(0, NEWS_SHOWN)
  const hidden = news.length - NEWS_SHOWN
  return (
    <Section id="news" label={t.nav.news}>
      <ol className="rows" id="news-list">
        {shown.map((n, i) => (
          <li className="row" key={i}>
            {n.upcoming ? (
              <p className="row-date">
                <Status kind="open">{t.from(n.date)}</Status>
              </p>
            ) : (
              <p className="row-date num">{n.date}</p>
            )}
            <div className="row-main">
              <p data-speak data-speak-text={`${n.date}. ${n.text}`}>
                <R>{n.text}</R>
              </p>
              {(n.papers?.length > 0 || n.href) && (
                <div className="row-links">
                  <PaperLinks keys={n.papers} label={n.papers?.length > 1 ? t.papers : t.paper} />
                  {n.href && (
                    <p className="paper-links" data-speak-skip>
                      <a href={n.href}>{t.newsPost}</a>
                    </p>
                  )}
                </div>
              )}
            </div>
          </li>
        ))}
      </ol>
      {hidden > 0 && (
        <MoreButton
          open={moreOpen}
          onClick={() => setMoreOpen((o) => !o)}
          controls="news-list"
          more={t.showEarlier(hidden)}
        />
      )}
    </Section>
  )
}

// A text button that shows or hides the rest of a list. It sits under the
// list, so after opening, the new items appear right above it.
function MoreButton({ open, onClick, controls, more, less = t.showFewer }) {
  return (
    <p className="more">
      <button type="button" className="text-button" aria-expanded={open} aria-controls={controls} onClick={onClick}>
        {open ? less : more}
      </button>
    </p>
  )
}

function Publications() {
  const f = usePublicationFilters(PUBS)
  return (
    <Section
      id="publications"
      label={t.nav.publications}
      count={PUBS.length}
      aside={<FilterPanel f={f} />}
    >
      <PublicationList pubs={PUBS} total={PUBS.length} {...f} />
    </Section>
  )
}

function StudentRow({ s }) {
  return (
    <li className="row row-wide">
      <div className="row-who" data-speak data-speak-text={`${s.name}, ${s.level}, ${s.place}.`}>
        <p className="row-name">{s.name}</p>
        <p className="row-meta">
          {s.level}, {s.place}
        </p>
      </div>
      <div className="row-main">
        {s.topic && (
          <p className="row-topic" lang="en" data-speak>
            <R>{s.topic}</R>
          </p>
        )}
        {s.text && (
          <p className="row-text" data-speak>
            <R>{s.text}</R>
          </p>
        )}
        <PaperLinks keys={s.papers} label={t.ledTo} />
      </div>
    </li>
  )
}

// Theses in three groups: running with a title, just starting (no title yet,
// listed compactly), and completed (behind a button, newest first as listed).
function Supervision() {
  const [showDone, setShowDone] = useState(false)
  if (!supervision?.students?.length) return null
  const running = supervision.students.filter((s) => s.status && s.topic)
  const starting = supervision.students.filter((s) => s.status && !s.topic)
  const done = supervision.students.filter((s) => !s.status)
  return (
    <Section id="supervision" label={t.nav.supervision} count={supervision.students.length}>
      <p className="section-intro" data-speak>
        <R>{supervision.intro}</R>
      </p>

      {running.length > 0 && (
        <div className="sup-group">
          <h3 className="sub-label" data-speak>
            <Status kind="half">{t.ongoing}</Status>
          </h3>
          <ol className="rows">
            {running.map((s) => (
              <StudentRow s={s} key={s.name} />
            ))}
          </ol>
        </div>
      )}

      {starting.length > 0 && (
        <div className="sup-group">
          <h3 className="sub-label" data-speak>
            <Status kind="open">{t.starting}</Status>
          </h3>
          <ul className="starting">
            {starting.map((s) => (
              <li key={s.name} data-speak>
                <strong>{s.name}</strong>
                <span className="row-meta">
                  {' '}
                  {s.level}, {s.place}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {done.length > 0 && (
        <div className="sup-group">
          <h3 className="sub-label" data-speak>
            <Status kind="done">{t.completed(done.length)}</Status>
          </h3>
          {showDone && (
            <ol className="rows" id="sup-done">
              {done.map((s) => (
                <StudentRow s={s} key={s.name} />
              ))}
            </ol>
          )}
          <MoreButton
            open={showDone}
            onClick={() => setShowDone((o) => !o)}
            controls="sup-done"
            more={t.showCompleted(done.length)}
            less={t.hideCompleted}
          />
        </div>
      )}

      {supervision.invite && (
        <p className="sup-invite" data-speak>
          <R>{supervision.invite.text}</R> <a href="#contact">{supervision.invite.link}</a>
        </p>
      )}
    </Section>
  )
}

function Background() {
  if (!background?.length) return null
  return (
    <Section id="background" label={t.backgroundAndService}>
      <ol className="rows">
        {background.map((b) => (
          <li className="row" key={b.title}>
            <p className="row-date num">{b.years}</p>
            <div className="row-main">
              <p className="row-name" lang={IS_AR ? 'en' : undefined} data-speak data-speak-text={`${b.title}, ${b.place}.`}>
                {b.title}
              </p>
              <p className="row-meta" lang={IS_AR ? 'en' : undefined}>
                {b.place}
              </p>
              {b.text && (
                <p data-speak>
                  <R>{b.text}</R>
                </p>
              )}
              {b.links?.length > 0 && (
                <p className="paper-links" data-speak-skip>
                  {b.links.map((l, i) => (
                    <span key={l.href}>
                      <a href={l.href}>{l.label}</a>
                      {i < b.links.length - 1 ? ', ' : ''}
                    </span>
                  ))}
                </p>
              )}
            </div>
          </li>
        ))}
      </ol>

      {service?.venues?.length > 0 && (
        <div className="service">
          <h3 className="sub-label" data-speak>
            {t.service}
          </h3>
          <dl className="service-list" lang={IS_AR ? 'en' : undefined} dir={IS_AR ? 'ltr' : undefined}>
            {service.venues.map((v) => (
              <div key={v.venue} data-speak data-speak-text={`${v.venue}. ${v.text}.`}>
                <dt>{v.venue}</dt>
                <dd>{v.text}</dd>
              </div>
            ))}
          </dl>
          {service.recognition && (
            <p className="service-recognition" lang={IS_AR ? 'en' : undefined} dir={IS_AR ? 'ltr' : undefined} data-speak>
              <span className="mark" aria-hidden="true" />
              {service.recognition}
            </p>
          )}
        </div>
      )}
    </Section>
  )
}

// The address with its copy button. It may wrap only before "[at]", so the
// button always stays on the line with the domain and never sits alone.
function Address({ e, compact }) {
  return (
    <span className="mail-addr">
      <MailLink e={e} />
      <CopyEmail e={e} compact={compact} />
    </span>
  )
}

function CopyIcon({ done }) {
  return (
    <svg className="icon" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
      {done ? (
        <path d="M3 8.6l3.2 3.2L13 4.6" />
      ) : (
        <>
          <rect x="5.25" y="5.25" width="8.5" height="8.5" rx="1.2" />
          <path d="M10.75 3.1V3a1 1 0 0 0-1-1H3.25a1 1 0 0 0-1 1v6.5a1 1 0 0 0 1 1h.1" />
        </>
      )}
    </svg>
  )
}

// compact: a drawn icon instead of the word, for the narrow hero column.
function CopyEmail({ e, compact }) {
  const [state, setState] = useState('idle')
  const label = state === 'done' ? t.copied : state === 'failed' ? t.copyBlocked : t.copy
  return (
    <>
      <button
        type="button"
        className={compact ? 'copy-email copy-icon' : 'text-button copy-email'}
        aria-label={t.copyAria(e.label)}
        title={compact ? label : undefined}
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(assemble(e))
            setState('done')
          } catch {
            setState('failed')
          }
          setTimeout(() => setState('idle'), 3000)
        }}
      >
        {compact ? <CopyIcon done={state === 'done'} /> : label}
      </button>
      {compact && state === 'failed' && <span className="copy-failed">{t.copyBlocked}</span>}
      <span className="visually-hidden" aria-live="polite">
        {state === 'done' ? t.addressCopied : state === 'failed' ? t.copyBlockedSpoken(e.user, e.domain) : ''}
      </span>
    </>
  )
}

// Publication filters: always visible in the margin on wide screens; on a
// phone they fold into one disclosure so the papers start sooner.
function FilterPanel({ f }) {
  const narrow = useNarrow()
  const filters = <PublicationFilters pubs={PUBS} {...f} />
  if (!narrow) return filters
  const on = f.topic !== 'all' || f.type !== 'all'
  return (
    <details className="filter-details">
      <summary>
        {t.filterBy}
        {on && <span className="num"> ({t.reading.on.toLowerCase()})</span>}
      </summary>
      {filters}
    </details>
  )
}

function Contact() {
  return (
    <footer className="sec contact" id="contact" aria-labelledby="contact-label">
      <div className="sec-index">
        <h2 className="sec-label" id="contact-label" data-speak>
          {t.nav.contact}
        </h2>
        <Monogram className="close-mark" title={t.monogram} />
      </div>
      <div className="sec-body">
        <dl className="emails">
          {profile.collaborate?.map((c) => (
            <div className="collab" key={c.label} data-speak data-speak-text={`${c.label}. ${c.text}`}>
              <dt>{c.label}</dt>
              <dd>
                <R>{c.text}</R>
              </dd>
            </div>
          ))}
          {profile.emails.map((e) => (
            <div key={e.domain} data-speak data-speak-text={`${e.label}: ${e.user} at ${e.domain}`}>
              <dt>{e.label}</dt>
              <dd>
                <Address e={e} />
              </dd>
            </div>
          ))}
        </dl>
        <ul className="contact-links">
          {profile.links.map((l) => (
            <li key={l.label}>
              <a href={l.href}>{l.label}</a>
            </li>
          ))}
          <li>
            <a href={profile.cv}>{t.cvLink}</a>
          </li>
        </ul>
        {peek && <WhatItLearned copy={peek} pubByKey={PUB_BY_KEY} settings={research.settings} />}
        <p className="colophon-note">
          <R>{t.footer(profile.institution, profile.city, UPDATED)}</R>
        </p>
        {privacy && (
          // A short privacy notice, folded away under one plain line.
          <details className="privacy" id="privacy">
            <summary>{privacy.title}</summary>
            {privacy.paragraphs.map((p, i) => (
              <p key={i} data-speak>
                <R>{p}</R>
              </p>
            ))}
            <p>
              <a href={privacy.link.href}>{privacy.link.label}</a>
              <span className="privacy-date"> · {privacy.updated}</span>
            </p>
          </details>
        )}
      </div>
    </footer>
  )
}

// ---------------------------------------------------------------------------
export default function App() {
  const { settings, update, reset } = useReadingSettings()
  const reader = useReadAloud(settings.rate)
  const active = useScrollSpy(NAV_IDS)
  // The page starts noting where the visitor pauses (see lib/attention.js).
  useEffect(() => {
    if (peek) startAttention()
  }, [])

  return (
    <EasyReadContext.Provider value={settings.easyRead}>
      <a className="skip" href="#main">
        {t.skip}
      </a>
      <div className="head">
        <div className="head-inner">
          <a className="head-name" href="#top">
            <Monogram className="head-mark" />
            <span>{profile.name}</span>
          </a>
          <div className="head-tools">
            <Index active={active} />
            <div className="head-actions">
              <a className="lang-switch" href={OTHER.href} lang={OTHER.lang} hrefLang={OTHER.lang} title={OTHER.title}>
                {OTHER.label}
              </a>
              <SectionsMenu active={active} />
              <ReadingOptions settings={settings} update={update} reset={reset} reader={reader} />
            </div>
          </div>
        </div>
      </div>
      {/* On phones the header stays slim and sticky; the section links sit
          in their own row below it and scroll away with the page. */}
      <div className="index-mobile">
        <Index active={active} />
        <a className="lang-switch" href={OTHER.href} lang={OTHER.lang} hrefLang={OTHER.lang} title={OTHER.title}>
          {OTHER.label}
        </a>
      </div>
      <main id="main" className="page" tabIndex={-1}>
        <span id="top" />
        <Hero />
        <Research />
        <News />
        <Publications />
        <Supervision />
        <Background />
      </main>
      <div className="page">
        <Contact />
      </div>
      <ReaderBar reader={reader} />
    </EasyReadContext.Provider>
  )
}
