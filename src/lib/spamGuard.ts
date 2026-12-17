import "server-only";

/**
 * Cheap spam guards for the public lead form, with no paid service and no database.
 * The counters live in memory, so each server instance keeps its own: it stops floods
 * from one address, not a distributed attack. Good enough for a contact form.
 */

/** Largest request body we read. A real lead is under 1 KB. */
export const MAX_BODY_BYTES = 4096;

const WINDOW_MS = 10 * 60 * 1000;
/** Leads one IP may deliver per window. A family quoting for two people still fits. */
const MAX_PER_IP = 5;
const seenIps = new Map<string, number[]>();
/** Phones already delivered: the same one again inside the window is a double tap or a replay. */
const seenPhones = new Map<string, number>();

function prune(now: number) {
  if (seenIps.size + seenPhones.size < 2000) return;
  for (const [ip, times] of seenIps) if (times.every((t) => now - t > WINDOW_MS)) seenIps.delete(ip);
  for (const [p, t] of seenPhones) if (now - t > WINDOW_MS) seenPhones.delete(p);
}

/** Visitor IP as Vercel reports it. Falls back to one shared bucket if the header is missing. */
export function clientIp(request: Request) {
  const fwd = request.headers.get("x-forwarded-for");
  return (fwd?.split(",")[0] ?? request.headers.get("x-real-ip") ?? "unknown").trim();
}

const recentFor = (ip: string, now: number) => (seenIps.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);

/** True when this IP already delivered MAX_PER_IP leads in the window. Typos and failed sends do not count. */
export function tooMany(ip: string, now = Date.now()) {
  prune(now);
  return recentFor(ip, now).length >= MAX_PER_IP;
}

/** Call after a lead was delivered. */
export function countLead(ip: string, now = Date.now()) {
  seenIps.set(ip, [...recentFor(ip, now), now]);
}

const phoneKey = (phone: string) => phone.replace(/\D/g, "").slice(-10);

/**
 * Reserves the phone before sending, so two taps at once cannot both reach the CRM.
 * False when it was already sent (or is being sent) in the window.
 */
export function claimPhone(phone: string, now = Date.now()) {
  const key = phoneKey(phone);
  if (!key) return true;
  const last = seenPhones.get(key);
  if (last !== undefined && now - last < WINDOW_MS) return false;
  seenPhones.set(key, now);
  return true;
}

/** The send failed: free the phone so the visitor can retry. */
export function releasePhone(phone: string) {
  seenPhones.delete(phoneKey(phone));
}

/**
 * Browsers always send Origin on a fetch POST, and it matches our host. Scripts that post
 * straight to the API usually send none or a different one, so we refuse those.
 */
export function fromOurSite(request: Request) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (!origin || !host) return false;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

/** Reads the body as text, stopping at MAX_BODY_BYTES. Returns null when it is larger. */
export async function readSmallBody(request: Request) {
  const declared = Number(request.headers.get("content-length") ?? 0);
  if (declared > MAX_BODY_BYTES) return null;
  const reader = request.body?.getReader();
  if (!reader) return "";
  const chunks: Uint8Array[] = [];
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > MAX_BODY_BYTES) {
      await reader.cancel();
      return null;
    }
    chunks.push(value);
  }
  const all = new Uint8Array(size);
  let at = 0;
  for (const c of chunks) {
    all.set(c, at);
    at += c.byteLength;
  }
  return new TextDecoder().decode(all);
}
