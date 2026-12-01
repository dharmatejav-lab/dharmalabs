// Enquiry form: sends each enquiry to dharmalabs.contact@gmail.com through Web3Forms
// (https://web3forms.com), which answers in a second or two. No server code needed.
// The access key is not a secret: Web3Forms only ever delivers to the inbox it
// was created for, so it is safe in the page source.
(() => {
  const ENDPOINT = "https://api.web3forms.com/submit";
  const ACCESS_KEY = "d85588a6-e842-4baa-905c-0a1c5c6cbba4";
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
      access_key: ACCESS_KEY,
      subject: `New Dharma Labs enquiry: ${d.service} from ${d.name}`,
      from_name: "Dharma Labs website",
      replyto: d.email,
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
      say("Thanks! Your enquiry is in. I'll get back to you by email soon.", "ok");
    } catch (err) {
      console.error("Enquiry failed:", err);
      say("Sorry, that didn't send. Please email dharmalabs.contact@gmail.com directly.", "err");
    } finally {
      form.classList.remove("busy");
    }
  });
})();
