import { parseFragment } from 'parse5';
import article from '../data/manufacturer-checklist.json' with { type: 'json' };
import translations from '../data/manufacturer-checklist-locales.json' with { type: 'json' };
import sourceSchema from '../data/manufacturer-checklist-schema.json' with { type: 'json' };
export const checklistLanguages = ['en', 'fr', 'es', 'ar', 'zh', 'de'];
export const checklistRoute = language => `${language === 'en' ? '' : '/' + language}/${article.slug}/`;
export const checklistLanguage = pathname => checklistLanguages.find(language => checklistRoute(language) === pathname) || null;
export const checklistAlternates = checklistLanguages.map(language => ({ language, route: checklistRoute(language) }));
export const checklistCopy = language => translations[language];
export function checklistArticle(language) {
  const copy = checklistCopy(language);
  return { ...article, route: checklistRoute(language), title: copy.title, alt: copy.alt, excerpt: copy.description, seo: { title: copy.seoTitle, description: copy.description }, featuredMedia: { ...article.featuredMedia, alt: copy.alt } };
}
const descendants = node => [node, ...(node.childNodes || []).flatMap(descendants)];
const text = node => descendants(node).filter(n => n.nodeName === '#text').map(n => n.value).join('').replace(/\s+/g, ' ').trim();
export function checklistSchema(language, bodyHtml) {
  const entry = checklistArticle(language);
  const copy = checklistCopy(language);
  const url = 'https://corn-comp.com' + entry.route;
  const nodes = descendants(parseFragment(bodyHtml));
  const faq = nodes.filter(node => node.tagName === 'section' && node.attrs?.some(attr => attr.name === 'class' && attr.value === 'faq-item'));
  return sourceSchema.map(source => {
    const schema = structuredClone(source);
    if (schema['@type'] === 'Article') Object.assign(schema, { '@id': url + '#article', headline: entry.title, name: entry.seo.title, description: entry.seo.description, inLanguage: language, mainEntityOfPage: url });
    if (schema['@type'] === 'BreadcrumbList') schema.itemListElement = [
      { '@type': 'ListItem', position: 1, name: copy.home, item: 'https://corn-comp.com' + (language === 'en' ? '/' : '/' + language + '/') },
      { '@type': 'ListItem', position: 2, name: copy.blog, item: 'https://corn-comp.com' + (language === 'en' ? '/blog/' : '/' + language + '/blog/') },
      { '@type': 'ListItem', position: 3, name: entry.seo.title, item: url },
    ];
    if (schema['@type'] === 'FAQPage') Object.assign(schema, { '@id': url + '#faq', inLanguage: language, mainEntity: faq.map(node => ({ '@type': 'Question', name: text(node.childNodes.find(n => n.tagName === 'h3')), acceptedAnswer: { '@type': 'Answer', text: text(node.childNodes.find(n => n.tagName === 'p')) } })) });
    return schema;
  });
}
