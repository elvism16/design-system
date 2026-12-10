/**
 * Token-Build v2: liest den Figma-Export aus tokens/source/ (DTCG 2025.10)
 * und schreibt tokens/build/v2/tokens.css.
 *
 * Aufbau der Ausgabe:
 *   :root                                → Grundstock + Farbmodus "default" + kleinster Breakpoint
 *   @media (min-width: …) { :root }      → nur Werte, die sich je Breakpoint ändern
 *   .on-color                            → nur Farben, die sich auf dunklen Flächen ändern
 *                                          (Klasse laut Figma-Komponentenbeschreibung)
 *
 * CSS-Namen kommen aus Figma (codeSyntax WEB), damit Figma Dev Mode und Code gleich heißen.
 * Läuft parallel zum alten Build (scripts/build-tokens.mjs), bis alle Komponenten umgestellt sind.
 */
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';

const SOURCE = 'tokens/source';
const OUT_DIR = 'tokens/build/v2';
const REM_BASE = 16;

const resolver = JSON.parse(await readFile(path.join(SOURCE, 'tece.resolver.json'), 'utf8'));

/* ---------- Dateien laden und flach machen ---------- */
const loadFile = async (ref) => JSON.parse(await readFile(path.join(SOURCE, ref), 'utf8'));

const flatten = (node, prefix = [], out = new Map()) => {
  if (node && typeof node === 'object' && '$value' in node) {
    out.set(prefix.join('.'), node);
    return out;
  }
  for (const [key, child] of Object.entries(node ?? {})) {
    if (key.startsWith('$')) continue;
    flatten(child, [...prefix, key], out);
  }
  return out;
};

const sourceOf = new Map(); // Token-Pfad → Quelldatei, für die Doku

