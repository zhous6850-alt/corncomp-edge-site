import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import test from 'node:test';
import { routeFor } from './localization.mjs';

const dist = new URL('../../dist/', import.meta.url);
const read = (route) => readFile(new URL(route.replace(/^\//, '') + 'index.html', dist), 'utf8');
const decode = (text) => text.replaceAll('&amp;', '&');
const visibleText = (html) => decode(html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' '));

async function htmlFiles(dir = dist, prefix = '') {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) out.push(...await htmlFiles(new URL(entry.name + '/', dir), prefix + entry.name + '/'));
    else if (entry.name.endsWith('.html')) out.push(prefix + entry.name);
  }
  return out;
}

test('office phone is shown as +86-574-86961222 everywhere in the built site and llms.txt', async () => {
  const files = await htmlFiles();
  assert.ok(files.length > 800);
  let footers = 0;
  for (const file of files) {
    const html = await readFile(new URL(file, dist), 'utf8');
    assert.doesNotMatch(html, /0086-574-86961222|tel:008657486961222|\+86 574 8696 1222|\+86 57486961222/, file);
    if (html.includes('footer-contact-item')) {
      footers++;
      assert.match(html, /<a href="tel:\+8657486961222"[^>]*><bdi[^>]*>\+86-574-86961222<\/bdi><\/a>/, file);
    }
    for (const match of html.matchAll(/"telephone":"([^"]*)"/g)) assert.equal(match[1], '+86-574-86961222', file);
  }
  assert.ok(footers > 800, `footers checked: ${footers}`);
  const llms = await readFile(new URL('llms.txt', dist), 'utf8');
  assert.match(llms, /sam\.zhou@corn-comp\.com or call \+86-574-86961222/);
  assert.doesNotMatch(llms, /0086-574|\+86 574/);
});

test('contact pages in all six languages show +86-574-86961222 and WhatsApp numbers are unchanged', async () => {
  for (const language of ['en', 'zh', 'fr', 'es', 'de', 'ar']) {
    const html = await read(routeFor(language, 'architecture:contact'));
    assert.ok(html.includes('+86-574-86961222'), language);
    assert.ok(!html.includes('+86 574 8696 1222'), language);
    assert.ok(html.includes('+65 8160 3123') || html.includes('wa.me/6581603123'), language);
  }
  const home = await read('/');
  assert.match(home, /\+65 8160 3123/);
  assert.match(home, /\+86 138 0663 2002/);
});

test('German leftover machine translations are gone from the built German pages', async () => {
  const files = (await htmlFiles()).filter((file) => file.startsWith('de/'));
  assert.ok(files.length > 100);
  const banned = [/Referenz(?!bild|nummer|en\b)/, /\bBezug\b und den Durchmesser/, /verschlüsselte/, /Mindestmenge und Zeitpunkt/, /richtige Referenz/];
  const allowed = ['BPI-Referenzen', 'BPI-Referenz', 'Referenznummer', 'Referenzbild', 'als Referenz', 'GMP-Bezug', 'Bechergröße (Referenz)', 'mit Bezug auf GMP', 'unter Bezug auf GMP', 'unter der Referenz 10529571-1', 'in Bezug auf Ihre Artikelnummer'];
  for (const file of files) {
    let text = visibleText(await readFile(new URL(file, dist), 'utf8'));
    for (const phrase of allowed) text = text.replaceAll(phrase, '');
    for (const pattern of banned) assert.doesNotMatch(text, pattern, `${file}: ${pattern}`);
  }
});

test('flagged German sentences are corrected with the original meaning', async () => {
  const lid = visibleText(await read('/de/products/cardboard-lid/'));
  assert.ok(lid.includes('Materialdokumentation, Druck, Kennzeichnung, Zertifizierungsumfang, Mindestmenge und Produktionszeitplan hängen von der im Angebot genannten Bestellung ab.'));
  for (const route of ['/de/products/ripple-natural-kraft-paper-cup-horizon-style/', '/de/products/ripple-natural-kraft-paper-cup-vertical-style/']) {
    assert.ok(visibleText(await read(route)).includes('Geben Sie Artikelnummer, Menge und Druckanforderungen an.'), route);
  }
  for (const route of ['/de/products/pla-lid-for-coffee-cup-black/', '/de/products/pla-lid-for-coffee-cup-white/']) {
    const text = visibleText(await read(route));
    assert.ok(text.includes('Geben Sie die Artikelnummer und den gewünschten Durchmesser an, um ein Angebot oder eine Probe anzufordern.'), route);
    assert.ok(text.includes('Bechergröße (Referenz)'), route);
  }
  for (const route of ['/de/products/white-cardboard-box-wire-handle/', '/de/products/kraft-square-food-bow-pp-handle/']) {
    assert.ok(visibleText(await read(route)).includes('Ja. Geben Sie die Artikelnummer an; Druck, Mindestmenge und Lieferzeit werden für den ausgewählten Artikel und die Bestellung bestätigt.'), route);
  }
  const iceCream = visibleText(await read(routeFor('de', 'product:kraft-colour-ice-cream-cup')));
  assert.ok(iceCream.includes('Fragen Sie, welche Dokumente für den ausgewählten Artikel, das Material, die Kennzeichnung und die Bestellung gelten.'));
  const soupLid = visibleText(await read('/de/products/cardboard-lid/'));
  assert.ok(soupLid.includes('Fragen Sie nach Produkt- und Materialdokumenten, die für den genauen Artikel und die Anforderungen des Zielmarktes gelten.'));
  const wrap = visibleText(await read('/de/products/cardboard-open-wrap-cup/'));
  assert.ok(wrap.includes('Ob diese Dokumente für das Produkt, das Material, die Kennzeichnung und die Bestellung gelten, muss für die ausgewählte Artikelnummer und die Bestellung bestätigt werden.'));
  const bagasse = visibleText(await read('/de/products/bamboo-paper-soup-cup/'));
  assert.ok(bagasse.includes('für das im Angebot genannte Produkt und den Zielmarkt'));
});

test('certificate scope statements keep their qualifications', async () => {
  const straw = visibleText(await read('/de/products/bendy/'));
  assert.ok(straw.includes('unter der Referenz 10529571-1'), 'BPI certificate reference number unchanged');
  const locale = JSON.parse(await readFile(new URL('../data/locales/de.json', import.meta.url), 'utf8'));
  const scopes = Object.values(locale.content).map((entry) => entry.documentScope).filter(Boolean).join('\n');
  assert.doesNotMatch(scopes, /Referenz, Material|genaue Referenz|auf Referenz/);
});
