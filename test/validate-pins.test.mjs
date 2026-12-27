import assert from 'node:assert/strict';
import test from 'node:test';
import { validatePins } from '../scripts/validate-pins.mjs';

test('accepts references that match the documented version', () => {
  const pages = new Map([
    ['a.md', 'npm install sharedgraph@0.1.0'],
    ['b.md', 'validated_application_version: "0.1.0"'],
  ]);
  assert.deepEqual(validatePins({ pinned: '0.1.0', pages }), { checked: 2 });
});

test('rejects every kind of stale reference', () => {
  for (const reference of [
    'sharedgraph@0.0.9',
    'https://github.com/hector-ae21/ai_sharedgraph/blob/v0.0.9/schemas',
    'validated_application_version: "0.0.9"',
  ]) {
    const pages = new Map([['a.md', reference]]);
    assert.throws(() => validatePins({ pinned: '0.1.0', pages }), /names 0\.0\.9, not 0\.1\.0/u);
  }
});
