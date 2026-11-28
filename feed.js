/*
  Dharma Labs: social feed shown in the auto-scrolling strip.
  To update: add your newest post at the top of the list, and delete old ones.
    type:    "linkedin" or "instagram"
    account: shown on the card, e.g. "@0450garage"
    text:    a short excerpt (LinkedIn) or caption (Instagram)
    image:   optional; for Instagram, put a photo in assets/feed/ and give its path
    url:     link to the post itself (or the profile until you have one)
*/
const LINKEDIN = "https://www.linkedin.com/in/YOUR_LINKEDIN";
const IG_ME = "https://www.instagram.com/dharma_vinnakota/";
const IG_GARAGE = "https://www.instagram.com/0450garage/";

window.DL_FEED = [
  { type: "linkedin",  account: "LinkedIn",          text: "The job ended. The journey didn't. Welcome to Dharma Labs.", url: LINKEDIN },
  { type: "instagram", account: "@0450garage",       text: "0450GARAGE",          image: "", url: IG_GARAGE },
  { type: "linkedin",  account: "LinkedIn",          text: "Day 0 of the 0450GARAGE AI challenge: building a restoration advisor.", url: LINKEDIN },
  { type: "instagram", account: "@dharma_vinnakota", text: "Building in public", image: "", url: IG_ME },
  { type: "linkedin",  account: "LinkedIn",          text: "December 19, 2025: the day one chapter ended and this one started.", url: LINKEDIN },
  { type: "instagram", account: "@0450garage",       text: "In the garage",       image: "", url: IG_GARAGE },
];

(function renderFeed() {
  const track = document.getElementById("feed-track");
  if (!track) return;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const patterns = ["", " t2", " t3"];
  const card = (p, i) => p.type === "instagram"
    ? `<a class="tile${p.image ? "" : patterns[i % 3]}" href="${esc(p.url)}" target="_blank" rel="noopener"${p.image ? ` style="background-image:url('${esc(p.image)}')"` : ""}>
         <svg class="ic badge"><use href="#i-instagram"/></svg><small>${esc(p.account)}</small><span>${esc(p.text)}</span></a>`
    : `<a class="post" href="${esc(p.url)}" target="_blank" rel="noopener">
         <header><svg class="ic"><use href="#i-linkedin"/></svg><span>${esc(p.account)}</span></header><p>${esc(p.text)}</p><footer>Read on LinkedIn →</footer></a>`;
  const html = window.DL_FEED.map(card).join("");
  track.innerHTML = html + html.replace(/<a /g, '<a aria-hidden="true" tabindex="-1" '); // duplicate for a seamless loop
})();
