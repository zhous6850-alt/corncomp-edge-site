import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import records from '../data/records.json' with { type: 'json' };
import { ES_FAST_FOOD_FAQ, ES_FAST_FOOD_ROWS } from '../data/fast-food-es-menu.mjs';
import { extractProductFacts } from './product-facts.mjs';
import { routeFor } from './localization.mjs';

const dist = fileURLToPath(new URL('../../dist/', import.meta.url));
const page = (route) => readFileSync(join(dist, decodeURI(route), 'index.html'), 'utf8');
const ROUTE = '/es/aplicaciones/envases-para-comida-rapida/';
const main = (html) => html.match(/<main[\s\S]*?<\/main>/)[0];
const text = (html) => html.replace(/<style[\s\S]*?<\/style>|<script[\s\S]*?<\/script>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&#215;|&times;/g, '×').replace(/\s+/g, ' ').trim();
const schemas = (html) => [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap(([, json]) => { const value = JSON.parse(json); return Array.isArray(value) ? value : [value]; });
const product = (slug) => records.find((record) => record.type === 'product' && record.language === 'en' && record.slug === slug);

test('Spanish fast-food page has the menu table and FAQ before the order check, with working Spanish product links', () => {
  const html = main(page(ROUTE));
  const table = html.indexOf('id="elegir-por-menu"');
  const faq = html.indexOf('id="preguntas-frecuentes"');
  assert.ok(table > 0 && faq > table && faq < html.indexOf('id="order-check"'));
  assert.match(html, /<h2 id="elegir-por-menu-title">Elegir envase por menú<\/h2>/);
  const section = html.slice(table, faq);
  assert.equal([...section.matchAll(/<tr><th scope="row"/g)].length, ES_FAST_FOOD_ROWS.length);
  assert.equal(ES_FAST_FOOD_ROWS.length, 7);
  for (const row of ES_FAST_FOOD_ROWS) {
    assert.ok(text(section).includes(row.menu), row.menu);
    for (const item of row.products) {
      const href = routeFor('es', `product:${item.slug}`);
      assert.ok(section.includes(`href="${href}"`), `${item.slug} linked`);
      assert.ok(existsSync(join(dist, decodeURI(href), 'index.html')), `${href} exists`);
    }
  }
});

test('menu table item numbers and dimensions come from the English product tables', () => {
  const section = (() => { const html = main(page(ROUTE)); return text(html.slice(html.indexOf('id="elegir-por-menu"'), html.indexOf('id="preguntas-frecuentes"'))); })();
  for (const row of ES_FAST_FOOD_ROWS) {
    for (const code of row.sizes.match(/\b(?:CC[\dA-Z]+)\b/g) || []) {
      const owners = row.products.filter((item) => product(item.slug).body.includes(code));
      assert.ok(owners.length > 0, `${code} belongs to a linked product in row ${row.menu}`);
    }
    for (const item of row.products) {
      const codes = extractProductFacts(product(item.slug)).itemCodes;
      assert.ok(codes.some((code) => row.sizes.includes(code)), `${item.slug} item numbers shown`);
    }
  }
  // Spot-check sizes against the source tables.
  const rowsOf = (slug) => extractProductFacts(product(slug)).tables[0].rows;
  assert.deepEqual(rowsOf('natural-kraft-hamburger-box').map((row) => row[1].replace(/mm$/, '').replace(/ x /g, ' × ')), ['105 × 105 × 85', '120 × 120 × 70', '160 × 155 × 90', '165 × 165 × 50', '180 × 165 × 75']);
  assert.deepEqual(rowsOf('frite-cone-kraft').map((row) => [row[1], row[2], row[3]].map((cell) => cell.replace(/mm$/, ''))), [['145', '20', '117'], ['165', '23', '134'], ['230', '28', '167']]);
  assert.deepEqual(rowsOf('hot-dog-tray').map((row) => row.slice(1, 4)), [['230', '75', '50'], ['280', '80', '30']]);
  assert.match(product('frite-cone-kraft').body, /Dimensions do not establish sauce volume or leak resistance/);
  assert.match(product('cardboard-wrap-box-pla-window').body, /for wraps, burritos and rolled sandwiches/);
});

test('FAQ text is visible and the FAQPage JSON-LD matches it exactly', () => {
  const html = page(ROUTE);
  const faq = schemas(html).filter((node) => node['@type'] === 'FAQPage');
  assert.equal(faq.length, 1);
  assert.deepEqual(faq[0].mainEntity.map((item) => [item.name, item.acceptedAnswer.text]), ES_FAST_FOOD_FAQ);
  assert.equal(ES_FAST_FOOD_FAQ.length, 3);
  const visible = text(main(html).slice(main(html).indexOf('id="preguntas-frecuentes"'), main(html).indexOf('id="order-check"')));
  for (const [question, answer] of ES_FAST_FOOD_FAQ) { assert.ok(visible.includes(question), question); assert.ok(visible.includes(answer), answer); }
  assert.match(ES_FAST_FOOD_FAQ[0][0], /patatas fritas con salsa/);
  assert.match(ES_FAST_FOOD_FAQ[0][1], /no indican capacidad de salsa ni estanqueidad/);
  const all = text(main(html));
  assert.doesNotMatch(all, /nugget|pollo frito|microondas|estanco garantizado|a prueba de fugas/i);
  assert.doesNotMatch(all, /Canada|Montreal/i);
});

test('change is limited to the Spanish fast-food page: overview embed and other languages have no new section or FAQ schema', () => {
  for (const route of ['/es/aplicaciones/', '/applications/fast-food-packaging/', '/de/applications/fast-food-packaging/', '/fr/applications/restauration-rapide/', '/zh/applications/fast-food-packaging/']) {
    const html = page(route);
    assert.doesNotMatch(html, /elegir-por-menu|preguntas-frecuentes/, route);
    assert.equal(schemas(html).filter((node) => node['@type'] === 'FAQPage').length, 0, route);
  }
  const html = page(ROUTE);
  assert.match(html, /<title>Envases para comida rápida \| Corncomp<\/title>/);
  const meta = html.match(/<meta name="description" content="([^"]*)"/)[1];
  assert.ok([...meta].length <= 155);
});
