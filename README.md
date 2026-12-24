# Abdallah Bengriche — Portfolio

Live at **[https://abdo0412.cv](https://abdo0412.cv)** (deployed on Vercel, backed by [github.com/abdo0412/portfolio](https://github.com/abdo0412/portfolio)).

Static, zero-build portfolio highlighting backend & AI engineering projects pulled directly from [github.com/abdo0412](https://github.com/abdo0412).

## Files

- `index.html` — Structure and project copy
- `styles.css` — Responsive design system (desktop & mobile, reduced motion, visible focus rings)
- `script.js` — Interactive hero tabs, Anicar topology inspector, benchmark chart switcher, case-study slide-over drawer, email copy toast, and `mailto:` draft composer
- `assets/` — GitHub profile photo and real charts, diagrams, and screenshots downloaded from the linked repositories

## Preview Locally

Open with any static HTTP server (for example):

```bash
python -m http.server 4173 --bind 127.0.0.1
```

Then visit `http://127.0.0.1:4173`.

## Deploy

Because there is no bundler or build step, you can publish this folder directly:

1. **GitHub Pages** — Push to a new repo (e.g. `abdo0412.github.io` for a root URL `https://abdo0412.github.io`), then enable **Settings → Pages → Deploy from branch (`main` / root)**.
2. **Vercel / Netlify** — Import the GitHub repository with no build command and output directory set to `.`.

## Updating Content

- Edit project copy, metrics, and case-study drawer content in `index.html` and `script.js`.
- Add your CV/resume PDF to `assets/` (e.g. `assets/Abdallah-Bengriche-CV.pdf`) and link it from the header or hero when ready.
