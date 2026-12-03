# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Academic peers who look Abdulrahman up after meeting him at a conference, reading one of his papers, or receiving a review: collaborators, programme committee chairs, co-authors, and other researchers in HCI, eye tracking, and human-centred AI. A second audience is students at Saarland University / DFKI looking for a thesis supervisor. They arrive with one question ("who is this, what does he work on, where are the papers?") and usually leave within a minute or two, often after copying a citation or an email address.

## Product Purpose

A personal academic profile for Abdulrahman M. Selim, researcher in the Interactive Machine Learning department (always "department", never "group") at the German Research Center for Artificial Intelligence (DFKI), Saarbrücken, and PhD candidate at the University of Oldenburg. It states his research focus, lists his publications with working links and citations, and shows supervision, service, and background. Success is a visitor who understands his research in one screen, finds a specific paper in seconds, and can reach him without hunting. Goal confirmed by the user: general academic presence, not a job-market page (no "open to positions" signal).

## Positioning

Passive interaction: systems that infer a person's state (attention, interest, doubt, load) from gaze and other sensors and act on it without asking. His own framing organises it by who acts on the inferred state: the computer (relevance, disagreement; completed), another person such as a table tennis coach (EyeCoach; system built, no results yet), or a robot (planned feasibility study), with head-mounted "sensing in the wild" as the enabling work and mixed initiative for AI agents at work as the future focus. His approach across settings: models that work with little data, adapt to each person, and explain themselves in plain language. Collaborative lines (explainable and federated ML for medical imaging, gaze interaction in VR, earlier EEG/BCI work) support but do not define the page. The site should read as that one researcher's page, not as a template any ML researcher could have filled in. The opening states the question in general terms (how a computer can learn from you implicitly), not as an eye-tracking question, at his request. It then frames passive interaction in his own understanding: active interaction is a deliberate command; passive interaction runs on implicit signals given off while you carry on with a task, so the system acts on a guess you never confirmed, which is why it must adapt to each person and show what it inferred.

## Operating Context

- Visitors arrive from Google Scholar, ORCID, DFKI pages, paper PDFs, conference badges and review systems, on desktop and on phones.
- Common actions: scan the research summary, filter publications by topic or type, open a DOI or arXiv link, copy BibTeX, download the CV, copy an email.
- The owner maintains content himself: publications in `src/publications.bib` (BibTeX), everything else in `src/data.js`. He is comfortable with LaTeX and BibTeX, less so with React.

## Capabilities and Constraints

