// Diagnostics with no imports: if this works but /api/chat fails, the problem
// is loading lib/tej.mjs or its dependencies.
export async function GET() {
  const out = { ok: true, node: process.version, hasApiKey: Boolean(process.env.ANTHROPIC_API_KEY), tejEnabled: process.env.TEJ_ENABLED !== "false" };
  try {
    await import("../lib/tej.mjs");
    out.tejLoads = true;
  } catch (err) {
    out.tejLoads = false;
    out.loadError = String(err?.stack || err).split("\n").slice(0, 4).join("\n");
  }
  return Response.json(out);
}
