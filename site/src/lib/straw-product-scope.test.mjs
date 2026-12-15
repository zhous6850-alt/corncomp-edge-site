import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import records from '../data/records.json' with {type:'json'};
import {localeData} from './localization.mjs';
test('five legacy straw products use the same BPI certificate number and grammage as Quality',()=>{
 for(const id of [98,100,102,104,106]){
  const record=records.find(row=>row.id===id);
  assert.match(record.body,/10529571-1/);assert.match(record.body,/352\s*g\/m/);assert.doesNotMatch(record.body,/152\s*g\/m/);
  for(const language of ['fr','es','ar','zh','de']){
   const scope=localeData(language).content['product:'+record.slug].documentScope;
   assert.ok(scope.includes('10529571-1')&&scope.includes('352'),language+':'+record.slug);assert.doesNotMatch(scope,/152\s*(?:g|克)/);
  }
 }
});

// Superseded BPI grammage (152 g/m²) must not survive anywhere in site data, rendered or not.
const LEGACY_GRAMMAGE=/152(?:\s|&nbsp;|&#160;|\u00a0)*(?:g\s*\/\s*m(?:2|²|&sup2;|&#178;)?|gsm|克)|152(?:\s|&nbsp;|\u00a0)*g\b/i;
// BPI claims for PLA/CPLA/bagasse are not supported by the certificate (printed paper straws only).
const UNSUPPORTED_BPI_CLAIM=/additional BPI-certified compostable product options across selected PLA, CPLA, and bagasse/i;
const readJson=path=>JSON.parse(readFileSync(new URL(path,import.meta.url),'utf8'));
test('no site record or locale carries the superseded 152 g/m² BPI grammage',()=>{
 assert.ok(records.length>0);
 for(const record of records){
  assert.doesNotMatch(JSON.stringify(record),LEGACY_GRAMMAGE,`record ${record.id} ${record.route}`);
  assert.doesNotMatch(JSON.stringify(record),UNSUPPORTED_BPI_CLAIM,`record ${record.id} ${record.route}`);
 }
 for(const language of ['fr','es','ar','zh','de']){
  assert.doesNotMatch(JSON.stringify(localeData(language)),LEGACY_GRAMMAGE,language);
 }
 const factory=records.find(row=>row.route==='/factory-manufacturing/');
 assert.match(factory.body,/max grammage 352 g\/m&sup2;/);
});
test('migration source files carry neither 152 g/m² nor the unsupported PLA/CPLA/bagasse BPI claim',()=>{
 const source=readJson('../../../migration/source/records.json');
 const postmeta=readJson('../../../migration/source/rank-math-postmeta.json');
 assert.ok(source.length>0&&postmeta.length>0);
 for(const row of source)assert.doesNotMatch(JSON.stringify(row),LEGACY_GRAMMAGE,`migration record ${row.id} ${row.route||row.slug||''}`);
 for(const row of source)assert.doesNotMatch(JSON.stringify(row),UNSUPPORTED_BPI_CLAIM,`migration record ${row.id} ${row.route||row.slug||''}`);
 for(const row of postmeta)assert.doesNotMatch(JSON.stringify(row),LEGACY_GRAMMAGE,`postmeta ${row.post_id||''} ${row.meta_key||''}`);
 assert.ok(source.some(row=>/352 g\/m/.test(JSON.stringify(row))));
});
