import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { localizedProductBody } from './product-facts.mjs';
import { localeData } from './localization.mjs';

const read = (route) => readFile(new URL('../../dist' + route + 'index.html', import.meta.url), 'utf8');
const decode = (text) => text.replaceAll('&amp;', '&').replaceAll('&quot;', '"').replaceAll('&#39;', "'");
const visibleText = (html) => decode(html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' '));
const DONER = '/de/products/doner-box/';
const ROUND = '/de/products/food-boxes-containers/round-food-boxes/';
const main = async () => (await read(DONER)).match(/<main[\s\S]*<\/main>/)[0];
const headings = (html, level) => [...html.matchAll(new RegExp(`<h${level}[^>]*>([\\s\\S]*?)</h${level}>`, 'g'))].map((match) => decode(match[1].replace(/<[^>]+>/g, '').trim()));

test('German Dönerbox page has the approved title, H1 and meta description', async () => {
  const html = await read(DONER);
  const title = decode(html.match(/<title>([^<]*)<\/title>/)[1]);
  assert.equal(title, 'Dönerbox bedrucken: Papier mit Logo, 2 Größen | Corncomp');
  assert.ok(title.length <= 65, `title length ${title.length}`);
  const description = decode(html.match(/<meta name="description" content="([^"]*)"/)[1]);
  assert.equal(description, 'Dönerbox bedrucken lassen: Kraftpapier oder Weißkarton, 2 Größen (CC01RD16DR, CC01RD26DR), Offset- oder Flexodruck, bedruckt ab 50 000 Stück.');
  assert.ok(description.length <= 160);
  assert.equal(decode(html.match(/<meta property="og:title" content="([^"]*)"/)[1]), title);
  assert.deepEqual(headings(html, 1), ['Dönerbox bedrucken: Papier-Dönerbox mit Logo in 2 Größen']);
  // Product schema name follows the H1 (build-output contract).
  const product = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].flatMap((match) => { const node = JSON.parse(match[1]); return Array.isArray(node) ? node : [node]; }).find((node) => node['@type'] === 'Product');
  assert.equal(product.name, 'Dönerbox bedrucken: Papier-Dönerbox mit Logo in 2 Größen');
  // Breadcrumb keeps the short product name.
  assert.match(html, /<span[^>]*>Dönerbox aus Papier, 2 Größen<\/span>/);
});

test('German Dönerbox page has a natural "Dönerbox bedrucken lassen" section with the confirmed facts', async () => {
  const html = await main();
  assert.ok(headings(html, 2).includes('Dönerbox bedrucken lassen'));
  const text = visibleText(html);
  const section = text.match(/Dönerbox bedrucken lassen (.*?) Bestellbedingungen und Dokumente/)?.[1] || '';
  assert.ok(section.length > 400, 'printing section present');
  for (const phrase of [
    'Kraftpapier', 'weißem Karton', 'PE', 'PLA', 'wasserbasierte Beschichtung',
    'Offset- oder Flexodruck', 'auch vollflächig', 'Anzahl der Farben richtet sich nach Ihren Anforderungen',
    'fettbeständig und auslaufsicher',
    'Die Mindestbestellmenge beträgt 30 000 Stück pro Artikel bzw. 50 000 Stück pro Artikel bei Aufträgen mit individuellem Druck.',
    'Die Lieferzeit beträgt etwa 30 Tage nach Auftragsbestätigung.',
  ]) assert.ok(section.includes(phrase), phrase);
  assert.match(html, /<a href="\/de\/custom-packaging\/"[^>]*>Individuell bedruckte Lebensmittelverpackungen<\/a>/);
  const full = visibleText(html);
  assert.ok(/bedrucken/.test(visibleText(html.match(/<div class="product-excerpt">[\s\S]*?<\/div>/)[0])), 'bedrucken in the intro');
  assert.ok((full.match(/bedruck/gi) || []).length >= 5);
});

test('German Dönerbox page adds no certification, compostability, microwave or invented performance claims', async () => {
  const text = visibleText(await main());
  for (const claim of [/\bFDA\b/, /\bLFGB\b/, /\bBPI\b/, /\bFSC\b/, /\bISO\b/, /zertifiziert/i, /kompostierbar/i, /biologisch abbaubar/i, /mikrowellen/i, /wasserdicht/i, /fettdicht/i, /hitzebest/i, /\bKanada\b/i]) {
    // The existing company-document paragraph mentions certification scope; it must not become a product claim.
    assert.doesNotMatch(text.replace(/Unternehmensdokumente und Artikelumfang.*?Unternehmensdokumente prüfen/, '').replace(/Die relevanten Firmen- und Fabrikdokumente werden auf der Corncomp-Zertifizierungsseite präsentiert\. Fragen Sie, welche Dokumente für den ausgewählten Artikel, das Material, die Kennzeichnung und die Bestellung gelten\./g, ''), claim);
  }
  assert.doesNotMatch(text, /to-go/i);
});

