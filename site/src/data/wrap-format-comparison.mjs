// Open burrito sleeve vs. windowed wrap box comparison for the wrap category page.
// Every number and item code below is copied from the English product tables in records.json
// (guarded by src/lib/bpi-and-wrap-followups.test.mjs). Localised text only translates the labels.
export const WRAP_COMPARISON_PRODUCTS = {
  sleeve: ['cardboard-open-wrap-cup', 'white-open-wrap-cup'],
  box: ['kraft-wrap-box-pla-window', 'cardboard-wrap-box-pla-window'],
};

export const WRAP_COMPARISON_FACTS = {
  sleeveKraft: ['CC01OWC100K', 'CC01OWC5.5K', 'CC01OWC135K', 'CC01OWC160K'],
  sleeveWhite: ['CC01OWC100', 'CC01OWC5.5', 'CC01OWC135', 'CC01OWC160'],
  boxKraft: ['CC01WRAP95', 'CC01WRAP140'],
  boxCardboard: ['CC01WRAP9SW', 'CC01WRAP140W'],
  heights: ['60/100', '72/120', '95/135', '120/160'],
  capacities: ['360', '430', '510', '630'],
  bottom: '60',
  boxSizes: ['150 × 95 × 53', '150 × 140 × 53'],
  boxPieces: ['600', '1000'],
};

const F = WRAP_COMPARISON_FACTS;
const codes = (list) => list.join(', ');
const h = F.heights.join(', ');
const cap = F.capacities.join(', ');