- Stack: React 18 + Vite 5, single page, no backend. Hosted on GitHub Pages via the existing GitHub Actions workflow (`.github/workflows/deploy.yml`). `vite.config.js` uses `base: './'` so the build works at `https://amselim.github.io/` or under a project path; the repository name is undecided.
- Publications are parsed at build time from BibTeX by the dependency-free parser in `src/bibtex.js`; `keywords` become topic filters, `pubtype` overrides the detected type.
- Features the user explicitly wants kept: topic and type filters on publications, copy-BibTeX per paper, light/dark theme toggle (system default), and the reading guide (formerly "easy read", renamed at the user's request).
- Features the user asked for: more accessibility support for visually impaired visitors, including read-aloud (voice) and other aids such as larger text and higher contrast.
- Contact: show only the DFKI address (`abdulrahman.mohamed [at] dfki.de`); the personal Gmail was removed on 2026-12-03 because it drew spam, and must not return to the site or the web CV. Contact opens with two short invitations: joint projects and funding proposals (kept general: human-AI interaction, passive interaction and eye tracking, explainable AI, AI in sports) and theses. Never publish the phone number from the CV, and never publish students' email addresses. Never put a whole address with "@" in the page or repository: the site shows "name [at] domain" and assembles the address only on interaction (user request, to keep bots off).
- Undecided: final GitHub repository name (user/organisation site vs project site).

## Brand Commitments

- Name as displayed: "Abdulrahman M. Selim". Papers list him as "Abdulrahman Mohamed Selim"; both refer to him and author highlighting must match either form.
- Binding from the user: "a nice clean website, simple and elegant, and not looking AI-generated." No generic template look, no decorative gradients, glass, emoji icons, or stock icon tiles.
- British English, plain register (matches his writing style).

## Voice

Taken from his own talk scripts (CHI 2026, dissertation talk, Aspire pitch) and his paper writing style guide. The site should read as if he is walking a visitor through his work in person: friendly and simple, never artificial, and more formal where he has made it so (his background paragraph). He keeps the friendly opening ("Hi, I'm Abdulrahman.", "So, here is the idea.") but rejected jokey lines ("I got here by way of the brain"); when unsure, prefer his own phrasing from his talk notes.

- First person singular ("I"), speaking to the visitor ("you") where it helps; "we" only for team work.
- Walk the reader through it, the way he does in talks, then deliver the point; an occasional "So," is his, but do not open every turn with it. Re-explain a technical idea in plain words ("In other words, ...") instead of adding jargon.
- Honest and modest about results ("it works, but only up to a point"; "the study comes next"); his humour comes from that honesty, not from jokes.
- Concrete examples before general claims (a click, a few typed words, what you read twice).
- Invite rather than sell: tell students what to write to him, point readers to papers and datasets.
- From his style guide: no dashes in prose, colons only before lists, no "not only ... but also", no lists of three as a tic, and none of: suite, recur, recipe, coincide, thereby, additionally, also concern, planted, trust damage, arm, theme counts, flanked, cadence, remit. Also none of the usual generated-text tells (delve, leverage, seamless, cutting-edge, passionate, journey, landscape, harness, empower, innovative, robust).

## Brand Assets

- AMS monogram and logo designed by his sister (originals: black and white WebP, 2000x1356). Traced to vector: `src/components/Monogram.jsx` (inline, currentColor), `public/favicon.svg`, `public/brand/ams-monogram.svg`, `public/brand/ams-logo.svg`. On the site the monogram appears alone (the running head, after the name in the hero, and the Contact sign-off; the owner asked for it to be visible at the top); the wordmark beneath it in the original uses a different face, so the site sets the name in its own type instead. Never recolour it green, distort it, or add effects.

## Evidence on Hand

- CV source (Overleaf export, `Abdulrahman_CV.zip`): experience, education, projects, service, supervision, certifications, memberships, skills.
- Profile photo: `Figures/Profile.JPG` in the CV zip (portrait on a white wall, plaid shirt).
- 26 publications and research outputs (CHI '26 full paper, ICMI, ETRA, IEEE VRW, IUI, EICS, UMAP, AVI, IEEE SMC, INTERACT, SportsHCI, ExpliMed at IJCAI and CEUR workshops, two journal articles, arXiv preprints, and a Zenodo dataset), gathered from OpenAlex, ORCID and Crossref because Google Scholar blocked automated access. Scholar itself was not checked; it may list items these sources miss. The user asked to leave out the `gaze-relevance` Zenodo software release.
- Links: Google Scholar `h03o9OEAAAAJ`, ORCID `0000-0002-4984-6686`, GitHub `AMSelim`, LinkedIn `abdulrahmanselim`, ResearchGate `Abdulrahman-Mohamed-Selim-3`.
- Awards confirmed by the user and the DFKI IML news blog: Best Demo Award for PhotoGraph (GenAIK-NORA workshop, IJCAI-ECAI 2026, Bremen); Best Paper Award for his students' MedHyperGraph (EMERGE workshop, MICCAI 2026, Strasbourg), where he presented LocSAM3. Both MICCAI papers came from his Cairo University student group (Mina Heinein, Mina Youssef, Kirellos Nashed); TRACE came from the second group (Youssef Afify, Hamsa Saber, Alia Omar, Hamza Elghonemy); both groups were co-advised with Tamer Basha. The IUI 2023 XAI interface demo won the Best Demo Award (confirmed by the user). Scholar calls the PhotoGraph award "Best Paper"; the user confirmed it was the Best Demo Award (Scholar's label is wrong).
- Trips documented on the DFKI IML blog: ICMI 2026 Naples (attended), MICCAI 2026 Strasbourg. LinkedIn needs a sign-in and was not read.
- No other news items, talks or press exist beyond these and the CV; do not invent any.

## Arabic version

An Egyptian Arabic (colloquial) version lives at `/ar/`, at his request, for Egyptian students, family and Cairo collaborators. It translates the personal parts (intro, research, news, supervision, background and service, contact, the demo and the interface) and keeps publications, thesis titles and personal names in English. He reviews every Arabic text before it is published; nothing in Arabic goes live unreviewed. Tone: friendly Egyptian, like talking to the reader, never jokey.

## Passive-interaction demo

At his request the page ends with "What this page learned about you": it notes where the visitor pauses (mouse or screen centre), which sections and papers hold them, and on request shows a summary, a guess at why they came and their path drawn as a scanpath. Rules: everything stays in the browser (no storage, no network, no analytics); the guess is always labelled "just for fun" with a disclaimer that it is a rule of thumb and not one of his research models (his request, so a wrong guess never reflects on his work); it states how sure it is and stays quiet when unsure.

## Privacy notice

Both pages end with a short privacy notice (folded under "Privacy" / "الخصوصية"): hosting by GitHub Pages and its server logs, no cookies, analytics, trackers or third-party content, reading options stored in the visitor's browser only on request, the demo running only in the browser and sending nothing, email used only to reply, GDPR access rights. Keep it true whenever the site changes; adding analytics or embeds would require updating it (and possibly consent). No Impressum yet (his decision; a purely personal academic page is usually exempt).

## Product Principles

1. Findability first: a visitor reaches any paper, link, or address in one or two actions.
2. Facts over adjectives: describe the research through what the papers actually do, never through hype.
3. One-person maintainable: every content change is an edit to `data.js` or the `.bib`, never to components.
4. Accessible by default, adjustable on request: the base page meets WCAG 2.1 AA; reading aids are opt-in and persist.

## Accessibility & Inclusion

WCAG 2.1 AA as the floor. The user explicitly wants support for visually impaired visitors: adjustable text size, a higher-contrast option, the reading guide, and read-aloud via the browser's speech synthesis. Respect `prefers-reduced-motion`, `prefers-color-scheme`, and `prefers-contrast`; keep full keyboard access with a visible focus ring and a skip link.
