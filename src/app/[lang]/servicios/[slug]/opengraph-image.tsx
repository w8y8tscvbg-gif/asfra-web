import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/getDictionary";
import { hasService, SERVICE_SLUGS } from "@/lib/site";
import { OG_ALT, OG_SIZE, ogImage } from "@/lib/og";

export const alt = OG_ALT;
export const size = OG_SIZE;
export const contentType = "image/png";

export default async function Image({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang, slug } = await params;
  const t = await getDictionary(hasLocale(lang) ? lang : "es");
  const s = t.serviceList[hasService(slug) ? slug : SERVICE_SLUGS[0]];
  return ogImage({ title: s.name, sub: s.short });
}
