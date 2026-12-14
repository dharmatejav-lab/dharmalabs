/* Building archive: renders entries.js with type/status filters.
   Cards show summary only; tested/stop-line detail expands in place. */
(() => {
  const entries = window.DL_ENTRIES || [];
  const cardsEl = document.getElementById("archive-cards");
  if (!cardsEl) return;
  const countEl = document.getElementById("archive-count");
  const emptyEl = document.getElementById("archive-empty");
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const TYPES = [
    ["all", "All"], ["challenge", "Challenge"], ["workbooks", "Workbooks"],
    ["agents", "Agents"], ["sessions", "Sessions & notes"], ["other", "Other"],
  ];
  const STATUSES = ["All statuses", "Live", "Shipped", "In progress", "Prototype", "Checkpoint", "Note"];
  const params = new URLSearchParams(location.search);
  let type = TYPES.some(([k]) => k === params.get("type")) ? params.get("type") : "all";
  let status = "All statuses";

  const typeCount = (k) => (k === "all" ? entries.length : entries.filter((e) => e.type === k).length);
  const statusClass = (s) => (s === "Live" || s === "Shipped" ? "live" : s === "In progress" ? "wip" : "beta");

  function renderFilters() {
    document.getElementById("type-filters").innerHTML = TYPES.map(([k, label]) =>
      `<button type="button" class="filter-btn${type === k ? " active" : ""}" data-type="${k}" aria-pressed="${type === k}">${label} (${typeCount(k)})</button>`).join("");
    document.getElementById("status-filters").innerHTML = STATUSES.map((s) =>
      `<button type="button" class="filter-btn small${status === s ? " active" : ""}" data-status="${esc(s)}" aria-pressed="${status === s}">${esc(s)}</button>`).join("");
  }

  function card(e) {
    const links = (e.links || []).map((l) => {
      const ext = /^https?:/.test(l.url) ? ' target="_blank" rel="noopener"' : "";
      return `<a href="${esc(l.url)}"${ext}>${esc(l.label)}</a>`;
    }).join("");
    const detail = e.detail
      ? `<details class="entry-detail"><summary>Tested / stop line</summary><p>${esc(e.detail)}</p></details>` : "";
    return `<article class="card" id="${esc(e.slug)}">
      <div class="card-top"><span class="mono-label">${esc(e.series)} · ${esc(e.date)}</span><span class="status ${statusClass(e.status)}">${esc(e.status)}</span></div>
      <h3>${esc(e.title)}</h3>
      <p>${esc(e.summary)}</p>
      ${detail}
      ${links ? `<span class="card-links">${links}</span>` : ""}
    </article>`;
  }

  function render() {
    renderFilters();
    const shown = entries
      .filter((e) => (type === "all" || e.type === type) && (status === "All statuses" || e.status === status))
      .sort((a, b) => b.sort - a.sort);
    cardsEl.innerHTML = shown.map(card).join("");
    countEl.textContent = `Showing ${shown.length} of ${entries.length} entries`;
    emptyEl.hidden = shown.length > 0;
    const hash = location.hash.slice(1);
    if (hash) {
      const el = document.getElementById(hash);
      if (el) { el.scrollIntoView(); const d = el.querySelector("details"); if (d) d.open = true; }
    }
  }

  document.getElementById("type-filters").addEventListener("click", (ev) => {
    const b = ev.target.closest("[data-type]"); if (!b) return;
    type = b.dataset.type; render();
  });
  document.getElementById("status-filters").addEventListener("click", (ev) => {
    const b = ev.target.closest("[data-status]"); if (!b) return;
    status = b.dataset.status; render();
  });
  document.getElementById("archive-clear").addEventListener("click", () => {
    type = "all"; status = "All statuses"; render();
  });

  render();
})();
