# Investigación legal sin abogado — 17 dic 2026

Hecho por Claude (director) con 4 subagentes que leyeron solo fuentes oficiales (leyes, reguladores y documentos de Meta, Stripe y Vercel), más una lectura del código de `asfra-piloto` (solo lectura).
**No es asesoría legal.** Julián no tiene abogado, así que en cada punto se eligió la opción **más prudente** que cumple la ley. Lo que no se pudo abrir en vivo está marcado con ⚠.

Textos que salen de aquí: `src/content/legal.ts` (privacidad y términos, ES/EN) y `venta-paginas-web/CONTRATO_BORRADOR.md`.

---

## Las 15 preguntas

### 1. CCPA/CPRA (California): ¿el píxel y la API de conversiones son "venta" o "compartir"?
- **Umbrales:** ingresos de más de $26,625,000 (2025-2026; $28,488,750 desde el 1-1-2027), o comprar/vender/compartir datos de 100,000+ consumidores de CA al año, o 50 % de ingresos por vender/compartir datos. ASFRA no llega a ninguno hoy. https://www.cppa.ca.gov/regulations/cpi_adjustment.html · https://cppa.ca.gov/regulations/pdf/ccpa_statute.pdf (§1798.140(d))
- **El píxel sí es "sharing"** (§1798.140(ah)(1): dar datos a un tercero para publicidad entre sitios "whether or not for monetary consideration").
- Multas recientes por no respetar GPC o bajas: Honda https://cppa.ca.gov/announcements/2025/20250312.html · Todd Snyder https://cppa.ca.gov/announcements/2025/20250506.html · Healthline https://oag.ca.gov/news/press-releases/attorney-general-bonta-announces-largest-ccpa-settlement-date-secures-155
- Si aplicara: enlace "Do Not Sell or Share", respetar GPC (Reg. 7025), bajas sin verificación en 15 días hábiles (Reg. 7026), respuesta en 45 días. https://cppa.ca.gov/regulations/pdf/ccpa_regs_coic.pdf
- **Meta Business Tools Terms §3.c:** aviso visible con enlace que explique las cookies de terceros y cómo darse de baja (por ejemplo aboutads.info/choices); §1.h: no mandar datos sensibles a Meta. https://www.facebook.com/legal/terms/businesstools
- **Decisión:** aunque no aplica, se hace lo mismo que si aplicara: enlace "Tus opciones de privacidad" en el pie, botón "No vender ni compartir", respetar GPC (no se carga el píxel, no se manda nada, no se pasa `_fbp` a Stripe), aviso con aboutads.info. **Hecho en la web.**
- No se activó **Limited Data Use** de Meta para todos: baja la medición de anuncios (decisión que cuesta dinero). Documentación: https://developers.facebook.com/docs/marketing-apis/data-processing-options

### 2. Leyes de otros estados
- **Florida (FDBR):** la ley principal solo cubre empresas con más de $1,000 millones (§501.702(9)); no aplica. La §501.715 aplica a todos: quien **vende datos sensibles** necesita consentimiento y un aviso especial. https://www.flsenate.gov/Laws/Statutes/2025/501.702 · https://www.flsenate.gov/Laws/Statutes/2025/501.715
- **Texas (TDPSA):** no aplica a pymes según la SBA, salvo que no pueden vender datos sensibles sin consentimiento (§541.107). https://capitol.texas.gov/tlodocs/88R/billtext/html/HB00004F.htm
- **Virginia:** 100,000 consumidores; no aplica. https://law.lis.virginia.gov/vacode/title59.1/chapter53/section59.1-576/
- **Connecticut (reforma vigente desde el 1-7-2026): el de más riesgo.** Aplica sin mínimo a quien trate datos sensibles u ofrezca datos en venta; GPC obligatorio. https://www.cga.ct.gov/2026/sup/chap_743jj.htm · https://portal.ct.gov/ag/sections/privacy/the-connecticut-data-privacy-act
- **New Jersey:** 100,000 consumidores (o 25,000 + ingresos por venta); GPC desde el 15-7-2025. https://dca.njoag.gov/cyber-fraud-unit/frequently-asked-questions-new-jersey-data-privacy-law/
- **Maryland (MODPA):** 35,000 consumidores (o 10,000 + 20 % por venta); prohíbe vender datos sensibles. https://mgaleg.maryland.gov/mgawebsite/Laws/StatuteText?article=gcl&section=14-4702
- **Alabama:** ley nueva desde el 1-5-2027; exime a pymes que no vendan datos. https://alaleg.gov/files/pdf/SearchableInstruments/2026RS/HB351-enr.pdf
- GA, SC, NC, MS, PA: sin ley integral vigente encontrada (búsqueda no exhaustiva).
- **Decisión:** la política da a **todos** los derechos de la ley más exigente (ver, copia, corregir, borrar, no publicidad, apelar; acuse en 10 días hábiles, respuesta en 45 + 45, apelación en 60), respeta GPC y dice que los datos sensibles solo se usan para el trámite y nunca van a Meta. Pasar un contacto a una agencia que paga se hace **solo con permiso de la persona** (eso no es "venta" en CT/FL/TX cuando el consumidor lo pide).

