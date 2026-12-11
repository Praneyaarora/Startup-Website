/**
 * Particle formations. Each returns flat typed arrays consumed by ParticleEngine.
 * Formations represent technology concepts — layered neural networks, data surfaces,
 * clustered service graphs and data waves — never celestial scenes.
 */
export type Formation = {
  count: number;
  a: Float32Array; // primary position (flow start for moving particles)
  b: Float32Array; // morph target position
  e: Float32Array; // flow end position (== a for static particles)
  flow: Float32Array; // flow speed in cycles/sec (0 = static)
  size: Float32Array; // px at reference distance
  tone: Float32Array; // 0..1 along the brand palette ramp
  rand: Float32Array;
  edges: number[]; // pairs of particle indices connected by lines
};

export type FormationName = 'hero' | 'network' | 'wave' | 'ambient';

function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

class Builder {
  a: number[] = [];
  b: number[] = [];
  e: number[] = [];
  flow: number[] = [];
  size: number[] = [];
  tone: number[] = [];
  rand: number[] = [];
  edges: number[] = [];
  constructor(private r: () => number) {}
  get count() {
    return this.size.length;
  }
  add(p: number[], opts: { b?: number[]; e?: number[]; flow?: number; size: number; tone: number }) {
    this.a.push(...p);
    this.b.push(...(opts.b ?? p));
    this.e.push(...(opts.e ?? p));
    this.flow.push(opts.flow ?? 0);
    this.size.push(opts.size);
    this.tone.push(opts.tone);
    this.rand.push(this.r());
    return this.count - 1;
  }
  setB(i: number, p: number[]) {
    this.b[i * 3] = p[0];
    this.b[i * 3 + 1] = p[1];
    this.b[i * 3 + 2] = p[2];
  }
  pos(i: number) {
    return [this.a[i * 3], this.a[i * 3 + 1], this.a[i * 3 + 2]];
  }
  build(): Formation {
    return {
      count: this.count,
      a: new Float32Array(this.a),
      b: new Float32Array(this.b),
      e: new Float32Array(this.e),
      flow: new Float32Array(this.flow),
      size: new Float32Array(this.size),
      tone: new Float32Array(this.tone),
      rand: new Float32Array(this.rand),
      edges: this.edges,
    };
  }
}

