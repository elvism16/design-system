import { useMemo, useState, type ReactNode } from 'react';
import data from '../../../tokens/build/v2/tokens.docs.json';
import styles from './TokenDocs.module.css';

/* Daten kommen aus scripts/build-tokens-v2.mjs. Hier werden keine Werte gepflegt (SPEC-06). */

type Category = 'primitive' | 'base-color' | 'specs' | 'component-color' | 'layout' | 'typography';

type Token = {
  path: string;
  css: string;
  type: string;
  category: Category;
  reference: string | null;
  description: string | null;
  values: Record<string, string>;
};

const tokens = data.tokens as Token[];
const colorModes = data.colorModes;
const breakpoints = data.breakpoints;

const darkSurface = tokens.find((t) => t.path === 'bg.brand-default')?.values.all;

/* ---------- Bausteine ---------- */

function Swatch({ color, onDark = false }: { color: string; onDark?: boolean }) {
  return (
    <span
      className={styles.swatch}
      style={onDark && darkSurface ? { backgroundColor: darkSurface, backgroundImage: 'none' } : undefined}
      aria-hidden="true"
    >
      <span className={styles.swatchColor} style={{ backgroundColor: color }} />
    </span>
  );
}

function Value({ token, context, onDark }: { token: Token; context: string; onDark?: boolean }) {
  const value = token.values[context];
  return (
    <div className={styles.cell}>
      {token.type === 'color' && <Swatch color={value} onDark={onDark} />}
      <code>{value}</code>
    </div>
  );
}

function Name({ token, showReference = true }: { token: Token; showReference?: boolean }) {
  return (
    <>
      <code>{token.css}</code>
      <small className={styles.meta}>
        {token.path}
        {showReference && token.reference && <> → {token.reference}</>}
      </small>
      {token.description && <small className={styles.meta}>{token.description}</small>}
    </>
  );
}

function Search({ value, onChange, label }: { value: string; onChange: (v: string) => void; label: string }) {
  return (
    <label className={styles.search}>
      {label}
      <input type="search" value={value} onChange={(e) => onChange(e.target.value)} placeholder="z. B. primary" />
    </label>
  );
}

const useFiltered = (list: Token[]) => {
  const [query, setQuery] = useState('');
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? list.filter((t) => t.path.toLowerCase().includes(q) || t.css.includes(q)) : list;
  }, [list, query]);
  return { query, setQuery, filtered };
};

const groupBy = (list: Token[], key: (t: Token) => string) => {
  const groups = new Map<string, Token[]>();
  for (const t of list) {
    const k = key(t);
    if (!groups.has(k)) groups.set(k, []);
    groups.get(k)!.push(t);
  }
  return groups;
};

function Table({ caption, columns, children }: { caption: string; columns: string[]; children: ReactNode }) {
  return (
    <table className={styles.table}>
      <caption className={styles.srOnly}>{caption}</caption>
      <thead>
        <tr>
          {columns.map((c) => (
            <th key={c} scope="col">{c}</th>
          ))}
        </tr>
      </thead>
      <tbody>{children}</tbody>
    </table>
  );
}

/* ---------- Tabellen ---------- */

const firstSegment = (t: Token) => t.path.split('.')[0];

/** Tokens mit einem einzigen Wert: Primitive, Basisfarben, Komponentenmaße */
export function TokenTable({ category, groupDepth = 1 }: { category: Category; groupDepth?: number }) {
  const list = useMemo(() => tokens.filter((t) => t.category === category), [category]);
  const { query, setQuery, filtered } = useFiltered(list);
  const groups = groupBy(filtered, (t) => t.path.split('.').slice(0, groupDepth).join('.'));

  return (
    <div>
      <Search value={query} onChange={setQuery} label="Tokens filtern" />
      <p className={styles.summary} aria-live="polite">{filtered.length} von {list.length} Tokens</p>
      {[...groups].map(([group, items]) => (
        <details key={group} className={styles.group} open={groups.size <= 6}>
          <summary>{group} <span className={styles.count}>({items.length})</span></summary>
          <Table caption={`Tokens der Gruppe ${group}`} columns={['Token', 'Wert']}>
            {items.map((t) => (
              <tr key={t.path}>
                <th scope="row"><Name token={t} /></th>
                <td><Value token={t} context="all" /></td>
              </tr>
            ))}
          </Table>
        </details>
      ))}
    </div>
  );
}

