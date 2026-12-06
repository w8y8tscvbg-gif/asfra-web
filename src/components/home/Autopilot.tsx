import { ChartColumn, Check, MessageCircle, Mic, Share2 } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/icons";
import { AUTOPILOT_ID, autopilot as t } from "@/content/autopilot";
import { contact } from "@/lib/site";
import { GhlForm } from "./GhlForm";
import { Lines, Mono } from "./Lines";
import { Accordion } from "./TrustSections";

const INCLUDE_ICONS = [Mic, Share2, MessageCircle, ChartColumn];
const FORM_ID = "YS0boo5Sa6e6OHcVN0o5";

function WhatsAppButton() {
  return (
    <a className="btn blue" href={contact.whatsappUrl} target="_blank" rel="noopener noreferrer">
      <WhatsAppIcon className="size-5 shrink-0" />
      {t.whatsapp}
    </a>
  );
}

/** "Agencia en Piloto Automático": social media run for insurance agencies. All contact is by WhatsApp. */
export function Autopilot({ n }: { n: string }) {
  return (
    <div className="pa" id={AUTOPILOT_ID}>
      <section className="pa-b pa-dark" data-blue aria-label={t.name}>
        <div className="in">
          <Mono n={n} white>
            {t.hero.eyebrow}
          </Mono>
          <Lines as="h1" lines={t.hero.title} />
          <p className="pa-lead">{t.hero.text}</p>
          <WhatsAppButton />
          <ul className="pa-facts rv">
            {t.hero.facts.map(([big, small]) => (
              <li key={big}>
                <b>{big}</b>
                <span>{small}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="pa-b">
        <div className="in">
          <Lines as="h2" lines={t.pains.title} />
          <ul className="pa-cards c3">
            {t.pains.items.map(([a, b]) => (
              <li className="rv" key={a}>
                <h3>“{a}”</h3>
                <p>{b}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="pa-b pa-soft">
        <div className="in">
          <Lines as="h2" lines={t.how.title} />
          <ol className="pa-steps">
            {t.how.steps.map(([a, b], i) => (
              <li className="rv" key={a}>
                <span className="num" aria-hidden>
                  0{i + 1}
                </span>
                <div>
                  <h3>{a}</h3>
                  <p>{b}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="pa-b">
        <div className="in">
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
          <Lines as="h2" lines={t.plans.title} />
          <ul className="pa-plans c3">
            {t.plans.items.map((p) => (
              <li className={`rv${p.top ? " top" : ""}`} key={p.name}>
                {p.top ? <span className="badge">{t.plans.badge}</span> : null}
                <h3>{p.name}</h3>
                <p>{p.sub}</p>
                <ul>
                  {p.items.map((x) => (
                    <li key={x}>
                      <Check className="size-4 shrink-0" aria-hidden />
                      {x}
                    </li>
                  ))}
                </ul>
                <WhatsAppButton />
              </li>
            ))}
          </ul>
          <p className="pa-note">
            {t.plans.note.map((x) => (
              <span key={x}>{x}</span>
            ))}
          </p>
        </div>
      </section>

      <section className="pa-b">
        <div className="in">
          <Lines as="h2" lines={t.faq.title} />
          <Accordion items={t.faq.items} idPrefix="pa-faq" />
        </div>
      </section>

      <section className="pa-b pa-dark pa-close" data-blue>
        <div className="in">
          <div className="pa-copy">
            <Lines as="h2" lines={t.close.title} />
            <p className="pa-lead">{t.close.text}</p>
          </div>
          <div className="pa-form">
            <GhlForm formId={FORM_ID} title={t.close.formTitle} />
            <a className="pa-alt" href={contact.whatsappUrl} target="_blank" rel="noopener noreferrer">
              {t.close.alt}
              {contact.phoneDisplay}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