### 3. TCPA, FCC y Florida (FTSA)
- **Consentimiento "uno a uno" de la FCC: anulado** por el 11.º Circuito (ene 2025). https://media.ca11.uscourts.gov/opinions/pub/files/202410277.pdf
- **Sigue la regla de 47 CFR 64.1200(f)(9):** acuerdo escrito firmado (vale electrónico) que autoriza **al vendedor** a llamar o escribir con sistema automático o voz grabada, con el número, y que diga que no es condición de compra. Autorizar a "agencias con licencia" sin nombre es riesgoso. https://www.law.cornell.edu/cfr/text/47/64.1200 · TSR: https://www.law.cornell.edu/cfr/text/16/310.4
- **Bajas (FCC):** por cualquier medio razonable; valen stop, quit, end, revoke, opt out, cancel, unsubscribe; cumplir en 10 días hábiles. https://docs.fcc.gov/public/attachments/FCC-24-24A1.pdf · Regla "revoke-all" reemplazada por la Orden 26-67, vigente desde el 25-11-2026: https://docs.fcc.gov/public/attachments/FCC-26-67A1.pdf · https://docs.fcc.gov/public/attachments/DA-26-1159A1.pdf
- **Florida 501.059:** consentimiento escrito que identifica a quien llama o escribe; para textos, la persona responde STOP y hay 15 días antes de poder demandar ($500 por violación, triple si es a sabiendas). https://www.flsenate.gov/Laws/Statutes/2026/501.059
- **Horario Florida (501.616(6)):** de 8 a. m. a **8 p. m.**, máximo 3 llamadas en 24 h sobre el mismo tema; aplica también a agentes con licencia. https://www.flsenate.gov/Laws/Statutes/2026/501.616 · https://www.flsenate.gov/Laws/Statutes/2026/501.604
- **WhatsApp:** solo se escribe a quien dio su número y permiso, el permiso debe nombrar al negocio y hay que respetar toda baja. https://whatsappbusiness.com/policy/ · https://developers.facebook.com/documentation/business-messaging/whatsapp/getting-opt-in
- **Decisión (hecho en la web):**
  - La casilla de cotización ahora autoriza **solo a ASFRA SERVICES LLC** y dice: "Antes de pasar mis datos a una agencia de seguros, ASFRA me dirá su nombre y me pedirá permiso". Se guarda el texto exacto y la hora (ya existía).
  - El registro de agencias tiene ahora **su propia casilla obligatoria** (WhatsApp, texto, llamada y correo, nombrando a ASFRA); se guarda la constancia en el CRM.
  - La política lista las 7 palabras + BAJA/PARAR/CANCELAR, 10 días hábiles y horario de 8 a 8.
  - Clientes de Piloto: la política y los términos dicen que el servicio funciona por WhatsApp y correo.

### 4. Renovación automática (ROSCA, FTC, Florida, California)
- **ROSCA (15 U.S.C. 8403):** mostrar los términos importantes antes de pedir la tarjeta, consentimiento expreso y forma simple de cancelar. No excluye el B2B: se cumple igual. https://www.law.cornell.edu/uscode/text/15/8403
- **Regla "Click-to-Cancel" de la FTC: anulada** (8.º Circuito, 8-7-2025). La FTC reabrió el tema en marzo de 2026 sin regla nueva. https://ecf.ca8.uscourts.gov/opndir/25/07/243137P.pdf · https://www.ftc.gov/legal-library/browse/rules/negative-option-rule
- **Florida 501.165:** solo consumidores (no negocios) y renovaciones de más de 1 mes; no cubre Piloto. https://www.flsenate.gov/Laws/Statutes/2026/501.165
- **California (BPC 17600 y AB 2863):** solo consumidores; como referencia exige cancelar en línea, confirmación y aviso de cambio de precio de 7 a 30 días. https://leginfo.legislature.ca.gov/faces/codes_displayText.xhtml?lawCode=BPC&division=7.&title=&part=3.&chapter=1.&article=9.
- **Decisión:** los términos (B3) ponen en un recuadro "se renueva solo cada mes hasta que canceles"; aviso de cambio de precio con 30 días; cancelar por portal, WhatsApp o correo. Falta (fuera de la web): activar en Stripe la casilla de términos en los enlaces de pago (ver pendientes).

