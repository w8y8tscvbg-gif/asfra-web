"use client";
import type { Dictionary } from "@/i18n/dictionaries/es";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { fmt } from "@/lib/fmt";
import { clamp01, onScrollFrame, prefersReduced, seg } from "@/lib/scroll";
import { Lines, Mono } from "./Lines";

export type AgenciesText = Dictionary["home"]["agencies"];

// When each example lead shows up, gets verified and reaches "your agency" (share of the section's scroll).
const TIMES = [
  { in: 0, v: 0.16, d: 0.34 },
  { in: 0.02, v: 0.32, d: 0.52 },
  { in: 0.22, v: 0.5, d: 0.7 },
  { in: 0.42, v: 0.68, d: 0.88 },
];

/** Blue part for insurance agencies: example leads move from new → verified → your agency. */
export function ForAgencies({ t, n, href }: { t: AgenciesText; n: string; href: string }) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const ag = root.current!;
    const stage = ag.querySelector<HTMLElement>(".jstage")!;
    const bg = ag.querySelector<HTMLElement>(".bg")!;
    const board = ag.querySelector<HTMLElement>(".board")!;
    const els = Array.from(board.querySelectorAll<HTMLElement>(".lc"));
    const counts = Array.from(board.querySelectorAll<HTMLElement>(".chd em"));
    const toast = ag.querySelector<HTMLElement>(".toast")!;
    const toastText = toast.querySelector("span")!;
    const cta = ag.querySelector<HTMLElement>(".jcta")!;
    const reduce = prefersReduced();
    let lastToast = "";

    const update = () => {
      const r = ag.getBoundingClientRect(), H = innerHeight;
      // The blue comes in with a curved top that flattens as it reaches the top of the screen.
      const R = 190 * clamp01(r.top / H);
      bg.style.borderRadius = R > 0.5 ? `50% 50% 0 0 / ${R}px ${R}px 0 0` : "";
      const onBlue = r.top < H * 0.55 && r.bottom > H * 0.45;
      document.documentElement.toggleAttribute("data-on-blue", onBlue);
      if (r.bottom < 0 || r.top > H) return;

      const p = reduce ? 1 : clamp01(-r.top / Math.max(1, r.height - stage.clientHeight));
      const pb = reduce ? 1 : seg(p, 0.06, 0.86);
      const W = board.clientWidth, cw = W / 3, ch = 56;
      const cols: { el: HTMLElement; t: number }[][] = [[], [], []];
      const events: [number, string][] = [];
      TIMES.forEach((c, i) => {
        const el = els[i], vis = pb >= c.in, name = t.cards[i][1];
        const col = pb < c.v ? 0 : pb < c.d ? 1 : 2;
        el.style.width = `${cw - 8}px`;
        el.style.opacity = vis ? "1" : "0";
        el.classList.toggle("mine", col === 2);
        el.querySelectorAll(".ok i").forEach((x, j) => x.classList.toggle("on", pb > c.v - 0.09 + j * 0.03));
        if (vis) cols[col].push({ el, t: col === 0 ? c.in : col === 1 ? c.v : c.d });
        else el.style.transform = "translate(4px, 20px)";
        if (pb >= c.v) events.push([c.v, fmt(t.toastVerified, { name })]);
        if (pb >= c.d) events.push([c.d, fmt(t.toastNew, { name })]);
      });
      cols.forEach((list, ci) => {
        list.sort((a, b) => b.t - a.t);
        // In "your agency" the newest lead stays open and the older ones fold into a slim row.
        let yy = 30;
        list.forEach((o, j) => {
          const cmp = ci === 2 && j > 0;
          o.el.classList.toggle("cmp", cmp);
          o.el.style.transform = `translate(${ci * cw + 4}px, ${yy}px)`;
          o.el.style.zIndex = String(10 - j);
          yy += (cmp ? 30 : ch) + 6;
        });
        counts[ci].textContent = String(list.length);
      });
      events.sort((a, b) => a[0] - b[0]);
      const msg = events.length ? events[events.length - 1][1] : t.toastIdle;
      if (msg !== lastToast) {
        toastText.textContent = msg;
        if (lastToast && !reduce) {
          toast.classList.remove("bump");
          void toast.offsetWidth;
          toast.classList.add("bump");
        }
        lastToast = msg;
      }
      const g = reduce ? 1 : seg(p, 0.86, 0.94);
      cta.style.opacity = String(g);
      cta.style.transform = `translateY(${(1 - g) * 14}px)`;
    };
    const stop = onScrollFrame(update);
    return () => {
      stop();
      document.documentElement.removeAttribute("data-on-blue");
    };
  }, [t]);

  return (
    <section className="jag curve" ref={root} id="agencias">
      <div className="bg" />
      <div className="jstage">
        <div className="in">
          <Mono n={n} white>
            {t.eyebrow}
          </Mono>
          <Lines as="h2" lines={t.title} />
          <p>{t.lead}</p>
          <div className="board" aria-hidden>
            <div className="cols">
              {t.cols.map((c) => (
                <div className="col" key={c}>
                  <div className="chd">
                    {c}
                    <em>0</em>
                  </div>
                </div>
              ))}
            </div>
            {t.cards.map(([a, name, s]) => (
              <div className="lc" key={a} style={{ opacity: 0 }}>
                <span className="av">{a}</span>
                <b>{name}</b>
                <span>{s}</span>
                <span className="ok">
                  {t.checks.map((c) => (
                    <i key={c}>{c}</i>
                  ))}
                </span>
              </div>
            ))}
          </div>
          <span className="ex">{t.example}</span>
          <div className="toast">
            <Image src="/brand/asfra-logo.png" alt="" width={44} height={44} />
            <span aria-live="polite">{t.toastIdle}</span>
          </div>
          <Link href={href} className="btn white jcta">
            {t.cta} ↗
          </Link>
        </div>
      </div>
    </section>
  );
}
