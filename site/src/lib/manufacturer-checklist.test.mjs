import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { parse } from 'parse5';
import { checklistLanguages, checklistArticle, checklistRoute, checklistAlternates, checklistCopy } from './manufacturer-checklist.mjs';
import { routeFor } from './localization.mjs';
import { faqRoute } from './faq-routes.mjs';
const output = route => readFile(new URL(`../../dist${route}index.html`, import.meta.url), 'utf8');
const descendants = node => [node, ...(node.childNodes || []).flatMap(descendants)];
const text = node => descendants(node).filter(n => n.nodeName === '#text').map(n => n.value).join('').replace(/\s+/g, ' ').trim();
const attr = (node, name) => node.attrs?.find(item => item.name === name)?.value;
for (const language of checklistLanguages) {
  test(`manufacturer checklist ${language}: complete translation, same cover, matching FAQ and reciprocal language links`, async () => {
    const article = checklistArticle(language);
    const html = await output(article.route);
    const nodes = descendants(parse(html));
    assert.equal(attr(nodes.find(n => n.tagName === 'html'), 'lang'), language === 'zh' ? 'zh-CN' : language);
    assert.equal(attr(nodes.find(n => n.tagName === 'html'), 'dir'), language === 'ar' ? 'rtl' : 'ltr');
    assert.equal(nodes.filter(n => n.tagName === 'h1').length, 1);
    assert.equal(text(nodes.find(n => n.tagName === 'h1')), article.title);
    assert.ok(html.includes(`rel="canonical" href="https://corn-comp.com${article.route}"`));
    assert.doesNotMatch(html, /name="robots" content="noindex"/);
    const bodyNode = nodes.find(n => attr(n, 'class')?.includes('blog-article__body'));
    const bodyNodes = descendants(bodyNode);
    assert.equal(bodyNodes.filter(n => n.tagName === 'input' && attr(n, 'type') === 'checkbox').length, 29);
    assert.equal(bodyNodes.filter(n => n.tagName === 'h2').length, 8);
    const schemas = JSON.parse(html.match(/<script type="application\/ld\+json">([^<]*)<\/script>/)[1]);
    const schema = schemas.find(n => n['@type'] === 'Article');
    assert.equal(schema.datePublished, '2026-12-17');
    assert.equal(schema.dateModified, schema.datePublished);
    assert.equal(schema.inLanguage, language);
    assert.equal(schema.headline, article.title);
    assert.equal(schema.mainEntityOfPage, 'https://corn-comp.com' + article.route);
    assert.equal(schema.image, 'https://corn-comp.com' + article.featuredMedia.localPath);
    assert.ok(html.includes(`property="og:image" content="${schema.image}"`));
    assert.ok(nodes.some(n => n.tagName === 'img' && attr(n, 'src') === article.featuredMedia.localPath && attr(n, 'alt') === article.featuredMedia.alt));
    const questions = schemas.find(n => n['@type'] === 'FAQPage').mainEntity;
    assert.equal(questions.length, 6);
    const body = text(bodyNode);
    for (const question of questions) {
      assert.ok(body.includes(question.name), question.name);
      assert.ok(body.includes(question.acceptedAnswer.text), question.name);
    }
    for (const number of ['01526Q60104R001','CN24/00006923','RINA-COC-001953','10529571-1','352 g/m²','ASTM D6400']) assert.ok(body.includes(number), number);
    assert.doesNotMatch(body, /Canada|Montreal|01SJQ0010480001/);
    for (const { language: code, route } of checklistAlternates) {
      assert.ok(nodes.some(n => n.tagName === 'link' && attr(n, 'hreflang') === (code === 'zh' ? 'zh-CN' : code) && attr(n, 'href') === 'https://corn-comp.com' + route), code);
      assert.ok(nodes.some(n => n.tagName === 'a' && attr(n, 'href') === route), `language switch ${code}`);
    }
    assert.ok(nodes.some(n => n.tagName === 'link' && attr(n, 'hreflang') === 'x-default' && attr(n, 'href') === 'https://corn-comp.com' + checklistRoute('en')));
    const ids = new Set(bodyNodes.map(n => attr(n, 'id')).filter(Boolean));
    for (const node of bodyNodes.filter(n => n.tagName === 'a')) {
      const href = attr(node, 'href');
      if (href.startsWith('#')) assert.ok(ids.has(href.slice(1)), href);
      if (href.startsWith('https://corn-comp.com/')) {
        const path = new URL(href).pathname;
        assert.ok(language === 'en' ? !/^\/(fr|es|ar|zh|de)\//.test(path) : path.startsWith('/' + language + '/'), href);
        await output(path);
      }
    }
    assert.ok(html.includes(faqRoute(language)));
  });
  test(`manufacturer checklist ${language}: archive, factory, salad bowl and sitemap entries`, async () => {
    const route = checklistRoute(language);
    for (const page of [language === 'en' ? '/blog/' : `/${language}/blog/`, routeFor(language, 'architecture:about/factory'), routeFor(language, 'architecture:products/cups-bowls/salad-bowls')]) assert.ok((await output(page)).includes(`href="${route}"`), page);
    const blog = await output(language === 'en' ? '/blog/' : `/${language}/blog/`);
    const card = [...blog.matchAll(/<article class="story"[^>]*>[\s\S]*?<\/article>/g)].find(([card]) => card.includes(`href="${route}"`))?.[0];
    assert.ok(card.includes(checklistArticle(language).title));
    assert.ok(card.includes(checklistArticle(language).featuredMedia.localPath));
    assert.ok(card.includes(checklistCopy(language).sourcing));
    assert.ok((await readFile(new URL('../../dist/sitemap.xml', import.meta.url), 'utf8')).includes('https://corn-comp.com' + route));
  });
}
