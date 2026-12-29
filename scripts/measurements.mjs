import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { parse } from 'yaml';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');

const SUMMARY = 'data/measurements/summary.json';
const SOURCE = 'data/measurements/source.json';
const CHARTS = 'docs/assets/measurements';
const QUESTION_FILES = { base: 'questions.yml', wide: 'questions-wide.yml' };
const MODES = ['none', 'engine', 'sharedgraph'];
const MODELS = { haiku: 'Haiku', sonnet: 'Sonnet' };
const TYPES = ['callers', 'callees', 'impact', 'path', 'locate', 'negative'];
const LOOKUPS = ['locate', 'negative'];
const NARROW = { width: 360, left: 130, right: 45, valueRoom: 95, line: 18 };

/** Pages that hold generated blocks, by language, with the blocks each one holds. */
export const PAGES = {
  'index.md': ['home'],
  'measurements/index.md': ['scope', 'comparison', 'charts', 'weak', 'graphify'],
  'measurements/method.md': ['questions', 'versions', 'projects'],
};

const WORDS = {
  en: {
    decimal: '.',
    sets: { base: 'Small projects', wide: 'Large projects' },
    setNames: { base: 'small', wide: 'large' },
    modes: { none: 'No graph', engine: 'graphify', sharedgraph: 'Sharedgraph' },
    types: {
      callers: 'Who calls it',
      callees: 'What it calls',
      impact: 'Impact of a change',
      path: 'Path between two',
      locate: 'Find a file',
      negative: 'Does not exist',
    },
    and: ' and ',
    range: (value, low, high) => `${value} (${low} to ${high})`,
  },
  es: {
    decimal: ',',
    sets: { base: 'Proyectos pequeños', wide: 'Proyectos grandes' },
    setNames: { base: 'pequeños', wide: 'grandes' },
    modes: { none: 'Sin grafo', engine: 'graphify', sharedgraph: 'Sharedgraph' },
    types: {
      callers: 'Quién lo llama',
      callees: 'A qué llama',
      impact: 'Impacto de un cambio',
      path: 'Camino entre dos',
      locate: 'Encontrar un fichero',
      negative: 'No existe',
    },
    and: ' y ',
    range: (value, low, high) => `${value} (de ${low} a ${high})`,
  },
};

const CHART_TITLES = [
  [
    /^Mean tokens per question by question type, large projects, (Haiku|Sonnet)$/u,
    'Tokens medios por pregunta según el tipo, proyectos grandes, $1',
  ],
  [/^Fully correct answers by project, (Haiku|Sonnet)$/u, 'Respuestas totalmente correctas por proyecto, $1'],
];

const CHART_LABELS = new Map([
  ['Without a graph', 'Sin grafo'],
  ['With Sharedgraph', 'Con Sharedgraph'],
  ...TYPES.map((type) => [WORDS.en.types[type], WORDS.es.types[type]]),
]);

function chartText(text, names) {
  for (const [pattern, translation] of CHART_TITLES) {
    if (pattern.test(text)) return text.replace(pattern, translation);
  }
  if (CHART_LABELS.has(text)) return CHART_LABELS.get(text);
  if (/^\d+\.\d+k$/u.test(text)) return text.replace('.', ',');
  if (names.has(text) || /^\d+\/\d+$/u.test(text)) return text;
  throw new Error(`The chart text "${text}" has no Spanish translation.`);
}

/**
 * The Spanish variant of a chart.
 *
 * @param {string} svg Chart as the tool draws it.
 * @param {Set<string>} names Labels that are the same in both languages.
 * @returns {string}
 * @throws When a text of the chart has no translation.
 */
export function translateChart(svg, names) {
  return svg.replace(
    /(aria-label="|<text [^>]*>)([^"<]*)("|<\/text>)/gu,
    (match, open, text, close) => `${open}${chartText(text, names)}${close}`,
  );
}

/**
 * The variant of a chart for phones: half as wide, with shorter bars and the
 * title on two lines.
 *
 * @param {string} svg Chart as the tool draws it, 720 units wide with bars from x 130.
 * @returns {string}
 * @throws When the chart is not drawn that way.
 */
