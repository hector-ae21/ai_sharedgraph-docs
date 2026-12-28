import assert from 'node:assert/strict';
import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import test from 'node:test';
import { validateDeployment } from '../scripts/validate-deployment.mjs';
import { fixture } from './support/fixture.mjs';

const versions = (entry) => JSON.stringify([{ version: '0.x', title: '0.x (0.1.0)', aliases: ['latest'], ...entry }]);

function tree(context) {
  const root = fixture(context, {
    'site/index.html': 'home',
    'published/0.x/index.html': 'home',
    'published/latest/index.html': '../0.x/',
    'published/index.html': 'latest/',
    'published/0.x/404.html': 'error page',
    'published/404.html': 'error page',
    'site/404.html': 'error page',
    'published/versions.json': versions({}),
  });
  return {
    builtDirectory: resolve(root, 'site'),
    publishedDirectory: resolve(root, 'published'),
    version: '0.x',
    title: '0.x (0.1.0)',
  };
}

test('accepts the first publication of the edition', async (context) => {
  await validateDeployment(tree(context));
});

test('rejects stale content, a wrong title, a lost record and a lost alias', async (context) => {
  const input = tree(context);
  const write = (path, content) => writeFileSync(resolve(input.publishedDirectory, path), content);
  await assert.rejects(() => validateDeployment({ ...input, title: 'other' }), /is titled/u);
  await assert.rejects(
    () => validateDeployment({ ...input, previousVersions: [{ version: '0.3' }] }),
    /no longer contains 0\.3/u,
  );
  write('versions.json', versions({ aliases: [] }));
  await assert.rejects(() => validateDeployment(input), /latest does not point/u);
  write('versions.json', versions({}));
  write('0.x/index.html', 'stale');
  await assert.rejects(() => validateDeployment(input), /differs from the generated site/u);
});

test('requires every other edition to link to the documentation root', async (context) => {
  const input = tree(context);
  const write = (path, content) => writeFileSync(resolve(input.publishedDirectory, path), content);
  const old = (href) => `<div class="md-banner__inner"><a href="${href}">current</a></div>`;
  mkdirSync(resolve(input.publishedDirectory, 'preview'));
  write('versions.json', JSON.stringify([
    { version: '0.x', title: '0.x (0.1.0)', aliases: ['latest'] },
    { version: 'preview', title: 'preview (0.0.0)', aliases: [] },
  ]));
  write('preview/index.html', 'no banner');
  await assert.rejects(() => validateDeployment(input), /offers no link/u);
  write('preview/index.html', old('./'));
  await assert.rejects(() => validateDeployment(input), /offers no link/u);
  write('preview/index.html', old('https://hector-ae21.github.io/ai_sharedgraph-docs/'));
  await validateDeployment(input);
});
