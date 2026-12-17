"use client";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, ViewTransition, type MouseEvent } from "react";
import { INTRO_KEY } from "./flag";
import { GlassDefs, GlassObject, Sky, type ObjectName } from "./objects";

type Door = { title: string; text: string; href: string };
type Props = {
  title: string;
  sub: string;
  skip: string;
  you: Door;
  agencies: Door;
  /** Piloto Automático. Only on the Spanish door: the service has no English page. */
  pilot?: Door;
  other: { label: string; href: string; lang: string };
  logoAlt: string;
  /** Photos of the "for you" page, loaded while the door is showing so the morph does not wait for them. */
  preload: { src: string; srcSet: string; sizes: string }[];
};

const EASE = "cubic-bezier(.2,.8,.2,1)";
const SPRING = "cubic-bezier(.3,1.25,.5,1)";
const INOUT = "cubic-bezier(.65,0,.35,1)";

type W = Window & { __gateReady?: boolean };

/**
 * The front door (approved demo v3): liquid-glass buttons, "For you", "For agencies" and, in Spanish, "Piloto Automático".
 * On a fresh visit a pearl of light forms around the logo, splits in one drop per button and each drop opens into a button.
 * A tap presses the glass, the object does its little action, and the glass morphs into the header of the
 * next page (a React view transition; for the other two night spreads from the button).
 */
