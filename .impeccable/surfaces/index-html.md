---
version: 1
slug: "index-html"
primary_target: "index.html"
related_targets: ["src/App.jsx","src/styles.css"]
---

# Surface brief: personal academic homepage (index.html, single page)

Scope: the whole single-page site. Visitor mode: Read. Build path: code-led (no image generation; Read surfaces build in code).

Audience and job: academic peers (collaborators, PC chairs, co-authors) and thesis students who want to know what Abdulrahman works on, find a specific paper, copy a citation, and reach him. Proof: 26 indexed outputs, awards (Best Demo, students' Best Paper), supervision, service. Constraints: everything from PRODUCT.md; all user-confirmed features kept; reading aids for visually impaired visitors.

Memorable moment: the margin index. Every section is labelled in the left column like a report, the research settings carry drawn status marks, and every claim links straight to the paper that proves it.

Unresolved: final GitHub repository name; author lists for MedHyperGraph and LocSAM3 (MICCAI 2026 EMERGE) before they join the .bib.

## Direction contract

THESIS: A research report's grid set in a typeface designed for low-vision readers. One researcher's page organised like a German institute's annual report: an asymmetric 12-column grid with a left margin index. It refuses the category default (round photo beside bio, news list, coloured venue badges, pill buttons, blue links on cards).

OWN-WORLD: White ground, cool near-black ink, one bottle green rationed by role: links, the owner's name in author lists, and the active or current state. Atkinson Hyperlegible Next is the only family, from a very large 800-weight name down to 15px margin labels. A 2px ink rule opens every section; 1px hairlines separate rows. Square markers, never pills, rounded cards, shadows or emoji. Status is a drawn mark (filled, half, outline square), not only a colour. Dark mode mirrors it on near-black with a lighter green.

STORY: The visitor reads one plain paragraph on passive interaction, sees the three settings (computer, coach, robot) plus sensing and the next step, each with its status and the papers behind it, filters 26 publications by topic and type from the margin, copies BibTeX or opens a DOI, and writes to the DFKI address for research or supervision.

FIRST VIEWPORT: Sticky running head (64px): name left, section index with counts centre-right (current section marked by a green square), "Reading options" at the far right. Below, cols 1 to 3 hold the 4:5 photo, role, department, institution, city, emails and profile links like a colophon; cols 5 to 12 hold the name at about 104px in two lines, the lead paragraph at about 25px with a 32em measure, then the first intro paragraph. The CV link sits in the index and the colophon.

FORM: Institute Grid (Swiss typography as German research institutes print it), position 3 on my ordered list of seven; seed:642ee1f3d6ec1fa7. Raises kept from the declined hand: colour rationed by role (Bauhaus workshop); every claim carries its proof (monochrome product page); literal labels with counts (industrial quote grammar); one family at every size (alphabet storm); plain-language opening (zine); state as a mark, and persistent reading settings (cutting bench). Signature interaction: the current-section marker travels along the index, and proof links jump to the paper and mark it. Motion: that marker only, exponential ease-out, off under reduced motion.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
