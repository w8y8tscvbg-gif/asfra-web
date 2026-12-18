/**
 * The visitor's choice not to be tracked for advertising ("No vender ni compartir mi información").
 *
 * Two ways to say no, both honored the same:
 *  - the browser's Global Privacy Control signal (navigator.globalPrivacyControl), and
 *  - the button on the privacy page, saved in this browser (localStorage).
 * When either is on, the Meta pixel is never loaded, no event is sent, and the pixel id is not passed to Stripe.
 * The privacy policy promises exactly this, so keep the two in step.
 */

const KEY = "asfra-no-rastrear";
const EVENT = "asfra-privacy-choice";

declare global {
  interface Navigator {
    globalPrivacyControl?: boolean;
  }
}

/** True when the browser sends the Global Privacy Control signal. */
export function hasGpc(): boolean {
  return typeof navigator !== "undefined" && navigator.globalPrivacyControl === true;
}

/** True when the visitor pressed "No vender ni compartir" in this browser. */
export function savedOptOut(): boolean {
  try {
    return typeof localStorage !== "undefined" && localStorage.getItem(KEY) === "1";
  } catch {
    return false;
  }
}

/** Advertising measurement is allowed only in a browser, and only if neither GPC nor the saved choice says no. */
export function trackingAllowed(): boolean {
  return typeof window !== "undefined" && !hasGpc() && !savedOptOut();
}

/** Saves the choice in this browser and tells the pixel at once (no reload needed). */
export function setOptOut(optOut: boolean) {
  try {
    if (optOut) localStorage.setItem(KEY, "1");
    else localStorage.removeItem(KEY);
  } catch {}
  window.dispatchEvent(new Event(EVENT));
}

/** Calls `fn` whenever the choice changes in this tab. Returns the unsubscribe. */
export function onPrivacyChoice(fn: () => void) {
  window.addEventListener(EVENT, fn);
  return () => window.removeEventListener(EVENT, fn);
}
