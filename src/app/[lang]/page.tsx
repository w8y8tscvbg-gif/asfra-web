import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Autopilot } from "@/components/home/Autopilot";
import { ForAgencies } from "@/components/home/ForAgencies";
import { HeroDeck } from "@/components/home/HeroDeck";
import { HomeMotion } from "@/components/home/HomeMotion";
import { HowItWorks } from "@/components/home/HowItWorks";
import { Lines, Mono } from "@/components/home/Lines";
import { QuoteSection } from "@/components/home/QuoteSection";
import { StatesTour } from "@/components/home/StatesTour";
import { AboutUs, Faq, HaveReady } from "@/components/home/TrustSections";
import { hasLocale, localePath } from "@/i18n/config";
import { getDictionary } from "@/i18n/getDictionary";
import { alternates } from "@/lib/seo";
import { SERVICE_SLUGS } from "@/lib/site";
import { getFlatMap } from "@/lib/usMap";

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = await getDictionary(lang);
  return {
    title: t.meta.homeTitle,
    description: t.meta.homeDescription,
    alternates: alternates(lang, "/"),
    openGraph: { title: t.meta.homeTitle, description: t.meta.homeDescription, url: localePath(lang, "/") },
  };
}

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = await getDictionary(lang);
  const h = t.home;

  const services = SERVICE_SLUGS.map((slug) => ({ slug, name: t.serviceList[slug].name, text: t.serviceList[slug].description }));
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: h.faq.items.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  };

  // The autopilot section (04) is only in Spanish; the sections after it are numbered accordingly.
  const showAutopilot = lang === "es";
  const num = (i: number) => String(i + (showAutopilot ? 1 : 0)).padStart(2, "0");

  return (
    <div className="home">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd).replace(/</g, "\\u003c") }} />

      {/* 1 · The title opens and the logo deals the six services */}
      <HeroDeck
        lead={[h.hero.lead[0], h.hero.lead[1]]}
        word={h.hero.word}
        services={services}
        t={h.hero}
        agencyHref={localePath(lang, "/agencias")}
      />

      {/* 2 · For you, how it works, for agencies */}
      <section className="jst">
        <div className="in">
          <Mono n="01">{h.forYou.eyebrow}</Mono>
          <Lines lines={h.forYou.title} />
          <p>{h.forYou.sub}</p>
          <a className="btn blue" href="#cotizar">
            {h.forYou.cta} ↗
          </a>
        </div>
      </section>
      <HowItWorks t={h.how} n="02" />
      <ForAgencies t={h.agencies} n="03" href={localePath(lang, "/agencias")} />
      {showAutopilot ? <Autopilot n="04" /> : null}

      {/* 3 · Where we work */}
      <StatesTour map={getFlatMap()} t={{ ...h.states, counters: t.states.counters }} n={num(4)} />

      {/* About us, questions, what to have ready */}
      <AboutUs t={h.about} n={num(5)} />
      <Faq t={h.faq} n={num(6)} />
      <HaveReady t={h.ready} n={num(7)} />

      {/* 4 · The quote form, step by step */}
      <QuoteSection lang={lang} t={t} home n={num(8)} />

      <HomeMotion />
    </div>
  );
}
