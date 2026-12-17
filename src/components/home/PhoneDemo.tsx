import type { Locale } from "@/i18n/config";

/**
 * Phone on the "Páginas web" hero: three sample sites take turns (pure CSS, no JavaScript), each with a
 * WhatsApp message that drops in, so a visitor sees "a site that brings customers" instead of a static form.
 * Styles: .wd-* in home.css. The businesses are invented examples.
 */
type Sample = {
  brand: string;
  kind: string;
  h: string;
  rating: string;
  cta: string;
  chips: [string, string, string];
  from: string;
  msg: string;
  a: string; // gradient start
  b: string; // gradient end
};

const SAMPLES: Record<Locale, Sample[]> = {
  es: [
    {
      brand: "Bella Studio",
      kind: "Salón de belleza",
      h: "Tu mejor look empieza aquí",
      rating: "Abierto hoy · 9am–7pm",
      cta: "Reservar cita",
      chips: ["Corte", "Color", "Uñas"],
      from: "María",
      msg: "¿Tienen espacio hoy a las 4?",
      a: "#ff5fa2",
      b: "#7b5cff",
    },
    {
      brand: "Sabor Latino",
      kind: "Restaurante",
      h: "Comida casera, hecha con amor",
      rating: "Abierto hoy · 11am–10pm",
      cta: "Ver el menú",
      chips: ["Almuerzo", "Domicilio", "Catering"],
      from: "Carlos",
      msg: "Quiero pedir para 12 personas",
      a: "#ff9a3c",
      b: "#ff4d4d",
    },
    {
      brand: "Torres Seguros",
      kind: "Agencia de seguros",
      h: "Protege lo que más quieres",
      rating: "Cotiza en 2 minutos",
      cta: "Cotizar gratis",
      chips: ["Auto", "Casa", "Vida"],
      from: "Ana",
      msg: "Hola, ¿me cotizan el seguro del carro?",
      a: "#2bd4a4",
      b: "#2a6bff",
    },
  ],
  en: [
    {
      brand: "Bella Studio",
      kind: "Beauty salon",
      h: "Your best look starts here",
      rating: "Open today · 9am–7pm",
      cta: "Book now",
      chips: ["Haircut", "Color", "Nails"],
      from: "Maria",
      msg: "Any openings today at 4?",
      a: "#ff5fa2",
      b: "#7b5cff",
    },
    {
      brand: "Sabor Latino",
      kind: "Restaurant",
      h: "Home-style food, made with love",
      rating: "Open today · 11am–10pm",
      cta: "See the menu",
      chips: ["Lunch", "Delivery", "Catering"],
      from: "Carlos",
      msg: "I'd like to order for 12 people",
      a: "#ff9a3c",
      b: "#ff4d4d",
    },
    {
      brand: "Torres Insurance",
      kind: "Insurance agency",
      h: "Protect what matters most",
      rating: "Quote in 2 minutes",
      cta: "Free quote",
      chips: ["Auto", "Home", "Life"],
      from: "Ana",
      msg: "Hi, can I get a car insurance quote?",
      a: "#2bd4a4",
      b: "#2a6bff",
    },
  ],
};

export function PhoneDemo({ lang, label }: { lang: Locale; label: string }) {
  return (
    <div className="pa-phone wd-phone" role="img" aria-label={label}>
      <span className="notch" aria-hidden />
      {SAMPLES[lang].map((s, i) => (
        <div className="wd-screen" style={{ animationDelay: `${i * 4}s`, ["--a" as string]: s.a, ["--b" as string]: s.b }} key={s.brand} aria-hidden>
          <div className="wd-hero">
            <span className="wd-blob one" />
            <span className="wd-blob two" />
            <div className="wd-bar">
              <b>{s.brand}</b>
              <span>{lang.toUpperCase()}</span>
            </div>
            <small>{s.kind}</small>
            <strong>{s.h}</strong>
            <em>{s.rating}</em>
          </div>
          <div className="wd-body">
            <span className="wd-cta">{s.cta}</span>
            <span className="wd-wa">WhatsApp</span>
            <div className="wd-chips">
              {s.chips.map((c) => (
                <span key={c}>{c}</span>
              ))}
            </div>
            <div className="wd-lines">
              <span />
              <span />
              <span />
            </div>
          </div>
          <div className="wd-toast" style={{ animationDelay: `${i * 4}s` }}>
            <span className="wd-dot" />
            <div>
              <b>WhatsApp · {s.from}</b>
              <span>{s.msg}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
