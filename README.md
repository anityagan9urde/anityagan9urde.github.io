# Anitya Gangurde — Minimal Portfolio

A lightweight, responsive, typography-first personal website, refined with selected Medium writing, clearer product evidence, and an expanded personal note. No build tools, frameworks, tracking, dependencies, web fonts, or hero image sequences.

## Open and edit

1. Work in this folder (the `main` branch).
2. Open `index.html` directly in a browser. Everything essential works without a server.
3. Edit text, project statuses, and links directly in `index.html`. Project sections are marked by HTML comments.
4. Change styles in `styles.css`. Colors, fonts, and spacing tokens are at the top.
5. Optional: edit the LabCap case note in `labcap.html`.
6. If you want to add a downloadable resume later, put the PDF in `assets/` and add a link in the footer.

For local development, from this folder run `python -m http.server 8000`, then open `http://localhost:8000`.

## Deploy and branches

- `main`, repo root: this minimal site. Cloudflare Pages builds it from the root of `main` and serves it on **anityagangurde.space**. Pushing to `main` publishes. No build command.
- `cyberpunk`: the original dark cyberpunk portfolio, kept separate. GitHub Pages should serve this branch at anityagan9urde.github.io.
- `folio/quiet-pages`: an unfinished light redesign of the cyberpunk site.
- The first white-theme version (Oct 2026) is in git history at commit `762a1aa`, under `archive/white-theme-2026-10-29/`.

## Project content notes

- **Quillnod** (formerly Linkfluencer, quillnod.com): live AI LinkedIn ghostwriting product. No user numbers shown.
- **contac.in** — copy is based on your stated ambition to rethink human communication, not on a verified live product. There is deliberately no broken public demo button; add one once a public site exists.
- **Stealth social project**: removed from the site in December 2026.
- **LabCap** — case note uses your original project background and public project pitch, with scope described conservatively as concept/prototype rather than an established funding service.
- **Lonie**: removed in December 2026.
- **Privacy** — the uploaded resume (containing your phone number) is intentionally **not** included as a public download.

## File list

- `index.html` — homepage, all projects and contact links.
- `styles.css` — responsive design and case page styles.
- `labcap.html`: LabCap case note.
- `assets/favicon.svg` — tiny vector favicon.
- `assets/xai-for-everyone-preview.pdf`: 9-page preview of the XAI for Everyone e-book.
- `assets/social-preview.png` — social sharing preview image; `assets/social-preview.svg` is the editable source.
- `robots.txt`, `sitemap.xml` — basic search indexing metadata.

The site intentionally avoids a contact form, analytics script, WebP frames, animations and certificate cards. Every page remains usable with JavaScript disabled.

## October 2026 review and updates

- Unified the **an.** wordmark across the navbar, footer, favicon, and social-sharing preview.
- Added a compact **Writing** section and a Medium link, featuring two verified existing articles. These are archive selections, not claims about recent publication frequency.
- Mentioned **architecture, town planning, and sound design** as interests, without claiming professional work in those fields.
- Added grounded Strique context from the resume: 30+ interviews informing roadmap work and 650+ registered users in the platform's first three months.
- Kept existing side projects, case notes, responsive static layout, and no-JavaScript approach.
- Changed navigation on smaller phones to show the wordmark without the repeated full name.

To update the writing list, search for `id="writing"` in `index.html` and replace the article links and summaries. Current profile URL: https://anityagan9urde.medium.com/


## Latest edits (29 October 2026)

See `CHANGES.md` for the concise copy revisions. No dependencies or JavaScript added.

## Minimal visual improvements

- The Quillnod project contains a small HTML/CSS workflow illustration; it is intentionally **not** a screenshot of the product.
- The decorative network mark in the hero is an inline SVG with a tiny hover response; no image files were added.
- All these changes are static, responsive, accessible, and can be edited from `index.html` and `styles.css`.


## December 2026 · AI PM focus

Text-only update. Layout, sections and design are unchanged from the October version, and the page is no longer than before.

- Head: AI PM title, meta description, Open Graph/Twitter tags, Person JSON-LD.
- Positioning: product manager with about 5 years who uses AI to work faster (not an agentic AI specialist). "Currently" reads "Open to product roles. Mumbai or remote."
- Experience lists real titles and years.
- Linkfluencer renamed to Quillnod (quillnod.com). "Something social" removed.
- Other explorations: JARVIS added. Explainable AI links to the XAI for Everyone preview PDF and its Colab notebook.
- Honesty rules: 650+ are registered users, not customers. No em dashes.
- A case-study grid was tried and dropped: too long and too busy. Keep copy short.
- Hero: a faint random node network (canvas, fixed seed) that fades out softly around the measured text and fires like neurons near the cursor: sparks spread to neighbours and die out, with an occasional spontaneous spark. Inline script at the end of `index.html`, styles under "Hero neuron grid" in `styles.css`. Reduced motion: static network. No scroll effects.
- LabCap page: search-friendly title and description for "research crowdfunding India", SoftwareApplication JSON-LD, and two calls to action: request the APK by email (pre-filled), or talk as an investor or partner.
- Footer: GitHub activity calendar. It's drawn from github-contributions-api.jogruber.de, loads only near the footer, and stays hidden if the data fails.
- LabCap modal: on the homepage, the LabCap links open a `<dialog>` with an investor note and the APK and investor links. labcap.html stays as the page search engines index, with the same "For investors" section and its sources. Without JS, the links go to the page. `index.html#labcap` opens the modal directly.
- Removed: Lonie (page and row) and the Quillnod workflow strip. JARVIS has a "Code on GitHub" link.
- Headline: "I build things / people find useful." Intro AI line: "I use AI to speed up technical delivery, from first prototype to production handoff."
- No pills, status dots or highlight underlines. Project status is plain text ("Live · AI writing tool"); "Currently" is a plain italic line.
- Hero background: real star positions for Orion and its neighbours (Taurus with Aldebaran and the Pleiades, Sirius, Procyon, Lepus, Gemini's feet), plus faint filler stars. Jittered slightly (not rotated), joined by their real constellation lines (filler stars unconnected); sparks travel along the figures. Brighter stars draw larger.
- Founder, investor and hiring-manager review (Dec 2026) applied: Revca "Intern to Product & Growth Head", Strique "I ran 30+ customer interviews", LabCap ownership line, projects intro framed as own-time work, contac.in status "In research", FY labels and the 2020 date on the investor stats, title and description aimed at B2B SaaS and martech.
