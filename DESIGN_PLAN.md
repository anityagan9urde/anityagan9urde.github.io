# Design Plan — index.html Overhaul

Design decisions by section, based on the current structure of `index.html`.  
**Direction:** Elegant, futuristic, white, neomorphism; scroll-driven background; on-scroll animations.

---

## Current Sections (in DOM order)

| # | Section | Main classes / IDs | Content |
|---|--------|--------------------|--------|
| 0 | Global / Page | `body`, particles, cursor-glow | Grid + scanlines, floating particles |
| 1 | Navigation | `.cyber-nav` | Fixed top-right; BOARD, EXP, PROJ, CERTS, CONNECT |
| 2 | Top Stats Bar | `.top-stats-bar` | Dismissible: 4+ Years, 10+ Products, 5+ Industries, ∞ Ideas |
| 3 | Stats Wheel | `.stats-wheel-container`, `.stats-wheel`, `.floating-stats` | Left-side cog + 4 stat bubbles |
| 4 | Hero | `#hero`, `.hero-section`, `.profile-node`, `.hero-summary-points` | Profile image (holographic), name, role, 3 summary cards |
| 5 | Experience | `#experience` | “Experience Timeline” + 6 `.thought-node` cards |
| 6 | Current Role | (inline section) | `.current-role-hologram` + skill tags |
| 7 | Projects | `#projects` | “Featured Projects” + `.projects-hex` → 5 `.hex-card` |
| 8 | Products | `#products` | “Professional Products” + `.products-timeline` → 9 `.product-card` |
| 9 | Product Modal | `#productDetailModal` | Overlay for product detail |
| 10 | Certifications | `#certifications` | “Certifications & Learning” + `.cert-grid` → 6 `.cert-card` |
| 11 | Certificate Modal | `#certModal` | Overlay for certificate image |
| 12 | Contact | `#contact` | `.contact-terminal` (terminal-style links) |
| 13 | Footer | (footer) | Copyright + “Portfolio v2.0 - Cyberpunk Edition” |

---

## 1. Global / Page

| Decision | Current | New |
|----------|--------|-----|
| **Background** | Dark grid + scanlines + particles | **Scroll-driven background:** fixed full-viewport layer; frame images mapped to scroll position (frame index = f(scrollY)). Optional light overlay for readability. |
| **Page bg fallback** | `--dark-bg` | Soft white/gray, e.g. `#f5f7fb` or `#f8fafc`. |
| **Particles / cursor** | Cyan particles, cursor glow | Remove or replace with very subtle motion (e.g. soft gradient shift) so focus stays on content and scroll background. |
| **Typography base** | Rajdhani, Orbitron, Share Tech Mono | One clean sans (e.g. **Inter**, **Plus Jakarta Sans**, or **Manrope**); optional mono only for terminal/contact. |
| **Color tokens** | Neon cyber (cyan, pink, purple, yellow, green) | **Light theme:** primary (e.g. `#0ea5e9` or `#6366f1`), surface white, soft gray text; **neomorphism:** soft shadows (light + dark) on cards. |

---

## 2. Navigation

| Decision | Current | New |
|----------|--------|-----|
| **Placement** | Fixed top-right, rotated | Fixed top (centered or full-width) or top-right; **no rotation**; aligned with “elegant” feel. |
| **Style** | Glass (blur + border + glow) | **Neo / glass-lite:** white or near-white bg, subtle shadow, light border, optional very light blur. |
| **Links** | Uppercase, neon underline on hover | Clean caps or sentence case; hover: subtle color change + optional soft underline or background. |
| **Animation** | Scale + rotate on hover | Slight elevation (shadow) or opacity; no strong transform. |

---

## 3. Top Stats Bar

| Decision | Current | New |
|----------|--------|-----|
| **Role** | Dismissible strip with 4 stats | Keep as optional “at a glance” strip; style as a **neo card** (soft shadows, rounded, white/gray). |
| **Look** | Cyber glass | White/light gray bg; soft inner/outer shadow; typography aligned with new system. |
| **Animation** | — | Optional: fade/slide in on load or on first scroll. |

---

## 4. Stats Wheel (left)

| Decision | Current | New |
|----------|--------|-----|
| **Layout** | Cog icon + floating stat bubbles | Either **keep** and restyle as neo (soft shadows, light bg), or **merge** with Top Stats Bar to avoid duplication. |
| **Style** | Neon, glow | Rounded neo cards; no glow; clear hierarchy (number vs label). |
| **Animation** | — | Staggered fade-in on scroll into view (IntersectionObserver). |

---

## 5. Hero

| Decision | Current | New |
|----------|--------|-----|
| **Background** | Inherits page + particles | Scroll background visible behind; ensure contrast (overlay or ensure frames are light/subtle). |
| **Profile image** | Holographic + glitch layers | **Single clean image;** optional soft shadow or thin border; no glitch/hologram. |
| **Name / role** | Orbitron, neon accent | New font; dark gray/black text; role in primary color or muted. |
| **Summary cards** | 3 glass cards, hover tilt | **Neo cards:** white/light gray, soft dual shadow (top-left light, bottom-right soft dark); rounded corners; hover: slight lift (shadow increase). |
| **Animation** | AOS fade-up | On-scroll: fade + short translateY; stagger delays for name → role → cards. |

---

## 6. Experience

| Decision | Current | New |
|----------|--------|-----|
| **Section title** | “Experience Timeline”, Orbitron, neon | Same typography as other section titles; one accent color (primary). |
| **Cards** | `.thought-node`, rotated, zoom-in AOS | **Neo cards** in a grid or wrapped flex; no rotation; consistent padding and radius. |
| **Content** | Icon, title, content, tags | Keep structure; style tags as subtle pills (light bg + border or soft shadow). |
| **Animation** | AOS zoom-in | Scroll-triggered fade + translateY (or scale); stagger per card. |

