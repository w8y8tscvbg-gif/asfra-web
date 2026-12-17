import type { MetadataRoute } from "next";
import { AUTOPILOT_PATH } from "@/content/autopilot";
import { blogPaths } from "@/content/blog";
import { WEB_DESIGN_PATH } from "@/content/paginas-web";
import { localePath, locales, type Locale } from "@/i18n/config";
import { SERVICE_SLUGS, SITE_URL } from "@/lib/site";

const url = (l: Locale, p: string) => `${SITE_URL}${localePath(l, p) === "/" ? "" : localePath(l, p)}`;

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/para-ti", "/agencias", "/contacto", WEB_DESIGN_PATH, ...SERVICE_SLUGS.map((s) => `/servicios/${s}`), ...blogPaths()];
  const all: MetadataRoute.Sitemap = paths.flatMap((p) =>
    locales.map((l) => ({
      url: url(l, p),
      alternates: {
        // Same codes as the pages' hreflang tags (src/lib/seo.ts): Spanish and English for the United States.
        languages: {
          ...Object.fromEntries(locales.map((x) => [x === "es" ? "es-US" : "en-US", url(x, p)])),
          "x-default": url("es", p),
        },
      },
      priority: p === "/" ? 1 : 0.7,
    })),
  );
  // Spanish only.
  all.push({ url: `${SITE_URL}${AUTOPILOT_PATH}`, priority: 0.7 });
  return all;
}
