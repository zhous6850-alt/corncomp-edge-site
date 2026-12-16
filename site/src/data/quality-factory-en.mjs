// English-only SEO copy for /quality/ and /about/factory/ (ideas board "工厂与资质页").
// Localized versions translate the English source strings through dictionary lookups, so the English
// source strings are left unchanged and these overrides apply only when language === 'en'.
// Every fact below is already published on the site: certificate numbers and scopes (certificates.mjs,
// /quality/), founding year 2018 and the two factories (/about/factory/).
export const QUALITY_EN = {
  title: 'Quality & Certificates: ISO 9001, BRCGS, FSC, BPI | Corncomp',
  description: 'Company certificates of Ningbo Corncomp Tech Co., Ltd.: ISO 9001:2015 (Ningbo site), BRCGS Packaging Materials, FSC Chain of Custody, BPI for listed printed paper straws. Check scopes.',
  facts: [
    { term: 'ISO 9001:2015', text: 'Quality-management certificate 01526Q60104R001, covering the Ningbo site only.' },
    { term: 'BRCGS Packaging Materials', text: 'Certificate CN24/00006923, Grade B, for the Ningbo site activities listed on the certificate.' },
    { term: 'FSC Chain of Custody', text: 'Certificate RINA-COC-001953 for the paper wrapping and dinnerware product groups listed on the certificate.' },
    { term: 'BPI product certificate', text: 'Certificate 10529571-1 (ASTM D6400) for printed paper straws with a maximum grammage of 352 g/m².' },
  ],
  note: 'These are company-level qualifications. They do not by themselves certify every product; confirm the scope for the exact item and order.',
};

export const FACTORY_EN = {
  title: 'Paper Packaging Factory in Ningbo, China & Cambodia | Corncomp',
  description: 'Corncomp was founded in Ningbo in 2018 and runs its own factories in Ningbo (China) and Cambodia, making paper straws, cups and bowls. See the Ningbo site and production stages.',
  facts: 'Corncomp is a paper food-packaging manufacturer founded in Ningbo in 2018, focused on paper straws and paper tableware such as cups and bowls. It operates its own factories in Ningbo (China) and Cambodia. The ISO 9001:2015 certificate held by Ningbo Corncomp Tech Co., Ltd. covers the Ningbo site only.',
};
