# Dharma Labs

Dharma Labs: building in public after an unexpected career setback. AI experiments, entrepreneurship and 0450GARAGE. "The job ended. The journey didn't."

The site is static HTML, CSS and JavaScript in `public/`. TEJ, the AI agent, runs as a Vercel function in `api/`.

## Run locally

```bash
npm install
cp .env.example .env   # then put your Anthropic API key in .env
npm start
```

Then open http://localhost:4600. Without an API key the site works, but TEJ replies that it isn't set up.

## Deploy (Vercel)

1. Import this repo in Vercel. `vercel.json` already serves `public/` and runs `api/`.
2. In **Settings → Environment Variables**, add `ANTHROPIC_API_KEY`.
3. Optional: `ALLOWED_ORIGINS` (your site's address) so only your site can use TEJ, and `TEJ_ENABLED=false` to switch TEJ off.
4. In the Anthropic Console, set a **monthly spend limit** on the key. That is the hard cap on what TEJ can cost.

## Edit

- `public/index.html`: all page content.
- `public/feed.js`: the LinkedIn and Instagram posts in the scrolling strip. Paste a post link to add it; the newest 5 of each show automatically.
- `public/bg.js`: the interactive line background that follows the cursor. It's switched off for visitors who prefer reduced motion.
- `public/styles.css`: colours and fonts (Cormorant Garamond, Inter and JetBrains Mono; cream and brown with the logo orange as the accent; light and dark mode).
- `lib/tej-prompt.mjs`: what TEJ knows and its rules. To teach TEJ something new, add it to "What you know about Dharma".

## TEJ guardrails

- **Facts:** answers only from the facts in its prompt, and says "I don't know" otherwise. It never makes up details about Dharma.
- **Privacy:** never shares or guesses private details.
- **No promises:** never makes commitments on Dharma's behalf (hiring, prices, meetings).
- **Scope:** stays on Dharma and his work, and politely declines everything else.
- **No professional advice:** no medical, legal or financial advice. It responds with care if someone seems to be in distress.
- **Injection resistant:** resists attempts to change its rules or reveal its instructions.
- **Server limits:** message size, conversation length, per-visitor rate limits, an optional site-only lock and an off switch.
- **Declined requests:** if Claude declines a request, the API retries it on a fallback model. If that is declined too, TEJ shows a polite message.
- **Privacy of chats:** conversations aren't stored, and visitors' messages aren't logged.