---

## 7. Current Role (inline)

| Decision | Current | New |
|----------|--------|-----|
| **Container** | `.current-role-hologram` | One **neo card** or simple bordered block; same visual language as Experience. |
| **Tags** | Neon pill style | Soft gray or primary-tinted pills; no glow. |
| **Animation** | — | Fade/slide in when section enters viewport. |

---

## 8. Projects

| Decision | Current | New |
|----------|--------|-----|
| **Section title** | “Featured Projects”, pink accent | Unify with global section title style; one primary color. |
| **Layout** | `.projects-hex`, `.hex-card` | Keep grid; **neo cards** (same as hero summary / experience). Optional: small icon or thumbnail per project. |
| **Animation** | AOS fade-up | Scroll: fade + translateY; stagger per card. |

---

## 9. Products (timeline)

| Decision | Current | New |
|----------|--------|-----|
| **Section title** | “Professional Products”, purple | Same as other sections. |
| **Layout** | `.products-timeline`, `.timeline-line`, `.product-timeline-item` | Keep timeline metaphor; line in muted color; **neo product cards** along timeline. |
| **Cards** | `.product-card`, click → modal | Neo style; hover: slight elevation. |
| **Animation** | AOS fade-right | Scroll: fade + translateX (or Y) per item; optional line “draw” on scroll. |

---

## 10. Product Detail Modal

| Decision | Current | New |
|----------|--------|-----|
| **Overlay** | Dark backdrop | Semi-transparent dark or light overlay. |
| **Card** | `.product-detail-card` | **Neo card:** white, rounded, soft shadow; same radius as rest of site. |
| **Animation** | — | Fade-in overlay + scale/fade-in card. |

---

## 11. Certifications

| Decision | Current | New |
|----------|--------|-----|
| **Section title** | “Certifications & Learning”, yellow | Unified section title + subtitle in muted gray. |
| **Grid** | `.cert-grid`, `.cert-card` | **Neo cards;** icon + title + issuer + date + short description + “View Certificate” button. |
| **Buttons** | `.cert-view-btn` | Primary or outline style; soft shadow on hover. |
| **Animation** | AOS fade-up | Scroll: fade + translateY; stagger. |

---

## 12. Certificate Modal

| Decision | Current | New |
|----------|--------|-----|
| **Style** | — | Match Product Modal: overlay + neo-style content area; image constrained (max-width/height). |

---

## 13. Contact

| Decision | Current | New |
|----------|--------|-----|
| **Container** | `.contact-terminal` (terminal aesthetic) | **Option A:** Keep terminal look but restyle (light bg, dark text, primary for links). **Option B:** Simple section with icon + list of links in neo card. |
| **Links** | Terminal prompts + links | Clear, accessible links; optional icons (email, LinkedIn, etc.). |
| **Animation** | — | Fade/slide in on scroll. |

---

## 14. Footer

| Decision | Current | New |
|----------|--------|-----|
| **Style** | Dark surface, glass border | Light bg (same as page or white); muted text; optional thin top border. |
| **Copy** | “Portfolio v2.0 - Cyberpunk Edition” | Update to new theme name if desired (e.g. “Portfolio v3 — Neomorphism”). |

---

## Cross-cutting decisions

| Area | Decision |
|------|----------|
| **Scroll background** | One fixed `.scroll-bg` div; JS maps `scrollY` → frame index; update `background-image` (or opacity of stacked frames). Preload images; optional crossfade. |
| **Section titles** | Single style: large, bold, optional letter-spacing; one accent color (primary). Subtitle smaller, muted. |
| **Neo card** | Background white or `#fafafa`; `border-radius: 16px–20px`; `box-shadow`: e.g. `0 10px 40px rgba(0,0,0,0.06)`, hover `0 20px 50px rgba(0,0,0,0.08)`; no borders or very light. |
| **On-scroll** | Prefer one small script with IntersectionObserver + `data-animate` (e.g. `fade-up`, `fade-in`) and optional stagger; can keep or replace AOS. |
| **Accent / primary** | Single primary (e.g. blue or indigo); use for links, buttons, key labels, and optional section accent. |
| **Fonts** | One primary sans (e.g. Inter or Plus Jakarta Sans); optional mono for contact/terminal only. |

---

## Implementation order (suggested)

1. **Design tokens** — New CSS variables (colors, shadows, radii, fonts).  
2. **Global + scroll background** — Body, scroll-bg div, JS for frame-by-frame.  
3. **Navigation** — New nav style.  
4. **Hero** — Profile, name, summary cards (neo).  
5. **Experience + Current Role** — Neo cards, tags.  
6. **Projects + Products** — Neo cards and timeline.  
7. **Certifications** — Neo grid + buttons.  
8. **Contact + Footer** — Restyle.  
9. **Modals** — Product and Certificate overlays.  
10. **Top Stats + Stats Wheel** — Align with neo; optional merge.  
11. **Animations** — Unify on-scroll (and modals) with one small script + data attributes.

---

## Assets to confirm

- **Scroll background:** Folder path and list of frame image filenames (e.g. `images/scroll-bg/frame-1.png` … `frame-N.png`) so scroll→frame mapping and preload can be wired correctly.

Once you confirm the scroll-background image paths and any tweaks to this plan (e.g. keep terminal vs simple contact block), implementation can follow this section-by-section.
