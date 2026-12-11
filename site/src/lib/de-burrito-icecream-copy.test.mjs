import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { routeFor, SUPPORTED_LANGUAGES } from './localization.mjs';

const read = (route) => readFile(new URL('../../dist' + route + 'index.html', import.meta.url), 'utf8');
const decode = (text) => text.replaceAll('&amp;', '&');

test('German open wrap cup page carries the Burritohalter query in title, description, H1 and intro', async () => {
  const html = await read('/de/products/cardboard-open-wrap-cup/');
  const title = html.match(/<title>([^<]*)<\/title>/)[1];
  const description = html.match(/<meta name="description" content="([^"]*)"/)[1];
  assert.equal(decode(title), 'Wrap- und Burritohalter aus Kraftpapier, 4 Größen | Corncomp');
  assert.ok(title.length <= 62, 'title length');
  assert.match(description, /Burritohalter/);
  assert.ok(description.length <= 155, 'description length');
  assert.match(html, /<h1[^>]*>Wrap- und Burritohalter aus Kraftpapier, 4 Größen<\/h1>/);
  assert.match(html, /Dieser offene Burritohalter aus Naturkraftpapier/);
});

test('German ice cream application page answers the packaging question with FAQ markup and matching FAQPage data', async () => {
  const question = 'Welche Verpackungsmöglichkeiten gibt es für Speiseeis und gefrorene Desserts?';
  const html = await read(routeFor('de', 'architecture:applications/ice-cream-dessert-packaging'));
  const section = html.match(/<section id="faq"[\s\S]*?<\/section>/)?.[0];
  assert.ok(section, 'visible FAQ section');
  assert.ok(section.includes('<h3 data-astro-cid-ax3vyrey="">' + question + '</h3>') || section.includes(question));
  const visibleAnswer = decode(section.match(/<p[^>]*>([\s\S]*?)<\/p>/)[1]);
  const schemas = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap((match) => JSON.parse(match[1]));
  const faq = schemas.filter((item) => item['@type'] === 'FAQPage');
  assert.equal(faq.length, 1);
  assert.equal(faq[0].mainEntity.length, 1);
  assert.equal(faq[0].mainEntity[0].name, question);
  assert.equal(faq[0].mainEntity[0].acceptedAnswer.text, visibleAnswer);
  assert.match(visibleAnswer, /Kraftpapier/);
  assert.ok(visibleAnswer.startsWith('Für Speiseeis und Desserts bietet Corncomp Eisbecher aus Kraftpapier in sechs Kataloggrößen (oberer Durchmesser von 75 bis 105 mm) sowie Eisbecher aus weißem Karton an.'));
  assert.doesNotMatch(visibleAnswer, /\(Durchmesser von 75 bis 105 mm\)/);
  assert.match(visibleAnswer, /weißem Karton/);
  assert.match(visibleAnswer, /PLA-Deckel/);
  assert.ok(visibleAnswer.split(/(?<=[.!?])\s+/).length <= 4, 'at most four sentences');
  assert.doesNotMatch(visibleAnswer, /Tiefkühl|Gefrier|frostsicher|Ningbo|Kanada/);
});

test('the ice cream FAQ is German only and other languages keep a single H1 without FAQPage data', async () => {
  for (const language of SUPPORTED_LANGUAGES.filter((code) => code !== 'de')) {
    const html = await read(routeFor(language, 'architecture:applications/ice-cream-dessert-packaging'));
    assert.ok(!html.includes('id="faq"'), language);
    assert.ok(!html.includes('"FAQPage"'), language);
  }
});

const germanFryNames = [
  ['/de/products/frite-cone-black/', 'Schwarze Pommes-Spitztüte, 3 Größen'],
  ['/de/products/frite-cone-kraft/', 'Pommes-Spitztüte aus Kraftpapier, 3 Größen'],
  ['/de/products/natural-kraft-closed-snack-cup/', 'Verschließbarer Pommesbecher aus Kraftpapier, 3 Größen'],
];
const oldFryNames = ['Schwarz gebraten Cornet', 'Kraft Fried Cornet', 'Top-closing kraft fried pot'];

const germanFryPages = [
  '/de/products/food-boxes-containers/cone-fry-packaging/',
  '/de/products/food-boxes-containers/cone-fry-packaging/frite-cone-white/',
  '/de/products/food-boxes-containers/cone-fry-packaging/frite-cone-kraft-cardboard/',
  '/de/products/food-boxes-containers/cone-fry-packaging/cardboard-closed-snack-cup/',
  '/de/products/food-boxes-containers/cone-fry-packaging/kraft-french-fries-box/',
  '/de/products/',
  ...germanFryNames.map(([route]) => route),
];

