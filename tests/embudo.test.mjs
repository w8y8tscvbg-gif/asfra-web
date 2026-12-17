/**
 * Funnel tests: language, quote form, Piloto payment, old addresses, SEO and security headers.
 * They hit a running site, so no extra test library is needed:
 *   npm run dev            (or: npm run build && npm start)
 *   npm run test:embudo    (BASE_URL=https://asfraservices.com npm run test:embudo for the live site)
 * Against the live site they never send a real lead: only requests the API must refuse.
 */
import assert from "node:assert/strict";
import { test } from "node:test";

const BASE = (process.env.BASE_URL || "http://localhost:3000").replace(/\/$/, "");
const LOCAL = /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(BASE);
const has = (text, re, what) => assert.ok(re.test(text), `falta ${what}`);
const textOf = (page) => page.replace(/<!--.*?-->/g, "").replace(/<[^>]+>/g, " ");
const html = async (path) => {
  const r = await fetch(BASE + path);
  assert.equal(r.status, 200, `${path} answers ${r.status}`);
  return r.text();
};
const lead = (body, headers = {}) =>
  fetch(`${BASE}/api/lead`, {
    method: "POST",
    headers: { "content-type": "application/json", origin: BASE, ...headers },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });

test("idioma: español sin prefijo, inglés en /en", async () => {
  has(await html("/"), /<html[^>]*lang="es/, 'lang="es"');
  has(await html("/en"), /<html[^>]*lang="en/, 'lang="en"');
  has(await html("/para-ti"), /hreflang="en-US"/i, "hreflang en-US");
});

test("idioma: el botón EN de Piloto lleva a /en (Piloto no tiene página en inglés)", async () => {
  const page = await html("/piloto-automatico");
  has(page, /href="\/en"/, 'href="/en"');
  assert.equal((await fetch(`${BASE}/en/piloto-automatico`)).status, 404);
});

test("formulario: rechaza envíos de otros sitios, cuerpos grandes y datos malos", async () => {
  assert.equal((await lead({}, { origin: "https://otro-sitio.com" })).status, 403);
  assert.equal((await fetch(`${BASE}/api/lead`, { method: "POST", body: "{}" })).status, 403);
  assert.equal((await lead(JSON.stringify({ x: "a".repeat(5000) }))).status, 413);
  assert.equal((await lead("{no es json")).status, 400);
  assert.equal((await lead({ type: "quote" })).status, 422);
});

test("formulario: el campo trampa para bots se acepta y se descarta", async () => {
  const r = await lead({ website: "spam.com" });
  assert.equal(r.status, 200);
  assert.deepEqual(await r.json(), { ok: true });
});

// Only with `npm run dev` and LEAD_TEST=1: there the lead is printed in the console and never reaches the CRM.
test("formulario: una cotización válida pasa", { skip: !(LOCAL && process.env.LEAD_TEST === "1") }, async () => {
  const r = await lead(
    { type: "quote", lang: "es", name: "Prueba Embudo", phone: `555${Date.now() % 10_000_000}`.padEnd(10, "0"), state: "TX", service: "seguros-de-auto", consent: true, website: "" },
    { "x-forwarded-for": `10.0.0.${Date.now() % 250}` },
  );
  assert.equal(r.status, 200);
  assert.deepEqual(await r.json(), { ok: true });
});

test("pago: Piloto muestra los dos planes con su botón de Stripe y sus precios", async () => {
  const page = await html("/piloto-automatico");
  const links = page.match(/https:\/\/buy\.stripe\.com\/[A-Za-z0-9]+/g) ?? [];
  assert.ok(new Set(links).size >= 2, "faltan los enlaces de pago");
  const text = textOf(page);
  has(text, /\$\s*197/, "$197");
  has(text, /\$\s*297/, "$297");
});

test("pago: datos de producto para Google con los dos precios mensuales", async () => {
  const page = await html("/piloto-automatico");
  const blocks = [...page.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)].map((m) => JSON.parse(m[1]));
  const product = blocks.find((b) => b["@type"] === "Product");
  assert.ok(product, "falta el Product");
  assert.deepEqual(product.offers.map((o) => o.price).sort(), [197, 297]);
  assert.ok(product.offers.every((o) => o.priceCurrency === "USD" && o.url.startsWith("https://buy.stripe.com/")));
});

test("direcciones viejas: redirigen a las nuevas", async () => {
  for (const [from, to] of [["/services", "/para-ti"], ["/contact", "/contacto"], ["/terms-of-service", "/terminos"]]) {
    const r = await fetch(BASE + from, { redirect: "manual" });
    assert.equal(r.status, 308, from);
    assert.equal(new URL(r.headers.get("location"), BASE).pathname, to);
  }
});

test("SEO: el sitemap usa es-US / en-US", async () => {
  const xml = await html("/sitemap.xml");
  has(xml, /hreflang="es-US"/, "es-US");
  has(xml, /hreflang="en-US"/, "en-US");
});

test("seguridad: cabeceras en todas las páginas", async () => {
  const r = await fetch(`${BASE}/para-ti`);
  assert.equal(r.headers.get("x-content-type-options"), "nosniff");
  assert.match(r.headers.get("content-security-policy") ?? "", /frame-ancestors 'self'/);
  assert.ok(r.headers.get("referrer-policy"));
});
