import assert from 'node:assert/strict';
import test from 'node:test';
import { findBareListMarkers, validateMarkers } from '../scripts/validate-markers.mjs';

const pages = new Map([['a.md', 'x\nTODO(output) and TODO(output)\n'], ['b.md', 'done']]);

test('lists every marker with its line outside a release', () => {
  assert.deepEqual(validateMarkers(pages, false), ['a.md:2', 'a.md:2']);
});

test('fails a release that still has a marker', () => {
  assert.throws(() => validateMarkers(pages, true), /a\.md:2/u);
  assert.deepEqual(validateMarkers(new Map([['b.md', 'done']]), true), []);
});

test('reports a list marker alone on its line', () => {
  const page = 'Text\n\n-\n  one\n  *\n    two\n1.\n   three\n';
  assert.deepEqual(findBareListMarkers(new Map([['a.md', page]])), ['a.md:3', 'a.md:5', 'a.md:7']);
});

test('accepts front matter, rules, tables and fenced code', () => {
  const page = '---\nlist:\n-\n  a\n---\n\n- one\n\n---\n\n| - |\n| --- |\n\n````text\n```\n-\n````\n';
  assert.deepEqual(findBareListMarkers(new Map([['a.md', page]])), []);
});
