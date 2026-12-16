import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { localeData, localizedEntry, routeFor } from './localization.mjs';
import { donerBoxFaqItems } from '../data/doner-box-de-faq.mjs';
import { WHITE_SQUARE_FOOD_BOX_EN, WHITE_SQUARE_FOOD_BOX_FAQ } from '../data/white-square-food-box-en.mjs';
import { FACTORY_EN, QUALITY_EN } from '../data/quality-factory-en.mjs';

const dist = fileURLToPath(new URL('../../dist/', import.meta.url));
const page = (route) => readFileSync(join(dist, decodeURI(route), 'index.html'), 'utf8');
const title = (html) => html.match(/<title>(.*?)<\/title>/)[1].replace(/&amp;/g, '&');
const description = (html) => html.match(/<meta name="description" content="([^"]*)"/)[1].replace(/&amp;/g, '&');
const h1 = (html) => html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)[1].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
const mainText = (html) => (html.match(/<main[\s\S]*?<\/main>/)?.[0] || html).replace(/<style[\s\S]*?<\/style>|<script[\s\S]*?<\/script>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&#215;/g, '×').replace(/\s+/g, ' ');
const schemas = (html) => [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap(([, json]) => { const value = JSON.parse(json); return Array.isArray(value) ? value : [value]; });
const OTHERS = ['de', 'fr', 'es', 'ar', 'zh'];

test('English white square cardboard food box: title, H1, meta and lid FAQ', () => {
  const html = page('/products/food-boxes-containers/square-food-boxes/white-cardboard-food-box/');
  assert.equal(title(html), WHITE_SQUARE_FOOD_BOX_EN.seoTitle);
  assert.equal(h1(html), 'White Square Cardboard Food Box');
  assert.match(title(html), /White Square Cardboard Food Box/);
  assert.match(description(html), /^White square cardboard food box/);
  assert.match(description(html), /no separate lid needed/);
  const text = mainText(html);
  assert.ok(text.includes(WHITE_SQUARE_FOOD_BOX_FAQ.question));
  assert.ok(text.includes(WHITE_SQUARE_FOOD_BOX_FAQ.answer));
  assert.equal(WHITE_SQUARE_FOOD_BOX_FAQ.answer, 'No separate lid is needed. The box has a fold-top closure: the top flaps fold over and lock closed.');
  assert.doesNotMatch(html, /flip-tab/);
  assert.match(text, /top flaps fold over and lock closed/);
  const nodes = schemas(html);
  assert.equal(nodes.find((node) => node['@type'] === 'Product').name, h1(html));
  const faq = nodes.filter((node) => node['@type'] === 'FAQPage');
  assert.equal(faq.length, 1);
  assert.deepEqual(faq[0].mainEntity.map((item) => [item.name, item.acceptedAnswer.text]), [[WHITE_SQUARE_FOOD_BOX_FAQ.question, WHITE_SQUARE_FOOD_BOX_FAQ.answer]]);
  // No invented specs: the FAQ adds no sizes, MOQ, coating or certification claims.
  assert.doesNotMatch(WHITE_SQUARE_FOOD_BOX_FAQ.answer, /MOQ|\bml\b|coating|certified|BPI|FSC|microwave/i);
});

test('white cardboard food box translations keep their reviewed copy and get no English FAQ', () => {
  for (const language of OTHERS) {
    const html = page(routeFor(language, 'product:white-cardboard-food-box'));
    assert.doesNotMatch(html, /Does it come with a lid\?|class="product-faq"/, language);
    assert.equal(schemas(html).filter((node) => node['@type'] === 'FAQPage').length, 0, language);
    assert.doesNotMatch(title(html), /White Square/, language);
  }
});

test('Spanish takeaway page is re-aimed at comida preparada, overview embed unchanged', () => {
  const html = page('/es/aplicaciones/envases-para-llevar/');
  assert.equal(title(html), 'Envases para comida preparada y para llevar | Corncomp');
  assert.match(description(html), /^Envases para comida preparada y para llevar:/);
  assert.equal(h1(html), 'Envases para comida preparada y para llevar.');
  assert.match(mainText(html), /En la comida preparada para llevar o a domicilio, la caja es solo una parte del pedido\./);
  assert.equal(schemas(html).find((node) => node['@type'] === 'WebPage').name, 'Envases para comida preparada y para llevar.');
  assert.doesNotMatch(h1(html), /platos preparados/);
  const overview = page('/es/aplicaciones/');
  assert.match(overview, /Envases para comida para llevar<br/);
  assert.doesNotMatch(overview, /Envases para comida preparada<br/);
  for (const route of ['/applications/takeaway-packaging/', '/de/applications/takeaway-packaging/', '/fr/applications/vente-a-emporter-livraison/']) assert.doesNotMatch(page(route), /comida preparada y para llevar/, route);
});

test('quality and factory pages: English-only title, meta and opening facts', () => {
  const quality = page('/quality/');
  assert.equal(title(quality), QUALITY_EN.title);
  assert.equal(description(quality), QUALITY_EN.description);
  assert.equal(h1(quality), 'Certificates held by Ningbo Corncomp Tech Co., Ltd.');
  const qualityText = mainText(quality);
  for (const fact of QUALITY_EN.facts) { assert.ok(qualityText.includes(fact.term), fact.term); assert.ok(qualityText.includes(fact.text), fact.text); }
  assert.match(qualityText, /covering the Ningbo site only/);
  assert.match(qualityText, /company-level qualifications/);
  const factory = page('/about/factory/');
  assert.equal(title(factory), FACTORY_EN.title);
  assert.equal(description(factory), FACTORY_EN.description);
  assert.ok(mainText(factory).includes(FACTORY_EN.facts));
  assert.match(FACTORY_EN.facts, /Ningbo \(China\) and Cambodia/);
  for (const html of [quality, factory]) {
    assert.doesNotMatch(mainText(html), /Canada|Montreal|Montréal/i);
    assert.doesNotMatch(mainText(html), /all (?:of )?(?:our|Corncomp) products are certified/i);
  }
  for (const language of OTHERS) {
    const q = page(routeFor(language, 'architecture:quality'));
    const f = page(routeFor(language, 'architecture:about/factory'));
    assert.doesNotMatch(q, /class="certificate-facts"/, language);
    assert.doesNotMatch(f, /class="factory-facts"/, language);
    assert.notEqual(title(q), QUALITY_EN.title, language);
    assert.notEqual(title(f), FACTORY_EN.title, language);
    assert.doesNotMatch(title(q) + title(f), /Quality & Certificates|Paper Packaging Factory/, language);
  }
});

test('no stray Chinese full stops remain in es, fr, ar or de locale data or built pages', () => {
  for (const language of ['es', 'fr', 'ar', 'de']) assert.equal(JSON.stringify(localeData(language)).includes('。'), false, language);
  const files = [];
  const walk = (dir) => { for (const name of readdirSync(dir)) { const path = join(dir, name); if (statSync(path).isDirectory()) walk(path); else if (name.endsWith('.html')) files.push(path); } };
  walk(dist);
  const offenders = files.filter((file) => /\/dist\/(es|fr|ar|de)\//.test(file) && readFileSync(file, 'utf8').includes('。'));
  assert.deepEqual(offenders, []);
});

test('German Dönerbox FAQPage schema mirrors the five visible FAQs', () => {
  const html = page('/de/products/doner-box/');
  const faq = schemas(html).filter((node) => node['@type'] === 'FAQPage');
  assert.equal(faq.length, 1);
  const expected = donerBoxFaqItems(localizedEntry('de', 'product:doner-box').faq);
  assert.equal(expected.length, 5);
  assert.deepEqual(faq[0].mainEntity.map((item) => [item.name, item.acceptedAnswer.text]), expected);
  const text = mainText(html);
  for (const [question, answer] of expected) { assert.ok(text.includes(question), question); assert.ok(text.includes(answer), answer); }
  for (const route of ['/products/doner-box/', '/fr/product/boite-a-doner-kebab/', '/es/product/caja-para-doner-kebab/']) {
    try { assert.equal(schemas(page(route)).filter((node) => node['@type'] === 'FAQPage').length, 0, route); } catch (error) { if (error.code !== 'ENOENT') throw error; }
  }
});

test('German custom packaging hub gives bowl and Dönerbox MOQ as product-specific, straw page unchanged', () => {
  const hub = mainText(page('/de/custom-packaging/'));
  assert.match(hub, /Für Salatschalen und Dönerboxen beträgt die Mindestbestellmenge 30 000 Stück pro Artikel bzw\. 50 000 Stück pro Artikel bei individuellem Druck; die Lieferzeit beträgt etwa 30 Tage nach Auftragsbestätigung\. Für andere Artikel gelten die Angaben im Angebot\./);
  assert.doesNotMatch(hub, /Mindestmenge, Preis und Lieferzeit sind auftragsbezogen\./);
  assert.doesNotMatch(hub, /to-go|Burrito-Halter/);
  // Superseded by small-fixes (2026-12-16): the German straw page now uses the neutral MOQ wording.
  assert.match(mainText(page('/de/custom-packaging/custom-paper-straws/')), /Mindestmenge, Preis und Lieferzeit werden auftragsbezogen bestätigt; maßgeblich sind die Angaben in Ihrem Angebot\./);
  assert.doesNotMatch(mainText(page('/custom-packaging/')), /Salatschalen und Dönerboxen beträgt/);
});
