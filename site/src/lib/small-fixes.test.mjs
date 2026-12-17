import assert from 'node:assert/strict';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { routeFor } from './localization.mjs';

const dist = fileURLToPath(new URL('../../dist/', import.meta.url));
const page = (route) => readFileSync(join(dist, decodeURI(route), 'index.html'), 'utf8');
const mainText = (html) => html.match(/<main[\s\S]*?<\/main>/)[0].replace(/<style[\s\S]*?<\/style>|<script[\s\S]*?<\/script>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
const htmlFiles = (dir = dist) => readdirSync(dir).flatMap((name) => {
  const path = join(dir, name);
  return statSync(path).isDirectory() ? htmlFiles(path) : name.endsWith('.html') ? [path] : [];
});
const OLD = /White Cardboard Box(?!-)/;

test('German custom paper straw page uses neutral MOQ wording without bowl-specific figures', () => {
  const text = mainText(page('/de/custom-packaging/custom-paper-straws/'));
  assert.ok(text.includes('Mindestmenge, Preis und Lieferzeit werden auftragsbezogen bestätigt; maßgeblich sind die Angaben in Ihrem Angebot.'));
  assert.doesNotMatch(text, /Mindestmenge, Preis und Lieferzeit sind auftragsbezogen\./);
  assert.doesNotMatch(text, /30 000|50 000|30 Tage|to-go/);
  // Hub keeps its bowl/Dönerbox sentence; other languages of the straw page are unchanged.
  assert.match(mainText(page('/de/custom-packaging/')), /Für Salatschalen und Dönerboxen beträgt die Mindestbestellmenge 30 000 Stück/);
  for (const route of ['en', 'fr', 'es', 'ar', 'zh'].map((language) => routeFor(language, 'architecture:custom-packaging/custom-paper-straws'))) {
    assert.doesNotMatch(mainText(page(route)), /maßgeblich sind die Angaben in Ihrem Angebot/, route);
  }
});

test('English cards, related products, size table and ItemList name the white square food box like its product page', () => {
  const white = '/products/food-boxes-containers/square-food-boxes/white-cardboard-food-box/';
  assert.match(page(white), /<h1>White Square Cardboard Food Box<\/h1>/);
  const listing = [
    '/products/food-boxes-containers/square-food-boxes/',
    '/products/food-boxes-containers/paper-food-boxes/',
    '/design-preview/food/square-food-boxes/',
  ];
  const related = [
    '/products/food-boxes-containers/square-food-boxes/kraft-square-food-box/',
    '/products/food-boxes-containers/square-food-boxes/kraft-square-food-box-wire-handle/',
    '/products/food-boxes-containers/paper-food-boxes/kraft-square-food-bow-pp-handle/',
    '/products/food-boxes-containers/paper-food-boxes/white-cardboard-box-wire-handle/',
  ];
  for (const route of [...listing, ...related]) {
    const html = page(route);
    assert.doesNotMatch(html, OLD, route);
    assert.ok(html.includes(`href="${white}"`), `${route} links to the white box`);
    assert.match(html, /White Square Cardboard Food Box/, route);
  }
  for (const route of listing.slice(0, 2)) {
    const list = [...page(route).matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap(([, json]) => JSON.parse(json)).find((node) => node['@type'] === 'ItemList');
    const item = list.itemListElement.find((entry) => entry.url.endsWith(white));
    assert.equal(item.name, 'White Square Cardboard Food Box', route);
  }
  assert.match(page('/products/food-boxes-containers/paper-food-boxes/'), new RegExp(`<th scope="row"[^>]*><a href="${white}"[^>]*>White Square Cardboard Food Box</a></th>`));
  // No built page still labels the white square food box with the old name.
  // Only the product page itself still carries the catalogue name, in its image alt texts and evidence caption.
  for (const file of htmlFiles()) if (relative(dist, file).replaceAll('\\', '/') !== white.slice(1) + 'index.html') assert.doesNotMatch(readFileSync(file, 'utf8'), OLD, relative(dist, file));
  // Unrelated products keep their names.
  assert.match(page('/products/food-boxes-containers/square-food-boxes/'), /White Cardboard Box-pp Handle/);
  // The product page keeps its image alt and evidence caption (not a card label), and other languages are unchanged.
  assert.match(page(white), /alt="White Cardboard Box"/);
  for (const language of ['de', 'fr', 'es', 'ar', 'zh']) {
    assert.doesNotMatch(page(routeFor(language, 'product:white-cardboard-food-box')), /White Square Cardboard Food Box/, language);
  }
});
