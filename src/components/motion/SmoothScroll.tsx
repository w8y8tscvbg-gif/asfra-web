"use client";
import type Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

export function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Phones and tablets scroll natively (Lenis does not smooth touch anyway), so they never load it.
    const mouse = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    if (reduce || !mouse) return;

    let lenis: Lenis | undefined;
    let gone = false;
    const tick = (time: number) => lenis?.raf(time * 1000);
    import("lenis").then(({ default: L }) => {
      if (gone) return;
      lenis = new L({ lerp: 0.1, anchors: { offset: -96 }, autoRaf: false });
      window.__lenis = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    });

    return () => {
      gone = true;
      gsap.ticker.remove(tick);
      lenis?.destroy();
      window.__lenis = undefined;
    };
  }, []);

  useEffect(() => {
    if (window.location.hash) return;
    window.__lenis?.scrollTo(0, { immediate: true });
    requestAnimationFrame(() => ScrollTrigger.refresh());
  }, [pathname]);

  return null;
}
