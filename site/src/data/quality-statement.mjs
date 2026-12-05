export const QUALITY_DOCUMENT_TITLE = 'BRCGS, FSC, ISO 9001 and BPI Certificates | Corncomp';

export const QUALITY_META_DESCRIPTION = 'Ningbo Corncomp Tech Co., Ltd. holds BRCGS Packaging Materials, FSC Chain of Custody and ISO 9001:2015 certificates, plus BPI certification for listed printed paper straws up to 352 g/m². Check each scope and verify in the official directories.';

export const QUALITY_H1 = 'Certificates held by Ningbo Corncomp Tech Co., Ltd.';

const text = (value) => ({ text: value });
const link = (label, href) => ({ text: label, href });

export const QUALITY_CREDENTIALS = [
  {
    '@type': 'EducationalOccupationalCredential',
    name: 'BRCGS Packaging Materials, Issue 7, Grade B',
    credentialCategory: 'certification',
    recognizedBy: { '@type': 'Organization', name: 'BRCGS' },
    identifier: 'CN24/00006923',
    url: 'https://directory.brcgs.com/',
  },
  {
    '@type': 'EducationalOccupationalCredential',
    name: 'FSC Chain of Custody',
    credentialCategory: 'certification',
    recognizedBy: { '@type': 'Organization', name: 'Forest Stewardship Council' },
    identifier: 'RINA-COC-001953',
    url: 'https://search.fsc.org/en/search/?search=RINA-COC-001953',
  },
  {
    '@type': 'EducationalOccupationalCredential',
    name: 'ISO 9001:2015',
    credentialCategory: 'certification',
    recognizedBy: { '@type': 'Organization', name: 'Hangzhou WIT Assessment Co., Ltd.' },
    identifier: '01526Q60104R001',
    url: 'https://cx.cnca.cn/',
  },
  {
    '@type': 'EducationalOccupationalCredential',
    name: 'BPI Product Certificate — printed paper straws, max 352 g/m²',
    credentialCategory: 'certification',
    recognizedBy: { '@type': 'Organization', name: 'Biodegradable Products Institute' },
    identifier: '10529571-1',
    url: 'https://products.bpiworld.org/companies/ningbo-corncomp-tech-co-ltd',
  },
];