### 5. Reembolsos de un servicio mensual a empresas
- No hay ley federal ni de Florida que obligue a reembolsar. La 501.142 es solo para tiendas de bienes. https://www.flsenate.gov/Laws/Statutes/2026/501.142
- Stripe exige una política de reembolso justa y explicar cómo pedirlo (§3.8). https://stripe.com/legal/ssa-services-terms
- **Decisión:** política clara (B6): no se devuelven meses ya empezados, salvo cobro por error o tras cancelar (todo), videos no entregados por culpa de ASFRA (proporcional o reposición) y terminación sin culpa del cliente (proporcional). Pedirlo en 30 días.

### 6. Meta Platform Terms y WhatsApp Business
- Política pública, **instrucciones o callback de borrado**, borrar Platform Data cuando ya no hace falta o el usuario lo pide, prohibido venderla, proteger tokens, Data Use Checkup anual. https://developers.facebook.com/terms/ · https://developers.facebook.com/docs/development/create-an-app/app-dashboard/data-deletion-callback · https://developers.facebook.com/documentation/resp-plat-initiatives/individual-processes/data-use-checkup
- **Decisión:** la política tiene la sección `#borrar-datos` (sirve como "Data Deletion Instructions URL": `https://asfraservices.com/privacidad#borrar-datos`) y promete borrar el token 30 días después de terminar el plan o al pedirlo. **El motor hoy no lo hace** (ver pendientes).

### 7. Stripe
- §4.6: antes del primer cobro recurrente, avisar que se repite y cómo cancelar; §4.7 guardar prueba. https://stripe.com/legal/ssa-services-terms
- Payment Links pueden exigir una casilla de términos (`consent_collection.terms_of_service=required`) con la URL de términos en "Public details". https://docs.stripe.com/payment-links/customize · Políticas en Checkout: https://docs.stripe.com/payments/checkout/customization/policies
- Portal: cancelar viene activo; el cliente sigue hasta fin del periodo. https://docs.stripe.com/customer-management/configure-portal

### 8. Publicidad de seguros (guiones de Piloto)
- 626.9541(1)(b): nada falso o engañoso; (1)(h)4.f: en vida y salud no decir "free" ni "no cost". http://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0600-0699/0626/Sections/0626.9541.html
- 626.9531: debe quedar claro que es sobre seguros, que habla un agente y de qué aseguradora. https://www.leg.state.fl.us/Statutes/index.cfm?App_mode=Display_Statute&URL=0600-0699/0626/Sections/0626.9531.html
- **Decisión:** B8 deja la responsabilidad en el agente con licencia que aprueba cada video, con esos ejemplos; ASFRA no da asesoría de seguros.

### 9. Voz de IA
- El código usa **voces de catálogo de Gemini** (no clona la voz del cliente) y marca `is_ai_generated` en los Reels con voz IA (motor.py 952-953, 1254, 1298, 2797).
- Leyes de clonación (Tennessee ELVIS, California AB 2602/1836, Texas 503.001 ⚠) solo importan si se clona una voz. https://wapp.capitol.tn.gov/apps/BillInfo/Default?BillNumber=HB2091&ga=113 · https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202320240AB2602 · https://statutes.capitol.texas.gov/Docs/BC/htm/BC.503.htm
- Meta pide etiquetar audio realista hecho con IA. https://transparency.meta.com/enforcement/taking-action/transparency-for-ai-generated-media/
- **Decisión:** B11: voces de catálogo de Google, nunca se clona sin permiso firmado, se etiqueta en Meta.

