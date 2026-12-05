import assert from 'node:assert/strict';
import test from 'node:test';
import { QUALITY_CERTIFICATES, QUALITY_CREDENTIALS, QUALITY_FAQS, QUALITY_H1, qualityPageSchema } from '../data/quality-statement.mjs';

test('approved quality statement uses only confirmed certificate facts', () => {
  const published = JSON.stringify({ QUALITY_CERTIFICATES, QUALITY_CREDENTIALS, QUALITY_FAQS, schema: qualityPageSchema() });
  assert.equal(QUALITY_H1, 'Certificates held by Ningbo Corncomp Tech Co., Ltd.');
  assert.doesNotMatch(published, /\[CONFIRM\]|validThrough|CC6008|CC-10-230/);
  const brcgs = QUALITY_CERTIFICATES.find((item) => item.key === 'brcgs-packaging');
  assert.equal(brcgs.rows.find(([label]) => label === 'Product categories')[1], '2, 4');
  assert.match(brcgs.rows.find(([label]) => label === 'Scope of activities')[1], /paper flexography printing process was outsourced/);
  assert.equal(QUALITY_FAQS.length, 7);
  const schema = qualityPageSchema();
  assert.deepEqual(schema.map((node) => node['@id']).filter(Boolean), ['https://corn-comp.com/quality/#webpage', 'https://corn-comp.com/quality/#faq']);
  assert.equal(schema[1].mainEntity.length, 7);
  assert.deepEqual(QUALITY_CREDENTIALS.map((item) => item.identifier), ['CN24/00006923', 'RINA-COC-001953', '01526Q60104R001', '10529571-1']);
  assert.ok(QUALITY_CREDENTIALS.every((item) => !('validThrough' in item)));
});
