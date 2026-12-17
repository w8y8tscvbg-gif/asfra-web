import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import { DoorPage, GlassHero, SERVICE_PHOTO_SIZES } from "@/components/gate/GlassHero";
import { GlassDefs, Sky } from "@/components/gate/objects";
import { HomeMotion } from "@/components/home/HomeMotion";
import { QuoteSection } from "@/components/home/QuoteSection";
import { StatesTour } from "@/components/home/StatesTour";
import { AboutUs, Faq } from "@/components/home/TrustSections";
import { hasLocale, localePath } from "@/i18n/config";
import { getDictionary } from "@/i18n/getDictionary";
import { alternates } from "@/lib/seo";
import { SERVICE_SLUGS } from "@/lib/site";
import { getFlatMap } from "@/lib/usMap";

export async function generateMetadata({ params }: PageProps<"/[lang]/para-ti">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = await getDictionary(lang);
  const title = t.forYouPage.metaTitle, description = t.meta.forYouDescription;
  return { title, description, alternates: alternates(lang, "/para-ti"), openGraph: { title, description, url: localePath(lang, "/para-ti") } };
}

const rise = (i: number) => ({ "--i": i }) as CSSProperties;

/** "For you": what the old long home had for people, in order — services, how it works, where, who, questions, quote. */
export default async function ForYouPage({ params }: PageProps<"/[lang]/para-ti">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = await getDictionary(lang);
  const p = t.forYouPage, h = t.home;

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: h.faq.items.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  };

  return (
    <DoorPage>
      <div className="home">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd).replace(/</g, "\\u003c") }} />
        <section className="g-band">
          <GlassDefs />
          <Sky />
          <div className="g-in">
            <GlassHero who="you" title={p.title} sub={p.sub} />
            <div className="glass g-card g-rise" style={rise(0)}>
              <p className="g-lead">{h.forYou.sub}</p>
              <a className="g-btn" href="#cotizar">
                {h.forYou.cta} ↓
              </a>
            </div>
            <div className="glass g-card g-rise scroll-mt-28" id="servicios" style={rise(1)}>
              <h2>{p.services}</h2>
              <ul className="g-svc">
                {SERVICE_SLUGS.map((slug) => (
                  <li key={slug}>
                    <Link href={localePath(lang, `/servicios/${slug}`)}>
                      <Image src={`/servicios/${slug}.jpg`} alt="" width={720} height={480} sizes={SERVICE_PHOTO_SIZES} />
                      <span>
                        <b>{t.serviceList[slug].name}</b>
                        {t.serviceList[slug].short}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              <a className="g-btn" href="#cotizar">
                {h.forYou.cta} ↓
              </a>
            </div>
            <div className="glass g-card g-rise" style={rise(2)}>
              <h2>{p.how}</h2>
              <ol className="g-steps">
                {h.how.steps.map(([a, b]) => (
                  <li key={a}>
                    <div>
                      <b>{a}</b>
                      <span>{b}</span>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <StatesTour map={getFlatMap()} t={{ ...h.states, counters: t.states.counters }} n="01" />
        <AboutUs t={h.about} n="02" />
        <Faq t={h.faq} n="03" />
        <QuoteSection lang={lang} t={t} home n="04" />
        <HomeMotion />
      </div>
    </DoorPage>
  );
}
