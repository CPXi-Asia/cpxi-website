// The footer's skyline of Singapore: our own drawing, made here from a few
// numbers. No outside picture. From left to right on a wide screen: the towers
// of the business district, the Esplanade domes, the Singapore Flyer, the
// ArtScience Museum, Marina Bay Sands and the Supertrees. Phones get their own
// crop: the Flyer, Marina Bay Sands and the Supertrees.
// A seeded generator picks the lit windows, so every build draws the same city.
type Pt = [number, number];
export type Light = { x: number; y: number; size: number; tone: 1 | 2 | 3 | 4; blink: 0 | 1 | 2 | 3 | 4 };
export type Skyline = {
  width: number;
  height: number;
  shape: string; // every filled form, one path
  rings: { cx: number; cy: number; r: number; w: number }[];
  spokes: string; // the wheel's spokes
  spoke: number;
  ribs: string; // the lines inside the Supertrees' crowns
  rib: number;
  lights: Light[];
};

type Part = {
  polys: Pt[][];
  win?: [number, number, number, number][];
  shell?: [number, number, number][];
  rings?: [number, number, number, number][];
  disc?: [number, number, number];
  lines?: [number, number, number, number][];
  caps?: [number, number, number][];
  garden?: [number, number, number][];
  ribs?: [number, number, number, number][];
};

