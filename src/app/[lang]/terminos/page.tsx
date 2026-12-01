import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LegalPage } from "@/components/legal/LegalPage";
import { legal } from "@/content/legal";
import { hasLocale, localePath } from "@/i18n/config";
import { alternates } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[lang]/terminos">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const doc = legal[lang].terms;
  return {
    title: `${doc.title} · ASFRA SERVICES`,
    description: doc.description,
    alternates: alternates(lang, "/terminos"),
    openGraph: { title: doc.title, description: doc.description, url: localePath(lang, "/terminos") },
    // Draft until a lawyer reviews it: kept out of search results for now.
    robots: { index: false, follow: true },
  };
}

export default async function TermsPage({ params }: PageProps<"/[lang]/terminos">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return <LegalPage doc={legal[lang].terms} updatedLabel={legal[lang].updatedLabel} />;
}
