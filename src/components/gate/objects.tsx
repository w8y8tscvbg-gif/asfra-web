/**
 * The two little 3D objects of the entry (approved demo v3): a shield "for you" and a building "for agencies".
 * Drawn in SVG with a light edge, a shade side and a cast shadow. The markup is injected as a string so
 * CSS can animate its parts (a <use> shadow tree would not be reachable). Gradients live once in <GlassDefs />.
 */
import type { CSSProperties } from "react";

let wins = "";
let k = 0;
for (let r = 0; r < 4; r++) {
  for (let c = 0; c < 3; c++) wins += `<rect class="win" style="--k:${k++}" x="${35 + c * 9}" y="${(45 + r * 10 - c * 2.4).toFixed(1)}" width="6" height="6.5" rx="1.2"/>`;
  for (let c = 0; c < 2; c++) wins += `<rect class="win" style="--k:${k++}" x="${69 + c * 9}" y="${(41 + r * 10 + c * 3.6).toFixed(1)}" width="5" height="6.5" rx="1.2" opacity=".8"/>`;
}

const SHIELD = "M60 12 98 26v32c0 26-17 44-38 52-21-8-38-26-38-52V26z";

export const OBJECTS = {
  you: `<ellipse class="shadow" cx="60" cy="113" rx="30" ry="5" fill="#0A2F87"/>
<g class="float"><g class="shield">
<path d="${SHIELD}" fill="url(#ao-s)"/>
<path d="M60 22 89 33v25c0 20-13 34-29 41-16-7-29-21-29-41V33z" fill="url(#ao-s2)" opacity=".55"/>
<path d="M60 12 98 26v32c0 26-17 44-38 52z" fill="#0A2F87" opacity=".3"/>
<path d="M60 12 22 26v32" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="2.5" stroke-linecap="round"/>
<ellipse cx="40" cy="34" rx="9" ry="4" fill="#fff" opacity=".45" transform="rotate(-24 40 34)"/>
<g clip-path="url(#ao-cs)"><rect class="glint" x="30" y="0" width="16" height="120" fill="#fff" transform="skewX(-18)"/></g>
<path class="check" d="M43 61 55 73 79 47" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
</g></g>
<g fill="#7FB0FF"><circle class="spark" cx="14" cy="30" r="4"/><circle class="spark" cx="106" cy="20" r="3"/><circle class="spark" cx="106" cy="84" r="3.5"/><circle class="spark" cx="18" cy="88" r="2.5"/></g>`,
  agencies: `<ellipse class="shadow" cx="58" cy="113" rx="34" ry="5" fill="#061D57"/>
<g class="float">
<path d="M64 22V10" stroke="#9CC2FF" stroke-width="2" stroke-linecap="round"/><circle class="beacon" cx="64" cy="9" r="2.6" fill="#7FB0FF"/>
<path d="M30 34 64 22v86H30z" fill="url(#ao-f)"/>
<path d="M64 22l24 10v76H64z" fill="url(#ao-side)"/>
<path d="M30 34 64 22l24 10-34 12z" fill="url(#ao-roof)"/>
<path d="M30 34 64 22M30 34v74" stroke="#fff" stroke-opacity=".75" stroke-width="2" stroke-linecap="round"/>
<g>${wins}</g>
<rect x="44" y="88" width="16" height="20" rx="2" fill="#061D57"/>
<rect class="door" x="44" y="88" width="16" height="20" rx="2" fill="#9CC2FF"/>
<g class="bubble"><rect x="78" y="12" width="36" height="26" rx="10" fill="#fff"/><path d="M84 36l-4 8 10-6z" fill="#fff"/><path d="M89 25l5 5 10-10" fill="none" stroke="#005DFF" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></g>
</g>`,
  pilot: `<ellipse class="shadow" cx="60" cy="113" rx="28" ry="5" fill="#0A2F87"/>
<g class="float"><g class="phone" transform="rotate(8 60 58)">
<rect x="34" y="7" width="54" height="100" rx="13" fill="#061D57"/>
<rect x="31" y="6" width="54" height="100" rx="13" fill="#0E1A3D"/>
<rect x="35" y="10" width="46" height="92" rx="9.5" fill="url(#ao-s)"/>
<path d="M35 19.5a9.5 9.5 0 0 1 9.5-9.5H81L35 72z" fill="#fff" opacity=".16"/>
<rect x="50" y="13.5" width="16" height="4.6" rx="2.3" fill="#0E1A3D"/>
<g class="play"><circle cx="58" cy="47" r="14.5" fill="#fff"/><path d="M53.6 39.8v14.4a1.2 1.2 0 0 0 1.8 1l12-7.2a1.2 1.2 0 0 0 0-2l-12-7.2a1.2 1.2 0 0 0-1.8 1z" fill="#005DFF"/></g>
<g fill="#fff">${[8, 15, 11, 20, 13, 17, 9].map((h, i) => `<rect class="bar" style="--k:${i}" x="${40.5 + i * 5.2}" y="${82 - h / 2}" width="3" height="${h}" rx="1.5"/>`).join("")}</g>
</g>
<g class="bubble"><rect x="80" y="10" width="36" height="26" rx="10" fill="#fff"/><path d="M86 34l-4 8 10-6z" fill="#fff"/><path d="M91 23l5 5 10-10" fill="none" stroke="#005DFF" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></g>
</g>`,
} as const;

