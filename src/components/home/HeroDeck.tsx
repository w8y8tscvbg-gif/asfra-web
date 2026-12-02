"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { back, clamp, clamp01, ease, lerp, onEveryFrame, openQuote, prefersReduced, seg } from "@/lib/scroll";

type Service = { slug: string; name: string; text: string };
type Props = {
  lead: [string, string];
  word: string;
  services: Service[];
  t: { swipe: string; hint: string; quoteService: string; cta: string; agency: string; logoAlt: string };
  agencyHref: string;
};

/**
 * Part 1 (approved): the title opens, "negocio" floods the screen blue, the original logo comes to the
 * centre with a soft light, then deals the 6 services into a 3D carousel you can swipe. Scroll-driven.
 */
export function HeroDeck({ lead, word, services, t, agencyHref }: Props) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tr = root.current!;
    const q = <T extends HTMLElement>(s: string) => tr.querySelector<T>(s)!;
    const stage = q(".q-stage"), leadEl = q(".q-lead"), wordEl = q(".q-word"), flood = q(".q-flood");
    const badge = q(".q-badge"), light = q(".q-light"), zone = q(".q-zone"), dotsEl = q(".q-dots");
    const swipe = q(".q-swipe"), end = q(".q-end"), hint = q(".q-hint");
    const cards = Array.from(tr.querySelectorAll<HTMLElement>(".q-card"));
    const dots = Array.from(dotsEl.querySelectorAll<HTMLElement>("i"));
    const N = cards.length;
    const reduce = prefersReduced();

    // Carousel: pos is the (fractional) index of the card in front.
    let pos = 0, target = 0, dragging = false, sx = 0, startPos = 0, lastX = 0, vel = 0;
    let lastTouch = -1e9, touched = false, carouselOn = false, lastAuto = performance.now();
    const wrapD = (d: number) => ((((d + N / 2) % N) + N) % N) - N / 2;

    const down = (e: PointerEvent) => {
      if (!carouselOn) return;
      dragging = true; sx = lastX = e.clientX; startPos = pos; vel = 0; touched = true;
      zone.setPointerCapture(e.pointerId);
    };
    const move = (e: PointerEvent) => {
      if (!dragging) return;
      const W = stage.clientWidth;
      vel = (e.clientX - lastX) / (W * 0.6); lastX = e.clientX;
      pos = startPos - (e.clientX - sx) / (W * 0.6); target = pos;
    };
    const up = (e: PointerEvent) => {
      if (!dragging) return;
      dragging = false; target = Math.round(pos - vel * 4); lastTouch = performance.now();
      // A tap (not a swipe) on "Cotizar este servicio" opens the form with that service.
      if (e.type === "pointerup" && Math.abs(e.clientX - sx) < 6) {
        const go = document.elementFromPoint(e.clientX, e.clientY)?.closest<HTMLElement>(".q-go");
        go?.click();
      }
    };
    zone.addEventListener("pointerdown", down);
    zone.addEventListener("pointermove", move);
    zone.addEventListener("pointerup", up);
    zone.addEventListener("pointercancel", up);
    // Keyboard: a focused card comes to the front.
    const focus = (e: FocusEvent) => {
      const i = cards.findIndex((c) => c.contains(e.target as Node));
      if (i >= 0) { target = pos + wrapD(i - pos); lastTouch = performance.now(); }
    };
    zone.addEventListener("focusin", focus);

    // On phones the closing buttons take the whole width: WhatsApp steps aside while they are on screen.
    const heroEnd = (on: boolean) => document.documentElement.toggleAttribute("data-hero-end", on);

    const draw = (now: number) => {
      const r = tr.getBoundingClientRect();
      const H = stage.clientHeight, W = stage.clientWidth;
      if (r.bottom < -50 || r.top > innerHeight + 50) { heroEnd(false); return; } // off screen
      const p = reduce ? 1 : clamp01(-r.top / Math.max(1, r.height - H));

      // The lead words leave, "negocio" grows and the screen floods blue from it.
      const open = ease(seg(p, 0.02, 0.3));
      leadEl.style.transform = `translateY(${-open * 80}px)`;
      leadEl.style.opacity = String(1 - seg(p, 0.02, 0.14));
      wordEl.style.transform = `scale(${1 + open * open * 18})`;
      wordEl.style.opacity = String(1 - seg(p, 0.24, 0.31));
      const fl = ease(seg(p, 0.1, 0.3));
      flood.style.clipPath = `circle(${fl * 130}% at 50% 48%)`;

      // The logo: small above the title, to the centre with a light behind it, then up to deal the cards.
      const toCentre = ease(seg(p, 0.22, 0.4));
      const upT = ease(seg(p, 0.46, 0.58));
      const topY = 92, startY = H * 0.36 - 92, centreY = H * 0.44 - 32;
      const y = lerp(lerp(startY, centreY, toCentre), topY, upT);
      const s = lerp(lerp(1, 2.1, toCentre), 1, upT);
      const sway = Math.sin(p * Math.PI * 6) * 30 * toCentre * (1 - upT) + (reduce ? 0 : Math.sin(now / 900) * 6 * upT);
      badge.style.transform = `translateY(${y}px) scale(${s}) rotateY(${sway}deg)`;
      light.style.opacity = String(ease(seg(p, 0.24, 0.4)) * lerp(1, 0.75, upT));

      // Card area: between the logo and the closing buttons.
      const areaTop = topY + 84, areaBottom = H - 128;
      const cardH = Math.min(340, areaBottom - areaTop - 30);
      const cardW = Math.min(W * 0.66, cardH * 0.8);
      const gap = Math.min(W * 0.6, cardW * 1.12);
      const cy = areaTop + cardH / 2;
      const logoCy = y + 32;

      carouselOn = p > 0.78;
      if (carouselOn && !dragging && !reduce && now - lastTouch > 4500 && now - lastAuto > 2800) { target = Math.round(target) + 1; lastAuto = now; }
      if (!dragging) pos = lerp(pos, target, reduce ? 1 : 0.12);
      const active = ((Math.round(pos) % N) + N) % N;

      const spread = ease(seg(p, 0.7, 0.8));
      cards.forEach((c, i) => {
        // a) dealt out of the logo into a fan
        const k = back(seg(p, 0.55 + i * 0.025, 0.66 + i * 0.025));
        const fd = i - (N - 1) / 2;
        const fan = { x: fd * W * 0.085, y: cy + 14 + fd * fd * 5, rz: fd * 8, ry: 0, z: 0, sc: 0.62, op: 1 };
        // b) the carousel slot
        const d = wrapD(i - pos), ad = Math.abs(d);
        const car = { x: d * gap, y: cy + ad * 10, rz: d * 2, ry: clamp(-d * 42, -70, 70), z: -ad * 120, sc: 1 - Math.min(ad, 2) * 0.1, op: ad < 1.7 ? 1 - ad * 0.25 : 0 };
        const from = { x: 0, y: logoCy, rz: 0, ry: 0, z: 0, sc: 0.15, op: 0 };
        const tt = {} as typeof fan;
        (Object.keys(fan) as (keyof typeof fan)[]).forEach((key) => {
          const a = lerp(from[key], fan[key], key === "op" ? clamp01(k * 3) : k);
          tt[key] = lerp(a, car[key], spread);
        });
        const bob = carouselOn && !reduce && ad < 0.5 ? Math.sin(now / 700) * 4 : 0;
        c.style.width = cardW + "px";
        c.style.height = cardH + "px";
        c.style.top = tt.y + bob + "px";
        c.style.transform = `translate3d(${tt.x}px, 0, ${tt.z}px) rotateZ(${tt.rz}deg) rotateY(${tt.ry}deg) scale(${tt.sc})`;
        c.style.opacity = String(tt.op);
        c.style.zIndex = String(spread > 0.5 ? 100 - Math.round(ad * 10) : 10 + i);
        c.style.visibility = tt.op < 0.02 ? "hidden" : "visible";
        c.style.setProperty("--sx", `${120 - clamp01(1 - ad) * 140 + Math.sin(now / 1600) * 10}%`);
      });
      dotsEl.style.top = `${areaBottom - 14}px`;
      dotsEl.style.opacity = String(spread);
      dots.forEach((d, i) => d.classList.toggle("on", i === active));
      swipe.style.top = `${areaTop - 17}px`;
      swipe.style.opacity = carouselOn && !touched ? "1" : "0";
      const fin = ease(seg(p, 0.82, 0.94));
      end.style.opacity = String(fin);
      end.style.transform = `translateY(${(1 - fin) * 20}px)`;
      end.style.visibility = fin < 0.02 ? "hidden" : "visible";
      heroEnd(W < 640 && fin > 0.02 && r.bottom > innerHeight * 0.5);
      hint.style.opacity = p > 0.02 ? "0" : "1";
    };
    const stop = onEveryFrame(draw);
    return () => {
      stop();
      heroEnd(false);
      zone.removeEventListener("pointerdown", down);
      zone.removeEventListener("pointermove", move);
      zone.removeEventListener("pointerup", up);
      zone.removeEventListener("pointercancel", up);
      zone.removeEventListener("focusin", focus);
    };
  }, []);

  const N = services.length;
  return (
    <div className="q-track" id="servicios" ref={root}>
      <div className="q-stage">
        <div className="q-flood" aria-hidden />
        <h1 className="q-title q-lead">
          {lead[0]}
          <br />
          {lead[1]} <span className="q-word-sr">{word}</span>
        </h1>
        <p className="q-title q-word" aria-hidden>
          {word}
        </p>
        <div className="q-badge">
          <div className="q-light" />
          <Image src="/brand/asfra-logo.png" alt={t.logoAlt} width={128} height={128} priority />
        </div>
        <div className="q-zone">
          {services.map((s, i) => (
            <div className="q-card" key={s.slug}>
              <div className="q-top">
                <div className="q-photo">
                  <Image src={`/servicios/${s.slug}.jpg`} alt="" fill sizes="300px" className="object-cover" priority={i < 2} />
                </div>
                <span className="q-num">
                  {String(i + 1).padStart(2, "0")} / {String(N).padStart(2, "0")}
                </span>
              </div>
              <div className="q-body">
                <h2>{s.name}</h2>
                <p>{s.text}</p>
                <a
                  className="q-go"
                  href="#cotizar"
                  onClick={(e) => {
                    e.preventDefault();
                    openQuote({ service: s.slug });
                  }}
                >
                  {t.quoteService} <b aria-hidden>→</b>
                </a>
              </div>
              <span className="q-shine" aria-hidden />
            </div>
          ))}
        </div>
        <div className="q-dots" aria-hidden>
          {services.map((s) => (
            <i key={s.slug} />
          ))}
        </div>
        <div className="q-swipe" aria-hidden>
          {t.swipe}
        </div>
        <div className="q-end">
          <a
            className="q-btn"
            href="#cotizar"
            onClick={(e) => {
              e.preventDefault();
              openQuote();
            }}
          >
            {t.cta} ↗
          </a>
          <Link className="q-ghost" href={agencyHref}>
            {t.agency} →
          </Link>
        </div>
        <div className="q-hint" aria-hidden>
          <i />
          {t.hint}
        </div>
      </div>
    </div>
  );
}
