// Spanish-only additions for /es/aplicaciones/envases-para-comida-rapida/ (board item "西语快餐包装应用页").
// Injected after dictionary translation and only on that exact route, so the Spanish applications overview
// (which embeds this page) and all other languages stay unchanged.
// Every product, item number and dimension below is copied from the English product tables in records.json;
// uses are those stated on the product pages. Chicken/nuggets are left out: no site product states that use.
import { routeFor } from '../lib/localization.mjs';

export const ES_FAST_FOOD_ROUTE = '/es/aplicaciones/envases-para-comida-rapida/';

export const isEsFastFoodRoute = (pathname) => {
  try { return decodeURI(pathname) === ES_FAST_FOOD_ROUTE; } catch { return pathname === ES_FAST_FOOD_ROUTE; }
};

const link = (slug) => routeFor('es', `product:${slug}`);

export const ES_FAST_FOOD_ROWS = [
  {
    menu: 'Hamburguesas',
    products: [
      { slug: 'natural-kraft-hamburger-box', name: 'Caja kraft para hamburguesas, 5 tamaños', detail: 'Clamshell de kraft natural que se cierra alrededor del alimento; indicada para hamburguesas, sándwiches y otros alimentos para llevar.' },
      { slug: 'corrugated-hamburger-box', name: 'Cajas de hamburguesa de cartón ondulado', detail: 'Cartón ondulado.' },
    ],
    sizes: 'Ambas series: CC01HAMK105 / CC01HAMC105 105 × 105 × 85 mm; CC01HAMK120 / CC01HAMC120 120 × 120 × 70 mm; CC01HAMK160 / CC01HAMC160 160 × 155 × 90 mm; CC01HAMK165 / CC01HAMC165 165 × 165 × 50 mm; CC01HAMK180 / CC01HAMC180 180 × 165 × 75 mm.',
  },
  {
    menu: 'Patatas fritas',
    products: [
      { slug: 'kraft-french-fries-box', name: 'Cajas kraft para patatas fritas', detail: '' },
      { slug: 'natural-kraft-closed-snack-cup', name: 'Vaso kraft para patatas fritas con cierre superior, 3 tamaños', detail: 'Forma curva con cierre superior; indicada para patatas fritas y otros aperitivos para llevar.' },
    ],
    sizes: 'Cajas: CC01FR154 altura frontal/trasera 96 / 154 mm; CC01FR17 118 / 170 mm; ancho 115 mm. Vasos: CC01CSC117K, CC01CSC140K y CC01CSC160K, alturas 117, 140 y 160 mm, fondo 60 mm.',
  },
  {
    menu: 'Patatas fritas con salsa',
    products: [
      { slug: 'frite-cone-kraft', name: 'Cono kraft para patatas fritas, 3 tamaños', detail: 'Cono con compartimento para salsa; indicado para patatas fritas, aros de cebolla y aperitivos secos similares.' },
      { slug: 'frite-cone-black', name: 'Cono negro para patatas fritas, 3 tamaños', detail: 'Cono con compartimento para salsa, acabado negro.' },
    ],
    sizes: 'CC01FCK20 / CC01FCB20: altura del cono 145 mm, compartimento para salsa 20 mm, ancho 117 mm. CC01FCK23 / CC01FCB23: 165 mm, 23 mm, 134 mm. CC01FCK28 / CC01FCB28: 230 mm, 28 mm, 167 mm. Las dimensiones no indican capacidad de salsa ni estanqueidad.',
  },
  {
    menu: 'Wraps, burritos y sándwiches enrollados',
    products: [
      { slug: 'cardboard-wrap-box-pla-window', name: 'Caja para wraps con ventana de PLA, 2 tamaños', detail: 'Cuerpo de cartón con ventana transparente de PLA; indicada para wraps, burritos y sándwiches enrollados.' },
      { slug: 'kraft-wrap-box-pla-window', name: 'Cajas kraft para wraps con ventana PLA', detail: 'Cuerpo kraft con ventana de PLA.' },
    ],
    sizes: 'CC01WRAP9SW / CC01WRAP95: 150 × 95 × 53 mm. CC01WRAP140W / CC01WRAP140: 150 × 140 × 53 mm.',
  },
  {
    menu: 'Wraps y burritos para comer con la mano',
    products: [
      { slug: 'cardboard-open-wrap-cup', name: 'Funda kraft para burritos, 4 tamaños', detail: 'Soporte abierto, más bajo delante y más alto detrás; indicado para wraps, burritos, patatas fritas, perritos calientes y otros alimentos para llevar que se comen con la mano.' },
    ],
    sizes: 'CC01OWC100K: altura frontal/trasera 60 / 100 mm; CC01OWC5.5K: 72 / 120 mm; CC01OWC135K: 95 / 135 mm; CC01OWC160K: 120 / 160 mm; fondo 60 mm.',
  },
  {
    menu: 'Sándwiches',
    products: [
      { slug: 'natural-kraft-sandwich-box-pla-window', name: 'Caja kraft para sándwiches con ventana de PLA, 4 tamaños', detail: 'Cartón kraft natural con ventana transparente de PLA; indicada para sándwiches preparados y otros alimentos preparados para llevar.' },
    ],
    sizes: 'CC01TSB2612KW: 123 × 123 × 260 mm; CC01TSB5212KW: 123 × 123 × 520 mm; CC01TSB7212KW: 123 × 123 × 720 mm; CC01TSB8512KW: 123 × 123 × 820 mm.',
  },
  {
    menu: 'Perritos calientes',
    products: [
      { slug: 'hot-dog-tray', name: 'Bandejas para perritos calientes', detail: '' },
    ],
    sizes: 'CCHDT230: 230 × 75 × 50 mm. CCHDT280: 280 × 80 × 30 mm.',
  },
];

