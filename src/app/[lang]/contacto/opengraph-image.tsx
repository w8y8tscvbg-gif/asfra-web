import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/getDictionary";
import { contact } from "@/lib/site";
import { OG_ALT, OG_SIZE, ogImage } from "@/lib/og";

export const alt = OG_ALT;
export const size = OG_SIZE;
export const contentType = "image/png";

export default async function Image({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const t = await getDictionary(hasLocale(lang) ? lang : "es");
  return ogImage({ kicker: t.contactPage.eyebrow, title: t.contactPage.title, sub: `${contact.phoneDisplay} · WhatsApp · ${contact.email}` });
}
