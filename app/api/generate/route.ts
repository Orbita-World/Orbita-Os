import { parseSite } from "../../../lib/site";

const hits: number[] = [];
const fail = (error: string, status: number) => Response.json({ error }, { status });
const SYSTEM = `You design websites. Reply with JSON only: {"name":string,"accent":"#rrggbb","sections":[...]}. accent must be dark enough for white text. Each section is {"type":"hero"|"text"|"contact","title":string,"body":string} or {"type":"cards","title":string,"items":[string]}. Use 3 to 8 sections, hero first, contact last. Never invent phone numbers, prices, reviews or statistics. Write in the user's language. When changing a site, keep what was not asked to change.`;

export async function POST(req: Request) {
  const key = process.env.AI_API_KEY;
  if (!key) return fail("AI is not connected yet. Add your key to .env.local and restart.", 503);
  const body = await req.json().catch(() => null);
  const prompt = typeof body?.prompt === "string" ? body.prompt.trim() : "";
  if (!prompt || prompt.length > 1500) return fail("Write between 1 and 1500 characters.", 400);
  const now = Date.now();
  while (hits[0] < now - 60000) hits.shift();
  if (hits.length >= 5) return fail("Too many requests. Wait a minute.", 429);
  hits.push(now);
  const current = body.site ? parseSite(body.site) : null;
  const base = process.env.AI_BASE_URL || "https://generativelanguage.googleapis.com/v1beta/openai";
  try {
    const r = await fetch(`${base}/chat/completions`, {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      signal: AbortSignal.timeout(60000),
      body: JSON.stringify({
        model: process.env.AI_MODEL || "gemini-3.8-flash",
        response_format: { type: "json_object" },
        messages: [
          { role: "system", content: SYSTEM },
          { role: "user", content: current ? `Current site: ${JSON.stringify(current)}\nChange: ${prompt}` : `Create a website: ${prompt}` },
        ],
      }),
    });
    if (!r.ok) return fail(`AI service error ${r.status}. Check your key, model name and usage limit.`, 502);
    const site = parseSite(JSON.parse((await r.json()).choices[0].message.content));
    return site ? Response.json({ site }) : fail("The AI reply was not a usable website. Try again.", 502);
  } catch {
    return fail("The AI request failed. Try again.", 502);
  }
}
