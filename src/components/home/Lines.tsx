import type { ElementType } from "react";

/**
 * Heading whose lines rise one by one with the scroll (driven by HomeMotion). Text wrapped in
 * *asterisks* becomes the colored word that gets underlined.
 */
export function Lines({ as: Tag = "h2", lines, className = "" }: { as?: ElementType; lines: readonly string[]; className?: string }) {
  return (
    <Tag className={`jl ${className}`}>
      {lines.map((l, i) => (
        <span className="ln" key={i}>
          <span>
            {l.split(/(\*[^*]+\*)/).map((part, j) =>
              part.startsWith("*") && part.endsWith("*") ? <em key={j}>{part.slice(1, -1)}</em> : part,
            )}
          </span>
        </span>
      ))}
    </Tag>
  );
}

/** Small numbered label above a section: "01 · Para ti". */
export function Mono({ n, children, white = false }: { n?: string; children: React.ReactNode; white?: boolean }) {
  return (
    <span className={`mono${white ? " w" : ""}`}>
      {n ? <b>{n}</b> : null}
      {children}
    </span>
  );
}