### 10. Datos fiscales (IRS 7216 y FTC Safeguards)
- Un preparador pagado no puede usar ni revelar datos de una declaración sin consentimiento escrito y firmado antes; **no puede usarlos para vender seguros** sin ese permiso (301.7216-2(n), -3; formato de la Rev. Proc. 2013-14). https://www.law.cornell.edu/cfr/text/26/301.7216-2 · https://www.law.cornell.edu/cfr/text/26/301.7216-3 · https://www.irs.gov/pub/irs-drop/rp-13-14.pdf
- Los preparadores son "instituciones financieras" (FTC Safeguards Rule): programa escrito de seguridad (WISP), responsable, MFA, cifrado; aviso a la FTC si se filtran datos de 500+ personas en 30 días. https://www.ftc.gov/business-guidance/resources/ftc-safeguards-rule-what-your-business-needs-know · https://www.law.cornell.edu/cfr/text/16/314.6 · WISP: https://www.irs.gov/newsroom/irs-security-summit-remind-tax-pros-they-need-a-written-information-security-plan-to-protect-client-data
- Aviso de privacidad GLBA inicial al cliente de impuestos (Reg. P). https://www.law.cornell.edu/cfr/text/12/1016.3 · https://www.law.cornell.edu/cfr/text/12/1016.5
- PTIN vigente para preparar. https://www.irs.gov/tax-professionals/ptin-requirements-for-tax-return-preparers
- **Decisión:** sección `#impuestos` en la política: solo para el trámite, nunca a agencias ni para ofrecer otros servicios sin el formulario firmado de la 7216, 3 años de guarda (IRC 6107), plan escrito de seguridad. Lo operativo (WISP, PTIN, sacar SSN de WhatsApp) va a pendientes.

### 11. Referidos de seguros en Florida
- "Solicitar" (describir coberturas o primas, recomendar, comparar, llenar solicitudes) exige licencia (626.112(1)(b)). Un agente puede pagar a un no licenciado por referir **solo si el pago no depende en nada de la venta** (626.112(8)). Hacerlo sin licencia a sabiendas es delito grave. http://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0600-0699/0626/Sections/0626.112.html
- **Dato de Julián (17 dic, por voz al director):** las agencias pagan **comisión**, con el respaldo de un agente con licencia. Por decisión de Julián, la web solo dice una frase corta: "con tu permiso, con agencias de seguros y otras empresas asociadas, que pueden pagarnos una comisión por el referido" (privacidad y A7). Sin nombres, montos ni licencias. Julián no dará más datos.
- **⚠ Lo que exige Florida en ese caso:** una persona o empresa sin licencia no puede cobrar nada que dependa de la venta (626.112(8)); el agente solo puede compartir comisiones con otros agentes con licencia o con una empresa que sea **agencia de seguros con licencia** (626.753(2)); y una empresa que actúa como agencia en su propio nombre necesita esa licencia (626.112(7)(a) y 626.172). **RIESGO ABIERTO:** si ASFRA SERVICES LLC cobra comisiones que dependen de la venta sin tener licencia de agencia en Florida (con un agente a cargo), puede violar esas normas; lo seguro es que la licencia la tenga la empresa o que la comisión la cobre el agente. http://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0600-0699/0626/Sections/0626.753.html · http://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0600-0699/0626/Sections/0626.172.html

### 12. Propiedad del contenido y clips de archivo
- Pexels: uso comercial sin atribución; no vender clips sueltos ni insinuar que las personas del clip respaldan algo. https://www.pexels.com/license/ · Pixabay: igual, y sin marcas reconocibles. https://pixabay.com/service/license-summary/
- **Decisión:** B10: el cliente usa para siempre sus videos pagados; los clips van solo dentro del video y no se presentan como testimonios; portafolio solo con permiso escrito.

### 13. Límite de responsabilidad, garantías e indemnidad (Florida)
- Entre empresas suelen valer si son claros y visibles; no cubren fraude ni dolo. Indemnidad por negligencia propia exige lenguaje claro (Charles Poe Masonry v. Spring Lock Scaffolding, 374 So. 2d 487 (Fla. 1979)) ⚠ sin consulta en vivo.
- **Decisión:** tope = lo pagado en los últimos 12 meses (web: lo pagado por el proyecto), en recuadro visible; sin tope para fraude o daño a propósito; indemnidad del cliente solo por su material o lo que aprobó.

### 14. Disputas e idioma
- El arbitraje escrito es válido en Florida (682.02). http://www.leg.state.fl.us/statutes/index.cfm?App_mode=Display_Statute&URL=0600-0699/0682/Sections/0682.02.html
- **Decisión prudente:** sin arbitraje, sin renuncia a jurado ni a demandas colectivas (son las cláusulas que más se anulan cuando no las redacta un abogado). 30 días de buena fe y luego tribunales de Miami-Dade para clientes de negocio; los consumidores conservan sus tribunales. Manda la versión del idioma en que se contrató; si no está claro, la española.

