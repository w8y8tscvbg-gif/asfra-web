/**
 * "Páginas web": the website design service. Bilingual (/paginas-web and /en/paginas-web).
 * Texts come from venta-paginas-web/demo/contenido.json (the approved demo), minus the demo banner.
 *
 * PLAN PRICES (approved by Julián on 2026-12-17): `launch` is charged until LAUNCH_ENDS, `price` from the
 * day after. FTC rule (16 CFR 233.1): the struck-through price must really be charged after that date, so
 * when LAUNCH_ENDS passes, remove `launch` (or set a new end date only with a real reason).
 * Care-plan prices are still proposals: they keep "Precio por confirmar" (plans.tbc), and the structured
 * data for Google carries no price.
 */
import type { Locale } from "@/i18n/config";

export const WEB_DESIGN_ID = "paginas-web";
export const WEB_DESIGN_PATH = "/paginas-web";

export type WebPlanId = "landing" | "bilingue" | "vende";
/** Icon of each "what you get" item (mapped to lucide icons in WebDesign.tsx). */
export type WebGetIcon = "lang" | "chat" | "chart" | "key";

type Pair = [string, string];

export type WebPlan = {
  id: WebPlanId;
  top?: boolean;
  name: string;
  sub: string;
  /** Regular price in USD, one-time, charged from the day after LAUNCH_ENDS. */
  price: number;
  /** Launch price in USD, charged until LAUNCH_ENDS. */
  launch: number;
  /** Interest-free payments, tied to milestones (start, design approval, before launch). */
  parts: number;
  meta: string;
  items: string[];
};

export type WebDesignText = {
  nav: string;
  door: { title: string; text: string };
  meta: { title: string; description: string };
  hero: {
    name: string;
    title: string[];
    text: string;
    from: string;
    unit: string;
    terms: string;
    plansCta: string;
    waCta: string;
    waText: string;
    phoneTag: string;
    sample: { brand: string; h: string; p: string; b1: string; b2: string; f: string[]; foot: string };
  };
  gets: { eyebrow: string; title: string[]; sub: string; items: [WebGetIcon, string, string][] };
  case: { eyebrow: string; title: string[]; sub: string; link: string; items: Pair[]; note: string };
  plans: {
    eyebrow: string;
    title: string[];
    sub: string;
    badge: string;
    unit: string;
    /** Shown next to the care-plan prices until Julián approves them. */
    tbc: string;
    /** Under each plan price: "Precio de lanzamiento hasta el … Desde el …:" + regular price. */
    launchNote: string;
    /** Short tag next to the hero price. */
    launchTag: string;
    /** "o {n} pagos de {x}": {n} payments of {x}. */
    partsLabel: string;
    /** Button that opens what each plan includes. */
    more: string;
    cta: string;
    waText: string;
    items: WebPlan[];
    /** [name, proposed monthly price in USD, what it covers] */
    maint: [string, number, string][];
    perMonth: string;
    maintNote: string;
  };
  costs: { eyebrow: string; title: string[]; sub: string; items: Pair[] };
  how: { eyebrow: string; title: string[]; steps: Pair[] };
  honest: { eyebrow: string; title: string[]; text: string; noTitle: string; no: string[] };
  faq: { eyebrow: string; title: string[]; items: Pair[] };
  close: { title: string[]; text: string; ps: string };
};

