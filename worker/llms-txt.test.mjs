import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import worker, { REDIRECTS } from './index.mjs';

const body = readFileSync(new URL('../site/public/llms.txt', import.meta.url), 'utf8');

test('/llms.txt is not redirected and is served straight from assets as text', async () => {
  assert.equal(REDIRECTS.has('/llms.txt'), false);
  const seen = [];
  const env = {
    ASSETS: {
      fetch: async (request) => {
        seen.push(new URL(request.url).pathname);
        return new Response(body, { status: 200, headers: { 'content-type': 'text/plain; charset=utf-8' } });
      },
    },
  };
  const response = await worker.fetch(new Request('https://corn-comp.com/llms.txt'), env);
  assert.equal(response.status, 200);
  assert.match(response.headers.get('content-type'), /^text\/plain/);
  assert.deepEqual(seen, ['/llms.txt']);
  assert.match(await response.text(), /^# Corncomp/);
});

test('the built site ships llms.txt next to robots.txt', () => {
  for (const name of ['llms.txt', 'robots.txt']) {
    assert.equal(existsSync(new URL('../site/public/' + name, import.meta.url)), true, name);
    assert.equal(existsSync(new URL('../site/dist/' + name, import.meta.url)), true, 'dist/' + name);
  }
  assert.equal(readFileSync(new URL('../site/dist/llms.txt', import.meta.url), 'utf8'), body);
});
