# Anitya Gangurde — Minimal Portfolio

A lightweight, responsive, typography-first personal website, refined with selected Medium writing, clearer product evidence, and an expanded personal note. No build tools, JavaScript, tracking, dependencies, web fonts, or hero image sequences.

## Open and edit

1. Unzip the project.
2. Open `index.html` directly in a browser. Everything essential works without a server.
3. Edit text, project statuses, and links directly in `index.html`. Project sections are marked by HTML comments.
4. Change styles in `styles.css`. Colors, fonts, and spacing tokens are at the top.
5. Optional: edit the case notes in `labcap.html` and `lonie.html`.
6. If you want to add a downloadable resume later, put the PDF in `assets/` and add a link in the footer.

For local development, from this folder run `python -m http.server 8000`, then open `http://localhost:8000`.

## Deploy

Upload **all files and folders** at the ZIP's root to any static host (Vercel, Netlify, Cloudflare Pages, GitHub Pages, or an ordinary web host). No build command required. If deploying via Vercel, choose the static/Other framework preset and leave the build command empty.

**Important**: Do not replace an existing deployment until you have backed up its current content. This project is a complete **new design**, not a patch to the old scroll-animation website.

## Project content notes

- **Linkfluencer** — public product link verified; descriptions based on its public landing page (AI drafts, preview and LinkedIn publishing).
- **contac.in** — copy is based on your stated ambition to rethink human communication, not on a verified live product. There is deliberately no broken public demo button; add one once a public site exists.
- **Stealth social project** — no invented product details or release claims.
- **LabCap** — case note uses your original project background and public project pitch, with scope described conservatively as concept/prototype rather than an established funding service.
- **Lonie / Explainable AI** — included under earlier explorations, rather than competing for attention with current side projects.
- **Privacy** — the uploaded resume (containing your phone number) is intentionally **not** included as a public download.

## File list

- `index.html` — homepage, all projects and contact links.
- `styles.css` — responsive design and case page styles.
- `labcap.html`, `lonie.html` — concise case notes.
- `assets/favicon.svg` — tiny vector favicon.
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

Deployment note: the new site is still a **local update only**; it has not been published to the user's domain. Always back up any live deployment before replacing it.

## Latest edits (29 October 2026)

See `CHANGES.md` for the concise copy revisions. No dependencies or JavaScript added.

## Minimal visual improvements

- The Linkfluencer project contains a small HTML/CSS workflow illustration; it is intentionally **not** a screenshot of the product.
- The decorative network mark in the hero is an inline SVG with a tiny hover response; no image files were added.
- All these changes are static, responsive, accessible, and can be edited from `index.html` and `styles.css`.

