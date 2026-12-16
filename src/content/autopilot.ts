/** "Agencia en Piloto Automático": social media service for agencies. Spanish only, so /en does not show it. */
export const AUTOPILOT_ID = "piloto-automatico";
export const AUTOPILOT_NAV = "Piloto Automático";
export const AUTOPILOT_PLANS_NAV = "Ver planes";
export const AUTOPILOT_PATH = "/piloto-automatico";
export const AUTOPILOT_WELCOME_PATH = "/piloto-automatico/bienvenida";
export const autopilotMeta = {
  title: "Agencia en Piloto Automático · ASFRA SERVICES",
  description:
    "Videos para Instagram y Facebook sin salir en cámara: con tu voz o sin voz, con tu marca, y se publican cuando los apruebas. Desde $197 al mes, sin contrato.",
  cta: "Ver Piloto Automático",
};

export type PlanId = "esencial" | "completo";

/** Example shown under "Cómo funciona": a sample reel built with stock clips (Pexels), not a real client. */
export const AUTOPILOT_VIDEO = { src: "/piloto/ejemplo.mp4", poster: "/piloto/ejemplo.jpg" };
/** Stripe customer portal: the client signs in with their email to change plan, update the card or cancel. */
export const AUTOPILOT_PORTAL = "https://billing.stripe.com/p/login/7sY00l7Pb9IRfqu0pUaVa00";
/** The commercial that opens the page. Vertical 9:16, 18 s, with sound effects and no music. */
export const AUTOPILOT_FILM = { src: "/piloto/comercial.mp4", poster: "/piloto/comercial.jpg" };
/** Its button on the front door, next to "Para ti" and "Para agencias". */
export const AUTOPILOT_DOOR = { title: AUTOPILOT_NAV, text: "Haz tus videos en automático" };
/** Interactive week demo, a static page in /public. */
export const AUTOPILOT_WEEK_DEMO = "/piloto/semana.html";

