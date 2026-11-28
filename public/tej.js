/*
  TEJ chat widget. Talks to /api/chat (see api/chat.mjs and lib/tej.mjs).
  The conversation lives only in this page's memory: nothing is stored.
*/
(function () {
  const log = document.getElementById("tej-log");
  const form = document.getElementById("tej-form");
  const input = document.getElementById("tej-input");
  const chips = document.getElementById("tej-chips");
  const reset = document.getElementById("tej-reset");
  if (!log || !form) return;

  const MAX_TURNS = 20;          // matches the server limit
  const MAX_CHARS = 800;
  const greeting = log.innerHTML;
  let history = [];               // [{ role: "user" | "assistant", content }]
  let busy = false;

  const esc = (s) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  // Escape everything, then turn plain https links and **bold** into markup.
  const format = (text) => esc(text)
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/https:\/\/[^\s<)]+[^\s<).,!?]/g, (url) => `<a href="${url}" target="_blank" rel="noopener nofollow">${url.replace(/^https:\/\/(www\.)?/, "")}</a>`)
    .split(/\n{2,}/).map((p) => `<p>${p.replace(/\n/g, "<br>")}</p>`).join("");

  function add(role, text, extra = "") {
    const div = document.createElement("div");
    div.className = `msg ${role === "user" ? "me" : "bot"} ${extra}`.trim();
    div.innerHTML = role === "user" ? `<p>${esc(text)}</p>` : format(text);
    log.appendChild(div);
    log.scrollTop = log.scrollHeight;
    return div;
  }

  async function send(text) {
    text = text.trim().slice(0, MAX_CHARS);
    if (!text || busy) return;
    if (history.length >= MAX_TURNS) {
      add("assistant", "This chat is getting long. Tap \"New chat\" to start fresh.", "note");
      return;
    }
    busy = true; form.classList.add("busy"); chips.hidden = true;
    add("user", text);
    history.push({ role: "user", content: text });
    input.value = ""; autosize();
    const typing = add("assistant", "", "typing");
    typing.innerHTML = "<span></span><span></span><span></span>";

    try {
      const r = await fetch("/api/chat", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ messages: history }),
      });
      const data = await r.json().catch(() => ({}));
      typing.remove();
      if (!r.ok || !data.text) {
        history.pop(); // let the visitor try the same message again
        add("assistant", data.error || "TEJ couldn't answer just now. Try again in a moment.", "note");
      } else {
        history.push({ role: "assistant", content: data.text });
        add("assistant", data.text);
      }
    } catch {
      typing.remove(); history.pop();
      add("assistant", "TEJ is offline here. It answers on the live site; meanwhile you can reach Dharma on LinkedIn: https://www.linkedin.com/in/dharma-teja-v-5573b61ba/", "note");
    } finally {
      busy = false; form.classList.remove("busy"); input.focus({ preventScroll: true });
    }
  }

  function autosize() { input.style.height = "auto"; input.style.height = Math.min(input.scrollHeight, 140) + "px"; }

  form.addEventListener("submit", (e) => { e.preventDefault(); send(input.value); });
  input.addEventListener("input", autosize);
  input.addEventListener("keydown", (e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(input.value); } });
  chips.addEventListener("click", (e) => { if (e.target.tagName === "BUTTON") send(e.target.textContent); });
  reset.addEventListener("click", () => { if (busy) return; history = []; log.innerHTML = greeting; chips.hidden = false; input.value = ""; autosize(); });
})();
