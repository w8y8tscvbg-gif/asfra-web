import type { Locale } from "@/i18n/config";

/**
 * Privacy Policy and Terms of Use. DRAFTS: a lawyer must review them before they are final
 * (the pages are kept out of search engines until then). **text** is shown in bold.
 */
export type LegalSection = { h: string; p?: string[]; ul?: string[]; box?: string };
export type LegalDoc = { title: string; description: string; updated: string; intro: string; sections: LegalSection[] };

const CONTACT_ES = "ASFRA SERVICES LLC · 1005 Spring Garden Rd, Miami, FL 33136 · info@asfraservices.com · 650-460-3470";
const CONTACT_EN = CONTACT_ES;

export const legal: Record<Locale, { privacy: LegalDoc; terms: LegalDoc; updatedLabel: string; draft: string }> = {
  es: {
    updatedLabel: "Última actualización",
    draft: "Borrador en revisión legal.",
    privacy: {
      title: "Política de privacidad",
      description: "Qué datos pide ASFRA SERVICES LLC, para qué los usa, con quién los comparte y cómo dejar de recibir mensajes.",
      updated: "13 de diciembre de 2026",
      intro: "En ASFRA SERVICES LLC cuidamos los datos que nos das. Aquí te explicamos, en palabras simples, qué datos pedimos, para qué y con quién los compartimos.",
      sections: [
        {
          h: "Quiénes somos",
          p: [
            "**ASFRA SERVICES LLC** (\"ASFRA\" o \"nosotros\"). 1005 Spring Garden Rd, Miami, FL 33136. Correo: info@asfraservices.com. Teléfono y WhatsApp: 650-460-3470.",
            "**ASFRA no es una aseguradora.** Te conectamos con agencias de seguros con licencia en tu estado.",
          ],
        },
        {
          h: "Qué datos recogemos",
          ul: [
            "**Si pides una cotización:** tu nombre, teléfono, estado y el servicio que necesitas.",
            "**Si hablamos por teléfono o WhatsApp:** lo que nos cuentes para tu trámite, por ejemplo los datos de tu licencia, del vehículo (como el VIN) o los documentos que nos envíes.",
            "**Si registras tu agencia:** el nombre de la agencia, estado, número de licencia, WhatsApp, correo y cuántos clientes por semana puedes atender.",
            "**Datos técnicos:** al visitar la web, tu navegador envía datos básicos (como tu dirección IP y tipo de dispositivo) que nuestro proveedor de alojamiento registra para que la web funcione y esté segura.",
          ],
          p: ["Usamos dos herramientas de medición. El píxel de Meta, que nos dice si nuestros anuncios traen visitas y si alguien envía un formulario, toca un botón de WhatsApp o elige un plan, usando cookies propias de Meta. Cuando alguien compra un plan de Piloto Automático y Stripe confirma el pago, le avisamos a Meta esa compra con su correo, teléfono y nombre convertidos en un código (hash) y el identificador del píxel de su navegador, para medir nuestros anuncios. Meta puede usar esos datos para relacionar la compra con una cuenta suya. Bloquear cookies no detiene este aviso. Y una analítica de visitas sin cookies, que cuenta cuántas personas entran a cada página sin identificar a nadie. No vendemos ni compartimos esta información con terceros distintos de esas herramientas. Puedes bloquear las cookies de publicidad desde la configuración de tu navegador o desde tus preferencias de anuncios en Meta."],
        },
        {
          h: "Para qué los usamos",
          ul: [
            "Para contactarte y darte tu cotización.",
            "Para conectarte con una agencia de seguros con licencia en tu estado, o con el proveedor que necesites.",
            "Para darte seguimiento hasta terminar tu trámite.",
            "Para mejorar nuestro servicio y cumplir la ley.",
          ],
        },
        {
          h: "Con quién los compartimos",
          ul: [
            "**Agencias de seguros con licencia en tu estado**, para que te coticen y te ofrezcan opciones.",
            "**Proveedores que nos ayudan a operar**, como el alojamiento de la web, la herramienta que recibe los formularios y WhatsApp. Solo los usan para darte el servicio.",
            "**Autoridades**, si la ley nos lo exige.",
          ],
          p: ["Fuera de esto, no compartimos tus datos con nadie más."],
        },
        {
          h: "Llamadas, mensajes y WhatsApp",
          p: ["Si marcas la casilla de permiso en el formulario, aceptas que ASFRA y agencias de seguros con licencia te contacten por llamada, mensaje de texto o WhatsApp sobre tu cotización, incluso con sistemas automáticos."],
          box: "**Dar este permiso no es obligatorio para comprar.** Para dejar de recibir mensajes, responde **STOP** o **BAJA**, o escríbenos a info@asfraservices.com. Tu compañía de teléfono puede cobrar por mensajes y datos.",
        },
        { h: "Cuánto tiempo los guardamos", p: ["Mientras los necesitemos para darte el servicio y cumplir nuestras obligaciones legales. Después los borramos."] },
        {
          h: "Tus opciones",
          p: [
            "Puedes pedirnos ver, corregir o borrar tus datos, o dejar de recibir mensajes. Escríbenos a **info@asfraservices.com** o por WhatsApp al **650-460-3470**. Te respondemos lo antes posible.",
            "Si tus datos ya llegaron a una agencia, esa agencia los maneja con su propia política. Te ayudamos a contactarla.",
          ],
        },
        { h: "Seguridad", p: ["Usamos medidas razonables para proteger tus datos. Ningún sistema es 100 % seguro, pero hacemos lo posible por cuidarlos."] },
        { h: "Menores de edad", p: ["Nuestros servicios son para mayores de 18 años. No recogemos a propósito datos de menores."] },
        { h: "Cambios", p: ["Si cambiamos esta política, publicaremos la nueva versión aquí con su fecha."] },
        { h: "Contacto", p: [CONTACT_ES] },
      ],
    },
    terms: {
      title: "Términos de uso",
      description: "Las condiciones para usar asfraservices.com y pedir una cotización a ASFRA SERVICES LLC.",
      updated: "1 de diciembre de 2026",
      intro: "Al usar asfraservices.com o pedirnos una cotización, aceptas estos términos.",
      sections: [
        {
          h: "Qué hace ASFRA",
          p: ["ASFRA SERVICES LLC te ayuda con:"],
          ul: [
            "Seguros de auto, personales y comerciales, conectándote con agencias de seguros con licencia.",
            "Asistencia en accidentes: orientación y conexión con proveedores.",
            "Creación de LLC, número EIN, trámite de ITIN y preparación de taxes.",
          ],
          box: "**ASFRA no es una aseguradora y no emite pólizas.** La aseguradora decide la aprobación, el precio y la cobertura de tu seguro.",
        },
        { h: "Cotizar es gratis", p: ["Pedir una cotización no tiene costo y no te obliga a comprar. Si un servicio tiene costo, te lo diremos antes de empezar."] },
        { h: "No garantizamos resultados", p: ["Te acompañamos en cada trámite, pero no podemos garantizar que una aseguradora, el IRS o el estado aprueben tu solicitud. Esa decisión es de ellos."] },
        { h: "Información general", p: ["Lo que publicamos en esta web es información general. No es asesoría legal."] },
        {
          h: "Lo que te pedimos",
          ul: ["Que los datos que nos des sean verdaderos.", "Que sean tuyos, o que tengas permiso de la persona para dárnoslos.", "Que no uses la web para nada ilegal."],
        },
        { h: "Llamadas y mensajes", p: ["Cómo te contactamos y cómo dejar de recibir mensajes está explicado en nuestra Política de privacidad."] },
        { h: "Para agencias", p: ["Registrar tu agencia no garantiza una cantidad de clientes. Las condiciones comerciales se acuerdan aparte con cada agencia."] },
        { h: "Nuestra marca", p: ["El nombre ASFRA, el logo, los textos y el diseño de esta web son de ASFRA SERVICES LLC. No se pueden copiar sin nuestro permiso."] },
        { h: "Responsabilidad", p: ["Hasta donde la ley lo permite, ASFRA no responde por daños indirectos ni por las decisiones de terceros, como aseguradoras, agencias o el gobierno."] },
        { h: "Ley aplicable", p: ["Estos términos se rigen por las leyes del estado de Florida."] },
        { h: "Cambios", p: ["Si cambiamos estos términos, publicaremos la nueva versión aquí con su fecha."] },
        { h: "Contacto", p: [CONTACT_ES] },
      ],
    },
  },
  en: {
    updatedLabel: "Last updated",
    draft: "Draft under legal review.",
    privacy: {
      title: "Privacy Policy",
      description: "What data ASFRA SERVICES LLC asks for, what it is used for, who it is shared with and how to stop receiving messages.",
      updated: "December 13, 2026",
      intro: "At ASFRA SERVICES LLC we take care of the information you give us. Here we explain, in plain words, what we ask for, why, and who we share it with.",
      sections: [
        {
          h: "Who we are",
          p: [
            "**ASFRA SERVICES LLC** (\"ASFRA\" or \"we\"). 1005 Spring Garden Rd, Miami, FL 33136. Email: info@asfraservices.com. Phone and WhatsApp: 650-460-3470.",
            "**ASFRA is not an insurance company.** We connect you with licensed insurance agencies in your state.",
          ],
        },
        {
          h: "What we collect",
          ul: [
            "**If you ask for a quote:** your name, phone, state and the service you need.",
            "**If we talk by phone or WhatsApp:** what you tell us for your request, for example your license details, vehicle details (such as the VIN) or documents you send us.",
            "**If you register your agency:** the agency name, state, license number, WhatsApp, email and how many clients per week you can take.",
            "**Technical data:** when you visit the site, your browser sends basic data (such as your IP address and device type) that our hosting provider logs so the site works and stays secure.",
          ],
          p: ["We use two measurement tools. The Meta pixel, which tells us whether our ads bring visits and whether someone submits a form, taps a WhatsApp button or picks a plan, using Meta's own cookies. When someone buys a Piloto Automático plan and Stripe confirms the payment, we report that purchase to Meta with their email, phone and name converted into a code (a hash) and the pixel id of their browser, to measure our ads. Meta may use this data to match the purchase to an account of theirs. Blocking cookies does not stop this notice. And a cookieless visit analytics tool, which counts how many people reach each page without identifying anyone. We do not sell or share this information with third parties other than those tools. You can block advertising cookies in your browser settings or in your Meta ad preferences."],
        },
        {
          h: "How we use it",
          ul: [
            "To contact you and give you your quote.",
            "To connect you with a licensed insurance agency in your state, or with the provider you need.",
            "To follow up until your request is done.",
            "To improve our service and comply with the law.",
          ],
        },
        {
          h: "Who we share it with",
          ul: [
            "**Licensed insurance agencies in your state**, so they can quote you and offer you options.",
            "**Providers that help us operate**, such as website hosting, the tool that receives the forms, and WhatsApp. They only use it to provide the service.",
            "**Authorities**, if the law requires it.",
          ],
          p: ["Other than that, we do not share your information with anyone."],
        },
        {
          h: "Calls, texts and WhatsApp",
          p: ["If you check the consent box on the form, you agree that ASFRA and licensed insurance agencies may contact you by call, text message or WhatsApp about your quote, including with automated systems."],
          box: "**Giving this consent is not a condition of purchase.** To stop receiving messages, reply **STOP**, or email info@asfraservices.com. Message and data rates may apply.",
        },
        { h: "How long we keep it", p: ["For as long as we need it to provide the service and meet our legal obligations. Then we delete it."] },
        {
          h: "Your choices",
          p: [
            "You can ask us to see, correct or delete your data, or to stop sending you messages. Email **info@asfraservices.com** or WhatsApp **650-460-3470**. We reply as soon as we can.",
            "If your data has already reached an agency, that agency handles it under its own policy. We will help you contact it.",
          ],
        },
        { h: "Security", p: ["We use reasonable measures to protect your data. No system is 100% secure, but we do our best to keep it safe."] },
        { h: "Minors", p: ["Our services are for people 18 and older. We do not knowingly collect data from minors."] },
        { h: "Changes", p: ["If we change this policy, we will post the new version here with its date."] },
        { h: "Contact", p: [CONTACT_EN] },
      ],
    },
    terms: {
      title: "Terms of Use",
      description: "The terms for using asfraservices.com and asking ASFRA SERVICES LLC for a quote.",
      updated: "December 1, 2026",
      intro: "By using asfraservices.com or asking us for a quote, you accept these terms.",
      sections: [
        {
          h: "What ASFRA does",
          p: ["ASFRA SERVICES LLC helps you with:"],
          ul: [
            "Car insurance, personal and commercial, by connecting you with licensed insurance agencies.",
            "Accident assistance: guidance and connection with providers.",
            "LLC formation, EIN number, ITIN application and tax preparation.",
          ],
          box: "**ASFRA is not an insurance company and does not issue policies.** The insurer decides the approval, price and coverage of your insurance.",
        },
        { h: "Quotes are free", p: ["Asking for a quote costs nothing and does not oblige you to buy. If a service has a cost, we will tell you before we start."] },
        { h: "No guaranteed results", p: ["We help you through every step, but we cannot guarantee that an insurer, the IRS or the state will approve your application. That decision is theirs."] },
        { h: "General information", p: ["What we publish on this site is general information. It is not legal advice."] },
        {
          h: "What we ask of you",
          ul: ["That the information you give us is true.", "That it is yours, or that you have the person's permission to give it to us.", "That you do not use the site for anything illegal."],
        },
        { h: "Calls and messages", p: ["How we contact you and how to stop receiving messages is explained in our Privacy Policy."] },
        { h: "For agencies", p: ["Registering your agency does not guarantee a number of clients. Business terms are agreed separately with each agency."] },
        { h: "Our brand", p: ["The ASFRA name, logo, texts and design of this site belong to ASFRA SERVICES LLC. They may not be copied without our permission."] },
        { h: "Liability", p: ["To the extent the law allows, ASFRA is not liable for indirect damages or for decisions made by third parties, such as insurers, agencies or the government."] },
        { h: "Governing law", p: ["These terms are governed by the laws of the State of Florida."] },
        { h: "Changes", p: ["If we change these terms, we will post the new version here with its date."] },
        { h: "Contact", p: [CONTACT_EN] },
      ],
    },
  },
};