export function narrowChart(svg) {
  const scale = (NARROW.width - NARROW.left - NARROW.right) / (720 - NARROW.left - NARROW.valueRoom);
  const size = /width="720" height="(\d+)" viewBox="0 0 720 \1"/u.exec(svg);
  const title = /<text x="0" y="16"([^>]*)>([^<]*)<\/text>/u.exec(svg);
  if (!size || !title || !svg.includes(`M${NARROW.left} `)) throw new Error('The chart has an unknown layout.');
  const height = Number(size[1]) + NARROW.line;
  const words = title[2].split(' ');
  const half = words.findIndex((word, index) => words.slice(0, index + 1).join(' ').length > title[2].length / 2);
  const lines = [words.slice(0, half).join(' '), words.slice(half).join(' ')];
  const body = svg
    .slice(title.index + title[0].length, svg.lastIndexOf('</svg>'))
    .replace(/M130 (\d+)h([\d.]+)a5 5 0 0 1 0 10h-[\d.]+z([^\n]*\n<text x=")([\d.]+)"|M130 (\d+)h([\d.]+)a5 5 0 0 1 0 10h-[\d.]+z/gu, (
      match, y, straight, between, x, loneY, loneStraight,
    ) => {
      const length = Math.max((Number(straight ?? loneStraight) + 5) * scale, 5);
      const short = Number((length - 5).toFixed(1));
      const path = `M130 ${y ?? loneY}h${short}a5 5 0 0 1 0 10h-${short}z`;
      return between === undefined ? path : `${path}${between}${Number((NARROW.left + length + 6).toFixed(1))}"`;
    });
  const head = svg
    .slice(0, title.index)
    .replace(size[0], `width="${NARROW.width}" height="${height}" viewBox="0 0 ${NARROW.width} ${height}"`);
  const heading = lines
    .map((line, index) => `<text x="0" y="${16 + index * NARROW.line}"${title[1]}>${line}</text>`)
    .join('\n');
  return `${head}${heading}\n<g transform="translate(0 ${NARROW.line})">${body}</g>\n</svg>\n`;
}

/**
 * Replaces the content between the markers of a block.
 *
 * @param {string} page Source of the page.
 * @param {string} name Name of the block.
 * @param {string} content New content.
 * @returns {string}
 * @throws When the page lacks the markers.
 */
export function fillBlock(page, name, content) {
  const start = `<!-- measurements:${name}:start -->`;
  const end = `<!-- measurements:${name}:end -->`;
  const from = page.indexOf(start);
  const to = page.indexOf(end);
  if (from < 0 || to < from) throw new Error(`The page lacks the markers of the block ${name}.`);
  return `${page.slice(0, from + start.length)}\n\n${content}\n\n${page.slice(to)}`;
}

function format(language) {
  const decimal = (text) => text.replace('.', WORDS[language].decimal);
  const signed = (text, value) => `${value > 0 && !/^[0.]+$/u.test(text) ? '+' : ''}${text}`;
  return {
    number: (value, digits) => decimal(value.toFixed(digits)),
    signed: (value, digits) => decimal(signed(value.toFixed(digits), value)),
    tokens: (value) => `${decimal((value / 1000).toFixed(1))}k`,
    percent: (value) => {
      const rounded = Math.round(value * 100);
      return `${rounded > 0 ? '+' : ''}${rounded}${language === 'es' ? ' %' : '%'}`;
    },
    share: (value) => `${Math.abs(Math.round(value * 100))}${language === 'es' ? ' %' : '%'}`,
    points: (value) => {
      const rounded = Math.round(value * 100);
      return `${rounded > 0 ? '+' : ''}${rounded}`;
    },
  };
}

function table(header, rows) {
  return [header, header.map(() => '---'), ...rows].map((row) => `| ${row.join(' | ')} |`).join('\n');
}

function list(items) {
  return items.map((item) => `- ${item}`).join('\n');
}

function setName(language, { set, model }) {
  return `${WORDS[language].sets[set]}, ${MODELS[model]}`;
}

function projectsOf(source, set) {
  return source.projects.filter((project) => project.set === set);
}

function change(byType, types) {
  const total = (mode) =>
    types.reduce((sum, type) => sum + byType[type][mode].meanTokens * byType[type][mode].runs, 0);
  return total('sharedgraph') / total('none') - 1;
}

function requireNoDifferenceInCorrect(summary) {
  for (const { set, model, difference } of summary.sets) {
    if (difference.correct.low > 0 || difference.correct.high < 0) {
      throw new Error(`Correct answers differ for ${set} ${model}: the text of the pages has to say so.`);
    }
  }
}

function home(language, summary) {
  const { share } = format(language);
  const large = summary.sets.filter((entry) => entry.set === 'wide');
  if (large.some((entry) => entry.difference.tokensRelative.high >= 0)) {
    throw new Error('A large project set shows no saving of tokens: the home page has to say so.');
  }
  const savings = large
    .map(({ model, difference }) =>
      language === 'en'
        ? `${share(difference.tokensRelative.value)} fewer with ${MODELS[model]}`
        : `un ${share(difference.tokensRelative.value)} menos con ${MODELS[model]}`,
    )
    .join(WORDS[language].and);
  return language === 'en'
    ? `On three large public projects, Claude Code used fewer tokens with Sharedgraph than without
a graph (${savings}), and no difference in correct answers is shown.
[See the measurements](measurements/index.md).`
    : `En tres proyectos públicos grandes, Claude Code gastó menos tokens con Sharedgraph que sin
grafo (${savings}), y no se observa ninguna diferencia en las respuestas correctas.
[Ver las mediciones](measurements/index.md).`;
}

function scope(language, summary, source) {
  const questions = Object.values(source.questions).reduce((sum, set) => sum + set.total, 0);
  const runs = summary.sets.reduce((sum, entry) => sum + entry.runs, 0);
  const projects = source.projects.length;
  return language === 'en'
    ? `Claude Code was asked ${questions} questions about the code of ${projects} public projects,
without a graph, with the graph used directly through graphify, and with Sharedgraph, in ${runs}
sessions in total. Each answer was compared with the expected names or files, and the tokens, cost
and tool calls of each session were recorded.`
    : `Se hicieron ${questions} preguntas a Claude Code sobre el código de ${projects} proyectos
públicos, sin grafo, con el grafo usado directamente con graphify y con Sharedgraph, en
${runs} sesiones en total. Cada respuesta se comparó con los nombres o ficheros esperados, y se
anotaron los tokens, el coste y las llamadas a herramientas de cada sesión.`;
}

function comparison(language, summary) {
  requireNoDifferenceInCorrect(summary);
  const { percent, signed, points } = format(language);
  const { range } = WORDS[language];
  const span = ({ value, low, high }, shown) => range(shown(value), shown(low), shown(high));
  const header =
    language === 'en'
      ? ['Questions and model', 'Tokens', 'Cost per question (USD)', 'Tool calls', 'Fully correct (points)']
      : ['Preguntas y modelo', 'Tokens', 'Coste por pregunta (USD)', 'Llamadas', 'Totalmente correctas (puntos)'];
  const rows = summary.sets.map((entry) => {
    const { tokensRelative, costUsd, toolCalls, correct } = entry.difference;
    return [
      setName(language, entry),
      span(tokensRelative, percent),
      span(costUsd, (value) => signed(value, 4)),
      span(toolCalls, (value) => signed(value, 1)),
      span(correct, points),
    ];
  });
  const text =
    language === 'en'
      ? `Sharedgraph compared with no graph. A negative number means that Sharedgraph used less, or
answered fewer questions correctly. In brackets, the 95% interval over the questions.`
      : `Sharedgraph comparado con no usar grafo. Un número negativo significa que Sharedgraph gastó
menos, o que acertó menos preguntas. Entre paréntesis, el intervalo del 95 % sobre las preguntas.`;
  const verdict =
    language === 'en'
      ? `**No difference in correct answers is shown:** every interval of the last column includes zero.`
      : `**No se observa ninguna diferencia en las respuestas correctas:** todos los intervalos de la
última columna incluyen el cero.`;
  return `${text}\n\n${table(header, rows)}\n\n${verdict}`;
}

function charts(language, files, sizes) {
  const variants = files.filter((file) => file.endsWith('-light.svg')).sort();
  const order = ['tokens', 'correct'];
  variants.sort((one, other) => order.indexOf(one.split('-')[0]) - order.indexOf(other.split('-')[0]));
  return variants
    .map((file) => {
      const [kind, model] = file.split('-');
      const name = MODELS[model];
      const alt =
        language === 'en'
          ? {
              tokens: `Mean tokens per question by question type, large projects, ${name}`,
              correct: `Fully correct answers by project, ${name}`,
            }[kind]
          : {
              tokens: `Tokens medios por pregunta según el tipo, proyectos grandes, ${name}`,
              correct: `Respuestas totalmente correctas por proyecto, ${name}`,
            }[kind];
      if (!alt) throw new Error(`The chart ${file} has no description.`);
      const base = `../assets/measurements/${language}/${kind}-${model}`;
      const narrow = `../assets/measurements/${language}/narrow-${kind}-${model}`;
      return `![${alt}](${base}-light.svg#only-light){ .site-chart ${sizes[file]} }
![${alt}](${base}-dark.svg#only-dark){ .site-chart ${sizes[file]} }
![${alt}](${narrow}-light.svg#only-light){ .site-chart-narrow ${sizes[`narrow-${file}`]} }
![${alt}](${narrow}-dark.svg#only-dark){ .site-chart-narrow ${sizes[`narrow-${file}`]} }`;
    })
    .join('\n\n');
}

function weak(language, summary) {
  const { percent } = format(language);
  const words = WORDS[language];
  const each = (text) => summary.sets.map(text).join(', ');
  const lookups = each((entry) => `${percent(change(entry.byType, LOOKUPS))} (${setName(language, entry)})`);
  const overall = (set) =>
    summary.sets
      .filter((entry) => entry.set === set)
      .map((entry) =>
        language === 'en'
          ? `${percent(entry.difference.tokensRelative.value)} with ${MODELS[entry.model]}`
          : `${percent(entry.difference.tokensRelative.value)} con ${MODELS[entry.model]}`,
      )
      .join(words.and);
  const dearer = summary.sets.flatMap((entry) =>
    TYPES.filter((type) => !LOOKUPS.includes(type) && entry.byType[type])
      .filter((type) => entry.byType[type].sharedgraph.meanTokens >= entry.byType[type].none.meanTokens)
      .map((type) => `"${words.types[type]}" ${percent(change(entry.byType, [type]))} (${setName(language, entry)})`),
  );
  const worse = summary.sets.flatMap((entry) =>
    Object.entries(entry.byProject)
      .filter(([, modes]) => modes.sharedgraph.correct < modes.none.correct)
      .map(([project, { sharedgraph, none }]) => {
        const found = `${sharedgraph.correct}/${sharedgraph.runs}`;
        const without = `${none.correct}/${none.runs}`;
        return language === 'en'
          ? `**Fully correct answers:** ${project} with ${MODELS[entry.model]} had ${found} with Sharedgraph and ${without} without a graph.`
          : `**Respuestas totalmente correctas:** ${project} con ${MODELS[entry.model]} tuvo ${found} con Sharedgraph y ${without} sin grafo.`;
      }),
  );
  const unused = each(({ modes, ...entry }) => {
    const { runs, shellRuns } = modes.sharedgraph;
    return `${runs - shellRuns} ${language === 'en' ? 'of' : 'de'} ${runs} (${setName(language, entry)})`;
  });
  const items = [
    language === 'en'
      ? `**Finding a file, or asking for something that does not exist.** Change in mean tokens: ${lookups}.`
      : `**Encontrar un fichero, o preguntar por algo que no existe.** Cambio en los tokens medios: ${lookups}.`,
    language === 'en'
      ? `**Small projects gain less.** Total tokens change ${overall('base')} on the small projects and ${overall('wide')} on the large ones.`
      : `**Los proyectos pequeños ganan menos.** Los tokens totales cambian ${overall('base')} en los pequeños y ${overall('wide')} en los grandes.`,
    ...(dearer.length
      ? [
          language === 'en'
            ? `**Other question types with no saving in mean tokens:** ${dearer.join(', ')}.`
            : `**Otros tipos de pregunta sin ahorro en tokens medios:** ${dearer.join(', ')}.`,
        ]
      : []),
    ...worse,
    ...hugo(language, summary),
    language === 'en'
      ? `**Runs in which the agent did not call the command.** The agent decides whether to call
  \`sharedgraph\`; in the Sharedgraph mode, these runs did not try a shell command, which is the only
  way to call it, and only searched and read files: ${unused}.`
      : `**Ejecuciones en las que el agente no llamó al comando.** El agente decide si llama a
  \`sharedgraph\`; en el modo Sharedgraph, estas ejecuciones no intentaron ningún comando de consola,
  que es la única forma de llamarlo, y solo buscaron y leyeron ficheros: ${unused}.`,
  ];
  return list(items);
}

function hugo(language, summary) {
  const found = summary.sets.find((entry) => entry.set === 'wide' && entry.model === 'haiku');
  const modes = found?.byProject.hugo;
  if (!modes || modes.sharedgraph.correct >= modes.none.correct) return [];
  const missed = (id) => {
    const { runs, correct } = found.byQuestion[id].sharedgraph;
    return `${runs - correct} ${language === 'en' ? 'of' : 'de'} ${runs}`;
  };
  return [
    language === 'en'
      ? `**Hugo with Haiku**, answers reviewed one by one. \`hugo-01\` missed the same caller,
  \`OpenFilesForWriting\`, in ${missed('hugo-01')} rounds, and \`hugo-03\` ended with an empty answer in
  ${missed('hugo-03')}.`
      : `**Hugo con Haiku**, respuestas revisadas una a una. \`hugo-01\` omitió la misma llamada,
  \`OpenFilesForWriting\`, en ${missed('hugo-01')} rondas, y \`hugo-03\` terminó con una respuesta vacía
  en ${missed('hugo-03')}.`,
  ];
}

function graphify(language, summary) {
  const { number, tokens } = format(language);
  const words = WORDS[language];
  const header =
    language === 'en'
      ? ['Questions and model', 'Mode', 'Fully correct', 'Mean tokens', 'Mean cost (USD)', 'Tool calls']
      : ['Preguntas y modelo', 'Modo', 'Totalmente correctas', 'Tokens medios', 'Coste medio (USD)', 'Llamadas'];
  const rows = summary.sets.flatMap((entry) =>
    MODES.map((mode) => {
      const found = entry.modes[mode];
      return [
        setName(language, entry),
        words.modes[mode],
        `${found.correct}/${found.runs}`,
        tokens(found.meanTokens),
        number(found.meanCostUsd, 4),
        number(found.meanToolCalls, 1),
      ];
    }),
  );
  const better = summary.sets.flatMap((entry) => {
    const answers = [
      [language === 'en' ? 'all projects' : 'todos los proyectos', entry.modes],
      ...Object.entries(entry.byProject),
    ]
      .filter(([, { engine, sharedgraph }]) => engine.correct > sharedgraph.correct)
      .map(([group, { engine, sharedgraph }]) => `${group} ${engine.correct}/${engine.runs} ${language === 'en' ? 'against' : 'frente a'} ${sharedgraph.correct}/${sharedgraph.runs}`);
    const cheaper = TYPES.filter((type) => entry.byType[type])
      .filter((type) => entry.byType[type].engine.meanTokens < entry.byType[type].sharedgraph.meanTokens)
      .map((type) => `"${words.types[type]}" ${tokens(entry.byType[type].engine.meanTokens)} ${language === 'en' ? 'against' : 'frente a'} ${tokens(entry.byType[type].sharedgraph.meanTokens)}`);
    const name = setName(language, entry);
    return [
      ...(answers.length
        ? [`${name}, ${language === 'en' ? 'more fully correct answers' : 'más respuestas totalmente correctas'}: ${answers.join('; ')}.`]
        : []),
      ...(cheaper.length
        ? [`${name}, ${language === 'en' ? 'fewer mean tokens' : 'menos tokens medios'}: ${cheaper.join('; ')}.`]
        : []),
    ];
  });
  const heading = language === 'en' ? 'Where graphify used directly did better than Sharedgraph:' : 'Donde graphify usado directamente lo hizo mejor que Sharedgraph:';
  return `${table(header, rows)}\n\n${heading}\n\n${list(better)}`;
}

function questions(language, summary, source) {
  const header =
    language === 'en'
      ? ['Questions', 'Projects', 'Number of questions', 'Model', 'Rounds', 'Sessions']
      : ['Preguntas', 'Proyectos', 'Número de preguntas', 'Modelo', 'Rondas', 'Sesiones'];
  return table(
    header,
    summary.sets.map((entry) => [
      WORDS[language].sets[entry.set],
      String(projectsOf(source, entry.set).length),
      String(entry.questions),
      MODELS[entry.model],
      String(entry.rounds),
      String(entry.runs),
    ]),
  );
}

function versions(language, summary, source) {
  const models = Object.entries(source.models)
    .map(([alias, full]) => `\`${alias}\` (\`${full}\`)`)
    .join(WORDS[language].and);
  const { resamples } = summary.bootstrap;
  return list(
    language === 'en'
      ? [
          `Date of the runs: ${source.date}.`,
          `Sharedgraph ${source.sharedgraph}.`,
          `graphify ${source.graphify}.`,
          `Claude Code ${source.claudeCode}.`,
          `Models, asked by alias: ${models}, as the aliases resolved on the computer that ran them.`,
          `Intervals: paired bootstrap over the questions with a fixed seed and ${resamples} resamples.`,
        ]
      : [
          `Fecha de las ejecuciones: ${source.date}.`,
          `Sharedgraph ${source.sharedgraph}.`,
          `graphify ${source.graphify}.`,
          `Claude Code ${source.claudeCode}.`,
          `Modelos, pedidos por su alias: ${models}, como se resolvieron los alias en el equipo que los ejecutó.`,
          `Intervalos: bootstrap pareado sobre las preguntas con semilla fija y ${resamples} remuestreos.`,
        ],
  );
}

function projects(language, source) {
  return table(
    language === 'en' ? ['Project', 'Set', 'Commit'] : ['Proyecto', 'Conjunto', 'Commit'],
    source.projects.map((project) => [
      `[${project.name}](${project.url})`,
      WORDS[language].setNames[project.set],
      `\`${project.commit}\``,
    ]),
  );
}

/**
 * The content of every generated block of one language.
 *
 * @param {'en' | 'es'} language
 * @param {object} summary Statistics the tool computed.
 * @param {object} source Versions, projects and question counts of the runs.
 * @param {string[]} chartFiles Names of the charts.
 * @param {Record<string, string>} sizes Width and height attributes of each chart and of its narrow variant.
 * @returns {Record<string, string>}
 */
export function blocks(language, summary, source, chartFiles, sizes) {
  return {
    home: home(language, summary),
    scope: scope(language, summary, source),
    comparison: comparison(language, summary),
    charts: charts(language, chartFiles, sizes),
    weak: weak(language, summary),
    graphify: graphify(language, summary),
    questions: questions(language, summary, source),
    versions: versions(language, summary, source),
    projects: projects(language, source),
  };
}

function sizeOf(svg) {
  const [, width, height] = /width="(\d+)" height="(\d+)"/u.exec(svg);
  return `width="${width}" height="${height}"`;
}

async function read(path) {
  return (await readFile(path, 'utf8')).replaceAll('\r\n', '\n');
}

/**
 * Everything that follows from the copied results.
 *
 * @param {string} base Folder of this repository.
 * @returns {Promise<Map<string, string>>} Content of each generated file by its path.
 */
export async function outputs(base) {
  const summary = JSON.parse(await read(resolve(base, SUMMARY)));
  const source = JSON.parse(await read(resolve(base, SOURCE)));
  const chartFiles = (await readdir(resolve(base, CHARTS, 'en'))).filter((file) => file.endsWith('.svg') && !file.startsWith('narrow-'))
    .sort();
  const names = new Set(source.projects.map((project) => project.name));
  const files = new Map();
  const sizes = {};
  for (const file of chartFiles) {
    const english = await read(resolve(base, CHARTS, 'en', file));
    const translated = translateChart(english, names);
    files.set(`${CHARTS}/es/${file}`, translated);
    files.set(`${CHARTS}/en/narrow-${file}`, narrowChart(english));
    files.set(`${CHARTS}/es/narrow-${file}`, narrowChart(translated));
    sizes[file] = sizeOf(english);
    sizes[`narrow-${file}`] = sizeOf(narrowChart(english));
  }
  for (const language of ['en', 'es']) {
    const content = blocks(language, summary, source, chartFiles, sizes);
    for (const [page, held] of Object.entries(PAGES)) {
      const path = `docs/${language}/${page}`;
      let text = await read(resolve(base, path));
      for (const name of held) text = fillBlock(text, name, content[name]);
      files.set(path, text);
    }
  }
  return files;
}

async function write(base, path, content) {
  await mkdir(dirname(resolve(base, path)), { recursive: true });
  await writeFile(resolve(base, path), content);
}

function required(text, pattern, what) {
  const found = pattern.exec(text);
  if (!found) throw new Error(`The benchmark of the tool does not state its ${what}.`);
  return found;
}

async function importResults(base, tool) {
  const benchmark = resolve(tool, 'benchmark');
  const notes = await read(resolve(benchmark, 'README.md'));
  const [, haiku, sonnet] = required(notes, /`haiku` \(`([^`]+)`\) and `sonnet` \(`([^`]+)`\)/u, 'models');
  const source = {
    date: required(notes, /Date of the runs: (\d{4}-\d{2}-\d{2})/u, 'date')[1],
    sharedgraph: required(notes, /Sharedgraph (\d+\.\d+\.\d+)\./u, 'version')[1],
    graphify: required(notes, /graphify (\d+\.\d+\.\d+)/u, 'graphify version')[1],
    claudeCode: required(notes, /Claude Code (\d+\.\d+\.\d+)/u, 'Claude Code version')[1],
    models: { haiku, sonnet },
    questions: {},
    projects: [],
  };
  for (const [set, file] of Object.entries(QUESTION_FILES)) {
    const data = parse(await read(resolve(benchmark, file)));
    source.questions[set] = { total: data.questions.length };
    for (const [name, { url, commit }] of Object.entries(data.projects)) {
      source.projects.push({ name, set, url, commit });
    }
  }
  await write(base, SOURCE, `${JSON.stringify(source, null, 2)}\n`);
  await write(base, SUMMARY, await read(resolve(benchmark, 'summary.json')));
  for (const file of await readdir(resolve(benchmark, 'charts'))) {
    if (file.endsWith('.svg')) await write(base, `${CHARTS}/en/${file}`, await read(resolve(benchmark, 'charts', file)));
  }
}

async function main() {
  const args = process.argv.slice(2);
  const check = args.includes('--check');
  const tool = args.find((argument) => !argument.startsWith('--'));
  if (tool) await importResults(root, resolve(tool));
  const stale = [];
  for (const [path, content] of await outputs(root)) {
    const current = await read(resolve(root, path)).catch(() => null);
    if (current === content) continue;
    if (check) stale.push(path);
    else await write(root, path, content);
  }
  if (stale.length) {
    throw new Error(`These files differ from the results; run npm run measurements:\n${stale.join('\n')}`);
  }
  console.log(check ? 'The measurement pages match the results.' : 'Wrote the measurement pages.');
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) await main();
