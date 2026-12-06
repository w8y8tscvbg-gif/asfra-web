"use client";
import type { Dictionary } from "@/i18n/dictionaries/es";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { WhatsAppIcon } from "@/components/ui/icons";
import { useOpenNow } from "@/components/home/TrustSections";
import type { Locale } from "@/i18n/config";
import { trackLead } from "@/lib/analytics";
import { fmt } from "@/lib/fmt";
import { onScrollFrame, prefersReduced, scrollToEl, type QuotePrefill } from "@/lib/scroll";
import { SERVICE_SLUGS, STATES, whatsappLink, type ServiceSlug, type StateCode } from "@/lib/site";

export type WizardText = Dictionary["wizard"] & { whatsappWithData: string; whatsappText: string };

type Props = {
  lang: Locale;
  t: WizardText;
  services: { slug: ServiceSlug; name: string }[];
  defaultService?: ServiceSlug;
  privacyHref: string;
  /** The home page form listens for "Cotizar" buttons and hides the floating buttons over it. */
  home?: boolean;
};

const digits = (v: string) => v.replace(/\D/g, "");
const phoneOk = (v: string) => { const d = digits(v); return d.length === 10 || (d.length === 11 && d[0] === "1"); };
// Formats as the person types: (305) 555-0123
const fmtPhone = (v: string) => {
  let d = digits(v);
  if (d.length === 11 && d[0] === "1") d = d.slice(1);
  d = d.slice(0, 10);
  if (d.length < 4) return d;
  if (d.length < 7) return `(${d.slice(0, 3)}) ${d.slice(3)}`;
  return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`;
};
const isService = (v?: string): v is ServiceSlug => !!v && (SERVICE_SLUGS as readonly string[]).includes(v);
const isState = (v?: string): v is StateCode => !!v && STATES.some((s) => s.code === v);

/** Quote form, one question at a time: service (photo tiles), state (chips), then name, phone and consent. */
export function QuoteWizard({ lang, t, services, defaultService, privacyHref, home = false }: Props) {
  const [service, setService] = useState<ServiceSlug | null>(defaultService ?? null);
  const [state, setState] = useState<StateCode | null>(null);
  const [step, setStep] = useState(defaultService ? 1 : 0);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState("");
  const [errs, setErrs] = useState<{ name?: string; phone?: string; consent?: string }>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const open = useOpenNow();
  const card = useRef<HTMLDivElement>(null);
  const vp = useRef<HTMLDivElement>(null);
  const s0 = useRef<HTMLDivElement>(null);
  const s1 = useRef<HTMLDivElement>(null);
  const s2 = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const consentRef = useRef<HTMLInputElement>(null);
  const moved = useRef(false);
  const id = (s: string) => `qw-${s}`;

  const go = useCallback((n: number) => {
    moved.current = true;
    setStep(n);
  }, []);

  // The card follows the height of the step you are on, also when an error message appears.
  useEffect(() => {
    const box = vp.current, el = [s0, s1, s2][step]?.current;
    if (!box || !el) return;
    const fit = () => { box.style.height = el.offsetHeight + "px"; };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    if (moved.current) {
      const h = el.querySelector<HTMLElement>("h3");
      setTimeout(() => h?.focus({ preventScroll: true }), prefersReduced() ? 0 : 450);
    }
    return () => ro.disconnect();
  }, [step, status]);

  // "Cotizar" buttons anywhere on the home page bring you here, with the service or state already chosen.
  useEffect(() => {
    if (!home) return;
    const onQuote = (e: Event) => {
      const d = (e as CustomEvent<QuotePrefill>).detail ?? {};
      const s = isService(d.service) ? d.service : service;
      const st = isState(d.state) ? d.state : state;
      if (isService(d.service)) setService(d.service);
      if (isState(d.state)) setState(d.state);
      if (status !== "done") setStep(!s ? 0 : !st ? 1 : 2);
      const sec = document.getElementById("cotizar");
      if (sec) scrollToEl(sec);
    };
    window.addEventListener("asfra:quote", onQuote);
    return () => window.removeEventListener("asfra:quote", onQuote);
  }, [home, service, state, status]);

  // While the form fills the bottom of the screen, the logo and WhatsApp buttons step aside.
  useEffect(() => {
    if (!home) return;
    const stop = onScrollFrame(() => {
      const r = card.current?.getBoundingClientRect();
      const covering = !!r && r.top < innerHeight - 20 && r.bottom > innerHeight - 90;
      document.documentElement.toggleAttribute("data-form-bottom", covering);
    });
    return () => {
      stop();
      document.documentElement.removeAttribute("data-form-bottom");
    };
  }, [home]);

  const pickService = (s: ServiceSlug) => {
    setService(s);
    setTimeout(() => go(state ? 2 : 1), prefersReduced() ? 0 : 260);
  };
  const pickState = (s: StateCode) => {
    setState(s);
    setTimeout(() => go(2), prefersReduced() ? 0 : 260);
  };

  const send = async () => {
    const e: typeof errs = {};
    if (name.trim().length < 2) e.name = t.errName;
    if (!phoneOk(phone)) e.phone = t.errPhone;
    if (!consent) e.consent = t.errConsent;
    setErrs(e);
    const first = e.name ? nameRef.current : e.phone ? phoneRef.current : e.consent ? consentRef.current : null;
    if (first) {
      first.focus({ preventScroll: true });
      first.scrollIntoView({ block: "center", behavior: prefersReduced() ? "auto" : "smooth" });
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ type: "quote", lang, name: name.trim(), phone, state, service, consent: true, website }),
      });
      if (!res.ok) throw new Error(String(res.status));
      trackLead("cotizacion", { state: state ?? "", service: service ?? "" });
      setStatus("done");
      requestAnimationFrame(() => card.current?.scrollIntoView({ block: "center", behavior: prefersReduced() ? "auto" : "smooth" }));
    } catch {
      setStatus("error");
    }
  };

  const svcName = services.find((s) => s.slug === service)?.name ?? "";
  const stateName = STATES.find((s) => s.code === state)?.name ?? "";
  const first = name.trim().split(/\s+/)[0] ?? "";

  if (status === "done") {
    const text = fmt(t.whatsappWithData, { name: name.trim(), service: svcName, state: stateName, phone: fmtPhone(phone) });
    return (
      <div className="f-card" ref={card}>
        <div className="f-done" role="status">
          <span className="ok" aria-hidden>
            ✓
          </span>
          <h3>{fmt(t.thanks, { name: first })}</h3>
          <p>{open === false ? t.nextClosed : t.nextOpen}</p>
          <div className="f-sum">
            <span>{svcName}</span>
            <span>{stateName}</span>
            <span>{fmtPhone(phone)}</span>
          </div>
          <a className="f-wa" href={whatsappLink(text)} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon className="size-5" />
            {t.sendByWhatsapp}
          </a>
          <button
            type="button"
            className="f-again"
            onClick={() => {
              setStatus("idle");
              setName("");
              setPhone("");
              setConsent(false);
              setErrs({});
              go(0);
            }}
          >
            {t.again}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="f-card" ref={card}>
      <div className="f-wiz">
        <div className="top">
          <div className="row">
            <button type="button" className={`f-back${step > 0 ? " on" : ""}`} onClick={() => go(step - 1)}>
              ← {t.back}
            </button>
            <span className="count" aria-live="polite">
              {fmt(t.step, { n: step + 1 })}
            </span>
          </div>
          <div className="f-bar">
            <i style={{ "--p": String(step / 3) } as React.CSSProperties} />
          </div>
        </div>
        <div className="f-vp" ref={vp}>
          <div className="f-track" style={{ transform: `translateX(${-100 * step}%)` }}>
            <div className="f-step" ref={s0} inert={step !== 0}>
              <h3 tabIndex={-1}>{t.q1}</h3>
              <div className="f-tiles">
                {services.map((s) => (
                  <button type="button" className="f-tile" key={s.slug} aria-pressed={service === s.slug} onClick={() => pickService(s.slug)}>
                    <span className="fph">
                      <Image src={`/servicios/${s.slug}.jpg`} alt="" fill sizes="180px" className="object-cover" />
                    </span>
                    <span className="ck" aria-hidden>
                      ✓
                    </span>
                    <b>{s.name}</b>
                  </button>
                ))}
              </div>
            </div>
            <div className="f-step" ref={s1} inert={step !== 1}>
              <h3 tabIndex={-1}>{t.q2}</h3>
              <div className="f-chips">
                {STATES.map((s) => (
                  <button type="button" className="f-chip" key={s.code} aria-pressed={state === s.code} onClick={() => pickState(s.code)}>
                    {s.name}
                  </button>
                ))}
              </div>
              <p className="f-note">{t.q2note}</p>
            </div>
            <div className="f-step" ref={s2} inert={step !== 2}>
              <h3 tabIndex={-1}>{t.q3}</h3>
              <div className="f-sum">
                <span>{svcName}</span>
                <span>{stateName}</span>
                <button type="button" onClick={() => go(0)}>
                  {t.change}
                </button>
              </div>
              <div className="f-field">
                <label className="f-label" htmlFor={id("name")}>
                  {t.name}
                </label>
                <input
                  ref={nameRef}
                  className="f-in"
                  id={id("name")}
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  aria-invalid={!!errs.name}
                  aria-describedby={errs.name ? id("name-err") : undefined}
                />
                <p className="f-err" id={id("name-err")}>
                  {errs.name}
                </p>
              </div>
              <div className="f-field">
                <label className="f-label" htmlFor={id("phone")}>
                  {t.phone}
                </label>
                <input
                  ref={phoneRef}
                  className="f-in"
                  id={id("phone")}
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder={t.phonePlaceholder}
                  value={phone}
                  onChange={(e) => setPhone(fmtPhone(e.target.value))}
                  aria-invalid={!!errs.phone}
                  aria-describedby={errs.phone ? id("phone-err") : undefined}
                />
                <p className="f-err" id={id("phone-err")}>
                  {errs.phone}
                </p>
              </div>
              <div className="f-disc">
                <i aria-hidden>i</i>
                <span>{t.disclosure}</span>
              </div>
              <label className="f-consent">
                <input
                  ref={consentRef}
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => {
                    setConsent(e.target.checked);
                    if (e.target.checked) setErrs((x) => ({ ...x, consent: undefined }));
                  }}
                  aria-describedby={errs.consent ? id("cons-err") : undefined}
                />
                <span>
                  {t.consent}{" "}
                  <Link href={privacyHref} target="_blank">
                    {t.consentLink}
                  </Link>
                  .
                </span>
              </label>
              <p className="f-err" id={id("cons-err")}>
                {errs.consent}
              </p>
              {/* Hidden field that only bots fill in. */}
              <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
                <label>
                  Website
                  <input type="text" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
                </label>
              </div>
              <button type="button" className="f-send" onClick={send} disabled={status === "sending"}>
                {status === "sending" ? t.sending : t.send}
              </button>
              {status === "error" ? (
                <p className="f-err" role="alert">
                  {t.error}{" "}
                  <a href={whatsappLink(t.whatsappText)} target="_blank" rel="noopener noreferrer">
                    WhatsApp
                  </a>
                </p>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
