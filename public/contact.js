// Enquiry form: sends each enquiry to Dharma's inbox through Web3Forms
// (https://web3forms.com), the same pattern as before. It emails Dharma
// only; nothing is auto-sent to the enquirer. Any reply is drafted for
// Dharma's approval first. The access key is not a secret: Web3Forms
// only ever delivers to the inbox it was created for.
(() => {
  const ENDPOINT = "https://api.web3forms.com/submit";
  const ACCESS_KEY = "d85588a6-e842-4baa-905c-0a1c5c6cbba4";
  const form = document.getElementById("enquiry-form");
  if (!form) return;
  const status = document.getElementById("enquiry-status");
  const say = (msg, kind) => { status.textContent = msg; status.className = "enquiry-status " + (kind || ""); };
  const validContact = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || v.replace(/[^\d]/g, "").length >= 7;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    form.querySelectorAll(".invalid").forEach((el) => el.classList.remove("invalid"));
    const d = Object.fromEntries(new FormData(form));
    const bad = [];
    if (!String(d.name || "").trim()) bad.push(form.elements.name);
    if (!validContact(String(d.contact || "").trim())) bad.push(form.elements.contact);
    if (!String(d.task || "").trim()) bad.push(form.elements.task);
    if (bad.length) {
      bad.forEach((el) => el.classList.add("invalid"));
      bad[0].focus();
      return say("Please add your name, a valid email or WhatsApp number, and the task you want handled. Nothing was sent.", "err");
    }
    if (d._honey) return say("Thanks! Your enquiry is on its way.", "ok"); // bot

    const payload = {
      access_key: ACCESS_KEY,
      subject: `New Dharma Labs enquiry: ${d.service || "General"} from ${d.name}`,
      from_name: "Dharma Labs website",
      replyto: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.contact.trim()) ? d.contact.trim() : undefined,
      Name: d.name,
      Business: d.business || "-",
      Contact: d.contact,
      Service: d.service || "-",
      Task: d.task,
      "Handled today": d.today || "-",
      Page: location.href,
    };

    form.classList.add("busy");
    say("Sending…");
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });
      const out = await res.json().catch(() => ({}));
      if (!res.ok || out.success !== true) throw new Error(out.message || res.status);
      form.reset();
      say("Thanks! Your enquiry is in. I'll read it myself and reply — nothing is auto-sent. [CONFIRM response-time wording]", "ok");
    } catch (err) {
      console.error("Enquiry failed:", err);
      say("Sorry, that didn't send. Please try again, or message me on LinkedIn.", "err");
    } finally {
      form.classList.remove("busy");
    }
  });
})();
