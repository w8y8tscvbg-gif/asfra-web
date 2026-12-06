import { hasLocale } from "@/i18n/config";
import { OG_ALT, OG_SIZE, ogImage } from "@/lib/og";

export const alt = OG_ALT;
export const size = OG_SIZE;
export const contentType = "image/png";

const copy = {
  es: { title: "Soluciones para ti y tu negocio", sub: "Seguros de auto · LLC · EIN · ITIN · Taxes" },
  en: { title: "Solutions for you and your business", sub: "Auto insurance · LLC · EIN · ITIN · Taxes" },
};

export default async function Image({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return ogImage(copy[hasLocale(lang) ? lang : "es"]);
}
