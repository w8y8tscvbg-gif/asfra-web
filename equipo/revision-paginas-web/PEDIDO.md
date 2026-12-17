# Revisión: página "Páginas web" de asfraservices.com (rama local, sin publicar)

Eres revisor, en **solo lectura**. Responde en español, en menos de 250 palabras.

**Contexto:** ASFRA Services (Miami) vende páginas web a pequeños negocios hispanos de EE. UU.: salones, restaurantes, agencias de seguros y contratistas. La página es /paginas-web. Julián ya pidió estos cambios:
- título corto, con la segunda línea más pequeña;
- poco texto arriba;
- un teléfono animado con 3 negocios de ejemplo;
- precios de lanzamiento ($1,200 / $2,900 / $5,900 hasta el 31 de enero de 2027, luego $1,500 / $3,900 / $7,500);
- cuotas sin intereses;
- lenguaje sin términos técnicos;
- quitar de la página los costos de terceros y la tecnología que usamos.

**Archivos:**
- `src/content/paginas-web.ts` (textos en español e inglés)
- `src/components/home/WebDesign.tsx`
- `src/components/home/PhoneDemo.tsx`
- `src/app/[lang]/home.css` (clases .pa-*, .wd-*)
- capturas de celular en `equipo/revision-paginas-web/*.jpg`

**Qué revisar:**
1. Si un dueño de negocio hispano entiende la oferta y quiere escribir por WhatsApp. ¿Qué lo frena?
2. Texto que sobre, falte o confunda, en español y en inglés.
3. Diseño en celular: orden, jerarquía y legibilidad.
4. Riesgos legales o de confianza: precio tachado (FTC), promesas y ejemplos inventados.
5. Errores de código o de accesibilidad.

**Formato:** veredicto APRUEBA o CAMBIOS, y luego una lista numerada de cambios concretos (qué y dónde), del más importante al menos importante. No hay testimonios reales todavía: no propongas inventarlos.
