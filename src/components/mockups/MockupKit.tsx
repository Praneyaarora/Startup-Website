import type { ReactNode } from 'react';
import type { MockupSpec } from './types';

/** Small, crisp SVG/HTML chart primitives in brand tones. All values are sample data. */

export function Kpis({ items }: { items: { label: string; value: string }[] }) {
  return (
    <div className="mk-kpis">
      {items.map((k) => (
        <div className="mk-kpi" key={k.label}>
          <span className="mk-kpi__label">{k.label}</span>
          <span className="mk-kpi__value">{k.value}</span>
        </div>
      ))}
    </div>
  );
}

export function Bars({ items, label }: { items: [string, number][]; label?: string }) {
  const max = Math.max(...items.map((i) => i[1]));
  return (
    <div className="mk-bars" aria-label={label}>
      {label && <span className="mk-caption">{label}</span>}
      {items.map(([name, v], i) => (
        <div className="mk-bar" key={name}>
          <span className="mk-bar__name">{name}</span>
          <span className="mk-bar__track">
            <span className="mk-bar__fill" style={{ width: `${(v / max) * 100}%`, animationDelay: `${i * 70}ms` }} />
          </span>
          <span className="mk-bar__val">{v}</span>
        </div>
      ))}
    </div>
  );
}

function pathFrom(values: number[], w: number, h: number, min: number, max: number) {
  return values
    .map((v, i) => {
      const x = (i / (values.length - 1)) * w;
      const y = h - ((v - min) / (max - min || 1)) * h;
      return `${i ? 'L' : 'M'}${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');
}

export function LineChart({
  a,
  b,
  label,
  band = false,
  height = 120,
}: {
  a: number[];
  b?: number[];
  label?: string;
  band?: boolean;
  height?: number;
}) {
  const w = 320;
  const h = height;
  const all = [...a, ...(b ?? [])];
  const min = Math.min(...all) * 0.9;
  const max = Math.max(...all) * 1.05;
  const pa = pathFrom(a, w, h, min, max);
  const pb = b ? pathFrom(b, w, h, min, max) : '';
  const bandPath = b && band
    ? `${pathFrom(b.map((v) => v * 1.08), w, h, min, max)} ${b
        .map((v, i) => [i, v * 0.92] as const)
        .reverse()
        .map(([i, v]) => `L${((i / (b.length - 1)) * w).toFixed(1)},${(h - ((v - min) / (max - min)) * h).toFixed(1)}`)
        .join(' ')} Z`
    : '';
  return (
    <div className="mk-line draw-on">
      {label && <span className="mk-caption">{label}</span>}
      <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" role="img" aria-label={label ?? 'Line chart (sample data)'}>
        {[0.25, 0.5, 0.75].map((g) => (
          <line key={g} x1="0" x2={w} y1={h * g} y2={h * g} className="mk-grid" />
        ))}
        {bandPath && <path d={bandPath} className="mk-band" />}
        {pb && <path d={pb} className="mk-path mk-path--b" />}
        <path d={`${pa} L${w},${h} L0,${h} Z`} className="mk-area" />
        <path d={pa} className="mk-path" />
      </svg>
      {b && (
        <div className="mk-legend">
          <span><i className="mk-dot" /> Actual</span>
          <span><i className="mk-dot mk-dot--b" /> {band ? 'Forecast' : 'Previous'}</span>
        </div>
      )}
    </div>
  );
}

export function Rows({ rows }: { rows: [string, string, string][] }) {
  return (
    <div className="mk-rows">
      {rows.map(([a, b, c], i) => (
        <div className="mk-row" key={i} style={{ animationDelay: `${i * 80}ms` }}>
          <span className="mk-row__a">{a}</span>
          <span className="mk-row__b">{b}</span>
          <span className={`mk-tag ${/review|pending|planned/i.test(c) ? 'mk-tag--muted' : ''}`}>{c}</span>
        </div>
      ))}
    </div>
  );
}

export function Heat({ rows, cols, seed }: { rows: string[]; cols: number; seed: number }) {
  let s = seed;
  const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  return (
    <div className="mk-heat" style={{ gridTemplateColumns: `2.4em repeat(${cols}, 1fr)` }}>
      {rows.map((r, ri) => (
        <div className="mk-heat__row" key={r} style={{ display: 'contents' }}>
          <span className="mk-heat__label">{r}</span>
          {Array.from({ length: cols }, (_, ci) => {
            const peak = Math.exp(-((ci - 7) ** 2) / 6) * (ri >= 4 ? 1 : 0.65);
            const v = Math.min(1, 0.15 + peak * 0.8 + rnd() * 0.15);
            return <span key={ci} className="mk-heat__cell" style={{ opacity: 0.18 + v * 0.82 }} />;
          })}
        </div>
      ))}
    </div>
  );
}

export function Window({ title, children, tag = 'Sample data' }: { title: string; children: ReactNode; tag?: string }) {
  return (
    <div className="mk-window">
      <div className="mk-window__bar">
        <span className="mk-window__dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="mk-window__title">{title}</span>
        <span className="mk-window__tag">{tag}</span>
      </div>
      <div className="mk-window__body">{children}</div>
    </div>
  );
}

export function MiniDashboard({ spec }: { spec: MockupSpec }) {
  return (
    <Window title={spec.title}>
      <Kpis items={spec.kpis} />
      {spec.bars && <Bars items={spec.bars.items} label={spec.bars.label} />}
      {spec.line && <LineChart a={spec.line.a} b={spec.line.b} label={spec.line.label} band />}
      {spec.rows && <Rows rows={spec.rows} />}
      {spec.heat && <Heat {...spec.heat} />}
    </Window>
  );
}
