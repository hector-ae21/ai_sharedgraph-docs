import assert from 'node:assert/strict';
import test from 'node:test';
import { exampleFailures, validateExamples, yamlBlocks } from '../scripts/validate-examples.mjs';
import { fixture } from './support/fixture.mjs';

const config = 'version: 1\nprojects:\n  example-app:\n    url: https://github.com/example-org/example-app.git\n    branch: main\n';

test('takes the YAML blocks of a page, also the indented ones', () => {
  assert.deepEqual(yamlBlocks('- item\n\n  ```yaml\n  version: 1\n  ```\n```text\nx\n```\n'), ['version: 1\n']);
});

test('accepts the documented shapes', (context) => {
  const questions = 'questions:\n  - id: a\n    project: example-app\n    prompt: b\n    expected: [c]\n';
  const docs = fixture(context, { 'page.md': `\`\`\`yaml\n${config}\`\`\`\n\`\`\`yaml\n${questions}\`\`\`\n` });
  assert.deepEqual(validateExamples(docs), { checked: 2 });
});

test('accepts pinned projects in a question file and requires their commit', () => {
  const file = 'projects:\n  app:\n    url: https://github.com/acme/app.git\n    commit: abc\nquestions:\n  - id: a\n    project: app\n    type: callers\n    prompt: b\n    expected: [c]\n';
  assert.deepEqual(exampleFailures(file), []);
  assert.match(exampleFailures(file.replace('    commit: abc\n', '')).join('\n'), /needs url and commit/u);
});

test('rejects an unknown key, a missing field, invalid YAML and a real identity', (context) => {
  assert.match(exampleFailures(config.replace('branch', 'brunch')).join('\n'), /brunch[\s\S]*needs url and branch/u);
  assert.match(exampleFailures('questions:\n  - id: a\n').join('\n'), /a question needs/u);
  assert.notEqual(exampleFailures('a: [\n').length, 0);
  const docs = fixture(context, { 'page.md': `\`\`\`yaml\n${config.replace('example-org', 'didactika')}\`\`\`\n` });
  assert.throws(() => validateExamples(docs), /non-fictitious identity didactika/u);
});
