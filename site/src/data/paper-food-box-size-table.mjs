// Batch 9: size and use summary for the Paper Food Boxes category (EN, ES, DE).
// Every size comes from the catalogue table on the linked product page; ranges run from the smallest to the largest listed item.
// use: key into USE labels; null = no use stated on the product page. mark: footnote keys.
export const PAPER_FOOD_BOX_SIZE_ROWS = [
  { slug: 'natural-kraft-menu-box', sizes: 7, top: '125 × 105 – 215 × 162', height: '35–90', use: 'mealBox', marks: ['k05'] },
  { slug: 'white-cardboard-menu-box', sizes: 7, top: '125 × 105 – 215 × 162', height: '35–90', use: null, marks: ['confirm'] },
  { slug: 'doner-box', sizes: 2, top: '82 × 75 – 100 × 88', height: '95–100', use: 'kebab', marks: [] },
  { slug: 'kraft-round-food-box', sizes: 5, top: '67 × 52 – 100 × 92', height: '75–112', use: null, marks: [] },
  { slug: 'white-round-food-box', sizes: 5, top: '67 × 52 – 100 × 92', height: '75–112', use: null, marks: [] },
  { slug: 'kraft-square-food-box', sizes: 4, top: '70 × 55 – 113 × 93', height: '63–110', use: null, marks: [] },
  { slug: 'white-cardboard-food-box', sizes: 4, top: '70 × 55 – 113 × 93', height: '63–110', use: 'foldTop', marks: [] },
  { slug: 'kraft-square-food-bow-pp-handle', sizes: 4, top: '70 × 55 – 113 × 93', height: '63–110', use: 'handleNeed', marks: [] },
  { slug: 'white-cardboard-food-box-pp-handle', sizes: 4, top: '70 × 55 – 113 × 93', height: '63–110', use: null, marks: [] },
  { slug: 'kraft-square-food-box-wire-handle', sizes: 3, top: '93 × 75 – 113 × 93', height: '85–110', use: null, marks: [] },
  { slug: 'white-cardboard-box-wire-handle', sizes: 3, top: '93 × 75 – 113 × 93', height: '85–110', use: 'handleBenefit', marks: [] },
  { slug: 'kraft-paper-tray', sizes: 6, top: '122 × 85 – 224 × 140', height: '27–58', use: null, marks: [] },
  { slug: 'two-compartment-paper-tray', sizes: 3, top: '94 × 65 – 115 × 85', height: '35–39', use: 'twoComp', marks: ['inferred'] },
  { slug: 'hot-dog-tray', sizes: 2, top: '230 × 75 – 280 × 80', height: '30–50', use: 'hotDog', marks: ['lw', 'inferred'] },
];
export const PAPER_FOOD_BOX_SIZE_TEXT = {
  en: {
    eyebrow: 'SIZE SUMMARY', title: 'Paper food box sizes at a glance',
    intro: 'A summary of the sizes listed on each product page. Ranges run from the smallest to the largest listed item. Open the product page for every item number, bottom size and carton quantity.',
    head: ['Product', 'Sizes listed', 'Top (mm)', 'Height (mm)', 'Use or feature stated on the product page'],
    none: '—',
    use: { mealBox: 'Takeaway meals, sides and mixed food portions', kebab: 'Doner kebab, wraps and similar takeaway portions', foldTop: 'Fold-top flaps lock closed; no separate lid needed', handleNeed: 'Takeaway portions that need a built-in carrying handle', handleBenefit: 'Takeaway portions that benefit from a built-in carrying handle', twoComp: 'Two compartments (from the product name)', hotDog: 'Hot dogs (from the product name)' },
    notes: { k05: 'The CC01B10K05 dimensions reproduce the current catalogue; the product page asks buyers to reconfirm them before ordering.', confirm: 'The product page notes that some catalogue details require confirmation; request the current specification.', lw: 'Length × width, as listed; this tray has no separate top measurement.', inferred: 'Inferred, not stated on the product page: the use comes from the product name, and for the 2-compartment tray the top and height are read from the listed L × W × H of the full tray.', dash: '— no specific use is stated on the product page.' },
  },
  es: {
    eyebrow: 'RESUMEN DE TAMAÑOS', title: 'Tamaños de las cajas de papel para alimentos',
    intro: 'Resumen de los tamaños que figuran en cada ficha de producto. Los rangos van del artículo más pequeño al más grande. Abra la ficha para ver cada número de artículo, la medida de la base y la cantidad por caja.',
    head: ['Producto', 'Tamaños', 'Parte superior (mm)', 'Altura (mm)', 'Uso o característica indicados en la ficha'],
    none: '—',
    use: { mealBox: 'Comidas para llevar, guarniciones y raciones mixtas', kebab: 'Döner kebab, wraps y raciones similares para llevar', foldTop: 'Solapas superiores que se cierran; no necesita tapa aparte', handleNeed: 'Raciones para llevar que necesitan un asa integrada', handleBenefit: 'Raciones para llevar que se benefician de un asa integrada', twoComp: 'Dos compartimentos (según el nombre del producto)', hotDog: 'Perritos calientes (según el nombre del producto)' },
    notes: { k05: 'Las medidas de CC01B10K05 reproducen el catálogo actual; la ficha pide reconfirmarlas antes de pedir.', confirm: 'La ficha indica que algunos datos del catálogo deben confirmarse; solicite la especificación actual.', lw: 'Largo × ancho, tal como figura; esta bandeja no tiene una medida superior aparte.', inferred: 'Deducido, no indicado en la ficha: el uso procede del nombre del producto y, en la bandeja de dos compartimentos, la parte superior y la altura se leen del largo × ancho × alto indicado para la bandeja completa.', dash: '— la ficha no indica un uso concreto.' },
  },
  de: {
    eyebrow: 'GRÖSSENÜBERSICHT', title: 'Größen der Lebensmittelboxen aus Papier im Überblick',
    intro: 'Eine Übersicht der Größen, die auf den einzelnen Produktseiten angegeben sind. Die Bereiche reichen vom kleinsten bis zum größten Artikel. Alle Artikelnummern, Bodenmaße und Kartonmengen finden Sie auf der jeweiligen Produktseite.',
    head: ['Produkt', 'Größen', 'Oben (mm)', 'Höhe (mm)', 'Einsatz oder Merkmal laut Produktseite'],
    none: '—',
    use: { mealBox: 'Speisen zum Mitnehmen, Beilagen und gemischte Portionen', kebab: 'Döner, Wraps und ähnliche Portionen zum Mitnehmen', foldTop: 'Faltdeckel mit verriegelnden Laschen; kein separater Deckel nötig', handleNeed: 'Portionen zum Mitnehmen, die einen integrierten Tragegriff brauchen', handleBenefit: 'Portionen zum Mitnehmen, bei denen ein integrierter Tragegriff hilft', twoComp: 'Zwei Fächer (laut Produktname)', hotDog: 'Hotdogs (laut Produktname)' },
    notes: { k05: 'Die Maße von CC01B10K05 geben den aktuellen Katalog wieder; laut Produktseite sind sie vor der Bestellung erneut zu bestätigen.', confirm: 'Laut Produktseite müssen einige Katalogangaben bestätigt werden; fordern Sie die aktuelle Spezifikation an.', lw: 'Länge × Breite wie angegeben; diese Schale hat kein separates Maß für oben.', inferred: 'Abgeleitet, nicht auf der Produktseite angegeben: Der Einsatz stammt aus dem Produktnamen; bei der Schale mit zwei Fächern sind Oben und Höhe aus Länge × Breite × Höhe der ganzen Schale abgelesen.', dash: '— auf der Produktseite ist kein bestimmter Einsatz angegeben.' },
  },
};
