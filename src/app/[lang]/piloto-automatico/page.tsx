import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DoorPage } from "@/components/gate/GlassHero";
import { Autopilot } from "@/components/home/Autopilot";
import { HomeMotion } from "@/components/home/HomeMotion";
import { AUTOPILOT_FILM, AUTOPILOT_PATH, autopilot, autopilotMeta } from "@/content/autopilot";
import { hasLocale, localePath } from "@/i18n/config";
import { SITE_URL } from "@/lib/site";

export async function generateMetadata({ params }: PageProps<"/[lang]/piloto-automatico">): Promise<Metadata> {
  const { lang } = await params;
  if (lang !== "es") return {};
  const { title, description } = autopilotMeta;
  return { title, description, alternates: { canonical: localePath(lang, AUTOPILOT_PATH) }, openGraph: { title, description, url: localePath(lang, AUTOPILOT_PATH) } };
}

/**
 * Stripe payment links for each plan (Stripe account "ASFRA SERVICES LLC"). They are public — they
 * ship in the page's HTML — so they live here; an env var still wins when set. After paying, Stripe
 * sends the client to /piloto-automatico/bienvenida.
 */
const PAY_LINKS = {
  esencial: process.env.STRIPE_LINK_ESENCIAL || "https://buy.stripe.com/7sY00l7Pb9IRfqu0pUaVa00",
  completo: process.env.STRIPE_LINK_COMPLETO || "https://buy.stripe.com/14AbJ31qNdZ7bae2y2aVa02",
};

/** "Agencia en Piloto Automático" on its own page. Spanish only. */
export default async function AutopilotPage({ params }: PageProps<"/[lang]/piloto-automatico">) {
  const { lang } = await params;
  if (!hasLocale(lang) || lang !== "es") notFound();
  // Product data for search engines: the two monthly plans with their prices.
  const productLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: autopilot.name,
    description: autopilotMeta.description,
    image: `${SITE_URL}${AUTOPILOT_FILM.poster}`,
    brand: { "@type": "Brand", name: "ASFRA SERVICES" },
    offers: autopilot.plans.items.map((p) => ({
      "@type": "Offer",
      name: p.name,
      price: p.price,
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      url: PAY_LINKS[p.id],
      priceSpecification: { "@type": "UnitPriceSpecification", price: p.price, priceCurrency: "USD", billingDuration: "P1M", unitText: "MON" },
    })),
  };
  return (
    <DoorPage>
      <div className="home pa-page pa-film-page">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productLd).replace(/</g, "\\u003c") }} />
        <Autopilot n="01" payLinks={PAY_LINKS} />
        <HomeMotion />
      </div>
    </DoorPage>
  );
}
