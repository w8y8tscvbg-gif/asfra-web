import { webDesign } from "@/content/paginas-web";
import { hasLocale } from "@/i18n/config";
import { OG_ALT, OG_SIZE, ogImage } from "@/lib/og";

export const alt = OG_ALT;
export const size = OG_SIZE;
export const contentType = "image/png";

/** No price on the card while prices await Julián's approval. */
export default async function Image({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const t = webDesign[hasLocale(lang) ? lang : "es"];
  return ogImage({
    kicker: t.hero.name,
    title: t.hero.title.join(" ").replace(/\*/g, ""),
    sub: t.door.text,
  });
}
