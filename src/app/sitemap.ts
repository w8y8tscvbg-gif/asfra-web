import type { MetadataRoute } from "next";
import { AUTOPILOT_PATH } from "@/content/autopilot";
import { localePath, locales } from "@/i18n/config";
import { SERVICE_SLUGS, SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/para-ti", "/agencias", "/contacto", ...SERVICE_SLUGS.map((s) => `/servicios/${s}`)];
  const all: MetadataRoute.Sitemap = paths.flatMap((p) =>
    locales.map((l) => ({
      url: `${SITE_URL}${localePath(l, p) === "/" ? "" : localePath(l, p)}`,
      alternates: {
        languages: Object.fromEntries(locales.map((x) => [x, `${SITE_URL}${localePath(x, p) === "/" ? "" : localePath(x, p)}`])),
      },
      priority: p === "/" ? 1 : 0.7,
    })),
  );
  // Spanish only.
  all.push({ url: `${SITE_URL}${AUTOPILOT_PATH}`, priority: 0.7 });
  return all;
}
