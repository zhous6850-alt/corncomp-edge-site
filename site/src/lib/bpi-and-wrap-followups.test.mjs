import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import records from '../data/records.json' with { type: 'json' };
import { BPI_COMPANY_URL, BPI_DIRECTORY_URL, BPI_LOOKUP_SLUG, withBpiDirectoryLookup } from '../data/bpi-directory-lookup.mjs';
import { WRAP_COMPARISON_FACTS, WRAP_COMPARISON_PRODUCTS, WRAP_FORMAT_COMPARISON } from '../data/wrap-format-comparison.mjs';
import { localizedEntry, routeFor } from './localization.mjs';
import { extractProductFacts } from './product-facts.mjs';

const page = (route) => readFileSync(new URL(`../../dist${decodeURI(route)}index.html`, import.meta.url), 'utf8');
const main = (route) => page(route).match(/<main[\s\S]*?<\/main>/)[0];
const text = (html) => html.replace(/<style[\s\S]*?<\/style>|<script[\s\S]*?<\/script>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ');
const product = (slug) => records.find((record) => record.type === 'product' && record.language === 'en' && record.slug === slug);

const LANGUAGES = ['en', 'de', 'fr', 'es', 'ar', 'zh'];
const LANG_ROUTES = Object.fromEntries(LANGUAGES.map((language) => [language, routeFor(language, 'architecture:products/food-boxes-containers/wrap-boxes')]));

test('BPI lookup section is English-only, placed before the ordering checklist, and links to the live directory', () => {
  const html = main('/bpi-vs-fsc-certification/');
  const lookup = html.indexOf('id="bpi-directory-lookup"');
  const heading = (title) => html.indexOf(`>${title}</h2>`);
  assert.ok(lookup > heading('What Corncomp’s displayed documents cover'));
  assert.ok(lookup < heading('How to verify before ordering'));
  assert.ok(html.indexOf('id="bpi-directory-faq"') > heading('How to verify before ordering'));
  assert.equal([...html.matchAll(/id="bpi-directory-lookup"/g)].length, 1);
  assert.match(html, new RegExp(`href="${BPI_DIRECTORY_URL.replace(/[./]/g, '\\$&')}"`));
  assert.match(html, new RegExp(`href="${BPI_COMPANY_URL.replace(/[./]/g, '\\$&')}"`));
  assert.match(html, /href="\/quality\/#documents"/);
  assert.match(html, /<li><a href="#bpi-directory-lookup">/);
  const copy = text(html);
  for (const label of ['Show results by', 'Company or product name, SKU, or keyword', 'Company Info', 'Products Manufactured by this Company', 'Home Certified', 'Commercial Thickness / Grammage / Usage']) assert.ok(copy.includes(label), label);
  assert.match(copy, /BPI company number #10529571/);
  assert.match(copy, /certificate 10529571-1 under ASTM D6400, covering printed paper straws with a maximum grammage of 352 g\/m²/);
  assert.match(copy, /contained paper straws only/);
  assert.match(copy, /not evidence for our paper cups, PLA items or bagasse products/);
  assert.match(copy, /commercial compostability only/);
});

test('BPI lookup copy makes no blanket or invented certificate claims', () => {
  const copy = text(main('/bpi-vs-fsc-certification/'));
  assert.doesNotMatch(copy, /all (?:of )?(?:our|Corncomp) products are (?:BPI )?(?:certified|compostable)/i);
  assert.doesNotMatch(copy, /fully certified|every product is certified/i);
  assert.equal([...new Set(copy.match(/\b1052\d{4}(?:-\d)?\b/g))].sort().join(), '10529571,10529571-1');
  assert.doesNotMatch(copy, /Cambodia|ISO 9001 certif\w+ (?:covers|for) (?:both|Cambodia)/i);
});

test('only the English BPI article gets the lookup helper and it needs its anchor heading', () => {
  const html = '<h2>How to verify before ordering</h2><p>x</p>';
  assert.equal(withBpiDirectoryLookup('other-post', 'en', html), html);
  assert.equal(withBpiDirectoryLookup(BPI_LOOKUP_SLUG, 'de', html), html);
  assert.throws(() => withBpiDirectoryLookup(BPI_LOOKUP_SLUG, 'en', '<h2>Other</h2>'), /expected heading/);
  for (const language of ['de', 'fr', 'es', 'ar', 'zh']) {
    const localized = page(localizedEntry(language, 'post:bpi-vs-fsc-certification').route);
    assert.doesNotMatch(localized, /bpi-directory-lookup|bpi-directory-faq/);
  }
});

test('wrap comparison sits after every product card, before the selection note, in all six languages', () => {
  for (const [language, route] of Object.entries(LANG_ROUTES)) {
    const html = main(route);
    const comparison = html.indexOf('id="format-comparison"');
    assert.ok(comparison > 0, language);
    assert.equal([...html.matchAll(/id="format-comparison"/g)].length, 1, language);
    assert.ok(comparison > html.lastIndexOf('class="series-card'), `${language} comparison after last card`);
    assert.ok(html.indexOf('<table') > html.lastIndexOf('class="series-card'), `${language} first table after last card`);
    assert.ok(comparison < html.indexOf('id="selection-note"'), `${language} before selection note`);
    assert.ok(html.indexOf('id="selection-note"') < html.indexOf('id="ordering"'), language);
    assert.equal([...html.matchAll(/<table/g)].length, 1, language);
    assert.equal([...html.matchAll(/<h2 id="format-comparison-title"[^>]*>([^<]+)<\/h2>/g)][0][1], WRAP_FORMAT_COMPARISON[language].title);
  }
});

test('wrap comparison values match the English product specification tables', () => {
  const F = WRAP_COMPARISON_FACTS;
  const rowsFor = (slug) => extractProductFacts(product(slug)).tables[0].rows;
  const kraftSleeve = rowsFor('cardboard-open-wrap-cup');
  assert.deepEqual(kraftSleeve.map((row) => row[0]), F.sleeveKraft);
  assert.deepEqual(kraftSleeve.map((row) => row[1].replace(/mm/g, '').replace(/\s/g, '')), F.heights);
  assert.ok(kraftSleeve.every((row) => row[2].replace(/\D/g, '') === F.bottom));
  assert.ok(kraftSleeve.every((row) => /50\s*pcs\s*x\s*20 polybags/.test(row[3])));
  const whiteSleeve = rowsFor('white-open-wrap-cup');
  assert.deepEqual(whiteSleeve.map((row) => row[0]), F.sleeveWhite);
  assert.deepEqual(whiteSleeve.map((row) => row[1].replace(/\s/g, '')), F.heights);
  assert.deepEqual(rowsFor('kraft-wrap-box-pla-window').map((row) => [row[0], row[1].replace(/ x /g, ' × '), row[2]]), F.boxKraft.map((code, i) => [code, F.boxSizes[i], F.boxPieces[i]]));
  assert.deepEqual(rowsFor('cardboard-wrap-box-pla-window').map((row) => [row[0], row[1].replace(/ mm$/, '').replace(/ x /g, ' × '), row[2]]), F.boxCardboard.map((code, i) => [code, F.boxSizes[i], F.boxPieces[i]]));
  const capacity = product('cardboard-open-wrap-cup').body.replace(/<[^>]+>/g, ' ');
  F.sleeveKraft.forEach((code, i) => assert.match(capacity, new RegExp(`${code.replace('.', '\\.')} approx\\. ${F.capacities[i]} ml`)));
  assert.match(product('cardboard-open-wrap-cup').body, /250–320 g\/m²/);
  assert.match(product('white-open-wrap-cup').body, /50 x 20/);
  for (const slug of [...WRAP_COMPARISON_PRODUCTS.sleeve, ...WRAP_COMPARISON_PRODUCTS.box]) assert.ok(product(slug), slug);
});

test('wrap comparison output links to the four wrap products and keeps estimate and window caveats in every language', () => {
  for (const [language, route] of Object.entries(LANG_ROUTES)) {
    const html = main(route);
    const section = html.slice(html.indexOf('id="format-comparison"'), html.indexOf('id="selection-note"'));
    const hrefs = [...section.matchAll(/<a href="([^"]+)"/g)].map((match) => match[1]);
    assert.equal(hrefs.length, 4, language);
    for (const href of hrefs) assert.ok(page(href).includes('<h1'), `${language} ${href} resolves`);
    for (const code of [...WRAP_COMPARISON_FACTS.sleeveKraft, ...WRAP_COMPARISON_FACTS.sleeveWhite, ...WRAP_COMPARISON_FACTS.boxKraft, ...WRAP_COMPARISON_FACTS.boxCardboard]) assert.ok(section.includes(code), `${language} ${code}`);
    assert.match(section, /360[^<]*430[^<]*510[^<]*630/, language);
    assert.match(section, /PLA/, language);
    assert.match(section, /<th scope="col"[^>]*>[^<]+<\/th><th scope="col"[^>]*>[^<]+<\/th><th scope="col"/, language);
    assert.doesNotMatch(section, /microwave-safe|oven-safe|leak-?proof|\bMOQ\b|\$\s?\d|USD/i, language);
  }
});

test('wrap comparison terminology rules', () => {
  const de = text(main(LANG_ROUTES.de));
  assert.match(de, /Burritohalter/);
  assert.doesNotMatch(de, /Burrito-Halter/);
  for (const [language, route] of Object.entries(LANG_ROUTES)) assert.doesNotMatch(text(main(route)), /\bto-go\b/i, language);
  for (const copy of Object.values(WRAP_FORMAT_COMPARISON)) assert.doesNotMatch(JSON.stringify(copy), /to-go|Burrito-Halter|参考|Cambodia|ISO 9001/);
  const zh = WRAP_FORMAT_COMPARISON.zh;
  assert.ok(zh.rows.some(([label]) => label === '型号'));
});
