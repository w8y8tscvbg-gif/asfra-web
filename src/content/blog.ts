/**
 * The blog: 6 short guides, each in Spanish and English. Insurance facts are only the ones checked on an
 * official source (listed in `sources` and shown at the end of each article). No invented numbers,
 * testimonials, prices of others or promises of results.
 */
import { autopilot } from "@/content/autopilot";

export const BLOG_PATH = "/blog";
/** Date the facts were checked and the articles published. */
export const BLOG_DATE = "2026-12-16";

/** A piece of an article body. */
export type BlogBlock = { h: string } | { p: string } | { ul: string[] } | { ol: string[] };

/** "seguros": insurance guide for people (ends in the quote form). "piloto": for agents (ends in Piloto Automático). */
export type BlogKind = "seguros" | "piloto";

export type BlogText = { title: string; description: string; body: BlogBlock[] };

export type BlogPost = {
  slug: string;
  kind: BlogKind;
  date: string;
  sources: { label: string; url: string }[];
  es: BlogText;
  en: BlogText;
};

const SRC = {
  flhsmvInsurance: { label: "FLHSMV · Insurance Requirements", url: "https://www.flhsmv.gov/insurance/" },
  cfoToolkit: {
    label: "Florida Department of Financial Services · Automobile Insurance Toolkit",
    url: "https://www.myfloridacfo.com/docs-sf/consumer-services-libraries/consumerservices-documents/understanding-coverage/consumer-guides/english---automobile-insurance-toolkit.pdf",
  },
  cfoPurchasing: { label: "Florida Department of Financial Services · Purchasing Insurance", url: "https://www.myfloridacfo.com/division/consumers/purchasingInsurance" },
  s316061: { label: "Florida Statutes § 316.061", url: "https://www.flsenate.gov/Laws/Statutes/2026/316.061" },
  s316062: { label: "Florida Statutes § 316.062", url: "https://www.flsenate.gov/Laws/Statutes/2026/316.062" },
  s316065: { label: "Florida Statutes § 316.065", url: "https://www.flsenate.gov/Laws/Statutes/2026/316.065" },
  s316066: { label: "Florida Statutes § 316.066", url: "https://www.flsenate.gov/Laws/Statutes/2026/316.066" },
  s627736: { label: "Florida Statutes § 627.736", url: "https://www.flsenate.gov/Laws/Statutes/2026/627.736" },
  s6269541: { label: "Florida Statutes § 626.9541", url: "https://www.flsenate.gov/Laws/Statutes/2026/626.9541" },
  crashFaq: {
    label: "FLHSMV · Crash records and crash reporting (FAQ)",
    url: "https://www.flhsmv.gov/courts-enforcement/about-crash-records-and-crash-reporting/frequently-asked-questions/",
  },
  selfReportForm: { label: "FLHSMV · HSMV 90011S (Driver Report of Traffic Crash – Self Report)", url: "https://www.flhsmv.gov/pdf/forms/90011s.pdf" },
  visiting: { label: "FLHSMV · Visiting Florida FAQs", url: "https://www.flhsmv.gov/driver-licenses-id-cards/visiting-florida-faqs/" },
  sb1718: {
    label: "FLHSMV · Out-of-state license classes no longer accepted in Florida",
    url: "https://www.flhsmv.gov/driver-licenses-id-cards/visiting-florida-faqs/sb1718/",
  },
  irsItin: { label: "IRS · Individual Taxpayer Identification Number (ITIN)", url: "https://www.irs.gov/individuals/individual-taxpayer-identification-number" },
};

