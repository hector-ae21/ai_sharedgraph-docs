import { readFileSync, readdirSync } from 'node:fs';
import { dirname, relative, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { parse } from 'yaml';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const forbiddenIdentities = ['didactika', 'hector-ae21', 'resilientmq'];
const STORE_KEYS = [
  'version', 'defaults', 'projects', 'signatures', 'allow', 'groups', 'layout', 'owner', 'branches', 'maxBranches',
];
const DEFAULT_KEYS = ['engine', 'model', 'exclude'];
const PROJECT_KEYS = ['url', 'branch', 'engine', 'model', 'exclude', 'branches', 'maxBranches'];
const PINNED_KEYS = ['url', 'commit'];
const QUESTION_KEYS = ['id', 'project', 'prompt', 'expected'];
const OPTIONAL_KEYS = ['type', 'held_out', 'evidence', 'rejected'];

/**
 * Extracts the YAML blocks of a page, without their indentation.
 *
 * @param {string} source Markdown.
 * @returns {string[]}
 */
export function yamlBlocks(source) {
  const blocks = source.replaceAll('\r\n', '\n').matchAll(/^([ \t]*)```yaml[^\n]*\n([\s\S]*?)^\1```/gmu);
  return [...blocks].map(([, indent, body]) => body.split('\n').map((line) => line.slice(indent.length)).join('\n'));
}

function unknownKeys(value, allowed, where) {
  return Object.keys(value ?? {})
    .filter((key) => !allowed.includes(key))
    .map((key) => `unknown key ${where}${key}`);
}

/**
 * Checks one example against the documented shape of `sharedgraph.yml` or of a
 * question file, and rejects real identities in it.
 *
 * @param {string} source YAML.
 * @returns {string[]} One message for each problem.
 */
export function exampleFailures(source) {
  const identity = forbiddenIdentities.find((candidate) => source.toLowerCase().includes(candidate));
  const failures = identity ? [`contains the non-fictitious identity ${identity}`] : [];
  let value;
  try {
    value = parse(source);
  } catch (error) {
    return [...failures, error.message];
  }
  if (value?.projects && !value.questions) {
    if (value.version !== 1) failures.push('version must be 1');
    failures.push(...unknownKeys(value, STORE_KEYS, ''), ...unknownKeys(value.defaults, DEFAULT_KEYS, 'defaults.'));
    for (const [name, project] of Object.entries(value.projects)) {
      failures.push(...unknownKeys(project, PROJECT_KEYS, `projects.${name}.`));
      if (!project?.url || !project?.branch) failures.push(`projects.${name} needs url and branch`);
    }
  }
  if (value?.questions) {
    for (const [name, project] of Object.entries(value.projects ?? {})) {
      failures.push(...unknownKeys(project, PINNED_KEYS, `projects.${name}.`));
      if (!project?.url || !project?.commit) failures.push(`projects.${name} needs url and commit`);
    }
    for (const question of value.questions) {
      failures.push(...unknownKeys(question, [...QUESTION_KEYS, ...OPTIONAL_KEYS], 'questions.'));
      if (QUESTION_KEYS.some((key) => !question?.[key])) failures.push(`a question needs ${QUESTION_KEYS.join(', ')}`);
    }
  }
  return failures;
}

/**
 * Checks every YAML example written in the pages.
 *
 * @param {string} docs Documentation directory.
 * @returns {{checked: number}}
 */
export function validateExamples(docs) {
  const failures = [];
  let checked = 0;
  for (const page of readdirSync(docs, { recursive: true }).filter((path) => path.endsWith('.md'))) {
    const path = resolve(docs, page);
    for (const block of yamlBlocks(readFileSync(path, 'utf8'))) {
      checked += 1;
      failures.push(...exampleFailures(block).map((failure) => `${relative(docs, path)}: ${failure}`));
    }
  }
  if (failures.length) throw new Error(`Invalid examples:\n${failures.join('\n')}`);
  return { checked };
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const { checked } = validateExamples(resolve(root, 'docs'));
  console.log(`Validated ${checked} YAML examples.`);
}