test('German Dönerbox page fixes the four German wording issues', async () => {
  const html = await main();
  const text = visibleText(html);
  // 1. "Abschnitt" was a mistranslation of "portion".
  assert.doesNotMatch(text, /Abschnitt/);
  assert.ok(text.includes('mit der Portion, die Sie verpacken möchten'));
  // 2. awkward FAQ question
  assert.doesNotMatch(text, /Welche Höhen werden vorgeschlagen/);
  assert.ok(headings(html, 2).includes('Häufige Fragen zur Dönerbox'));
  assert.ok(text.includes('Welche Größen gibt es? Zwei Größen: CC01RD16DR mit 82 × 75 mm oberer Öffnung, 78 mm Boden und 100 mm Höhe sowie CC01RD26DR mit 100 × 88 mm oberer Öffnung, 95 mm Boden und 95 mm Höhe.'));
  // 3. the H2 "Fragen vor der Bestellung" appears once (sidebar) instead of twice
  assert.equal(headings(html, 2).filter((heading) => heading === 'Fragen vor der Bestellung').length, 1);
  assert.ok(headings(html, 2).includes('Bestellbedingungen und Dokumente'));
  // 4. 50 000 is explicitly the custom-printing MOQ; no vague "individuelle Aufträge", no "ca. ein Monat"
  assert.doesNotMatch(text, /individuelle Aufträge/);
  assert.doesNotMatch(text, /Standard-Mindestmenge/);
  assert.doesNotMatch(text, /ca\.? ein(en)? Monat/);
  assert.ok(text.includes('Mindestbestellmenge: 30 000 Stück pro Artikel, bei Aufträgen mit individuellem Druck 50 000 Stück pro Artikel.'));
  for (const sentence of text.match(/[^.]*50 000[^.]*\./g)) assert.match(sentence, /individuell|bedruckt/, sentence);
});

test('German Dönerbox page keeps the site-wide order: summary, size table, printing, ordering terms, FAQ', async () => {
  const html = await main();
  const order = ['<h1', '<table', 'Dönerbox bedrucken lassen</h2>', 'Bestellbedingungen und Dokumente</h2>', 'Häufige Fragen zur Dönerbox</h2>', 'Ähnliche Produkte'].map((marker) => html.indexOf(marker));
  assert.ok(order.every((index) => index >= 0), String(order));
  assert.deepEqual([...order].sort((a, b) => a - b), order);
  assert.equal((html.match(/<table\b/g) || []).length, 1);
  for (const code of ['CC01RD16DR', 'CC01RD26DR']) assert.ok(html.includes(`>${code}<`), code);
});

test('the optional bodyOrderingHeading only changes the product body H2 and falls back to orderingHeading', () => {
  const entry = { summary: 'S', specificationHeading: 'Spec', comparisonHtml: '<p>C</p>', orderingHeading: 'Fragen vor der Bestellung', documentScope: 'D', orderTerms: 'T', faq: '<p>F</p>' };
  const ui = { specificationHeaders: {} };
  const facts = { tables: [] };
  assert.match(localizedProductBody(entry, facts, ui), /<h2>Fragen vor der Bestellung<\/h2>/);
  const withBody = localizedProductBody({ ...entry, bodyOrderingHeading: 'Bestellbedingungen und Dokumente' }, facts, ui);
  assert.match(withBody, /<h2>Bestellbedingungen und Dokumente<\/h2>/);
  assert.doesNotMatch(withBody, /Fragen vor der Bestellung/);
});

test('German locale file no longer contains the stray Chinese full stop and the round-base box description is clean', async () => {
  const raw = await readFile(new URL('../data/locales/de.json', import.meta.url), 'utf8');
  assert.equal(raw.includes('。'), false);
  assert.doesNotMatch(raw, /[\u3000-\u303f\uff00-\uffef]/);
  const html = await read(ROUND);
  const description = decode(html.match(/<meta name="description" content="([^"]*)"/)[1]);
  assert.equal(description, 'Speiseboxen mit rundem Boden. Vergleichen Sie Modelle, Artikelnummern und Maße aus dem Katalog und fragen Sie Ihre Auswahl an.');
  assert.doesNotMatch(html.match(/<head>[\s\S]*<\/head>/)[0], /。/);
});

test('only the German Dönerbox entry gained h1, seoTitle and bodyOrderingHeading; other languages and the English page are unchanged', async () => {
  for (const language of ['fr', 'es', 'ar', 'zh']) {
    const entries = Object.entries(localeData(language).content).filter(([key]) => key.startsWith('product:'));
    for (const [key, entry] of entries) {
      for (const field of ['h1', 'seoTitle', 'bodyOrderingHeading']) assert.equal(field in entry, false, `${language}:${key}:${field}`);
    }
  }
  const de = localeData('de').content;
  const german = Object.entries(localeData('de').content).filter(([key, entry]) => key.startsWith('product:') && ['h1', 'seoTitle', 'bodyOrderingHeading'].some((field) => field in entry));
  assert.deepEqual(german.map(([key]) => key), ['product:doner-box']);
  const english = await read('/products/food-boxes-containers/paper-food-boxes/doner-box/');
  assert.deepEqual(headings(english, 1), ['Paper Kebab Box, 2 Sizes']);
  assert.match(english, /<title>Paper Kebab Box in 2 Sizes \| Corncomp<\/title>/);
});
