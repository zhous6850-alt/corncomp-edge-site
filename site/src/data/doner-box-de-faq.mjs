// FAQPage JSON-LD for the German Dönerbox page /de/products/doner-box/, mirroring saladFaqSchema().
// The Q&A pairs are read from the same localized `faq` HTML that the page renders, so the schema
// always matches the visible FAQ text exactly.
export const DONER_BOX_DE_ROUTE = '/de/products/doner-box/';

const decode = (value) => value
  .replace(/<[^>]+>/g, '')
  .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
  .replace(/&#x([\da-f]+);/gi, (_, code) => String.fromCodePoint(parseInt(code, 16)))
  .replace(/&nbsp;/g, ' ')
  .replace(/&quot;/g, '"')
  .replace(/&amp;/g, '&')
  .replace(/\s+/g, ' ')
  .trim();

export function donerBoxFaqItems(faqHtml = '') {
  return [...faqHtml.matchAll(/<p>\s*<strong>([\s\S]*?)<\/strong>([\s\S]*?)<\/p>/g)]
    .map(([, question, answer]) => [decode(question), decode(answer)]);
}

export function donerBoxFaqSchema(language, product, entry) {
  if (language !== 'de' || product?.slug !== 'doner-box') return null;
  const items = donerBoxFaqItems(entry?.faq);
  if (items.length !== 5) throw new Error(`/de/products/doner-box/: expected 5 visible FAQs, found ${items.length}`);
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map(([name, text]) => ({ '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text } })),
  };
}
