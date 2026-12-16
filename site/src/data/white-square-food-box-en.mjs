// English-only SEO copy for /products/food-boxes-containers/square-food-boxes/white-cardboard-food-box/
// (ideas board row 30, 2026-12-14). Kept out of records.json so the translation sourceHash values stay valid
// and the other languages keep their reviewed copy. Facts repeat the page text: fold-top closure, top flaps
// lock closed, no separate lid needed (confirmed by Cici on 2026-11-27), four sizes CC01PAIL8–CC01PAIL32.
export const WHITE_SQUARE_FOOD_BOX_SLUG = 'white-cardboard-food-box';

export const WHITE_SQUARE_FOOD_BOX_EN = {
  h1: 'White Square Cardboard Food Box',
  seoTitle: 'White Square Cardboard Food Box, Fold-Top, 4 Sizes | Corncomp',
  description: 'White square cardboard food box with a fold-top closure: the top flaps lock closed, so no separate lid is needed. Four sizes (CC01PAIL8 to CC01PAIL32), 63–110 mm high.',
};

export const WHITE_SQUARE_FOOD_BOX_FAQ = {
  heading: 'Frequently asked questions',
  question: 'Does it come with a lid?',
  answer: 'No separate lid is needed. The box has a fold-top closure: the top flaps fold over and lock closed.',
};

export const isEnglishWhiteSquareFoodBox = (product, language) => language === 'en' && product?.slug === WHITE_SQUARE_FOOD_BOX_SLUG;

export function withWhiteSquareFoodBoxFaq(product, language, html) {
  if (!isEnglishWhiteSquareFoodBox(product, language)) return html;
  const { heading, question, answer } = WHITE_SQUARE_FOOD_BOX_FAQ;
  return `${html}\n<section id="faq" class="product-faq"><h2>${heading}</h2><h3>${question}</h3><p>${answer}</p></section>`;
}

export function whiteSquareFoodBoxFaqSchema(product, language, route) {
  if (!isEnglishWhiteSquareFoodBox(product, language)) return null;
  const { question, answer } = WHITE_SQUARE_FOOD_BOX_FAQ;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `https://corn-comp.com${route}#faq`,
    mainEntity: [{ '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer } }],
  };
}