export type ObjectName = keyof typeof OBJECTS;

export function GlassObject({ name, className = "" }: { name: ObjectName; className?: string }) {
  return (
    <svg
      className={`obj ${className}`}
      viewBox="0 0 120 120"
      aria-hidden="true"
      focusable="false"
      dangerouslySetInnerHTML={{ __html: OBJECTS[name] }}
    />
  );
}

/** Gradients, clip and the "goo" filter of the intro drops. Render once per page that shows an object. */
export function GlassDefs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="ao-s" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#6BA4FF" />
          <stop offset=".5" stopColor="#005DFF" />
          <stop offset="1" stopColor="#0A2F87" />
        </linearGradient>
        <linearGradient id="ao-s2" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#9CC2FF" />
          <stop offset="1" stopColor="#1F6BFF" />
        </linearGradient>
        <linearGradient id="ao-f" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4A8CFF" />
          <stop offset="1" stopColor="#0045C8" />
        </linearGradient>
        <linearGradient id="ao-side" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0A2F87" />
          <stop offset="1" stopColor="#061D57" />
        </linearGradient>
        <linearGradient id="ao-roof" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#BFD6FF" />
          <stop offset="1" stopColor="#6BA4FF" />
        </linearGradient>
        <radialGradient id="ao-drop" cx=".38" cy=".32" r=".75">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset=".55" stopColor="#DCE8FF" />
          <stop offset="1" stopColor="#7FB0FF" />
        </radialGradient>
        <clipPath id="ao-cs">
          <path d={SHIELD} />
        </clipPath>
        <filter id="ao-goo" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="12" result="b" />
          <feColorMatrix in="b" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -10" result="g" />
          <feComposite in="SourceGraphic" in2="g" operator="atop" />
        </filter>
      </defs>
    </svg>
  );
}

/** The moving brand light behind the glass. */
export function Sky({ night = false, dots = false }: { night?: boolean; dots?: boolean }) {
  return (
    <div className={`g-sky${night ? " night" : ""}`} aria-hidden="true">
      <span className="blob b1" />
      <span className="blob b2" />
      <span className="blob b3" />
      {night ? null : <span className="blob b4" />}
      {dots ? DOTS.map((d, i) => <span key={i} className="dot" style={d} />) : null}
    </div>
  );
}

// Floating specks of light, from a fixed seed so server and browser draw the same ones.
const DOTS = (() => {
  let s = 7;
  const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  return Array.from({ length: 10 }, () => {
    const z = 6 + rnd() * 16;
    return {
      width: `${z.toFixed(1)}px`,
      height: `${z.toFixed(1)}px`,
      left: `${(rnd() * 100).toFixed(1)}%`,
      top: `${(100 + rnd() * 20).toFixed(1)}%`,
      opacity: Number((0.35 + rnd() * 0.5).toFixed(2)),
      animationDuration: `${(16 + rnd() * 18).toFixed(1)}s`,
      animationDelay: `${(-rnd() * 30).toFixed(1)}s`,
      "--dx": `${((rnd() - 0.5) * 30).toFixed(1)}vw`,
    } as CSSProperties;
  });
})();