function rng(seed: number) {
  let s = seed;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const inside = (p: Pt[], x: number, y: number) => {
  let c = false;
  for (let i = 0, j = p.length - 1; i < p.length; j = i++) {
    const [xi, yi] = p[i];
    const [xj, yj] = p[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c;
  }
  return c;
};
const rect = (x: number, y: number, w: number, h: number): Pt[] => [
  [x, y],
  [x + w, y],
  [x + w, y + h],
  [x, y + h],
];

// All makers measure from the ground up. `s` scales a landmark.
function tower(x: number, w: number, h: number, steps: [number, number][] = []): Part {
  const polys = [rect(x, 0, w, h)];
  let top = h;
  for (const [inset, up] of steps) {
    polys.push(rect(x + inset, top, w - 2 * inset, up));
    top += up;
  }
  return { polys, win: [[x, 0, w, h]] };
}
function wedge(x: number, w: number, h: number, rise: number): Part {
  return {
    polys: [
      [
        [x, 0],
        [x + w, 0],
        [x + w, h + rise],
        [x, h],
      ],
    ],
    win: [[x, 0, w, Math.min(h, h + rise)]],
  };
}
// One Esplanade dome: a pointed oval with the spikes of its cladding.
function dome(x: number, w: number, h: number): Part {
  const p: Pt[] = [];
  const n = 26;
  for (let i = 0; i <= n; i++) {
    const a = Math.PI * (1 - i / n);
    const cx = Math.cos(a);
    const r = 1 + (i % 2 ? 0.075 : 0);
    p.push([x + w / 2 + (w / 2) * Math.sign(cx) * Math.pow(Math.abs(cx), 0.9) * r, h * Math.pow(Math.sin(a), 0.8) * r]);
  }
  return { polys: [p], shell: [[x, w, h]] };
}
function flyer(cx: number, R: number, s = 1): Part {
  const cy = R + 16 * s;
  const lines: Part["lines"] = [];
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2 + 0.1;
    lines.push([cx, cy, cx + Math.cos(a) * R, cy + Math.sin(a) * R]);
  }
  const caps: Part["caps"] = [];
  for (let i = 0; i < 28; i++) {
    const a = (i / 28) * Math.PI * 2;
    caps.push([cx + Math.cos(a) * (R + 6.5 * s), cy + Math.sin(a) * (R + 6.5 * s), 7 * s]);
  }
  const leg = 9 * s;
  return {
    polys: [
      [
        [cx - 3 * s, cy + 4 * s],
        [cx + 3 * s, cy + 4 * s],
        [cx + 30 * s + leg / 2, 0],
        [cx + 30 * s - leg / 2, 0],
      ],
      [
        [cx - 3 * s, cy + 4 * s],
        [cx + 3 * s, cy + 4 * s],
        [cx - 30 * s + leg / 2, 0],
        [cx - 30 * s - leg / 2, 0],
      ],
      rect(cx - 46 * s, 0, 92 * s, 12 * s),
    ],
    rings: [
      [cx, cy, R, 4.5 * s],
      [cx, cy, R - 9 * s, 1.4 * s],
    ],
    disc: [cx, cy, 7 * s],
    lines,
    caps,
  };
}
// The ArtScience Museum: fingers that open like a lotus.
function lotus(cx: number, s = 1): Part {
  const polys: Pt[][] = [];
  const n = 9;
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1);
    const a = Math.PI * (0.16 + 0.68 * t);
    const len = (50 + 26 * Math.sin(Math.PI * t) + (i % 2 ? 7 : 0)) * s;
    const dx = Math.cos(a);
    const dy = Math.sin(a);
    const nx = -dy;
    const ny = dx;
    const b = 3 * s;
    const w = 7.5 * s;
    const bx = cx + dx * 6 * s;
    const by = 9 * s + dy * 4 * s;
    polys.push([
      [bx - nx * b, by - ny * b],
      [bx + nx * b, by + ny * b],
      [bx + dx * len + nx * w, by + dy * len + ny * w + 3 * s],
      [bx + dx * len - nx * w, by + dy * len - ny * w - 3 * s],
    ]);
  }
  polys.push(rect(cx - 30 * s, 0, 60 * s, 10 * s));
  return { polys };
}
// Marina Bay Sands: three towers, wide at the foot, and the long deck that
// overhangs far past the first one. The small squares on top are its garden.
function sands(x: number, s = 1): Part {
  const w = 54 * s;
  const gap = 40 * s;
  const h = 166 * s;
  const polys: Pt[][] = [];
  const win: Part["win"] = [];
  for (let k = 0; k < 3; k++) {
    const tx = x + k * (w + gap);
    const p: Pt[] = [];
    for (let i = 0; i <= 8; i++) {
      const t = i / 8;
      p.push([tx - 13 * s * Math.pow(1 - t, 2.2), h * t]);
    }
    p.push([tx + w, h], [tx + w, 0], [tx + w * 0.42, 0], [tx + w * 0.36, h * 0.34], [tx + w * 0.26, 0]);
    polys.push(p);
    win.push([tx, h * 0.38, w, h * 0.6], [tx + w * 0.46, 0, w * 0.54, h * 0.38]);
  }
  const L = x - 74 * s;
  const R = x + 3 * w + 2 * gap + 14 * s;
  const y0 = h + 2 * s;
  const th = 15 * s;
  polys.push([
    [L, y0 + th],
    [L + 14 * s, y0 + 7 * s],
    [L + 40 * s, y0 + 1 * s],
    [L + 80 * s, y0 - 2 * s],
    [R - 26 * s, y0 - 2 * s],
    [R - 8 * s, y0 + 4 * s],
    [R, y0 + th],
  ]);
  const garden: Part["garden"] = [];
  for (let gx = L + 12 * s; gx < R - 12 * s; gx += 12 * s) garden.push([gx, y0 + th + 1.5 * s, 7 * s]);
  return { polys, win, garden };
}
function tree(cx: number, h: number, s = 1): Part {
  const cw = h * 0.27 + 9 * s;
  const base = 7.5 * s;
  const neck = 4.2 * s;
  const flare = h * 0.5;
  const edge = (t: number, side: number): Pt => [
    cx + side * (neck + (cw - neck) * Math.pow(t, 1.7)),
    flare + (h - flare) * Math.pow(t, 0.8),
  ];
  const p: Pt[] = [
    [cx - base, 0],
    [cx - neck, flare],
  ];
  for (let i = 1; i <= 7; i++) p.push(edge(i / 7, -1));
  p.push([cx - cw * 0.5, h - 3 * s], [cx, h - 5 * s], [cx + cw * 0.5, h - 3 * s]);
  for (let i = 7; i >= 1; i--) p.push(edge(i / 7, 1));
  p.push([cx + neck, flare], [cx + base, 0]);
  const ribs: Part["ribs"] = [];
  for (let i = -3; i <= 3; i++) if (i) ribs.push([cx + (i / 3.6) * neck, flare, cx + (i / 3.6) * cw * 0.92, h - 6 * s]);
  return { polys: [p], ribs };
}

const tone = (k: number): Light["tone"] => (k < 0.42 ? 1 : k < 0.74 ? 2 : k < 0.89 ? 3 : 4);