### 15. ¿Vercel Analytics funciona sin cookies?
- Sí: "without using any third-party cookies", identifica la visita con un hash de la petición que se descarta a las 24 h y no guarda la IP. https://vercel.com/docs/analytics/privacy-policy
- **Decisión:** la política lo dice así.

---

## Las 20 decisiones (lo elegido, con el dato del código cuando lo hay)

| # | Decisión | Qué se eligió |
|---|---|---|
| 1 | Reembolsos de Piloto | B6: sin reembolso de meses empezados salvo error, falta de entrega por ASFRA o terminación sin culpa; pedir en 30 días |
| 2 | Opción de no ser rastreado | (a) enlace + botón, (b) GPC; (d) a pedido por correo para la API de conversiones. Sin aviso de cookies previo (no lo exige ninguna ley aplicable) ni LDU general (cuesta medición) |
| 3 | Videos no usados / no aprobados | No se acumulan; si el retraso es de ASFRA, se reponen o se devuelven |
| 4 | Cobro fallido / cambio de precio | Código: `invoice.payment_failed` pausa y avisa por WhatsApp y correo (motor.py 3141-3146). Precio: aviso de 30 días |
| 5 | Subir de plan | Diferencia proporcional (configurar así el portal de Stripe) |
| 6 | Cancelar por WhatsApp o correo | Sí, además del portal; programados después del fin se cancelan (código: `frenar_programados`) |
| 7 | Dueño de los videos | Uso para siempre de los videos pagados; portafolio solo con permiso escrito |
| 8 | Voz de IA | Voces de catálogo de Gemini (código), sin clonación |
| 9 | Datos de Stripe / identificador externo | Código: email, nombre, teléfono, agencia, plan, ids de cliente y suscripción; external_id = hash del id de cliente de Stripe (motor.py 1018-1023) |
| 10 | ¿El token lee estadísticas? | No por Graph; el reporte lee me gusta, comentarios y compartidos vía GoHighLevel (motor.py 3271-3311) |
| 11 | Plazos de conservación | Ver sección "Cuánto tiempo los guardamos" (videos 30/60 días y trabajo 3 días ya los cumple el código) |
| 12 | Verificación y plazos | Confirmar con el teléfono o correo que ya tenemos; acuse en 10 días hábiles, respuesta en 45 (+45), apelación en 60 |
| 13 | ¿Solo agentes con licencia? | Sí, con licencia vigente; se puede pedir el número |
| 14 | Causas de pausa o terminación | Falta de pago, contenido ilegal o engañoso, pérdida de licencia, bloqueo de Meta, abuso |
| 15 | Tope de responsabilidad | Lo pagado en los últimos 12 meses (web: lo pagado por el proyecto) |
| 16 | "Cotizar es gratis" | Queda como "Pedir una cotización no tiene costo" (dato cierto; la regla "nada gratis" es para Piloto) |
| 17 | Páginas web | Precios aprobados; 2 o 3 pagos sin intereses; 30 días de arreglos (ya en la web); garantía de arranque (anticipo − $250 si cancela antes de recibir el primer diseño) **confirmada por Julián el 17 dic** |
| 18 | Proveedores | Código: Vercel, GoHighLevel, Meta, Stripe, Vultr, Google Gemini, Groq, GitHub, Telegram; clips de Pexels, Pixabay, Mixkit |
| 19 | STOP/BAJA en GoHighLevel | **Sin comprobar**: el motor no los maneja; GoHighLevel puede hacerlo por su cuenta. Probar |
| 20 | Aviso de cambios a clientes | Correo o WhatsApp con 30 días; pueden cancelar sin costo |

---

## Pendientes que no son de la web (no los hice: otro repo, dinero o trámite)

**Motor de Piloto (`asfra-piloto`, en otra sesión):**
1. Borrar el token de Meta y los datos del cliente según los plazos de la política (hoy no se borran nunca; motor.py 1186, 3166-3171).
2. No mandar la compra a Meta si el cliente pidió no ser rastreado (y valorar LDU en la API de conversiones).
3. **Seguridad:** la copia nocturna de `piloto.db` a Telegram lleva los tokens de Meta en texto plano (motor.py 3314-3334). Cifrar la copia o sacar los tokens.
4. Manejar STOP/BAJA en WhatsApp y guardar la constancia de permiso de Piloto.
5. Etiquetar como IA también los videos que salen por GoHighLevel cuando la voz es de IA (motor.py 2800-2804).

