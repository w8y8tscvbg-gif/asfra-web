import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BlogBody } from "@/components/blog/BlogBody";
import { AUTOPILOT_PATH } from "@/content/autopilot";
import { BLOG_PATH, BLOG_SLUGS, BLOG_UI, getPost } from "@/content/blog";
import { hasLocale, localePath, locales } from "@/i18n/config";
import { alternates } from "@/lib/seo";
import { SITE_URL, whatsappLink } from "@/lib/site";
import "../blog.css";

// Every article is prerendered below; any other slug renders the 404. Navigations to an unknown slug
// may block, which is acceptable, so instant-navigation validation is turned off here (as in /servicios/[slug]).
export const instant = false;

export function generateStaticParams() {
  return locales.flatMap((lang) => BLOG_SLUGS.map((slug) => ({ lang, slug })));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/blog/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  const post = getPost(slug);
  if (!hasLocale(lang) || !post) return {};
  const { title, description } = post[lang];
  const path = `${BLOG_PATH}/${slug}`;
  return {
    title: `${title} · ASFRA SERVICES`,
    description,
    alternates: alternates(lang, path),
    openGraph: { type: "article", title, description, url: localePath(lang, path), publishedTime: post.date },
  };
}

const dateLabel = (date: string, lang: "es" | "en") =>
  new Intl.DateTimeFormat(lang === "es" ? "es-US" : "en-US", { dateStyle: "long", timeZone: "UTC" }).format(new Date(`${date}T12:00:00Z`));

export default async function BlogPostPage({ params }: PageProps<"/[lang]/blog/[slug]">) {
  const { lang, slug } = await params;
  const post = getPost(slug);
  if (!hasLocale(lang) || !post) notFound();
  const ui = BLOG_UI[lang];
  const text = post[lang];
  const url = `${SITE_URL}${localePath(lang, `${BLOG_PATH}/${slug}`)}`;
  const insurance = post.kind === "seguros";
  const cta = insurance ? ui.seguros : ui.piloto;
  // Insurance articles end in the quote form; Piloto articles in its page (Spanish only, also from English).
  const ctaHref = insurance ? `${localePath(lang, "/para-ti")}#cotizar` : AUTOPILOT_PATH;

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: text.title,
    description: text.description,
    datePublished: post.date,
    dateModified: post.date,
    inLanguage: lang === "es" ? "es-US" : "en-US",
    mainEntityOfPage: url,
    url,
    author: { "@type": "Organization", name: "ASFRA SERVICES", url: SITE_URL },
    publisher: { "@type": "Organization", name: "ASFRA SERVICES", logo: { "@type": "ImageObject", url: `${SITE_URL}/brand/asfra-logo-512.png` } },
    ...(post.sources.length ? { citation: post.sources.map((s) => s.url) } : {}),
  };

  return (
    <div className="b-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd).replace(/</g, "\\u003c") }} />
      <article className="b-in">
        <Link className="b-back" href={localePath(lang, BLOG_PATH)}>
          ← {ui.back}
        </Link>
        <p className="b-kicker">{ui.kind[post.kind]}</p>
        <h1 className="b-title">{text.title}</h1>
        <p className="b-lead">{text.description}</p>
        <p className="b-meta">
          {ui.published}: <time dateTime={post.date}>{dateLabel(post.date, lang)}</time>
        </p>

        <BlogBody blocks={text.body} />

        {insurance && <p className="b-note">{ui.disclaimer}</p>}

        {post.sources.length > 0 && (
          <section className="b-sources">
            <h2>{ui.sources}</h2>
            <ul>
              {post.sources.map((s) => (
                <li key={s.url}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="b-cta">
          <h2>{cta.title}</h2>
          <p>{cta.text}</p>
          <div className="b-actions">
            <Link className="b-btn" href={ctaHref} hrefLang={insurance ? undefined : "es"}>
              {cta.cta}
            </Link>
            <a className="b-btn ghost" href={whatsappLink(cta.whatsappText)} target="_blank" rel="noopener noreferrer">
              {cta.whatsapp}
            </a>
          </div>
        </section>
      </article>
    </div>
  );
}