const [esencial, completo] = autopilot.plans.items;

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "seguro-de-auto-obligatorio-en-florida",
    kind: "seguros",
    date: BLOG_DATE,
    sources: [SRC.flhsmvInsurance, SRC.cfoToolkit],
    es: {
      title: "¿Qué seguro de auto pide la ley en Florida?",
      description: "PIP y PDL: las dos coberturas mínimas para registrar y manejar un carro en Florida, cuándo debes tenerlas y qué pasa si se vencen.",
      body: [
        { p: "Si tienes un carro de cuatro ruedas o más registrado en Florida, la ley te pide dos coberturas: PIP (protección de lesiones personales) y PDL (responsabilidad por daños a la propiedad). Aquí te explicamos cada una en palabras simples." },
        { h: "Las dos coberturas mínimas" },
        {
          ul: [
            "PIP, mínimo $10,000. Paga el 80% de los gastos médicos necesarios y razonables por una lesión cubierta, hasta el límite, sin importar quién tuvo la culpa del accidente.",
            "PDL, mínimo $10,000. Paga los daños que tú causes, o que cause alguien que maneje tu vehículo asegurado, a la propiedad de otra persona: otro carro, un poste o un edificio, por ejemplo.",
          ],
        },
        { h: "¿Cuándo tienes que tenerlas?" },
        {
          ul: [
            "Al registrar el vehículo. Sin prueba de PIP y PDL no puedes registrarlo.",
            "Todo el tiempo que el carro esté registrado, aunque no lo manejes o no funcione. Si vas a cancelar el seguro, primero entrega la placa.",
            "Si tu vehículo está en Florida más de 90 días en los últimos 365 días, debes tener estas coberturas. Los 90 días no tienen que ser seguidos.",
            "La póliza tiene que ser de una compañía con licencia para vender seguros en Florida. Si te mudas de otro estado, tu agente puede ayudarte a pasar tu seguro a una póliza de Florida.",
          ],
        },
        { h: "¿Qué pasa si el seguro se vence?" },
        {
          ul: [
            "Te pueden suspender la licencia de manejar y la placa hasta por tres años.",
            "No hay licencia temporal ni de \"hardship\" para suspensiones por falta de seguro.",
            "Para recuperarlas puedes tener que pagar un cargo de reinstalación de hasta $500.",
          ],
        },
        { h: "El mínimo no cubre todo" },
        { p: "PIP cubre tus propias lesiones y PDL cubre la propiedad de otros. Ninguna de las dos paga las lesiones que le causes a otra persona: para eso existe la cobertura de responsabilidad por lesiones (Bodily Injury Liability o BI)." },
        { p: "En Florida, la ley de responsabilidad financiera exige BI a ciertos conductores, por ejemplo a quienes causaron un accidente con lesiones o cometieron ciertas infracciones graves de tránsito: mínimo $10,000 por persona y $20,000 por accidente. A quien fue condenado por manejar bajo la influencia (DUI) se le exige más: $100,000/$300,000 de BI y $50,000 de PDL." },
        { p: "También hay coberturas opcionales, como conductor sin seguro (UM), choque (collision) y comprehensive. Cuánto te conviene es una decisión personal. Un agente con licencia puede explicarte las opciones para tu caso." },
      ],
    },
    en: {
      title: "What car insurance does Florida law require?",
      description: "PIP and PDL: the two minimum coverages to register and drive a car in Florida, when you need them and what happens if they lapse.",
      body: [
        { p: "If you have a car with four or more wheels registered in Florida, the law requires two coverages: PIP (Personal Injury Protection) and PDL (Property Damage Liability). Here is what each one means, in plain words." },
        { h: "The two minimum coverages" },
        {
          ul: [
            "PIP, at least $10,000. It pays 80% of necessary and reasonable medical expenses from a covered injury, up to the limit, no matter who caused the crash.",
            "PDL, at least $10,000. It pays for damage that you cause, or that someone driving your insured vehicle causes, to another person's property: another car, a pole or a building, for example.",
          ],
        },
        { h: "When do you need them?" },
        {
          ul: [
            "When you register the vehicle. Without proof of PIP and PDL you cannot register it.",
            "For as long as the car is registered, even if you don't drive it or it doesn't run. If you plan to cancel the insurance, surrender the plate first.",
            "If your vehicle is in Florida for more than 90 days in the last 365 days, you must carry these coverages. The 90 days do not need to be in a row.",
            "The policy must come from a company licensed to sell insurance in Florida. If you move from another state, your agent can help you move your coverage to a Florida policy.",
          ],
        },
        { h: "What happens if your insurance lapses?" },
        {
          ul: [
            "Your driver license and plate can be suspended for up to three years.",
            "There is no temporary or hardship license for insurance-related suspensions.",
            "To get them back you may owe a reinstatement fee of up to $500.",
          ],
        },
        { h: "The minimum does not cover everything" },
        { p: "PIP covers your own injuries and PDL covers other people's property. Neither one pays for injuries you cause to someone else: that is what Bodily Injury Liability (BI) is for." },
        { p: "In Florida, the Financial Responsibility Law requires BI from certain drivers, for example those who caused a crash with injuries or committed certain serious traffic offenses: at least $10,000 per person and $20,000 per crash. Drivers convicted of driving under the influence (DUI) must carry more: $100,000/$300,000 in BI and $50,000 in PDL." },
        { p: "There are also optional coverages, such as uninsured motorist (UM), collision and comprehensive. How much you need is a personal decision. A licensed agent can explain the options for your situation." },
      ],
    },
  },
  {
    slug: "que-hacer-despues-de-un-accidente-en-florida",
    kind: "seguros",
    date: BLOG_DATE,
    sources: [SRC.s316061, SRC.s316062, SRC.s316065, SRC.s316066, SRC.s627736, SRC.crashFaq, SRC.selfReportForm, SRC.cfoToolkit],
    es: {
      title: "Qué hacer después de un accidente de carro en Florida",
      description: "Los pasos que pide la ley de Florida después de un choque, cuándo hacer tu propio reporte y el plazo de 14 días para usar tu PIP.",
      body: [
        { p: "Un choque, aunque sea pequeño, asusta. Tener los pasos claros te ayuda a cumplir la ley y a cuidar tu reclamo con el seguro." },
        { h: "En el lugar del accidente" },
        {
          ol: [
            "Detente en el lugar o lo más cerca posible. Si solo hubo daños y tu carro bloquea el tráfico, la ley pide hacer un esfuerzo razonable para moverlo.",
            "Ayuda a los heridos. La ley pide dar ayuda razonable a cualquier persona lesionada, incluido llevarla, o hacer que la lleven, a atención médica si es claro que la necesita o si lo pide.",
            "Da tus datos: nombre, dirección y el número de registro del vehículo que manejas. Si te lo piden, muestra tu licencia.",
            "Llama a la policía para reportar el accidente (la ley lo exige si hay heridos, fallecidos o daños aparentes de al menos $500; aun si parece menor, un golpe pequeño puede costar más de lo que parece). Pide al oficial una copia del formulario de intercambio de información (Driver Exchange of Information).",
            "Anota el nombre, la dirección y el teléfono de los testigos, por si tu compañía de seguros los necesita después.",
          ],
        },
        { h: "Después del accidente" },
        {
          ul: [
            "Llama a tu compañía de seguros y a tu agente cuanto antes. Si no reportas el accidente a tiempo, la compañía puede negar el reclamo.",
            "Si te lastimaste, busca atención médica pronto. Para que tu PIP pague, la atención inicial tiene que ser dentro de los 14 días después del accidente. Si un médico u otro proveedor médico autorizado por la ley determina que no tuviste una condición médica de emergencia, el pago se limita a $2,500.",
            "Antes de reparar el carro, asegúrate de que la compañía de seguros revisó el daño. Tienes derecho a elegir el taller.",
          ],
        },
        { h: "¿Cuándo tienes que hacer tu propio reporte?" },
        { p: "Si el choque causó daños a un vehículo u otra propiedad y no requiere un reporte de la policía, el conductor tiene que enviar un reporte escrito al Departamento de Seguridad en Carreteras y Vehículos Motorizados (FLHSMV) dentro de los 10 días siguientes al accidente. El formulario es el HSMV 90011S." },
        { h: "Cómo pedir una copia del reporte" },
        { p: "Los reportes de choques se piden en FloridaCrashPortal.gov. Durante los primeros 60 días son confidenciales: solo los pueden pedir las personas involucradas y otras personas autorizadas por la ley, como sus agentes de seguro con licencia. Después de 60 días son públicos." },
        { h: "Si hubo lesiones o hay dudas" },
        { p: "Cada accidente es distinto. Si hubo lesiones, hay desacuerdo sobre quién tuvo la culpa o la compañía niega tu reclamo, consulta con un profesional con licencia." },
      ],
    },
    en: {
      title: "What to do after a car accident in Florida",
      description: "The steps Florida law requires after a crash, when to file your own report and the 14-day window to use your PIP.",
      body: [
        { p: "A crash, even a small one, is scary. Knowing the steps helps you follow the law and protect your insurance claim." },
        { h: "At the scene" },
        {
          ol: [
            "Stop at the scene or as close to it as possible. If there was only property damage and your car is blocking traffic, the law asks you to make every reasonable effort to move it.",
            "Help anyone who is hurt. The law requires reasonable assistance to injured people, including taking them, or arranging for them to be taken, to medical care if they clearly need it or ask for it.",
            "Give your information: name, address and the registration number of the vehicle you are driving. If asked, show your driver license.",
            "Call the police to report the crash (the law requires it if anyone is injured or killed, or if apparent property damage is at least $500; even if it seems minor, a small dent can cost more than it looks). Ask the officer for a copy of the Driver Exchange of Information form.",
            "Write down the names, addresses and phone numbers of witnesses, in case your insurance company needs them later.",
          ],
        },
        { h: "After the crash" },
        {
          ul: [
            "Call your insurance company and your agent as soon as possible. If you don't report the crash in time, the company may deny the claim.",
            "If you are hurt, get medical care soon. For your PIP to pay, initial care must happen within 14 days after the crash. If a physician or other legally authorized medical provider determines you did not have an emergency medical condition, payment is limited to $2,500.",
            "Before repairing the car, make sure the insurance company has inspected the damage. You have the right to choose the repair shop.",
          ],
        },
        { h: "When do you have to file your own report?" },
        { p: "If the crash damaged a vehicle or other property and does not require a police report, the driver must send a written report to the Florida Department of Highway Safety and Motor Vehicles (FLHSMV) within 10 days after the crash. The form is HSMV 90011S." },
        { h: "How to get a copy of the crash report" },
        { p: "Crash reports are requested at FloridaCrashPortal.gov. For the first 60 days they are confidential: only the people involved and others the law allows, such as their licensed insurance agents, can request them. After 60 days they are public record." },
        { h: "If someone was hurt or you have doubts" },
        { p: "Every crash is different. If there were injuries, a dispute about who was at fault, or the company denies your claim, talk to a licensed professional." },
      ],
    },
  },
  {
    slug: "seguro-de-auto-con-itin-o-licencia-extranjera",
    kind: "seguros",
    date: BLOG_DATE,
    sources: [SRC.irsItin, SRC.flhsmvInsurance, SRC.visiting, SRC.sb1718, SRC.cfoToolkit],
    es: {
      title: "Seguro de auto con ITIN o licencia extranjera en Florida: lo que sí sabemos",
      description: "Qué es el ITIN y qué no es, cuándo puedes manejar en Florida con licencia de tu país y qué preguntarle a un agente antes de cotizar.",
      body: [
        { p: "Muchas personas nos preguntan si pueden asegurar su carro con ITIN o con la licencia de su país. La respuesta depende de cada compañía de seguros y de tu situación. Aquí está lo que dicen las fuentes oficiales, sin promesas." },
        { h: "Qué es el ITIN (y qué no es)" },
        { p: "El ITIN es un número de 9 dígitos que da el IRS a personas que necesitan un número de contribuyente para los impuestos federales y no son elegibles para un número de Seguro Social. Se puede pedir sin importar el estatus migratorio." },
        {
          ul: [
            "No te autoriza a trabajar en Estados Unidos.",
            "No te da ni cambia un estatus migratorio.",
            "No sirve como identificación fuera del sistema de impuestos federales.",
          ],
        },
        { h: "¿Puedo comprar seguro de auto con ITIN?" },
        { p: "Cada compañía de seguros tiene sus propias reglas para decidir a quién asegura y qué documentos pide. Por eso no hay una sola respuesta. Un agente con licencia en Florida puede decirte qué compañías trabajan con tu caso." },
        { p: "Lo que no cambia: para registrar un carro en Florida necesitas PIP y PDL de al menos $10,000 cada una, con una compañía con licencia en Florida." },
        { h: "Manejar con licencia de otro país" },
        {
          ul: [
            "Si estás de visita, el FLHSMV dice que puedes manejar si llevas contigo una licencia válida a tu nombre de tu país de residencia.",
            "Si te haces residente de Florida, tienes que sacar la licencia de Florida dentro de los 30 días siguientes. Según el FLHSMV, eres residente si, por ejemplo, inscribes a tus hijos en escuela pública, aceptas un empleo o vives en Florida más de seis meses seguidos.",
            "Si alquilas un carro, pregunta antes a la compañía de alquiler qué licencia acepta.",
          ],
        },
        { h: "Licencias de otros estados que Florida no acepta" },
        { p: "El FLHSMV publica una lista de clases de licencia de otros estados que no son válidas en Florida, por ejemplo la de Connecticut marcada \"DO – Not for Federal Identification\" y la de Delaware \"Driving Privilege Only – Not Valid for Identification\". La misma página advierte que la lista no es exhaustiva y que tampoco son válidas otras clases de licencia emitidas por otros estados exclusivamente a personas que no pueden demostrar presencia legal en Estados Unidos. Revisa la lista oficial antes de manejar." },
        { h: "Antes de cotizar" },
        {
          ul: [
            "Da información verdadera y completa. Si no incluyes a todas las personas con licencia de tu casa o a quien maneja tu carro seguido, la cotización puede salir mal y la compañía puede negar un reclamo.",
            "Pregunta qué documentos acepta la compañía y si tu licencia es válida para la póliza.",
            "Verifica que el agente y la compañía tengan licencia en Florida.",
          ],
        },
        { p: "Este artículo no es asesoría legal ni migratoria. Para tu caso, consulta con un agente con licencia o con un abogado." },
      ],
    },
    en: {
      title: "Car insurance with an ITIN or a foreign license in Florida: what we do know",
      description: "What an ITIN is and is not, when you can drive in Florida with a license from your country and what to ask an agent before getting a quote.",
      body: [
        { p: "Many people ask us whether they can insure their car with an ITIN or with a license from their country. The answer depends on each insurance company and on your situation. Here is what official sources say, with no promises." },
        { h: "What an ITIN is (and what it is not)" },
        { p: "An ITIN is a 9-digit number the IRS issues to people who need a taxpayer identification number for federal taxes and cannot get a Social Security number. You can apply regardless of immigration status." },
        {
          ul: [
            "It does not authorize you to work in the United States.",
            "It does not give or change immigration status.",
            "It is not identification outside the federal tax system.",
          ],
        },
        { h: "Can I buy car insurance with an ITIN?" },
        { p: "Each insurance company has its own rules to decide whom it insures and which documents it asks for, so there is no single answer. A Florida-licensed agent can tell you which companies work with your case." },
        { p: "What does not change: to register a car in Florida you need PIP and PDL of at least $10,000 each, from a company licensed in Florida." },
        { h: "Driving with a license from another country" },
        {
          ul: [
            "If you are visiting, FLHSMV says you can drive if you carry a valid license in your name from your country of residence.",
            "If you become a Florida resident, you must get a Florida license within 30 days. According to FLHSMV, you are a resident if, for example, you enroll your children in public school, accept a job or live in Florida for more than six months in a row.",
            "If you rent a car, ask the rental company beforehand which licenses it accepts.",
          ],
        },
        { h: "Out-of-state licenses Florida does not accept" },
        { p: "FLHSMV publishes a list of license classes from other states that are not valid in Florida, for example Connecticut's \"DO – Not for Federal Identification\" and Delaware's \"Driving Privilege Only – Not Valid for Identification\". The same page notes the list is not exhaustive and that other out-of-state license classes issued exclusively to people who cannot prove lawful presence in the United States are also invalid. Check the official list before you drive." },
        { h: "Before you get a quote" },
        {
          ul: [
            "Give true and complete information. If you leave out licensed people in your household or regular drivers of your car, the quote can be wrong and the company may deny a claim.",
            "Ask which documents the company accepts and whether your license is valid for the policy.",
            "Check that the agent and the company are licensed in Florida.",
          ],
        },
        { p: "This article is not legal or immigration advice. For your situation, talk to a licensed agent or an attorney." },
      ],
    },
  },
  {
    slug: "como-comparar-cotizaciones-de-seguro-de-auto",
    kind: "seguros",
    date: BLOG_DATE,
    sources: [SRC.cfoToolkit, SRC.cfoPurchasing],
    es: {
      title: "Cómo comparar cotizaciones de seguro de auto en Florida",
      description: "Compara lo mismo, da datos exactos, entiende el deducible y verifica la licencia del agente: una guía simple basada en el Departamento de Servicios Financieros de Florida.",
      body: [
        { p: "Dos cotizaciones con precios distintos pueden cubrir cosas muy distintas. Estos pasos te ayudan a comparar bien." },
        { h: "1. Compara las mismas coberturas" },
        { p: "Pide que cada cotización tenga las mismas coberturas, los mismos límites y el mismo deducible. Si una trae solo el mínimo de la ley (PIP y PDL) y otra incluye responsabilidad por lesiones (BI), choque o comprehensive, no se pueden comparar por precio." },
        { h: "2. Pide más de una cotización" },
        { p: "Cada compañía tiene sus propias reglas y no todas le dan el mismo peso a los mismos datos. Por eso el Departamento de Servicios Financieros de Florida recomienda comparar precios y servicio entre compañías." },
        { h: "3. Conoce lo que cambia el precio" },
        {
          ul: [
            "El vehículo: año, marca, modelo y valor.",
            "Tu historial de manejo: accidentes y multas.",
            "Cuánto y para qué usas el carro (personal o comercial).",
            "La zona donde vives.",
            "La edad del conductor y, en algunos casos, el historial de crédito.",
          ],
        },
        { h: "4. Da datos exactos" },
        { p: "Incluye a todas las personas con licencia que viven contigo y a quien maneje tu carro seguido. Si no lo haces, la cotización puede salir mal y la compañía puede negar un reclamo, aunque esa persona no manejara el día del accidente." },
        { h: "5. Una cotización es un estimado" },
        { p: "Se calcula con la información que das. Si esa información cambia, el precio final puede cambiar." },
        { h: "6. Entiende el deducible" },
        { p: "Un deducible más alto baja la prima, pero lo pagas de tu bolsillo cada vez que haces un reclamo bajo una cobertura con deducible (como choque o comprehensive). Piensa cuánto podrías pagar si pasa algo." },
        { h: "7. Pregunta por descuentos" },
        { p: "Algunas compañías dan descuentos, por ejemplo por un buen historial de manejo o por ciertos equipos de seguridad del carro. Pregunta cuáles hay y qué documentos necesitas." },
        { h: "8. Si tu carro es financiado" },
        { p: "La mayoría de los préstamos exigen choque y comprehensive. El prestamista puede limitar el deducible, pero no te puede obligar a comprar con una compañía o un agente en particular." },
        { h: "9. Verifica la licencia" },
        { p: "Antes de comprar, confirma que el agente y la compañía tengan licencia en Florida. Lo puedes revisar en las búsquedas del Departamento de Servicios Financieros (Licensee Search y Company Search) o llamando a su línea de ayuda al consumidor: 1-877-693-5236." },
        { h: "10. Revisa tu póliza" },
        { p: "Cuando te llegue, confirma que tenga las coberturas que pediste. Revísala también en cada renovación." },
      ],
    },
    en: {
      title: "How to compare car insurance quotes in Florida",
      description: "Compare the same thing, give accurate information, understand the deductible and check the agent's license: a simple guide based on Florida's Department of Financial Services.",
      body: [
        { p: "Two quotes with different prices can cover very different things. These steps help you compare them properly." },
        { h: "1. Compare the same coverages" },
        { p: "Ask for every quote to have the same coverages, the same limits and the same deductible. If one only has the legal minimum (PIP and PDL) and another includes Bodily Injury Liability (BI), collision or comprehensive, you cannot compare them by price." },
        { h: "2. Get more than one quote" },
        { p: "Each company has its own rules, and not all of them give the same weight to the same factors. That is why Florida's Department of Financial Services recommends comparing rates and service between companies." },
        { h: "3. Know what changes the price" },
        {
          ul: [
            "The vehicle: year, make, model and value.",
            "Your driving history: crashes and violations.",
            "How much you drive and what you use the car for (personal or commercial).",
            "The area where you live.",
            "The driver's age and, in some cases, credit history.",
          ],
        },
        { h: "4. Give accurate information" },
        { p: "Include every licensed person who lives with you and anyone who drives your car regularly. If you don't, the quote can be wrong and the company may deny a claim, even if that person was not driving on the day of the crash." },
        { h: "5. A quote is an estimate" },
        { p: "It is calculated with the information you give. If that information changes, the final price may change." },
        { h: "6. Understand the deductible" },
        { p: "A higher deductible lowers your premium, but you pay it out of pocket every time you file a claim under a coverage that has a deductible (such as collision or comprehensive). Think about how much you could pay if something happens." },
        { h: "7. Ask about discounts" },
        { p: "Some companies offer discounts, for example for a clean driving record or certain safety equipment in the car. Ask which ones exist and what documents you need." },
        { h: "8. If your car is financed" },
        { p: "Most loan agreements require collision and comprehensive. The lender can limit your deductible, but it cannot make you buy from a specific company or agent." },
        { h: "9. Check the license" },
        { p: "Before you buy, confirm that the agent and the company are licensed in Florida. You can check with the Department of Financial Services searches (Licensee Search and Company Search) or by calling its consumer helpline: 1-877-693-5236." },
        { h: "10. Review your policy" },
        { p: "When it arrives, confirm it has the coverages you asked for. Review it again at every renewal." },
      ],
    },
  },
  {
    slug: "videos-cortos-para-agentes-de-seguro",
    kind: "piloto",
    date: BLOG_DATE,
    sources: [SRC.s6269541],
    es: {
      title: "Por qué publicar videos cortos si eres agente de seguros",
      description: "Videos verticales cortos en Instagram y Facebook para explicar seguros en español: qué publicar, cada cuánto y qué cuidar en Florida.",
      body: [
        { p: "Tus clientes ven Instagram y Facebook en el celular. Un video corto y vertical te deja explicar algo útil en menos de un minuto, en español y con tu nombre. No es magia ni garantiza clientes, pero es una forma clara de que la gente sepa quién eres y en qué la puedes ayudar." },
        { h: "Lo que un video corto hace bien" },
        {
          ul: [
            "Explica una sola idea: qué es el PIP, qué hacer después de un choque, qué preguntar antes de cotizar.",
            "Pone tu voz o tu marca frente a personas que todavía no te conocen.",
            "Responde en público las preguntas que te hacen todos los días por teléfono.",
            "Se puede ver sin sonido si lleva subtítulos.",
          ],
        },
        { h: "Ideas de temas" },
        {
          ul: [
            "Las dos coberturas que pide la ley de Florida (PIP y PDL).",
            "Los pasos después de un accidente.",
            "Cómo leer una cotización y qué es el deducible.",
            "Qué documentos tener listos para cotizar.",
            "Preguntas frecuentes de tus clientes, una por video.",
          ],
        },
        { h: "Constancia antes que perfección" },
        { p: "Un video sencillo publicado cada semana suele servir más que uno perfecto que nunca sale. Elige días fijos y mantén el mismo estilo: tu logo, tus colores y subtítulos fáciles de leer." },
        { h: "Cuida lo que prometes" },
        { p: "En Florida, la ley de seguros (sección 626.9541) considera prácticas desleales la publicidad falsa o engañosa sobre seguros. Evita prometer precios o ahorros que no puedes garantizar, y revisa las reglas de tu agencia y de las compañías con las que trabajas antes de publicar." },
        { h: "¿Y si no tienes tiempo?" },
        { p: "Escribir guiones, editar y publicar cada semana toma tiempo. Por eso creamos Piloto Automático: te mandamos los guiones, tú apruebas cada video por WhatsApp y nosotros lo publicamos." },
      ],
    },
    en: {
      title: "Why post short videos if you are an insurance agent",
      description: "Short vertical videos on Instagram and Facebook to explain insurance in Spanish: what to post, how often and what to watch out for in Florida.",
      body: [
        { p: "Your clients use Instagram and Facebook on their phones. A short vertical video lets you explain something useful in under a minute, in Spanish and under your name. It is not magic and it does not guarantee clients, but it is a clear way for people to know who you are and how you can help them." },
        { h: "What a short video does well" },
        {
          ul: [
            "It explains a single idea: what PIP is, what to do after a crash, what to ask before getting a quote.",
            "It puts your voice or your brand in front of people who don't know you yet.",
            "It answers in public the questions you get on the phone every day.",
            "It can be watched without sound if it has subtitles.",
          ],
        },
        { h: "Topic ideas" },
        {
          ul: [
            "The two coverages Florida law requires (PIP and PDL).",
            "The steps after a crash.",
            "How to read a quote and what a deductible is.",
            "Which documents to have ready for a quote.",
            "Your clients' frequent questions, one per video.",
          ],
        },
        { h: "Consistency over perfection" },
        { p: "A simple video posted every week usually does more than a perfect one that never goes out. Pick fixed days and keep the same style: your logo, your colors and easy-to-read subtitles." },
        { h: "Watch what you promise" },
        { p: "In Florida, the insurance code (section 626.9541) lists false or misleading insurance advertising as an unfair practice. Avoid promising prices or savings you cannot guarantee, and check the rules of your agency and the carriers you work with before posting." },
        { h: "What if you don't have time?" },
        { p: "Writing scripts, editing and posting every week takes time. That is why we built Piloto Automático: we send you the scripts, you approve each video on WhatsApp and we post it." },
      ],
    },
  },
  {
    slug: "videos-para-tu-agencia-sin-salir-en-camara",
    kind: "piloto",
    date: BLOG_DATE,
    sources: [],
    es: {
      title: "Cómo hacer videos para tu agencia sin salir en cámara",
      description: "Tres formas de tener videos para Instagram y Facebook sin grabarte: con tu voz, sin voz o mostrando tu oficina. Y cómo hacerlo cada semana.",
      body: [
        { p: "No necesitas salir en cámara para tener videos en tus redes. Hay formas sencillas de explicar seguros en video usando solo tu voz, o incluso sin voz." },
        { h: "Tres formas de hacerlo" },
        {
          ol: [
            "Con tu voz. Lees un guion corto en una nota de voz y se monta sobre clips de video, con subtítulos y tu marca. La gente escucha a una persona real sin verte.",
            "Sin voz. El mensaje va en texto grande en pantalla, con clips de video y música o efectos. Sirve para tips rápidos y listas.",
            "Mostrando tu día. Tus manos, tu escritorio, tu oficina o la pantalla de tu computadora, sin mostrar tu cara.",
          ],
        },
        { h: "Lo que hace que se vea profesional" },
        {
          ul: [
            "Un guion corto con una sola idea. Si necesitas explicar dos cosas, haz dos videos.",
            "Subtítulos claros, para quien lo ve sin sonido.",
            "Tu logo y tus colores en todos los videos, para que te reconozcan.",
            "Clips e imágenes que tengas derecho a usar. No uses videos de otros sin permiso.",
            "Datos correctos: si das un dato de la ley, que venga de una fuente oficial.",
          ],
        },
        { h: "El problema es hacerlo cada semana" },
        { p: "Un video lo hace cualquiera. Lo difícil es escribir, editar y publicar todas las semanas mientras atiendes a tus clientes." },
        { h: "Cómo lo resolvemos en Piloto Automático" },
        {
          ul: [
            "Cada semana te mandamos guiones por WhatsApp, escritos para tu agencia y tu estado.",
            "Los lees en notas de voz desde tu celular, o eliges videos sin voz.",
            "Los editamos con clips, subtítulos y tu marca.",
            "Te llegan por WhatsApp y tú apruebas cada uno antes de publicarlo.",
            "Los publicamos en Instagram y Facebook.",
          ],
        },
        { p: `El plan ${esencial.name} cuesta $${esencial.price} al mes e incluye 8 videos. El plan ${completo.name} cuesta $${completo.price} al mes e incluye 12 videos. Sin contrato.` },
      ],
    },
    en: {
      title: "How to make videos for your agency without appearing on camera",
      description: "Three ways to have videos for Instagram and Facebook without filming yourself: with your voice, without voice or showing your office. And how to keep it going every week.",
      body: [
        { p: "You don't need to appear on camera to have videos on your social media. There are simple ways to explain insurance on video using only your voice, or even no voice at all." },
        { h: "Three ways to do it" },
        {
          ol: [
            "With your voice. You read a short script in a voice note and it is laid over video clips, with subtitles and your brand. People hear a real person without seeing you.",
            "Without voice. The message is in large on-screen text, with video clips and music or sound effects. It works for quick tips and lists.",
            "Showing your day. Your hands, your desk, your office or your computer screen, without showing your face.",
          ],
        },
        { h: "What makes it look professional" },
        {
          ul: [
            "A short script with a single idea. If you need to explain two things, make two videos.",
            "Clear subtitles, for people watching without sound.",
            "Your logo and colors in every video, so people recognize you.",
            "Clips and images you have the right to use. Don't use other people's videos without permission.",
            "Accurate facts: if you quote the law, take it from an official source.",
          ],
        },
        { h: "The hard part is doing it every week" },
        { p: "Anyone can make one video. The hard part is writing, editing and posting every week while you take care of your clients." },
        { h: "How Piloto Automático solves it" },
        {
          ul: [
            "Every week we send you scripts on WhatsApp, written for your agency and your state.",
            "You read them in voice notes from your phone, or you choose videos without voice.",
            "We edit them with clips, subtitles and your brand.",
            "They reach you on WhatsApp and you approve each one before it is posted.",
            "We post them on Instagram and Facebook.",
          ],
        },
        { p: `The ${esencial.name} plan costs $${esencial.price} a month and includes 8 videos. The ${completo.name} plan costs $${completo.price} a month and includes 12 videos. No contract. The service is in Spanish.` },
      ],
    },
  },
];

