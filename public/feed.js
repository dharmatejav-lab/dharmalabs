/*
  Dharma Labs: social feed shown in the auto-scrolling strip.

  TO ADD A POST: paste a new line anywhere in the right list. Newest posts are
  shown first automatically, and only the latest 5 of each list are displayed,
  so old posts drop off on their own.

  LinkedIn: just the post URL is enough. The date is read from the URL itself.
            `text` is optional: the first line or hook of the post.
  Instagram: url, plus optional `image` (a file in assets/feed/) and `text`.
             Add `date: "YYYY-MM-DD"` so it sorts correctly.
*/
const SHOW_LATEST = 5;
const LINKEDIN_PROFILE = "https://www.linkedin.com/in/dharma-teja-v-5573b61ba/";

window.DL_LINKEDIN = [
  { url: "https://www.linkedin.com/feed/update/urn:li:activity:7537787746321551360/", text: "Four resumes. None decided by AI." },
  { url: "https://www.linkedin.com/feed/update/urn:li:activity:7537738487270387712/", text: "AI Orchestrator Program · Day 0" },
  { url: "https://www.linkedin.com/feed/update/urn:li:share:7537405313784717312/", text: "Workbook 02: an invoice checker where the word \"bank\" flagged the clean invoice" },
  { url: "https://www.linkedin.com/feed/update/urn:li:share:7537200907269255169/", text: "Masai AI Residency, Session 3 (Lab): write the PRD before any code" },
  { url: "https://www.linkedin.com/feed/update/urn:li:share:7536021938335518720/", text: "The AI drafts, the code enforces. A content engine for 0450GARAGE" },
  { url: "https://www.linkedin.com/posts/dharma-teja-v-5573b61ba_generativeai-rag-llm-share-7535704765138227201-E1wM/", text: "Masai AI Residency · Online Session 2" },
  { url: "https://www.linkedin.com/posts/dharma-teja-v-5573b61ba_buildinpublic-aiagents-growthschool-share-7535700037104812032-izqm/", text: "7-Day AI Challenge: certificate of completion" },
  { url: "https://www.linkedin.com/posts/dharma-teja-v-5573b61ba_buildinpublic-aiagents-generativeai-share-7535342093104259072--c92/", text: "Masai AI Residency · Online Session 1" },
  { url: "https://www.linkedin.com/posts/dharma-teja-v-5573b61ba_buildinpublic-aiagents-claudeai-share-7534884516998447104-xTVA/", text: "An agent isn't a smarter chatbot. It's a job you hand off, with a line it won't cross." },
  { url: "https://www.linkedin.com/feed/update/urn:li:activity:7534629237014728704/", text: "My first RAG draft sounded like every other AI post. Day 6 was about fixing that." },
  { url: "https://www.linkedin.com/posts/dharma-teja-v-5573b61ba_buildinpublic-dharmalabs-aiagents-share-7534469485970411520-Y3ZP/", text: "Dharma Labs has its own home: dharmalabs.in" },
  { url: "https://www.linkedin.com/posts/dharma-teja-v-5573b61ba_rag-buildinpublic-ai-share-7534180784463732736-Tf2w/", text: "Got my local LinkedIn RAG app running on my Mac today." },
  { url: "https://www.linkedin.com/posts/dharma-teja-v-5573b61ba_googlecloud-gemini-agentstudio-share-7534147574321205249-XCNv/", text: "Lab 3: Get Started with Agent Studio" },
  { url: "https://www.linkedin.com/posts/dharma-teja-v-5573b61ba_buildinpublic-aiagents-aiautomation-share-7533941525102170112-nDvs/", text: "7-Day AI Challenge · Day 5" },
  { url: "https://www.linkedin.com/posts/dharma-teja-v-5573b61ba_buildinpublic-googlecloud-gemini-share-7533794923876327424-argE/", text: "Google Cloud Technical Series · Lab 1" },
  { url: "https://www.linkedin.com/feed/update/urn:li:activity:7533012669566668800/", text: "The best prompt isn't the longest one. It's the most specific one." },
  { url: "https://www.linkedin.com/feed/update/urn:li:activity:7532847568096206848/", text: "My garage inbox now sorts itself. It still doesn't send a single email without me." },
  { url: "https://www.linkedin.com/feed/update/urn:li:activity:7532713490378100736/", text: "7-Day AI Challenge · Day 1 (Part 2: How I Keep AI Builds From Breaking)" },
  { url: "https://www.linkedin.com/feed/update/urn:li:activity:7532643399427080192/", text: "\"So what have you been doing since the layoff?\" I get asked that a lot." },
  { url: "https://www.linkedin.com/feed/update/urn:li:activity:7532330098323124224/", text: "\"I want to restore my old bike. How much will it cost?\"" },
  { url: "https://www.linkedin.com/feed/update/urn:li:activity:7532130340572831744/", text: "" },
  { url: "https://www.linkedin.com/feed/update/urn:li:activity:7531559919745966080/", text: "" },
];

window.DL_INSTAGRAM = [
  { account: "@0450garage",       url: "https://www.instagram.com/0450garage/",       text: "0450GARAGE",         image: "", date: "" },
  { account: "@dharma_vinnakota", url: "https://www.instagram.com/dharma_vinnakota/", text: "Building in public", image: "", date: "" },
];

(function renderFeed() {
  const track = document.getElementById("feed-track");
  if (!track) return;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  // LinkedIn activity IDs embed the post time: top bits = milliseconds since 1970.
  const liDate = (url) => { const m = /(?:activity|share)[:%3A-]+(\d{15,})/i.exec(url); return m ? new Date(Number(BigInt(m[1]) >> 22n)) : null; };
  const fmt = (d) => d ? d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : "";
  const byNewest = (a, b) => (b.when || 0) - (a.when || 0);

  const li = window.DL_LINKEDIN.map((p) => ({ ...p, type: "linkedin", when: liDate(p.url) })).sort(byNewest).slice(0, SHOW_LATEST);
  const ig = window.DL_INSTAGRAM.map((p) => ({ ...p, type: "instagram", when: p.date ? new Date(p.date) : null })).sort(byNewest).slice(0, SHOW_LATEST);

  // Alternate LinkedIn / Instagram so the strip mixes both.
  const items = [];
  for (let i = 0; i < Math.max(li.length, ig.length); i++) { if (li[i]) items.push(li[i]); if (ig[i]) items.push(ig[i]); }

  const patterns = ["", " t2", " t3"];
  const card = (p, i) => p.type === "instagram"
    ? `<a class="tile${p.image ? "" : patterns[i % 3]}" href="${esc(p.url)}" target="_blank" rel="noopener"${p.image ? ` style="background-image:url('${esc(p.image)}')"` : ""}>
         <svg class="ic badge"><use href="#i-instagram"/></svg><small>${esc(p.account)}</small><span>${esc(p.text || "Instagram")}</span></a>`
    : `<a class="post" href="${esc(p.url)}" target="_blank" rel="noopener">
         <header><svg class="ic"><use href="#i-linkedin"/></svg><span>LinkedIn${p.when ? " · " + fmt(p.when) : ""}</span></header>
         <p>${esc(p.text || "New post on LinkedIn. Tap to read the full update.")}</p><footer>Read on LinkedIn →</footer></a>`;
  const html = items.map(card).join("");
  // Repeat until the strip is wide enough to loop smoothly, then duplicate for a seamless loop.
  let base = html; while ((base.match(/<a /g) || []).length < 6 && html) base += html;
  track.innerHTML = base + base.replace(/<a /g, '<a aria-hidden="true" tabindex="-1" ');
})();
