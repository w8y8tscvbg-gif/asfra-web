import { leadSchema } from "@/lib/leads";
import { claimPhone, clientIp, countLead, fromOurSite, readSmallBody, releasePhone, tooMany } from "@/lib/spamGuard";
import { submitLead } from "@/lib/submitLead";

export async function POST(request: Request) {
  // Only our own pages may post here; scripts hitting the API directly are refused.
  if (!fromOurSite(request)) return Response.json({ ok: false, error: "forbidden" }, { status: 403 });

  const raw = await readSmallBody(request);
  if (raw === null) return Response.json({ ok: false, error: "too_large" }, { status: 413 });

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return Response.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  // Honeypot: bots fill the hidden "website" field. Pretend success and drop it.
  if (body && typeof body === "object" && "website" in body && (body as { website?: string }).website) {
    return Response.json({ ok: true });
  }

  const parsed = leadSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json({ ok: false, error: "invalid", issues: parsed.error.issues.map((i) => i.path.join(".")) }, { status: 422 });
  }

  const ip = clientIp(request);
  if (tooMany(ip)) {
    return Response.json({ ok: false, error: "rate_limited" }, { status: 429, headers: { "retry-after": "600" } });
  }

  // The same phone again within minutes: the first one already reached the CRM. Answer ok, send nothing.
  const phone = parsed.data.type === "quote" ? parsed.data.phone : parsed.data.whatsapp;
  if (!claimPhone(phone)) return Response.json({ ok: true });

  const result = await submitLead(parsed.data);
  if (!result.ok) {
    releasePhone(phone);
    return Response.json({ ok: false, error: result.reason }, { status: 503 });
  }
  countLead(ip);
  return Response.json({ ok: true });
}
