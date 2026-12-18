import { Check, FileText, Lock, MessageCircle, Mic, Share2 } from "lucide-react";
import Link from "next/link";
import { ViewTransition } from "react";
import { AUTOPILOT_FILM, AUTOPILOT_ID, AUTOPILOT_PORTAL, AUTOPILOT_VIDEO, AUTOPILOT_WEEK_DEMO, autopilot as t, type PlanId } from "@/content/autopilot";
import { whatsappLink } from "@/lib/site";
import { BuyBar, FilmVideo, HeroVideo, PlanButton } from "./AutopilotParts";
import { Lines, Mono } from "./Lines";
import { Accordion } from "./TrustSections";

/** One per item of autopilot.includes.items, in the same order. */
const INCLUDE_ICONS = [Mic, FileText, Share2, MessageCircle];

/**
 * "Agencia en Piloto Automático": social media run for insurance agencies, sold right here.
 * The commercial opens the page and the plans come right after it; the details follow for whoever wants them.
 * Each plan button opens its payment page (a Stripe payment link). Until a link is set, the button
 * opens WhatsApp with the plan already written, so no visitor hits a dead end.
 */
export function Autopilot({ n, payLinks }: { n: string; payLinks: Partial<Record<PlanId, string>> }) {
  const num = (i: number) => String(Number(n) + i).padStart(2, "0");
  return (
    <div className="pa" id={AUTOPILOT_ID}>
      <section className="pa-b pa-dark pa-hero" data-blue aria-label={t.name}>
        <div className="in">
          <p className="pa-name">{t.name}</p>
          <Lines as="h1" lines={t.hero.title} />
          <p className="pa-lead">{t.hero.text}</p>
          <p className="pa-from">
            <span>{t.hero.from}</span>
            <b>${Math.min(...t.plans.items.map((p) => p.price))}</b>
            <span>{t.plans.perMonth}</span>
            <small>{t.hero.terms}</small>
          </p>
          <a className="btn white pa-hero-cta" href="#planes">
            {t.hero.plansCta}
          </a>
          <ViewTransition name="door-pilot" share="morph" default="none">
            <div className="pa-film">
              <FilmVideo src={AUTOPILOT_FILM.src} poster={AUTOPILOT_FILM.poster} label={t.hero.filmLabel} sound={t.hero.sound} mute={t.hero.mute} />
            </div>
          </ViewTransition>
        </div>
      </section>

      <section className="pa-b" id="planes">
        <div className="in">
          <Mono n={num(0)}>{t.plans.eyebrow}</Mono>
          <Lines as="h2" lines={t.plans.title} />
          <p className="pa-sub">{t.plans.sub}</p>
          <ul className="pa-plans">
            {t.plans.items.map((p) => {
              const link = payLinks[p.id];
              return (
                <li className={`rv${p.top ? " top" : ""}`} key={p.id}>
                  {p.top ? <span className="badge">{t.plans.badge}</span> : null}
                  <h3>{p.name}</h3>
                  <p>{p.sub}</p>
                  <div className="pa-price">
                    <b>${p.price}</b>
                    <span>{t.plans.perMonth}</span>
                  </div>
                  <ul>
                    {p.items.map((x) => (
                      <li key={x}>
                        <Check className="size-4 shrink-0" aria-hidden />
                        {x}
                      </li>
                    ))}
                  </ul>
                  <p className="pa-renews">{t.plans.renewsCard(p.price)}</p>
                  <PlanButton
                    className={`btn ${p.top ? "white" : "blue"}`}
                    href={link || whatsappLink(t.plans.fallback(p.name))}
                    external={!link}
                    plan={p.name}
                    price={p.price}
                  >
                    {p.cta}
                  </PlanButton>
                </li>
              );
            })}
          </ul>
          <p className="pa-note">
            {t.plans.note.map((x) => (
              <span key={x}>{x}</span>
            ))}
          </p>
          <p className="pa-secure">
            <Lock className="size-4 shrink-0" aria-hidden />
            {t.plans.secure}
          </p>
          <p className="pa-renewal">
            {t.plans.renewal.text} <Link href="/terminos#b3">{t.plans.renewal.terms}</Link> {t.plans.renewal.and}{" "}
            <Link href="/privacidad">{t.plans.renewal.privacy}</Link>.
          </p>
          <a className="pa-alt" href={whatsappLink(t.close.altMessage)} target="_blank" rel="noopener noreferrer">
            {t.close.alt}
          </a>
        </div>
      </section>

      <section className="pa-b pa-soft" id="como-funciona">
        <div className="in">
          <Mono n={num(1)}>{t.how.eyebrow}</Mono>
          <Lines as="h2" lines={t.how.title} />
          <p className="pa-sub">{t.how.sub}</p>
          <ol className="pa-steps">
            {t.how.steps.map(([a, b, who], i) => (
              <li className="rv" key={a}>
                <span className="num" aria-hidden>
                  0{i + 1}
                </span>
                <div>
                  <h3>
                    {a}
                    <span className={`pa-who${who === "us" ? " us" : ""}`}>{who === "us" ? t.how.us : t.how.you}</span>
                  </h3>
                  <p>{b}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="pa-media">
            <HeroVideo src={AUTOPILOT_VIDEO.src} poster={AUTOPILOT_VIDEO.poster} label={t.hero.videoLabel} />
            <span className="pa-tag">{t.hero.videoTag}</span>
          </div>
          <a className="btn soft" href={AUTOPILOT_WEEK_DEMO}>
            {t.how.demo}
          </a>
        </div>
      </section>

      <section className="pa-b">
        <div className="in">
          <Mono n={num(2)}>{t.includes.eyebrow}</Mono>
          <Lines as="h2" lines={t.includes.title} />
          <ul className="pa-inc">
            {t.includes.items.map((x, i) => {
              const Icon = INCLUDE_ICONS[i];
              return (
                <li className="rv" key={x}>
                  <i aria-hidden>
                    <Icon className="size-5" />
                  </i>
                  {x}
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="pa-b pa-soft">
        <div className="in">
          <Mono n={num(3)}>{t.compare.eyebrow}</Mono>
          <Lines as="h2" lines={t.compare.title} />
          <ul className="pa-cmp c3">
            {t.compare.items.map(([name, price, text], i) => (
              <li className={`rv${i === t.compare.items.length - 1 ? " us" : ""}`} key={name}>
                <b>{name}</b>
                <span className="p">{price}</span>
                <small>{text}</small>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="pa-b">
        <div className="in">
          <Mono n={num(4)}>{t.faq.eyebrow}</Mono>
          <Lines as="h2" lines={t.faq.title} />
          <Accordion items={t.faq.items} idPrefix="pa-faq" />
        </div>
      </section>

      <section className="pa-b pa-dark" data-blue>
        <div className="in">
          <Mono n={num(5)} white>
            {t.close.eyebrow}
          </Mono>
          <Lines as="h2" lines={t.close.title} />
          <p className="pa-lead">{t.close.text}</p>
          <a className="btn white" href="#planes">
            {t.start}
          </a>
          <a className="pa-alt" href={whatsappLink(t.close.altMessage)} target="_blank" rel="noopener noreferrer">
            {t.close.alt}
          </a>
          <a className="pa-alt" href={AUTOPILOT_PORTAL} rel="noopener noreferrer">
            {t.close.manage}
          </a>
        </div>
      </section>

      <BuyBar price={t.bar.price} sub={t.bar.sub} cta={t.bar.cta} />
    </div>
  );
}
