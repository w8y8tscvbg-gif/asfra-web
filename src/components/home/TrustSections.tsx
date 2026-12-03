"use client";
import type { Dictionary } from "@/i18n/dictionaries/es";
import { useEffect, useState } from "react";
import { fmt } from "@/lib/fmt";
import { openQuote } from "@/lib/scroll";
import { contact } from "@/lib/site";
import { Lines, Mono } from "./Lines";

/** Open every day 8 AM to 10 PM Miami time. Only known in the browser, after the page loads. */
export function useOpenNow() {
  const [open, setOpen] = useState<boolean | null>(null);
  useEffect(() => {
    const check = () => {
      const h = +new Intl.DateTimeFormat("en-US", { timeZone: "America/New_York", hour: "numeric", hourCycle: "h23" }).format(new Date());
      setOpen(h >= 8 && h < 22);
    };
    check();
    const id = setInterval(check, 60_000);
    return () => clearInterval(id);
  }, []);
  return open;
}

export function OpenBadge({ openText, closedText }: { openText: string; closedText: string }) {
  const open = useOpenNow();
  if (open === null) return <div className="openb rv closed" aria-hidden style={{ visibility: "hidden" }}><i /><span>{closedText}</span></div>;
  return (
    <div className={`openb rv${open ? "" : " closed"}`}>
      <i />
      <span>{open ? openText : closedText}</span>
    </div>
  );
}

export type AboutText = Dictionary["home"]["about"];

const initials = (n: string) => n.split(" ").map((w) => w[0]).join("").slice(0, 2);

/** "Personas reales que te atienden": open now, the team by name and role, hours and contacts. */
export function AboutUs({ t, n }: { t: AboutText; n: string }) {
  return (
    <section className="x" id="nosotros">
      <div className="in">
        <Mono n={n}>{t.eyebrow}</Mono>
        <Lines lines={t.title} />
        <OpenBadge openText={t.open} closedText={t.closed} />
        <ul className="team">
          {t.team.map(([name, role]) => (
            <li className="rv" key={name}>
              <span className="av" aria-hidden>
                {initials(name)}
              </span>
              <b>{name}</b>
              <small>{role}</small>
            </li>
          ))}
        </ul>
        <ul className="facts2 rv">
          {t.facts.map(([k, v]) => (
            <li key={k}>
              <small>{k}</small>
              {v}
            </li>
          ))}
        </ul>
        <div className="contacts rv">
          <a href={`tel:${contact.phoneE164}`}>
            {contact.phoneDisplay}
            <span>{t.phoneLabel}</span>
          </a>
          <a href={`mailto:${contact.email}`}>
            {contact.email}
            <span>{t.emailLabel}</span>
          </a>
          <a href={contact.instagramUrl} target="_blank" rel="noopener noreferrer">
            {contact.instagramHandle}
            <span>{t.igLabel}</span>
          </a>
        </div>
      </div>
    </section>
  );
}

/** List of questions; one answer open at a time. */
export function Accordion({ items, idPrefix }: { items: string[][]; idPrefix: string }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="faq">
      {items.map(([q, a], i) => {
        const isOpen = open === i;
        return (
          <div className={`qa rv${isOpen ? " open" : ""}`} key={q}>
            <button type="button" aria-expanded={isOpen} aria-controls={`${idPrefix}-${i}`} onClick={() => setOpen(isOpen ? -1 : i)}>
              <span className="qn">{String(i + 1).padStart(2, "0")}</span>
              <span>{q}</span>
              <span className="pm" aria-hidden />
            </button>
            <div className="ans" id={`${idPrefix}-${i}`} role="region">
              <div>
                <p>{a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/** Questions that stop people from writing, answered with what ASFRA confirmed. */
export function Faq({ t, n }: { t: Dictionary["home"]["faq"]; n: string }) {
  return (
    <section className="x" id="preguntas">
      <div className="in">
        <Mono n={n}>{t.eyebrow}</Mono>
        <Lines lines={t.title} />
        <Accordion items={t.items} idPrefix="faq" />
      </div>
    </section>
  );
}

export type ReadyText = Dictionary["home"]["ready"];

/** "Ten esto a mano": the visitor taps what they already have, so they arrive ready. */
export function HaveReady({ t, n }: { t: ReadyText; n: string }) {
  const [tab, setTab] = useState(0);
  const [have, setHave] = useState<Record<number, number[]>>({});
  const list = t.lists[tab];
  const mine = have[tab] ?? [];
  const toggle = (i: number) => setHave((h) => ({ ...h, [tab]: mine.includes(i) ? mine.filter((x) => x !== i) : [...mine, i] }));
  const total = list.items.length, c = mine.length;
  return (
    <section className="x" id="antes-de-cotizar">
      <div className="in">
        <Mono n={n}>{t.eyebrow}</Mono>
        <Lines lines={t.title} />
        <p className="sub">{t.sub}</p>
        {t.lists.length > 1 ? (
          <div className="svc" role="group">
            {t.lists.map((l, i) => (
              <button type="button" key={l.name} aria-pressed={i === tab} onClick={() => setTab(i)}>
                {l.name}
              </button>
            ))}
          </div>
        ) : null}
        <ul className="need">
          {list.items.map((x, i) => (
            <li key={x}>
              <button type="button" aria-pressed={mine.includes(i)} onClick={() => toggle(i)}>
                <i aria-hidden>✓</i>
                {x}
              </button>
            </li>
          ))}
        </ul>
        <div className="meter" style={{ "--m": String(c / total) } as React.CSSProperties}>
          <div className="bar">
            <i />
          </div>
          <span aria-live="polite">{c === total ? t.all : fmt(t.count, { c, t: total })}</span>
        </div>
        <a
          className="btn blue"
          style={{ justifySelf: "start" }}
          href="#cotizar"
          onClick={(e) => {
            e.preventDefault();
            openQuote({ service: list.service });
          }}
        >
          {c === total ? t.ctaAll : t.cta} ↗
        </a>
      </div>
    </section>
  );
}
