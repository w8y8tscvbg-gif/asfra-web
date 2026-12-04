import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import { AgencyRegister } from "@/components/agencies/AgencyRegister";
import { Reveal } from "@/components/motion/Reveal";
import { RevealText } from "@/components/motion/RevealText";
import { container } from "@/components/ui/styles";
import { DoorPage, GlassHero } from "@/components/gate/GlassHero";
import { GlassDefs, Sky } from "@/components/gate/objects";
import { AUTOPILOT_PATH, autopilot, autopilotMeta } from "@/content/autopilot";
import { hasLocale, localePath } from "@/i18n/config";
import { getDictionary } from "@/i18n/getDictionary";
import { alternates } from "@/lib/seo";
import { contact } from "@/lib/site";
import { getUsMap } from "@/lib/usMap";

const rise = (i: number) => ({ "--i": i }) as CSSProperties;

export async function generateMetadata({ params }: PageProps<"/[lang]/agencias">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = await getDictionary(lang);
  return {
    title: t.meta.agenciesTitle,
    description: t.meta.agenciesDescription,
    alternates: alternates(lang, "/agencias"),
    openGraph: { title: t.meta.agenciesTitle, description: t.meta.agenciesDescription, url: localePath(lang, "/agencias") },
  };
}

export default async function AgenciesPage({ params }: PageProps<"/[lang]/agencias">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = await getDictionary(lang);
  const map = getUsMap();
  // The social media service is offered in Spanish only.
  const showAutopilot = lang === "es";

  return (
    <DoorPage>
      <section className="g-band night">
        <GlassDefs />
        <Sky night />
        <div className="g-in">
          <GlassHero who="agencies" title={t.agencyHub.title} sub={t.agencyHub.sub} />
          <div className={`g-offers${showAutopilot ? "" : " one"}`}>
            <article className="glass g-card g-offer g-rise" style={rise(0)}>
              <span className="g-tag">{t.agencyHub.leadsTag}</span>
              <h2>{t.agenciesPage.title}</h2>
              <p>{t.agenciesPage.lead}</p>
              <ul className="g-chips">
                {t.audiences.agencies.items.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
              <a className="g-btn" href="#registro">
                {t.agenciesPage.cta} ↓
              </a>
            </article>
            {showAutopilot ? (
              <article className="glass g-card g-offer g-rise" style={rise(1)}>
                <span className="g-tag">{autopilot.name}</span>
                <h2>{autopilot.hero.title.join(" ").replace(/\*/g, "")}.</h2>
                <p>{autopilot.hero.text}</p>
                <div className="g-facts">
                  {autopilot.hero.facts.map(([big, small]) => (
                    <div key={big}>
                      <b>{big}</b>
                      {small}
                    </div>
                  ))}
                </div>
                <Link className="g-btn" href={localePath(lang, AUTOPILOT_PATH)}>
                  {autopilotMeta.cta} →
                </Link>
              </article>
            ) : null}
          </div>
          <p className="g-note g-rise" style={rise(2)}>
            <a href={contact.whatsappUrl} target="_blank" rel="noopener noreferrer">
              {t.agencyHub.whatsapp}
            </a>
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className={container}>
          <RevealText as="h2" className="text-4xl sm:text-5xl">
            {t.agenciesPage.stepsTitle}
          </RevealText>
          <Reveal
            as="ol"
            stagger={0.1}
            className="-mx-5 mt-10 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0"
          >
            {t.agenciesPage.steps.map((s, i) => (
              <li key={s.title} className="w-[78%] shrink-0 snap-start rounded-[22px] border border-navy/10 bg-royal/[0.05] p-6 sm:w-auto">
                <span className="font-display text-sm font-medium text-royal">0{i + 1}</span>
                <h3 className="mt-8 text-2xl leading-tight">{s.title}</h3>
                <p className="mt-2 text-[15px] text-navy/70">{s.text}</p>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      <section id="registro" className="scroll-mt-28 pb-32 pt-8 sm:pb-40">
        <div className={container}>
          <AgencyRegister
            lang={lang}
            t={{ agencyForm: t.agencyForm, validation: t.validation, quote: t.quote }}
            map={map}
            mapLabel={t.hero.mapLabel}
            mapTitle={t.agenciesPage.mapTitle}
          />
        </div>
      </section>
    </DoorPage>
  );
}
