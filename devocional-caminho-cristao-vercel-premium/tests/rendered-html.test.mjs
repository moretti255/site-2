import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

async function render(path = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(`http://localhost${path}`, { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("renderiza a landing page de vendas", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /Devocionais Caminho Cristão/);
  assert.match(html, /Fortaleça sua fé/);
  assert.match(html, /30 dias/);
  assert.match(html, /365 dias/);
  assert.match(html, /R\$ 19,90/);
  assert.match(html, /R\$ 24,90/);
  assert.match(html, /https:\/\/pay\.kiwify\.com\.br\/n0KeRIz/);
  assert.match(html, /https:\/\/pay\.kiwify\.com\.br\/Speqoid/);
  assert.match(html, /target="_blank"/);
  assert.match(html, /\/images\/hero-products-30-365\.webp/);
  assert.match(html, /\/images\/product-showcase-v2\.webp/);
  assert.doesNotMatch(html, /depoimento|avaliaç(?:ão|ões)|compradores? fals|visitantes? agora|vagas? restantes?/i);
  assert.doesNotMatch(html, /codex-preview|Your site is taking shape|react-loading-skeleton/i);
});

test("renderiza as páginas legais", async () => {
  const privacy = await render("/politica-de-privacidade");
  const terms = await render("/termos-de-uso");

  assert.equal(privacy.status, 200);
  assert.equal(terms.status, 200);
  assert.match(await privacy.text(), /Política de Privacidade/);
  assert.match(await terms.text(), /Termos de Uso/);
});

test("publica sitemap e robots", async () => {
  const sitemap = await render("/sitemap.xml");
  const robots = await render("/robots.txt");

  assert.equal(sitemap.status, 200);
  assert.equal(robots.status, 200);
  assert.match(await sitemap.text(), /politica-de-privacidade/);
  assert.match(await robots.text(), /sitemap\.xml/);
});

test("centraliza checkouts e prepara os pop-ups", async () => {
  const productsSource = await readFile(new URL("../config/products.ts", import.meta.url), "utf8");
  const landingSource = await readFile(new URL("../app/components/landing.tsx", import.meta.url), "utf8");
  const conversionSource = await readFile(new URL("../app/components/conversion-ui.tsx", import.meta.url), "utf8");
  const checkoutSource = await readFile(new URL("../app/components/checkout-link.tsx", import.meta.url), "utf8");

  assert.match(productsSource, /https:\/\/pay\.kiwify\.com\.br\/n0KeRIz/);
  assert.match(productsSource, /https:\/\/pay\.kiwify\.com\.br\/Speqoid/);
  assert.doesNotMatch(`${landingSource}${conversionSource}${checkoutSource}`, /https:\/\/pay\.kiwify\.com\.br/);
  assert.match(conversionSource, /20_000/);
  assert.match(conversionSource, /event\.clientY/);
  assert.match(conversionSource, /progress >= 0\.6/);
  assert.match(conversionSource, /event\.key === "Escape"/);
  assert.match(conversionSource, /event\.key !== "Tab"/);
});
