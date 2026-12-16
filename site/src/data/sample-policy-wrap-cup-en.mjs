// English-only sample wording for /products/food-boxes-containers/wrap-boxes/cardboard-open-wrap-cup/.
// The source sentence lives in records.json, which stays unchanged; this override replaces it at render time,
// like the English white square food box copy. Sample policy confirmed by Cici on 2026-12-16:
// samples are free of charge; custom-printed samples require a plate fee (no amount stated).
export const WRAP_CUP_SAMPLE_SLUG = 'cardboard-open-wrap-cup';

const OLD = 'minimum order quantity, sample arrangements and costs, and production lead time for your order.';
const NEW = 'minimum order quantity, sample arrangements, and production lead time for your order. Samples are free of charge; custom-printed samples require a plate fee.';

export function withWrapCupSamplePolicy(product, language, html) {
  if (language !== 'en' || product?.slug !== WRAP_CUP_SAMPLE_SLUG) return html;
  if (html.split(OLD).length !== 2) throw new Error('Wrap cup sample sentence not found exactly once');
  return html.replace(OLD, NEW);
}
