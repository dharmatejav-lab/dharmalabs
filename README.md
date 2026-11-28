# Dharma Labs

Personal studio site for Dharma Labs: an independent lab building AI-native products, tools and experiments in public.

Plain static HTML and CSS. There is no build step.

## Run locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Edit

- `index.html`: all content (projects, build log, about, contact). The placeholder projects and links are marked with `#` hrefs.
- `styles.css`: theme tokens are at the top (`--accent`, `--bg`, and so on).

## Deploy

Any static host works: GitHub Pages, Vercel, Netlify or Cloudflare Pages. Point it at the repo root.
