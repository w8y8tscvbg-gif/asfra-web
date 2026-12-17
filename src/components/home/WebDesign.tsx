import { ChartColumn, Check, KeyRound, Languages, MessageCircle } from "lucide-react";
import Link from "next/link";
import { WEB_DESIGN_ID, usd, webDesign, type WebGetIcon } from "@/content/paginas-web";
import { localePath, type Locale } from "@/i18n/config";
import { contact, whatsappLink } from "@/lib/site";
import { Lines, Mono } from "./Lines";
import { Accordion } from "./TrustSections";

const GET_ICONS: Record<WebGetIcon, typeof Languages> = { lang: Languages, chat: MessageCircle, chart: ChartColumn, key: KeyRound };

/** WhatsApp links open a new tab; the site-wide listener in MetaPixel.tsx already sends Meta the "Contact" for each tap. */
const WA = { target: "_blank", rel: "noopener noreferrer" } as const;

/**
 * "Páginas web": the website design service, in Spanish and English. Same sections, classes and colors as
 * Piloto Automático (.pa in home.css). There is no online payment: every button opens WhatsApp, we quote and
 * the client signs a written proposal.
 *
 * Prices are proposals until Julián approves them, so each one carries "Precio por confirmar" (plans.tbc).
 */
export function WebDesign({ lang }: { lang: Locale }) {
  const t = webDesign[lang];
  const h = t.hero;
  const s = h.sample;
  const from = Math.min(...t.plans.items.map((p) => p.price));
  return (
    <div className="pa" id={WEB_DESIGN_ID}>
      <section className="pa-b pa-dark pa-hero" data-blue aria-label={h.name}>
        <div className="in">
          <p className="pa-name">{h.name}</p>
          <Lines as="h1" lines={h.title} />
          <p className="pa-lead">{h.text}</p>
          <p className="pa-from">
            <span>{h.from}</span>
            <b>{usd(from)}</b>
            <span>{h.unit}</span>
            <small>
              <strong>{t.plans.tbc}</strong>
            </small>
            <small>{h.terms}</small>
          </p>
          <a className="btn white pa-hero-cta" href="#planes">
            {h.plansCta}
          </a>
          <a className="pa-alt" href={whatsappLink(h.waText)} {...WA}>
            {h.waCta}
          </a>
          {/* Sample site on a phone. Beside the text from 960 px, like the commercial on Piloto Automático. */}
          <div className="pa-media min-[960px]:[grid-area:1/2/span_6/3]!">
            <div className="pa-phone" role="img" aria-label={h.phoneTag}>
              <span className="notch" aria-hidden />
              <div className="flex h-full flex-col bg-white text-[13px] leading-snug text-navy">
                <div className="flex items-center justify-between border-b border-navy/10 px-3.5 pt-9 pb-2.5 font-display text-sm font-bold">
                  {s.brand}
                  <span className="rounded-full bg-royal px-2 py-1 text-[11px] leading-none text-white">{lang.toUpperCase()}</span>
                </div>
                <div className="grid gap-2 bg-linear-170 from-[#eaf1ff] to-white px-3.5 py-4">
                  <strong className="font-display text-xl leading-tight tracking-tight">{s.h}</strong>
                  <span className="text-[12.5px] text-[#3d4a6b]">{s.p}</span>
                  <span className="rounded-xl bg-royal p-2 text-center font-bold text-white">{s.b1}</span>
                  <span className="rounded-xl bg-whatsapp p-2 text-center font-bold text-[#05290f]">{s.b2}</span>
                </div>
                <div className="grid gap-1.5 px-3.5 py-3">
                  {s.f.map((x) => (
                    <span className="rounded-lg border border-[#d5def5] px-2.5 py-1.5 text-[#7b88a8]" key={x}>
                      {x}
                    </span>
                  ))}
                </div>
                <div className="mt-auto px-3.5 pt-2.5 pb-4 text-[11px] text-[#7b88a8]">{s.foot}</div>
              </div>
            </div>
            <span className="pa-tag">{h.phoneTag}</span>
          </div>
        </div>
      </section>

      <section className="pa-b">
        <div className="in">
          <Mono n="01">{t.gets.eyebrow}</Mono>
          <Lines as="h2" lines={t.gets.title} />
          <p className="pa-sub">{t.gets.sub}</p>
          <ul className="pa-inc">
            {t.gets.items.map(([icon, title, text]) => {
              const Icon = GET_ICONS[icon];
              return (
                <li className="rv" key={title}>
                  <i aria-hidden>
                    <Icon className="size-5" />
                  </i>
                  {/* .pa-inc rows are one bold line on Piloto; here the description goes back to body text. */}
                  <div className="grid gap-1 font-sans font-normal">
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="pa-b pa-soft" id="caso">
        <div className="in">
          <Mono n="02">{t.case.eyebrow}</Mono>
          <Lines as="h2" lines={t.case.title} />
          <p className="pa-sub">{t.case.sub}</p>
          <ul className="pa-cards c3">
            {t.case.items.map(([title, text]) => (
              <li className="rv" key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ul>
          <Link className="pa-alt" href={localePath(lang)}>
            {t.case.link}
          </Link>
          <p className="pa-note">{t.case.note}</p>
        </div>
      </section>

      <section className="pa-b" id="planes">
        <div className="in">
          <Mono n="03">{t.plans.eyebrow}</Mono>
          <Lines as="h2" lines={t.plans.title} />
          <p className="pa-sub">{t.plans.sub}</p>
          <ul className="pa-plans c3">
            {t.plans.items.map((p) => (
              <li className={`rv${p.top ? " top" : ""}`} key={p.id}>
                {/* In the flow, not in the corner: the longer plan names would run under it on a phone. */}
                {p.top ? <span className="badge static! justify-self-start">{t.plans.badge}</span> : null}
                <h3>{p.name}</h3>
                <p>{p.sub}</p>
                <div className="pa-price">
                  <b>{usd(p.price)}</b>
                  <span>{t.plans.unit}</span>
                </div>
                <p>
                  <strong>{t.plans.tbc}</strong>
                </p>
                <p>{p.meta}</p>
                <ul>
                  {p.items.map((x) => (
                    <li key={x}>
                      <Check className="size-4 shrink-0" aria-hidden />
                      {x}
                    </li>
                  ))}
                </ul>
                <a className={`btn ${p.top ? "white" : "blue"}`} href={whatsappLink(`${t.plans.waText} «${p.name}»`)} {...WA}>
                  {t.plans.cta}
                </a>
              </li>
            ))}
          </ul>
          <ul className="pa-cmp grid gap-3 md:grid-cols-2">
            {t.plans.maint.map(([name, price, text]) => (
              <li className="rv" key={name}>
                <b>{name}</b>
                <span className="p">
                  {usd(price)}
                  {t.plans.perMonth}
                  <small className="mt-1 block">{t.plans.tbc}</small>
                </span>
                <small>{text}</small>
              </li>
            ))}
          </ul>
          <p className="pa-note">{t.plans.maintNote}</p>
        </div>
      </section>

      <section className="pa-b pa-soft">
        <div className="in">
          <Mono n="04">{t.costs.eyebrow}</Mono>
          <Lines as="h2" lines={t.costs.title} />
          <p className="pa-sub">{t.costs.sub}</p>
          <ul className="costs">
            {t.costs.items.map(([title, text]) => (
              <li key={title}>
                <b>{title}</b>
                <span>{text}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="pa-b" id="proceso">
        <div className="in">
          <Mono n="05">{t.how.eyebrow}</Mono>
          <Lines as="h2" lines={t.how.title} />
          <ol className="pa-steps">
            {t.how.steps.map(([title, text], i) => (
              <li className="rv" key={title}>
                <span className="num" aria-hidden>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="pa-b pa-dark" data-blue>
        <div className="in">
          <Mono n="06" white>
            {t.honest.eyebrow}
          </Mono>
          <Lines as="h2" lines={t.honest.title} />
          <p className="pa-lead">{t.honest.text}</p>
          <h3>{t.honest.noTitle}</h3>
          <ul className="grid gap-2.5">
            {t.honest.no.map((x) => (
              <li className="rv rounded-2xl bg-white/10 px-4 py-3.5 text-[15.5px]" key={x}>
                {x}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="pa-b" id="preguntas">
        <div className="in">
          <Mono n="07">{t.faq.eyebrow}</Mono>
          <Lines as="h2" lines={t.faq.title} />
          <Accordion items={t.faq.items} idPrefix="web-faq" />
        </div>
      </section>

      <section className="pa-b pa-dark" data-blue>
        <div className="in">
          <Lines as="h2" lines={t.close.title} />
          <p className="pa-lead">{t.close.text}</p>
          <a className="btn white" href={whatsappLink(h.waText)} {...WA}>
            {h.waCta}
          </a>
          <p className="pa-lead">
            {t.close.ps} WhatsApp: {contact.phoneDisplay}
          </p>
        </div>
      </section>
    </div>
  );
}