export const WRAP_FORMAT_COMPARISON = {
  en: {
    id: 'format-comparison', title: 'Open burrito sleeve or windowed wrap box?',
    intro: 'Both formats are for handheld wraps and burritos. This comparison uses only the catalogue values on the product pages; confirm the item, food fit and printing for your order.',
    caption: 'Open burrito sleeve compared with windowed wrap box', feature: 'Feature',
    sleeve: 'Open burrito sleeve (open wrap cup)', box: 'Windowed wrap box', pages: 'Product pages',
    rows: [
      ['Structure', 'Open top, lower front and higher back, no window.', 'Box with a clear PLA window.'],
      ['Use', 'Held in the hand while eating; the food stays visible.', 'Upright takeaway display with part of the food visible through the PLA window.'],
      ['Material', 'Natural kraft or white paperboard; paperboard weight selectable from 250–320 g/m².', 'Kraft or cardboard body with a PLA window.'],
      ['Listed sizes', `4 sizes · front/back height ${h} mm · bottom ${F.bottom} mm`, `2 sizes · L × W × H ${F.boxSizes[0]} mm and ${F.boxSizes[1]} mm`],
      ['Capacity', `Approx. ${cap} ml brim-full (estimates, not measured fill volumes).`, 'No capacity is stated in the catalogue; size to the filled food’s length, width and thickness.'],
      ['Packing', '50 pcs × 20 polybags per carton.', `${F.boxPieces[0]} pcs per carton (${F.boxSizes[0]}); 1,000 pcs per carton (${F.boxSizes[1]}).`],
      ['Item numbers', `Kraft: ${codes(F.sleeveKraft)}. White: ${codes(F.sleeveWhite)}.`, `Kraft: ${codes(F.boxKraft)}. Cardboard: ${codes(F.boxCardboard)}.`],
      ['Check with a sample', 'How the holder feels in the hand and how much food extends above the front and back edges.', 'Internal clearance and closure with the filled food; a PLA window does not confirm microwave, oven or temperature suitability.'],
    ],
    note: 'Use and display wording comes from the cardboard wrap box page; the kraft wrap box page lists size and packing only.',
  },
  de: {
    id: 'format-comparison', title: 'Offener Burritohalter oder Wrap-Box mit Fenster?',
    intro: 'Beide Formate sind für Wraps und Burritos zum Mitnehmen gedacht. Der Vergleich nutzt nur die Katalogwerte der Produktseiten; bestätigen Sie Artikel, Passform und Druck für Ihre Bestellung.',
    caption: 'Offener Burritohalter im Vergleich zur Wrap-Box mit Fenster', feature: 'Merkmal',
    sleeve: 'Offener Burritohalter (offener Wrapbecher)', box: 'Wrap-Box mit PLA-Fenster', pages: 'Produktseiten',
    rows: [
      ['Aufbau', 'Oben offen, vorne niedriger und hinten höher, ohne Fenster.', 'Box mit klarem PLA-Fenster.'],
      ['Einsatz', 'Wird beim Essen in der Hand gehalten; das Essen bleibt sichtbar.', 'Aufrechte Präsentation zum Mitnehmen; ein Teil des Essens ist durch das PLA-Fenster sichtbar.'],
      ['Material', 'Naturkraftpapier oder weißer Karton; Kartongewicht wählbar von 250–320 g/m².', 'Korpus aus Kraftpapier oder Karton mit PLA-Fenster.'],
      ['Gelistete Größen', `4 Größen · Vorder-/Rückhöhe ${h} mm · Boden ${F.bottom} mm`, `2 Größen · L × B × H ${F.boxSizes[0]} mm und ${F.boxSizes[1]} mm`],
      ['Fassungsvermögen', `Ca. ${cap} ml randvoll (Schätzwerte, keine gemessenen Füllvolumen).`, 'Im Katalog ist kein Fassungsvermögen angegeben; nach Länge, Breite und Dicke des gefüllten Lebensmittels wählen.'],
      ['Verpackung', '50 Stück × 20 Polybeutel je Karton.', `${F.boxPieces[0]} Stück je Karton (${F.boxSizes[0]}); 1.000 Stück je Karton (${F.boxSizes[1]}).`],
      ['Artikelnummern', `Kraftpapier: ${codes(F.sleeveKraft)}. Weiß: ${codes(F.sleeveWhite)}.`, `Kraftpapier: ${codes(F.boxKraft)}. Karton: ${codes(F.boxCardboard)}.`],
      ['Am Muster prüfen', 'Wie der Halter in der Hand liegt und wie weit das Essen über Vorder- und Rückkante hinausragt.', 'Innenraum und Verschluss mit dem gefüllten Lebensmittel; ein PLA-Fenster bestätigt keine Eignung für Mikrowelle, Ofen oder bestimmte Temperaturen.'],
    ],
    note: 'Angaben zu Einsatz und Präsentation stammen von der Seite der Wrap-Box aus Karton; die Seite der Wrap-Box aus Kraftpapier nennt nur Größe und Verpackung.',
  },
  fr: {
    id: 'format-comparison', title: 'Étui à burrito ouvert ou boîte à wrap avec fenêtre ?',
    intro: 'Les deux formats servent aux wraps et burritos à emporter. Cette comparaison reprend uniquement les valeurs du catalogue des pages produit ; confirmez la référence, l’adéquation à l’aliment et l’impression pour votre commande.',
    caption: 'Étui à burrito ouvert comparé à la boîte à wrap avec fenêtre', feature: 'Critère',
    sleeve: 'Étui à burrito ouvert (gobelet à wrap ouvert)', box: 'Boîte à wrap avec fenêtre PLA', pages: 'Pages produit',
    rows: [
      ['Structure', 'Ouvert sur le dessus, avant plus bas et arrière plus haut, sans fenêtre.', 'Boîte avec fenêtre PLA transparente.'],
      ['Usage', 'Se tient à la main pendant la consommation ; l’aliment reste visible.', 'Présentation à la verticale pour la vente à emporter ; une partie de l’aliment est visible par la fenêtre PLA.'],
      ['Matière', 'Kraft naturel ou carton blanc ; grammage du carton au choix de 250 à 320 g/m².', 'Corps en kraft ou en carton avec fenêtre PLA.'],
      ['Formats répertoriés', `4 formats · hauteur avant/arrière ${h} mm · fond ${F.bottom} mm`, `2 formats · L × l × H ${F.boxSizes[0]} mm et ${F.boxSizes[1]} mm`],
      ['Capacité', `Environ ${cap} ml à ras bord (estimations, pas des volumes de remplissage mesurés).`, 'Le catalogue n’indique aucune capacité ; choisissez selon la longueur, la largeur et l’épaisseur de l’aliment garni.'],
      ['Conditionnement', '50 pièces × 20 sachets polybag par carton.', `${F.boxPieces[0]} pièces par carton (${F.boxSizes[0]}) ; 1 000 pièces par carton (${F.boxSizes[1]}).`],
      ['Références', `Kraft : ${codes(F.sleeveKraft)}. Blanc : ${codes(F.sleeveWhite)}.`, `Kraft : ${codes(F.boxKraft)}. Carton : ${codes(F.boxCardboard)}.`],
      ['À vérifier sur échantillon', 'Prise en main et dépassement de l’aliment au-dessus des bords avant et arrière.', 'Jeu intérieur et fermeture avec l’aliment garni ; une fenêtre PLA ne confirme pas l’aptitude au micro-ondes, au four ni à une température donnée.'],
    ],
    note: 'Les indications d’usage et de présentation proviennent de la page de la boîte à wrap en carton ; celle de la boîte kraft ne donne que les dimensions et le conditionnement.',
  },
  es: {
    id: 'format-comparison', title: '¿Funda abierta para burritos o caja para wraps con ventana?',
    intro: 'Ambos formatos sirven para wraps y burritos para llevar. La comparación usa solo los valores del catálogo de las páginas de producto; confirme la referencia, el ajuste al alimento y la impresión para su pedido.',
    caption: 'Funda abierta para burritos frente a caja para wraps con ventana', feature: 'Característica',
    sleeve: 'Funda abierta para burritos (vaso abierto para wraps)', box: 'Caja para wraps con ventana de PLA', pages: 'Páginas de producto',
    rows: [
      ['Estructura', 'Abierta por arriba, frente más bajo y parte trasera más alta, sin ventana.', 'Caja con ventana transparente de PLA.'],
      ['Uso', 'Se sujeta con la mano al comer; el alimento queda visible.', 'Presentación vertical para llevar; parte del alimento se ve a través de la ventana de PLA.'],
      ['Material', 'Kraft natural o cartón blanco; gramaje del cartón a elegir entre 250 y 320 g/m².', 'Cuerpo de kraft o de cartón con ventana de PLA.'],
      ['Tamaños listados', `4 tamaños · altura frontal/trasera ${h} mm · base ${F.bottom} mm`, `2 tamaños · L × An × Al ${F.boxSizes[0]} mm y ${F.boxSizes[1]} mm`],
      ['Capacidad', `Aprox. ${cap} ml hasta el borde (estimaciones, no volúmenes de llenado medidos).`, 'El catálogo no indica capacidad; elija según la longitud, el ancho y el grosor del alimento preparado.'],
      ['Embalaje', '50 unidades × 20 bolsas de polietileno por caja.', `${F.boxPieces[0]} unidades por caja (${F.boxSizes[0]}); 1000 unidades por caja (${F.boxSizes[1]}).`],
      ['Referencias', `Kraft: ${codes(F.sleeveKraft)}. Blanco: ${codes(F.sleeveWhite)}.`, `Kraft: ${codes(F.boxKraft)}. Cartón: ${codes(F.boxCardboard)}.`],
      ['Comprobar con muestra', 'Cómo se siente en la mano y cuánto sobresale el alimento por los bordes frontal y trasero.', 'Espacio interior y cierre con el alimento preparado; una ventana de PLA no confirma aptitud para microondas, horno o una temperatura concreta.'],
    ],
    note: 'El uso y la presentación proceden de la página de la caja para wraps de cartón; la de la caja kraft solo indica tamaño y embalaje.',
  },
  zh: {
    id: 'format-comparison', title: '开口卷饼杯还是开窗卷饼盒？',
    intro: '两种形式都用于手持卷饼和墨西哥卷饼外带。本对比仅使用产品页上的目录数值；订单所需的型号、食品适配性和印刷请按所选产品确认。',
    caption: '开口卷饼杯与开窗卷饼盒对比', feature: '项目',
    sleeve: '开口卷饼杯（卷饼套筒）', box: '带 PLA 窗口的卷饼盒', pages: '产品页面',
    rows: [
      ['结构', '顶部开口，前低后高，无窗口。', '带透明 PLA 窗口的盒子。'],
      ['使用方式', '食用时手持；食物保持可见。', '竖放外带展示；可透过 PLA 窗口看到部分食物。'],
      ['材质', '原色牛皮纸或白卡纸；纸板克重可在 250–320 g/m² 中选择。', '牛皮纸或卡纸盒体，配 PLA 窗口。'],
      ['目录尺寸', `4 种尺寸 · 前/后高度 ${h} mm · 底部 ${F.bottom} mm`, `2 种尺寸 · 长 × 宽 × 高 ${F.boxSizes[0]} mm 和 ${F.boxSizes[1]} mm`],
      ['容量', `满口约 ${cap} ml（为估算值，非实测装填容量）。`, '目录未标注容量；请按装入食品的长、宽、厚度选择。'],
      ['包装', '每箱 50 个 × 20 袋（塑料袋）。', `每箱 ${F.boxPieces[0]} 个（${F.boxSizes[0]}）；每箱 1000 个（${F.boxSizes[1]}）。`],
      ['型号', `牛皮纸款：${codes(F.sleeveKraft)}。白卡款：${codes(F.sleeveWhite)}。`, `牛皮纸款：${codes(F.boxKraft)}。卡纸款：${codes(F.boxCardboard)}。`],
      ['建议用样品确认', '手持感受，以及食物高出前后边缘的程度。', '用装好的食品确认内部余量与闭合；PLA 窗口不代表适用于微波炉、烤箱或某一温度。'],
    ],
    note: '使用与展示描述来自卡纸卷饼盒页面；牛皮纸卷饼盒页面仅列出尺寸和包装。',
  },
  ar: {
    id: 'format-comparison', title: 'غلاف بوريتو مفتوح أم علبة راب بنافذة؟',
    intro: 'كلا الشكلين مخصص للفائف والبوريتو الجاهزة للأخذ. تعتمد المقارنة على قيم الكتالوج الواردة في صفحات المنتجات فقط؛ أكّد رقم الصنف وملاءمة الطعام والطباعة للطلب المحدد.',
    caption: 'مقارنة بين غلاف البوريتو المفتوح وعلبة الراب بنافذة', feature: 'الميزة',
    sleeve: 'غلاف بوريتو مفتوح (كوب راب مفتوح)', box: 'علبة راب بنافذة PLA', pages: 'صفحات المنتجات',
    rows: [
      ['البنية', 'مفتوح من الأعلى، الواجهة أخفض والخلف أعلى، دون نافذة.', 'علبة بنافذة PLA شفافة.'],
      ['الاستخدام', 'يُمسك باليد أثناء الأكل؛ ويبقى الطعام ظاهراً.', 'عرض عمودي للأخذ؛ يظهر جزء من الطعام عبر نافذة PLA.'],
      ['المادة', 'كرافت طبيعي أو كرتون أبيض؛ يمكن اختيار وزن الكرتون من 250 إلى 320 g/m².', 'جسم من الكرافت أو الكرتون مع نافذة PLA.'],
      ['المقاسات المدرجة', `4 مقاسات · الارتفاع الأمامي/الخلفي ${h} مم · القاعدة ${F.bottom} مم`, `مقاسان · الطول × العرض × الارتفاع ${F.boxSizes[0]} مم و${F.boxSizes[1]} مم`],
      ['السعة', `نحو ${cap} مل عند الامتلاء حتى الحافة (تقديرات وليست أحجام تعبئة مقيسة).`, 'لا يذكر الكتالوج سعة؛ اختر حسب طول الطعام المحضر وعرضه وسماكته.'],
      ['التعبئة', '50 قطعة × 20 كيس بولي لكل كرتونة.', `${F.boxPieces[0]} قطعة لكل كرتونة (${F.boxSizes[0]})؛ 1000 قطعة لكل كرتونة (${F.boxSizes[1]}).`],
      ['أرقام الأصناف', `كرافت: ${codes(F.sleeveKraft)}. أبيض: ${codes(F.sleeveWhite)}.`, `كرافت: ${codes(F.boxKraft)}. كرتون: ${codes(F.boxCardboard)}.`],
      ['افحصه بعينة', 'ملمسه في اليد ومقدار بروز الطعام فوق الحافتين الأمامية والخلفية.', 'المساحة الداخلية والإغلاق مع الطعام المحضر؛ نافذة PLA لا تؤكد صلاحيتها للميكروويف أو الفرن أو حرارة معينة.'],
    ],
    note: 'صياغة الاستخدام والعرض مأخوذة من صفحة علبة الراب الكرتونية؛ أما صفحة علبة الكرافت فتذكر المقاس والتعبئة فقط.',
  },
};