function draw(width: number, height: number, unit: number, seed: number, parts: Part[]): Skyline {
  const R = rng(seed);
  const f = (n: number) => Math.round(n * 10) / 10;
  // Every form goes round the same way, so forms that overlap never cut a hole.
  const d = (poly: Pt[]) => {
    let area = 0;
    for (let i = 0; i < poly.length; i++) {
      const [x1, y1] = poly[i];
      const [x2, y2] = poly[(i + 1) % poly.length];
      area += x1 * y2 - x2 * y1;
    }
    const p = area < 0 ? [...poly].reverse() : poly;
    return "M" + p.map(([x, y]) => `${f(x)} ${f(height - y)}`).join("L") + "Z";
  };
  const seg = (l: [number, number, number, number][]) =>
    l.map(([x1, y1, x2, y2]) => `M${f(x1)} ${f(height - y1)}L${f(x2)} ${f(height - y2)}`).join("");
  const sky: Skyline = { width, height, shape: "", rings: [], spokes: "", spoke: 1.1 * unit, ribs: "", rib: 0.9 * unit, lights: [] };
  const blink = (share: number) => (R() < share ? 1 + ((R() * 4) | 0) : 0) as Light["blink"];
  for (const part of parts) {
    const put = (x: number, y: number, size: number, t: Light["tone"], b: Light["blink"]) =>
      sky.lights.push({ x: f(x), y: f(height - y - size), size: f(size), tone: t, blink: b });
    // A light fits when all four corners, and a margin, sit inside one form.
    const fits = (x: number, y: number, size: number, m: number) =>
      part.polys.some(
        (p) =>
          inside(p, x - m, y - m) &&
          inside(p, x + size + m, y + size + m) &&
          inside(p, x - m, y + size + m) &&
          inside(p, x + size + m, y - m),
      );
    for (const p of part.polys) sky.shape += d(p);
    for (const [cx, cy, r, w] of part.rings ?? []) sky.rings.push({ cx: f(cx), cy: f(height - cy), r: f(r), w: f(w) });
    if (part.disc) {
      const [cx, cy, r] = part.disc;
      sky.shape += `M${f(cx - r)} ${f(height - cy)}a${f(r)} ${f(r)} 0 1 1 ${f(2 * r)} 0a${f(r)} ${f(r)} 0 1 1 ${f(-2 * r)} 0Z`;
    }
    sky.spokes += seg(part.lines ?? []);
    sky.ribs += seg(part.ribs ?? []);
    for (const [cx, cy, size] of part.caps ?? []) put(cx - size / 2, cy - size / 2, size, tone(R()), blink(0.1));
    for (const [x, y, size] of part.garden ?? []) if (R() < 0.8) put(x, y, size * (R() < 0.3 ? 1.5 : 1), 4, 0);
    const pitch = 11 * unit;
    const size = 6 * unit;
    for (const [x, y, w, h] of part.win ?? []) {
      const cols = Math.floor((w - 5 * unit) / pitch);
      const rows = Math.floor((h - 8 * unit) / pitch);
      const ox = x + (w - (cols - 1) * pitch - size) / 2;
      for (let c = 0; c < cols; c++)
        for (let r = 0; r < rows; r++) {
          if (R() > 0.3) continue;
          const wx = ox + c * pitch;
          const wy = y + 8 * unit + r * pitch;
          if (fits(wx, wy, size, 1)) put(wx, wy, size, tone(R()), blink(0.12));
        }
    }
    for (const [x, w] of part.shell ?? [])
      for (let r = 0; r < 6; r++)
        for (let c = 0; c < 10; c++) {
          if (R() > 0.45) continue;
          const wx = x + 8 + c * ((w - 16) / 10) + (r % 2 ? 4 : 0);
          const wy = 8 + r * 9;
          if (fits(wx, wy, 4.5 * unit, 2)) put(wx, wy, 4.5 * unit, tone(R()), 0);
        }
  }
  return sky;
}

const ground = (w: number): Part => ({ polys: [rect(-20, -4, w + 40, 9)] });

export const SKYLINE = draw(1440, 262, 1, 5, [
  tower(-14, 44, 64),
  tower(34, 50, 112, [[8, 10]]),
  tower(88, 58, 176, [
    [7, 12],
    [15, 12],
    [23, 10],
  ]),
  wedge(150, 46, 128, 22),
  tower(200, 62, 216, [
    [8, 10],
    [17, 9],
    [27, 14],
  ]),
  tower(266, 46, 150, [
    [6, 9],
    [13, 9],
  ]),
  tower(316, 50, 196, [[10, 14]]),
  wedge(370, 40, 96, -18),
  tower(414, 30, 58),
  dome(452, 78, 50),
  dome(522, 96, 62),
  flyer(724, 88),
  lotus(872),
  sands(985),
  tree(1296, 74),
  tree(1340, 118),
  tree(1390, 92),
  tree(1432, 64),
  ground(1440),
]);

export const SKYLINE_PHONE = draw(390, 150, 0.62, 9, [
  flyer(61, 51, 0.62),
  sands(160, 0.62),
  tree(329, 56, 0.7),
  tree(364, 92, 0.7),
  ground(390),
]);
