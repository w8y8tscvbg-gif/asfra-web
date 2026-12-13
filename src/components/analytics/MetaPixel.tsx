"use client";
import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { AUTOPILOT_WELCOME_PATH } from "@/content/autopilot";
import { PIXEL_ID, trackLead, trackPageView, trackPurchase, trackWhatsApp } from "@/lib/analytics";
import { contact } from "@/lib/site";

/**
 * Meta pixel. Renders nothing at all when NEXT_PUBLIC_META_PIXEL_ID is unset, so the site
 * keeps loading no third-party script in development, in previews, or if the id is ever removed.
 *
 * Five jobs:
 *  1. Load the pixel and send the first PageView.
 *  2. Send a PageView on client-side navigation (the App Router does not reload the page,
 *     so without this every visit looks like a single page view).
 *  3. Catch the GoHighLevel form on /piloto-automatico. That form lives in an iframe on
 *     leadconnectorhq.com, so its submit cannot be read directly; GoHighLevel posts a message
 *     to the parent window instead. Only messages from that origin are read, and only ones
 *     that say a form was submitted.
 *  4. Count taps on any WhatsApp link, except on the welcome page: those people already bought.
 *  5. On the welcome page, report the sale (see trackPurchase).
 */
export function MetaPixel() {
  const pathname = usePathname();
  const first = useRef(true);

  // PageView on client-side navigation. The script's own init already sent the first one.
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    trackPageView();
  }, [pathname]);

  // The GoHighLevel form reports its submit by postMessage from its own origin.
  useEffect(() => {
    if (!PIXEL_ID) return;
    const onMessage = (e: MessageEvent) => {
      if (new URL(e.origin).hostname !== "api.leadconnectorhq.com") return;
      const texto = typeof e.data === "string" ? e.data : JSON.stringify(e.data ?? "");
      // GoHighLevel has used more than one shape over time; match the event, not a version.
      if (!/form[\s_-]*submit|submitted|onFormSubmit/i.test(texto)) return;
      trackLead("piloto-automatico");
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  // One listener for every WhatsApp link, present and future.
  useEffect(() => {
    if (!PIXEL_ID || pathname === AUTOPILOT_WELCOME_PATH) return;
    const onClick = (e: MouseEvent) => {
      const a = e.target instanceof Element && e.target.closest("a");
      if (a && a.href.startsWith(contact.whatsappUrl)) trackWhatsApp(pathname);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [pathname]);

  // The pixel script runs after this effect on a fresh load, so wait for it.
  useEffect(() => {
    if (pathname !== AUTOPILOT_WELCOME_PATH || trackPurchase()) return;
    const timer = setInterval(() => trackPurchase() && clearInterval(timer), 200);
    return () => clearInterval(timer);
  }, [pathname]);

  if (!PIXEL_ID) return null;

  return (
    <>
      <Script id="meta-pixel" strategy="afterInteractive">
        {`!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window,document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init','${PIXEL_ID}');fbq('track','PageView');`}
      </Script>
      <noscript>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          height="1"
          width="1"
          style={{ display: "none" }}
          alt=""
          src={`https://www.facebook.com/tr?id=${PIXEL_ID}&ev=PageView&noscript=1`}
        />
      </noscript>
    </>
  );
}
