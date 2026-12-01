"use client";
import type { Dictionary } from "@/i18n/dictionaries/es";
import { useEffect, useRef, useState } from "react";
import { fmt } from "@/lib/fmt";
import { clamp01, ease, onScrollFrame, openQuote, prefersReduced, seg } from "@/lib/scroll";
import { STATES, type StateCode } from "@/lib/site";
import type { FlatMap } from "@/lib/usMap";
import { Lines, Mono } from "./Lines";

export type StatesText = Dictionary["home"]["states"] & { counters: Dictionary["states"]["counters"] };

type View = [number, number, number, number];
const AR = 975 / 610;
const FULL: View = [0, 0, 975, 610];
const lerpV = (a: View, b: View, t: number) => a.map((v, i) => v + (b[i] - v) * t) as View;

/** "Dónde trabajamos": the camera visits the 13 states west to east, then "¿Trabajamos en tu estado?". */
export function StatesTour({ map, t, n }: { map: FlatMap; t: StatesText; n: string }) {
  const root = useRef<HTMLDivElement>(null);
  const [picked, setPicked] = useState<StateCode | null>(null);
  const pickBox = useRef<HTMLDivElement>(null);
  const pickView = useRef<View>(FULL);

  // Camera box around one state, a bit wider than the state so its neighbours show.
  const viewOf = (code: StateCode, k = 2.6): View => {
    const [x0, y0, x1, y1] = map.act[code].b;
    const w = Math.min(975, Math.max(250, Math.max(x1 - x0, (y1 - y0) * AR) * k)), h = w / AR;
    return [(x0 + x1) / 2 - w / 2, (y0 + y1) / 2 - h / 2, w, h];
  };
  // Keep lines and dots the same size on screen while the map zooms.
  const setView = (svg: SVGSVGElement, v: View) => {
    svg.setAttribute("viewBox", v.map((x) => x.toFixed(1)).join(" "));
    const u = v[2] / (svg.clientWidth || 330);
    svg.querySelectorAll(".arc").forEach((a) => a.setAttribute("stroke-width", (2.2 * u).toFixed(2)));
    svg.querySelectorAll(".pin").forEach((c) => { c.setAttribute("r", (4.2 * u).toFixed(2)); c.setAttribute("stroke-width", (2 * u).toFixed(2)); });
    svg.querySelectorAll(".ring").forEach((c) => { c.setAttribute("r", (6 * u).toFixed(2)); c.setAttribute("stroke-width", (2 * u).toFixed(2)); });
  };

  useEffect(() => {
    const sec = root.current!.querySelector<HTMLElement>(".p3")!;
    const stage = sec.querySelector<HTMLElement>(".stage")!;
    const svg = sec.querySelector<SVGSVGElement>(".map svg")!;
    // The small map for "¿Trabajamos en tu estado?" is a copy of this one (so the page doesn't carry it twice).
    const box = pickBox.current!;
    if (!box.firstChild) {
      const copy = svg.cloneNode(true) as SVGSVGElement;
      copy.querySelector(".arcs")?.remove();
      copy.querySelectorAll(".on, .now").forEach((el) => el.classList.remove("on", "now"));
      box.appendChild(copy);
      setView(copy, FULL);
    }
    const nowl = sec.querySelector<HTMLElement>(".nowl")!;
    const cnt = sec.querySelector<HTMLElement>(".cnt")!;
    const sts = Array.from(svg.querySelectorAll(".st")), pins = Array.from(svg.querySelectorAll(".pin"));
    const rings = Array.from(svg.querySelectorAll(".ring")), arcs = Array.from(svg.querySelectorAll<SVGPathElement>(".arc"));
    const VIEWS = STATES.map((s) => viewOf(s.code));
    const reduce = prefersReduced();
    const A0 = 0.06, A1 = 0.8, S = (A1 - A0) / STATES.length;
    let lastK: string | null = null;

    const update = () => {
      const r = sec.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      const p = reduce ? 1 : clamp01(-r.top / Math.max(1, r.height - stage.clientHeight));
      const k = p < A0 ? -1 : Math.min(STATES.length - 1, Math.floor((p - A0) / S));
      const sub = p >= A1 ? 1 : k < 0 ? 0 : clamp01((p - A0 - k * S) / S);
      const arrived = k >= 0 && sub > 0.45;
      const done = p > A1;
      // Camera: fly to the current state, then pull back to the whole map at the end.
      let v = FULL;
      if (k >= 0) {
        v = lerpV(k === 0 ? FULL : VIEWS[k - 1], VIEWS[k], ease(seg(sub, 0, 0.55)));
        if (done) v = lerpV(VIEWS[STATES.length - 1], FULL, ease(seg(p, A1 + 0.01, 0.9)));
      }
      setView(svg, v);
      sts.forEach((el, i) => {
        el.classList.toggle("on", i < k || (i === k && arrived) || done);
        el.classList.toggle("now", i === k && arrived && !done);
      });
      pins.forEach((el, i) => el.classList.toggle("on", i < k || (i === k && arrived) || done));
      rings.forEach((el, i) => el.classList.toggle("on", !reduce && i === k && arrived && !done));
      arcs.forEach((el, j) => {
        const i = j + 1, d = done || i < k ? 1 : i === k ? seg(sub, 0, 0.55) : 0;
        el.style.strokeDashoffset = String(1 - d);
      });
      // Big name and 01/13, then the numbers at the end.
      const showCnt = p > 0.86;
      const key = k < 0 ? "hint" : done ? "end" : String(k);
      if (key !== lastK) {
        lastK = key;
        nowl.innerHTML = "";
        if (key === "hint") nowl.innerHTML = `<span class="hint">${t.hint}</span>`;
        else {
          const num = key === "end" ? "13" : String(k + 1).padStart(2, "0");
          const name = key === "end" ? t.all : STATES[k].name;
          nowl.innerHTML = `<span class="n">${num} <s>/ 13</s></span><span class="nm"></span>`;
          nowl.querySelector(".nm")!.textContent = name;
          if (!reduce) { nowl.classList.remove("roll"); void nowl.offsetWidth; nowl.classList.add("roll"); }
        }
      }
      nowl.classList.toggle("off", showCnt);
      cnt.classList.toggle("off", !showCnt);
      const g = reduce ? 1 : seg(p, 0.86, 0.96);
      cnt.querySelectorAll<HTMLElement>("b").forEach((b) => { b.textContent = String(Math.round(+b.dataset.v! * g)); });
    };
    const stop = onScrollFrame(update);
    return stop;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // "Do we work in your state?" Tap a state, the map flies there.
  useEffect(() => {
    const svg = pickBox.current?.querySelector("svg");
    if (!svg || !picked) return;
    const i = STATES.findIndex((s) => s.code === picked);
    svg.querySelectorAll(".st").forEach((el, j) => el.classList.toggle("on", j === i));
    svg.querySelectorAll(".pin").forEach((el, j) => el.classList.toggle("on", j === i));
    svg.querySelectorAll(".ring").forEach((el, j) => el.classList.toggle("on", j === i && !prefersReduced()));
    const from = pickView.current, to = viewOf(picked, 3.2), t0 = performance.now(), reduce = prefersReduced();
    let id = 0;
    const step = (now: number) => {
      const tt = reduce ? 1 : clamp01((now - t0) / 750);
      pickView.current = lerpV(from, to, ease(tt));
      setView(svg, pickView.current);
      if (tt < 1) id = requestAnimationFrame(step);
    };
    id = requestAnimationFrame(step);
    return () => cancelAnimationFrame(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [picked]);

  const arcD = (a: StateCode, b: StateCode) => {
    const [x1, y1] = map.act[a].c, [x2, y2] = map.act[b].c;
    const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy);
    let nx = -dy / L, ny = dx / L;
    if (ny > 0) { nx = -nx; ny = -ny; }
    const o = L * 0.28;
    return `M${x1} ${y1}Q${(mx + nx * o).toFixed(1)} ${(my + ny * o).toFixed(1)} ${x2} ${y2}`;
  };
  const mapSvg = () => (
    <svg viewBox="0 0 975 610" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <path className="base" d={map.base} />
      {STATES.map((s) => (
        <path key={s.code} className="st" d={map.act[s.code].d} />
      ))}
      <g className="arcs">
        {STATES.slice(1).map((s, i) => (
          <path key={s.code} className="arc" pathLength={1} d={arcD(STATES[i].code, s.code)} />
        ))}
      </g>
      <g className="pins">
        {STATES.map((s) => (
          <g key={s.code}>
            <circle className="ring" cx={map.act[s.code].c[0]} cy={map.act[s.code].c[1]} r={1} />
            <circle className="pin" cx={map.act[s.code].c[0]} cy={map.act[s.code].c[1]} r={1} />
          </g>
        ))}
      </g>
    </svg>
  );

  const pickedName = picked ? STATES.find((s) => s.code === picked)!.name : "";
  return (
    <div ref={root} id="estados">
      <section className="p3">
        <div className="stage">
          <div className="in">
            <Mono n={n}>{t.eyebrow}</Mono>
            <Lines as="h2" lines={t.title} />
            <p className="lead">{t.lead}</p>
            <div className="map big">
              {mapSvg()}
              <span className="tag">{t.mapTag}</span>
            </div>
            <div className="swap">
              <div className="nowl" aria-live="off" />
              <div className="cnt off">
                {([[13, t.counters.states], [6, t.counters.services], [2, t.counters.languages]] as const).map(([v, l]) => (
                  <div key={l}>
                    <b data-v={v}>{v}</b>
                    <span>{l}</span>
                  </div>
                ))}
              </div>
            </div>
            <ul className="sr-only">
              {STATES.map((s) => (
                <li key={s.code}>{s.name}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <section className="pick">
        <div className="in">
          <h3>{t.pickTitle}</h3>
          <div className="map sm" ref={pickBox} />
          <div className="chipset" role="group" aria-label={t.pickTitle}>
            {STATES.map((s) => (
              <button type="button" key={s.code} aria-pressed={picked === s.code} onClick={() => setPicked(s.code)}>
                {s.name}
              </button>
            ))}
          </div>
          <p className={`res${picked ? "" : " wait"}`} aria-live="polite">
            <i>{picked ? "✓" : "?"}</i>
            <span>{picked ? fmt(t.pickYes, { state: pickedName }) : t.pickHint}</span>
          </p>
          <a
            className="btn blue go"
            href="#cotizar"
            onClick={(e) => {
              e.preventDefault();
              openQuote(picked ? { state: picked } : {});
            }}
          >
            {picked ? fmt(t.quoteIn, { state: pickedName }) : t.quote} ↗
          </a>
        </div>
      </section>
    </div>
  );
}
