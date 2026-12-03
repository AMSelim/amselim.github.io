---
name: Abdulrahman M. Selim
description: A researcher's page set as an institute report, in a typeface built for low-vision readers.
colors:
  bottle-green: "#0f5d4a"
  green-tint: "#e2efe9"
  paper: "#ffffff"
  ink: "#15181b"
  graphite: "#5a6068"
  hairline: "#d9dcdf"
  night-green: "#7fd1b2"
  night-green-tint: "#18332a"
  night-paper: "#0f1113"
  night-ink: "#e8ebed"
  night-graphite: "#9ba3aa"
  night-hairline: "#2b3035"
  hc-green: "#00513c"
  hc-green-tint: "#cdeadd"
  hc-ink: "#000000"
  hc-graphite: "#000000"
  hc-hairline: "#3d3d3d"
  hc-night-green: "#a3f5d5"
  hc-night-green-tint: "#0b3b2b"
  hc-night-paper: "#000000"
  hc-night-ink: "#ffffff"
  hc-night-graphite: "#ffffff"
  hc-night-hairline: "#c2c2c2"
typography:
  display:
    fontFamily: "'Atkinson Hyperlegible Next Variable', 'Atkinson Hyperlegible Next', system-ui, sans-serif"
    fontSize: "min(clamp(3rem, 1.2rem + 5.8vw, 6.5rem), 14.5vw)"
    fontWeight: 800
    lineHeight: 0.94
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "'Atkinson Hyperlegible Next Variable', 'Atkinson Hyperlegible Next', system-ui, sans-serif"
    fontSize: "2rem"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.02em"
  section-label:
    fontFamily: "'Atkinson Hyperlegible Next Variable', 'Atkinson Hyperlegible Next', system-ui, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 800
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  lead:
    fontFamily: "'Atkinson Hyperlegible Next Variable', 'Atkinson Hyperlegible Next', system-ui, sans-serif"
    fontSize: "clamp(1.25rem, 1rem + 0.75vw, 1.5625rem)"
    fontWeight: 400
    lineHeight: 1.42
    letterSpacing: "-0.005em"
  title:
    fontFamily: "'Atkinson Hyperlegible Next Variable', 'Atkinson Hyperlegible Next', system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.25
  title-small:
    fontFamily: "'Atkinson Hyperlegible Next Variable', 'Atkinson Hyperlegible Next', system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 700
    lineHeight: 1.35
  body-long:
    fontFamily: "'Atkinson Hyperlegible Next Variable', 'Atkinson Hyperlegible Next', system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: "'Atkinson Hyperlegible Next Variable', 'Atkinson Hyperlegible Next', system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.55
  sub-label:
    fontFamily: "'Atkinson Hyperlegible Next Variable', 'Atkinson Hyperlegible Next', system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 800
    lineHeight: 1.3
  label:
    fontFamily: "'Atkinson Hyperlegible Next Variable', 'Atkinson Hyperlegible Next', system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.5
  meta:
    fontFamily: "'Atkinson Hyperlegible Next Variable', 'Atkinson Hyperlegible Next', system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.5
  caption:
    fontFamily: "'Atkinson Hyperlegible Next Variable', 'Atkinson Hyperlegible Next', system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.45
rounded:
  none: "0px"
spacing:
  page-margin: "clamp(20px, 4.5vw, 64px)"
  gutter: "clamp(16px, 1.9vw, 28px)"
  page-max: "1440px"
  head-height: "4rem"
  section-gap: "clamp(4.5rem, 9vw, 8rem)"
  section-rule-pad: "1.1rem"
  row-pad: "1rem"
  mark: "0.5rem"
components:
  text-button:
    backgroundColor: "transparent"
    textColor: "{colors.bottle-green}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: "0"
  action-button:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0.4rem 0.8rem"
  action-button-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  reading-toggle:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0.45rem 0.8rem"
  reading-toggle-open:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  reading-panel:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "1.1rem 1.2rem 1rem"
    width: "min(23rem, calc(100vw - 2 * var(--pad)))"
  running-head:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    height: "{spacing.head-height}"
  filter-option:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    padding: "0.26rem 0"
  square-mark:
    backgroundColor: "{colors.bottle-green}"
    rounded: "{rounded.none}"
    size: "{spacing.mark}"