export function Gate({ title, sub, skip, you, agencies, pilot, other, logoAlt, preload }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const busy = useRef(false);
  const introOn = useRef(false);
  const router = useRouter();
  const photos = useRef(preload);
  const forYou = useRef(you.href);

  useEffect(() => {
    const gate = root.current!;
    const html = document.documentElement;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    html.classList.add("on-gate");
    const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = gate) => r.querySelector<T>(s)!;
    const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = gate) => Array.from(r.querySelectorAll<T>(s));
    // Script animations left from a previous visit (the router keeps this page around): clear them.
    // CSS animations (the floating, the light) are left alone.
    const clearScripted = () =>
      gate.getAnimations({ subtree: true }).forEach((x) => {
        if (!(x instanceof CSSAnimation) && !(x instanceof CSSTransition)) x.cancel();
      });
    clearScripted();
    $$(".act").forEach((el) => el.classList.remove("act"));
    const anim = (el: Element, kf: Keyframe[], ms: number, ease = EASE, delay = 0) => {
      return el.animate(kf, { duration: reduce ? 1 : ms, delay: reduce ? 0 : delay, easing: ease, fill: "both" });
    };
    const box = (el: Element) => {
      const s = gate.getBoundingClientRect(), r = el.getBoundingClientRect();
      return { l: r.left - s.left, t: r.top - s.top, w: r.width, h: r.height, W: s.width, H: s.height };
    };

    // Get "For you" ready while the door is showing, so its glass morphs right after the tap:
    // its photos load, and its page is laid out once out of sight (the browser's first layout of all
    // that text is what makes the morph wait; the second time is ten times faster).
    let warmBox: HTMLDivElement | null = null;
    const warmUp = async () => {
      for (const p of photos.current) {
        const img = new window.Image();
        img.sizes = p.sizes;
        img.srcset = p.srcSet;
        img.src = p.src;
      }
      const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
      if (conn?.saveData) return;
      try {
        const html = await (await fetch(forYou.current)).text();
        const page = new DOMParser().parseFromString(html, "text/html").querySelector("#contenido");
        if (!page || !gate.isConnected) return;
        page.querySelectorAll("script, [id]").forEach((el) => (el.tagName === "SCRIPT" ? el.remove() : el.removeAttribute("id")));
        warmBox = document.createElement("div");
        warmBox.className = "g-warm";
        warmBox.setAttribute("aria-hidden", "true");
        warmBox.setAttribute("inert", "");
        warmBox.innerHTML = page.innerHTML;
        document.body.append(warmBox);
        void warmBox.offsetHeight;
      } catch {}
      warmBox?.remove();
      warmBox = null;
    };
    const warm = window.setTimeout(warmUp, html.classList.contains("gate-intro") ? 4200 : 1200);

    // Lights in the building windows come and go.
    const wins = $$<SVGElement>(".win");
    const blink = reduce ? 0 : window.setInterval(() => wins[(Math.random() * wins.length) | 0]?.classList.toggle("on"), 600);

    // The highlight on the glass follows the pointer.
    const onMove = (e: PointerEvent) => {
      for (const g of $$(".glass")) {
        const r = g.getBoundingClientRect();
        g.style.setProperty("--mx", `${e.clientX - r.left}px`);
        g.style.setProperty("--my", `${e.clientY - r.top}px`);
      }
    };
    gate.addEventListener("pointermove", onMove, { passive: true });

    // ---------------- intro ----------------
    let stopIntro = () => {};
    const playIntro = html.classList.contains("gate-intro");
    (window as W).__gateReady = true;
    if (playIntro) {
      introOn.current = true;
      try { sessionStorage.setItem(INTRO_KEY, "1"); } catch {}
      let cancelled = false;
      const A: Animation[] = [];
      const added: Element[] = [];
      const ov = $(".g-intro");
      const done = () => {
        if (!introOn.current) return;
        introOn.current = false;
        A.forEach((x) => { try { x.finish(); } catch {} });
        html.classList.remove("gate-intro");
        A.forEach((x) => x.cancel());
        added.forEach((x) => x.remove());
        ov.removeEventListener("click", onTap);
        removeEventListener("keydown", onKey);
      };
      // Any key ends it; Tab then lands on the buttons as usual.
      const onKey = () => done();
      // A tap during the intro ends it and, if it fell where a button (or the language link) will be, opens it:
      // the buttons work from the first moment, the intro never stands in the way.
      const onTap = (e: globalThis.MouseEvent) => {
        const hit = $$(".choice, .g-lang").find((el) => {
          const r = el.getBoundingClientRect();
          return e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
        });
        done();
        hit?.click();
      };
      stopIntro = () => { cancelled = true; done(); };
      ov.addEventListener("click", onTap);
      addEventListener("keydown", onKey);

      const run = () => {
        if (cancelled) return;
        const ch = $$(".choice"), logo = $(".g-logo");
        const S = box(gate), c = ch.map(box), L = box(logo);
        const cx = S.W / 2, cy = Math.min(S.H * 0.45, c[0].t - 70);
        const R = 46, ringR = R + 16, circ = 2 * Math.PI * ringR;
        const NS = "http://www.w3.org/2000/svg";
        const svg = document.createElementNS(NS, "svg");
        svg.setAttribute("class", "drops");
        svg.setAttribute("viewBox", `0 0 ${S.W} ${S.H}`);
        svg.innerHTML = `<circle class="ring" cx="${cx}" cy="${cy}" r="${ringR}" fill="none" stroke="#7FB0FF" stroke-width="2.5" stroke-linecap="round" transform="rotate(-90 ${cx} ${cy})" stroke-dasharray="${circ}" stroke-dashoffset="${circ}"/>
<g filter="url(#ao-goo)">${ch.map(() => `<circle class="d" cx="${cx}" cy="${cy}" r="${R}" fill="url(#ao-drop)"/>`).join("")}</g>`;
        const il = document.createElement("img");
        il.className = "ilogo";
        il.src = "/brand/asfra-logo-256.webp";
        il.alt = "";
        Object.assign(il.style, { left: `${cx}px`, top: `${cy}px` });
        $(".curtain", ov).after(svg);
        ov.append(il);
        added.push(svg, il);
        const drops = Array.from(svg.querySelectorAll<SVGCircleElement>(".d"));
        const ring = svg.querySelector(".ring")!;
        for (const d of drops) { d.style.transformBox = "fill-box"; d.style.transformOrigin = "center"; }
        const a = (el: Element, kf: Keyframe[], ms: number, ease = EASE, delay = 0) => { const k = anim(el, kf, ms, ease, delay); A.push(k); return k; };

        // 1 · a pearl of light forms, the logo appears inside, a ring closes around it
        for (const d of drops) a(d, [{ transform: "scale(0)" }, { transform: "scale(1)" }], 750, SPRING, 100);
        a(il, [{ opacity: 0, transform: "scale(.5)" }, { opacity: 1, transform: "scale(1)" }], 600, SPRING, 350);
        a(ring, [{ strokeDashoffset: circ, opacity: 1 }, { strokeDashoffset: 0, opacity: 1 }], 800, INOUT, 350);
        a(ring, [{ opacity: 1 }, { opacity: 0 }], 300, EASE, 1150);
        // 2 · the pearl pulses, then splits in drops that travel to the buttons
        const t = c.map((b) => [b.l + b.w / 2 - cx, b.t + b.h / 2 - cy]);
        drops.forEach((d, i) =>
          a(d, [{ transform: "translate(0,0) scale(1)" }, { transform: "translate(0,0) scale(1.12)", offset: 0.2 }, { transform: `translate(${t[i][0]}px,${t[i][1]}px) scale(.9)` }], 1050, INOUT, 1150),
        );
        // the logo rises to its place at the top
        const lx = L.l + L.w / 2 - cx, ly = L.t + L.h / 2 - cy, ls = L.w / 76;
        a(il, [{ transform: "translate(0,0) scale(1)" }, { transform: `translate(${lx}px,${ly}px) scale(${ls})` }], 900, INOUT, 1350);
        // 3 · night turns to day
        a($(".curtain", ov), [{ opacity: 1 }, { opacity: 0 }], 900, EASE, 1800);
        // 4 · each drop opens into its glass button
        ch.forEach((el, i) => {
          const b = c[i], ix = Math.max(0, (b.w - 2 * R * 0.9) / 2), iy = Math.max(0, (b.h - 2 * R * 0.9) / 2);
          a(el, [{ opacity: 1, clipPath: `inset(${iy}px ${ix}px round ${R}px)` }, { opacity: 1, clipPath: "inset(-60px round 90px)" }], 750, SPRING, 2150 + i * 90);
          a(drops[i], [{ opacity: 1 }, { opacity: 0 }], 250, EASE, 2200 + i * 90);
          a($(".obj", el), [{ opacity: 0, transform: "translateY(-40px) scale(.6)" }, { opacity: 1, transform: "none" }], 800, SPRING, 2450 + i * 90);
          a($(".txt", el), [{ opacity: 0, transform: "translateX(18px)" }, { opacity: 1, transform: "none" }], 600, EASE, 2550 + i * 90);
          a($(".go", el), [{ opacity: 0, transform: "scale(0)" }, { opacity: 1, transform: "scale(1)" }], 600, SPRING, 2700 + i * 90);
        });
        // 5 · the headline rises word by word
        $$(".g-top h1 .w > span").forEach((w, i) => a(w, [{ translate: "0 110%" }, { translate: "0 0" }], 800, SPRING, 2000 + i * 70));
        a($(".g-top p"), [{ opacity: 0, transform: "translateY(10px)" }, { opacity: 1, transform: "none" }], 600, EASE, 2600);
        a($(".g-lang"), [{ opacity: 0 }, { opacity: 1 }], 600, EASE, 2800);
        a(logo, [{ opacity: 0 }, { opacity: 1 }], 1, EASE, 2250);
        a(il, [{ opacity: 1 }, { opacity: 0 }], 1, EASE, 2251);
        a($(".skip", ov), [{ opacity: 1 }, { opacity: 0 }], 300, EASE, 2300);
        Promise.all(A.map((x) => x.finished)).then(done, () => {});
      };
      if (document.fonts?.ready) document.fonts.ready.then(run); else run();
    }

    return () => {
      // Leaving (or hidden by the router while another page shows): put everything back as it was.
      stopIntro();
      html.classList.remove("on-gate");
      window.clearInterval(blink);
      window.clearTimeout(warm);
      warmBox?.remove();
      gate.removeEventListener("pointermove", onMove);
      clearScripted();
      $$(".act").forEach((el) => el.classList.remove("act"));
      busy.current = false;
    };
  }, []);

  const go = async (e: MouseEvent<HTMLAnchorElement>, who: ObjectName, href: string) => {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    if (busy.current || introOn.current) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || typeof document.startViewTransition !== "function") {
      router.push(href);
      return;
    }
    busy.current = true;
    const btn = e.currentTarget;
    const gate = root.current!;
    const others = gate.querySelectorAll(`.choice:not([data-go="${who}"])`);
    // 1 · a jelly press, the object does its little action, the rest steps back
    btn.animate([{ scale: ".95" }, { scale: "1.04 .97", offset: 0.35 }, { scale: ".99 1.02", offset: 0.65 }, { scale: "1" }], { duration: 600, easing: "ease-out", fill: "both" });
    btn.classList.add("act");
    for (const el of others) {
      el.animate([{ opacity: 1, transform: "scale(1)" }, { opacity: 0, transform: "scale(.88) translateY(24px)" }], { duration: 450, delay: 260, easing: EASE, fill: "both" });
    }
    for (const el of gate.querySelectorAll(".g-top, .g-lang")) {
      el.animate([{ opacity: 1, transform: "none" }, { opacity: 0, transform: "translateY(-28px)" }], { duration: 450, delay: 260, easing: EASE, fill: "both" });
    }
    await new Promise((r) => setTimeout(r, 540));
    // 2 · the glass morphs into the next page's header (or its video); for agencies and the pilot night spreads from the button
    const r = btn.getBoundingClientRect();
    document.documentElement.style.setProperty("--vt-x", `${r.left + r.width / 2}px`);
    document.documentElement.style.setProperty("--vt-y", `${r.top + r.height / 2}px`);
    router.push(href, { transitionTypes: [`door-${who}`] });
  };

  const door = (who: ObjectName, d: Door, tint = "") => (
    <ViewTransition name={`door-${who}`} share="morph" default="none">
      <Link href={d.href} className={`glass choice${tint}`} data-go={who} onClick={(e) => go(e, who, d.href)}>
        <GlassObject name={who} />
        <span className="txt">
          <b>{d.title}</b>
          <small>{d.text}</small>
        </span>
        <span className="go" aria-hidden="true">
          →
        </span>
      </Link>
    </ViewTransition>
  );

  return (
    // The rest of the door steps back while the chosen glass morphs (for agencies, the night covers it).
    <ViewTransition exit={{ "door-you": "door-recede", "door-agencies": "door-hold", "door-pilot": "door-hold", default: "none" }} default="none">
      <div className="gate" ref={root} data-lenis-prevent>
        <GlassDefs />
        <Sky dots />
        <div className="g-entry">
          <div className="g-top">
            <Image className="g-logo" src="/brand/asfra-logo.png" alt={logoAlt} width={60} height={60} priority />
            <h1>
              {title.split(" ").map((w, i) => (
                <span key={i}>
                  {i ? " " : null}
                  <span className="w">
                    <span>{w}</span>
                  </span>
                </span>
              ))}
            </h1>
            <p>{sub}</p>
          </div>
          <div className={`g-choices${pilot ? " three" : ""}`}>
            {door("you", you)}
            {door("agencies", agencies, " blue")}
            {pilot ? door("pilot", pilot, " sky") : null}
          </div>
          <Link className="g-lang" href={other.href} hrefLang={other.lang} lang={other.lang}>
            {other.label}
          </Link>
        </div>
        <div className="g-intro">
          <div className="curtain" aria-hidden="true">
            <span className="blob b1" />
            <span className="blob b3" />
          </div>
          <button className="skip" type="button">
            {skip}
          </button>
        </div>
      </div>
    </ViewTransition>
  );
}

