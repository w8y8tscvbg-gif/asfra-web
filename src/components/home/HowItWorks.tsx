"use client";
import type { Dictionary } from "@/i18n/dictionaries/es";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { clamp01, onScrollFrame, prefersReduced, seg } from "@/lib/scroll";
import { Lines, Mono } from "./Lines";

export type HowText = Dictionary["home"]["how"];

/** "Mira cómo sale tu cotización": steps follow the scroll and a small phone shows each one. */
export function HowItWorks({ t, n }: { t: HowText; n: string }) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const how = root.current!;
    const stage = how.querySelector<HTMLElement>(".jstage")!;
    const btns = Array.from(how.querySelectorAll<HTMLElement>(".st"));
    const screens = Array.from(how.querySelectorAll<HTMLElement>(".ms"));
    const reduce = prefersReduced();
    const A = 0.05, S = 0.225;

    const onClick = (e: MouseEvent) => {
      const b = (e.target as HTMLElement).closest<HTMLElement>(".st");
      if (!b) return;
      const r = how.getBoundingClientRect();
      const y = scrollY + r.top + (A + +b.dataset.i! * S + 0.03) * (how.offsetHeight - stage.clientHeight);
      const lenis = (window as Window & { __lenis?: { scrollTo: (y: number) => void } }).__lenis;
      if (lenis) lenis.scrollTo(y);
      else window.scrollTo({ top: y, behavior: reduce ? "auto" : "smooth" });
    };
    how.addEventListener("click", onClick);

    const update = () => {
      const r = how.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      const p = reduce ? 1 : clamp01(-r.top / Math.max(1, r.height - stage.clientHeight));
      const k = reduce ? 3 : Math.min(3, Math.max(0, Math.floor((p - A) / S)));
      const sub = reduce ? 1 : clamp01((p - A - k * S) / S);
      btns.forEach((b, i) => {
        b.classList.toggle("act", i === k);
        b.classList.toggle("done", i < k);
        b.querySelector<HTMLElement>(".bar i")!.style.setProperty("--b", String(i === k ? sub : i < k ? 1 : 0));
      });
      screens.forEach((m, i) => m.classList.toggle("on", i === k));
      const ms = screens[k];
      if (k === 0) ms.querySelectorAll(".opt").forEach((o, i) => o.classList.toggle("sel", i === 0 && sub > 0.4));
      if (k === 1) {
        const rng = [[0.05, 0.25], [0.3, 0.55], [0.6, 0.72]];
        ms.querySelectorAll<HTMLElement>(".fld").forEach((fl, i) => {
          const sp = fl.querySelector("span")!, v = sp.dataset.v!, tt = seg(sub, rng[i][0], rng[i][1]);
          sp.textContent = v.slice(0, Math.round(tt * v.length));
          fl.classList.toggle("typing", tt > 0 && tt < 1);
        });
        ms.querySelector(".mbtn")!.classList.toggle("press", sub > 0.82 && sub < 0.95);
      }
      if (k === 2) {
        const bs = ms.querySelectorAll(".bub");
        bs[0].classList.toggle("on", sub > 0.08);
        bs[1].classList.toggle("on", sub > 0.3 && sub < 0.5);
        bs[2].classList.toggle("on", sub >= 0.5);
        bs[3].classList.toggle("on", sub > 0.75);
      }
      if (k === 3) {
        const qc = ms.querySelector(".qc")!;
        qc.classList.toggle("ok", sub > 0.12);
        qc.classList.toggle("rows", sub > 0.3);
        qc.classList.toggle("go", sub > 0.55);
      }
    };
    const stop = onScrollFrame(update);
    return () => {
      stop();
      how.removeEventListener("click", onClick);
    };
  }, []);

  return (
    <section className="jhow" ref={root}>
      <div className="jstage">
        <div className="in">
          <Mono n={n}>{t.eyebrow}</Mono>
          <Lines as="h2" lines={t.title} />
          <div className="row2">
            <div className="mph" aria-hidden>
              <span className="notch" />
              <div className="ms">
                <span className="mt">{t.s1.title}</span>
                {t.s1.options.map((o) => (
                  <span className="opt" key={o}>
                    {o}
                  </span>
                ))}
              </div>
              <div className="ms">
                <span className="mt">{t.s2.title}</span>
                {t.s2.fields.map(([l, v]) => (
                  <div className="fld" key={l}>
                    <small>{l}</small>
                    <span data-v={v} />
                  </div>
                ))}
                <span className="mbtn">{t.s2.send}</span>
              </div>
              <div className="ms chat">
                <span className="wah">
                  <Image src="/brand/asfra-logo.png" alt="" width={36} height={36} />
                  ASFRA
                </span>
                <span className="bub in">{t.s3.bubbles[0]}</span>
                <span className="bub dots">
                  <i />
                  <i />
                  <i />
                </span>
                <span className="bub in">{t.s3.bubbles[1]}</span>
                <span className="bub out">{t.s3.bubbles[2]}</span>
              </div>
              <div className="ms">
                <div className="qc">
                  <i className="ck">✓</i>
                  <b>{t.s4.title}</b>
                  <s />
                  <s />
                  <s className="sh" />
                  <span className="mbtn">{t.s4.cta}</span>
                </div>
              </div>
              <span className="tag">{t.tag}</span>
            </div>
            <ol className="steps">
              {t.steps.map(([a, b], i) => (
                <li key={a}>
                  <button type="button" className="st" data-i={i}>
                    <span className="n">0{i + 1}</span>
                    <span>
                      <b>{a}</b>
                      <small>{b}</small>
                      <span className="bar">
                        <i />
                      </span>
                    </span>
                  </button>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
