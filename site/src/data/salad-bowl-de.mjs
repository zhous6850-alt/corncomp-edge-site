// German-only copy for /de/products/cups-bowls/salad-bowls/ (writer brief 2026-12-08).
// Coatings (PE, PLA, water-based), MOQ, lead time and printing come from Corncomp-confirmed facts; no
// performance, compostability, microwave, grease/water-resistance or certification claim is made here.
export const SALAD_BOX_ROUTE = '/de/products/food-boxes-containers/salad-boxes/';
export const SALAD_BOX_LINK_TEXT = 'Salatboxen mit Fenster ansehen';

export const SALAD_DE = {
  seoTitle: 'Salatschalen, Salatboxen & Bowl Verpackung',
  h1: 'Salatschalen und Salatboxen für Bowls und Salate to go',
  description: 'Salatschalen für Bowls to go: Kraftpapier oder Weißkarton, 500–1500 mL, PE-, PLA- oder wasserbasierte Beschichtung, passende Deckel. Auch Salatboxen mit Fenster.',
  boxIntro: 'Sie suchen eine Box mit Sichtfenster? Salatboxen sind eine eigene Kategorie:',
  coatings: {
    id: 'salad-coatings',
    title: 'Beschichtung: PE, PLA oder wasserbasiert',
    text: 'Die Salatschalen sind mit PE-, PLA- oder wasserbasierter Beschichtung erhältlich. Geben Sie bei der Anfrage an, welche Beschichtung Sie benötigen. Die Beschichtungsart allein belegt weder Temperatureignung noch Kompostierbarkeit; bestätigen Sie die für Ihre Anwendung erforderlichen Eigenschaften vor der Bestellung.',
  },
  versus: {
    id: 'salad-bowl-or-box',
    title: 'Salatschale oder Salatbox',
    bowl: 'Die Salatschale ist eine runde, offene Schale in sechs Nennvolumen von 500 bis 1500 mL. Der Deckel wird separat gewählt: Papier, PLA, PP oder PET.',
    box: 'Die Salatbox ist eine Box aus Kraftpapier oder weißem Karton mit transparentem PLA- oder PET-Fenster, um frische Lebensmittel zu präsentieren. Sie hat eine eigene Kategorie.',
    cta: 'Salatboxen mit Fenster ansehen',
  },
  faqTitle: 'Häufige Fragen zu Salatschalen',
  faq: [
    ['Welche Beschichtungen sind für die Salatschalen erhältlich?', 'Die Salatschalen sind mit PE-, PLA- oder wasserbasierter Beschichtung erhältlich. Geben Sie bei der Anfrage an, welche Beschichtung Sie benötigen.'],
    ['Welche Deckel gibt es für die Salatschalen?', 'Deckel gibt es aus Papier, PET, PP und PLA, jeweils für die Nenndurchmesser 150 mm und 185 mm. Gleiche Nenndurchmesser belegen keine Passform: Bestätigen Sie die genauen Schalen- und Deckelnummern gemeinsam und prüfen Sie die Kombination vor der Festlegung anhand von Mustern.'],
    ['Können die Salatschalen individuell bedruckt werden?', 'Ja, sowohl die Kraftpapier- als auch die Weißkartonschalen können individuell bedruckt werden. Nennen Sie Artikel, Menge und Druckmotiv, damit wir ein Angebot erstellen können.'],
    ['Wie hoch sind Mindestbestellmenge und Lieferzeit?', 'Die Mindestbestellmenge beträgt 30 000 Stück pro Artikel bzw. 50 000 Stück pro Artikel bei Aufträgen mit individuellem Druck. Die Lieferzeit beträgt etwa 30 Tage nach Auftragsbestätigung. Für Deckel werden Mindestmenge und Lieferzeit auf Anfrage bestätigt.'],
  ],
  orderTerms: 'Material, Zertifizierungsumfang und Verpackung werden auftragsbezogen bestätigt. Für die Salatschalen beträgt die Mindestbestellmenge 30 000 Stück pro Artikel bzw. 50 000 Stück pro Artikel bei Aufträgen mit individuellem Druck; die Lieferzeit beträgt etwa 30 Tage nach Auftragsbestätigung. Für Deckel werden Mindestmenge und Lieferzeit auf Anfrage bestätigt. Unternehmenszertifikate gelten nicht automatisch für jeden Artikel. Fragen Sie nach den passenden Dokumenten.',
};

export function saladFaqSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: SALAD_DE.faq.map(([name, text]) => ({ '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text } })),
  };
}