/** Komponentenfarben: Farbmodus default und on-color nebeneinander */
export function ComponentColorTable() {
  const list = useMemo(() => tokens.filter((t) => t.category === 'component-color'), []);
  const { query, setQuery, filtered } = useFiltered(list);
  const [onlyChanged, setOnlyChanged] = useState(false);
  const visible = onlyChanged ? filtered.filter((t) => new Set(Object.values(t.values)).size > 1) : filtered;
  const groups = groupBy(visible, firstSegment);

  return (
    <div>
      <Search value={query} onChange={setQuery} label="Tokens filtern" />
      <label className={styles.toggle}>
        <input type="checkbox" checked={onlyChanged} onChange={(e) => setOnlyChanged(e.target.checked)} />
        Nur Tokens zeigen, die sich zwischen den Farbmodi unterscheiden
      </label>
      <p className={styles.summary} aria-live="polite">{visible.length} von {list.length} Tokens</p>
      {[...groups].map(([component, items]) => (
        <details key={component} className={styles.group}>
          <summary>{component} <span className={styles.count}>({items.length})</span></summary>
          <Table caption={`Farben der Komponente ${component} je Farbmodus`} columns={['Token', ...colorModes]}>
            {items.map((t) => (
              <tr key={t.path}>
                <th scope="row"><Name token={t} /></th>
                {colorModes.map((m) => (
                  <td key={m}><Value token={t} context={m} onDark={m !== 'default'} /></td>
                ))}
              </tr>
            ))}
          </Table>
        </details>
      ))}
    </div>
  );
}

/** Abstände, Raster und Textstile: ein Wert je Breakpoint */
export function ResponsiveTable({ category, groupDepth = 1 }: { category: 'layout' | 'typography'; groupDepth?: number }) {
  const list = useMemo(() => tokens.filter((t) => t.category === category), [category]);
  const { query, setQuery, filtered } = useFiltered(list);
  const groups = groupBy(filtered, (t) => t.path.split('.').slice(0, groupDepth).join('.'));
  const columns = ['Token', ...breakpoints.map((b) => `${b.name} (ab ${b.minWidth}px)`)];

  return (
    <div>
      <Search value={query} onChange={setQuery} label="Tokens filtern" />
      <p className={styles.summary} aria-live="polite">{filtered.length} von {list.length} Tokens</p>
      {[...groups].map(([group, items]) => (
        <details key={group} className={styles.group} open={groups.size <= 4}>
          <summary>{group} <span className={styles.count}>({items.length})</span></summary>
          <Table caption={`Tokens der Gruppe ${group} je Breakpoint`} columns={columns}>
            {items.map((t) => (
              <tr key={t.path}>
                <th scope="row"><Name token={t} showReference={false} /></th>
                {breakpoints.map((b) => {
                  const value = t.values[b.name];
                  const index = breakpoints.indexOf(b);
                  const changed = index > 0 && value !== t.values[breakpoints[index - 1].name];
                  return (
                    <td key={b.name} className={changed ? styles.changed : undefined}>
                      <code>{value}</code>
                    </td>
                  );
                })}
              </tr>
            ))}
          </Table>
        </details>
      ))}
    </div>
  );
}

/** Textstile live gesetzt. Größe folgt dem aktuellen Breakpoint (Fensterbreite). */
export function TypeSpecimen({ sample = 'Gebäudetechnik für Bad und Haus' }: { sample?: string }) {
  const styleNames = [
    ...new Set(
      tokens.filter((t) => t.category === 'typography').map((t) => t.path.split('.').slice(0, -1).join('.')),
    ),
  ];
  const cssOf = (style: string, prop: string) => tokens.find((t) => t.path === `${style}.${prop}`)?.css;

  return (
    <div className={styles.specimen}>
      <p className={styles.summary}>
        Zeilenhöhe und Laufweite sind nicht als Tokens exportiert (design-ux:OP-21) und hier nicht gesetzt.
        Die Tokens <code>…-font-style</code> enthalten Figma-Schnittnamen wie „regular“ und sind keine gültigen
        CSS-Werte für <code>font-style</code>. Maßgeblich ist <code>…-font-weight</code>.
      </p>
      {styleNames.map((style) => {
        const v = (prop: string) => {
          const css = cssOf(style, prop);
          return css ? `var(${css})` : undefined;
        };
        return (
          <div key={style} className={styles.specimenRow}>
            <code className={styles.meta}>{style}</code>
            <span
              style={{
                fontFamily: v('font-family'),
                fontSize: v('font-size'),
                fontWeight: v('font-weight'),
              }}
            >
              {sample}
            </span>
          </div>
        );
      })}
    </div>
  );
}
