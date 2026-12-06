import { autopilot } from "@/content/autopilot";
import { OG_ALT, OG_SIZE, ogImage } from "@/lib/og";

export const alt = OG_ALT;
export const size = OG_SIZE;
export const contentType = "image/png";

/** Spanish only, like the page. */
export default async function Image() {
  return ogImage({
    kicker: autopilot.name,
    title: autopilot.hero.title.join(" ").replace(/\*/g, ""),
    sub: autopilot.hero.facts.map(([a, b]) => `${a} ${b}`).join(" · "),
  });
}