test('German fry product names are proper German on their SKU pages and wherever the titles appear', async () => {
  for (const [route, name] of germanFryNames) {
    const html = await read(route);
    assert.ok(html.includes('<title>' + name + ' | Corncomp</title>'), route + ' title');
    assert.ok(html.includes('<h1>' + name + '</h1>'), route + ' h1');
    const schemas = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap((match) => JSON.parse(match[1]));
    assert.ok(schemas.some((item) => item['@type'] === 'Product' && item.name === name), route + ' Product JSON-LD');
    const crumbs = schemas.find((item) => item['@type'] === 'BreadcrumbList');
    assert.equal(crumbs.itemListElement.at(-1).name, name, route + ' breadcrumb JSON-LD');
  }
  const category = await read('/de/products/food-boxes-containers/cone-fry-packaging/');
  for (const [, name] of germanFryNames) assert.ok(category.includes('>' + name + '</a>'), 'category card ' + name);
  for (const route of germanFryPages) {
    const html = await read(route);
    for (const old of oldFryNames) assert.ok(!html.includes(old), route + ' still has ' + old);
  }
});

test('German kraft ice cream cup page names top and bottom diameters correctly and the white cup table matches', async () => {
  const kraft = await read('/de/products/kraft-colour-ice-cream-cup/');
  assert.match(kraft, /Die oberen Durchmesser reichen von 75 mm bis 105 mm; die Tabelle nennt Artikelnummern, untere Durchmesser und Höhen\./);
  assert.doesNotMatch(kraft, /größeren Durchmesser|geringere Durchmesser|Hoch \(mm\)|vorgesehenem Abschnitt|ein Glas Kraftfarbe/);
  assert.ok(kraft.includes('Obermaß (mm)') && kraft.includes('Bodenmaß (mm)'));
  const white = await read('/de/products/cups-bowls/ice-cream-cups/cardboard-ice-cream-cup/');
  assert.ok(white.includes('Obermaß (mm)') && white.includes('Bodenmaß (mm)'));
  assert.doesNotMatch(white, /Hoch \(mm\)/);
});

test('German open wrap cup page uses Burritohalter in the image alt and no leftover Burrito-Halter', async () => {
  const html = await read('/de/products/cardboard-open-wrap-cup/');
  assert.ok(html.includes('alt="Offener Burritohalter aus Kraftpapier mit Pommes frites"'));
  assert.ok(!html.includes('Burrito-Halter'));
  const white = await read('/de/products/food-boxes-containers/wrap-boxes/white-open-wrap-cup/');
  assert.ok(!white.includes('Burrito-Halter'));
});

test('German fries SKU pages carry no machine-translated fragments, hyphenated to-go or frozen-bag wording', async () => {
  const banned = /Black Cone|kraftgebraten|Schwarz gebraten|Cornet|gebratene[rn]? |Zwiebelwäscher|Take-Out|Verzögerung|weggenommen|Kegel|Naturkraftgebratener|Top-Verschluss|Top-closing|to-go|Seitenfaltenbeutel|Kissenbeutel|Tiefkühl|Kanada|Canada/;
  const expectations = {
    '/de/products/frite-cone-black/': ['Die schwarze Pommes-Spitztüte von Corncomp', 'Zwiebelringe', 'Take-away-Theken', 'Pommes-Spitztüte aus Kraftpapier</a>', 'Schwarze Pommes-Spitztüte auf weißem|Schwarze Pommes-Spitztüte aus Papier mit Pommes frites'],
    '/de/products/frite-cone-kraft/': ['Die Pommes-Spitztüte aus Naturkraftpapier von Corncomp', 'Zwiebelringe', 'Schwarze Pommes-Spitztüte</a>'],
    '/de/products/natural-kraft-closed-snack-cup/': ['Dieser Pommesbecher aus Naturkraftpapier', 'geschlossener Oberseite', 'Wie viele Becher sind in einem Karton verpackt?'],
  };
  for (const [route, needles] of Object.entries(expectations)) {
    const html = await read(route);
    const main = html.match(/<main[\s\S]*?<\/main>/)[0].replace(/<script[\s\S]*?<\/script>/g, '');
    assert.doesNotMatch(main, banned, route);
    assert.doesNotMatch(html.match(/<title>[^<]*<\/title>/)[0] + (html.match(/<meta name="description" content="[^"]*"/)?.[0] || ''), banned, route + ' head');
    for (const needle of needles) assert.match(html, new RegExp(needle.replace(/[.*+?^${}()[\]\\]/g, (c) => (c === '|' ? c : '\\' + c))), route + ' ' + needle);
    assert.doesNotMatch(main, /Anwendbarkeit auf Referenz|von der Referenz/, route);
  }
});
