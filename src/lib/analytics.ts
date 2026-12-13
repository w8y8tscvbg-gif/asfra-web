/**
 * Measurement, in one place.
 *
 * What the site sends to Meta: a page view, a "Lead" when a form is actually delivered, a
 * "Contact" when someone taps a WhatsApp link, and for Piloto Automático an "InitiateCheckout"
 * when a plan is tapped and a "Purchase" when that visitor comes back paid. Nothing else is
 * tracked, and nothing is sent outside production — so local development and preview deploys
 * stay clean.
 *
 * Why it matters: without a Lead event Meta cannot optimize a campaign toward people who
 * sign up, only toward people who click. That is the difference between ads that find
 * agencies and ads that burn budget.
 */

type Fbq = ((...args: unknown[]) => void) & { queue?: unknown[] };

declare global {
  interface Window {
    fbq?: Fbq;
  }
}

/**
 * The pixel id is public — it ships in the HTML of every page served, so there is nothing to
 * hide. It lives here, for production only, so measurement does not depend on a dashboard
 * variable that can be lost on a project move. The env var still wins when set.
 */
const PIXEL_ID_PRODUCCION = "2178302582773226";

export const PIXEL_ID =
  process.env.NEXT_PUBLIC_META_PIXEL_ID ||
  (process.env.NEXT_PUBLIC_VERCEL_ENV === "production" ? PIXEL_ID_PRODUCCION : "");

/** Which form produced the lead, so campaigns can be read apart in Events Manager. */
export type LeadSource = "cotizacion" | "agencia" | "piloto-automatico";

export function trackLead(source: LeadSource, params: Record<string, string> = {}) {
  if (!PIXEL_ID || typeof window === "undefined" || !window.fbq) return;
  window.fbq("track", "Lead", { content_category: source, ...params });
}

/** Remembers the tapped plan while the visitor is on Stripe, so the sale can be reported on return. */
const CHECKOUT_KEY = "asfra-checkout";
const CHECKOUT_TTL = 24 * 60 * 60 * 1000;

/** A visitor tapped a Piloto Automático plan and is leaving for the payment page. */
export function trackCheckout(plan: string, value: number) {
  if (!PIXEL_ID || typeof window === "undefined") return;
  try {
    localStorage.setItem(CHECKOUT_KEY, JSON.stringify({ plan, value, at: Date.now() }));
  } catch {} // storage blocked: the sale still happens, it just is not reported
  window.fbq?.("track", "InitiateCheckout", { content_name: plan, value, currency: "USD" });
}

/**
 * The visitor is on the page Stripe opens after a payment. Only counts when they tapped a plan here in the
 * last 24 h, and only once: opening that page directly, or reloading it, reports nothing.
 * Returns false when the pixel has not loaded yet, so the caller can try again.
 */
export function trackPurchase(): boolean {
  if (!PIXEL_ID) return true;
  if (!window.fbq) return false;
  try {
    const saved = localStorage.getItem(CHECKOUT_KEY);
    if (!saved) return true;
    localStorage.removeItem(CHECKOUT_KEY);
    const { plan, value, at } = JSON.parse(saved);
    if (Date.now() - at < CHECKOUT_TTL) window.fbq("track", "Purchase", { content_name: plan, value, currency: "USD" });
  } catch {}
  return true;
}

/** Someone tapped a WhatsApp link. `page` is the path they were on; the message itself is never sent. */
export function trackWhatsApp(page: string) {
  if (!PIXEL_ID || typeof window === "undefined" || !window.fbq) return;
  window.fbq("track", "Contact", { content_category: "whatsapp", content_name: page });
}

export function trackPageView() {
  if (!PIXEL_ID || typeof window === "undefined" || !window.fbq) return;
  window.fbq("track", "PageView");
}
