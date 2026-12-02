// ============================================================================
//  Minimal, dependency-free BibTeX parser + helpers for the publications list.
//  Handles the common cases used in academic .bib files: @article,
//  @inproceedings, @misc, etc., braced/quoted values, nested braces, "and"-
//  separated authors, and the most common LaTeX accents.
// ============================================================================

const MONTHS = {
  jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6,
  jul: 7, aug: 8, sep: 9, oct: 10, nov: 11, dec: 12,
}

// ---- LaTeX cleanup ---------------------------------------------------------
const ACCENT = {
  '"': { a: 'ä', o: 'ö', u: 'ü', A: 'Ä', O: 'Ö', U: 'Ü', e: 'ë', i: 'ï' },
  "'": { a: 'á', e: 'é', i: 'í', o: 'ó', u: 'ú', n: 'ń', c: 'ć', s: 'ś', y: 'ý', A: 'Á', E: 'É', O: 'Ó' },
  '`': { a: 'à', e: 'è', i: 'ì', o: 'ò', u: 'ù' },
  '^': { a: 'â', e: 'ê', i: 'î', o: 'ô', u: 'û' },
  '~': { n: 'ñ', a: 'ã', o: 'õ' },
}
const SPECIAL = [
  [/\\ss\b/g, 'ß'], [/\\o\b/g, 'ø'], [/\\O\b/g, 'Ø'],
  [/\\aa\b/g, 'å'], [/\\AA\b/g, 'Å'], [/\\ae\b/g, 'æ'], [/\\AE\b/g, 'Æ'],
  [/\\l\b/g, 'ł'], [/\\L\b/g, 'Ł'], [/\\i\b/g, 'ı'],
]