const loadSet = async (refs) => {
  const merged = new Map();
  for (const { $ref } of refs) {
    for (const [name, token] of flatten(await loadFile($ref))) {
      if (merged.has(name)) throw new Error(`Token doppelt definiert: ${name} (${$ref})`);
      merged.set(name, token);
      sourceOf.set(name, $ref.replace(/^\.\//, ''));
    }
  }
  return merged;
};

const foundation = await loadSet(resolver.sets.foundation.sources);
const colorModes = resolver.modifiers['color-mode'].contexts;
const breakpoints = resolver.modifiers.breakpoint.contexts;

const color = {};
for (const [mode, refs] of Object.entries(colorModes)) color[mode] = await loadSet(refs);
const bp = {};
for (const [name, refs] of Object.entries(breakpoints)) bp[name] = await loadSet(refs);

/* ---------- Kontext: alle Tokens einer Kombination ---------- */
const context = (mode, breakpoint) => {
  const all = new Map(foundation);
  for (const set of [color[mode], bp[breakpoint]]) {
    for (const [name, token] of set) {
      if (all.has(name)) throw new Error(`Token in mehreren Ebenen definiert: ${name}`);
      all.set(name, token);
    }
  }
  return all;
};

/* ---------- Namen ---------- */
const cssName = (pathName, token) => {
  const web = token.$extensions?.['com.figma']?.codeSyntax?.WEB;
  const match = typeof web === 'string' && web.match(/var\((--[a-z0-9-]+)\)/i);
  return match ? match[1] : `--tece-${pathName.replaceAll('.', '-')}`;
};

/* ---------- Werte ---------- */
const isRef = (v) => typeof v === 'string' && v.startsWith('{') && v.endsWith('}');

const resolveToken = (tokens, pathName, seen = new Set()) => {
  if (seen.has(pathName)) throw new Error(`Zirkulärer Verweis: ${[...seen, pathName].join(' → ')}`);
  const token = tokens.get(pathName);
  if (!token) throw new Error(`Verweis ins Leere: ${pathName}`);
  return isRef(token.$value)
    ? resolveToken(tokens, token.$value.slice(1, -1), new Set([...seen, pathName]))
    : token;
};

// In rem: Abstände und Schriftgrößen. In px: Konturen, Radien, Größen, Raster.
const usesRem = (pathName) => pathName.startsWith('spacing.') || pathName.endsWith('.font-size');

const formatColor = ({ components, alpha = 1, hex }) => {
  if (alpha === 1 && hex) return hex.slice(0, 7);
  const [r, g, b] = components.map((c) => Math.round(c * 255));
  return alpha === 1 ? `rgb(${r} ${g} ${b})` : `rgb(${r} ${g} ${b} / ${Number(alpha.toFixed(3))})`;
};

const formatValue = (pathName, type, value) => {
  switch (type) {
    case 'color':
      return formatColor(value);
    case 'dimension': {
      const { value: num, unit } = value;
      if (unit === 'px' && usesRem(pathName) && num !== 0) return `${Number((num / REM_BASE).toFixed(4))}rem`;
      return num === 0 ? '0' : `${num}${unit}`;
    }
    case 'fontFamily':
      return (Array.isArray(value) ? value : [value]).map((f) => (/\s/.test(f) ? `"${f}"` : f)).join(', ');
    case 'fontWeight':
    case 'number':
      return String(value);
    default:
      return typeof value === 'string' && /\s/.test(value) ? `"${value}"` : String(value);
  }
};

// Verweise bleiben als var(--…) erhalten, damit Farbmodi und Breakpoints durchwirken.
const cssValue = (tokens, pathName) => {
  const token = tokens.get(pathName);
  // Abstände und Schriftgrößen immer als fester rem-Wert, auch wenn sie auf px-Primitive verweisen
  if (usesRem(pathName)) {
    const target = resolveToken(tokens, pathName);
    return formatValue(pathName, target.$type, target.$value);
  }
  if (isRef(token.$value)) {
    const target = token.$value.slice(1, -1);
    if (!tokens.has(target)) throw new Error(`Verweis ins Leere: ${pathName} → ${target}`);
    // Typ des Ziels prüfen, aufgelöst wird erst im Browser
    resolveToken(tokens, target);
    return `var(${cssName(target, tokens.get(target))})`;
  }
  return formatValue(pathName, token.$type, token.$value);
};

const declarations = (tokens, names) =>
  names.map((name) => `  ${cssName(name, tokens.get(name))}: ${cssValue(tokens, name)};`);

/* ---------- Doppelte CSS-Namen verhindern ---------- */
const base = context('default', 'sm');
const seenCss = new Map();
for (const [name, token] of base) {
  const css = cssName(name, token);
  if (seenCss.has(css)) throw new Error(`CSS-Name doppelt: ${css} (${seenCss.get(css)} und ${name})`);
  seenCss.set(css, name);
}

/* ---------- Breakpoints sortieren (Mobile First) ---------- */
const minWidth = (name) => bp[name].get('breakpoint.min-width')?.$value?.value ?? 0;
const bpOrder = Object.keys(bp).sort((a, b) => minWidth(a) - minWidth(b));
const [smallest, ...larger] = bpOrder;

/* ---------- CSS schreiben ---------- */
const lines = [
  '/* Generiert von scripts/build-tokens-v2.mjs aus tokens/source/. Nicht von Hand ändern. */',
  '',
  `/* Grundstock, Farbmodus "default", Breakpoint "${smallest}" */`,
  ':root {',
  ...declarations(base, [...context('default', smallest).keys()]),
  '}',
];

let previous = context('default', smallest);
for (const name of larger) {
  const current = context('default', name);
  const changed = [...bp[name].keys()].filter((key) => cssValue(current, key) !== cssValue(previous, key));
  lines.push('', `/* Breakpoint "${name}" */`, `@media (min-width: ${minWidth(name)}px) {`, '  :root {');
  lines.push(...declarations(current, changed).map((l) => `  ${l}`), '  }', '}');
  previous = current;
}

for (const mode of Object.keys(color).filter((m) => m !== 'default')) {
  const current = context(mode, smallest);
  const changed = [...color[mode].keys()].filter((key) => cssValue(current, key) !== cssValue(base, key));
  lines.push('', `/* Farbmodus "${mode}": für dunkle Flächen, gesetzt als Klasse am umgebenden Element */`, `.${mode} {`);
  lines.push(...declarations(current, changed), '}');
}

await mkdir(OUT_DIR, { recursive: true });
await writeFile(path.join(OUT_DIR, 'tokens.css'), `${lines.join('\n')}\n`);

/* ---------- Daten für die Doku in Storybook ---------- */
// Jeder Token mit aufgelöstem Wert je Farbmodus bzw. Breakpoint. Werte nie von Hand pflegen (SPEC-06).
const categoryOf = (name) => {
  const file = sourceOf.get(name) ?? '';
  if (file.startsWith('primitives')) return 'primitive';
  if (file.startsWith('base-color')) return 'base-color';
  if (file.startsWith('specs-elements')) return 'specs';
  if (file.startsWith('color/')) return 'component-color';
  if (file.startsWith('breakpoint/')) return 'layout';
  if (file.startsWith('typography/')) return 'typography';
  return 'other';
};

const displayValue = (tokens, name) => {
  const target = resolveToken(tokens, name);
  const value = formatValue(name, target.$type, target.$value);
  if (target.$type === 'dimension' && value.endsWith('rem')) return `${value} (${target.$value.value}px)`;
  return value;
};

const docTokens = [];
for (const name of base.keys()) {
  const token = base.get(name);
  const category = categoryOf(name);
  let values;
  if (category === 'component-color') {
    values = Object.fromEntries(Object.keys(color).map((m) => [m, displayValue(context(m, smallest), name)]));
  } else if (category === 'layout' || category === 'typography') {
    values = Object.fromEntries(bpOrder.map((b) => [b, displayValue(context('default', b), name)]));
  } else {
    values = { all: displayValue(base, name) };
  }
  docTokens.push({
    path: name,
    css: cssName(name, token),
    type: token.$type,
    category,
    reference: isRef(token.$value) ? token.$value.slice(1, -1) : null,
    description: token.$description ?? null,
    values,
  });
}

await writeFile(
  path.join(OUT_DIR, 'tokens.docs.json'),
  `${JSON.stringify(
    {
      colorModes: Object.keys(color),
      breakpoints: bpOrder.map((name) => ({ name, minWidth: minWidth(name) })),
      tokens: docTokens,
    },
    null,
    2,
  )}\n`,
);
console.log(`✔︎ ${OUT_DIR}/tokens.css (${base.size} Tokens, Breakpoints: ${bpOrder.join(', ')}, Farbmodi: ${Object.keys(color).join(', ')})`);
