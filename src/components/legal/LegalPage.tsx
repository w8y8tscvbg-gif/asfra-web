import { Fragment } from "react";
import { container } from "@/components/ui/styles";
import type { LegalDoc } from "@/content/legal";
import { PrivacyChoices } from "./PrivacyChoices";

/** Turns **text** into bold. */
function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*\*[^*]+\*\*)/).map((part, i) =>
        part.startsWith("**") ? <strong key={i} className="font-semibold text-navy">{part.slice(2, -2)}</strong> : <Fragment key={i}>{part}</Fragment>,
      )}
    </>
  );
}

/** Privacy Policy / Terms of Use, written to be read on a phone. */
export function LegalPage({ doc, updatedLabel }: { doc: LegalDoc; updatedLabel: string }) {
  return (
    <article className="pb-24 pt-36 sm:pt-44">
      <div className={`${container} max-w-3xl`}>
        <h1 className="text-[2.6rem] leading-none sm:text-6xl">{doc.title}</h1>
        <p className="mt-4 text-sm text-navy/60">
          {updatedLabel}: {doc.updated}
        </p>
        <p className="mt-6 text-lg leading-relaxed text-navy/80">{doc.intro}</p>
        {doc.sections.map((s, i) => (
          <section key={s.h} id={s.id} className="mt-10 scroll-mt-28">
            <h2 className="flex items-baseline gap-3 text-2xl">
              <span className="font-mono text-sm text-royal">{String(i + 1).padStart(2, "0")}</span>
              {s.h}
            </h2>
            {s.p?.map((x) => (
              <p key={x} className="mt-3 leading-relaxed text-navy/80">
                <Rich text={x} />
              </p>
            ))}
            {s.ul ? (
              <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-navy/80">
                {s.ul.map((x) => (
                  <li key={x}>
                    <Rich text={x} />
                  </li>
                ))}
              </ul>
            ) : null}
            {s.box ? (
              <p className="mt-4 rounded-2xl bg-royal/[0.06] p-4 leading-relaxed text-navy/85">
                <Rich text={s.box} />
              </p>
            ) : null}
            {s.choices && doc.choices ? <PrivacyChoices t={doc.choices} /> : null}
          </section>
        ))}
      </div>
    </article>
  );
}