function cleanLatex(input) {
  if (!input) return ''
  let s = input
  // \c{c} or \c c  ->  ç
  s = s.replace(/\\c\s*\{?\s*c\s*\}?/g, 'ç').replace(/\\c\s*\{?\s*C\s*\}?/g, 'Ç')
  // accents: \"{o}, \"o, {\"o}  ->  ö
  s = s.replace(/\\(["'`^~])\s*\{?\\?([a-zA-Z])\}?/g, (m, acc, letter) => {
    return (ACCENT[acc] && ACCENT[acc][letter]) || letter
  })
  for (const [re, rep] of SPECIAL) s = s.replace(re, rep)
  // escaped punctuation
  s = s.replace(/\\([&%$_#{}])/g, '$1')
  // strip simple commands like \emph{...}, \textbf{...} -> keep inner text
  s = s.replace(/\\[a-zA-Z]+\s*\{([^{}]*)\}/g, '$1')
  // dashes and ties
  s = s.replace(/---/g, '—').replace(/--/g, '–').replace(/~/g, ' ')
  // remove remaining braces and leftover backslashes
  s = s.replace(/[{}]/g, '').replace(/\\/g, '')
  return s.replace(/\s+/g, ' ').trim()
}

// ---- Core parser -----------------------------------------------------------
function parseFields(s) {
  const fields = {}
  let i = 0
  const n = s.length
  while (i < n) {
    while (i < n && /[\s,]/.test(s[i])) i++
    let name = ''
    while (i < n && /[a-zA-Z0-9_-]/.test(s[i])) name += s[i++]
    name = name.toLowerCase()
    if (!name) break
    while (i < n && s[i] !== '=') i++
    if (i >= n) break
    i++ // skip '='
    while (i < n && /\s/.test(s[i])) i++
    let value = ''
    if (s[i] === '{') {
      let depth = 0
      for (; i < n; i++) {
        const c = s[i]
        if (c === '{') { depth++; if (depth === 1) continue }
        else if (c === '}') { depth--; if (depth === 0) { i++; break } }
        value += c
      }
    } else if (s[i] === '"') {
      i++
      let depth = 0
      for (; i < n; i++) {
        const c = s[i]
        if (c === '{') depth++
        else if (c === '}') depth--
        else if (c === '"' && depth === 0) { i++; break }
        value += c
      }
    } else {
      while (i < n && s[i] !== ',') value += s[i++]
    }
    fields[name] = value.trim()
  }
  return fields
}

export function parseBibtex(rawText) {
  // Strip whole-line comments (lines whose first non-space char is '%') so that
  // '@article' etc. mentioned in documentation comments are not parsed.
  const text = rawText.replace(/^[ \t]*%.*$/gm, '')
  const entries = []
  let i = 0
  const n = text.length
  while (i < n) {
    const at = text.indexOf('@', i)
    if (at === -1) break
    let j = at + 1
    let type = ''
    while (j < n && /[a-zA-Z]/.test(text[j])) type += text[j++]
    type = type.toLowerCase()
    while (j < n && text[j] !== '{' && text[j] !== '(') j++
    if (j >= n) break
    // find matching closing brace for the entry
    let depth = 0
    let k = j
    for (; k < n; k++) {
      if (text[k] === '{') depth++
      else if (text[k] === '}') { depth--; if (depth === 0) { k++; break } }
    }
    const raw = text.slice(at, k)
    if (['comment', 'preamble', 'string'].includes(type)) { i = k; continue }
    const body = text.slice(j + 1, k - 1)
    const firstComma = body.indexOf(',')
    const key = (firstComma === -1 ? body : body.slice(0, firstComma)).trim()
    const fields = firstComma === -1 ? {} : parseFields(body.slice(firstComma + 1))
    entries.push({ type, key, fields, raw })
    i = k
  }
  return entries
}

// ---- Classification & display ---------------------------------------------
function classify(entry) {
  const f = entry.fields
  if (f.pubtype) return f.pubtype // explicit override wins
  const container = (f.booktitle || f.journal || f.series || '').toLowerCase()
  const isArxiv =
    f.archiveprefix?.toLowerCase() === 'arxiv' ||
    /arxiv/i.test(f.journal || '') ||
    /arxiv/i.test(f.eprint || '') ||
    /arxiv/i.test(f.howpublished || '')
  switch (entry.type) {
    case 'article':
      return isArxiv ? 'Preprint' : 'Journal'
    case 'inproceedings':
    case 'conference':
      return container.includes('workshop') ? 'Workshop' : 'Conference'
    case 'phdthesis':
    case 'mastersthesis':
      return 'Thesis'
    case 'techreport':
      return 'Report'
    case 'book':
    case 'inbook':
    case 'incollection':
      return 'Book Chapter'
    case 'misc':
      return isArxiv ? 'Preprint' : 'Misc'
    case 'software':
      return 'Software'
    case 'dataset':
      return 'Dataset'
    default:
      return 'Other'
  }
}

// "Last, First and Other, A." -> [{ text, bold }]
function formatAuthors(raw, highlight) {
  if (!raw) return []
  const needle = (highlight || '').toLowerCase()
  return raw
    .split(/\s+and\s+/i)
    .map((a) => {
      let name
      if (a.includes(',')) {
        const [last, first] = a.split(',')
        name = `${cleanLatex(first)} ${cleanLatex(last)}`.trim()
      } else {
        name = cleanLatex(a)
      }
      const bold = needle && name.toLowerCase().includes(needle)
      return { text: name, bold }
    })
    .filter((a) => a.text)
}

function buildLinks(f) {
  const links = {}
  const isArxiv = f.archiveprefix?.toLowerCase() === 'arxiv' && f.eprint
  if (isArxiv) links.arxiv = `https://arxiv.org/abs/${f.eprint}`
  // An arXiv DOI points at the same page as the arXiv link, so skip it.
  if (f.doi && !(isArxiv && /^10\.48550\//i.test(f.doi))) {
    links.doi = f.doi.startsWith('http') ? f.doi : `https://doi.org/${f.doi}`
  }
  // A plain URL is only worth showing when it adds a page the DOI does not.
  if (f.url && !links.doi && !links.arxiv) links.url = f.url
  if (f.pdf) links.pdf = f.pdf
  if (f.code) links.code = f.code
  return links
}

// Split a "keywords = {a, b; c}" field into clean topic strings.
function parseTopics(raw) {
  if (!raw) return []
  return raw
    .split(/[;,]/)
    .map((t) => cleanLatex(t))
    .filter(Boolean)
}

export function toPublication(entry, { highlight } = {}) {
  const f = entry.fields
  const monthKey = (f.month || '').slice(0, 3).toLowerCase()
  // "equal = {2}": the first two authors contributed equally (shown with *).
  const equal = parseInt(f.equal, 10) || 0
  return {
    key: entry.key,
    title: cleanLatex(f.title),
    authors: formatAuthors(f.author, highlight).map((a, i) => ({ ...a, equal: i < equal })),
    equal: equal > 1,
    venue: cleanLatex(f.journal || f.booktitle || f.school || f.institution || f.publisher || f.howpublished || ''),
    // Short label such as "CHI ’26", from the series field.
    short: cleanLatex(f.series || '').replace(/'/g, '’'),
    award: cleanLatex(f.award || ''),
    // Contribution type within the venue, e.g. "Full paper" or "Demo".
    track: cleanLatex(f.track || ''),
    // Rank in the "Start here" list (1 first); 0 means not selected.
    selected: parseInt(f.selected, 10) || 0,
    // A 3:2 figure from the paper, shown with the selected papers.
    thumb: f.thumb || '',
    note: cleanLatex(f.note || ''),
    year: parseInt(f.year, 10) || 0,
    month: MONTHS[monthKey] || 0,
    category: classify(entry),
    topics: parseTopics(f.keywords),
    links: buildLinks(f),
    // Site-only fields are dropped from the copied citation.
    raw: entry.raw
      .trim()
      .split('\n')
      .filter((line) => !/^\s*(pubtype|award|keywords|code|track|selected|equal|thumb)\s*=/.test(line))
      .join('\n'),
  }
}

// Newest first (year, then month).
export function byDateDesc(a, b) {
  return b.year - a.year || b.month - a.month
}
