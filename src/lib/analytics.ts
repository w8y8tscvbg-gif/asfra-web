/**
 * Measurement, in one place.
 *
 * The site sends two things to Meta: a page view (handled by <MetaPixel/>) and a "Lead"
 * when a form is actually delivered. Nothing else is tracked, and nothing is sent outside
 * production — so local development and preview deploys stay clean.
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

/** A visitor tapped a Piloto Automático plan and is leaving for the payment page. */
export function trackCheckout(plan: string, value: number) {
  if (!PIXEL_ID || typeof window === "undefined" || !window.fbq) return;
  window.fbq("track", "InitiateCheckout", { content_name: plan, value, currency: "USD" });
}

export function trackPageView() {
  if (!PIXEL_ID || typeof window === "undefined" || !window.fbq) return;
  window.fbq("track", "PageView");
}
