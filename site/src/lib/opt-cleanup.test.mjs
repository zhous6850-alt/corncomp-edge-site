import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { routeFor } from './localization.mjs';
import { WHITE_SQUARE_FOOD_BOX_EN } from '../data/white-square-food-box-en.mjs';
import { FACTORY_EN, QUALITY_EN } from '../data/quality-factory-en.mjs';

const dist = fileURLToPath(new URL('../../dist/', import.meta.url));
const page = (route) => readFileSync(join(dist, decodeURI(route), 'index.html'), 'utf8');
const description = (html) => html.match(/<meta name="description" content="([^"]*)"/)[1].replace(/&amp;/g, '&').replace(/&#8211;|&ndash;/g, '–');
const schemas = (html) => [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap(([, json]) => { const value = JSON.parse(json); return Array.isArray(value) ? value : [value]; });
const WHITE = '/products/food-boxes-containers/square-food-boxes/white-cardboard-food-box/';
const OTHERS = ['de', 'fr', 'es', 'ar', 'zh'];

test('English white box breadcrumb ends with the H1 on the page and in BreadcrumbList JSON-LD', () => {
  const html = page(WHITE);
  const nav = html.match(/<nav class="breadcrumbs"[\s\S]*?<\/nav>/)[0];
  const last = [...nav.matchAll(/<span>([\s\S]*?)<\/span>/g)].map((m) => m[1].trim()).at(-1);
  assert.equal(last, 'White Square Cardboard Food Box');
  const crumbs = schemas(html).find((node) => node['@type'] === 'BreadcrumbList').itemListElement;
  assert.equal(crumbs.at(-1).name, 'White Square Cardboard Food Box');
  assert.doesNotMatch(nav, /White Cardboard Box/);
  for (const language of OTHERS) {
    const other = page(routeFor(language, 'product:white-cardboard-food-box'));
    assert.doesNotMatch(other, /White Square Cardboard Food Box/, language);
  }
  // Superseded by small-fixes (2026-12-16): English category cards now use the product page name.
  assert.match(page('/products/food-boxes-containers/square-food-boxes/'), />White Square Cardboard Food Box</);
});

test('English white box Product schema and /quality/ WebPage schema descriptions match the live meta description', () => {
  const white = page(WHITE);
  assert.equal(description(white), WHITE_SQUARE_FOOD_BOX_EN.description);
  assert.equal(schemas(white).find((node) => node['@type'] === 'Product').description, description(white));
  const quality = page('/quality/');
  assert.equal(description(quality), QUALITY_EN.description);
  assert.equal(schemas(quality).find((node) => node['@type'] === 'WebPage').description, description(quality));
  for (const language of OTHERS) {
    const q = page(routeFor(language, 'architecture:quality'));
    assert.notEqual(description(q), QUALITY_EN.description, language);
    assert.equal(schemas(q).find((node) => node['@type'] === 'WebPage').description, description(q), `${language} quality schema keeps its translated description`);
  }
});

test('opt-batch meta descriptions are at most 155 characters and keep their facts', () => {
  const cases = [
    [WHITE, [/White square cardboard food box/, /fold-top closure/, /lock closed/, /no separate lid needed/, /CC01PAIL8/, /CC01PAIL32/, /63–110 mm/]],
    ['/es/aplicaciones/envases-para-llevar/', [/comida preparada/, /para llevar/, /cajas de papel para comida y ensalada/, /cuencos/, /vasos para sopa/, /bolsas/]],
    ['/quality/', [/Ningbo Corncomp Tech Co\., Ltd\./, /ISO 9001:2015 \(Ningbo site\)/, /BRCGS Packaging Materials/, /FSC Chain of Custody/, /BPI for printed paper straws/]],
    ['/about/factory/', [/2018/, /own factories/, /Ningbo \(China\)/, /Cambodia/, /paper straws, cups and bowls/]],
    ['/de/custom-packaging/', []],
    ['/de/products/doner-box/', []],
  ];
  for (const [route, facts] of cases) {
    const meta = description(page(route));
    assert.ok([...meta].length <= 155, `${route}: ${[...meta].length} chars`);
    for (const fact of facts) assert.match(meta, fact, `${route}: ${fact}`);
  }
  assert.equal(description(page('/about/factory/')), FACTORY_EN.description);
});
