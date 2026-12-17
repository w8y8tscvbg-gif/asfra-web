"use client";
import { Volume2, VolumeX } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { trackCheckout, withBrowserId } from "@/lib/analytics";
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

/**
 * The commercial that opens the page. Same autoplay rules as the sample (muted, only on screen), plus a
 * sound button; a tap (or Space) on the picture pauses or resumes it.
 */
export function FilmVideo({ src, poster, label, sound, mute }: { src: string; poster: string; label: string; sound: string; mute: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const v = ref.current!;
    if (prefersReduced()) {
      v.controls = true;
      return;
    }
    let held = false; // paused by the visitor: scrolling back does not restart it
    const tap = () => {
      if (v.controls) return;
      held = !v.paused;
      if (held) v.pause();
      else v.play().catch(() => (v.controls = true));
    };
    const key = (e: KeyboardEvent) => {
      if (v.controls || (e.key !== " " && e.key !== "Enter")) return;
      e.preventDefault();
      tap();
    };
    v.addEventListener("click", tap);
    v.addEventListener("keydown", key);
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) v.pause();
      else if (!held) v.play().catch(() => (v.controls = true));
    });
    io.observe(v);
    return () => {
      v.removeEventListener("click", tap);
      v.removeEventListener("keydown", key);
      io.disconnect();
    };
  }, []);

  const toggle = () => {
    const v = ref.current!;
    const on = v.muted;
    v.muted = !on;
    setMuted(!on);
    if (on) {
      v.currentTime = 0;
      v.play().catch(() => (v.controls = true));
    }
  };

  return (
    <>
      <video ref={ref} src={src} poster={poster} muted loop playsInline preload="metadata" tabIndex={0} aria-label={label} />
      <button className="pa-sound" type="button" onClick={toggle} aria-label={muted ? sound : mute}>
        {muted ? <VolumeX className="size-5" aria-hidden /> : <Volume2 className="size-5" aria-hidden />}
      </button>
    </>
  );
}

/** Plan button: goes to the plan's payment page and tells Meta a checkout started. */
export function PlanButton({ href, external, plan, price, className, children }: { href: string; external: boolean; plan: string; price: number; className: string; children: React.ReactNode }) {
  return (
    <a className={className} href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} onClick={(e) => {
        trackCheckout(plan, price);
        if (!external) withBrowserId(e.currentTarget);
      }}>
      {children}
    </a>
  );
}

/**
 * Bar pinned to the bottom on phones once the first screen is over, hidden while the plans are on screen.
 * While it shows, the WhatsApp button and the corner logo move up so nothing is covered. The WhatsApp button
 * also steps aside on phones while the video button or the plans are on screen (the plans carry their own link).
 */
export function BuyBar({ price, sub, cta }: { price: string; sub: string; cta: string }) {
  const [on, setOn] = useState(false);
  const [quiet, setQuiet] = useState(true);

  useEffect(() => {
    const hero = document.querySelector(".pa-hero-cta");
    const plans = document.getElementById("planes");
    if (!hero || !plans) return;
    let pastHero = false;
    let ctaOn = true;
    let plansOn = false;
    const set = () => {
      setOn(pastHero && !plansOn);
      setQuiet(ctaOn || plansOn);
    };
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => {
        if (e.target === hero) {
          ctaOn = e.isIntersecting;
          pastHero = !ctaOn && e.boundingClientRect.top < 0;
        } else plansOn = e.isIntersecting;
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
    html.toggleAttribute("data-plans-on", quiet);
    return () => {
      html.removeAttribute("data-buy-bar");
      html.removeAttribute("data-plans-on");
    };
  }, [on, quiet]);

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
