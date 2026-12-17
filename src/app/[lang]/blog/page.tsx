import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BLOG_PATH, BLOG_POSTS, BLOG_UI } from "@/content/blog";
import { hasLocale, localePath } from "@/i18n/config";
import { alternates } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";
import "./blog.css";

export async function generateMetadata({ params }: PageProps<"/[lang]/blog">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const ui = BLOG_UI[lang];
  const title = ui.metaTitle, description = ui.metaDescription;
  return { title, description, alternates: alternates(lang, BLOG_PATH), openGraph: { title, description, url: localePath(lang, BLOG_PATH) } };
}

/** The blog index: every article, newest first (all share the same date today, so in written order). */
export default async function BlogIndex({ params }: PageProps<"/[lang]/blog">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const ui = BLOG_UI[lang];
  const posts = [...BLOG_POSTS].sort((a, b) => b.date.localeCompare(a.date));

  const blogLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: ui.metaTitle,
    description: ui.metaDescription,
    url: `${SITE_URL}${localePath(lang, BLOG_PATH)}`,
    inLanguage: lang === "es" ? "es-US" : "en-US",
    blogPost: posts.map((p) => ({
      "@type": "BlogPosting",
      headline: p[lang].title,
      url: `${SITE_URL}${localePath(lang, `${BLOG_PATH}/${p.slug}`)}`,
      datePublished: p.date,
    })),
  };

  return (
    <div className="b-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogLd).replace(/</g, "\\u003c") }} />
      <div className="b-in wide">
        <h1 className="b-title">{ui.title}</h1>
        <p className="b-lead">{ui.sub}</p>
        <ul className="b-list">
          {posts.map((p) => (
            <li key={p.slug}>
              <Link href={localePath(lang, `${BLOG_PATH}/${p.slug}`)}>
                <span className="b-kicker">{ui.kind[p.kind]}</span>
                <h2>{p[lang].title}</h2>
                <p>{p[lang].description}</p>
                <span className="b-read">{ui.read} →</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
