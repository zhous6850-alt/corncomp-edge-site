import assert from 'node:assert/strict';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { routeFor } from './localization.mjs';
import { faqRoute } from './faq-routes.mjs';

const dist = fileURLToPath(new URL('../../dist/', import.meta.url));
const page = (route) => readFileSync(join(dist, decodeURI(route), 'index.html'), 'utf8');
const LANGS = ['en', 'de', 'fr', 'es', 'ar', 'zh'];
const mainText = (html) => html.match(/<main[\s\S]*?<\/main>/)[0].replace(/<style[\s\S]*?<\/style>|<script[\s\S]*?<\/script>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
const schemas = (html) => [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap(([, json]) => { const value = JSON.parse(json); return Array.isArray(value) ? value : [value]; });
const htmlFiles = (dir = dist) => readdirSync(dir).flatMap((name) => {
  const path = join(dir, name);
  return statSync(path).isDirectory() ? htmlFiles(path) : name.endsWith('.html') ? [path] : [];
});

// Sample policy confirmed by Cici on 2026-12-16.
const HOME = {
  en: 'Samples are free of charge, up to one sleeve per item; the buyer pays the international courier. Samples usually ship the same day, and delivery time depends on the destination. Custom-printed samples require a plate fee.',
  de: 'Muster sind kostenlos, bis zu einer Stange pro Artikel; die internationale Kuriergebühr trägt der Käufer.',
  fr: 'Les échantillons sont gratuits, dans la limite d’un tube par article ; l’acheteur paie le transport express international.',
  es: 'Las muestras son gratuitas, hasta una manga por artículo; el comprador paga la mensajería internacional.',
  ar: 'العينات مجانية، بحد أقصى حزمة واحدة لكل صنف؛ ويتحمل المشتري تكلفة البريد السريع الدولي.',
  zh: '样品免费，每个型号最多一提；国际快递费由买方支付。',
};
const WORKFLOW_INTRO = {
  en: 'Samples are free of charge; the buyer pays the international courier. Samples usually ship the same day, and delivery time depends on the destination.',
  de: 'Muster sind kostenlos; die internationale Kuriergebühr trägt der Käufer.',
  fr: 'Les échantillons sont gratuits ; l’acheteur paie le transport express international.',
  es: 'Las muestras son gratuitas; el comprador paga la mensajería internacional.',
  ar: 'العينات مجانية، ويتحمل المشتري تكلفة البريد السريع الدولي.',
  zh: '样品免费，国际快递费由买方支付。',
};
const OLD = /sample or customisation charges|sample scope, cost|sample arrangements and costs|availability, charges and timing|Muster- oder Anpassungskosten|Kosten und Termine für Muster|Umfang, Kosten und Termin|costes de muestras o personalización|costes y plazos de muestras|alcance, coste y plazo|frais d’échantillons ou de personnalisation|frais et délais des échantillons|périmètre, le coût|رسوم العينات أو التخصيص|تكاليفها ومواعيدها|نطاق العينات? وتكلفتها|样品费或定制费|样品、定制和快递费用|样品范围、费用|样品是否可提供、费用/;

test('home and FAQ sample answers state the confirmed sample policy in all six languages', () => {
  for (const language of LANGS) {
    const home = mainText(page(language === 'en' ? '/' : `/${language}/`));
    assert.ok(home.includes(HOME[language]), `${language} home`);
    const faqHtml = page(faqRoute(language));
    assert.ok(mainText(faqHtml).includes(HOME[language]), `${language} FAQ`);
    const faq = schemas(faqHtml).find((node) => node['@type'] === 'FAQPage');
    assert.ok(faq.mainEntity.some((item) => item.acceptedAnswer.text.includes(HOME[language])), `${language} FAQPage JSON-LD`);
  }
  assert.ok(mainText(page('/design-preview/faq/')).includes(HOME.en));
});

test('custom packaging pages no longer imply sample charges; cup FAQ JSON-LD matches the visible answer', () => {
  for (const language of LANGS) {
    for (const key of ['architecture:custom-packaging', 'architecture:custom-packaging/custom-paper-straws', 'architecture:custom-packaging/custom-printed-paper-cups']) {
      assert.ok(mainText(page(routeFor(language, key))).includes(WORKFLOW_INTRO[language]), `${language} ${key}`);
    }
    const cups = page(routeFor(language, 'architecture:custom-packaging/custom-printed-paper-cups'));
    const faq = schemas(cups).find((node) => node['@type'] === 'FAQPage');
    const answers = faq.mainEntity.map((item) => item.acceptedAnswer.text);
    const visible = mainText(cups);
    for (const answer of answers) assert.ok(visible.includes(answer), `${language} cup FAQ JSON-LD equals visible text: ${answer}`);
    assert.ok(answers.some((text) => /cliché|Klischeegebühr|كليشيه|版费|plate fee/.test(text)), `${language} cup sample FAQ mentions the plate fee`);
  }
});

test('no built page keeps the old sample-charge wording, and the English wrap cup page is fixed without records.json', () => {
  for (const file of htmlFiles()) assert.doesNotMatch(readFileSync(file, 'utf8'), OLD, relative(dist, file));
  const wrap = mainText(page('/products/food-boxes-containers/wrap-boxes/cardboard-open-wrap-cup/'));
  assert.ok(wrap.includes('minimum order quantity, sample arrangements, and production lead time for your order. Samples are free of charge; custom-printed samples require a plate fee.'));
  const records = readFileSync(new URL('../data/records.json', import.meta.url), 'utf8');
  assert.ok(records.includes('sample arrangements and costs'), 'records.json source is unchanged');
  for (const language of ['de', 'fr', 'es', 'ar', 'zh']) assert.doesNotMatch(page(routeFor(language, 'product:cardboard-open-wrap-cup')), /plate fee|Klischeegebühr|版费/, language);
});
