import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { WhatsAppIcon } from "@/components/ui/icons";
import { HomeMotion } from "@/components/home/HomeMotion";
import { Lines, Mono } from "@/components/home/Lines";
import { AUTOPILOT_PATH, AUTOPILOT_PORTAL, autopilot } from "@/content/autopilot";
import { hasLocale } from "@/i18n/config";
import { whatsappLink } from "@/lib/site";

const t = autopilot.welcome;

export const metadata: Metadata = {
  title: `${t.title} · Piloto Automático · ASFRA SERVICES`,
  robots: { index: false, follow: false },
};

/** Where Stripe sends a new client after paying for Piloto Automático. Spanish only. */
export default async function WelcomePage({ params }: PageProps<"/[lang]/piloto-automatico/bienvenida">) {
  const { lang } = await params;
  if (!hasLocale(lang) || lang !== "es") notFound();
  return (
    <div className="home pa-page">
      <div className="pa">
        <section className="pa-b pa-dark" data-blue aria-label={autopilot.name}>
          <div className="in">
            <Mono n="01" white>
              {t.eyebrow}
            </Mono>
            <Lines as="h1" lines={t.heading} />
            <p className="pa-lead">{t.text}</p>
          </div>
        </section>
        <section className="pa-b pa-soft">
          <div className="in">
            <ol className="pa-steps">
              {t.steps.map(([a, b], i) => (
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
            <a className="btn blue" href={whatsappLink(t.ctaMessage)} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon className="size-5 shrink-0" />
              {t.cta}
            </a>
            <a className="btn soft" href={AUTOPILOT_PORTAL} rel="noopener noreferrer">
              {t.manage}
            </a>
            <a className="pa-alt" href={AUTOPILOT_PATH}>
              {t.back}
            </a>
          </div>
        </section>
      </div>
      <HomeMotion />
    </div>
  );
}
