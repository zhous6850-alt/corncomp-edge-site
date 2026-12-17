import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { parse } from 'parse5';
import article from '../data/manufacturer-checklist.json' with { type: 'json' };
const output = route => readFile(new URL(`../../dist${route}index.html`, import.meta.url), 'utf8');
const descendants = node => [node, ...(node.childNodes || []).flatMap(descendants)];
const text = node => descendants(node).filter(n => n.nodeName === '#text').map(n => n.value).join('').replace(/\s+/g, ' ').trim();
test('manufacturer checklist publishes a complete English article with matching FAQ schema and dates', async () => {
  const html = await output(article.route);
  const nodes = descendants(parse(html));
  assert.equal(nodes.filter(n => n.tagName === 'h1').length, 1);
  assert.ok(html.includes(`rel="canonical" href="https://corn-comp.com${article.route}"`));
  assert.doesNotMatch(html, /name="robots" content="noindex"|hreflang="(?:de|fr|es|ar|zh)/);
  assert.equal(nodes.filter(n => n.tagName === 'input' && n.attrs.some(a => a.name === 'type' && a.value === 'checkbox')).length, 29);
  const schemas = JSON.parse(html.match(/<script type="application\/ld\+json">([^<]*)<\/script>/)[1]);
  const schema = schemas.find(n => n['@type'] === 'Article');
  assert.equal(schema.datePublished, '2026-12-17');
  assert.equal(schema.dateModified, schema.datePublished);
  const questions = schemas.find(n => n['@type'] === 'FAQPage').mainEntity;
  assert.equal(questions.length, 6);
  const body = text(nodes.find(n => n.tagName === 'main'));
  for (const question of questions) {
    assert.ok(body.includes(question.name), question.name);
    assert.ok(body.includes(question.acceptedAnswer.text), question.name);
  }
});
test('checklist is discoverable from its English source pages and sitemap without untranslated archive cards', async () => {
  for (const route of ['/blog/', '/about/factory/', '/products/cups-bowls/salad-bowls/']) {
    assert.ok((await output(route)).includes(`href="${article.route}"`), route);
  }
  for (const language of ['de', 'fr', 'es', 'ar', 'zh']) {
    assert.ok(!(await output(`/${language}/blog/`)).includes(article.route), language);
  }
  assert.ok((await readFile(new URL('../../dist/sitemap.xml', import.meta.url), 'utf8')).includes(`https://corn-comp.com${article.route}`));
});
