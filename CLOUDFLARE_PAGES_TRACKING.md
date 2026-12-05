# Fix 404 on /track – Worker not in deployment

Your `POST /track` returns 404 because `_worker.js` is not in what Cloudflare deploys.

---

## If you use **Direct Upload** (drag-and-drop or Wrangler)

Cloudflare supports `_worker.js` for Direct Upload. The folder you upload **must include `_worker.js`** at the **root** of that folder (same level as `index.html`).

1. **Prepare the folder** you upload so it contains:
   - `index.html`, other `.html` files, `css/`, `images/`, etc.
   - **`_worker.js`** (this file, in the repo root).
2. If you **drag and drop**: drag the folder that has both `index.html` and `_worker.js` inside it (or a zip of that folder).
3. If you use **Wrangler**: run `npx wrangler pages deploy <folder>` where `<folder>` is the directory that contains `_worker.js` (e.g. your repo root: `npx wrangler pages deploy .`).
4. **Re-upload** and test: open `https://yoursite.com/` and check Network for `POST /track` → should be **204**.

After a deployment that includes `_worker.js`, the Worker runs and `/track` will work; you may still see "static assets" in Settings for other features, but logging from your Worker will appear when you use **View logs** on a deployment.

---

## If you use **Git** (Build output directory)

1. **Workers & Pages** → project **quiet-wind-8b29** → **Settings**.
2. Open **Builds & deployments** (or **Build configuration**).
3. Find **Build output directory** (or **Build directory**).

- If it is **empty** or **`.`**  
  → The repo root is deployed; `_worker.js` in the root should be included. Go to step 2 (verify deployment).
- If it is **anything else** (e.g. `public`, `dist`, `out`)  
  → Only that folder is deployed. `_worker.js` in the repo root is **not** deployed.  
  → Either:
  - Set **Build output directory** to **`.`** and save, then redeploy,  
  - Or add a build step that copies `_worker.js` into that folder (see below).

## 2. Confirm _worker.js in the deployed bundle

1. **Workers & Pages** → **quiet-wind-8b29** → **Deployments**.
2. Open the **latest** deployment → **View details** (or **View build**).
3. Check the list of deployed files. **`_worker.js` must appear there.**

If it does not appear, fix the Build output directory as in step 1 and trigger a new deployment (e.g. push a commit or **Retry deployment**).

## 3. If you use a custom Build output directory (e.g. `public`)

Keep your current output directory, but ensure `_worker.js` is copied into it.

**Option A – Build command that copies `_worker.js`**

- **Build command:**  
  `cp _worker.js public/_worker.js`  
  (or use `copy _worker.js public\_worker.js` on Windows if your build runs on Windows; adjust `public` to your actual output folder name.)
- **Build output directory:**  
  `public` (or whatever folder you use).

**Option B – Put output in repo root**

- **Build command:**  
  Leave empty, or `exit 0`.
- **Build output directory:**  
  **`.`**

After changing settings, run a new deployment and test `POST /track` again (browser Console should show `[track] POST /track → 204`).
