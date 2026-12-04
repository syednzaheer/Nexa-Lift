import { NextResponse } from "next/server";

const attempts = new Map<string, { count: number; window: number }>();

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (origin) { try { if (new URL(origin).host !== (request.headers.get("host") ?? new URL(request.url).host)) return NextResponse.json({ error: "Invalid request origin." }, { status: 403 }); } catch { return NextResponse.json({ error: "Invalid request origin." }, { status: 403 }); } }
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  const now = Date.now(); const recent = attempts.get(ip);
  if (attempts.size > 5_000) for (const [key, value] of attempts) if (now - value.window > 60_000) attempts.delete(key);
  if (recent && now - recent.window < 60_000 && recent.count >= 5) return NextResponse.json({ error: "Please wait a minute before sending another enquiry." }, { status: 429 });
  attempts.set(ip, recent && now - recent.window < 60_000 ? { count: recent.count + 1, window: recent.window } : { count: 1, window: now });
  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.includes("application/x-www-form-urlencoded") && !contentType.includes("multipart/form-data")) return NextResponse.json({ error: "Unsupported content type." }, { status: 415 });
  const length = Number(request.headers.get("content-length") ?? 0);
  if (length > 16_000) return NextResponse.json({ error: "Request too large." }, { status: 413 });
  if (!request.body) return NextResponse.json({ error: "Request body is required." }, { status: 400 });
  const reader = request.body.getReader();
  const chunks: Uint8Array[] = []; let size = 0;
  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > 16_000) { await reader.cancel(); return NextResponse.json({ error: "Request too large." }, { status: 413 }); }
    chunks.push(value);
  }
  const body = new Uint8Array(size); let offset = 0;
  for (const chunk of chunks) { body.set(chunk, offset); offset += chunk.byteLength; }
  let form: FormData;
  try { form = await new Request(request.url, { method: "POST", headers: request.headers, body }).formData(); }
  catch { return NextResponse.json({ error: "Please submit a valid form." }, { status: 400 }); }
  if (String(form.get("website") ?? "").trim()) return NextResponse.json({ ok: true });
  const name = String(form.get("name") ?? "").trim();
  const email = String(form.get("email") ?? "").trim();
  const message = String(form.get("message") ?? "").trim();
  if (name.length < 2 || name.length > 120 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254 || message.length < 10 || message.length > 3000) return NextResponse.json({ error: "Please check the required fields and try again." }, { status: 400 });
  // Fail closed until an approved server-side delivery destination is configured.
  const deliveryUrl = process.env.ENQUIRY_DELIVERY_URL;
  const token = process.env.ENQUIRY_DELIVERY_TOKEN;
  if (!deliveryUrl || !token) return NextResponse.json({ error: "Enquiry delivery is not configured yet. Please contact NexaLift through its verified business channel." }, { status: 503 });
  let destination: URL;
  try { destination = new URL(deliveryUrl); } catch { return NextResponse.json({ error: "Enquiry delivery is not configured correctly." }, { status: 503 }); }
  if (destination.protocol !== "https:" && destination.hostname !== "localhost") return NextResponse.json({ error: "Enquiry delivery is not configured securely." }, { status: 503 });
  const payload = { name, email, company: String(form.get("company") ?? "").trim().slice(0, 120), stage: String(form.get("stage") ?? "").slice(0, 80), area: String(form.get("area") ?? "").slice(0, 100), message };
  try {
    const delivery = await fetch(destination, { method: "POST", headers: { "content-type": "application/json", authorization: `Bearer ${token}` }, body: JSON.stringify(payload), signal: AbortSignal.timeout(8000), cache: "no-store" });
    if (!delivery.ok) return NextResponse.json({ error: "We could not send your enquiry right now. Please try again later." }, { status: 502 });
    return NextResponse.json({ ok: true });
  } catch { return NextResponse.json({ error: "We could not reach the enquiry service. Please try again later." }, { status: 502 }); }
}
