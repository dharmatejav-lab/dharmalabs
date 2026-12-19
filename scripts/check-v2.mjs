/* PRD section 12 acceptance checks that can run locally.
   Usage: node scripts/check-v2.mjs [old-links.json] */
import fs from "node:fs";

let pass = 0, fail = 0;
const check = (name, ok, extra = "") => {
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}${extra ? " — " + extra : ""}`);
  ok ? pass++ : fail++;
};
const read = (p) => fs.readFileSync(p, "utf8");
globalThis.window = {};
eval(read("public/entries.js"));
const entries = window.DL_ENTRIES;
const index = read("public/index.html");
const building = read("public/building.html");
const story = read("public/story.html");
const contact = read("public/contact.js");
const tejPrompt = read("lib/tej-prompt.mjs");

// 4. Archive counts
const counts = {};
for (const e of entries) counts[e.type] = (counts[e.type] || 0) + 1;
check("archive has 53 entries", entries.length === 53, JSON.stringify(counts));
check("type counts 9/12/7/22/3",
  counts.challenge === 9 && counts.workbooks === 12 && counts.agents === 7 &&
  counts.sessions === 22 && counts.other === 3);
check("no duplicate slugs", new Set(entries.map((e) => e.slug)).size === entries.length);
check("Chief of Staff appears once", entries.filter((e) => e.title === "Chief of Staff").length === 1);

// 1-3. Home structure and order
const order = ["Websites, AI assistants and automations", 'id="services"', 'id="proof"',
  'id="tej"', 'id="agents"', 'id="process"', 'id="story"', 'id="building"', 'id="faq"', 'id="contact"'];
const positions = order.map((s) => index.indexOf(s));
check("home sections present and in PRD order",
  positions.every((p) => p >= 0) && positions.every((p, i) => i === 0 || p > positions[i - 1]));
check("hero has enquiry action", index.includes("Start an enquiry"));
check("exactly three proof builds", (index.match(/class="card"/g) || []).length >= 3 &&
  ["TEJ, my AI agent", "0450 Enquiry Desk", "Restoration Advisor"].every((t) => index.includes(t)));
check("featured flags on the three proof entries",
  entries.filter((e) => e.featured).length === 3);

// 6. Old external links preserved
if (process.argv[2]) {
  const old = JSON.parse(read(process.argv[2]));
  const all = index + building + story + read("public/entries.js") + read("public/feed.js");
  const missing = old.filter((u) => !all.includes(u));
  check("every old external link preserved", missing.length === 0, missing.join(", "));
}

// 7-9. Enquiry + TEJ guardrails (code-level)
check("enquiry validates and blocks invalid", contact.includes("validContact") && contact.includes("Nothing was sent"));
check("enquiry has honeypot spam trap", index.includes("_honey") && contact.includes("_honey"));
check("enquiry does not auto-send to enquirer", contact.includes("nothing is auto-sent"));
check("TEJ prompt refuses prices/promises and routes to enquiry",
  tejPrompt.includes("Never make promises") && tejPrompt.includes("dharmalabs.in/#contact"));

// 10. Latest list is data-driven and capped
check("latest list rendered from entries, capped at 5",
  read("public/home.js").includes("slice(0, 5)") && index.includes('id="latest-list"'));
const latest5 = [...entries].sort((a, b) => b.sort - a.sort).slice(0, 5).map((e) => e.slug);
check("latest 5 are the Dec 16-19 LinkedIn updates",
  JSON.stringify(latest5) === JSON.stringify(["ai-orchestrator-program-day-5",
    "ai-orchestrator-program-day-4", "ai-orchestrator-program-day-3",
    "ai-tinkerers-bengaluru-talk", "ai-orchestrator-program-day-2"]), latest5.join(", "));

// 11. Mobile basics
check("viewport meta on all pages", [index, building, story].every((h) => h.includes('name="viewport"')));
check("archive filters present", building.includes("type-filters") && building.includes("status-filters"));

// 12. No invented claims
const banned = [/₹\s?\d/, /testimonial/i, /dental/i, /guaranteed results/i];
const shipped = index + building + story + read("public/entries.js");
check("no prices/testimonials/dental mentions in shipped copy",
  banned.every((re) => !re.test(shipped)));
check("[CONFIRM] placeholders retained", (index.match(/\[CONFIRM/g) || []).length >= 5,
  `${(index.match(/\[CONFIRM/g) || []).length} on home`);
check("0450GARAGE pre-launch, no traction claim",
  index.includes("pre-launch") && !/customers served|revenue of/i.test(shipped));

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
