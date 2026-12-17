import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { allLocalizedEntries, normalizeLocalizedRoute } from './localization.mjs';
import { blogArchives } from './site-config.mjs';
import { canonicalUrl } from './routes.mjs';

const source = await readFile(new URL('../../public/llms.txt', import.meta.url), 'utf8').then(text => text.replaceAll('\r\n', '\n'));

function listedUrls(text) {
  return [...text.matchAll(/\]\((https:\/\/[^)\s]+)\)/g)].map((match) => match[1]);
}

test('llms.txt follows the llmstxt.org layout', () => {
  assert.match(source, /^# Corncomp\n\n> /);
  assert.equal(source.match(/^# /gm).length, 1);
  assert.match(source, /^## Optional$/m);
  assert.match(source, /Ningbo \(China\) and Cambodia/);
});

test('llms.txt only links to canonical pages that exist in the sitemap routes', () => {
  const known = new Set([
    ...allLocalizedEntries().map(({ route }) => canonicalUrl(normalizeLocalizedRoute(route))),
    ...blogArchives.map(({ route }) => canonicalUrl(route)),
    canonicalUrl('/applications/supermarket-packaging/'),
    canonicalUrl('/faq/'),
    'https://corn-comp.com/sitemap.xml',
  ]);
  const urls = listedUrls(source);
  assert.ok(urls.length > 40);
  for (const url of urls) assert.ok(known.has(url), url);
  assert.equal(new Set(urls).size, urls.length, 'no duplicate links');
});

test('llms.txt keeps company claims inside the verified scope', () => {
  assert.doesNotMatch(source, /canad|montr/i);
  assert.doesNotMatch(source, /\b(?:MOQ|\d[\d,]*\s*(?:pcs|pieces))\b/i);
  assert.match(source, /ISO 9001 certificate covers the Ningbo site only/);
  assert.match(source, /not blanket claims for every product/);
  assert.doesNotMatch(source, /password|api[_ -]?key|token/i);
  assert.doesNotMatch(source, /alliance/i);
  assert.match(source, /sam\.zhou@corn-comp\.com/);
  assert.match(source, /\+86-574-86961222/);
  assert.doesNotMatch(source, /0086-574-86961222|\+86 574 8696 1222|\+86 57486961222/);
});
