export const COMPANY_ADDRESS = 'No.2 Building, No.3 Wanquanhe Road, Xiapu Street, Beilun District, Ningbo City, Zhejiang Province, 315807, China';

export const companyAddressLines = () => {
  const splitAt = COMPANY_ADDRESS.indexOf(', Beilun District');
  return [COMPANY_ADDRESS.slice(0, splitAt) + ',', COMPANY_ADDRESS.slice(splitAt + 2)];
};

export const COMPANY_POSTAL_ADDRESS = {
  '@type': 'PostalAddress',
  streetAddress: 'No.2 Building, No.3 Wanquanhe Road, Xiapu Street, Beilun District',
  addressLocality: 'Ningbo',
  addressRegion: 'Zhejiang',
  postalCode: '315807',
  addressCountry: 'CN',
};

export const COMPANY_MAPS_URL = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(COMPANY_ADDRESS);