/** Interface text of the blog pages. */
export const BLOG_UI = {
  es: {
    metaTitle: "Blog · ASFRA SERVICES",
    title: "Blog",
    sub: "Guías cortas sobre seguro de auto en Florida y videos para agencias de seguro.",
    metaDescription: "Guías en español sobre seguro de auto en Florida (PIP, accidentes, cotizaciones) y videos para agentes de seguro.",
    kind: { seguros: "Seguro de auto", piloto: "Para agentes" },
    read: "Leer",
    back: "Todos los artículos",
    published: "Publicado",
    sources: "Fuentes oficiales",
    disclaimer:
      "ASFRA SERVICES te conecta con agentes y proveedores de seguro con licencia. Este artículo es información general, no asesoría legal. Los datos se revisaron en fuentes oficiales el 16 de diciembre de 2026; las leyes pueden cambiar.",
    seguros: {
      title: "¿Quieres cotizar tu seguro de auto?",
      text: "Llena el formulario y te conectamos con una agencia de seguros con licencia en tu estado, o escríbenos por WhatsApp.",
      cta: "Cotizar mi seguro",
      whatsapp: "Escribir por WhatsApp",
      whatsappText: "Hola, leí el blog y quiero cotizar un seguro de auto.",
    },
    piloto: {
      title: "Pon tus videos en piloto automático",
      text: "Tú apruebas cada video por WhatsApp. Nosotros escribimos, editamos y publicamos.",
      cta: "Ver Piloto Automático",
      whatsapp: "Preguntar por WhatsApp",
      whatsappText: "Hola, leí el blog y tengo una pregunta sobre Piloto Automático.",
    },
  },
  en: {
    metaTitle: "Blog · ASFRA SERVICES",
    title: "Blog",
    sub: "Short guides about car insurance in Florida and videos for insurance agencies.",
    metaDescription: "Guides about car insurance in Florida (PIP, crashes, quotes) and videos for insurance agents.",
    kind: { seguros: "Car insurance", piloto: "For agents" },
    read: "Read",
    back: "All articles",
    published: "Published",
    sources: "Official sources",
    disclaimer:
      "ASFRA SERVICES connects you with licensed insurance agents and providers. This article is general information, not legal advice. Facts were checked on official sources on December 16, 2026; laws can change.",
    seguros: {
      title: "Want a car insurance quote?",
      text: "Fill out the form and we will connect you with a licensed insurance agency in your state, or message us on WhatsApp.",
      cta: "Get my quote",
      whatsapp: "Message us on WhatsApp",
      whatsappText: "Hi, I read the blog and I want a car insurance quote.",
    },
    piloto: {
      title: "Put your videos on autopilot",
      text: "Piloto Automático is our service in Spanish: you approve each video on WhatsApp and we write, edit and post it. Its page is in Spanish.",
      cta: "See the page (in Spanish)",
      whatsapp: "Ask on WhatsApp",
      whatsappText: "Hi, I read the blog and I have a question about Piloto Automático.",
    },
  },
} as const;

/** Every article slug (same slug in both languages). */
export const BLOG_SLUGS = BLOG_POSTS.map((p) => p.slug);

export const getPost = (slug: string) => BLOG_POSTS.find((p) => p.slug === slug);

/** Paths for the sitemap, valid in both locales (Spanish without prefix, English under /en): the index and each article. */
export function blogPaths(): string[] {
  return [BLOG_PATH, ...BLOG_SLUGS.map((s) => `${BLOG_PATH}/${s}`)];
}
