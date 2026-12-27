import { readFile, readdir } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');

/** Stands where a page still needs real output or a real number. */
export const MARKER = 'TODO(output)';

/**
 * Lists where the pages still carry the marker.
 *
 * @param {Map<string, string>} pages Sources keyed by page.
 * @returns {string[]} One `page:line` for each marker.
 */
export function findMarkers(pages) {
  return [...pages].flatMap(([page, source]) =>
    source.split('\n').flatMap((line, index) =>
      line.split(MARKER).slice(1).map(() => `${page}:${index + 1}`)));
}

/**
 * Checks the pages for markers. A release build does not accept any.
 *
 * @param {Map<string, string>} pages Sources keyed by page.
 * @param {boolean} release
 * @returns {string[]} The markers found.
 */
export function validateMarkers(pages, release) {
  const markers = findMarkers(pages);
  if (release && markers.length) {
    throw new Error(`Unresolved ${MARKER} markers:\n${markers.join('\n')}`);
  }
  return markers;
}

async function main() {
  const docs = resolve(root, 'docs');
  const pages = new Map();
  for (const path of (await readdir(docs, { recursive: true })).sort()) {
    if (path.endsWith('.md')) pages.set(path.replaceAll('\\', '/'), await readFile(resolve(docs, path), 'utf8'));
  }
  const markers = validateMarkers(pages, process.argv.includes('--release'));
  console.log(markers.length
    ? `${markers.length} ${MARKER} markers left, accepted outside a release:\n${markers.join('\n')}`
    : `No ${MARKER} markers left.`);
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) await main();
