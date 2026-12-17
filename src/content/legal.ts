import type { PrivacyChoicesText } from "@/components/legal/PrivacyChoices";
import type { Locale } from "@/i18n/config";

/**
 * Privacy Policy and Terms. **text** is shown in bold.
 *
 * Every promise here must match what the site and the Piloto server really do. Sources and the reasoning behind
 * each choice: equipo/legal/INVESTIGACION.md. What the site does that these texts describe:
 *  - the Meta pixel and the pixel id passed to Stripe stop with Global Privacy Control or the "No vender ni compartir"
 *    button (lib/privacyChoice.ts, components/legal/PrivacyChoices.tsx);
 *  - the quote and agency forms save the exact consent text and its time (lib/submitLead.ts).
 * The pages stay out of search engines (noindex) until Julián approves them.
 */
export type LegalSection = {
  h: string;
  /** Anchor, so other pages and Meta can link straight to a section (#opciones, #borrar-datos). */
  id?: string;
  p?: string[];
  ul?: string[];
  box?: string;
  /** Shows the "No vender ni compartir" switch at the end of the section. */
  choices?: boolean;
};
export type LegalDoc = {
  title: string;
  description: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
  choices?: PrivacyChoicesText;
};

/**
 * The licensed Florida agent who backs ASFRA's insurance referrals (Julián, 2026-12-17: agencies pay a commission per
 * policy). PENDING: Julián must give the name and license number before these pages are published.
 */
const AGENT_ES = "[nombre del agente], licencia de Florida n.º [número]";
const AGENT_EN = "[agent name], Florida license no. [number]";

const CONTACT = "ASFRA SERVICES LLC · 1005 Spring Garden Rd, Miami, FL 33136 · info@asfraservices.com · WhatsApp y teléfono 650-460-3470";
const CONTACT_EN = "ASFRA SERVICES LLC · 1005 Spring Garden Rd, Miami, FL 33136 · info@asfraservices.com · WhatsApp and phone 650-460-3470";

