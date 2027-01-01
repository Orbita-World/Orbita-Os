import { parseSite } from "../../../lib/site";

const hits: number[] = [];
const fail = (error: string, status: number) => Response.json({ error }, { status });
const SYSTEM = `You design websites. Reply with JSON only: {"name":string,"accent":"#rrggbb","sections":[...]}. accent must be dark enough for white text. Each section is {"type":"hero"|"text"|"contact","title":string,"body":string} or {"type":"cards","title":string,"items":[string]}. Use 3 to 8 sections, hero first, contact last. Never invent phone numbers, prices, reviews or statistics. Write in the user's language. When changing a site, keep what was not asked to change.`;

// Claude when ANTHROPIC_API_KEY is set (paid), otherwise the OpenAI-style service (Gemini by default).
async function ask(user: string) {
  const claude = process.env.ANTHROPIC_API_KEY;
  const url = claude
    ? `${process.env.CLAUDE_BASE_URL || "https://api.anthropic.com"}/v1/messages`
    : `${process.env.AI_BASE_URL || "https://generativelanguage.googleapis.com/v1beta/openai"}/chat/completions`;
  const auth: Record<string, string> = claude
    ? { "x-api-key": claude, "anthropic-version": "2023-06-01" }
    : { Authorization: `Bearer ${process.env.AI_API_KEY}` };
  const r = await fetch(url, {
    method: "POST",
    headers: { ...auth, "Content-Type": "application/json" },
    signal: AbortSignal.timeout(180000),
    body: JSON.stringify(claude
      ? { model: process.env.CLAUDE_MODEL || "claude-fable-5-2", max_tokens: 8000, system: SYSTEM, messages: [{ role: "user", content: user }] }
      : { model: process.env.AI_MODEL || "gemini-3.8-flash", response_format: { type: "json_object" }, messages: [{ role: "system", content: SYSTEM }, { role: "user", content: user }] }),
  });
  if (!r.ok) return { status: r.status, text: "" };
  const d = await r.json();
  const text: string = claude
    ? d.content.filter((b: { type: string }) => b.type === "text").map((b: { text: string }) => b.text).join("")
    : d.choices[0].message.content;
  return { status: 200, text: text.slice(text.indexOf("{"), text.lastIndexOf("}") + 1) };
}

export async function POST(req: Request) {
  const key = process.env.ANTHROPIC_API_KEY || process.env.AI_API_KEY;
  if (!key) return fail("AI is not connected yet. Add your key to .env.local and restart.", 503);
  const body = await req.json().catch(() => null);
  const prompt = typeof body?.prompt === "string" ? body.prompt.trim() : "";
  if (!prompt || prompt.length > 1500) return fail("Write between 1 and 1500 characters.", 400);
  const now = Date.now();
  while (hits[0] < now - 60000) hits.shift();
  if (hits.length >= 5) return fail("Too many requests. Wait a minute.", 429);
  hits.push(now);
  const current = body.site ? parseSite(body.site) : null;
  try {
    const reply = await ask(current ? `Current site: ${JSON.stringify(current)}\nChange: ${prompt}` : `Create a website: ${prompt}`);
    if (reply.status !== 200) return fail(`AI service error ${reply.status}. Check your key, model name, credit or usage limit.`, 502);
    const site = parseSite(JSON.parse(reply.text));
    return site ? Response.json({ site }) : fail("The AI reply was not a usable website. Try again.", 502);
  } catch {
    return fail("The AI request failed. Try again.", 502);
  }
}