export const QUALITY_FAQS = [
  {
    question: 'Is Corncomp BRCGS certified?',
    schemaText: 'Yes. Ningbo Corncomp Tech Co., Ltd. holds BRCGS Packaging Materials certification, certificate CN24/00006923, Grade B, under Global Standard for Packaging Materials, Issue 7. The certificate covers the Ningbo site activities listed on the document, including forming of disposable paper straws, bowls, cups, buckets and plates for food and beverage contact, and hot-stamp forming of PET lids. Paper flexography printing was outsourced. Verify the record in the BRCGS Directory at https://directory.brcgs.com/ by entering certificate number CN24/00006923 or site code 5296248.',
    answer: [
      text('Yes. Ningbo Corncomp Tech Co., Ltd. holds BRCGS Packaging Materials certification, certificate CN24/00006923, Grade B, under Global Standard for Packaging Materials, Issue 7. The certificate covers the Ningbo site activities listed on the document, including forming of disposable paper straws, bowls, cups, buckets and plates for food and beverage contact, and hot-stamp forming of PET lids. Paper flexography printing was outsourced. Verify the record in the '),
      link('BRCGS Directory', 'https://directory.brcgs.com/'),
      text(' by entering certificate number CN24/00006923 or site code 5296248.'),
    ],
  },
  {
    question: 'Is Corncomp FSC certified?',
    schemaText: 'Ningbo Corncomp Tech Co., Ltd. holds FSC Chain of Custody certificate RINA-COC-001953 for the paper wrapping and P6.7 dinnerware product groups listed on the certificate (paper straw, paper bowl, paper box, paper cup). Holding the certificate is not the same as an FSC claim on a specific order. Ask for the FSC claim on the sales documents for that order, and verify the certificate in FSC Search at https://search.fsc.org/en/search/?search=RINA-COC-001953 (enter RINA-COC-001953).',
    answer: [
      text('Ningbo Corncomp Tech Co., Ltd. holds FSC Chain of Custody certificate RINA-COC-001953 for the paper wrapping and P6.7 dinnerware product groups listed on the certificate (paper straw, paper bowl, paper box, paper cup). Holding the certificate is not the same as an FSC claim on a specific order. Ask for the FSC claim on the sales documents for that order, and verify the certificate in '),
      link('FSC Search', 'https://search.fsc.org/en/search/?search=RINA-COC-001953'),
      text(' (enter RINA-COC-001953).'),
    ],
  },
  {
    question: 'Is Corncomp ISO 9001 certified?',
    schemaText: 'Yes. Ningbo Corncomp Tech Co., Ltd. holds ISO 9001:2015 certificate 01526Q60104R001, issued by Hangzhou WIT Assessment Co., Ltd. (CNAS C016-M). The certified scope is R&D and manufacturing of the food-grade paper straw, bowl, box, plate, plastic lid, paper lid and paper cup listed on the certificate, for export only. It is a management-system certificate, not a product certificate. Verify the number in the CNCA database at https://cx.cnca.cn/.',
    answer: [
      text('Yes. Ningbo Corncomp Tech Co., Ltd. holds ISO 9001:2015 certificate 01526Q60104R001, issued by Hangzhou WIT Assessment Co., Ltd. (CNAS C016-M). The certified scope is R&D and manufacturing of the food-grade paper straw, bowl, box, plate, plastic lid, paper lid and paper cup listed on the certificate, for export only. It is a management-system certificate, not a product certificate. Verify the number in the '),
      link('CNCA database', 'https://cx.cnca.cn/'),
      text('.'),
    ],
  },
  {
    question: 'Which Corncomp products are BPI certified?',
    schemaText: 'The displayed BPI certificate (10529571-1) covers printed paper straws with a maximum grammage of 352 g/m², under ASTM D6400, for commercial composting only. It does not cover every Corncomp product, and it does not establish home-compostability certification. Check the exact SKU in the BPI catalog listing for Ningbo CornComp Tech Co., Ltd. at https://products.bpiworld.org/companies/ningbo-corncomp-tech-co-ltd.',
    answer: [
      text('The displayed BPI certificate (10529571-1) covers printed paper straws with a maximum grammage of 352 g/m², under ASTM D6400, for commercial composting only. It does not cover every Corncomp product, and it does not establish home-compostability certification. Check the exact SKU in the '),
      link('BPI catalog listing for Ningbo CornComp Tech Co., Ltd.', 'https://products.bpiworld.org/companies/ningbo-corncomp-tech-co-ltd'),
      text('.'),
    ],
  },
  {
    question: 'Does BPI certification apply to Corncomp cups, bowls or food boxes?',
    schemaText: 'Not on the basis of the displayed BPI certificate. That document is limited to printed paper straws up to 352 g/m². Cups, bowls, boxes, lids and other items need their own applicable evidence.',
    answer: [
      text('Not on the basis of the displayed BPI certificate. That document is limited to printed paper straws up to 352 g/m². Cups, bowls, boxes, lids and other items need their own applicable evidence. The DIN CERTCO documents shown on this page name other holders and must be matched to the exact construction.'),
    ],
  },
  {
    question: 'Are all Corncomp products covered by BRCGS, FSC or ISO 9001?',
    schemaText: 'No. Each certificate has a defined scope: a site and listed activities (BRCGS), named product groups plus sales-document claims (FSC), or a quality-management system for listed export products (ISO 9001). Ask for the documents that apply to the exact item, construction, printing, coating and destination market.',
    answer: [
      text('No. Each certificate has a defined scope: a site and listed activities (BRCGS), named product groups plus sales-document claims (FSC), or a quality-management system for listed export products (ISO 9001). Ask us for the documents that apply to your exact item, construction, printing, coating and destination market.'),
    ],
  },
  {
    question: 'How can I verify these certificates myself?',
    schemaText: 'Use the official directories, not only the company website or a logo: the BRCGS Directory (https://directory.brcgs.com/, enter CN24/00006923 or site code 5296248), FSC Search (https://search.fsc.org/en/search/?search=RINA-COC-001953, enter RINA-COC-001953), the CNCA database (https://cx.cnca.cn/) for ISO 9001 certificate 01526Q60104R001, and the BPI product catalog (https://products.bpiworld.org/companies/ningbo-corncomp-tech-co-ltd). Match the legal name or licensee name, certificate number, site, status and scope.',
    answer: [
      text('Use the official directories, not only this page or a logo: the '),
      link('BRCGS Directory', 'https://directory.brcgs.com/'),
      text(' (enter CN24/00006923 or site code 5296248), '),
      link('FSC Search', 'https://search.fsc.org/en/search/?search=RINA-COC-001953'),
      text(' (enter RINA-COC-001953), '),
      link('CNCA', 'https://cx.cnca.cn/'),
      text(' for the ISO 9001 number, and the '),
      link('BPI product catalog', 'https://products.bpiworld.org/companies/ningbo-corncomp-tech-co-ltd'),
      text('. Match the legal name or licensee name, certificate number, site, status and scope. See also '),
      link('How to verify a supplier’s sustainability certifications', '/how-to-verify-supplier-sustainability-certifications/'),
      text('.'),
    ],
  },
];

