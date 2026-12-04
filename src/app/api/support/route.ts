import { NextResponse } from "next/server";

const attempts = new Map<string, { count: number; window: number }>();
export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (origin) { try { if (new URL(origin).host !== (request.headers.get("host") ?? new URL(request.url).host)) return NextResponse.json({ error: "Invalid request origin." }, { status: 403 }); } catch { return NextResponse.json({ error: "Invalid request origin." }, { status: 403 }); } }
  if (!request.headers.get("content-type")?.includes("multipart/form-data")) return NextResponse.json({ error: "Unsupported content type." }, { status: 415 });
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown"; const now = Date.now(); const prior = attempts.get(ip);
  if (prior && now - prior.window < 60_000 && prior.count >= 5) return NextResponse.json({ error: "Please wait a minute before sending another message." }, { status: 429 });
  if (attempts.size > 5_000) for (const [key, value] of attempts) if (now - value.window > 60_000) attempts.delete(key);
  attempts.set(ip, prior && now - prior.window < 60_000 ? { count: prior.count + 1, window: prior.window } : { count: 1, window: now });
  const length = Number(request.headers.get("content-length") ?? 0); if (length > 16_000) return NextResponse.json({ error: "Request too large." }, { status: 413 });
  if (!request.body) return NextResponse.json({ error: "Request body is required." }, { status: 400 });
  const reader = request.body.getReader(); const chunks: Uint8Array[] = []; let size = 0;
  while (true) { const { value, done } = await reader.read(); if (done) break; size += value.byteLength; if (size > 16_000) { await reader.cancel(); return NextResponse.json({ error: "Request too large." }, { status: 413 }); } chunks.push(value); }
  const body = new Uint8Array(size); let offset = 0; for (const chunk of chunks) { body.set(chunk, offset); offset += chunk.byteLength; }
  let form: FormData; try { form = await new Request(request.url, { method: "POST", headers: request.headers, body }).formData(); } catch { return NextResponse.json({ error: "Please submit a valid form." }, { status: 400 }); }
  if (String(form.get("website") ?? "").trim()) return NextResponse.json({ ok: true });
  const kind = String(form.get("kind") ?? "").trim(); const name = String(form.get("name") ?? "").trim(); const email = String(form.get("email") ?? "").trim(); const message = String(form.get("message") ?? "").trim(); const type = String(form.get("type") ?? "").trim();
  if (name.length < 2 || name.length > 120 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254 || message.length < 10 || message.length > 3000 || !["request", "feedback", "complaint"].includes(kind) || (kind !== "feedback" && !type)) return NextResponse.json({ error: "Please check the required fields and try again." }, { status: 400 });
  const url = process.env.SUPPORT_DELIVERY_URL; const token = process.env.SUPPORT_DELIVERY_TOKEN;
  if (!url || !token) return NextResponse.json({ error: "The support channel is not configured yet. Your message has not been sent." }, { status: 503 });
  let destination: URL; try { destination = new URL(url); } catch { return NextResponse.json({ error: "The support channel is not configured correctly." }, { status: 503 }); }
  if (destination.protocol !== "https:" && destination.hostname !== "localhost") return NextResponse.json({ error: "The support channel is not configured securely." }, { status: 503 });
  const payload = { kind, name, email, company: String(form.get("company") ?? "").trim().slice(0,120), type: type.slice(0,100), project: String(form.get("project") ?? "").slice(0,160), message };
  try { const response = await fetch(destination, { method: "POST", headers: { "content-type": "application/json", authorization: `Bearer ${token}` }, body: JSON.stringify(payload), signal: AbortSignal.timeout(8000), cache: "no-store" }); if (!response.ok) return NextResponse.json({ error: "We could not send your message right now. Please try again later." }, { status: 502 }); return NextResponse.json({ ok: true }); }
  catch { return NextResponse.json({ error: "We could not reach the support channel. Please try again later." }, { status: 502 }); }
}