const es: WebDesignText = {
  nav: "Páginas web",
  door: { title: "Páginas web", text: "Tu web en español e inglés" },
  meta: {
    title: "Páginas web para tu negocio · ASFRA SERVICES",
    // No price here while prices are not final: search engines show this text.
    description:
      "Hacemos la web de tu negocio en español e inglés, con formulario sin spam, WhatsApp y la medición de Meta y Google. Precio fijo y todo a tu nombre.",
  },
  hero: {
    name: "Páginas web para tu negocio",
    title: ["Páginas web profesionales", "para tu negocio", "sin saber de *tecnología*"],
    text: "En español e inglés, lista para recibir clientes por WhatsApp.",
    from: "Desde",
    unit: "pago único",
    terms: "Planes 1 y 2: mitad para empezar y mitad antes de publicar",
    plansCta: "Comparar planes",
    waCta: "Escríbeme por WhatsApp",
    waText: "Hola Julián, quiero una web para mi negocio",
    phoneTag: "Negocio de ejemplo",
    sample: {
      brand: "Rivera Plumbing",
      h: "Plomería en Miami, hoy mismo.",
      p: "Destapes, fugas y calentadores. Precio antes de empezar.",
      b1: "Pedir cotización",
      b2: "Escribir por WhatsApp",
      f: ["Nombre", "Teléfono", "¿Qué necesitas?"],
      foot: "Privacidad · Términos",
    },
  },
  gets: {
    eyebrow: "Qué recibes",
    title: ["Un lugar serio", "a donde *mandar a tus clientes*"],
    sub: "Lo que hoy contestas uno por uno por WhatsApp, contestado antes de que te escriban.",
    items: [
      ["lang", "En español y en inglés", "Cada idioma con su propia página, escrita por personas, no con un traductor automático."],
      ["chat", "Contactos que llegan ordenados", "A tu correo o tu WhatsApp, sin mensajes basura."],
      [
        "chart",
        "Ves qué está funcionando",
        "Sabes cuántos te escriben y de dónde llegan: Facebook, Instagram o Google. Si vendes en línea, ves cada venta.",
      ],
      ["key", "Todo queda a tu nombre", "Tu dirección web, tus cuentas y el código son tuyos. Si un día te vas, te lo llevas."],
    ],
  },
  case: {
    eyebrow: "El caso real",
    title: ["No es una plantilla.", "Es *nuestra propia web*"],
    sub: "asfraservices.com es la web con la que trabaja nuestro negocio en Miami. Esto es lo que tiene, y lo puedes probar tú:",
    link: "Abrir asfraservices.com",
    items: [
      ["Español e inglés", "Cada página en los dos idiomas, para que te encuentren en Google en cualquiera de ellos."],
      ["Cotizador y formularios", "Los pedidos llegan ordenados y sin mensajes basura."],
      ["Cobros en línea", "Los clientes pagan con tarjeta desde la web, en una página segura."],
      ["Anuncios que se miden", "Sabemos qué anuncio trajo cada cliente y cada venta."],
      ["WhatsApp a un toque", "En cada página, para quien prefiere escribir."],
      ["Hecha a mano", "Programada a medida, rápida en el celular y con auditoría técnica propia."],
    ],
    note: "No publicamos cifras de visitas ni de ventas de asfraservices.com. Te enseñamos cómo funciona, no números que no podamos mostrarte.",
  },
  plans: {
    eyebrow: "Planes",
    title: ["Tres planes.", "*Precio fijo*"],
    sub: "Paga por partes, sin intereses: el plan 1 en 2 pagos y los planes 2 y 3 en 3 pagos iguales. El plazo cuenta desde el primer pago y tu material completo.",
    badge: "El que recomendamos",
    unit: "pago único",
    tbc: "Precio por confirmar",
    launchNote: "Precio de lanzamiento hasta el 31 de enero de 2027. Desde el 1 de febrero:",
    launchTag: "Lanzamiento · hasta el 31 de enero",
    partsLabel: "o {n} pagos de {x} sin intereses",
    more: "Ver qué incluye",
    cta: "Quiero este plan",
    waText: "Hola Julián, me interesa el plan",
    items: [
      {
        id: "landing",
        name: "Página que capta",
        sub: "Una sola página para un servicio o un anuncio.",
        price: 1500,
        launch: 1200,
        parts: 2,
        meta: "7–10 días hábiles · 2 rondas de cambios",
        items: [
          "1 página larga, 1 idioma",
          "Formulario que llega a tu correo o WhatsApp, sin spam",
          "Botón de WhatsApp y de llamada",
          "Sabes de dónde llegó cada cliente",
          "Lista para medir tus anuncios de Facebook, Instagram y Google",
          "Textos escritos por nosotros",
        ],
      },
      {
        id: "bilingue",
        top: true,
        name: "Sitio completo bilingüe",
        sub: "Para verte serio en Google y en los dos idiomas.",
        price: 3900,
        launch: 2900,
        parts: 3,
        meta: "3–4 semanas · 2 + 1 rondas de cambios",
        items: [
          "Hasta 8 páginas en español e inglés",
          "Hasta 2 formularios, sin spam",
          "Preparada para que te encuentren en Google en tu ciudad",
          "Sabes de dónde llegó cada cliente",
          "Mide cuántos te escriben desde tus anuncios",
          "Textos en los dos idiomas",
        ],
      },
      {
        id: "vende",
        name: "Sitio que vende y mide",
        sub: "Para cobrar en tu web y saber qué anuncio te trajo cada venta.",
        price: 7500,
        launch: 5900,
        parts: 3,
        meta: "4–6 semanas · 3 rondas de cambios",
        items: [
          "Todo lo del sitio bilingüe",
          "Cobra con tarjeta en tu web, directo a tu cuenta",
          "Tus anuncios saben qué ventas trajeron, para gastar mejor",
          "Sabes de dónde llegó cada cliente",
          "Cotizador o formulario paso a paso",
          "Revisión automática de que todo siga funcionando",
        ],
      },
    ],
    maint: [
      ["Mantenimiento Básico", 79, "Seguridad, copias, revisión de formularios y píxel, y 30 minutos de cambios al mes."],
      ["Mantenimiento Crecimiento", 199, "Lo del Básico, 2 horas de cambios al mes, una sección nueva al trimestre e informe mensual."],
    ],
    perMonth: "/mes",
    maintNote: "El mantenimiento es opcional y sin permanencia: se cancela con 30 días de aviso.",
  },
  costs: {
    eyebrow: "Lo que pagas aparte",
    title: ["Sin sorpresas:", "*esto lo pagas tú*, a tu nombre"],
    sub: "No está dentro del precio. Lo contratas con tu tarjeta y queda a tu nombre. Precios públicos de referencia; pueden cambiar.",
    items: [
      ["Dominio", "Cada año, en tu registrador."],
      ["Hosting (Vercel Pro)", "$20 al mes por usuario que publica. Usamos 1."],
      ["Comisiones de Stripe", "Solo si cobras en la web: 2.9 % + 30¢ por cobro con tarjeta de EE. UU."],
      ["Correo profesional", "Opcional. Ej.: Google Workspace desde $7 por usuario al mes, plan anual."],
      ["Anuncios", "Si decides anunciarte, directo a Meta o Google."],
      ["Tu abogado", "Revisa privacidad, términos y las reglas de tu sector."],
    ],
  },
  how: {
    eyebrow: "Cómo trabajamos",
    title: ["De la llamada", "a *tu web publicada*"],
    steps: [
      ["Llamada de 10 minutos", "Me cuentas qué vendes y a quién. Te digo qué plan te sirve."],
      ["Propuesta por escrito", "Alcance, precio fijo, pagos y fechas."],
      ["Anticipo y cuestionario", "Un cuestionario para contarnos todo. Accesos solo por invitación, nunca contraseñas."],
      ["Diseño privado", "Lo ves en tu celular antes que nadie y pides cambios."],
      ["Revisión antes de publicar", "Velocidad, SEO, seguridad, formularios y medición, revisados por alguien distinto de quien la hizo."],
      ["Publicación y entrega", "Tu dominio, tus cuentas y una guía de dónde está cada cosa."],
    ],
  },
  honest: {
    eyebrow: "Claro desde el principio",
    title: ["Lo que *no* te vamos", "a prometer"],
    text: "Seguro alguien ya te ofreció “primer lugar en Google” o “clientes garantizados”. Nosotros no: nadie controla a Google ni a quién decide comprarte. Lo que sí garantizamos es que la web funciona como te la prometemos. Si algo falla en los 30 días después de publicar, lo arreglamos sin costo.",
    noTitle: "No incluye",
    no: ["Anuncios pagados ni su presupuesto.", "Fotos o video profesional.", "Revisión legal: la hace tu abogado.", "Cambios fuera de las rondas de cada plan."],
  },
  faq: {
    eyebrow: "Preguntas",
    title: ["Lo que siempre", "*nos preguntan*"],
    items: [
      [
        "¿La web queda a mi nombre?",
        "Sí. Tu dirección web y todas las cuentas son tuyas. Entramos como usuarios invitados y nos puedes quitar cuando quieras. Al recibir el último pago te pasamos el código a tu cuenta.",
      ],
      ["¿Tengo que darles mis contraseñas?", "No, nunca. Te pedimos que nos invites como usuario en cada servicio y te mandamos una guía paso a paso."],
      ["¿Y si no tengo textos ni fotos?", "Los textos los escribimos con tu cuestionario. Las fotos son tuyas o, si aceptas, de banco con licencia libre."],
      ["¿Puedo cambiar cosas después?", "Cada plan trae sus rondas de cambios. Después de publicar, los cambios van en el mantenimiento o por hora."],
      ["¿En cuánto tiempo está lista?", "De 7 días hábiles a 6 semanas según el plan, desde que tenemos el anticipo y tu material completo."],
      [
        "¿Por qué no usar Wix o una plantilla?",
        "Puedes, y a algunos negocios les sirve. Nosotros la hacemos a mano, en dos idiomas, con formularios protegidos, medición de anuncios y una revisión técnica antes de publicar.",
      ],
    ],
  },
  close: {
    title: ["¿Vemos cómo quedaría", "*la tuya*?"],
    text: "Escríbeme por WhatsApp y agendamos 10 minutos. Si no te sirve, me lo dices y listo.",
    ps: "P. D.: Antes de escribirme, abre asfraservices.com en tu celular y cambia a inglés. Lo que ves ahí es lo que hacemos.",
  },
};

