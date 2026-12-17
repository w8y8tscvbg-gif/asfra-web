"use client";
import { useEffect, useState } from "react";
import { hasGpc, onPrivacyChoice, savedOptOut, setOptOut } from "@/lib/privacyChoice";

export type PrivacyChoicesText = {
  on: string;
  off: string;
  gpc: string;
  optOut: string;
  optIn: string;
};

/**
 * The "No vender ni compartir" switch on the privacy page. It only changes this browser: the pixel stops at once.
 * With Global Privacy Control on, the browser already said no and there is nothing to press.
 */
export function PrivacyChoices({ t }: { t: PrivacyChoicesText }) {
  const [state, setState] = useState<"loading" | "gpc" | "out" | "in">("loading");

  useEffect(() => {
    const sync = () => setState(hasGpc() ? "gpc" : savedOptOut() ? "out" : "in");
    sync();
    return onPrivacyChoice(sync);
  }, []);

  if (state === "loading") return null;

  return (
    <div className="mt-4 rounded-2xl border border-navy/10 p-4">
      <p role="status" className="leading-relaxed text-navy/85">
        {state === "gpc" ? t.gpc : state === "out" ? t.off : t.on}
      </p>
      {state !== "gpc" ? (
        <button
          type="button"
          onClick={() => setOptOut(state === "in")}
          className="mt-3 inline-flex min-h-11 items-center rounded-full bg-navy px-5 text-sm font-semibold text-white hover:bg-royal"
        >
          {state === "in" ? t.optOut : t.optIn}
        </button>
      ) : null}
    </div>
  );
}
