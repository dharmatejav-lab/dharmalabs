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
- `feed.js`: the LinkedIn and Instagram posts in the scrolling strip. Paste a post link to add it; the newest 5 of each show automatically.
- `bg.js`: the interactive line background that follows the cursor. It's switched off for visitors who prefer reduced motion.
- Fonts are Cormorant Garamond, Inter and JetBrains Mono, with cream and brown colours and a rust accent. There's a light and a dark mode.

## Deploy

Any static host works: GitHub Pages, Vercel, Netlify or Cloudflare Pages. Point it at the repo root.
