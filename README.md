# Shahd Hagras: UI/UX Portfolio

Static site (HTML, CSS, vanilla JS). No build step, no dependencies.

```
index.html          all sections + case-study templates (English text)
css/styles.css      tokens (light/dark), layout, responsive, RTL
js/main.js          theme, EN/AR + RTL, nav, tabs, modal, form, copy link
js/i18n-ar.js       Arabic strings (keyed by data-k in index.html)
assets/             favicon + optimized project images (.webp)
vercel.json         clean URLs, caching, security headers
```

## Run locally
Any static server works (opening index.html directly also works):
```
python3 -m http.server 3000      # then open http://localhost:3000
# or: npx serve .
```

## Deploy to Vercel
**Dashboard:** push this folder to a GitHub repo → vercel.com/new → import the repo → Framework Preset **Other** → leave Build Command and Output Directory empty → Deploy.
**CLI:** `npm i -g vercel`, then run `vercel` in this folder (answer the prompts), and `vercel --prod` to publish.

## Editing content
English text lives in `index.html`; Arabic in `js/i18n-ar.js` under the same `data-k` key. Colors are CSS variables at the top of `css/styles.css`.

## CV button
Put your CV at `assets/Shahd-Hagras-CV.pdf` (exact name) so the "Download CV" button works.