export const ES_FAST_FOOD_FAQ = [
  ['¿Qué envase conviene para patatas fritas con salsa?', 'Los conos para patatas fritas, en kraft o negros, tienen un compartimento para salsa. Hay tres tamaños, con una altura del compartimento para salsa de 20, 23 y 28 mm. Esa altura se mide verticalmente desde su base hasta el borde, y las dimensiones no indican capacidad de salsa ni estanqueidad, así que conviene probar una muestra con sus patatas y su salsa.'],
  ['¿Qué envases hay para hamburguesas para llevar?', 'Hay cajas kraft para hamburguesas y cajas de hamburguesa de cartón ondulado, ambas en cinco tamaños, desde 105 × 105 × 85 mm hasta 180 × 165 × 75 mm. La caja kraft es un clamshell de kraft natural que se cierra alrededor del alimento. Compare las medidas del alimento preparado con el espacio interior y compruebe el ajuste y el cierre con una muestra.'],
  ['¿Qué diferencia hay entre una caja para wraps y una funda para burritos?', 'La caja para wraps con ventana de PLA es una caja con ventana transparente, indicada para wraps, burritos y sándwiches enrollados, en dos tamaños: 150 × 95 × 53 mm y 150 × 140 × 53 mm. La funda kraft para burritos es un soporte abierto, más bajo delante y más alto detrás, en cuatro tamaños, indicado para wraps, burritos, patatas fritas, perritos calientes y otros alimentos para llevar que se comen con la mano.'],
];

