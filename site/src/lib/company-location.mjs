export const COMPANY_ADDRESS = 'No.2 Building, No.3 Wanquanhe Road, Xiapu Street, Beilun District, Ningbo City, Zhejiang Province, China';

export const COMPANY_POSTAL_ADDRESS = {
  '@type': 'PostalAddress',
  streetAddress: 'No.2 Building, No.3 Wanquanhe Road, Xiapu Street, Beilun District',
  addressLocality: 'Ningbo',
  addressRegion: 'Zhejiang',
  addressCountry: 'CN',
};

export const COMPANY_MAPS_URL = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(COMPANY_ADDRESS);