export const QUALITY_CERTIFICATES = [
  {
    key: 'brcgs-packaging',
    title: 'BRCGS Packaging Materials',
    lead: 'Ningbo Corncomp Tech Co., Ltd. holds BRCGS Packaging Materials certification (Global Standard for Packaging Materials, Issue 7), certificate CN24/00006923, Grade B, for the Ningbo site activities listed on the certificate.',
    tableCaption: 'As stated on the displayed certificate',
    rows: [
      ['Holder', 'NINGBO CORNCOMP TECH CO., LTD.'],
      ['Certificate no.', 'CN24/00006923'],
      ['Site code', '5296248'],
      ['Site address', '2# Building, No.3 of Wanquanhe Road, Xiapu Street, Beilun District, Ningbo City, Zhejiang Province, 315807, P. R. China'],
      ['Standard', 'Global Standard for Packaging Materials, Issue 7 (October 2024)'],
      ['Grade', 'B'],
      ['Audit programme', 'Announced'],
      ['Scope of activities', 'Paper scroll slitting or die cutting, forming of disposable paper straw, paper bowl, paper cup, paper bucket and paper plate for food & beverage contact use, paper flexography printing process was outsourced; Hot stamp forming of plastic lid (polyethylene terephthalate) for food & beverage contact use'],
      ['Exclusions from scope', 'None'],
      ['Product categories', '2, 4'],
      ['Date of evaluation', '16 June 2026'],
      ['Certificate issue date', '13 July 2026'],
      ['Re-evaluation due', '24 June 2027'],
      ['Document expiry', '05 August 2027'],
      ['Issuing body', 'SGS United Kingdom Ltd'],
    ],
    notes: ['The certificate states that paper flexography printing was outsourced. The other listed forming activities are in the certified site scope.'],
    verify: [
      text('This record is publicly findable in the '),
      link('BRCGS Directory', 'https://directory.brcgs.com/'),
      text('. Open that directory and enter certificate number CN24/00006923 or site code 5296248. No stable public record URL was available to link directly.'),
    ],
    caveat: 'This is a site certification for the processes listed above. It does not, by itself, certify every product Corncomp sells, and it does not replace food-contact test reports for a specific construction.',
  },
  {
    key: 'fsc-coc',
    title: 'FSC Chain of Custody',
    lead: 'Ningbo Corncomp Tech Co., Ltd. holds FSC Chain of Custody certificate RINA-COC-001953 for the purchase, manufacture (transfer system) and sale of the FSC 100% and FSC Mix paper wrapping and dinnerware product groups listed on the certificate.',
    tableCaption: 'As stated on the displayed certificate',
    rows: [
      ['Holder (as printed)', 'NINGBO CORNCOMP TECH CO LTD'],
      ['Certificate no.', 'RINA-COC-001953'],
      ['Standards', 'FSC-STD-40-004 V3-1; FSC-STD-50-001'],
      ['Product groups (as printed)', 'Purchase of FSC 100%, FSC Mix Food wrapping paper, manufacture (transfer system) and sale of FSC 100%, FSC Mix P6.7 Dinnerware (Paper straw; Paper bowl; Paper box; Paper cup)'],
      ['Certificate type', 'Single Certificate'],
      ['First issue', '09 September 2022'],
      ['Current issue', '09 September 2022'],
      ['Document expiry', '08 September 2027'],
      ['Issuing body', 'RINA Services S.p.A. (RINA (Shanghai) Quality Certification Co., Ltd. is named as the local office)'],
    ],
    verify: [
      text('This certificate shows in '),
      link('FSC Search', 'https://search.fsc.org/en/search/?search=RINA-COC-001953'),
      text('. If the results are not already filtered, enter certificate code RINA-COC-001953. FSC certificate pages use internal IDs, so there is no stable URL built from the certificate code alone. The certificate also points verifiers to '),
      link('http://info.fsc.org', 'http://info.fsc.org'),
      text(', the older FSC information site.'),
    ],
    caveat: 'An FSC certificate does not mean every item Corncomp sells may carry an FSC claim. Individual item claims require supporting sales documents, and the claim on those documents (for example FSC 100% or FSC Mix) must match the product group in the certificate.',
  },
  {
    key: 'iso-9001',
    title: 'ISO 9001:2015',
    lead: 'Ningbo Corncomp Tech Co., Ltd. holds ISO 9001:2015 quality-management-system certificate 01526Q60104R001, covering research and development and manufacturing of the food-grade paper packaging and lids listed on the certificate, for export only.',
    tableCaption: 'As stated on the displayed certificate',
    rows: [
      ['Holder (as printed)', 'NINGBO CORNCOMP TECH CO., LTD'],
      ['Certificate no.', '01526Q60104R001'],
      ['Unified Social Credit Code', '91330206MA2CJYT02H'],
      ['Standard', 'GB/T19001-2016 / ISO9001:2015'],
      ['Certified scope', 'R&D and Manufacturing of Food-Grade Paper straw, paper bowl, paper box, paper plate, plastic Lid, paper lid and Paper cup (Export Only)'],
      ['Effective date', '28 April 2026'],
      ['Document expiry', '27 April 2029'],
      ['Certification body', 'Hangzhou WIT Assessment Co., Ltd. (CNAS C016-M)'],
    ],
    verify: [
      text('Search certificate number 01526Q60104R001 in the '),
      link('CNCA certification-information database', 'https://cx.cnca.cn/'),
      text(' or via '),
      link('WIT Assessment', 'https://www.wit-int.com/'),
      text('.'),
    ],
    caveat: 'This is a company quality-management-system certificate. It is not a product certificate and does not cover other production sites.',
  },
  {
    key: 'bpi-straws',
    title: 'BPI (printed paper straws)',
    lead: 'Ningbo CornComp Tech Co., Ltd. is the BPI licensee for printed paper straws with a maximum grammage of 352 g/m² (certificate 10529571-1, ASTM D6400, commercially compostable only). This certificate does not cover every Corncomp product.',
    tableCaption: 'As stated on the displayed certificate / BPI catalog',
    rows: [
      ['Licensee (as printed on the BPI certificate and catalog)', 'Ningbo CornComp Tech Co., Ltd.'],
      ['Certificate no.', '10529571-1 (the logo / catalog company number is also shown as 10529571)'],
      ['Scope', 'Printed Paper Straws, max grammage 352 g/m² [20230123-01]'],
      ['Standard', 'ASTM D6400'],
      ['Compostability scheme', 'Commercially compostable only. The certificate does not establish home-compostability certification for these straws.'],
      ['Document expiry', '30 September 2027'],
      ['Issuing programme', 'Biodegradable Products Institute, Inc. Licensing & Certification Program for Compostable Products'],
    ],
    verify: [
      text('Use the licensee name Ningbo CornComp Tech Co., Ltd. exactly as it appears on the BPI certificate and in the '),
      link('BPI product catalog', 'https://products.bpiworld.org/companies/ningbo-corncomp-tech-co-ltd'),
      text('. That spelling differs slightly from the form used on the ISO, BRCGS and FSC documents and on this website (Ningbo Corncomp Tech Co., Ltd.). When verifying, search both forms if needed. Match the exact SKU, dimensions, printed/unprinted status and construction in '),
      link('Corncomp’s BPI company listing', 'https://products.bpiworld.org/companies/ningbo-corncomp-tech-co-ltd'),
      text(', not only the company name.'),
    ],
    caveat: 'Printed paper straws with maximum grammage 352 g/m²; this certificate does not cover every Corncomp product. It does not establish home-compostability certification, and it does not cover cups, bowls, boxes or lids.',
  },
];

export function qualityPageSchema() {
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': 'https://corn-comp.com/quality/#webpage',
      url: 'https://corn-comp.com/quality/',
      name: QUALITY_H1,
      description: QUALITY_META_DESCRIPTION,
      about: { '@id': 'https://corn-comp.com/#organization' },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      '@id': 'https://corn-comp.com/quality/#faq',
      isPartOf: { '@id': 'https://corn-comp.com/quality/#webpage' },
      mainEntity: QUALITY_FAQS.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: { '@type': 'Answer', text: item.schemaText },
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://corn-comp.com/' },
        { '@type': 'ListItem', position: 2, name: QUALITY_H1, item: 'https://corn-comp.com/quality/' },
      ],
    },
  ];
}