---

# Design System: Abdulrahman M. Selim

## Overview

**Creative North Star: "The Institute Grid"**

One researcher's page set the way a German research institute prints its annual report: an asymmetric 12-column grid, a left margin that labels every section with its name and count, a heavy ink rule opening each section and hairlines between rows. The page reads like a document, not an app. Nothing floats, nothing is rounded, nothing glows; hierarchy comes from weight, size, and position in the grid.

A single family, Atkinson Hyperlegible Next, carries every role from the 800-weight name down to 13px captions. It was designed for low-vision readers, and the system follows that through: reading settings (theme, text size, contrast, easy read, read aloud) are first-class, set on the root element, and every layout decision has to survive the largest text size. Colour is rationed. One bottle green marks links, the owner's name in author lists, and current or active state; everything else is ink, graphite, and paper.

State is drawn, not coloured. A small square is the page's one symbol: filled, half-filled, or outlined for research status, filled for a selected filter or reading choice, and a single square that travels along the section index to the current section.

**Key Characteristics:**
- 12-column grid; margin index in columns 1-3, body in columns 5-12, 8-column sub-grids inside the body.
- One typeface at every size, weight doing the work of hierarchy.
- One accent, used only by role (link, owner's name, current/active state).
- 2px ink rule opens a section; 1px hairlines separate rows.
- The square mark is the only state symbol.
- Flat, square, borderless-by-default; no shadows, no radius, no pills.
- Reading settings live on `<html>` and re-tune the whole page from tokens.

## Colors

Cool near-black ink on white paper with one bottle green, mirrored on near-black at night with a lighter mint green, and a high-contrast variant of each.

### Primary
- **Bottle Green** (`--accent`): links and text buttons, the owner's name in author lists, the current index section, selected filters and reading choices, status marks, focus rings, text selection. Night: **Night Green**; high contrast: **HC Green** / **HC Night Green**.
- **Green Tint** (`--accent-tint`): the field behind the block being read aloud and behind a paper that was just jumped to. Never a card background.

### Neutral
- **Paper** (`--bg`): the page ground, the sticky running head, the reading panel, the reader bar, and the resting fill of square buttons.
- **Ink** (`--ink`): text, the 2px section rules, the 1.5-2px borders of buttons and the panel, and the inverted fill of hovered or open buttons.
- **Graphite** (`--muted`): counts, dates, author lists, venues, roles, hints, legends, unselected choice-mark outlines.
- **Hairline** (`--rule`): 1px row dividers, the running head's bottom edge.

The theme is chosen by `data-theme="light|dark"` on `<html>` (absent: follow `prefers-color-scheme`). `data-contrast="high"` darkens graphite and hairlines, deepens the green, and raises `--line` from 1px to 2px, which thickens every link underline.

### Named Rules
**The Rationed Green Rule.** Green means "link", "this is him", or "this is the current/active state". It is never decoration, never a heading colour, never a background block.

**The Token-Only Colour Rule.** Every colour comes from the six custom properties (`--bg`, `--ink`, `--muted`, `--rule`, `--accent`, `--accent-tint`) so the dark and high-contrast variants apply everywhere without per-component overrides.

## Typography

**Display Font:** Atkinson Hyperlegible Next Variable (self-hosted via `@fontsource-variable/atkinson-hyperlegible-next`, falling back to system-ui, sans-serif)
**Body Font:** the same family
**Label/Mono Font:** the same family; numbers use tabular figures (`.num`)
**Arabic Font (the /ar/ page):** IBM Plex Sans Arabic 400/600/700 (self-hosted via `@fontsource/ibm-plex-sans-arabic`) for both scripts on that page, so English words inside Arabic sentences match the Arabic in size and weight. Every English phrase inside Arabic text is wrapped in its own `<bdi dir="ltr">` (the `Mixed` helper in `src/lib/settings.jsx`: Latin words with accents, numbers, inner dots, commas and Latin-only parentheses; percentages too), and "الـ " prefixes are glued to the next word with a no-break space, so mixed lines never reorder or split.

**Arabic page rules:** `dir="rtl"`; layout mirrors through logical properties (`margin-inline-*`, `inset-inline-*`, `text-align: start/end`), except the index marker and the scanpath overlay, which use measured page coordinates. Arabic is never letter-spaced (it breaks the joins), the display name drops to 700, body text is 1.125rem with line height 1.8 to 1.95. Paper entries and selected papers stay English and read left to right (`lang="en" dir="ltr"`) inside the right-to-left page. The reading guide is not offered in Arabic. On phones the language switch moves from the head to the end of the section links.

**Character:** A legibility face pushed to editorial extremes: 800 weight with tight tracking for the name and section labels, plain 400 for reading. One voice from top to bottom.

### Hierarchy
- **Display** (800, fluid up to 6.5rem and capped at 14.5vw, 0.94, -0.035em): the owner's name only, two lines, in the body columns.
- **Headline** (800, 2rem, 1, -0.02em): publication year groups, with a graphite count beside them.
- **Section Label** (800, 1.375rem, 1.2, -0.01em): the margin-index label of each section, preceded by a graphite number.
- **Lead** (400, fluid 1.25-1.5625rem, 1.42): the single opening paragraph, 32em measure.
- **Title** (700, 1.25rem, 1.25): research-setting headings. **Title Small** (700, 1.125rem, 1.35): paper titles, 40em measure.
- **Body Long** (400, 1.125rem, 1.6): intro and section-intro paragraphs, 38em measure.
- **Body** (400, 1.0625rem, 1.55): base text.
- **Label** (400 or 700, 0.9375rem): index links, metadata, buttons, filters, choices. Sub-labels inside a section are 1rem at 800.
- **Caption** (400, 0.8125rem): counts in the index, roles, hints.

All sizes are rem, so `data-text="large"` (118.75%) and `data-text="larger"` (137.5%) on the root scale the whole page. Easy read (`html.easy-read`) adds 0.035em letter-spacing, 0.14em word-spacing, and 1.85 line-height on paragraphs, list items, and definitions, and bolds marked key phrases at 800.

### Named Rules
**The One Family Rule.** Every role, from the display name to the smallest caption, is set in Atkinson Hyperlegible Next. Hierarchy comes from weight (400 / 700 / 800) and size, never from a second face.

**The Literal Label Rule.** Section and filter labels are plain nouns with their counts in graphite tabular figures. No uppercase tracked kickers above headings.

## Layout

A centred page up to 1440px with fluid side margins (`--pad`) and a fluid gutter (`--gap`). The hero and every section are 12-column grids: the margin index (section label, or the publication filters) sits in columns 1-3, column 4 stays empty, and the body runs in columns 5-12. Inside the body, research settings, rows (news, supervision, background), and contact emails use 8-column sub-grids: date or head in the first 2-3 columns, content in the rest. "Other" research and service fall into 3- and 2-column lists.

Sections are separated by large fluid space (4.5-8rem) and opened by a 2px ink rule. From 900px wide and 640px tall the margin index is sticky below the running head; the publications filter column scrolls on its own when it outgrows a short window.

The running head is sticky, 4rem tall, with the name in columns 1-4 and the index plus "Reading options" in 5-12.

Breakpoints, as built:
- **1359px and below:** the "(PDF)" note after the CV link in the index is hidden.
- **1199px and below, or any width at large/larger text:** two-row running head: name and Reading options on row one, index wrapping on row two.
- **899px and below:** single column. The hero reads name, then the photo beside the role, then the research interests and the lead and intro, and only then addresses and links (the colophon's two parts join the hero grid with `display: contents`); sub-grids collapse, filters wrap inline.
- **759px and below:** the running head stops being sticky; the reader bar spans the width.
- **599px and below at large/larger text:** the colophon photo stacks above its text, max 11rem wide.

### Named Rules
**The Margin Index Rule.** Every section names itself in the left margin (columns 1-3); content never starts in the margin and labels never sit above content in the body.

**The Largest-Text Rule.** A layout is only done when it holds at `data-text="larger"`; the head reflows to two rows rather than overflowing.

## Elevation & Depth

The system is flat. There are no shadows anywhere. Layering is expressed by borders and ground: the sticky head is paper with a hairline under it; the reading panel and reader bar are paper inside a 2px ink border. The read-aloud and jump-to-paper highlights are a green-tint background extended by a same-colour outline, so the field grows without a shadow.

### Named Rules
**The Printed Page Rule.** Nothing casts a shadow. When something must sit above the page, it gets paper ground and a 2px ink border.

## Shapes

Every corner is square (0px). Rules are the main form: 2px ink above a section, 1px hairlines between rows, 1.5px ink around square buttons, 2px ink around floating panels. The square mark (0.5rem; 0.6-0.75rem in status and choices) is the one recurring silhouette.

## Components

### Buttons
- **Text button** (the default action): looks like a link: green text, underline at `--line` thickness with 0.22em offset, thickening by 1px on hover. Used for Copy BibTeX, copy email, and similar actions.
- **Square button** (`.action`, `.reading-toggle`): paper ground, ink text at 700, 1.5px ink border, square. Hover (and `aria-expanded="true"` on the toggle) inverts to ink ground and paper text. Used only for "Reading options" and read-aloud controls.
- **Focus:** a 2px green outline with 3px offset on everything.

### Navigation (running head and index)
Sticky paper bar, hairline bottom edge. The index lists every section (Research, News, Publications, Supervision, Background, Contact) plus the CV. Index links are ink, 0.9375rem, no underline at rest, underline on hover; the current section is 700 weight with its count in graphite. A single green square travels beneath the labels to the current section (transform over 0.55s on the exponential ease-out); the transition is off under reduced motion. The index box carries 6px of padding (cancelled by a negative margin) so its focus rings are not clipped.

Head layouts by width: one row at 1320px and above ("(PDF)" note shown from 1440px); two rows (name and Reading options, then the index) up to 1319px and at any width with Large or Larger text; on phones (759px and below) a slim sticky bar with the monogram (the name stays in its link for screen readers; the large name sits right below), a "Sections" square button and Reading options, and the index in its own wrapping row below that scrolls away. "Sections" drops a panel across the page width under the head (paper, 2px ink border): one section per row on hairlines with its graphite count, the current one at 700 with the green square, then the CV and the language switch; Escape or a tap outside closes it. Below 360px, or at Large or Larger text on 599px and below, the head keeps just the two buttons, which wrap rather than overflow.

### Choices and filters
- **Filter option:** full-width row in the margin; name, then graphite count pushed right. Selected: 700 weight plus a visible green square; unselected keeps the square's space but hides it. Counts follow the other filter (faceted); an option that would show nothing is disabled at 55% opacity. On one column the two filter groups fold into a "Filter by topic or type" disclosure.
- **Reading choice:** radio-backed option with a 0.75rem square outlined in graphite; selected fills it green and sets the label to 700. Focus ring sits on the whole option.
- **Reading guide** (formerly "easy read"): bolds the first part of each word and widens letter, word and line spacing. Named "Reading guide" because "Easy Read" means simplified language with pictures in UK usage.

### Publications
- **Entry:** title is an `h4` (year groups are `h3`), so screen-reader heading navigation reaches every paper. The venue line reads short venue (ink, 700) · track (ink) · full venue (graphite), capped at 46em with the author line.
- **Track:** the `track` field in the .bib (Full paper, Demo, Late-breaking work, Workshop paper); entries without one fall back to their type. Never guess a track.
- **Equal contribution:** `equal = {2}` puts an asterisk after the first two authors and ends the author line with "(*equal contribution)" in 0.875rem graphite. Used only where the owner shares first authorship as second author; on his own first-author papers it is left out (owner's choice). Screen readers and read-aloud get a sentence naming the authors instead of the asterisks.
- **Entry:** three lines at most: title, authors, then one line with the short venue, track and award followed by the links. Topics appear only in the filters, never per entry.
- **Selected papers:** up to four papers ranked by the `selected` field, shown above the year groups as a row of 3:2 figures from the papers (`thumb` field, hairline frame, white plate), each over its green title link and a graphite meta line; 4 columns, 2 below 1100px, 1 on phones (below 600px) at the largest text size so long English words fit; hidden while a filter is active. Every thumbnail is a light-ground figure (diagram or line art on white), so the four read as one set; a dark or full-bleed image is cropped from a lighter figure of the same paper instead.
- **Order:** newest year first; within a year by track (full paper, journal article, short paper, late-breaking work, workshop paper, demo, preprint, then the rest), newest first within a track. The status line says so ("All 28 publications, by year, full papers first").
- **Filters keep the place:** the section opts out of scroll anchoring; after a filter change the filters stay put, and if the start of the results has left the view it is brought back just below the running head.
- **Copy BibTeX fallback:** if the clipboard is blocked, the BibTeX appears in a read-only text area below the links, selected on focus.

### Figure
One figure from the owner's own work (the ICMI 2024 scanpath, Figure 1) sits after the first intro paragraph, which describes what it shows. It is set on the page ground at most 38em wide with a 0.875rem graphite caption linking to the paper; in dark mode the line art is inverted. Each research setting with results carries one figure from its paper (CHI '26 diagram, OpenGazeLab view, EyeCoach sketch), at most 16rem tall at the start of the setting row, linked to the image at full size (zoom-in cursor; on phones the image opens for pinch zoom), with a caption capped at 35em like the hero caption; in dark mode these are dimmed, not inverted. Figures come only from his papers, never stock imagery and never imagery generated for the site. The EyeCoach sketch is the paper's own illustration, relabelled at his request to match the current system (cognitive load and exertion); its sidecar JSON records this. Captions say where a figure comes from and credit any third-party data (OpenGazeLab uses the Drews and Dierkes dataset). Research interests sit directly under the name as a keyword line, like the keywords of a paper: a 700 "Research interests" label, the terms in ink separated by graphite dots (each dot kept with the term before it, so no line starts with one), between two hairlines, never as tags or pills.

The portrait is a 4:5 rectangle on clean white: the wall and its corner shadow were whitened with a feathered mask (recorded in its sidecar JSON), so on the white page it reads as standing on the paper, with a 1px ink hairline under it as a floor. It is never cut out to transparency (a cut-out let the page colour show through gaps such as the glasses arm) and never cropped to a circle; in dark mode it is dimmed to brightness 0.9.

### Accessibility details
- Counts carry a visually hidden separator, so names read "Publications, 28" and "2026, 15 papers".
- Focus never falls back to the page: Start reading moves it to the reader bar's Pause, Pause and Resume are one button, Stop returns it to Reading options, Clear filters moves it to the selected "All topics".
- Read-aloud starts at the first block below the head's bottom edge and never on a sticky margin label.
- Reading settings are saved only after the visitor changes one; Reset removes them, so system light/dark and contrast preferences apply again.
- Tap targets in publication entries are at least 24px tall.
- High contrast turns every grey into ink (pure black, or white on black), sets body text at weight 500, doubles hairlines and underlines to 2px, thickens section rules to 4px and focus rings to 3px, and raises the figure's contrast. Hierarchy then rests on size and weight alone. The change must be obvious at a glance; a setting that only nudges greys reads as broken.

### Status mark (signature)
A 0.7rem square with a 2px green border: filled for done, left half filled for in progress, outline for planned, always beside its word ("Completed", "System built", "Follow-up underway", "Ongoing", "Planned"). Status is never colour alone.

### Rows and lists
Rows sit on a hairline (`--line`, 1px, 2px in high contrast) (none above the first), date or name in graphite or 700 on the left, content on the right. Publications: 700 title, graphite authors with the owner in green 700, short venue in ink with the track, then text-button links on the same line.

Research opens with one plain line naming how the settings are grouped (who acts on the guess: the computer, another person, a robot). Supervision ends with one line for students ("Looking for a Bachelor's or Master's thesis? Write to me", linking to Contact).

Shortened lists: News shows the latest three items and Supervision keeps completed theses closed; a text button under the list ("Show 3 earlier items", "Show the 5 completed theses") opens the rest in place. Supervision is grouped under status headings (Ongoing, Starting, Completed) using the square status marks; theses without a title yet are one compact line each. Service sits at the end of "Background and service" as one line per venue, with the review recognition marked by the award square.

### Reading panel and reader bar
The panel drops from the toggle: paper, 2px ink border, square, 23rem max, grouped fieldsets with 700 legends and graphite hints, a hairline above its footer. The reader bar is fixed bottom-centre, paper with a 2px ink border, showing a green square with the reading state and square buttons.

### Brand mark (AMS monogram)
The owner's monogram, designed by his sister: the letters A, M and S built from Arabic calligraphic strokes. It is traced to one vector path (`src/components/Monogram.jsx`, `fill="currentColor"`) so it takes the ink colour of every theme and contrast setting. It appears in exactly three places: 1.75rem tall before the name in the running head (decorative there, since the name follows), 0.6em tall after "M. Selim" in the hero name, standing on its baseline like a signature (decorative), and up to 12rem wide under the Contact label as the page's sign-off (labelled for assistive technology). The favicon is the same mark centred on a square, ink on light tab bars and light ink on dark ones. The original artwork's letter-spaced wordmark uses another face, so the site sets the name in Atkinson Hyperlegible instead; the full logo lives in `public/brand/` for use elsewhere.

### What this page learned (passive-interaction demo)
At the end of Contact, in the page's one framed panel (2px ink frame on the pale green tint, a small drawn scanpath mark beside the title "A small experiment" / "تجربة صغيرة", and a real `.action` button), one line invites the visitor to see what the page noticed while they read, with a text button and a graphite privacy note. While they read, `src/lib/attention.js` samples a stand-in for the eyes about 30 times a second (the mouse while it is used; the middle of the screen when the mouse is parked during scrolling or on touch screens), finds pauses with the I-DT dispersion rule (at least 200 ms within 48 px), stores each pause relative to the element under it so the path survives resizes and reflows, and adds up time per section, per research setting and per paper; it pauses when the tab is hidden, the visitor is idle for 30 s, or the window has lost focus and the mouse is not moving over the page. Up to the last 200 pauses are drawn. Nothing is stored or sent. On request it shows, in this order:
- a graphite "Just for fun" disclaimer saying it is a rule of thumb, not one of his research models;
- reading time and number of pauses;
- the sections that held the visitor, with hairline-track bars in green and tabular times;
- the research setting, paper topics and single paper they lingered on;
- a guess at why they came, labelled "just for fun", stating its confidence from the top section's share. Below 28% it declines to guess, and before 15 s of reading it asks the visitor to look around first.

Their path is drawn over the page as numbered circles sized by pause length, joined in order in green (the scanpath figure's language). The line draws once over 2.4 s and the circles fade in, only without `prefers-reduced-motion`; this is the page's one authored moment of motion besides the index marker and the jump highlight. The overlay never takes pointer events and is hidden in print.

### Email addresses
No complete address appears in the page or the repository. Addresses read "name [at] domain"; the `mailto:` link is assembled only on pointer, focus, touch or click, and Copy assembles it at the moment of copying.

## Do's and Don'ts

### Do:
- **Do** put every new section on the 12-column grid with its label in columns 1-3 and content in 5-12, opened by a 2px ink rule.
- **Do** separate rows with 1px `--rule` hairlines and nothing else.
- **Do** express state with the square mark (filled, half, outline) plus a word or weight change.
- **Do** make actions text buttons by default; reserve the square ink-bordered button for tool controls.
- **Do** take every colour from the six custom properties and size type in rem, so theme, contrast, and text size settings apply.
- **Do** check new layouts at `data-text="larger"` and in high contrast.

### Don't:
- **Don't** use a second typeface, including for numbers or labels.
- **Don't** use green for headings, backgrounds, or decoration.
- **Don't** round corners, use pill shapes, or add shadows.
- **Don't** add emoji, coloured venue badges, or cards; the square mark is the status symbol and the AMS monogram the only brand mark. Icons only where they add meaning and only drawn for the site (1.5 stroke line art in the text colour, sized to the text, no third-party sets): today just the map pin beside the work place in the colophon, which sits with DFKI, not with the PhD (Oldenburg is not in Saarbrücken).
- **Don't** recolour the monogram green, stretch it, crop it, or set it beside the original wordmark.
- **Don't** add uppercase tracked kickers or eyebrows above headings.
- **Don't** add motion beyond the travelling index marker, the brief jump highlight and the opt-in scanpath drawing.
- **Don't** add imagery that is not from the owner's own work; no stock pictures and nothing generated for the site.
