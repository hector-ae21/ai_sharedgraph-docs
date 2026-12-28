import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import test from 'node:test';
import { resolveMkDocs } from '../scripts/mkdocs.mjs';

/**
 * Builds a one page site with the templates of this one.
 *
 * @param {import('node:test').TestContext} context
 * @param {string} option Line added to `extra.product`.
 * @returns {string[]} Classes of each tile around the brand logo.
 */
function tiles(context, option) {
  const directory = mkdtempSync(join(tmpdir(), 'logo-tile-'));
  context.after(() => rmSync(directory, { recursive: true, force: true }));
  mkdirSync(join(directory, 'docs'));
  writeFileSync(join(directory, 'docs/index.md'), '# Home\n');
  writeFileSync(join(directory, 'mkdocs.yml'), `site_name: Fixture
theme:
  name: material
  custom_dir: '${resolve('overrides').replaceAll('\\', '/')}'
  language: en
  font: false
  logo: logo.png
extra:
  author: { name: Author }
  product:
    sister: {}
    ${option}
`);
  const build = spawnSync(resolveMkDocs(resolve('.'), process.env), ['build'], {
    cwd: directory,
    encoding: 'utf8',
    env: { ...process.env, NO_MKDOCS_2_WARNING: 'true' },
  });
  assert.equal(build.status, 0, build.error?.message ?? build.stderr);
  const html = readFileSync(join(directory, 'site/index.html'), 'utf8');
  return [...html.matchAll(/class="(site-tile[^"]*)"/gu)].map(([, classes]) => classes);
}

test('the brand logo sits on a tile in the header and the footer', (context) => {
  assert.deepEqual(tiles(context, ''), ['site-tile', 'site-tile']);
});

test('logo_tile false shows the brand logo without the tile', (context) => {
  assert.deepEqual(tiles(context, 'logo_tile: false'), ['site-tile site-tile--bare', 'site-tile site-tile--bare']);
});
