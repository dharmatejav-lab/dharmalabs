// TEJ: the chat agent on the Dharma Labs site.
// Shared logic for the Vercel functions in api/ and the local dev server.
//
// Guardrails live in three layers:
//   1. Request checks here (size, shape, rate limits, origin, kill switch).
//   2. The system prompt in tej-prompt.mjs (scope, facts, privacy, injection rules).
//   3. Claude's own safety handling: refusals are caught and, if a request is
//      declined, the API retries it on a fallback model (fallbacks: "default").

import Anthropic from "@anthropic-ai/sdk";
import { TEJ_SYSTEM_PROMPT } from "./tej-prompt.mjs";

export const MODEL = "claude-opus-5-5";

// The endpoint is public and every call is billed to your key, so keep these tight.
const LIMITS = {
  maxMessages: 20,          // turns per conversation (user + assistant)
  maxMessageChars: 800,     // per visitor message
  maxTotalChars: 12000,     // whole conversation sent in one request
  maxOutputTokens: 1024,    // per reply (replies are asked to stay under ~120 words)
  requestsPerMinute: 8,     // per IP, per server instance (best effort)
  requestsPerDay: 80,       // per IP, per server instance (best effort)
};

const OFFLINE_TEXT = "TEJ is taking a break right now. You can reach Dharma on LinkedIn: https://www.linkedin.com/in/dharma-teja-v-5573b61ba/";
const REFUSAL_TEXT = "Sorry, I can't help with that one. I'm happy to tell you about Dharma, his journey, 0450GARAGE or his projects.";

let client;
const getClient = () => (client ??= new Anthropic()); // reads ANTHROPIC_API_KEY

const fail = (status, error) => ({ status, body: { error } });

// ---- Rate limiting -------------------------------------------------------
// Serverless instances don't share memory, so this slows down casual abuse.
// The hard cap is a monthly spend limit on your Anthropic API key: set one.
const minuteHits = new Map();
const dayHits = new Map();
export function rateLimited(ip = "unknown") {
  const now = Date.now();
  const minute = (minuteHits.get(ip) || []).filter((t) => now - t < 60_000);
  const day = (dayHits.get(ip) || []).filter((t) => now - t < 86_400_000);
  minute.push(now); day.push(now);
  minuteHits.set(ip, minute); dayHits.set(ip, day);
  if (minuteHits.size > 5000) minuteHits.clear();
  if (dayHits.size > 5000) dayHits.clear();
  if (minute.length > LIMITS.requestsPerMinute) return "You're sending messages a little fast. Wait a moment and try again.";
  if (day.length > LIMITS.requestsPerDay) return "You've reached today's chat limit. Come back tomorrow, or reach Dharma on LinkedIn.";
  return null;
}

// Only accept requests from your own site when ALLOWED_ORIGINS is set
// (comma-separated, e.g. "https://dharmalabs.vercel.app,https://dharmalabs.dev").
function originAllowed(request) {
  const allowed = (process.env.ALLOWED_ORIGINS || "").split(",").map((s) => s.trim()).filter(Boolean);
  if (allowed.length === 0) return true;
  const origin = request.headers.get("origin");
  return !origin || allowed.includes(origin);
}

// ---- Input checks --------------------------------------------------------
function validMessages(messages) {
  if (!Array.isArray(messages) || messages.length === 0) return "Send at least one message.";
  if (messages.length > LIMITS.maxMessages) return "This chat is getting long. Start a new one to keep going.";
  let total = 0;
  for (const [i, m] of messages.entries()) {
    if (!m || typeof m.content !== "string" || !m.content.trim()) return "Each message needs some text.";
    if (m.role !== (i % 2 === 0 ? "user" : "assistant")) return "Messages must alternate visitor / TEJ, starting with the visitor.";
    if (m.role === "user" && m.content.length > LIMITS.maxMessageChars) return `Keep each message under ${LIMITS.maxMessageChars} characters.`;
    total += m.content.length;
  }
  if (total > LIMITS.maxTotalChars) return "This chat is getting long. Start a new one to keep going.";
  if (messages[messages.length - 1].role !== "user") return "The last message must be from the visitor.";
  return null;
}

// ---- Chat ----------------------------------------------------------------
export async function chat({ messages } = {}) {
  if (process.env.TEJ_ENABLED === "false") return { status: 200, body: { text: OFFLINE_TEXT } };
  const problem = validMessages(messages);
  if (problem) return fail(400, problem);

  const response = await getClient().beta.messages.create({
    model: MODEL,
    max_tokens: LIMITS.maxOutputTokens,
    // The system prompt never changes, so cache it: repeat visitors' requests read it at ~0.1x cost.
    system: [{ type: "text", text: TEJ_SYSTEM_PROMPT, cache_control: { type: "ephemeral" } }],
    messages: messages.map(({ role, content }) => ({ role, content: content.trim() })),
    output_config: { effort: "low" },          // chat: fast and cheap is fine
    betas: ["server-side-fallback-2026-07-01"],
    fallbacks: "default",                       // if a request is declined, the API retries on a fallback model
  });

  if (response.stop_reason === "refusal") return { status: 200, body: { text: REFUSAL_TEXT } };
  const text = response.content.filter((b) => b.type === "text").map((b) => b.text).join("\n").trim();
  return { status: 200, body: { text: text || REFUSAL_TEXT } };
}

export function errorResponse(err) {
  // Log the error only; never log visitors' messages.
  console.error(err?.name, err?.status, err?.message);
  if (/authentication method/i.test(err?.message)) return fail(500, "TEJ isn't set up yet: the server has no API key.");
  if (err instanceof Anthropic.AuthenticationError) return fail(500, "TEJ isn't set up correctly: the API key is invalid.");
  if (err instanceof Anthropic.RateLimitError) return fail(429, "TEJ is busy right now. Try again in a minute.");
  if (err instanceof Anthropic.BadRequestError) return fail(400, "TEJ couldn't read that message. Try rephrasing it.");
  if (err instanceof Anthropic.APIError) return fail(502, "TEJ couldn't reach its brain just now. Try again.");
  if (err instanceof SyntaxError) return fail(400, "That request wasn't valid.");
  return fail(500, "Something went wrong. Try again.");
}

// Runs a handler for a Web-standard Request (Vercel functions).
export async function handle(request, handler) {
  try {
    if (!originAllowed(request)) return Response.json({ error: "Not allowed." }, { status: 403 });
    const ip = (request.headers.get("x-forwarded-for") || "").split(",")[0].trim();
    const limited = rateLimited(ip);
    if (limited) return Response.json({ error: limited }, { status: 429 });
    const length = Number(request.headers.get("content-length") || 0);
    if (length > 64_000) return Response.json({ error: "That request is too large." }, { status: 413 });
    const body = request.method === "POST" ? await request.json() : {};
    const { status, body: out } = await handler(body);
    return Response.json(out, { status, headers: { "cache-control": "no-store" } });
  } catch (err) {
    const { status, body } = errorResponse(err);
    return Response.json(body, { status });
  }
}
