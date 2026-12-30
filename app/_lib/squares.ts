// The squares in the hero: our own drawing. A seeded generator, so the field
// is the same on every render and on every build.
export type Square = { x: number; y: number; size: number; tone: 1 | 2 | 3 | 4; blink: 0 | 1 | 2 | 3 | 4 };

function rng(seed: number) {
  let s = seed;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const tone = (k: number): Square["tone"] => (k < 0.48 ? 1 : k < 0.76 ? 2 : k < 0.9 ? 3 : 4);

// Wide screens: a staircase that rises to the right, 34 columns by 24 rows.
export const FIELD = (() => {
  const R = rng(11);
  const C = 34;
  const ROWS = 24;
  const u = 20;
  const squares: Square[] = [];
  for (let c = 0; c < C; c++) {
    const x = c / (C - 1);
    const H = Math.round(1 + Math.pow(x, 1.8) * 20 + R() * 3);
    for (let r = 0; r < H && r < ROWS; r++) {
      const y = r / H;
      const p = (1 - Math.pow(y, 1.2) * 0.92) * (0.25 + 0.75 * x);
      if (R() > p) continue;
      const t = tone(R());
      const blink = (R() < 0.34 ? 1 + ((R() * 4) | 0) : 0) as Square["blink"];
      const big = R() < 0.05 && r > 1;
      squares.push({ x: c * u, y: (ROWS - 1 - r) * u - (big ? u : 0), size: (big ? 2 * u : u) - 2, tone: t, blink });
    }
  }
  return { width: C * u, height: ROWS * u, squares };
})();

// Phones: a thin band for the bottom edge of the hero. 40 columns, so it also
// covers a phone held sideways; a narrow screen crops it on the right.
export const BAND = (() => {
  const R = rng(7);
  const C = 40;
  const ROWS = 4;
  const u = 19.5;
  const squares: Square[] = [];
  for (let c = 0; c < C; c++) {
    const H = 1 + (R() < 0.55 ? 1 : 0) + (R() < 0.22 ? 1 : 0) + (c > 13 && R() < 0.5 ? 1 : 0);
    for (let r = 0; r < H && r < ROWS; r++) {
      if (r && R() > 0.72) continue;
      const t = tone(R());
      const blink = (R() < 0.4 ? 1 + ((R() * 4) | 0) : 0) as Square["blink"];
      squares.push({ x: c * u, y: (ROWS - 1 - r) * u, size: u - 2, tone: t, blink });
    }
  }
  return { width: C * u, height: ROWS * u, squares };
})();
