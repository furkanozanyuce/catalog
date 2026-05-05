# ANDA — Catalog

A self-heating meal-system catalog. Static HTML + inline React (Babel-transpiled in the browser). No build step.

## Run locally

Just open `index.html` in a browser, or serve the folder:

```bash
npx serve .
```

## Deploy to Vercel

1. Push this folder to a GitHub repo.
2. Import the repo at [vercel.com/new](https://vercel.com/new).
3. Framework Preset: **Other**. Leave build command and output directory empty.
4. Click **Deploy**.

Vercel will serve `index.html` at the root automatically.

## Files

- `index.html` — entry point (also available as `Catalog.html`)
- `app.jsx` — composes sections, hosts the Tweaks panel
- `sections/*.jsx` — one file per spread
- `tweaks-panel.jsx` — in-design controls

## Updating

```bash
git add .
git commit -m "your change"
git push
```

Vercel auto-deploys on every push to `main`.
