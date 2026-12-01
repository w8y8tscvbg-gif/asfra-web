import { QuoteWizard } from "@/components/forms/QuoteWizard";
import { RevealText } from "@/components/motion/RevealText";
import { container } from "@/components/ui/styles";
import { localePath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/es";
import { SERVICE_SLUGS, whatsappLink, type ServiceSlug } from "@/lib/site";
import { Lines, Mono } from "./Lines";
import { OpenBadge } from "./TrustSections";

export function serviceNames(t: Dictionary) {
  return Object.fromEntries(SERVICE_SLUGS.map((s) => [s, t.serviceList[s].name])) as Record<ServiceSlug, string>;
}

/** The quote form (step by step). On the home page it is part 4 of the approved design. */
export function QuoteSection({
  lang,
  t,
  title,
  defaultService,
  home = false,
  n,
}: {
  lang: Locale;
  t: Dictionary;
  title?: string;
  defaultService?: ServiceSlug;
  home?: boolean;
  n?: string;
}) {
  const wizard = (
    <QuoteWizard
      lang={lang}
      t={{ ...t.wizard, whatsappWithData: t.quote.whatsappWithData, whatsappText: t.quote.whatsappText }}
      services={SERVICE_SLUGS.map((slug) => ({ slug, name: t.serviceList[slug].name }))}
      defaultService={defaultService}
      privacyHref={localePath(lang, "/privacidad")}
      home={home}
    />
  );

  if (home) {
    return (
      <section className="f-sec" id="cotizar">
        <div className="in">
          <Mono n={n}>{t.quote.eyebrow}</Mono>
          <Lines lines={t.home.quote.title} />
          <p className="sub">{t.home.quote.sub}</p>
          <OpenBadge openText={t.home.about.open} closedText={t.home.about.closed} />
          <div className="rv">{wizard}</div>
          <p className="f-alt">
            {t.quote.preferWhatsapp}{" "}
            <a href={whatsappLink(t.quote.whatsappText)} target="_blank" rel="noopener noreferrer">
              {t.quote.whatsappCta}
            </a>
          </p>
        </div>
      </section>
    );
  }

  return (
    <section id="cotizar" className="scroll-mt-28 py-24 pb-32 sm:py-32">
      <div className={`${container} grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-16`}>
        <div>
          <p className="eyebrow">{t.quote.eyebrow}</p>
          <RevealText as="h2" className="mt-4 text-[2.6rem] leading-none sm:text-6xl">
            {title ?? t.quote.title}
          </RevealText>
          <p className="mt-5 max-w-sm text-lg text-navy/70">{t.home.quote.sub}</p>
        </div>
        <div className="home min-w-0">{wizard}</div>
      </div>
    </section>
  );
}
