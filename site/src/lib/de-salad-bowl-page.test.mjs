import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { routeFor, SUPPORTED_LANGUAGES } from './localization.mjs';

const read = (route) => readFile(new URL('../../dist' + route + 'index.html', import.meta.url), 'utf8');
const decode = (text) => text.replaceAll('&amp;', '&').replaceAll('&quot;', '"').replaceAll('&#39;', "'");
const visibleText = (html) => decode(html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' '));
const SALAD = '/de/products/cups-bowls/salad-bowls/';
const BOXES = '/de/products/food-boxes-containers/salad-boxes/';

test('German salad bowl page has the approved title, meta description and H1', async () => {
  const html = await read(SALAD);
  assert.equal(decode(html.match(/<title>([^<]*)<\/title>/)[1]), 'Salatschalen, Salatboxen & Bowl Verpackung | Corncomp');
  const description = decode(html.match(/<meta name="description" content="([^"]*)"/)[1]);
  assert.equal(description, 'Salatschalen für Bowls to go: Kraftpapier oder Weißkarton, 500–1500 mL, PE-, PLA- oder wasserbasierte Beschichtung, passende Deckel. Auch Salatboxen mit Fenster.');
  assert.ok(description.length <= 165);
  const h1 = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)];
  assert.equal(h1.length, 1);
  assert.equal(h1[0][1], 'Salatschalen und Salatboxen für Bowls und Salate to go');
  // Navigation, breadcrumb and card titles keep the short category name.
  assert.match(html, /<span[^>]*>\/ Salatschalen<\/span>/);
});

test('German salad bowl page names PE, PLA and water-based coatings without invented claims', async () => {
  const html = await read(SALAD);
  const text = visibleText(html.match(/<main[\s\S]*<\/main>/)[0]);
  assert.match(text, /PE-, PLA- oder wasserbasierter Beschichtung/);
  const coatingSection = text.match(/Beschichtung: PE, PLA oder wasserbasiert (.*?) Deckeloptionen/)?.[1] || '';
  assert.ok(coatingSection.length > 80, 'coating section present');
  for (const claim of [/mikrowellen(geeignet|fest)/i, /fettdicht/i, /wasserdicht/i, /hitzebest/i, /biologisch abbaubar/i, /\bFDA\b/, /\bLFGB\b/, /\bBPI\b/]) {
    assert.doesNotMatch(text.replace(/belegt weder Temperatureignung noch Kompostierbarkeit/g, ''), claim);
  }
});

test('German salad bowl page states the unified MOQ and lead time and no longer says per-order MOQ or print feasibility to confirm', async () => {
  const html = await read(SALAD);
  const text = visibleText(html);
  assert.ok(text.includes('Die Mindestbestellmenge beträgt 30 000 Stück pro Artikel bzw. 50 000 Stück pro Artikel bei Aufträgen mit individuellem Druck.'));
  assert.ok(text.includes('Die Lieferzeit beträgt etwa 30 Tage nach Auftragsbestätigung.'));
  assert.ok(text.includes('Für Deckel werden Mindestmenge und Lieferzeit auf Anfrage bestätigt'));
  assert.doesNotMatch(text, /Mindestmenge, Preis, Druckmachbarkeit/);
  assert.doesNotMatch(text, /Mindestmenge und Lieferzeit werden auftragsbezogen bestätigt/);
  assert.doesNotMatch(text, /Machbarkeit für Kraftpapier/);
  assert.match(text, /Sowohl die Kraftpapier- als auch die Weißkartonschalen können individuell bedruckt werden/);
});

test('German salad bowl page compares Salatschale and Salatbox and links to the salad box category', async () => {
  const html = await read(SALAD);
  const section = html.match(/<section id="salad-bowl-or-box"[\s\S]*?<\/section>/)?.[0];
  assert.ok(section, 'comparison section');
  assert.match(section, /<h2[^>]*>Salatschale oder Salatbox<\/h2>/);
  assert.match(section, new RegExp(`<a href="${BOXES}"[^>]*>Salatboxen mit Fenster ansehen`));
  assert.ok(html.includes(`href="${BOXES}"`));
  const intro = html.match(/<header class="category-intro"[\s\S]*?<\/header>/)[0];
  assert.match(intro, new RegExp(`<a href="${BOXES}"[^>]*>Salatboxen mit Fenster ansehen`));
});

test('German salad bowl page keeps the site-wide order (product cards before the size table) and the size anchors', async () => {
  const html = await read(SALAD);
  const order = ['id="bowls"', 'id="salad-coatings"', 'id="accessories"', 'id="salad-specifications"', 'id="salad-lids"', 'id="salad-bowl-or-box"', 'id="salad-printing"', 'id="salad-faq"', 'id="ordering"'];
  const positions = order.map((marker) => html.indexOf(marker));
  assert.ok(positions.every((position) => position > -1), positions.join(','));
  assert.deepEqual([...positions].sort((a, b) => a - b), positions);
  assert.equal((html.match(/id="salad-specifications"/g) || []).length, 1);
  assert.equal((html.match(/id="bowl-scroll-hint"/g) || []).length, 2);
  // The last product card must come before the first comparison table (site-wide category order).
  const lastCard = [...html.matchAll(/<article\b[^>]*class="[^"]*series-card/g)].at(-1).index;
  assert.ok(lastCard < html.indexOf('<table'), 'product cards before comparison table');
});

