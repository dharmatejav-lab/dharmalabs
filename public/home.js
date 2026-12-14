/* Home "Latest from the lab": newest entries from entries.js, capped at 5.
   Adding an entry to entries.js updates this list with no home page edit. */
(() => {
  const list = document.getElementById("latest-list");
  if (!list || !window.DL_ENTRIES) return;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const latest = [...window.DL_ENTRIES].sort((a, b) => b.sort - a.sort).slice(0, 5);
  list.innerHTML = latest.map((e) => {
    const post = (e.links || []).find((l) => /^https?:/.test(l.url));
    const href = post ? post.url : `building.html#${e.slug}`;
    const ext = post ? ' target="_blank" rel="noopener"' : "";
    return `<li><time class="mono-label">${esc(e.date)}</time><a href="${esc(href)}"${ext}>${esc(e.series)}: ${esc(e.title)}</a><span class="arrow">→</span></li>`;
  }).join("");
})();
