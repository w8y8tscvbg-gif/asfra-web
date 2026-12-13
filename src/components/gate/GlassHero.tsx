import { getImageProps } from "next/image";
import { ViewTransition, type ReactNode } from "react";
import { SERVICE_SLUGS } from "@/lib/site";
import { GlassObject, type ObjectName } from "./objects";

/** The page header each entry button turns into (same view-transition name as its button). */
export function GlassHero({ who, title, sub }: { who: ObjectName; title: string; sub: string }) {
  return (
    <ViewTransition name={`door-${who}`} share="morph" default="none">
      <div className={`glass g-hero${who === "agencies" ? " blue" : ""}`}>
        <GlassObject name={who} />
        <div>
          <h1>{title}</h1>
          <p>{sub}</p>
        </div>
      </div>
    </ViewTransition>
  );
}

/** How a page behind a door arrives: it rises in ("for you") or night spreads from the button ("for agencies"). */
export function DoorPage({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter={{ "door-you": "door-arrive", "door-agencies": "door-wave", "door-pilot": "door-wave", default: "none" }} exit="none" default="none">
      <div>{children}</div>
    </ViewTransition>
  );
}

/** The service photos as "For you" shows them, so the door can load them before you tap. */
export const SERVICE_PHOTO_SIZES = "(min-width: 780px) 330px, 45vw";
export function servicePhoto(slug: string) {
  return getImageProps({ src: `/servicios/${slug}.jpg`, alt: "", width: 720, height: 480, sizes: SERVICE_PHOTO_SIZES }).props;
}
export function servicePhotoPreloads() {
  return SERVICE_SLUGS.map((s) => {
    const p = servicePhoto(s);
    return { src: p.src, srcSet: p.srcSet ?? "", sizes: p.sizes ?? "" };
  });
}
