import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import test from 'node:test';

const LANGUAGES = ['en', 'es'];
const COMMANDS = [
  'setup', 'uninstall', 'init', 'add', 'remove', 'migrate', 'group list', 'group add', 'group remove', 'build', 'publish',
  'sync', 'pull', 'status', 'verify', 'doctor', 'site', 'mcp', 'callers', 'calls', 'path', 'impact', 'stats',
  'measure', 'hook session-start',
];
const EXIT_CODES = [0, 1, 2, 3];
const read = (language, page) => readFileSync(resolve('docs', language, 'reference', page), 'utf8');

test('the command reference names every command', () => {
  for (const language of LANGUAGES) {
    const page = read(language, 'commands.md');
    const missing = COMMANDS.filter((command) => !page.includes(`\`sharedgraph ${command}`));
    assert.deepEqual(missing, [], language);
  }
});

test('the exit code reference lists every code', () => {
  for (const language of LANGUAGES) {
    const page = read(language, 'exit-codes.md');
    assert.deepEqual(EXIT_CODES.filter((code) => !page.includes(`| \`${code}\` |`)), [], language);
  }
});