const en: WebDesignText = {
  nav: "Websites",
  door: { title: "Websites", text: "Your site in English and Spanish" },
  meta: {
    title: "Websites for your business · ASFRA SERVICES",
    // No price here while prices are not final: search engines show this text.
    description:
      "We build your business website in English and Spanish, with a spam-protected form, WhatsApp and Meta and Google tracking. Fixed price, everything in your name.",
  },
  hero: {
    name: "Websites for your business",
    title: ["Professional websites", "for your business", "*no tech skills* needed"],
    text: "In English and Spanish, ready to bring you customers on WhatsApp.",
    from: "From",
    unit: "one-time",
    terms: "Plans 1 and 2: half to start, half before launch",
    plansCta: "Compare plans",
    waCta: "Message me on WhatsApp",
    waText: "Hi Julián, I want a website for my business",
    phoneTag: "Sample business",
    sample: {
      brand: "Rivera Plumbing",
      h: "Plumbing in Miami, today.",
      p: "Clogs, leaks and water heaters. Price before we start.",
      b1: "Get a quote",
      b2: "Message us on WhatsApp",
      f: ["Name", "Phone", "What do you need?"],
      foot: "Privacy · Terms",
    },
  },
  gets: {
    eyebrow: "What you get",
    title: ["A serious place", "to *send your customers*"],
    sub: "What you answer one by one on WhatsApp today, answered before they even message you.",
    items: [
      ["lang", "In English and Spanish", "Each language with its own page, written by people, not machine-translated."],
      ["chat", "Leads that arrive organized", "To your email or WhatsApp, without junk messages."],
      [
        "chart",
        "See what's working",
        "You see how many people reach out and where they came from: Facebook, Instagram or Google. If you sell online, you see every sale.",
      ],
      ["key", "Everything in your name", "Your web address, your accounts and the code are yours. If you ever leave, you take it all with you."],
    ],
  },
  case: {
    eyebrow: "The real example",
    title: ["It's not a template.", "It's *our own website*"],
    sub: "asfraservices.com is the website our own business in Miami runs on. Here's what it has, and you can try it yourself:",
    link: "Open asfraservices.com",
    items: [
      ["English and Spanish", "Every page in both languages, so people find you on Google in either one."],
      ["Quote tool and forms", "Requests arrive organized and without junk."],
      ["Online payments", "Customers pay by card right on the site, on a secure page."],
      ["Ads you can measure", "We know which ad brought each customer and each sale."],
      ["One-tap WhatsApp", "On every page, for people who'd rather text."],
      ["Built by hand", "Custom-coded, fast on phones, with its own technical audit."],
    ],
    note: "We don't publish traffic or sales numbers for asfraservices.com. We show you how it works, not numbers we can't back up.",
  },
  plans: {
    eyebrow: "Plans",
    title: ["Three plans.", "*Fixed price*"],
    sub: "Pay in parts, interest-free: plan 1 in 2 payments, plans 2 and 3 in 3 equal payments. The timeline starts with the first payment and all your materials.",
    badge: "Our pick",
    unit: "one-time",
    tbc: "Price to be confirmed",
    launchNote: "Launch price until January 31, 2027. From February 1:",
    launchTag: "Launch price · until January 31",
    partsLabel: "or {n} interest-free payments of {x}",
    more: "See what's included",
    cta: "I want this plan",
    waText: "Hi Julián, I'm interested in the plan",
    items: [
      {
        id: "landing",
        name: "Lead page",
        sub: "One page for a service or an ad.",
        price: 1500,
        launch: 1200,
        parts: 2,
        meta: "7–10 business days · 2 rounds of changes",
        items: [
          "1 long page, 1 language",
          "A form that reaches your email or WhatsApp, spam-free",
          "WhatsApp and call buttons",
          "Know where every customer came from",
          "Ready to measure your Facebook, Instagram and Google ads",
          "Copy written by us",
        ],
      },
      {
        id: "bilingue",
        top: true,
        name: "Full bilingual site",
        sub: "To look serious on Google, in both languages.",
        price: 3900,
        launch: 2900,
        parts: 3,
        meta: "3–4 weeks · 2 + 1 rounds of changes",
        items: [
          "Up to 8 pages in English and Spanish",
          "Up to 2 spam-protected forms",
          "Set up so people in your city find you on Google",
          "Know where every customer came from",
          "See how many people reach out from your ads",
          "Copy in both languages",
        ],
      },
      {
        id: "vende",
        name: "Site that sells and measures",
        sub: "To take payments on your site and know which ad brought each sale.",
        price: 7500,
        launch: 5900,
        parts: 3,
        meta: "4–6 weeks · 3 rounds of changes",
        items: [
          "The full bilingual site",
          "Take card payments on your site, straight to your account",
          "Your ads know which sales they brought, so you spend smarter",
          "Know where every customer came from",
          "Quote tool or step-by-step form",
          "Automatic checks that everything keeps working",
        ],
      },
    ],
    maint: [
      ["Basic care", 79, "Security, backups, form and pixel checks, and 30 minutes of changes a month."],
      ["Growth care", 199, "Everything in Basic, 2 hours of changes a month, a new section each quarter and a monthly report."],
    ],
    perMonth: "/mo",
    maintNote: "Care plans are optional with no commitment: cancel with 30 days' notice.",
  },
  costs: {
    eyebrow: "What you pay separately",
    title: ["No surprises:", "*you pay these*, in your name"],
    sub: "Not included in the price. You sign up with your card and it stays in your name. Public reference prices; they may change.",
    items: [
      ["Domain", "Every year, at your registrar."],
      ["Hosting (Vercel Pro)", "$20 a month per user who deploys. We use 1."],
      ["Stripe fees", "Only if you take payments: 2.9% + 30¢ per US card charge."],
      ["Business email", "Optional. E.g. Google Workspace from $7 per user a month, annual plan."],
      ["Ads", "If you choose to advertise, paid directly to Meta or Google."],
      ["Your lawyer", "Reviews privacy, terms and your industry's rules."],
    ],
  },
  how: {
    eyebrow: "How we work",
    title: ["From the call", "to *your site, live*"],
    steps: [
      ["10-minute call", "Tell me what you sell and to whom. I'll tell you which plan fits."],
      ["Written proposal", "Scope, fixed price, payments and dates."],
      ["Deposit and questionnaire", "A questionnaire to tell us everything. Access by invitation only, never passwords."],
      ["Private design", "You see it on your phone first and ask for changes."],
      ["Pre-launch check", "Speed, SEO, security, forms and tracking, checked by someone other than who built it."],
      ["Launch and handover", "Your domain, your accounts and a guide to where everything lives."],
    ],
  },
  honest: {
    eyebrow: "Clear from day one",
    title: ["What we *won't*", "promise you"],
    text: "Someone has probably offered you “first place on Google” or “guaranteed customers”. Not us: nobody controls Google or who decides to buy from you. What we do guarantee is that the site works the way we promised. If something breaks in the 30 days after launch, we fix it at no cost.",
    noTitle: "Not included",
    no: ["Paid ads or their budget.", "Professional photos or video.", "Legal review: your lawyer does it.", "Changes beyond each plan's rounds."],
  },
  faq: {
    eyebrow: "Questions",
    title: ["What people", "*always ask*"],
    items: [
      [
        "Is the website in my name?",
        "Yes. Your web address and every account are yours. We join as invited users and you can remove us anytime. Once the last payment is in, we transfer the code to your account.",
      ],
      ["Do I have to give you my passwords?", "No, never. We ask you to invite us as a user on each service and send you a step-by-step guide."],
      ["What if I don't have copy or photos?", "We write the copy from your questionnaire. Photos are yours or, if you agree, free-license stock."],
      ["Can I change things later?", "Each plan comes with rounds of changes. After launch, changes go through a care plan or by the hour."],
      ["How long does it take?", "From 7 business days to 6 weeks depending on the plan, once we have the deposit and all your materials."],
      [
        "Why not just use Wix or a template?",
        "You can, and it works for some businesses. We build it by hand, in two languages, with protected forms, ad tracking and a technical check before launch.",
      ],
    ],
  },
  close: {
    title: ["Want to see what", "*yours* could look like?"],
    text: "Message me on WhatsApp and let's book 10 minutes. If it's not for you, just say so.",
    ps: "P.S. Before you message me, open asfraservices.com on your phone and switch languages. What you see there is what we build.",
  },
};

export const webDesign: Record<Locale, WebDesignText> = { es, en };

/** Whole dollars, e.g. 1500 → "$1,500" (same grouping in both languages, as the demo shows). */
export const usd = (n: number) =>
  `$${n.toLocaleString("en-US", { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 })}`;
