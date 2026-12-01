import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LegalPage } from "@/components/legal/LegalPage";
import { legal } from "@/content/legal";
import { hasLocale, localePath } from "@/i18n/config";
import { alternates } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[lang]/privacidad">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const doc = legal[lang].privacy;
  return {
    title: `${doc.title} · ASFRA SERVICES`,
    description: doc.description,
    alternates: alternates(lang, "/privacidad"),
    openGraph: { title: doc.title, description: doc.description, url: localePath(lang, "/privacidad") },
    // Draft until a lawyer reviews it: kept out of search results for now.
    robots: { index: false, follow: true },
  };
}

export default async function PrivacyPage({ params }: PageProps<"/[lang]/privacidad">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return <LegalPage doc={legal[lang].privacy} updatedLabel={legal[lang].updatedLabel} />;
}
