# Dharma Labs

Dharma Labs: building in public after an unexpected career setback. AI experiments, entrepreneurship and 0450GARAGE. "The job ended. The journey didn't."

Plain static HTML and CSS. There is no build step.

## Run locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Edit

- `index.html`: all content (story, 0450GARAGE, projects, build log, follow links). The LinkedIn link is still a `#` placeholder.
- `styles.css`: theme tokens are at the top (`--accent`, `--bg`, and so on).
- The theme follows the 0450garage brand: cream and brown, Bebas Neue and Outfit.

## Deploy

Any static host works: GitHub Pages, Vercel, Netlify or Cloudflare Pages. Point it at the repo root.
