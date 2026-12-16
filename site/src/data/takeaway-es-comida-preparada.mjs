// Spanish-only SEO copy for /es/aplicaciones/envases-para-llevar/ (ideas board row 22).
// Applied only on that exact route, so the shared dictionary strings keep feeding the Spanish
// applications overview (/es/aplicaciones/, which embeds this page) and the other languages unchanged.
// Products named here are the ones already linked in the page's "Envases para comida preparada" section.
export const ES_TAKEAWAY_ROUTE = '/es/aplicaciones/envases-para-llevar/';

export const ES_TAKEAWAY_TITLE = 'Envases para comida preparada y para llevar | Corncomp';
export const ES_TAKEAWAY_DESCRIPTION = 'Envases para comida preparada y para llevar: cajas de papel para comida y ensalada, cuencos, vasos para sopa y bolsas. Compare formatos y pida muestras.';

// Visible Spanish text (after dictionary translation) -> replacement, exact matches only.
export const ES_TAKEAWAY_TEXT = new Map([
  ['Envases para comida para llevar', 'Envases para comida preparada'],
  ['y platos preparados.', 'y para llevar.'],
  ['En la comida preparada para llevar, la caja es solo una parte del pedido.', 'En la comida preparada para llevar o a domicilio, la caja es solo una parte del pedido.'],
]);

export const isEsTakeawayRoute = (pathname) => {
  try { return decodeURI(pathname) === ES_TAKEAWAY_ROUTE; } catch { return pathname === ES_TAKEAWAY_ROUTE; }
};

const escapeHtml = (value) => value.replaceAll('&', '&amp;');

// Runs after the dictionary translation. Replaces whole text nodes only, and throws if an expected
// string is missing so a future copy change cannot silently drop the re-aim.
export function applyEsTakeawayCopy(result) {
  let html = result.html;
  for (const [from, to] of ES_TAKEAWAY_TEXT) {
    const needle = `>${escapeHtml(from)}<`;
    const count = html.split(needle).length - 1;
    if (count !== 1) throw new Error(`ES takeaway copy: expected one "${from}", found ${count}`);
    html = html.replace(needle, `>${escapeHtml(to)}<`);
  }
  const heading = result.heading
    .replace('Envases para comida para llevar', 'Envases para comida preparada')
    .replace('y platos preparados.', 'y para llevar.');
  return { html, heading };
}
