import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Autopilot } from "@/components/home/Autopilot";
import { HomeMotion } from "@/components/home/HomeMotion";
import { AUTOPILOT_PATH, autopilotMeta } from "@/content/autopilot";
import { hasLocale, localePath } from "@/i18n/config";

export async function generateMetadata({ params }: PageProps<"/[lang]/piloto-automatico">): Promise<Metadata> {
  const { lang } = await params;
  if (lang !== "es") return {};
  const { title, description } = autopilotMeta;
  return { title, description, alternates: { canonical: localePath(lang, AUTOPILOT_PATH) }, openGraph: { title, description, url: localePath(lang, AUTOPILOT_PATH) } };
}

/** "Agencia en Piloto Automático" on its own page. Spanish only. */
export default async function AutopilotPage({ params }: PageProps<"/[lang]/piloto-automatico">) {
  const { lang } = await params;
  if (!hasLocale(lang) || lang !== "es") notFound();
  return (
    <div className="home pa-page">
      <Autopilot n="01" />
      <HomeMotion />
    </div>
  );
}
