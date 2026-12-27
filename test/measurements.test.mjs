import assert from 'node:assert/strict';
import test from 'node:test';
import { fillBlock, narrowChart, translateChart } from '../scripts/measurements.mjs';

const chart = (text) => `<svg role="img" aria-label="Fully correct answers by project, Haiku">\n<text x="0">${text}</text>\n</svg>`;

test('translates the texts of a chart and keeps project names and counts', () => {
  const names = new Set(['gin']);
  assert.match(translateChart(chart('Without a graph'), names), />Sin grafo</u);
  assert.match(translateChart(chart('90.7k'), names), />90,7k</u);
  assert.match(translateChart(chart('gin'), names), /aria-label="Respuestas totalmente correctas por proyecto, Haiku"[\s\S]*>gin</u);
});

test('rejects a chart text without a translation', () => {
  assert.throws(() => translateChart(chart('A new label'), new Set()), /"A new label" has no Spanish translation/u);
});

test('draws a narrow chart with scaled bars and a title on two lines', () => {
  const wide = '<svg width="720" height="100" viewBox="0 0 720 100">\n<text x="0" y="16" fill="#000">one two three four</text>\n'
    + '<path d="M130 62h490a5 5 0 0 1 0 10h-490z" fill="#000"/>\n<text x="631" y="71">9.0k</text>\n</svg>\n';
  const narrow = narrowChart(wide);
  assert.match(narrow, /width="360" height="118"/u);
  assert.match(narrow, /y="16" fill="#000">one two<[\s\S]*y="34" fill="#000">three four</u);
  assert.match(narrow, /M130 62h180a5 5 0 0 1 0 10h-180z[\s\S]*<text x="321"/u);
  assert.throws(() => narrowChart('<svg/>'), /unknown layout/u);
});

test('replaces only the content of a block', () => {
  const page = 'a\n<!-- measurements:x:start -->\nold\n<!-- measurements:x:end -->\nb\n';
  assert.equal(fillBlock(page, 'x', 'new'), 'a\n<!-- measurements:x:start -->\n\nnew\n\n<!-- measurements:x:end -->\nb\n');
  assert.throws(() => fillBlock(page, 'y', 'new'), /lacks the markers of the block y/u);
});