test('German salad bowl page keeps "to go" unhyphenated and uses Hartpapier only once as a buyer search term', async () => {
  const text = visibleText(await read(SALAD));
  assert.doesNotMatch(text, /to-go/i);
  assert.equal((text.match(/Hartpapier/g) || []).length, 1);
  assert.match(text, /nach „Salatschale aus Hartpapier“ suchen/);
  assert.equal(((await read(SALAD)).match(/<h[1-6][^>]*>[^<]*Hartpapier/g) || []).length, 0);
});

test('German salad bowl FAQ is visible and matches FAQPage JSON-LD word for word', async () => {
  const html = await read(SALAD);
  const section = html.match(/<section id="salad-faq"[\s\S]*?<\/section>/)?.[0];
  assert.ok(section);
  const visible = [...section.matchAll(/<h3[^>]*>([\s\S]*?)<\/h3>\s*<p[^>]*>([\s\S]*?)<\/p>/g)].map((m) => [decode(m[1]), decode(m[2])]);
  const schemas = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap((match) => JSON.parse(match[1]));
  const faq = schemas.filter((item) => item['@type'] === 'FAQPage');
  assert.equal(faq.length, 1);
  const data = faq[0].mainEntity.map((item) => [item.name, item.acceptedAnswer.text]);
  assert.equal(visible.length, 4);
  assert.deepEqual(data, visible);
});

test('only the German salad bowl page changed: other languages and the salad box page keep the original structure', async () => {
  for (const language of SUPPORTED_LANGUAGES.filter((code) => code !== 'de')) {
    const html = await read(routeFor(language, 'architecture:products/cups-bowls/salad-bowls'));
    assert.ok(!html.includes('salad-faq'), language);
    assert.ok(!html.includes('id="salad-coatings"'), language);
    assert.ok(!html.includes('id="salad-bowl-or-box"'), language);
    assert.equal((html.match(/id="salad-specifications"/g) || []).length, 1, language);
    assert.ok(!decode(html.match(/<title>([^<]*)<\/title>/)[1]).includes('Bowl Verpackung'), language);
    assert.ok(!html.includes('"@type":"FAQPage"'), language);
  }
  const boxes = await read(BOXES);
  assert.ok(!boxes.includes('Bowl Verpackung'));
  assert.equal(decode(boxes.match(/<title>([^<]*)<\/title>/)[1]), 'Salatboxen mit Fenster | Corncomp');
});

test('cleaned German FAQ and order-term wording replaces the machine-translated leftovers', async () => {
  const iceCream = visibleText(await read(routeFor('de', 'product:kraft-colour-ice-cream-cup')));
  assert.ok(iceCream.includes('Wie wählt man die richtige Artikelnummer aus? Verwenden Sie die Artikelnummer und die Abmessungen in der Tabelle'));
  assert.ok(iceCream.includes('Wie hoch sind Mindestbestellmenge und Lieferzeit? Fordern Sie ein Angebot für die ausgewählte Artikelnummer an. Beide Angaben hängen von der Bestellung ab und sind nicht im Katalog festgelegt.'));
  assert.doesNotMatch(iceCream, /richtige Referenz|Tabelle Referenz|von der Reihenfolge ab/);
  assert.match(iceCream, /Bestätigen Sie mit Corncomp Muster, Druckmöglichkeiten, Material, Mindestmenge, Lieferzeit und Anforderungen Ihrer Bestellung\. Diese Angaben hängen von der Artikelnummer, den Grafikdateien und der Bestellung ab\./);
  const wrap = visibleText(await read(routeFor('de', 'product:cardboard-open-wrap-cup')));
  assert.ok(wrap.includes('Ist ein Druck möglich? Druckoptionen können verfügbar sein. Bestätigen Sie Druckmotiv, Material, Mindestmenge und Lieferzeit für jede Bestellung.'));
  assert.doesNotMatch(wrap, /visuelle, Material|Mindestmenge und Zeit/);
});

test('no German page still carries the cleaned machine-translation phrases', async () => {
  const locale = JSON.parse(await readFile(new URL('../data/locales/de.json', import.meta.url), 'utf8'));
  const serialized = JSON.stringify(locale.content);
  for (const phrase of ['richtige Referenz', 'Tabelle Referenz und', 'von der Reihenfolge ab', 'visuelle, Material', 'Mindestmenge, Zeit und', 'die Zeit und die Dokumente', 'Modalitäten hängen von der Referenz']) {
    assert.ok(!serialized.includes(phrase), phrase);
  }
});
