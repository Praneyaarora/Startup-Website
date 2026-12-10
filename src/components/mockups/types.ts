export type MockupSpec = {
  title: string;
  kpis: { label: string; value: string }[];
  bars?: { label: string; items: [string, number][] };
  rows?: [string, string, string][];
  line?: { label: string; a: number[]; b: number[] };
  heat?: { rows: string[]; cols: number; seed: number };
};