export const autopilot = {
  name: "Agencia en Piloto Automático",
  start: "Empezar ahora",
  hero: {
    eyebrow: "Para agencias de seguro",
    title: ["Videos para tus redes,", "*sin salir en cámara*"],
    text: "Con tu voz, leyendo guiones cortos, o sin voz. Los editamos con tu marca y, cuando los apruebas, los publicamos en Instagram y Facebook.",
    /** Price line under the text; the amount is the cheapest plan. */
    from: "Desde",
    terms: "Sin contrato · cancela cuando quieras",
    plansCta: "Comparar planes",
    filmLabel: "Comercial de Piloto Automático: lees un guion, grabas una nota de voz, recibes tu video editado, respondes APROBAR y se publica",
    sound: "Activar sonido",
    mute: "Quitar sonido",
    videoTag: "Así se ve un video tuyo",
    videoLabel: "Video de ejemplo de Piloto Automático, hecho con imágenes de Pexels",
    facts: [["5 min", "a la semana"], ["0", "cámaras"], ["2 redes", "Instagram y Facebook"]],
  },
  how: {
    eyebrow: "Cómo funciona",
    title: ["Tú grabas tu voz.", "Nosotros *el resto*"],
    sub: "Unos 5 minutos a la semana desde tu celular.",
    you: "Tú",
    us: "ASFRA",
    steps: [
      ["Recibes tus guiones", "Cada lunes por WhatsApp, escritos para tu agencia y tu estado.", "us"],
      ["Los lees en notas de voz", "30 a 45 segundos cada uno. Sin cámara, desde donde estés.", "you"],
      ["Apruebas tu video", "Te llega listo al WhatsApp con imágenes, subtítulos y tu marca. Tocas \"Aprobar\".", "you"],
      ["Lo publicamos", "En tus redes, en los mejores horarios.", "us"],
    ],
    demo: "Ver la demo de una semana",
  },
  includes: {
    eyebrow: "Qué incluye",
    title: ["Todo listo, *sin tocarlo*"],
    items: [
      "Videos con tu voz real",
      "Guiones escritos para tu agencia y tu estado",
      "Publicación en tus redes, en los mejores horarios",
      "Apruebas cada video por WhatsApp",
    ],
  },
  compare: {
    eyebrow: "Compara",
    title: ["Precio de herramienta,", "resultado de *agencia*"],
    items: [
      ["Apps automáticas", "desde $99", "Posts genéricos, iguales para todos. Sin tu voz."],
      ["Editor o agencia", "$600 – $5,000", "Tienes que grabar en cámara y dedicarle horas."],
      ["ASFRA Piloto Automático", "desde $197", "Tu voz, tu marca, en español. Solo 5 min a la semana."],
    ],
    source: "Precios típicos por mes publicados por proveedores en 2026.",
  },
  plans: {
    eyebrow: "Planes",
    title: ["Empieza hoy.", "Cancela *cuando quieras*"],
    sub: "Pago mensual, sin contrato. Tú apruebas cada video antes de publicarlo.",
    badge: "Recomendado",
    perMonth: "/ mes",
    items: [
      {
        id: "esencial" as PlanId,
        name: "Esencial",
        sub: "Para tener presencia cada semana",
        price: 197,
        top: false,
        cta: "Empezar con Esencial",
        items: ["8 videos al mes, con tu voz o sin voz (2 por semana)", "Instagram y Facebook", "Subtítulos, imágenes reales y tu marca", "Apruebas todo por WhatsApp"],
      },
      {
        id: "completo" as PlanId,
        name: "Completo",
        sub: "Para que tus redes te traigan clientes",
        price: 297,
        top: true,
        cta: "Empezar con Completo",
        items: [
          "Todo lo del plan Esencial",
          "12 videos al mes, con tu voz o sin voz (3 por semana)",
          "1 carrusel de imágenes cada semana",
          "Pides los temas que quieras por WhatsApp",
          "Reporte mensual de resultados",
        ],
      },
    ],
    note: ["Sin costo de inicio", "Mes a mes, sin contrato", "Cancela cuando quieras"],
    secure: "Pago seguro con tarjeta · cobro mensual automático",
    /** Used only while the payment links are not set up: the button opens WhatsApp with the plan already written. */
    fallback: (plan: string) => `Hola, quiero activar el plan ${plan} de Piloto Automático.`,
  },
  faq: {
    eyebrow: "Preguntas",
    title: ["Preguntas *frecuentes*"],
    items: [
      ["¿Cuándo se me cobra?", "El primer pago es hoy, al activar tu plan. Después se cobra solo cada mes, el mismo día."],
      ["¿Cómo cancelo?", "Desde tu cuenta: tocas \"¿Ya eres cliente? Administra tu plan\" al final de esta página, entras con tu correo y tocas \"Cancelar\". Sigues activo hasta el final del mes que pagaste. Sin contratos ni penalidades."],
      ["¿Tengo que grabar video?", "No. Solo lees los guiones en notas de voz por WhatsApp. Si quieres, también puedes mandar fotos o videos de tu oficina."],
      ["¿Qué necesitan de mí para empezar?", "El nombre de tu agencia, tu logo, tus colores y acceso a tus redes. Te los pedimos por WhatsApp después de pagar."],
      ["¿Puedo cambiar de plan?", "Sí, cuando quieras, desde tu cuenta. Si subes de plan, empieza de inmediato. Si bajas, se aplica en tu siguiente mes."],
      [
        "¿En qué estados trabajan?",
        "En 13: California, Texas, Mississippi, Alabama, Florida, Georgia, South Carolina, North Carolina, Virginia, Maryland, Pennsylvania, New Jersey y Connecticut.",
      ],
    ],
  },
  close: {
    eyebrow: "Empieza hoy",
    title: ["Pon tu agencia en", "*piloto automático*"],
    text: "Activa tu plan hoy y recibe tus primeros guiones por WhatsApp.",
    alt: "¿Dudas? Escríbenos por WhatsApp",
    altMessage: "Hola, tengo una pregunta sobre Piloto Automático.",
    manage: "¿Ya eres cliente? Administra tu plan",
  },
  bar: { price: "Desde $197 / mes", sub: "Sin contrato · cancela cuando quieras", cta: "Empezar" },
  welcome: {
    title: "Bienvenida",
    eyebrow: "Pago recibido",
    heading: ["¡Listo! Tu plan", "está *activo*"],
    text: "Stripe te envió el recibo a tu correo. Ahora armamos tu marca.",
    steps: [
      ["Mándanos tu logo y tus colores", "Por WhatsApp, con el botón de abajo. Si no tienes logo, te ayudamos."],
      ["Conectamos tus redes", "Te escribimos para darnos acceso a tu Instagram y tu Facebook."],
      ["Te llegan tus primeros guiones", "Los lees en notas de voz, apruebas tu primer video y lo publicamos."],
    ],
    cta: "Enviar mi logo por WhatsApp",
    ctaMessage: "Hola, acabo de activar Piloto Automático. Les envío mi logo y mis colores.",
    back: "Volver a Piloto Automático",
    manage: "Administrar o cancelar mi plan",
  },
};