export const legal: Record<Locale, { privacy: LegalDoc; terms: LegalDoc; updatedLabel: string }> = {
  es: {
    updatedLabel: "Última actualización",
    privacy: {
      title: "Política de privacidad",
      description:
        "Qué datos recoge ASFRA SERVICES LLC, para qué los usa, con quién los comparte, cuánto tiempo los guarda y cómo decir que no al rastreo para publicidad.",
      updated: "17 de diciembre de 2026",
      intro:
        "En ASFRA SERVICES LLC cuidamos los datos que nos das. Aquí te explicamos, en palabras simples, qué datos recogemos, para qué los usamos, con quién los compartimos, cuánto tiempo los guardamos y qué puedes hacer.",
      choices: {
        on: "En este navegador, la web puede usar el píxel de Meta para medir nuestros anuncios.",
        off: "Listo: en este navegador no cargamos el píxel de Meta ni enviamos datos para publicidad. Si borras los datos del navegador o usas otro, vuelve a tocar el botón.",
        gpc: "Tu navegador envía la señal Global Privacy Control. La respetamos: en este navegador no cargamos el píxel de Meta ni enviamos datos para publicidad.",
        optOut: "No vender ni compartir mi información",
        optIn: "Permitir de nuevo la medición",
      },
      sections: [
        {
          h: "Quiénes somos",
          p: [
            "**ASFRA SERVICES LLC** (\"ASFRA\" o \"nosotros\"), 1005 Spring Garden Rd, Miami, FL 33136. Correo: info@asfraservices.com. Teléfono y WhatsApp: 650-460-3470.",
            "**ASFRA no es una aseguradora ni una agencia de seguros.** No cotizamos ni recomendamos seguros: te conectamos con agencias de seguros con licencia en tu estado.",
          ],
        },
        {
          h: "A quién aplica",
          ul: [
            "Personas que visitan asfraservices.com.",
            "Personas que piden una cotización o nos escriben por teléfono o WhatsApp.",
            "Clientes de impuestos, ITIN, EIN y creación de LLC (ver también la sección \"Datos de impuestos\").",
            "Agencias que se registran en la web.",
            "Clientes de **Piloto Automático** (videos para Instagram y Facebook).",
            "Clientes de **Páginas web**.",
          ],
        },
        {
          h: "Qué datos recogemos",
          ul: [
            "**Si pides una cotización:** tu nombre, teléfono, estado, el servicio que necesitas y el idioma de la página. También guardamos la **constancia de tu permiso** para contactarte: el texto exacto que aceptaste y la fecha y hora.",
            "**Si hablamos por teléfono o WhatsApp:** lo que nos cuentes para tu trámite, por ejemplo los datos de tu licencia, del vehículo (como el VIN) o los documentos que nos envíes.",
            "**Si registras tu agencia:** nombre de la agencia, estado, número de licencia, WhatsApp, correo, cuántos clientes por semana puedes atender y la constancia de tu permiso para contactarte.",
            "**Si contratas Piloto Automático:** de Stripe recibimos tu nombre, correo, teléfono, el nombre de tu agencia, el plan y los códigos de cliente y de suscripción de Stripe. **No vemos ni guardamos el número de tu tarjeta.** Por WhatsApp y en tu página \"Mi estudio\" recibimos tus notas de voz, logo, colores, letra, la voz que eliges, fotos y videos que subes, tus mensajes y tus aprobaciones.",
            "**Si conectas tu Instagram y tu Facebook (Piloto Automático):** lo haces con el inicio de sesión oficial de Meta, a través de GoHighLevel o de nuestra app \"ASFRA Piloto\". **Nunca te pedimos tu contraseña.** Se guarda un permiso de acceso (token) que nos deja ver la lista de tus páginas y tu cuenta de Instagram, publicar los videos que apruebas y ver si se publicaron. En el plan Completo también leemos los me gusta, comentarios y veces compartidas de tus publicaciones para tu reporte mensual.",
            "**Si contratas una página web:** tus datos de contacto y de tu negocio, el material que nos das (textos, logo, fotos) y los accesos que nos das como usuario invitado.",
            "**Datos técnicos:** al visitar la web, tu navegador envía datos básicos (como tu dirección de internet, IP, y tipo de dispositivo) que nuestro proveedor de alojamiento, Vercel, registra para que la web funcione y esté segura. Cuando envías un formulario, usamos tu IP y tu teléfono unos 10 minutos, solo en la memoria del servidor, para frenar el spam.",
          ],
        },
        {
          h: "Cookies, píxel de Meta y analítica",
          ul: [
            "**Píxel de Meta.** Si no has dicho que no (sección \"Tus opciones de privacidad\"), la web carga el píxel de Meta, que usa cookies de Meta (como `_fbp`). Le dice a Meta que visitaste una página, que enviaste un formulario (cotización o agencia), que tocaste un botón de WhatsApp (y en qué página estabas; el mensaje no se envía) o que tocaste un plan de Piloto Automático para pagar (plan y precio).",
            "**Identificador del píxel en el pago.** Al tocar un plan de Piloto Automático, pasamos a Stripe el identificador del píxel de tu navegador para relacionar la compra con el anuncio. Si dijiste que no al rastreo, no lo pasamos.",
            "**Aviso de compra a Meta desde nuestro servidor.** Cuando Stripe confirma un pago de Piloto Automático, nuestro servidor le manda a Meta un aviso directo de esa compra (API de conversiones) con tu correo, teléfono, nombre, apellido y país convertidos en un código secreto que no se puede revertir (hash SHA-256), tu código de cliente de Stripe también convertido en código y, si lo hay, el identificador del píxel. Sirve para medir nuestros anuncios. Meta puede usarlo para relacionar la compra con una cuenta suya.",
            "**Vercel Web Analytics.** Cuenta cuántas personas entran a cada página **sin cookies**, sin guardar tu IP y sin seguirte a otras webs.",
          ],
        },
        {
          h: "Para qué los usamos",
          ul: [
            "Para contactarte y atender tu cotización o tu trámite.",
            "Para conectarte, **solo con tu permiso**, con una agencia de seguros con licencia en tu estado o con el proveedor que necesites (por ejemplo, un abogado en asistencia en accidentes).",
            "Para prestar Piloto Automático: escribir tus guiones, hacer tus videos, mandártelos para aprobar, publicarlos, enviarte tu reporte y cobrar tu plan.",
            "Para hacer tu página web y mantenerla.",
            "Para medir nuestros anuncios.",
            "Para frenar el spam, proteger la web y cumplir la ley.",
          ],
          p: [
            "Solo recogemos datos sensibles (como tu número de Seguro Social o ITIN, tu situación migratoria o datos de salud que nos cuentes por un accidente) si tú decides dárnoslos, con tu permiso, para el trámite que nos pides, y solo los usamos para ese trámite. Nunca los enviamos a Meta ni los usamos para publicidad.",
            "No usamos tus datos para tomar decisiones automáticas que te afecten de forma importante (por ejemplo, aprobar o negar un seguro).",
          ],
        },
        {
          h: "Con quién los compartimos",
          ul: [
            "**Agencias de seguros con licencia y otros proveedores** (como un abogado en asistencia en accidentes). Antes de pasarles tus datos, te decimos su nombre y te pedimos permiso. Cada uno los usa con su propia política de privacidad. ASFRA puede recibir una comisión o compensación de la agencia por las pólizas que se venden; eso no cambia el precio que te ofrecen.",
            "**Proveedores que trabajan para nosotros** y solo pueden usar tus datos para darnos su servicio:",
            "Vercel: alojamiento de la web y analítica de visitas.",
            "GoHighLevel: nuestro CRM; recibe los formularios y envía y recibe nuestros WhatsApp, textos y correos. En Piloto Automático también conecta y publica en tu Instagram y tu Facebook (y en tu perfil de Google, solo si lo activamos contigo) y da los datos del reporte.",
            "Meta: píxel, aviso de compras, WhatsApp y publicación en Instagram y Facebook.",
            "Stripe: pagos y portal para administrar o cancelar el plan.",
            "Vultr: el servidor donde funciona Piloto Automático.",
            "Google (Gemini): la inteligencia artificial que nos ayuda a escribir guiones, revisar cada video antes de mandártelo y hacer la voz de IA. Recibe el guion con tu nombre, agencia y estado y, para revisarlo, el video terminado, que borramos de Google después. Mientras usemos el plan sin costo de Gemini, Google puede usar ese contenido para mejorar sus productos.",
            "Groq: convierte tu nota de voz en texto para los subtítulos.",
            "GitHub: servidores temporales donde se monta cada video; los archivos de trabajo se borran a los 3 días.",
            "Telegram: avisos internos a nuestro equipo y copias de seguridad del servidor de Piloto Automático.",
            "**Autoridades**, si la ley nos lo exige, y un **comprador o nueva empresa** si algún día ASFRA se vende o se une con otra; seguiría esta política.",
          ],
          p: [
            "Los clips y la música de archivo (Pexels, Pixabay, Mixkit) los descargamos nosotros: no les enviamos tus datos.",
            "**No vendemos tus datos.** Pero algunas leyes estatales llaman \"compartir\" al uso del píxel de Meta y del aviso de compras para publicidad, y \"venta\" a pasar un contacto a una agencia que nos paga. Por eso: lo primero lo puedes apagar en la sección \"Tus opciones de privacidad\", y lo segundo solo lo hacemos con tu permiso.",
          ],
        },
        {
          id: "opciones",
          h: "Tus opciones de privacidad (No vender ni compartir mi información)",
          p: [
            "Puedes decir que no a que usemos tus datos para publicidad. **Respetamos la señal Global Privacy Control (GPC)** de tu navegador: si está activa, no cargamos el píxel de Meta ni le enviamos nada. También puedes tocar el botón de abajo. En los dos casos, en ese navegador: el píxel no se carga, no se envía ningún evento a Meta y no pasamos el identificador del píxel a Stripe.",
            "El botón guarda tu decisión solo en este navegador. Si quieres que tampoco le avisemos a Meta de tu compra de Piloto Automático, escríbenos a info@asfraservices.com o por WhatsApp **antes de pagar**.",
            "Meta y otros terceros usan cookies y píxeles para medir y mostrar anuncios. Puedes saber más y darte de baja en www.aboutads.info/choices, en tus preferencias de anuncios de Meta o bloqueando las cookies de publicidad en tu navegador.",
          ],
          choices: true,
        },
        {
          id: "mensajes",
          h: "Llamadas, mensajes y WhatsApp",
          p: [
            "**Cotizaciones:** si marcas la casilla del formulario, aceptas que **ASFRA SERVICES LLC** te llame y te escriba por mensaje de texto o WhatsApp sobre tu cotización, incluso con marcación automática o mensajes grabados. Antes de pasar tus datos a una agencia de seguros o a otro proveedor (como un abogado en asistencia en accidentes), te decimos su nombre y te pedimos permiso. Guardamos la constancia de tu permiso (texto, fecha y hora).",
            "**Agencias:** al registrar tu agencia con la casilla marcada, aceptas que ASFRA te escriba por WhatsApp, texto o correo y te llame sobre el registro y nuestros servicios para agencias, incluso con marcación automática o mensajes grabados.",
            "**Clientes de Piloto Automático:** el servicio funciona por WhatsApp y correo (bienvenida, guiones, recordatorios, videos para aprobar, avisos de pago y reporte). Al contratarlo aceptas recibir estos mensajes mientras seas cliente.",
            "Solo llamamos de 8 a. m. a 8 p. m., hora de tu zona.",
          ],
          box: "**Dar este permiso no es obligatorio para comprar.** Para dejar de recibir mensajes, responde **STOP** o **BAJA** (también valen PARAR, CANCELAR, QUIT, END, REVOKE, OPT OUT, UNSUBSCRIBE), dínoslo en una llamada o escríbenos a info@asfraservices.com. Lo cumplimos lo antes posible y a más tardar en 10 días hábiles. Tu compañía de teléfono puede cobrar por mensajes y datos.",
        },
        {
          id: "impuestos",
          h: "Datos de impuestos, ITIN, EIN y LLC",
          p: [
            "Para estos trámites podemos recibir tu número de Seguro Social o ITIN, datos de ingresos, de tu familia y de tu negocio, y documentos. La ley federal nos trata como una \"institución financiera\" para estos datos y nos pide cuidarlos de forma especial.",
          ],
          ul: [
            "**Los usamos solo para tu trámite** de impuestos, ITIN, EIN o LLC.",
            "**Solo los compartimos** con el IRS, el estado y los proveedores necesarios para ese trámite, o si la ley lo exige.",
            "**Nunca los usamos para ofrecerte otros servicios** (por ejemplo seguros) ni los pasamos a una agencia **sin tu permiso por escrito y firmado**, en el formulario que pide la ley federal (sección 7216). Puedes negarte y el trámite sigue igual.",
            "**Los guardamos 3 años** después de presentar tu declaración (o de terminar tu trámite de ITIN, EIN o LLC), como pide el IRS, y luego los borramos, salvo que nos pidas guardarlos más o la ley lo exija.",
            "**Los protegemos** con un plan escrito de seguridad: acceso solo para quien los necesita y verificación en dos pasos. Si alguien entra sin permiso a esos datos, te avisamos a ti y a las autoridades (incluida la FTC cuando aplique), como pide la ley.",
          ],
        },
        {
          h: "Cuánto tiempo los guardamos",
          ul: [
            "**Cotizaciones y registros de agencias:** hasta 3 años desde el último contacto.",
            "**Constancias de permiso y de bajas de mensajes:** 5 años, para poder probar que respetamos tu decisión.",
            "**Piloto Automático:** los videos terminados se borran de nuestro servidor 30 días después de publicarse (60 días si te los entregamos solo por WhatsApp); los archivos de trabajo, a los 3 días; el video original que subes, apenas lo preparamos. Tu logo, colores y fotos, mientras seas cliente. Tus datos de cliente, guiones y mensajes, mientras seas cliente y hasta 3 años después.",
            "**Acceso a tus redes (token):** cuando termina tu plan o nos lo pides, nuestro equipo lo desactiva y lo borra en un máximo de 30 días.",
            "**Pagos y facturas:** 7 años, por obligaciones de impuestos y contabilidad. Stripe guarda los datos de tu tarjeta según su propia política.",
            "**Datos de impuestos:** ver la sección \"Datos de impuestos\".",
            "**Freno de spam:** unos 10 minutos.",
          ],
        },
        {
          h: "Tus derechos",
          p: ["Puedes pedirnos:"],
          ul: [
            "ver qué datos tenemos de ti y recibir una copia;",
            "corregirlos;",
            "borrarlos (salvo lo que la ley nos obliga a guardar);",
            "que no los usemos para publicidad ni los pasemos a una agencia;",
            "dejar de recibir mensajes.",
          ],
          box: "Escríbenos a **info@asfraservices.com** o por WhatsApp al **650-460-3470**. Para ver, corregir o borrar tus datos, confirmamos que eres tú con el teléfono o correo que ya tenemos. Para pedir que no usemos tus datos en publicidad, que no los pasemos a una agencia o dejar de recibir mensajes **no hace falta confirmar quién eres**. Cumplimos las bajas de mensajes en 10 días hábiles y las de publicidad o paso a agencias en 15 días hábiles como máximo. Para los demás pedidos, te confirmamos que lo recibimos en 10 días hábiles y te respondemos en 45 días como máximo (si necesitamos más, te avisamos por qué; máximo 45 días más). Puedes nombrar a alguien para que lo pida por ti con tu permiso por escrito. Si te decimos que no, puedes pedir que lo revisemos otra vez respondiendo \"Apelación\"; te contestamos en 60 días y, si sigues en desacuerdo, puedes acudir a la oficina del fiscal general (procuraduría) de tu estado. No te trataremos distinto por usar estos derechos.",
        },
        {
          id: "borrar-datos",
          h: "Desconectar tus redes y borrar tus datos de Meta",
          p: [
            "Puedes quitarnos el acceso a tu Instagram y Facebook cuando quieras: en Facebook, ve a **Configuración y privacidad › Configuración › Integraciones comerciales** (o **Apps y sitios web**) y quita \"ASFRA Piloto\" o \"GoHighLevel\". Desde ese momento ya no podemos publicar.",
            "Para que **borremos los datos que recibimos de Meta** (tu token, la lista de tus páginas y los datos de tus publicaciones), escríbenos a info@asfraservices.com o por WhatsApp al 650-460-3470 con el asunto \"Borrar mis datos de Meta\". Los borramos en 30 días como máximo y te confirmamos por el mismo medio.",
          ],
        },
        {
          h: "Seguridad",
          p: [
            "Usamos medidas razonables: la web está protegida con candado (HTTPS), nunca te pedimos contraseñas de tus redes, tu página \"Mi estudio\" se abre con un enlace privado que puedes cambiar escribiendo \"NUEVO LINK\", y solo nuestro equipo entra a los sistemas. Ningún sistema es 100 % seguro. Si alguien entra sin permiso a tus datos (una filtración), te avisaremos como pide la ley.",
          ],
        },
        { h: "Menores de edad", p: ["Nuestros servicios son para mayores de 18 años. No recogemos a propósito datos de menores. Si crees que un menor nos dio sus datos, escríbenos y los borramos."] },
        {
          h: "Cambios a esta política",
          p: [
            "Si cambiamos esta política, publicaremos la nueva versión aquí con su fecha. Si el cambio es importante, se lo avisaremos a los clientes de Piloto Automático y de Páginas web por correo o WhatsApp al menos 30 días antes. Nunca usaremos datos que ya tenemos de una forma muy distinta sin pedirte permiso.",
          ],
        },
        { h: "Contacto", p: [CONTACT] },
      ],
    },
    terms: {
      title: "Términos de uso y de servicio",
      description:
        "Las condiciones para usar asfraservices.com, pedir una cotización y contratar Piloto Automático o una página web con ASFRA SERVICES LLC.",
      updated: "17 de diciembre de 2026",
      intro:
        "Al usar asfraservices.com, pedirnos una cotización o contratar un servicio, aceptas estos términos. La Parte A es para todos. Si contratas Piloto Automático también aplica la Parte B; si contratas una página web, la Parte C. La Parte D vale para todo.",
      sections: [
        {
          h: "A1. Qué hace ASFRA",
          p: ["ASFRA SERVICES LLC te ayuda con:"],
          ul: [
            "Seguros de auto, personales y comerciales: te conectamos con agencias de seguros con licencia.",
            "Asistencia en accidentes: orientación y conexión con proveedores.",
            "Creación de LLC, número EIN, trámite de ITIN y preparación de taxes.",
            "Piloto Automático: videos para Instagram y Facebook para agentes y agencias de seguros (Parte B).",
            "Páginas web para negocios (Parte C).",
          ],
          box: "**ASFRA no es una aseguradora ni una agencia de seguros y no emite pólizas.** No cotizamos, no comparamos coberturas ni te recomendamos un seguro: eso lo hace la agencia con licencia. La aseguradora decide la aprobación, el precio y la cobertura.",
        },
        { h: "A2. Pedir una cotización no tiene costo", p: ["Pedir una cotización no tiene costo y no te obliga a comprar. Si un servicio de ASFRA tiene costo, te decimos el precio antes de empezar."] },
        { h: "A3. No garantizamos resultados", p: ["Te acompañamos en cada trámite, pero no podemos garantizar que una aseguradora, el IRS o el estado aprueben tu solicitud. Esa decisión es de ellos."] },
        { h: "A4. Información general", p: ["Lo que publicamos en esta web (incluido el blog) es información general. No es asesoría legal, fiscal ni de seguros para tu caso."] },
        {
          h: "A5. Lo que te pedimos",
          ul: [
            "Que los datos que nos des sean verdaderos.",
            "Que sean tuyos, o que tengas permiso de la persona para dárnoslos.",
            "Que no uses la web para nada ilegal, para enviar spam ni para atacarla o copiarla de forma automática.",
          ],
        },
        { h: "A6. Llamadas y mensajes", p: ["Cómo te contactamos y cómo dejar de recibir mensajes está en nuestra Política de privacidad (sección \"Llamadas, mensajes y WhatsApp\")."] },
        { h: "A7. Para agencias que se registran", p: ["Registrar tu agencia no garantiza una cantidad de clientes. Las condiciones comerciales se acuerdan por escrito con cada agencia."] },
        {
          h: "A8. Comisiones",
          p: ["ASFRA puede recibir una comisión o compensación de las agencias de seguros por las pólizas que se venden. Esta actividad se hace con el respaldo de un agente de seguros con licencia en Florida: " + AGENT_ES + ". La comisión no cambia el precio de tu seguro: lo fija la aseguradora."],
        },

        {
          h: "B1. Piloto Automático: qué es y quién lo puede contratar",
          p: [
            "Es un servicio mensual para **agentes y agencias de seguros con licencia vigente** en Estados Unidos. Te mandamos guiones por WhatsApp, los lees en notas de voz (o eliges videos sin voz o, cuando esté disponible para tu cuenta, con voz de IA), hacemos los videos con tu marca, te los mandamos para aprobar y, cuando los apruebas, los publicamos en tu Instagram y tu Facebook.",
            "Trabajamos con agencias en 13 estados: California, Texas, Mississippi, Alabama, Florida, Georgia, South Carolina, North Carolina, Virginia, Maryland, Pennsylvania, New Jersey y Connecticut. El servicio se presta en español. Lo contratas para tu negocio, no como persona para uso personal. Podemos pedirte tu número de licencia.",
          ],
        },
        {
          h: "B2. Planes y precios",
          ul: [
            "**Esencial, $197 al mes:** 8 videos al mes (2 por semana), con tu voz o sin voz; Instagram y Facebook; subtítulos, clips de video y tu marca; apruebas todo por WhatsApp.",
            "**Completo, $297 al mes:** todo lo del Esencial, 12 videos al mes (3 por semana), 1 carrusel de imágenes cada semana, pides los temas que quieras por WhatsApp y reporte mensual de resultados.",
          ],
          p: [
            "Sin costo de inicio. Mes a mes, sin contrato de permanencia. Si aplican impuestos, se suman y se muestran en la página de pago antes de pagar.",
            "Los videos de un mes no se acumulan para el siguiente. Si un video no sale por un retraso nuestro, lo reponemos el mes siguiente o, si prefieres, te devolvemos el dinero de ese video (B6).",
          ],
        },
        {
          id: "b3",
          h: "B3. Cobro y renovación automática",
          box: "**Tu plan se renueva solo cada mes.** El primer cobro es el día que lo activas; después Stripe cobra el mismo precio cada mes, el mismo día (o el último día del mes si ese mes es más corto), a la tarjeta que diste, **hasta que canceles**. Stripe te envía el recibo por correo. ASFRA no ve ni guarda el número de tu tarjeta.",
          ul: [
            "**Si un cobro falla:** pausamos el servicio (no se publica nada) y te avisamos por WhatsApp y correo. Stripe puede volver a intentar el cobro. Al pagarse, el servicio sigue.",
            "**Si cambia el precio:** te avisamos por correo y WhatsApp al menos 30 días antes. El nuevo precio aplica desde el primer cobro después de ese plazo, y puedes cancelar antes sin costo.",
          ],
        },
        {
          h: "B4. Cambiar de plan",
          p: ["Puedes cambiar de plan cuando quieras desde el portal de Stripe o pidiéndonoslo por WhatsApp o correo. Si subes de plan, empieza de inmediato y solo pagas la diferencia por los días que faltan del mes. Si bajas de plan, el cambio aplica desde tu siguiente cobro."],
        },
        {
          h: "B5. Cancelación",
          p: [
            "Puedes cancelar cuando quieras, sin penalidad, por cualquiera de estas vías:",
          ],
          ul: [
            "en la página de Piloto Automático, toca \"¿Ya eres cliente? Administra tu plan\", entra con tu correo y toca \"Cancelar\";",
            "por WhatsApp al 650-460-3470;",
            "por correo a info@asfraservices.com.",
          ],
          box: "Si nos avisas antes de tu siguiente fecha de cobro, **no se te vuelve a cobrar**. Te confirmamos la cancelación por correo o WhatsApp. Sigues activo hasta el final del mes que pagaste; después no se publica nada más (los videos programados para después se cancelan). Los videos ya publicados siguen disponibles para descargar hasta cumplir 30 días desde su publicación (o 60 días si se entregaron solo por WhatsApp).",
        },
        {
          h: "B6. Reembolsos",
          p: ["El pago de cada mes cubre ese mes. No devolvemos meses ya empezados, salvo en estos casos:"],
          ul: [
            "**Cobro por error** o después de cancelar a tiempo: te devolvemos todo ese cobro.",
            "**Si por causa nuestra no entregamos** videos del mes: te devolvemos el dinero correspondiente a los videos que faltaron (o los reponemos, si lo prefieres).",
            "**Si ASFRA termina el servicio sin que sea tu culpa:** te devolvemos la parte del mes que no se usó.",
          ],
          box: "Pide tu reembolso por WhatsApp o correo dentro de los 30 días siguientes al cobro. Lo devolvemos a la misma tarjeta; tu banco puede tardar de 5 a 10 días hábiles en mostrarlo.",
        },
        {
          h: "B7. Lo que haces tú",
          ul: [
            "Leer los guiones en notas de voz por WhatsApp (o elegir videos sin voz o, si está disponible para tu cuenta, con voz de IA).",
            "Darnos tu logo, colores y el acceso a tus redes (B9).",
            "Revisar y aprobar cada video. **No publicamos nada sin tu aprobación.** Tu \"Aprobar\" por WhatsApp o en \"Mi estudio\" cuenta como aprobación. Lo que no apruebes dentro del mes no se publica y no pasa al mes siguiente.",
            "Mandarnos solo material que tengas derecho a usar (logos, fotos, videos, música, nombres de aseguradoras, testimonios).",
          ],
        },
        {
          h: "B8. Tu responsabilidad por lo que se publica",
          p: [
            "Escribimos guiones generales para tu agencia, pero **tú eres el agente con licencia** y tú apruebas cada video. ASFRA no da asesoría de seguros. Al aprobar un video confirmas que es correcto para tu agencia y que cumple las reglas de publicidad de seguros de tu estado y de las aseguradoras con las que trabajas: por ejemplo, que quede claro que hablas como agente y de qué aseguradora, que no prometas lo que una póliza no da, y que en anuncios de vida y salud no digas \"gratis\" ni \"sin costo\".",
            "Si un tercero reclama por un material que tú nos diste o por un video que aprobaste, tú te haces cargo de ese reclamo y sus gastos, salvo que el problema venga de algo que agregamos nosotros sin que lo pudieras ver.",
          ],
        },
        {
          h: "B9. Acceso a tu Instagram y Facebook",
          ul: [
            "Conectas tus redes con el inicio de sesión oficial de Meta, a través de GoHighLevel o de nuestra app \"ASFRA Piloto\". **No te pedimos tu contraseña.**",
            "Usamos ese acceso solo para publicar los videos que apruebas, ver si se publicaron y, en el plan Completo, leer los me gusta, comentarios y veces compartidas para tu reporte. Si lo activamos contigo en el plan Completo, también publicamos en tu perfil de Google.",
            "Puedes quitarnos el acceso cuando quieras (ver la Política de privacidad). Si lo quitas, no podremos publicar.",
            "Tu cuenta sigue siendo tuya y debe cumplir las reglas de Instagram y Facebook. No respondemos si Meta limita, bloquea o cambia tu cuenta o sus funciones.",
          ],
        },
        {
          h: "B10. Quién es dueño del contenido",
          ul: [
            "**Tu material** (voz, logo, fotos, videos, marca) sigue siendo tuyo. Nos das permiso para usarlo solo para hacer y publicar tus videos mientras dure el servicio.",
            "**Los videos terminados y pagados** los puedes usar para siempre, en cualquier canal, también después de cancelar, sin pagar nada más.",
            "**Clips y música de archivo** (Pexels, Pixabay, Mixkit) van dentro del video según la licencia de cada proveedor: no pasan a ser tuyos, no son exclusivos y no puedes usarlos sueltos. Las personas que salen en esos clips no son clientes tuyos: no las presentes como testimonios.",
            "**Plantillas, guiones de base y herramientas** de ASFRA siguen siendo de ASFRA. Los guiones son generales y pueden parecerse a los de otros clientes.",
            "**Solo mostramos tus videos como ejemplo si nos das permiso por escrito** (vale por WhatsApp).",
          ],
        },
        {
          h: "B11. Voz de IA",
          p: [
            "La voz de IA se abre poco a poco y puede no estar disponible para tu cuenta; cuando lo esté, puedes elegirla en cualquiera de los dos planes. Si eliges videos con voz de IA, usamos voces de catálogo de Google. **No clonamos tu voz**; nunca lo haríamos sin tu permiso firmado. Los videos con voz de IA se marcan en Instagram y Facebook como contenido hecho con IA, como pide Meta.",
          ],
        },
        { h: "B12. Sin garantía de resultados", p: ["No garantizamos seguidores, visitas, contactos, clientes ni ventas. Tampoco que Meta, WhatsApp, GoHighLevel, Google o Stripe funcionen sin cortes, porque son servicios de terceros."] },
        {
          h: "B13. Cuándo podemos pausar o terminar el servicio",
          p: ["Podemos pausar o terminar el servicio, avisándote por WhatsApp o correo, si: no se paga; nos pides publicar algo ilegal, engañoso o que usa derechos de otros; pierdes tu licencia; Meta bloquea tu cuenta; o hay trato abusivo a nuestro equipo. Si terminamos sin que sea tu culpa, te devolvemos la parte del mes que no se usó (B6)."],
        },

        {
          h: "C1. Páginas web: qué es",
          p: ["Diseñamos y programamos el sitio web de tu negocio. El alcance, el precio, las fechas y las rondas de cambios de cada proyecto van en una propuesta y un contrato firmados. **Si algo de esta parte choca con el contrato firmado, manda el contrato.**"],
        },
        {
          h: "C2. Planes y precios",
          ul: [
            "**Plan 1, página única:** $1,200 de lanzamiento (precio normal $1,500).",
            "**Plan 2, sitio completo bilingüe:** $2,900 de lanzamiento (precio normal $3,900).",
            "**Plan 3, sitio que vende y mide:** $5,900 de lanzamiento (precio normal $7,500).",
            "**Mantenimiento opcional:** Básico $79 al mes o Crecimiento $199 al mes.",
          ],
          p: ["El precio de lanzamiento vale si firmas la propuesta y pagas el primer pago a más tardar el 31 de enero de 2027. Si aplican impuestos, se suman a la factura."],
        },
        {
          h: "C3. Pagos",
          ul: [
            "Sin intereses, por partes ligadas al avance: **Plan 1 en 2 pagos iguales** (para empezar y antes de publicar); **Planes 2 y 3 en 3 pagos iguales** (para empezar, al aprobar el diseño y antes de publicar).",
            "No empezamos ningún trabajo hasta recibir el primer pago. El plazo cuenta desde ese pago y tu material completo.",
            "Publicamos el sitio después del último pago y te pasamos el código dentro de los 5 días hábiles siguientes.",
            "**Mantenimiento:** se cobra cada mes por adelantado, de forma automática, desde el mes en que se publica, hasta que canceles. No tiene plazo mínimo: puedes cancelar con 30 días de aviso por correo o WhatsApp (si tu siguiente cobro cae dentro de esos 30 días, ese mes se cobra y el servicio sigue hasta que termine). Si se cobra por error o después de cumplirse los 30 días de aviso, lo devolvemos completo. Las horas no usadas no se acumulan.",
          ],
        },
        {
          h: "C4. Garantía y reembolsos",
          ul: [
            "**Garantía de arranque:** si decides no seguir después del primer pago y antes de recibir el primer diseño, te devolvemos ese pago menos $250 por el trabajo de planificación.",
            "**30 días de arreglos sin costo:** si reportas dentro de los 30 días siguientes a la publicación que algo de lo entregado no funciona como se acordó, lo arreglamos sin costo. No cubre cambios nuevos.",
            "En los demás casos, lo pagado cubre el trabajo hecho hasta esa fecha, según el contrato. Si ASFRA termina el proyecto sin que sea tu culpa, te devolvemos lo pagado por el trabajo que no se hizo y te entregamos lo avanzado.",
          ],
        },
        {
          h: "C5. Propiedad",
          ul: [
            "Al recibir el pago total, eres dueño del diseño final, los textos escritos para ti y el código propio del sitio.",
            "ASFRA conserva sus herramientas, plantillas y componentes de uso general, y te da permiso para siempre de usarlos dentro de tu sitio.",
            "El software, las fuentes y los servicios de terceros se rigen por sus propias licencias.",
            "Hasta el pago total, el trabajo sigue siendo de ASFRA y no se puede publicar.",
          ],
        },
        {
          h: "C6. Cuentas y costos de terceros",
          p: ["Tu dominio y todas las cuentas (hosting, Stripe, Meta, Google) quedan **a tu nombre**; entramos como usuarios invitados y nos puedes quitar cuando quieras. Pagas directo al proveedor, con tu tarjeta, los costos de terceros: dominio, hosting, correo, comisiones de Stripe, fotos o letras de pago, herramientas de formularios o CRM, anuncios e impuestos que apliquen. Si un costo no puede quedar a tu nombre, se suma a la factura y se cobra antes de comprarlo."],
        },
        {
          h: "C7. Lo que no incluye",
          p: ["Anuncios y su presupuesto, resultados garantizados (posiciones en Google, clientes, ventas), fotos o videos profesionales, revisión legal de tus textos y suscripciones de terceros. Te damos una base de política de privacidad y términos para tu sitio, pero tú eres responsable de que cumplan las leyes de tu negocio."],
        },

        { h: "D1. Nuestra marca", p: ["El nombre ASFRA, el logo, los textos y el diseño de esta web son de ASFRA SERVICES LLC. No se pueden copiar sin nuestro permiso."] },
        {
          h: "D2. Garantías y responsabilidad",
          p: [
            "Salvo lo que prometemos por escrito en estos términos o en un contrato, nuestros servicios y esta web se dan \"tal cual\", sin otras garantías, hasta donde la ley lo permite.",
            "Hasta donde la ley lo permite, ASFRA no responde por daños indirectos (como ganancias perdidas) ni por las decisiones de terceros, como aseguradoras, agencias, el gobierno, Meta, Google, GoHighLevel o Stripe.",
          ],
          box: "**Tope de responsabilidad:** si ASFRA tuviera que responder por algo ligado a un servicio pagado, el total nunca pasará de lo que nos pagaste por ese servicio en los 12 meses anteriores al reclamo (en Páginas web, lo pagado por el proyecto). Este tope no aplica a fraude ni a daños causados a propósito, ni limita derechos que la ley no permita limitar.",
        },
        {
          h: "D3. Ley aplicable y disputas",
          p: [
            "Estos términos se rigen por las leyes del estado de Florida. Si hay un problema, escríbenos primero: intentaremos resolverlo de buena fe en 30 días.",
            "Si no se resuelve, los clientes de Piloto Automático y de Páginas web aceptan que cualquier demanda se presente en los tribunales del condado de Miami-Dade, Florida. Si contrataste como persona para uso personal, conservas los derechos y tribunales que te dé la ley de tu estado.",
          ],
        },
        { h: "D4. Mensajes y firma electrónica", p: ["Aceptas recibir avisos, recibos y contratos por correo o WhatsApp. Tu aceptación en línea, tu firma electrónica o tu \"Aprobar\" por WhatsApp valen como firma."] },
        { h: "D5. Idioma", p: ["Estos términos están en español y en inglés. Si no coinciden, manda la versión en el idioma en que contrataste; si no está claro, la versión en español."] },
        {
          h: "D6. Cambios",
          p: ["Si cambiamos estos términos, publicaremos la nueva versión aquí con su fecha. Si el cambio es importante, se lo avisaremos a los clientes de Piloto Automático y de Páginas web por correo o WhatsApp al menos 30 días antes; si no estás de acuerdo, puedes cancelar antes sin costo. Los cambios no afectan los meses ni los proyectos ya pagados."],
        },
        { h: "D7. Otras reglas", p: ["Si una parte de estos términos no es válida, el resto sigue vigente. No respondemos por retrasos causados por hechos fuera de nuestro control (cortes de internet, fallas de proveedores, desastres). Estos términos, la Política de privacidad y, si lo hay, tu contrato firmado son todo el acuerdo entre nosotros."] },
        { h: "D8. Contacto", p: [CONTACT] },
      ],
    },
  },
  en: {
    updatedLabel: "Last updated",
    privacy: {
      title: "Privacy Policy",
      description:
        "What data ASFRA SERVICES LLC collects, why, who it is shared with, how long it is kept, and how to opt out of tracking for advertising.",
      updated: "December 17, 2026",
      intro:
        "At ASFRA SERVICES LLC we take care of the information you give us. Here we explain, in plain words, what we collect, why we use it, who we share it with, how long we keep it, and what you can do.",
      choices: {
        on: "In this browser, the site may use the Meta pixel to measure our ads.",
        off: "Done: in this browser we do not load the Meta pixel or send data for advertising. If you clear your browser data or use another browser, tap the button again.",
        gpc: "Your browser sends the Global Privacy Control signal. We honor it: in this browser we do not load the Meta pixel or send data for advertising.",
        optOut: "Do Not Sell or Share My Personal Information",
        optIn: "Allow measurement again",
      },
      sections: [
        {
          h: "Who we are",
          p: [
            "**ASFRA SERVICES LLC** (\"ASFRA\" or \"we\"), 1005 Spring Garden Rd, Miami, FL 33136. Email: info@asfraservices.com. Phone and WhatsApp: 650-460-3470.",
            "**ASFRA is not an insurance company or an insurance agency.** We do not quote or recommend insurance: we connect you with licensed insurance agencies in your state.",
          ],
        },
        {
          h: "Who this policy covers",
          ul: [
            "People who visit asfraservices.com.",
            "People who ask for a quote or contact us by phone or WhatsApp.",
            "Tax, ITIN, EIN and LLC formation clients (see also \"Tax information\").",
            "Agencies that register on the site.",
            "**Piloto Automático** clients (Instagram and Facebook videos).",
            "**Website design** clients.",
          ],
        },
        {
          h: "What we collect",
          ul: [
            "**If you ask for a quote:** your name, phone, state, the service you need and the language of the page. We also keep **proof of your consent** to be contacted: the exact text you agreed to and the date and time.",
            "**If we talk by phone or WhatsApp:** what you tell us for your request, for example your license details, vehicle details (such as the VIN) or documents you send us.",
            "**If you register your agency:** agency name, state, license number, WhatsApp, email, how many clients per week you can take, and proof of your consent to be contacted.",
            "**If you sign up for Piloto Automático:** from Stripe we receive your name, email, phone, agency name, plan and your Stripe customer and subscription codes. **We never see or store your card number.** On WhatsApp and on your \"Mi estudio\" page we receive your voice notes, logo, colors, font, the voice you choose, photos and videos you upload, your messages and your approvals.",
            "**If you connect your Instagram and Facebook (Piloto Automático):** you do it with Meta's official login, through GoHighLevel or our \"ASFRA Piloto\" app. **We never ask for your password.** An access permission (token) is stored that lets us see the list of your pages and your Instagram account, publish the videos you approve and check that they were published. On the Completo plan we also read the likes, comments and shares of your posts for your monthly report.",
            "**If you hire us for a website:** your contact and business details, the material you give us (texts, logo, photos) and the access you grant us as an invited user.",
            "**Technical data:** when you visit the site, your browser sends basic data (such as your IP address and device type) that our hosting provider, Vercel, logs so the site works and stays secure. When you submit a form, we use your IP and phone for about 10 minutes, only in the server's memory, to stop spam.",
          ],
        },
        {
          h: "Cookies, Meta pixel and analytics",
          ul: [
            "**Meta pixel.** Unless you have opted out (see \"Your privacy choices\"), the site loads the Meta pixel, which uses Meta cookies (such as `_fbp`). It tells Meta that you visited a page, submitted a form (quote or agency), tapped a WhatsApp button (and which page you were on; the message is not sent) or tapped a Piloto Automático plan to pay (plan and price).",
            "**Pixel id at checkout.** When you tap a Piloto Automático plan, we pass your browser's pixel id to Stripe to tie the purchase to the ad. If you opted out of tracking, we do not pass it.",
            "**Purchase notice to Meta from our server.** When Stripe confirms a Piloto Automático payment, our server sends Meta a direct notice of that purchase (Conversions API) with your email, phone, first name, last name and country converted into a secret code that cannot be reversed (SHA-256 hash), your Stripe customer code also converted into a code and, if present, the pixel id. This measures our ads. Meta may use it to match the purchase to an account of theirs.",
            "**Vercel Web Analytics.** Counts how many people reach each page **without cookies**, without storing your IP and without following you to other sites.",
          ],
        },
        {
          h: "How we use it",
          ul: [
            "To contact you and handle your quote or request.",
            "To connect you, **only with your permission**, with a licensed insurance agency in your state or with the provider you need (for example, an attorney for accident assistance).",
            "To provide Piloto Automático: write your scripts, make your videos, send them for approval, publish them, send your report and bill your plan.",
            "To build and maintain your website.",
            "To measure our ads.",
            "To stop spam, protect the site and comply with the law.",
          ],
          p: [
            "We only collect sensitive data (such as your Social Security number or ITIN, your immigration status, or health details you share about an accident) if you choose to give it to us, with your permission, for the request you make, and we use it only for that request. We never send it to Meta or use it for advertising.",
            "We do not use your data to make automated decisions that significantly affect you (for example, approving or denying insurance).",
          ],
        },
        {
          h: "Who we share it with",
          ul: [
            "**Licensed insurance agencies and other providers** (such as an attorney for accident assistance). Before passing your details to them, we tell you their name and ask your permission. Each handles them under its own privacy policy. ASFRA may receive a commission or compensation from the agency for the policies that are sold; this does not change the price you are offered.",
            "**Providers that work for us** and may only use your data to provide their service to us:",
            "Vercel: website hosting and visit analytics.",
            "GoHighLevel: our CRM; it receives the forms and sends and receives our WhatsApp messages, texts and emails. For Piloto Automático it also connects and publishes to your Instagram and Facebook (and to your Google profile, only if we turn it on with you) and provides the report data.",
            "Meta: pixel, purchase notice, WhatsApp, and publishing on Instagram and Facebook.",
            "Stripe: payments and the portal to manage or cancel the plan.",
            "Vultr: the server that runs Piloto Automático.",
            "Google (Gemini): the artificial intelligence that helps us write scripts, check each video before we send it to you, and make the AI voice. It receives the script with your name, agency and state and, to check it, the finished video, which we then delete from Google. While we use Gemini's no-cost plan, Google may use that content to improve its products.",
            "Groq: turns your voice note into text for the subtitles.",
            "GitHub: temporary servers where each video is assembled; working files are deleted after 3 days.",
            "Telegram: internal alerts to our team and backups of the Piloto Automático server.",
            "**Authorities**, if the law requires it, and a **buyer or new company** if ASFRA is ever sold or joins another; this policy would still apply.",
          ],
          p: [
            "Stock clips and music (Pexels, Pixabay, Mixkit) are downloaded by us: we do not send them your data.",
            "**We do not sell your data.** But some state laws call using the Meta pixel and the purchase notice for advertising \"sharing\", and passing a contact to an agency that pays us a \"sale\". So: you can turn off the first in \"Your privacy choices\", and we only do the second with your permission.",
          ],
        },
        {
          id: "opciones",
          h: "Your privacy choices (Do Not Sell or Share My Personal Information)",
          p: [
            "You can say no to our using your data for advertising. **We honor your browser's Global Privacy Control (GPC) signal**: if it is on, we do not load the Meta pixel or send it anything. You can also tap the button below. Either way, in that browser: the pixel is not loaded, no event is sent to Meta, and we do not pass the pixel id to Stripe.",
            "The button saves your choice only in this browser. If you also want us not to report your Piloto Automático purchase to Meta, email info@asfraservices.com or message us on WhatsApp **before you pay**.",
            "Meta and other third parties use cookies and pixels to measure and show ads. You can learn more and opt out at www.aboutads.info/choices, in your Meta ad preferences, or by blocking advertising cookies in your browser.",
          ],
          choices: true,
        },
        {
          id: "mensajes",
          h: "Calls, texts and WhatsApp",
          p: [
            "**Quotes:** if you check the box on the form, you agree that **ASFRA SERVICES LLC** may call you and message you by text or WhatsApp about your quote, including with automated dialing or recorded messages. Before passing your details to an insurance agency or another provider (such as an attorney for accident assistance), we tell you their name and ask your permission. We keep proof of your consent (text, date and time).",
            "**Agencies:** by registering your agency with the box checked, you agree that ASFRA may message you on WhatsApp, by text or by email and call you about the registration and our services for agencies, including with automated dialing or recorded messages.",
            "**Piloto Automático clients:** the service runs on WhatsApp and email (welcome, scripts, reminders, videos to approve, payment notices and report). By signing up you agree to receive these messages while you are a client.",
            "We only call between 8 a.m. and 8 p.m., your local time.",
          ],
          box: "**Giving this consent is not a condition of purchase.** To stop receiving messages, reply **STOP** (QUIT, END, REVOKE, OPT OUT, CANCEL and UNSUBSCRIBE also work, and BAJA, PARAR or CANCELAR in Spanish), tell us on a call, or email info@asfraservices.com. We act on it as soon as possible and within 10 business days at most. Message and data rates may apply.",
        },
        {
          id: "impuestos",
          h: "Tax, ITIN, EIN and LLC information",
          p: [
            "For these services we may receive your Social Security number or ITIN, income, family and business details, and documents. Federal law treats us as a \"financial institution\" for this data and requires us to take special care of it.",
          ],
          ul: [
            "**We use it only for your** tax, ITIN, EIN or LLC request.",
            "**We share it only** with the IRS, the state and the providers needed for that request, or when the law requires it.",
            "**We never use it to offer you other services** (for example insurance) or pass it to an agency **without your signed written consent**, on the form federal law requires (section 7216). You can say no and your request goes on the same.",
            "**We keep it for 3 years** after your return is filed (or after your ITIN, EIN or LLC request is finished), as the IRS requires, and then delete it, unless you ask us to keep it longer or the law requires it.",
            "**We protect it** with a written security plan: access only for those who need it and two-step verification. If someone gets into that data without permission, we notify you and the authorities (including the FTC when it applies), as the law requires.",
          ],
        },
        {
          h: "How long we keep it",
          ul: [
            "**Quote requests and agency registrations:** up to 3 years from the last contact.",
            "**Proof of consent and of message opt-outs:** 5 years, so we can prove we honored your choice.",
            "**Piloto Automático:** finished videos are deleted from our server 30 days after they are published (60 days if we deliver them only on WhatsApp); working files after 3 days; the original video you upload, as soon as we prepare it. Your logo, colors and photos, while you are a client. Your client details, scripts and messages, while you are a client and up to 3 years after.",
            "**Access to your accounts (token):** when your plan ends or you ask us, our team deactivates it and deletes it within 30 days at most.",
            "**Payments and invoices:** 7 years, for tax and accounting duties. Stripe keeps your card details under its own policy.",
            "**Tax information:** see \"Tax, ITIN, EIN and LLC information\".",
            "**Spam guard:** about 10 minutes.",
          ],
        },
        {
          h: "Your rights",
          p: ["You can ask us to:"],
          ul: [
            "show you what data we have about you and give you a copy;",
            "correct it;",
            "delete it (except what the law requires us to keep);",
            "not use it for advertising or pass it to an agency;",
            "stop sending you messages.",
          ],
          box: "Email **info@asfraservices.com** or WhatsApp **650-460-3470**. To see, correct or delete your data, we confirm it is you using the phone or email we already have. To ask us not to use your data for advertising, not to pass it to an agency, or to stop messages, **you do not need to prove who you are**. We honor message opt-outs within 10 business days and advertising or agency-sharing opt-outs within 15 business days at most. For other requests, we confirm receipt within 10 business days and answer within 45 days at most (if we need more time, we tell you why; up to 45 more days). You can name someone to ask for you with your written permission. If we say no, you can ask us to review it again by replying \"Appeal\"; we answer within 60 days and, if you still disagree, you can contact your state's attorney general. We will not treat you differently for using these rights.",
        },
        {
          id: "borrar-datos",
          h: "Disconnecting your accounts and deleting your Meta data",
          p: [
            "You can remove our access to your Instagram and Facebook at any time: on Facebook, go to **Settings & privacy › Settings › Business integrations** (or **Apps and websites**) and remove \"ASFRA Piloto\" or \"GoHighLevel\". From then on we can no longer publish.",
            "To have us **delete the data we received from Meta** (your token, the list of your pages and your post data), email info@asfraservices.com or WhatsApp 650-460-3470 with the subject \"Delete my Meta data\". We delete it within 30 days at most and confirm through the same channel.",
          ],
        },
        {
          h: "Security",
          p: [
            "We use reasonable measures: the site is protected with a padlock (HTTPS), we never ask for your social media passwords, your \"Mi estudio\" page opens with a private link you can change by writing \"NUEVO LINK\", and only our team accesses the systems. No system is 100% secure. If someone gets into your data without permission (a breach), we will notify you as the law requires.",
          ],
        },
        { h: "Minors", p: ["Our services are for people 18 and older. We do not knowingly collect data from minors. If you believe a minor gave us their data, write to us and we will delete it."] },
        {
          h: "Changes to this policy",
          p: [
            "If we change this policy, we will post the new version here with its date. If the change is important, we will notify Piloto Automático and Website design clients by email or WhatsApp at least 30 days before. We will never use data we already have in a very different way without asking your permission.",
          ],
        },
        { h: "Contact", p: [CONTACT_EN] },
      ],
    },
    terms: {
      title: "Terms of Use and Service",
      description:
        "The terms for using asfraservices.com, asking for a quote and signing up for Piloto Automático or a website with ASFRA SERVICES LLC.",
      updated: "December 17, 2026",
      intro:
        "By using asfraservices.com, asking us for a quote or signing up for a service, you accept these terms. Part A applies to everyone. If you sign up for Piloto Automático, Part B also applies; if you hire us for a website, Part C. Part D applies to everything.",
      sections: [
        {
          h: "A1. What ASFRA does",
          p: ["ASFRA SERVICES LLC helps you with:"],
          ul: [
            "Car, personal and commercial insurance: we connect you with licensed insurance agencies.",
            "Accident assistance: guidance and connection with providers.",
            "LLC formation, EIN number, ITIN application and tax preparation.",
            "Piloto Automático: Instagram and Facebook videos for insurance agents and agencies (Part B).",
            "Websites for businesses (Part C).",
          ],
          box: "**ASFRA is not an insurance company or an insurance agency and does not issue policies.** We do not quote, compare coverage or recommend insurance: the licensed agency does that. The insurer decides the approval, price and coverage.",
        },
        { h: "A2. Asking for a quote costs nothing", p: ["Asking for a quote costs nothing and does not oblige you to buy. If an ASFRA service has a cost, we tell you the price before we start."] },
        { h: "A3. No guaranteed results", p: ["We help you through every step, but we cannot guarantee that an insurer, the IRS or the state will approve your application. That decision is theirs."] },
        { h: "A4. General information", p: ["What we publish on this site (including the blog) is general information. It is not legal, tax or insurance advice for your case."] },
        {
          h: "A5. What we ask of you",
          ul: [
            "That the information you give us is true.",
            "That it is yours, or that you have the person's permission to give it to us.",
            "That you do not use the site for anything illegal, to send spam, or to attack it or copy it automatically.",
          ],
        },
        { h: "A6. Calls and messages", p: ["How we contact you and how to stop receiving messages is in our Privacy Policy (\"Calls, texts and WhatsApp\")."] },
        { h: "A7. For agencies that register", p: ["Registering your agency does not guarantee a number of clients. Business terms are agreed in writing with each agency."] },
        {
          h: "A8. Commissions",
          p: ["ASFRA may receive a commission or compensation from insurance agencies for the policies that are sold. This activity is carried out with the backing of an insurance agent licensed in Florida: " + AGENT_EN + ". The commission does not change the price of your insurance: the insurer sets it."],
        },

        {
          h: "B1. Piloto Automático: what it is and who can sign up",
          p: [
            "A monthly service for **insurance agents and agencies with an active license** in the United States. We send you scripts on WhatsApp, you read them in voice notes (or choose videos without voice or, when it is available for your account, with an AI voice), we make the videos with your brand, send them to you for approval and, once you approve them, publish them on your Instagram and Facebook.",
            "We work with agencies in 13 states: California, Texas, Mississippi, Alabama, Florida, Georgia, South Carolina, North Carolina, Virginia, Maryland, Pennsylvania, New Jersey and Connecticut. The service is provided in Spanish. You sign up for your business, not as an individual for personal use. We may ask for your license number.",
          ],
        },
        {
          h: "B2. Plans and prices",
          ul: [
            "**Esencial, $197 per month:** 8 videos per month (2 per week), with your voice or without voice; Instagram and Facebook; subtitles, video clips and your brand; you approve everything on WhatsApp.",
            "**Completo, $297 per month:** everything in Esencial, 12 videos per month (3 per week), 1 image carousel each week, topics you request on WhatsApp, and a monthly results report.",
          ],
          p: [
            "No setup fee. Month to month, no minimum term. If taxes apply, they are added and shown on the payment page before you pay.",
            "Videos from one month do not carry over to the next. If a video is missed because of a delay on our side, we make it up the next month or, if you prefer, refund the money for that video (B6).",
          ],
        },
        {
          id: "b3",
          h: "B3. Billing and automatic renewal",
          box: "**Your plan renews automatically every month.** The first charge is on the day you activate it; after that Stripe charges the same price every month, on the same day (or the last day of the month if that month is shorter), to the card you gave, **until you cancel**. Stripe emails you the receipt. ASFRA never sees or stores your card number.",
          ul: [
            "**If a charge fails:** we pause the service (nothing is published) and notify you on WhatsApp and by email. Stripe may retry the charge. Once paid, the service resumes.",
            "**If the price changes:** we notify you by email and WhatsApp at least 30 days in advance. The new price applies from the first charge after that period, and you can cancel before then at no cost.",
          ],
        },
        {
          h: "B4. Changing plans",
          p: ["You can change plans at any time from the Stripe portal or by asking us on WhatsApp or by email. Upgrades start right away and you only pay the difference for the days left in the month. Downgrades apply from your next charge."],
        },
        {
          h: "B5. Cancellation",
          p: ["You can cancel at any time, with no penalty, through any of these:"],
          ul: [
            "on the Piloto Automático page, tap \"¿Ya eres cliente? Administra tu plan\", sign in with your email and tap \"Cancel\";",
            "on WhatsApp at 650-460-3470;",
            "by email to info@asfraservices.com.",
          ],
          box: "If you tell us before your next billing date, **you will not be charged again**. We confirm the cancellation by email or WhatsApp. You stay active until the end of the month you paid for; after that nothing else is published (videos scheduled for later are canceled). Published videos remain available to download until 30 days after they were published (or 60 days if delivered only on WhatsApp).",
        },
        {
          h: "B6. Refunds",
          p: ["Each month's payment covers that month. We do not refund months already started, except in these cases:"],
          ul: [
            "**A charge made in error** or after you canceled in time: we refund that whole charge.",
            "**If, through our fault, we do not deliver** the month's videos: we refund the money for the missing videos (or make them up, if you prefer).",
            "**If ASFRA ends the service through no fault of yours:** we refund the unused part of the month.",
          ],
          box: "Ask for your refund on WhatsApp or by email within 30 days of the charge. We refund it to the same card; your bank may take 5 to 10 business days to show it.",
        },
        {
          h: "B7. What you do",
          ul: [
            "Read the scripts in voice notes on WhatsApp (or choose videos without voice or, if available for your account, with an AI voice).",
            "Give us your logo, colors and access to your accounts (B9).",
            "Review and approve each video. **We publish nothing without your approval.** Your \"Aprobar\" on WhatsApp or in \"Mi estudio\" counts as approval. Anything you do not approve within the month is not published and does not carry over.",
            "Send us only material you have the right to use (logos, photos, videos, music, insurer names, testimonials).",
          ],
        },
        {
          h: "B8. Your responsibility for what is published",
          p: [
            "We write general scripts for your agency, but **you are the licensed agent** and you approve each video. ASFRA does not give insurance advice. By approving a video you confirm it is correct for your agency and follows the insurance advertising rules of your state and of the insurers you work with: for example, making clear that you speak as an agent and for which insurer, not promising what a policy does not give, and not saying \"free\" or \"no cost\" in life and health ads.",
            "If a third party makes a claim over material you gave us or a video you approved, you take care of that claim and its costs, unless the problem comes from something we added that you could not see.",
          ],
        },
        {
          h: "B9. Access to your Instagram and Facebook",
          ul: [
            "You connect your accounts with Meta's official login, through GoHighLevel or our \"ASFRA Piloto\" app. **We never ask for your password.**",
            "We use that access only to publish the videos you approve, check that they were published and, on the Completo plan, read likes, comments and shares for your report. If we turn it on with you on the Completo plan, we also publish to your Google profile.",
            "You can remove our access at any time (see the Privacy Policy). If you remove it, we cannot publish.",
            "Your account remains yours and must follow Instagram's and Facebook's rules. We are not responsible if Meta limits, blocks or changes your account or its features.",
          ],
        },
        {
          h: "B10. Who owns the content",
          ul: [
            "**Your material** (voice, logo, photos, videos, brand) remains yours. You allow us to use it only to make and publish your videos while the service lasts.",
            "**Finished, paid-for videos** you may use forever, on any channel, also after you cancel, at no extra cost.",
            "**Stock clips and music** (Pexels, Pixabay, Mixkit) are inside the video under each provider's license: they do not become yours, are not exclusive, and may not be used on their own. The people in those clips are not your clients: do not present them as testimonials.",
            "ASFRA's **templates, base scripts and tools** remain ASFRA's. Scripts are general and may resemble those of other clients.",
            "**We only show your videos as examples with your written permission** (WhatsApp is fine).",
          ],
        },
        {
          h: "B11. AI voice",
          p: [
            "The AI voice is being opened gradually and may not be available for your account yet; when it is, you can choose it on either plan. If you choose videos with an AI voice, we use Google's catalog voices. **We do not clone your voice**; we would never do so without your signed permission. Videos with an AI voice are labeled on Instagram and Facebook as AI-made content, as Meta requires.",
          ],
        },
        { h: "B12. No guaranteed results", p: ["We do not guarantee followers, views, leads, clients or sales. Nor that Meta, WhatsApp, GoHighLevel, Google or Stripe work without interruptions, because they are third-party services."] },
        {
          h: "B13. When we may pause or end the service",
          p: ["We may pause or end the service, with notice on WhatsApp or by email, if: it is not paid; you ask us to publish something illegal, misleading or that uses other people's rights; you lose your license; Meta blocks your account; or our team is treated abusively. If we end it through no fault of yours, we refund the unused part of the month (B6)."],
        },

        {
          h: "C1. Websites: what it is",
          p: ["We design and build your business website. Each project's scope, price, dates and revision rounds go in a signed proposal and contract. **If anything in this part conflicts with the signed contract, the contract prevails.**"],
        },
        {
          h: "C2. Plans and prices",
          ul: [
            "**Plan 1, single page:** $1,200 launch price (regular price $1,500).",
            "**Plan 2, full bilingual site:** $2,900 launch price (regular price $3,900).",
            "**Plan 3, site that sells and measures:** $5,900 launch price (regular price $7,500).",
            "**Optional maintenance:** Basic $79 per month or Growth $199 per month.",
          ],
          p: ["The launch price applies if you sign the proposal and make the first payment by January 31, 2027. If taxes apply, they are added to the invoice."],
        },
        {
          h: "C3. Payments",
          ul: [
            "Interest-free, in parts tied to progress: **Plan 1 in 2 equal payments** (to start and before launch); **Plans 2 and 3 in 3 equal payments** (to start, on design approval and before launch).",
            "We start no work until we receive the first payment. The timeline starts with that payment and all your materials.",
            "We publish the site after the last payment and hand over the code within the following 5 business days.",
            "**Maintenance:** billed automatically every month in advance, from the month the site goes live, until you cancel. There is no minimum term: you can cancel with 30 days' notice by email or WhatsApp (if your next charge falls within those 30 days, that month is charged and the service continues until it ends). If we charge in error or after the 30 days' notice has passed, we refund it in full. Unused hours do not carry over.",
          ],
        },
        {
          h: "C4. Guarantee and refunds",
          ul: [
            "**Start guarantee:** if you decide not to continue after the first payment and before receiving the first design, we refund that payment minus $250 for the planning work.",
            "**30 days of fixes at no cost:** if you report within 30 days after launch that something we delivered does not work as agreed, we fix it at no cost. It does not cover new changes.",
            "In all other cases, what was paid covers the work done up to that date, under the contract. If ASFRA ends the project through no fault of yours, we refund what was paid for work not done and hand over the work in progress.",
          ],
        },
        {
          h: "C5. Ownership",
          ul: [
            "On full payment, you own the final design, the texts written for you and the site's own code.",
            "ASFRA keeps its general-purpose tools, templates and components, and gives you permanent permission to use them within your site.",
            "Third-party software, fonts and services are governed by their own licenses.",
            "Until full payment, the work remains ASFRA's and may not be published.",
          ],
        },
        {
          h: "C6. Accounts and third-party costs",
          p: ["Your domain and every account (hosting, Stripe, Meta, Google) stay **in your name**; we join as invited users and you can remove us at any time. You pay third-party costs directly to the provider, with your card: domain, hosting, email, Stripe fees, paid photos or fonts, form or CRM tools, ads and any applicable taxes. If a cost cannot be in your name, it is added to the invoice and charged before it is bought."],
        },
        {
          h: "C7. What is not included",
          p: ["Ads and ad budget, guaranteed results (Google rankings, clients, sales), professional photos or video, legal review of your texts, and third-party subscriptions. We give you a starting privacy policy and terms for your site, but you are responsible for making sure they meet the laws that apply to your business."],
        },

        { h: "D1. Our brand", p: ["The ASFRA name, logo, texts and design of this site belong to ASFRA SERVICES LLC. They may not be copied without our permission."] },
        {
          h: "D2. Warranties and liability",
          p: [
            "Except for what we promise in writing in these terms or in a contract, our services and this site are provided \"as is\", without other warranties, to the extent the law allows.",
            "To the extent the law allows, ASFRA is not liable for indirect damages (such as lost profits) or for decisions made by third parties, such as insurers, agencies, the government, Meta, Google, GoHighLevel or Stripe.",
          ],
          box: "**Liability cap:** if ASFRA were liable for anything related to a paid service, the total will never exceed what you paid us for that service in the 12 months before the claim (for websites, what was paid for the project). This cap does not apply to fraud or intentional harm, and does not limit rights the law does not allow to be limited.",
        },
        {
          h: "D3. Governing law and disputes",
          p: [
            "These terms are governed by the laws of the State of Florida. If there is a problem, write to us first: we will try to solve it in good faith within 30 days.",
            "If it is not solved, Piloto Automático and Website design clients agree that any lawsuit will be filed in the courts of Miami-Dade County, Florida. If you signed up as an individual for personal use, you keep the rights and courts your state's law gives you.",
          ],
        },
        { h: "D4. Messages and electronic signature", p: ["You agree to receive notices, receipts and contracts by email or WhatsApp. Your online acceptance, your electronic signature or your \"Aprobar\" on WhatsApp count as a signature."] },
        { h: "D5. Language", p: ["These terms are in Spanish and English. If they differ, the version in the language in which you signed up prevails; if that is unclear, the Spanish version prevails."] },
        {
          h: "D6. Changes",
          p: ["If we change these terms, we will post the new version here with its date. If the change is important, we will notify Piloto Automático and Website design clients by email or WhatsApp at least 30 days in advance; if you disagree, you can cancel before then at no cost. Changes do not affect months or projects already paid for."],
        },
        { h: "D7. Other rules", p: ["If any part of these terms is not valid, the rest stays in force. We are not responsible for delays caused by events outside our control (internet outages, provider failures, disasters). These terms, the Privacy Policy and, if there is one, your signed contract are the whole agreement between us."] },
        { h: "D8. Contact", p: [CONTACT_EN] },
      ],
    },
  },
};
