import assert from 'node:assert/strict';
import test from 'node:test';
import { validateMarkers } from '../scripts/validate-markers.mjs';

const pages = new Map([['a.md', 'x\nTODO(output) and TODO(output)\n'], ['b.md', 'done']]);

test('lists every marker with its line outside a release', () => {
  assert.deepEqual(validateMarkers(pages, false), ['a.md:2', 'a.md:2']);
});

test('fails a release that still has a marker', () => {
  assert.throws(() => validateMarkers(pages, true), /a\.md:2/u);
  assert.deepEqual(validateMarkers(new Map([['b.md', 'done']]), true), []);
});
