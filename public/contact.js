// Enquiry form: sends each enquiry to dharmalabs.contact@gmail.com through FormSubmit
// (https://formsubmit.co). No keys or server code needed. The endpoint uses
// FormSubmit's alias for that inbox, so the address isn't in the page source.
// FormSubmit activates each site address once: the first enquiry from a new
// domain sends an "Activate Form" email to the inbox, which must be clicked.
(() => {
  const ENDPOINT = "https://formsubmit.co/ajax/483e24c146176144bea82ef72c840835";
  const form = document.getElementById("enquiry-form");
  if (!form) return;
  const status = document.getElementById("enquiry-status");
  const say = (msg, kind) => { status.textContent = msg; status.className = "enquiry-status " + (kind || ""); };

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    form.querySelectorAll(".invalid").forEach((el) => el.classList.remove("invalid"));
    const bad = [...form.querySelectorAll("[required]")].filter((el) => !el.checkValidity());
    if (bad.length) {
      bad.forEach((el) => el.classList.add("invalid"));
      bad[0].focus();
      return say("Please fill in your name, a valid email, what you need, and a short message.", "err");
    }
    const d = Object.fromEntries(new FormData(form));
    if (d._honey) return say("Thanks! Your enquiry is on its way.", "ok"); // bot

    const payload = {
      _subject: `New Dharma Labs enquiry: ${d.service} from ${d.name}`,
      _template: "table",
      _captcha: "false",
      _replyto: d.email,
      Name: d.name,
      Email: d.email,
      Phone: d.phone || "-",
      Business: d.business || "-",
      Service: d.service,
      Budget: d.budget || "Not sure yet",
      Timeline: d.timeline || "Flexible",
      Message: d.message,
      Page: location.href,
    };

    form.classList.add("busy");
    say("Sending… this can take up to a minute, please keep this page open.");
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });
      const out = await res.json().catch(() => ({}));
      if (!res.ok || String(out.success) !== "true") throw new Error(out.message || res.status);
      form.reset();
      say("Thanks! Your enquiry is in. I'll get back to you by email soon.", "ok");
    } catch (err) {
      console.error("Enquiry failed:", err);
      say("Sorry, that didn't send. Please email dharmalabs.contact@gmail.com directly.", "err");
    } finally {
      form.classList.remove("busy");
    }
  });
})();
