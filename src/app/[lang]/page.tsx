import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GATE_FLAG } from "@/components/gate/flag";
import { Gate } from "@/components/gate/Gate";
import { servicePhotoPreloads } from "@/components/gate/GlassHero";
import { AUTOPILOT_DOOR, AUTOPILOT_PATH } from "@/content/autopilot";
import { hasLocale, localePath } from "@/i18n/config";
import { getDictionary } from "@/i18n/getDictionary";
import { alternates } from "@/lib/seo";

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

/** The front door: only glass buttons, "For you", "For agencies" and (Spanish only) "Piloto Automático". */
export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = await getDictionary(lang);
  const g = t.gate;
  const otherLang = lang === "es" ? "en" : "es";

  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: GATE_FLAG }} />
      <Gate
        title={g.title}
        sub={g.sub}
        skip={g.skip}
        you={{ title: g.you[0], text: g.you[1], href: localePath(lang, "/para-ti") }}
        agencies={{ title: g.agencies[0], text: g.agencies[1], href: localePath(lang, "/agencias") }}
        pilot={lang === "es" ? { ...AUTOPILOT_DOOR, href: localePath(lang, AUTOPILOT_PATH) } : undefined}
        other={{ label: g.other, href: localePath(otherLang, "/"), lang: otherLang }}
        logoAlt={t.home.hero.logoAlt}
        preload={servicePhotoPreloads()}
      />
    </>
  );
}
