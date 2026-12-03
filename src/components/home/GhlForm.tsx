"use client";
import { useEffect, useRef } from "react";

const SCRIPT = "https://link.msgsndr.com/js/form_embed.js";

/**
 * GoHighLevel form in an iframe that grows with its content. It loads when the visitor gets close.
 * GoHighLevel's script only looks for forms when it runs, and it wraps the iframe in its own element,
 * so both are added by hand (outside React) each time the form is shown.
 */
export function GhlForm({ formId, title }: { formId: string; title: string }) {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = box.current!;
    let script: HTMLScriptElement | null = null;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        const frame = document.createElement("iframe");
        frame.id = `inline-${formId}`;
        frame.title = title;
        Object.assign(frame.dataset, {
          layout: "{'id':'INLINE'}",
          triggerType: "alwaysShow",
          activationType: "alwaysActivated",
          deactivationType: "neverDeactivate",
          layoutIframeId: frame.id,
          formId,
        });
        frame.src = `https://api.leadconnectorhq.com/widget/form/${formId}`;
        el.append(frame);
        script = document.createElement("script");
        script.src = SCRIPT;
        script.async = true;
        document.body.append(script);
      },
      { rootMargin: "1200px 0px" },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      script?.remove();
      el.replaceChildren();
    };
  }, [formId, title]);

  return <div className="pa-frame" data-cover ref={box} />;
}