const esc = (value) => String(value).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const STYLE = `<style>
.es-menu-guide{padding:56px 0;border-top:1px solid #d4ddcf;color:#1c3927}.es-menu-guide h2{font-size:clamp(28px,3vw,38px);line-height:1.15;letter-spacing:-.03em;margin:0 0 16px}.es-menu-guide>p{color:#657064;line-height:1.65;max-width:820px;margin:0 0 22px}
.es-menu-guide table{width:100%;border-collapse:collapse;background:#fff;border:1px solid #d4ddcf;font-size:14px;line-height:1.6}.es-menu-guide th,.es-menu-guide td{padding:14px 16px;border-bottom:1px solid #d4ddcf;text-align:left;vertical-align:top}.es-menu-guide thead th{background:#1c3927;color:#fffdf8;font-size:13px}.es-menu-guide tbody th{width:18%;background:#f7f9f4;font-weight:700}.es-menu-guide td{color:#35503b}
.es-menu-guide ul{margin:0;padding:0;list-style:none}.es-menu-guide li+li{margin-top:10px}.es-menu-guide a{font-weight:700;text-underline-offset:4px}.es-menu-guide .es-menu-detail{display:block;font-weight:400;color:#657064}
.es-menu-guide .es-faq-item{padding:8px 0 14px;max-width:860px}.es-menu-guide .es-faq-item h3{font-size:18px;margin:0 0 6px}.es-menu-guide .es-faq-item p{margin:0;color:#4c5d51;line-height:1.7}
@media(max-width:760px){.es-menu-guide table,.es-menu-guide tbody,.es-menu-guide tr,.es-menu-guide td,.es-menu-guide tbody th{display:block;width:100%}.es-menu-guide thead{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}.es-menu-guide td{padding-top:4px;border-bottom:0}.es-menu-guide td::before{content:attr(data-label);display:block;font-size:11px;font-weight:700;letter-spacing:.06em;color:#587253}.es-menu-guide tr{border-bottom:1px solid #d4ddcf}}
</style>`;

export function esFastFoodSectionHtml() {
  const rows = ES_FAST_FOOD_ROWS.map((row) => `<tr><th scope="row">${esc(row.menu)}</th><td data-label="Envase del catálogo"><ul>${row.products.map((p) => `<li><a href="${link(p.slug)}">${esc(p.name)}</a>${p.detail ? `<span class="es-menu-detail">${esc(p.detail)}</span>` : ''}</li>`).join('')}</ul></td><td data-label="Medidas indicadas en la ficha">${esc(row.sizes)}</td></tr>`).join('');
  const faq = ES_FAST_FOOD_FAQ.map(([q, a]) => `<div class="es-faq-item"><h3>${esc(q)}</h3><p>${esc(a)}</p></div>`).join('');
  return `${STYLE}<section id="elegir-por-menu" class="es-menu-guide" aria-labelledby="elegir-por-menu-title"><h2 id="elegir-por-menu-title">Elegir envase por menú</h2><p>Esta tabla relaciona platos habituales de comida rápida con envases del catálogo Corncomp. Las medidas son las indicadas en cada ficha de producto, en mm. Compruebe con una muestra el ajuste, el cierre y el comportamiento con su alimento antes de pedir.</p><table><thead><tr><th scope="col">Plato del menú</th><th scope="col">Envase del catálogo</th><th scope="col">Medidas indicadas en la ficha</th></tr></thead><tbody>${rows}</tbody></table></section>`
    + `<section id="preguntas-frecuentes" class="es-menu-guide" aria-labelledby="preguntas-frecuentes-title"><h2 id="preguntas-frecuentes-title">Preguntas frecuentes sobre envases para comida rápida</h2>${faq}</section>`;
}

export function esFastFoodFaqSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: ES_FAST_FOOD_FAQ.map(([name, text]) => ({ '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text } })),
  };
}

// Insert the section before "ANTES DE COMPONER EL MENÚ" (#order-check). Throws if the anchor is missing.
export function applyEsFastFoodContent(result) {
  const anchor = '<section id="order-check"';
  const count = result.html.split(anchor).length - 1;
  if (count !== 1) throw new Error(`ES fast food page: expected one ${anchor}, found ${count}`);
  return { html: result.html.replace(anchor, `${esFastFoodSectionHtml()}${anchor}`), heading: result.heading };
}
