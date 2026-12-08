// Page-specific FAQ entries for application pages, keyed by scene and language.
// The text is written in the target language and is rendered (and used for FAQPage
// structured data) only for the languages listed here. Every statement reuses facts
// already published on the product and application pages.
export const APPLICATION_FAQ = {
  'ice-cream-dessert-packaging': {
    de: {
      heading: 'Häufige Fragen zu Eis- und Dessertverpackungen',
      items: [
        {
          question: 'Welche Verpackungsmöglichkeiten gibt es für Speiseeis und gefrorene Desserts?',
          answer: 'Für Speiseeis und Desserts bietet Corncomp Eisbecher aus Kraftpapier in sechs Kataloggrößen (oberer Durchmesser von 75 bis 105 mm) sowie Eisbecher aus weißem Karton an. Für die Mitnahme lässt sich ein PLA-Deckel für Eisbecher ergänzen, zum Verzehr ein Besteck aus Karton. Informationen zur Markengestaltung für Ihr Sortiment finden Sie unter „Individuelle Verpackungen“. Temperatureignung, Aufbewahrungsbedingungen und die genaue Passform von Becher und Deckel sind vor der Bestellung für die gewählten Artikel zu bestätigen.',
        },
      ],
    },
  },
};

export function applicationFaq(scene, language) {
  return APPLICATION_FAQ[scene]?.[language] || null;
}

export function applicationFaqSchema(faq) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.items.map((item) => ({ '@type': 'Question', name: item.question, acceptedAnswer: { '@type': 'Answer', text: item.answer } })),
  };
}
