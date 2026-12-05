import assert from 'node:assert/strict';
import test from 'node:test';
import { COMPANY_ADDRESS, COMPANY_MAPS_URL, COMPANY_POSTAL_ADDRESS, companyAddressLines } from './company-location.mjs';

test('company maps URL is a Google Maps search built from the published footer address', () => {
  assert.equal(COMPANY_ADDRESS, 'No.2 Building, No.3 Wanquanhe Road, Xiapu Street, Beilun District, Ningbo City, Zhejiang Province, 315807, China');
  assert.deepEqual(companyAddressLines(), [
    'No.2 Building, No.3 Wanquanhe Road, Xiapu Street,',
    'Beilun District, Ningbo City, Zhejiang Province, 315807, China',
  ]);
  assert.equal(
    COMPANY_MAPS_URL,
    'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(COMPANY_ADDRESS),
  );
  assert.equal(
    COMPANY_MAPS_URL,
    'https://www.google.com/maps/search/?api=1&query=No.2%20Building%2C%20No.3%20Wanquanhe%20Road%2C%20Xiapu%20Street%2C%20Beilun%20District%2C%20Ningbo%20City%2C%20Zhejiang%20Province%2C%20315807%2C%20China',
  );
  assert.equal(COMPANY_POSTAL_ADDRESS.postalCode, '315807');
  assert.equal(COMPANY_POSTAL_ADDRESS.streetAddress, 'No.2 Building, No.3 Wanquanhe Road, Xiapu Street, Beilun District');
  assert.equal(COMPANY_POSTAL_ADDRESS.addressLocality, 'Ningbo');
  assert.equal(COMPANY_POSTAL_ADDRESS.addressRegion, 'Zhejiang');
  assert.equal(COMPANY_POSTAL_ADDRESS.addressCountry, 'CN');
  assert.doesNotMatch(COMPANY_ADDRESS, /Cambodia|Canada/);
});
