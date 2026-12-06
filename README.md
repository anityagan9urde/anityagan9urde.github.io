# Anitya Gangurde — Minimal Portfolio

A lightweight, responsive, typography-first personal website, refined with selected Medium writing, clearer product evidence, and an expanded personal note. No build tools, JavaScript, tracking, dependencies, web fonts, or hero image sequences.

## Open and edit

1. Work in this folder (the `main` branch).
2. Open `index.html` directly in a browser. Everything essential works without a server.
3. Edit text, project statuses, and links directly in `index.html`. Project sections are marked by HTML comments.
4. Change styles in `styles.css`. Colors, fonts, and spacing tokens are at the top.
5. Optional: edit the case notes in `labcap.html` and `lonie.html`.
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
- **Lonie / Explainable AI** — included under earlier explorations, rather than competing for attention with current side projects.
- **Privacy** — the uploaded resume (containing your phone number) is intentionally **not** included as a public download.

## File list

- `index.html` — homepage, all projects and contact links.
- `styles.css` — responsive design and case page styles.
- `labcap.html`, `lonie.html` — concise case notes.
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

- Repositioned for AI Product Manager roles: new title, meta description, Open Graph/Twitter tags, JSON-LD Person (Mumbai, sameAs LinkedIn/GitHub/Medium).
- Hero states the role. "Currently" now reads "Open to AI PM roles, Mumbai or remote", with LinkedIn, GitHub and Medium links.
- New **Selected work** section: four short case studies (Problem, What I did, Result, Learned). Honesty rules: 650+ are registered users, not customers; the ₹10 lakh figure is a pipeline; no percentage on the credits uplift.
- Experience shows real titles and dates, plus a skills block.
- Linkfluencer renamed to Quillnod (quillnod.com). "Something social" removed. JARVIS added under Other explorations.
- Explainable AI links to the XAI for Everyone preview PDF (assets/xai-for-everyone-preview.pdf, 9 pages) and its Colab notebook. `archive/` removed from the site: the cyberpunk site lives on the `cyberpunk` branch.
- No em dashes in site copy. Social preview PNG re-rendered from the SVG.
