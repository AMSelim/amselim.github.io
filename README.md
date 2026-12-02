# Abdulrahman M. Selim: personal website

A single-page academic profile built with React and Vite, hosted free on
GitHub Pages. The design follows a research report's grid, set in Atkinson
Hyperlegible Next (a typeface designed for low-vision readers), with reading
aids for visitors who need them.

## Editing the content

| What | Where |
| --- | --- |
| Intro, research interests, research settings, news items, supervision, service, background, emails, links | `src/data.js` |
| Publications | `src/publications.bib` |
| Photo | `public/portrait-480.jpg`, `public/portrait-480.webp`, `public/portrait-960.webp` (on a whitened background; the older `profile-*` files are the untouched crops) |
| CV | `public/cv.pdf` |

### Adding a paper

Paste the BibTeX entry into `src/publications.bib`. The list sorts itself by
year and month. A few extra fields control how the entry appears:

```bibtex
  series   = {CHI '26},                  % short venue label
  keywords = {Eye Tracking, VR / XR},     % topics for the Topic filter
  pubtype  = {Workshop},                  % forces the Type label
  award    = {Best Paper Award},          % shown under the entry
  code     = {https://github.com/...},    % adds a Code link
  note     = {Equal contribution ...},    % short note under the entry
```

`pubtype`, `award`, `keywords` and `code` are removed from the BibTeX that
visitors copy. To point a research setting, a news item or a student at a
paper, add the paper's BibTeX key to its `papers` list in `src/data.js`.

## Reading options

The "Reading options" button in the header offers a theme (system, light,
dark), three text sizes, a high-contrast mode, easy read (bold word starts and
wider spacing), and read-aloud through the browser's speech synthesis. Choices
persist in the visitor's browser.

## Run locally

```bash
npm install
npm run dev      # open the printed http://localhost:5173 URL
npm run build    # production build into dist/
npm run preview  # preview the production build
```

## Publish on GitHub Pages

1. Create a repository on GitHub. Name it `AMSelim.github.io` for the site to
   live at `https://amselim.github.io/`; any other name puts it at
   `https://amselim.github.io/<repo>/`. Both work without changing the code.
2. Push this folder to the `main` branch.
3. In the repository, open **Settings → Pages → Build and deployment** and set
   **Source** to **GitHub Actions**.
4. Every push to `main` builds and publishes the site through
   `.github/workflows/deploy.yml`.

`.gitignore` keeps the CV source zip (it contains a phone number) and the
`Files/` folder out of the repository.
