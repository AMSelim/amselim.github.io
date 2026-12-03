// ============================================================================
//  SITE CONTENT
//  Edit the text below to update the website. Publications live in
//  src/publications.bib; everything else is here.
//
//  Papers are referred to by their BibTeX key (e.g. 'selim2026disagree'), so a
//  research setting or a student can point at the papers that came out of it.
// ============================================================================

export const profile = {
  name: 'Abdulrahman M. Selim',
  role: 'Researcher and PhD candidate',
  unit: 'Interactive Machine Learning department',
  institution: 'German Research Center for Artificial Intelligence (DFKI)',
  // Where the PhD is registered (shown under "PhD candidate"); `city` is where he works.
  doctorate: 'University of Oldenburg',
  city: 'Saarbrücken, Germany',

  // Any author whose name contains this string is highlighted in author lists.
  highlightAuthor: 'Selim',

  // Addresses are stored in two parts and joined in the browser, so the page
  // source never holds a plain address for spam harvesters.
  // One address only (the personal one drew spam).
  emails: [{ label: 'Email', user: 'abdulrahman.mohamed', domain: 'dfki.de' }],

  // On a clean white background (the wall and its corner shadow whitened).
  photo: {
    src: './portrait-480.jpg',
    srcSet: './portrait-480.webp 480w, ./portrait-960.webp 960w',
    alt: 'Portrait of Abdulrahman M. Selim',
  },

  cv: './cv.pdf',

  // Research interests: one line under the name, set like a paper's keyword
  // line (plain text, no tags). Broad first, then methods, then applications.
  interests: [
    'Human-centred AI',
    'Human-AI interaction',
    'Passive interaction',
    'Eye tracking',
    'Interactive machine learning',
    'Explainable AI',
    'Multimodal machine learning',
    'AI in sports and healthcare',
  ],

  links: [
    { label: 'Google Scholar', href: 'https://scholar.google.com/citations?user=h03o9OEAAAAJ&hl=en' },
    { label: 'ORCID', href: 'https://orcid.org/0000-0002-4984-6686' },
    { label: 'GitHub', href: 'https://github.com/AMSelim' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/abdulrahmanselim/' },
    { label: 'ResearchGate', href: 'https://www.researchgate.net/profile/Abdulrahman-Mohamed-Selim-3' },
  ],

  // The opening: what the research is, in plain words, in his own voice
  // (see the Voice section of PRODUCT.md before rewriting).
  lead:
    'Hi, I’m Abdulrahman. I work on human-centred AI, and most of my research comes back to one question. How can a computer learn from you implicitly, from what you do rather than what you tell it?',

  // One figure from the work itself, shown after the intro paragraph with the
  // index given in `afterIntro` (0 = first). Remove this block to hide it.
  figure: {
    src: './figures/scanpath-icmi2024.png',
    width: 943,
    height: 397,
    alt: 'A reader’s scanpath drawn over two paragraphs of text: twenty numbered circles mark where the eyes stopped, joined by lines in reading order, including jumps back to earlier lines.',
    caption: 'Here is what one of these signals looks like, a reader’s scanpath. Each circle is a stop of the eyes, numbered in order. From my',
    linkText: 'ICMI ’24 paper',
    captionEnd: ' on estimating how relevant a text is to its reader.',
    paper: 'selim2024relevance',
    afterIntro: 0,
  },

  intro: [
    'So, here is the idea. When you use a computer, you tell it very little, maybe a click or a few typed words, but you show it much more, for example where you look, where you hesitate and what you read twice. Passive interaction runs on these implicit signals. Instead of clicking, typing or even looking at a button on purpose, you simply carry on with your task, and the system infers how you are doing, such as whether you are interested, unsure or overloaded. I mostly use eye tracking for this.',
    'However, people are complex, so these guesses are modest and differ from one person to the next. This is why the systems I build adapt to each person and explain what they inferred in plain language, so that you can correct them. And when they are not sure enough, they simply stay out of your way.',
    'I started my research with EEG signals, first in my Bachelor’s thesis in biomedical engineering at Cairo University and later in my Master’s thesis in computer science at Saarland University. At DFKI, my focus then moved to eye tracking and passive interaction. Outside research, you will usually find me watching a movie, reading a novel, travelling or out on a long walk.',
  ],

  // Shown at the top of Contact, before the addresses.
  collaborate: [
    {
      label: 'Joint projects',
      text: 'I am involved in writing proposals for research funding, and I am always happy to hear from research groups and companies who would like to work together. Topics close to my work include human-AI interaction, passive interaction and eye tracking, explainable AI and AI in sports.',
    },
    {
      label: 'Theses',
      text: 'Looking for a Bachelor’s or Master’s thesis in one of these areas? Write to my DFKI address and tell me what you would like to work on.',
    },
  ],
}

// ----------------------------------------------------------------------------
//  RESEARCH: the settings of passive interaction, with the papers behind each.
//  "status" is shown as a small label, so readers can tell finished work from
//  plans. An optional "figure" (from the paper itself) is shown under the text.
// ----------------------------------------------------------------------------
export const research = {
  // One line before the settings, naming how they are grouped.
  intro: 'I group my work by who acts on the guess: the computer itself, another person such as a coach, or a robot.',
  settings: [
    {
      title: 'Human-computer interaction',
      actor: 'The computer acts',
      status: 'Completed',
      text: 'Can your gaze tell a system that a paragraph is relevant to you, or that you disagree with what an AI just generated? It can, up to a point, and much better once the model is adapted to you.',
      papers: ['selim2026disagree', 'selim2024relevance', 'bhatti2024captions', 'selim2024review'],
      figure: {
        src: './figures/disagreement-chi2026.webp',
        width: 1400,
        height: 539,
        alt: 'Diagram of the setup and two scenarios. When an AI captions a banana as ORANGE, the detector reads the user’s face and gaze and predicts DISAGREE; when it captions an orange as ORANGE, it predicts AGREE. Three possible responses are listed beside it, an alternative output, a feedback request and retraining.',
        caption: 'The system watches your face and gaze while you look at an AI’s answer and predicts whether you agree with it. From my',
        linkText: 'CHI ’26 paper',
        captionEnd: '.',
        paper: 'selim2026disagree',
      },
    },
    {
      title: 'Sensing in the wild',
      actor: 'Head-mounted eye tracking',
      status: 'Follow-up underway',
      text: 'Away from the desk, the head and the scene keep moving, so it is hard to tell what the eyes actually did. We built a method that sorts this out in real time, and OpenGazeLab, a browser tool for checking the results without writing any code. A follow-up to OpenGazeLab is in the works.',
      papers: ['selim2026opticalflow', 'pham2026opengazelab'],
      figure: {
        src: './figures/opengazelab-etra2026.webp',
        width: 1400,
        height: 526,
        alt: 'A head-mounted camera view of a hand on a guitar neck, with numbered fixation circles, a gaze trail and a legend for fixations, saccades and optic flow.',
        caption: 'OpenGazeLab marking where the eyes rested in a head-mounted recording. From my',
        linkText: 'ETRA ’26 paper',
        captionEnd: '; the video is from the dataset of Drews and Dierkes (2024).',
        paper: 'pham2026opengazelab',
      },
    },
    {
      title: 'Human-human interaction',
      actor: 'A coach acts',
      status: 'System built',
      text: 'Here, the system informs another person, in this case a table tennis coach, who then decides what to do. EyeCoach estimates a player’s cognitive load and exertion from gaze and heart rate, and both the coach and the player can correct it. The system is built; the study comes next.',
      papers: ['selim2026tabletennis'],
      figure: {
        src: './figures/eyecoach-sketch.webp',
        width: 1400,
        height: 788,
        alt: 'Sketch of the EyeCoach interface, with a video of a table tennis player overlaid with gaze and pose, a first-person view of the table, insight cards on high cognitive load and rising exertion with their evidence, and timelines of cognitive load and exertion.',
        caption: 'A sketch of the EyeCoach interface for the coach, adapted from my',
        linkText: 'SportsHCI ’26 paper',
        captionEnd: '.',
        paper: 'selim2026tabletennis',
      },
    },
    {
      title: 'Human-robot interaction',
      actor: 'A robot acts',
      status: 'Planned study',
      text: 'The plan is a robot that notices from your gaze when you are stuck or unsure in a shared task, and then pauses, points or explains.',
      papers: [],
    },
    {
      title: 'Mixed initiative',
      actor: 'Next',
      status: 'Future focus',
      text: 'In all of these, the system has to decide when to step in. Should it act, ask, wait or show its evidence? That is where my research is heading, with a focus on AI agents at work.',
      papers: [],
    },
  ],

  // Collaborations and earlier lines of work, shown more compactly.
  other: [
    {
      title: 'Explainable and federated machine learning',
      text: 'Interfaces that let you question a model’s explanations and steer how it is trained, mostly for medical images.',
      papers: ['alam2026asyncfl', 'maurer2025influx', 'alam2025cbmrag', 'alam2026conceptlens', 'tarek2026trace'],
    },
    {
      title: 'Gaze interaction in virtual reality',
      text: 'Toolkits, menus, games and even a login method that you operate with your eyes.',
      papers: ['kopacsi2026gtk', 'kopacsi2025gazemenu', 'kopacsi2026gazedrift', 'bhatti2026eyegesturelogin'],
    },
    {
      title: 'Brain-computer interfaces',
      text: 'Where it all started. During my master’s, I tried to decode imagined speech from EEG, and built games to make the long training sessions less tedious.',
      papers: ['rekrut2022silentspeech', 'selim2024speechimagery', 'rekrut2025eegdataset'],
    },
  ],
}

// ----------------------------------------------------------------------------
//  NEWS: short dated items, newest first. Delete the list to hide it. The
//  first three are shown; the rest sit behind a "Show" button.
//  "papers" links to entries in the publication list; "href" to a page.
// ----------------------------------------------------------------------------
// An item with `upcoming: true` is marked with an outline square, like
// planned work.
export const news = [
  {
    date: 'Nov 2026',
    text: 'Paper on EyeCoach, a gaze-based interface for table tennis coaching, at SportsHCI 2026.',
    papers: ['selim2026tabletennis'],
  },
  {
    date: 'Oct 2026',
    text: 'Presented our full paper on eye-movement event detection with local optical flow at ICMI 2026 in Naples, together with the ConceptLens demo.',
    papers: ['selim2026opticalflow', 'alam2026conceptlens'],
    href: 'https://iml.dfki.de/news/two-iml-papers-at-icmi-2026/',
  },
  {
    date: 'Sep 2026',
    text: 'MedHyperGraph, from the graduation project of students I co-advised at Cairo University, received the Best Paper Award at the MICCAI 2026 EMERGE workshop in Strasbourg, where I presented our second paper, LocSAM3.',
    papers: ['heinein2026medhypergraph', 'nashed2026locsam3'],
    href: 'https://iml.dfki.de/news/iml-at-miccai-2026-best-paper-award-and-two-emerge-workshop-contributions/',
  },
  {
    date: 'Aug 2026',
    text: 'PhotoGraph received the Best Demo Award at the GenAIK-NORA workshop at IJCAI-ECAI 2026 in Bremen, where TRACE was also presented at EXPLIMED.',
    papers: ['bhatti2026photograph', 'tarek2026trace'],
  },
  {
    date: 'May 2026',
    text: 'Three papers at ETRA 2026: OpenGazeLab, EyeGestureLogin and Train the Spire.',
    papers: ['pham2026opengazelab', 'bhatti2026eyegesturelogin', 'nanninga2026spire'],
  },
  {
    date: 'Apr 2026',
    text: 'Full paper at CHI 2026 on modelling implicit user disagreement from gaze data.',
    papers: ['selim2026disagree'],
  },
]

// ----------------------------------------------------------------------------
//  SUPERVISION
//  `status: 'Ongoing'` marks a running thesis. Running theses without a
//  `topic` yet are listed together as "Starting"; theses without a status
//  count as completed and sit behind a "Show" button. `text` is an optional
//  line on what the thesis does.
// ----------------------------------------------------------------------------
export const supervision = {
  intro:
    'I co-supervise Bachelor’s and Master’s theses, mostly at Saarland University and DFKI, but also with students in Bremen, Oldenburg and Cairo.',
  // A line after the lists, pointing students to Contact.
  invite: { text: 'Looking for a Bachelor’s or Master’s thesis?', link: 'Write to me' },
  students: [
    {
      name: 'Arham Ahmed',
      level: 'M.Sc. thesis',
      place: 'Saarland University and DFKI',
      status: 'Ongoing',
      topic: 'Stretching Time in Impossible Spaces: Altering Exercise Time Perception in VR Through Non-Euclidean Architecture and Adaptive Gameplay',
      text: 'The thesis builds a VR exergame for a play area of 2.5 by 2.5 metres, in which portals and corridors connect five body-tracked exercises, and plans a study on whether such a space changes how long the exercise feels.',
    },
    {
      name: 'Hafiz Aqib Ahmed',
      level: 'M.Sc. thesis',
      place: 'Saarland University and DFKI',
      status: 'Ongoing',
      topic: 'Multimodal Crux Localisation and Crux-Aware Proficiency Estimation in Bouldering',
      text: 'The thesis aims to locate the crux, the hardest section of a boulder problem, in multimodal recordings of climbers and to use it for estimating their proficiency.',
    },
    {
      name: 'Sara Rhannan',
      level: 'M.Sc. thesis',
      place: 'University of Bremen',
      status: 'Ongoing',
    },
    {
      name: 'Hendrik Peper',
      level: 'M.Sc. thesis',
      place: 'University of Oldenburg',
      status: 'Ongoing',
    },
    {
      name: 'Mohamed Ward, Anas Bayoumi, Nada Morad and Sandy Zaky',
      level: 'B.Sc. graduation project',
      place: 'Cairo University',
      status: 'Ongoing',
    },
    {
      name: 'Lukas Wilde',
      level: 'M.Sc. thesis',
      place: 'Saarland University and DFKI',
      topic: 'Online Eye Movement Event Detection in Head-Mounted Eye Trackers using Local Optical Flow Estimation',
      papers: ['selim2026opticalflow'],
    },
    {
      name: 'Aditya Biswas',
      level: 'M.Sc. thesis',
      place: 'Saarland University and DFKI',
      topic: 'Federated Evidential Diversity-Aware Optimal-Resource Active Learning',
    },
    {
      name: 'Tim Maurer',
      level: 'B.Sc. thesis',
      place: 'Saarland University and DFKI',
      topic: 'Asynchronous FL for Medical Images: Enabling Privacy and User Interaction',
      papers: ['alam2026asyncfl', 'maurer2025influx'],
    },
    {
      name: 'Mina Heinein, Mina Youssef and Kirellos Nashed',
      level: 'B.Sc. graduation project, co-advised with Tamer Basha',
      place: 'Cairo University',
      topic: 'Multimodal-based Medical QA System with Temporal Knowledge Graphs',
      papers: ['heinein2026medhypergraph', 'nashed2026locsam3'],
    },
    {
      name: 'Youssef Afify, Hamsa Saber, Alia Omar and Hamza Elghonemy',
      level: 'B.Sc. graduation project, co-advised with Tamer Basha',
      place: 'Cairo University',
      topic: 'Interpretable Machine Learning for Detecting Disease Progression',
      papers: ['tarek2026trace'],
    },
  ],
}

// ----------------------------------------------------------------------------
//  SERVICE: shown at the end of Background, one line per venue. Teaching and
//  memberships are in the CV only.
// ----------------------------------------------------------------------------
export const service = {
  venues: [
    { venue: 'ETRA', text: 'Programme committee, Short Papers 2025 and 2026, Full Papers 2027; reviewer 2023 to 2027' },
    { venue: 'CHI', text: 'Reviewer, Late-Breaking Work 2025 and Full Papers 2027' },
    { venue: 'WWW', text: 'Reviewer, Full Papers 2027' },
    { venue: 'AfriCHI', text: 'Programme committee, Full Papers 2027; reviewer, Short Papers 2025' },
    { venue: 'WACV', text: 'Reviewer, Full Papers 2027' },
    { venue: 'ICIS', text: 'Reviewer, Full Papers 2026' },
    { venue: 'ICMI', text: 'Reviewer, HumanEYEze workshop 2024' },
    { venue: 'Journals', text: 'Reviewer for Nature Scientific Data and Frontiers in Robotics and AI' },
  ],
  recognition: 'Special recognition for outstanding reviews at CHI 2025 (Late-Breaking Work) and ETRA 2026 (Full Papers)',
}

// ----------------------------------------------------------------------------
//  BACKGROUND: positions and degrees, newest first.
// ----------------------------------------------------------------------------
export const background = [
  {
    years: '2022 to now',
    title: 'Researcher, Interactive Machine Learning department',
    place: 'German Research Center for Artificial Intelligence (DFKI), Saarbrücken; PhD candidate at the University of Oldenburg',
    text: 'Work on the EU project MASTER and the BMFTR project No‑IDLE: eye-tracking user studies, including in virtual reality, and the architecture of the No‑IDLE photobook demo.',
    links: [
      { label: 'MASTER', href: 'https://www.master-xr.eu/' },
      { label: 'No-IDLE', href: 'https://www.dfki.de/en/web/research/projects-and-publications/project/no-idle' },
    ],
  },
  {
    years: '2020 to 2021',
    title: 'Student research assistant',
    place: 'August-Wilhelm Scheer Institute, Saarbrücken',
    text: 'KAMeri project (BMFTR): fatigue detection from EEG and heart rate, and a break recommender for machine operators based on live EEG.',
  },
  {
    years: '2019 to 2022',
    title: 'M.Sc. Computer Science',
    place: 'Saarland University, Saarbrücken',
    text: 'Thesis on EEG-based silent speech classification, advised by Antonio Krüger and Maurice Rekrut.',
    links: [{ label: 'Thesis code', href: 'https://github.com/AMSelim/Master_Thesis' }],
  },
  {
    years: '2014 to 2019',
    title: 'B.Sc. Systems and Biomedical Engineering',
    place: 'Cairo University, Giza',
    text: 'Graduated with honours. Thesis on EEG-based screening for brain disorders in children, which won first place in the biomedical engineering track at JAC-ECC 2018.',
  },
]

// ----------------------------------------------------------------------------
//  WHAT THIS PAGE LEARNED: the small demo at the end of Contact. While the
//  visitor reads, the page notes where they pause (mouse or screen centre),
//  and on request it shows a summary and their path. Nothing is stored or
//  sent. Delete this block to hide the demo.
// ----------------------------------------------------------------------------
export const peek = {
  title: 'A small experiment',
  prompt:
    'Before you go, one more thing. While you were reading, this page quietly noted where you paused, much like the systems I build. Want to see what it learned about you?',
  button: 'Show me what it learned',
  privacy: 'Nothing is stored or sent anywhere. It stays in this tab and is gone when you close it.',
  disclaimer:
    'Just for fun. This is a simple rule of thumb running in your browser, not one of my research models, so please take it with a pinch of salt.',
}

// ----------------------------------------------------------------------------
//  PRIVACY: a short notice at the very end of the page (GDPR transparency).
//  Keep it true: no cookies, no analytics, nothing sent anywhere.
// ----------------------------------------------------------------------------
export const privacy = {
  title: 'Privacy',
  updated: 'December 2026',
  paragraphs: [
    'This is a personal academic page. I do not collect, store or share personal data about you.',
    'The site is hosted by GitHub Pages (GitHub, Inc., USA). Like any web server, GitHub processes your IP address and basic request details to deliver the page and keep the service secure.',
    'There are no cookies, analytics or trackers, and no third-party content. Fonts and images come from this site itself.',
    'If you change the reading options, your choices are saved in your own browser so they apply on your next visit. They never leave your device, and “Reset to defaults” removes them.',
    'The small experiment at the end of the page runs only in your browser. It notes where your mouse rests and how you scroll, keeps this in memory until you close the tab, and sends nothing to me or anyone else.',
    'If you email me, I use your message and address only to reply. Under the GDPR you can ask what personal data I hold about you, which in practice means only emails you have sent me.',
    'Responsible for this site: Abdulrahman M. Selim, Saarbrücken, Germany. You can reach me at the email address on this page.',
  ],
  link: {
    label: 'GitHub’s privacy statement',
    href: 'https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement',
  },
}
