/**
 * Measurement, in one place.
 *
 * The site sends two things to Meta: a page view (handled by <MetaPixel/>) and a "Lead"
 * when a form is actually delivered. Nothing else is tracked, and nothing is sent when
 * NEXT_PUBLIC_META_PIXEL_ID is unset — so local development and preview deploys stay clean.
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

export const PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID ?? "";

/** Which form produced the lead, so campaigns can be read apart in Events Manager. */
export type LeadSource = "cotizacion" | "agencia" | "piloto-automatico";

export function trackLead(source: LeadSource, params: Record<string, string> = {}) {
  if (!PIXEL_ID || typeof window === "undefined" || !window.fbq) return;
  window.fbq("track", "Lead", { content_category: source, ...params });
}

export function trackPageView() {
  if (!PIXEL_ID || typeof window === "undefined" || !window.fbq) return;
  window.fbq("track", "PageView");
}
