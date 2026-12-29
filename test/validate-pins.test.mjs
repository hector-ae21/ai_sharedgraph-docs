import assert from 'node:assert/strict';
import test from 'node:test';
import { validatePins } from '../scripts/validate-pins.mjs';

test('accepts references that match the documented version', () => {
  const pages = new Map([
    ['a.md', 'npm install sharedgraph@1.0.0'],
    ['b.md', 'validated_application_version: "1.0.0"'],
  ]);
  assert.deepEqual(validatePins({ pinned: '1.0.0', pages }), { checked: 2 });
});

test('rejects every kind of stale reference', () => {
  for (const reference of [
    'sharedgraph@0.9.9',
    'pipx install sharedgraph==0.9.9',
    'https://github.com/hector-ae21/ai_sharedgraph/blob/v0.9.9/schemas',
    'validated_application_version: "0.9.9"',
    'docker run ghcr.io/hector-ae21/sharedgraph:0.9.9 pull',
    'docker run hectorarrechea/sharedgraph:0.9.9 pull',
    'tar -xzf sharedgraph-0.9.9-linux-x64.tar.gz',
  ]) {
    const pages = new Map([['a.md', reference]]);
    assert.throws(() => validatePins({ pinned: '1.0.0', pages }), /names 0\.9\.9, not 1\.0\.0/u);
  }
});
