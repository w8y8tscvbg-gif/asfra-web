"use client";
import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { AUTOPILOT_WELCOME_PATH } from "@/content/autopilot";
import { PIXEL_ID, trackPageView, trackWhatsApp } from "@/lib/analytics";
import { contact } from "@/lib/site";

/**
 * Meta pixel. Renders nothing at all when NEXT_PUBLIC_META_PIXEL_ID is unset, so the site
 * keeps loading no third-party script in development, in previews, or if the id is ever removed.
 *
 * Three jobs:
 *  1. Load the pixel and send the first PageView.
 *  2. Send a PageView on client-side navigation (the App Router does not reload the page,
 *     so without this every visit looks like a single page view).
 *  3. Count taps on any WhatsApp link, except on the welcome page: those people already bought.
 * The sale itself is not reported here: the Piloto server tells Meta (Conversions API) once Stripe confirms the payment.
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
