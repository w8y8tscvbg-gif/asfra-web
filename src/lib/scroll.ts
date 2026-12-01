"use client";

/**
 * Shared helpers for the scroll-driven home page. One requestAnimationFrame per scroll/resize,
 * shared by every section, so nothing re-renders React while scrolling.
 */
type Cb = (now: number) => void;
const subs = new Set<Cb>();
let raf = 0;
const run = (now: number) => {
  raf = 0;
  subs.forEach((f) => f(now));
};
const kick = () => {
  if (!raf) raf = requestAnimationFrame(run);
};

export function onScrollFrame(cb: Cb) {
  subs.add(cb);
  if (subs.size === 1) {
    addEventListener("scroll", kick, { passive: true });
    addEventListener("resize", kick);
  }
  kick();
  return () => {
    subs.delete(cb);
    if (!subs.size) {
      removeEventListener("scroll", kick);
      removeEventListener("resize", kick);
    }
  };
}

/** Runs every animation frame (for things that also move on their own, like the carousel). */
export function onEveryFrame(cb: Cb) {
  let id = 0;
  const loop = (now: number) => {
    cb(now);
    id = requestAnimationFrame(loop);
  };
  id = requestAnimationFrame(loop);
  return () => cancelAnimationFrame(id);
}

export const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
export const clamp01 = (v: number) => clamp(v, 0, 1);
export const seg = (p: number, a: number, b: number) => clamp01((p - a) / (b - a));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
export const back = (t: number) => {
  const c = 1.5;
  return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2);
};
export const prefersReduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/** 0 when the track's top reaches the top of the screen, 1 when its sticky stage is about to leave. */
export function trackProgress(track: HTMLElement, stageH = innerHeight) {
  const r = track.getBoundingClientRect();
  return clamp01(-r.top / Math.max(1, r.height - stageH));
}

/** How far an element has come up into the screen, in units of `span` screen heights (0 = just below). */
export function riseOf(el: Element, span: number) {
  const r = el.getBoundingClientRect();
  return (innerHeight - r.top) / (innerHeight * span);
}

/** Smoothly scrolls to an element, through Lenis when it is running. */
export function scrollToEl(el: HTMLElement, offset = -96) {
  const lenis = (window as Window & { __lenis?: { scrollTo: (t: HTMLElement, o: { offset: number }) => void } }).__lenis;
  if (lenis) lenis.scrollTo(el, { offset });
  else window.scrollTo({ top: el.getBoundingClientRect().top + scrollY + offset, behavior: prefersReduced() ? "auto" : "smooth" });
}

/** Tells the quote form to open with a service or state already chosen, and scroll to it. */
export type QuotePrefill = { service?: string; state?: string };
export function openQuote(detail: QuotePrefill = {}) {
  window.dispatchEvent(new CustomEvent<QuotePrefill>("asfra:quote", { detail }));
}
