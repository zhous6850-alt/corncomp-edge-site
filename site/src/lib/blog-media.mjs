const covers = {
 'bpi-vs-fsc-certification':'blog-bpi-fsc',
 'pla-vs-bagasse-vs-fsc-paper':'blog-packaging-materials',
 'eu-single-use-plastics-directive-explained':'blog-eu-packaging',
 'us-state-plastic-packaging-laws-explained':'blog-us-packaging',
};
const coverAlts = {
 'us-state-plastic-packaging-laws-explained': {
  en: "Kraft takeaway boxes and paper bowls beside a US map on a warehouse desk",
  zh: "仓库桌面上的牛皮纸外卖盒、纸碗和一张美国地图",
  es: "Cajas kraft para llevar y boles de papel junto a un mapa de EE. UU. en un escritorio de almacén",
  de: "Kraft-Takeaway-Boxen und Papierschalen neben einer US-Karte auf einem Lagertisch",
  fr: "Boîtes kraft à emporter et bols en papier à côté d’une carte des États-Unis sur un bureau d’entrepôt",
  ar: "علب كرافت للطلبات الخارجية وأوعية ورقية بجانب خريطة للولايات المتحدة على مكتب في مستودع",
 },
 'eu-single-use-plastics-directive-explained': {
  en: "Kraft paper cup, fibre tray and straws on a desk",
  zh: "桌面上的牛皮纸杯、纤维托盘和吸管",
  es: "Vaso de papel kraft, bandeja de fibra y pajitas sobre un escritorio",
  de: "Kraftpapierbecher, Faserschale und Trinkhalme auf einem Schreibtisch",
  fr: "Gobelet en papier kraft, barquette en fibre et pailles sur un bureau",
  ar: "كوب ورقي كرافت وصينية من الألياف وماصات على مكتب",
 },
 'bpi-vs-fsc-certification': {
  en: "Two documents on a table beside a lidded kraft bowl, a kraft cup and straws",
  zh: "桌上的两份文件，旁边是带盖牛皮纸碗、牛皮纸杯和吸管",
  es: "Dos documentos sobre una mesa junto a un bol kraft con tapa, un vaso kraft y pajitas",
  de: "Zwei Dokumente auf einem Tisch neben einer Kraftschale mit Deckel, einem Kraftbecher und Strohhalmen",
  fr: "Deux documents sur une table à côté d’un bol kraft avec couvercle, d’un gobelet kraft et de pailles",
  ar: "وثيقتان على طاولة بجانب وعاء كرافت بغطاء وكوب كرافت وماصات",
 },
 'pla-vs-bagasse-vs-fsc-paper': {
  en: "Open white hinged container with toast, a round white lid and a kraft box with a window",
  zh: "装着吐司的白色翻盖餐盒、圆形白色盖子和带窗口的牛皮纸盒",
  es: "Envase blanco abierto con tapa abatible y tostadas, tapa redonda blanca y caja kraft con ventana",
  de: "Offene weiße Klappbox mit Toast, runder weißer Deckel und Kraftbox mit Sichtfenster",
  fr: "Boîte blanche à charnière ouverte avec des toasts, couvercle rond blanc et boîte kraft à fenêtre",
  ar: "علبة طعام بيضاء مفتوحة بغطاء متصل فيها توست، وغطاء أبيض دائري، وعلبة كرافت بنافذة",
 },
};
export function blogCoverPath(post) {
 if(post.slug==='how-to-verify-supplier-sustainability-certifications')return '/media/about/corncomp-certificate-preview.svg';
 return covers[post.slug] ? '/media/about/'+covers[post.slug]+'.webp' : post.featuredMedia?.localPath;
}
export function blogCoverAlt(post, language) {
 if(post.slug==='how-to-verify-supplier-sustainability-certifications')return 'BRCGS / FSC / ISO 9001 / BPI';
 return coverAlts[post.slug]?.[language] || '';
}