const dist2 = (p: number[], q: number[]) => (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2 + (p[2] - q[2]) ** 2;

function addDust(B: Builder, r: () => number, n: number, box: [number, number, number], center: number[] = [0, 0, -1]) {
  for (let i = 0; i < n; i++) {
    const p = [
      center[0] + (r() - 0.5) * box[0],
      center[1] + (r() - 0.5) * box[1],
      center[2] + (r() - 0.5) * box[2],
    ];
    B.add(p, { size: 1.0 + r() * 1.5, tone: 0.12 + r() * 0.5 });
  }
}

/**
 * HERO — a layered neural network / data-architecture emblem.
 * Five layers of node grids, each node a bright core with a fine ring of micro-points,
 * inter-layer synapses carrying "information flow" particles, plus depth dust.
 * Morph target: a data surface (analytics terrain) the network resolves into on scroll.
 */
function hero(density: number): Formation {
  const r = rng(11);
  const B = new Builder(r);
  const layers = [3, 4, 5, 4, 3];
  const spacing = 0.66;
  const layerNodes: number[][] = [];
  const nodePos: number[][] = [];
  const ringDots = density > 0.75 ? 12 : density > 0.45 ? 9 : 6;

  layers.forEach((n, li) => {
    const x = -3.3 + li * 1.65;
    const ids: number[] = [];
    for (let iy = 0; iy < n; iy++) {
      for (let iz = 0; iz < n; iz++) {
        const y = (iy - (n - 1) / 2) * spacing + (r() - 0.5) * 0.08;
        const z = (iz - (n - 1) / 2) * spacing + (r() - 0.5) * 0.08;
        const p = [x + (r() - 0.5) * 0.06, y, z];
        const central = li === 2 && iy === 2 && iz === 2;
        const id = B.add(p, { size: central ? 10 : 6.2 + r() * 1.8, tone: central ? 1 : 0.8 + r() * 0.2 });
        ids.push(id);
        nodePos[id] = p;
        // micro ring facing the flow direction (y-z plane)
        const rad = central ? 0.16 : 0.105;
        for (let k = 0; k < ringDots; k++) {
          const ang = (k / ringDots) * Math.PI * 2;
          B.add([p[0], p[1] + Math.cos(ang) * rad, p[2] + Math.sin(ang) * rad], { size: 1.7, tone: 0.68 + r() * 0.14 });
        }
      }
    }
    // intra-layer lattice (grid neighbours)
    for (let iy = 0; iy < n; iy++) {
      for (let iz = 0; iz < n; iz++) {
        const id = ids[iy * n + iz];
        if (iz < n - 1) B.edges.push(id, ids[iy * n + iz + 1]);
        if (iy < n - 1) B.edges.push(id, ids[(iy + 1) * n + iz]);
      }
    }
    layerNodes.push(ids);
  });

  // inter-layer synapses: each node → 3 nearest in the next layer, with flow particles
  const flowsPerEdge = Math.max(1, Math.round(5 * density));
  for (let li = 0; li < layerNodes.length - 1; li++) {
    for (const from of layerNodes[li]) {
      const targets = [...layerNodes[li + 1]]
        .sort((p, q) => dist2(nodePos[from], nodePos[p]) - dist2(nodePos[from], nodePos[q]))
        .slice(0, 3);
      for (const to of targets) {
        B.edges.push(from, to);
        for (let f = 0; f < flowsPerEdge; f++) {
          B.add(nodePos[from], {
            e: nodePos[to],
            flow: 0.1 + r() * 0.22,
            size: 2.1 + r() * 1.1,
            tone: 0.8 + r() * 0.2,
          });
        }
      }
    }
  }

  // morph target: analytics surface (tilted heightfield) for all structural particles
  const structural = B.count;
  const cols = Math.ceil(Math.sqrt(structural * 2.2));
  const rows = Math.ceil(structural / cols);
  const order = Array.from({ length: structural }, (_, i) => i).sort(() => r() - 0.5);
  order.forEach((pi, k) => {
    const c = k % cols;
    const rr = Math.floor(k / cols);
    const x = -4.8 + (c / (cols - 1)) * 9.6;
    const zz = -2.2 + (rr / Math.max(rows - 1, 1)) * 4.4;
    const h = 0.55 * Math.sin(x * 0.85) + 0.35 * Math.cos(zz * 1.4 + x * 0.35) + 0.18 * Math.sin(x * 2.1 + zz * 1.2);
    B.setB(pi, [x, h * 0.75 + zz * 0.42 - 0.4, zz * 0.9]);
  });

  addDust(B, r, Math.round(2200 * density), [20, 11, 9]);
  return B.build();
}

/**
 * NETWORK — clustered service graph for page backgrounds: groups of connected nodes
 * (capabilities) linked to each other, with sparse information flow between them.
 */
function network(density: number): Formation {
  const r = rng(23);
  const B = new Builder(r);
  const K = 7;
  const clusters: number[][] = [];
  const pos: number[][] = [];
  for (let k = 0; k < K; k++) {
    const ang = (k / K) * Math.PI * 2 + 0.4;
    const cx = Math.cos(ang) * 5.4 + (r() - 0.5) * 1.2;
    const cy = Math.sin(ang) * 2.5 + (r() - 0.5) * 0.8;
    const cz = (r() - 0.5) * 2.2 - 0.5;
    const n = 8 + Math.floor(r() * 7);
    const ids: number[] = [];
    for (let i = 0; i < n; i++) {
      const g = () => (r() + r() + r() - 1.5) * 0.75;
      const p = [cx + g(), cy + g() * 0.8, cz + g() * 0.6];
      const id = B.add(p, { size: i === 0 ? 6.5 : 3.4 + r() * 1.8, tone: i === 0 ? 1 : 0.62 + r() * 0.3 });
      pos[id] = p;
      ids.push(id);
    }
    // local edges: each to its 2 nearest
    ids.forEach((id) => {
      const near = ids
        .filter((o) => o !== id)
        .sort((p, q) => dist2(pos[id], pos[p]) - dist2(pos[id], pos[q]))
        .slice(0, 2);
      near.forEach((o) => B.edges.push(id, o));
    });
    clusters.push(ids);
  }
  const flows = Math.max(1, Math.round(4 * density));
  const link = (a: number, b: number) => {
    B.edges.push(a, b);
    for (let f = 0; f < flows; f++) {
      B.add(pos[a], { e: pos[b], flow: 0.06 + r() * 0.1, size: 1.6 + r() * 0.8, tone: 0.75 + r() * 0.25 });
    }
  };
  for (let k = 0; k < K; k++) link(clusters[k][0], clusters[(k + 1) % K][0]);
  link(clusters[0][0], clusters[3][0]);
  link(clusters[1][0], clusters[5][0]);
  link(clusters[2][0], clusters[6][0]);
  addDust(B, r, Math.round(1500 * density), [24, 12, 8]);
  return B.build();
}

/** WAVE — a data waveform grid (used as a subtle footer band). */
function wave(density: number): Formation {
  const r = rng(5);
  const B = new Builder(r);
  const cols = Math.round(260 * Math.max(density, 0.5));
  const rows = 14;
  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < cols; i++) {
      const x = -26 + (i / (cols - 1)) * 52;
      const z = -3 + (j / (rows - 1)) * 4.5;
      B.add([x, 0, z], { size: 1.3 + (j / rows) * 0.9, tone: 0.2 + (j / rows) * 0.55 + r() * 0.1 });
    }
  }
  return B.build();
}

/** AMBIENT — light, minimal floating particles for a clean hero backdrop. */
function ambient(density: number): Formation {
  const r = rng(42);
  const B = new Builder(r);
  const count = Math.round(280 * Math.max(density, 0.45));
  const pts: number[][] = [];
  for (let i = 0; i < count; i++) {
    const x = (r() - 0.5) * 22;
    const y = (r() - 0.5) * 11;
    const z = (r() - 0.5) * 6 - 1;
    const p = [x, y, z];
    const highlight = r() > 0.72;
    const id = B.add(p, {
      size: highlight ? 2.8 + r() * 2.2 : 1.2 + r() * 1.4,
      tone: highlight ? 0.65 + r() * 0.35 : 0.18 + r() * 0.42,
    });
    pts[id] = p;
  }
  // Connect only a few nearby highlight nodes for a very light, airy feel
  const maxLink = Math.min(48, count);
  for (let i = 0; i < maxLink; i++) {
    for (let j = i + 1; j < maxLink; j++) {
      if (dist2(pts[i], pts[j]) < 4.5) {
        B.edges.push(i, j);
      }
    }
  }
  return B.build();
}

export function buildFormation(name: FormationName, density: number): Formation {
  if (name === 'ambient') return ambient(density);
  if (name === 'network') return network(density);
  if (name === 'wave') return wave(density);
  return hero(density);
}
