import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DoorPage } from "@/components/gate/GlassHero";
import { HomeMotion } from "@/components/home/HomeMotion";
import { WebDesign } from "@/components/home/WebDesign";
import { WEB_DESIGN_PATH, webDesign } from "@/content/paginas-web";
import { hasLocale, localePath } from "@/i18n/config";
import { alternates } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

export async function generateMetadata({ params }: PageProps<"/[lang]/paginas-web">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const { title, description } = webDesign[lang].meta;
  return {
    title,
    description,
    alternates: alternates(lang, WEB_DESIGN_PATH),
    openGraph: { title, description, url: localePath(lang, WEB_DESIGN_PATH) },
  };
}

/** "Páginas web": the website design service, in Spanish (/paginas-web) and English (/en/paginas-web). */
export default async function WebDesignPage({ params }: PageProps<"/[lang]/paginas-web">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = webDesign[lang];
  const url = `${SITE_URL}${localePath(lang, WEB_DESIGN_PATH)}`;
  // Service data for search engines: the three one-time plans.
  // Prices await Julián's approval, so no price goes to Google yet: once approved, add to each offer
  // price: p.price, priceCurrency: "USD" (one-time, so no billingDuration).
  const serviceLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: t.hero.name,
    serviceType: lang === "es" ? "Diseño de páginas web" : "Website design",
    description: t.meta.description,
    url,
    inLanguage: lang === "es" ? "es-US" : "en-US",
    provider: { "@type": "LocalBusiness", name: "ASFRA SERVICES LLC", url: SITE_URL },
    areaServed: { "@type": "Country", name: "United States" },
    offers: t.plans.items.map((p) => ({
      "@type": "Offer",
      name: p.name,
      description: p.sub,
      url: `${url}#planes`,
    })),
  };
  return (
    <DoorPage>
      <div className="home pa-page">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceLd).replace(/</g, "\\u003c") }} />
        <WebDesign lang={lang} />
        <HomeMotion />
      </div>
    </DoorPage>
  );
}
