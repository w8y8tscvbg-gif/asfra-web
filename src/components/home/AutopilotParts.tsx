"use client";
import { useEffect, useRef, useState } from "react";
import { trackCheckout } from "@/lib/analytics";
import { prefersReduced } from "@/lib/scroll";

/** Sample reel in a phone frame. Plays muted while on screen; with reduced motion it waits for a tap. */
export function HeroVideo({ src, poster, label }: { src: string; poster: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current!;
    if (prefersReduced()) {
      v.controls = true;
      return;
    }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => (v.controls = true));
      else v.pause();
    });
    io.observe(v);
    return () => io.disconnect();
  }, []);

  return (
    <div className="pa-phone">
      <span className="notch" aria-hidden />
      <video ref={ref} src={src} poster={poster} muted loop playsInline preload="metadata" aria-label={label} />
    </div>
  );
}

/** Plan button: goes to the plan's payment page and tells Meta a checkout started. */
export function PlanButton({ href, external, plan, price, className, children }: { href: string; external: boolean; plan: string; price: number; className: string; children: React.ReactNode }) {
  return (
    <a className={className} href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} onClick={() => trackCheckout(plan, price)}>
      {children}
    </a>
  );
}

/**
 * Bar pinned to the bottom on phones once the first screen is over, hidden while the plans are on screen.
 * While it shows, the WhatsApp button and the corner logo move up so nothing is covered.
 */
export function BuyBar({ price, sub, cta }: { price: string; sub: string; cta: string }) {
  const [on, setOn] = useState(false);

  useEffect(() => {
    const hero = document.querySelector(".pa-hero-cta");
    const plans = document.getElementById("planes");
    if (!hero || !plans) return;
    let pastHero = false;
    let plansOn = false;
    const set = () => setOn(pastHero && !plansOn);
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => {
        if (e.target === hero) pastHero = !e.isIntersecting && e.boundingClientRect.top < 0;
        else plansOn = e.isIntersecting;
      });
      set();
    });
    io.observe(hero);
    io.observe(plans);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const html = document.documentElement;
    html.toggleAttribute("data-buy-bar", on);
    return () => html.removeAttribute("data-buy-bar");
  }, [on]);

  return (
    <div className={`pa-bar${on ? " on" : ""}`} aria-hidden={!on}>
      <div>
        <b>{price}</b>
        <span>{sub}</span>
      </div>
      <a className="btn blue" href="#planes" tabIndex={on ? 0 : -1}>
        {cta}
      </a>
    </div>
  );
}
