/**
 * Measurement, in one place.
 *
 * Every send below first checks trackingAllowed(): with Global Privacy Control on, or after "No vender ni compartir"
 * on the privacy page, nothing reaches Meta and the pixel id is not passed to Stripe (see lib/privacyChoice.ts).
 *
 * What the site sends to Meta: a page view, a "Lead" when a form is actually delivered, a
 * "Contact" when someone taps a WhatsApp link, and for Piloto Automático an "InitiateCheckout"
 * when a plan is tapped. The "Purchase" is sent by the Piloto server once Stripe confirms the payment. Nothing else is
 * tracked, and nothing is sent outside production — so local development and preview deploys
 * stay clean.
 *
 * Why it matters: without a Lead event Meta cannot optimize a campaign toward people who
 * sign up, only toward people who click. That is the difference between ads that find
 * agencies and ads that burn budget.
 */

import { trackingAllowed } from "@/lib/privacyChoice";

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
const PIXEL_ID_PRODUCCION = "3222966501226720";

export const PIXEL_ID =
  process.env.NEXT_PUBLIC_META_PIXEL_ID ||
  (process.env.NEXT_PUBLIC_VERCEL_ENV === "production" ? PIXEL_ID_PRODUCCION : "");

/** Which form produced the lead, so campaigns can be read apart in Events Manager. */
export type LeadSource = "cotizacion" | "agencia" | "piloto-automatico";

export function trackLead(source: LeadSource, params: Record<string, string> = {}) {
  if (!PIXEL_ID || !trackingAllowed() || !window.fbq) return;
  window.fbq("track", "Lead", { content_category: source, ...params });
}

/** A visitor tapped a Piloto Automático plan and is leaving for the payment page. */
export function trackCheckout(plan: string, value: number) {
  if (!PIXEL_ID || !trackingAllowed()) return;
  window.fbq?.("track", "InitiateCheckout", { content_name: plan, value, currency: "USD" });
}

/**
 * Puts the pixel's browser id (the _fbp cookie) on the Stripe payment link as client_reference_id, dots as "_"
 * (Stripe takes only letters, digits, "-" and "_"). The Piloto server reads it from Stripe's notice and sends it with the
 * sale, so Meta can tie the purchase to the ad. No cookie, no change.
 */
export function withBrowserId(a: HTMLAnchorElement) {
  if (!trackingAllowed()) return;
  const fbp = document.cookie.match(/(?:^|;\s*)_fbp=(fb\.\d\.\d+\.\d+)/)?.[1];
  if (!fbp) return;
  try {
    const url = new URL(a.href);
    url.searchParams.set("client_reference_id", fbp.replace(/\./g, "_"));
    a.href = url.toString();
  } catch {}
}

/** Someone tapped a WhatsApp link. `page` is the path they were on; the message itself is never sent. */
export function trackWhatsApp(page: string) {
  if (!PIXEL_ID || !trackingAllowed() || !window.fbq) return;
  window.fbq("track", "Contact", { content_category: "whatsapp", content_name: page });
}

export function trackPageView() {
  if (!PIXEL_ID || !trackingAllowed() || !window.fbq) return;
  window.fbq("track", "PageView");
}
