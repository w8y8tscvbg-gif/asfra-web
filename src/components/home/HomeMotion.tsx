"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { clamp01, onScrollFrame, prefersReduced, riseOf } from "@/lib/scroll";

/**
 * Scroll motion shared by the whole home page: headings rise line by line and their colored word is
 * underlined, blocks fade up, and the original logo keeps you company in the bottom-left corner.
 */
export function HomeMotion() {
  const buddy = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduce = prefersReduced();
    const heads = Array.from(document.querySelectorAll<HTMLElement>(".home .jl"));
    const blocks = Array.from(document.querySelectorAll<HTMLElement>(".home .rv"));
    const hero = document.querySelector<HTMLElement>(".home .q-track, .home .g-band, .home .pa > .pa-dark:first-child");
    const blues = Array.from(document.querySelectorAll<HTMLElement>(".home [data-blue]"));
    const covers = Array.from(document.querySelectorAll<HTMLElement>(".home [data-cover]"));
    const html = document.documentElement;
    const bud = buddy.current!;
    const img = bud.querySelector("img")!;

    const update = () => {
      heads.forEach((h) => {
        const v = reduce ? 9 : riseOf(h, 0.42);
        h.querySelectorAll<HTMLElement>(".ln > span").forEach((s, i) => { s.style.transform = `translateY(${(1 - clamp01(v - i * 0.22)) * 105}%)`; });
        h.querySelectorAll<HTMLElement>("em").forEach((e) => e.style.setProperty("--u", String(clamp01((v - 1.2) * 1.5))));
      });
      blocks.forEach((el) => {
        const v = reduce ? 1 : clamp01(riseOf(el, 0.3));
        el.style.opacity = String(0.15 + 0.85 * v);
        el.style.transform = `translateY(${(1 - v) * 22}px)`;
      });
      // The logo comes in once the first screen (title + services) is over.
      const heroEnd = hero ? hero.getBoundingClientRect().bottom : 0;
      bud.classList.toggle("on", heroEnd < 120);
      // Behind the corner logo: blue sections make it glow; an embedded form hides it and the WhatsApp button.
      const y = innerHeight - 48;
      const behind = (el: HTMLElement) => {
        const r = el.getBoundingClientRect();
        return r.top < y && r.bottom > y;
      };
      html.toggleAttribute("data-on-blue", blues.some(behind));
      html.toggleAttribute("data-cover-bottom", covers.some((el) => behind(el) && el.getBoundingClientRect().right > innerWidth - 90));
      if (!reduce) img.style.transform = `perspective(260px) rotateY(${Math.sin(scrollY / 140) * 38}deg)`;
    };
    const stop = onScrollFrame(update);
    return () => {
      stop();
      html.removeAttribute("data-on-blue");
      html.removeAttribute("data-cover-bottom");
    };
  }, []);

  return (
    <div className="buddy" ref={buddy} aria-hidden>
      <span>
        <Image src="/brand/asfra-logo.png" alt="" width={92} height={92} />
      </span>
    </div>
  );
}