**Julián / cuentas:**
- Stripe: activar la casilla de términos en los 2 enlaces de pago, poner la URL de términos en "Public details" y el cobro proporcional en el portal.
- Meta: poner `https://asfraservices.com/privacidad` y `https://asfraservices.com/privacidad#borrar-datos` en la app "ASFRA Piloto" y hacer el Data Use Checkup anual.
- Impuestos (riesgo, Julián no dará el dato de quién prepara): PTIN 2027 de quien prepare, plan escrito de seguridad (WISP, plantilla Pub. 5708), aviso de privacidad al cliente al empezar, sacar SSN e ITIN de WhatsApp, formulario 7216 si alguna vez se quiere ofrecer seguros a un cliente de impuestos.
- **Riesgo (sin pregunta pendiente):** comisiones de seguros cobradas por ASFRA sin licencia de agencia (626.753(2), 626.112(8)); ver la pregunta 11.
- GoHighLevel: que la agencia reciba el contacto solo después del "sí" de la persona (mensaje automático por WhatsApp con el nombre de la agencia).

---

## Revisión de agy (Gemini Neon)

**Vuelta 1 (17 dic): CAMBIOS, 21 puntos. Aplicados 20**; el n.º 16 (garantía de arranque) se le pregunta a Julián.
- Horario: la web decía "abiertos hasta las 10 p. m. (Miami)"; ahora aclara que **solo llamamos de 8 a. m. a 8 p. m. en tu zona** (Florida 501.616).
- Asistencia en accidentes: el contacto va a un abogado, así que el permiso y la política dicen "agencia de seguros **u otro proveedor** (como un abogado)".
- Casilla de agencias: "marcación automática o mensajes grabados" y STOP o BAJA (ES y EN); el enlace a la política abre en otra pestaña para no perder lo escrito.
- Piloto: cada tarjeta dice "Se cobra hoy $197/$297 y después cada mes, el mismo día, hasta que canceles" justo encima del botón de pago (ROSCA).
- Derechos: las bajas de publicidad y de mensajes no piden identificarse; mensajes en 10 días hábiles, publicidad en 15.
- Voz de IA: se dice que se abre poco a poco y puede no estar disponible (hoy solo está para Julián).
- Token de Meta: "nuestro equipo lo desactiva y lo borra en un máximo de 30 días".
- Palabras más simples (IP, hash, sucesor, consumidor, proporcional, indemne, lucro cesante, dolo, ceder) en la web y el contrato.
- Contrato: código en 5 días hábiles, mantenimiento sin plazo mínimo con 30 días de aviso, más cláusulas que siguen vigentes al terminar.

**Lo que agy pide resolver ANTES de publicar (no es texto, es el motor o una cuenta):**
1. Copia nocturna a Telegram con los tokens de Meta sin cifrar → cifrarla o quitar los tokens.
2. Borrado real del token y de los datos en los plazos de la política (hoy el motor no borra nunca).
3. Probar STOP, BAJA, PARAR y CANCELAR en GoHighLevel (SMS y WhatsApp).
4. Casilla de términos obligatoria en los enlaces de pago de Stripe.

**Vuelta 2 (17 dic): CAMBIOS, 12 puntos. Aplicados los 12.** Contrato: "un permiso", terminar el proyecto (10 días) frente a cancelar el mantenimiento (30 días, correo o WhatsApp), garantía de arranque con aviso por escrito, cancelar antes del precio nuevo, los daños indirectos no tapan pagos debidos ni la protección frente a terceros, "repositorio" explicado. Web: videos descargables hasta 30 días desde su publicación (lo que hace el motor), los 30 días de arreglos cuentan desde el reporte, bajas de paso a agencias sin identificarse, la política de mensajes repite "marcación automática" para agencias, aviso de horario cuando estamos cerrados y la pregunta frecuente de cancelar Piloto suma WhatsApp y correo. No quedan vueltas (máximo 2).

**Respuestas finales de Julián (17 dic, por el director):** garantía de arranque sí; Gemini sigue en el plan sin costo. Se deja en la política la frase honesta ("mientras usemos el plan sin costo de Gemini, Google puede usar ese contenido para mejorar sus productos"), porque el motor necesita mandar el video con la voz para revisarlo y quitarlo no se puede hacer solo con texto. Recomendado en el motor: no poner nombre, agencia ni estado en lo que se manda a Gemini cuando no haga falta.
