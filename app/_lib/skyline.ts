// The landmarks of Singapore: our own drawing, made here in code. No outside
// picture was traced. This file holds shapes only, never a colour: each mark
// says what it is (ink, a hole, a cut line, water) and the stylesheet gives it
// a colour. The page draws them as outlines (see _components/skyline.tsx).
// Footer, wide screens, left to right: business towers with shophouses in
// front, the Esplanade domes, the Singapore Flyer, the ArtScience Museum,
// Marina Bay Sands and the Supertrees. Phones get their own, shorter row. The
// hero's garden takes three of the same landmarks (see garden.ts).
// A seeded generator breaks the window lines, so every build is the same city.
export type Kind =
  | "ink" // a filled form
  | "front" // a filled form with a thin gap around it, so it stands in front
  | "hole" // an opening that shows the ground
  | "line" // an ink stroke
  | "cut" // a stroke in the colour of the ground, over ink
  | "lit" // a window line that may take a light colour
  | "water" // the Merlion's jet
  | "flow"; // the parts of the jet that move
export type Mark = { k: Kind; d: string; w?: number };
// `floor` is the shoreline; from there down to `height` it is water.
export type Skyline = { width: number; height: number; floor: number; marks: Mark[] };

// The Merlion is off: showing it on a company site needs the Singapore Tourism
// Board's permission (section 39 of the Singapore Tourism Board Act 1963).
// Both rows are composed with it and without it, so this one word is the whole
// change. Turn it on only once the permission is in hand.
const MERLION = false as boolean;

// ---- Small tools. A landmark is drawn around x = 0, standing on y = 0, with
// y growing downwards as in SVG. `at` moves and scales it into the row. ----
const r1 = (n: number) => String(Math.round(n * 10) / 10);

function at(marks: Mark[], x: number, s = 1): Mark[] {
  return marks.map((m) => ({
    ...m,
    w: m.w && Math.round(m.w * s * 100) / 100,
    d: m.d.replace(/([MLCQa-y])([^A-Za-z]*)/g, (_, c: string, rest: string) => {
      const n = (rest.match(/-?\d*\.?\d+/g) ?? []).map(Number);
      const moved = n.map((v, i) => {
        if (c === "a") return i % 7 > 1 && i % 7 < 5 ? v : v * s;
        return c >= "a" ? v * s : i % 2 ? v * s : x + v * s;
      });
      return c + moved.map(r1).join(" ");
    }),
  }));
}
export function rng(seed: number) {
  let s = seed;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const circle = (x: number, y: number, r: number) => `M${r1(x - r)} ${r1(y)}a${r1(r)} ${r1(r)} 0 1 1 ${r1(2 * r)} 0a${r1(r)} ${r1(r)} 0 1 1 ${r1(-2 * r)} 0Z`;

// ---- Business towers: a few plain forms, each with its own rhythm of window
// lines, upright or level. ----
type Tower = { w: number; h: number; form: string; win: "up" | "level"; top?: number; left?: number };
function tower({ w, h, form, win, top = 14, left = 0 }: Tower, seed: number): Mark[] {
  const R = rng(seed);
  const cut: string[] = [];
  const lit: string[] = [];
  const put = (a: number, b: number, along: (p: number) => string) => {
    // One line, broken into a few lengths; some are lit, some are dark.
    for (let p = a; p < b - 6; ) {
      const q = Math.min(b, p + 16 + R() * 44);
      const k = R();
      if (k < 0.62) cut.push(`M${along(p)}L${along(q)}`);
      else if (k < 0.8) lit.push(`M${along(p)}L${along(q)}`);
      p = q + 6;
    }
  };
  if (win === "up") {
    const n = Math.max(2, Math.round((w - left - 8) / 12));
    for (let i = 0; i < n; i++) {
      const x = left + 8 + (i * (w - left - 16)) / (n - 1);
      put(-(h - top), -12, (p) => `${r1(x)} ${r1(p)}`);
    }
  } else for (let y = -(h - top); y < -12; y += 11) put(left + 7, w - 7, (p) => `${r1(p)} ${r1(y)}`);
  return [
    { k: "ink", d: form },
    { k: "cut", d: cut.join(""), w: 2 },
    { k: "lit", d: lit.join(""), w: 2 },
  ];
}
const box = (w: number, h: number) => `M0 0L0 ${-h}L${w} ${-h}L${w} 0Z`;

// ---- Shophouses: narrow fronts, tiled roofs, shuttered windows with arched
// tops, and the covered five-foot way along the street. ----
function shophouses(n: number): Mark[] {
  const W = 30;
  let body = "";
  let tiles = "";
  let holes = "";
  let bars = "";
  for (let i = 0; i < n; i++) {
    const x = i * W;
    const up = [0, 5, 1, 7, 2][i % 5];
    const eave = -45 - up;
    // Party walls step above the roof; every other house has a curved gable.
    body += `M${x} 0L${x} ${eave - 6}L${x + 3} ${eave - 6}L${x + 5} ${eave - 13}L${x + W - 5} ${eave - 13}L${x + W - 3} ${eave - 6}L${x + W} ${eave - 6}L${x + W} 0Z`;
    if (i % 2) body += `M${x + 6} ${eave - 12}C${x + 9} ${eave - 13} ${x + 10} ${eave - 21} ${x + 15} ${eave - 21}C${x + 20} ${eave - 21} ${x + 21} ${eave - 13} ${x + 24} ${eave - 12}Z`;
    else for (const t of [9, 13, 17, 21]) tiles += `M${x + t} ${eave - 11}L${x + t} ${eave - 3.5}`;
    if (i) tiles += `M${x} 0L${x} ${eave - 7}`;
    tiles += `M${x + 3} ${eave}L${x + W - 3} ${eave}M${x + 3} -21L${x + W - 3} -21`;
    for (const wx of [x + 5, x + 16.5]) {
      const top = eave + 10;
      holes += `M${wx} -26L${wx} ${top}C${wx} ${top - 6} ${wx + 8.5} ${top - 6} ${wx + 8.5} ${top}L${wx + 8.5} -26Z`;
      bars += `M${wx + 4.25} -26L${wx + 4.25} ${top - 5}M${wx} ${top + 5}L${wx + 8.5} ${top + 5}`;
    }
    holes += `M${x + 5} 0L${x + 5} -10C${x + 5} -19 ${x + W - 5} -19 ${x + W - 5} -10L${x + W - 5} 0Z`;
    bars += `M${x + 15} 0L${x + 15} -15`;
  }
  return [
    { k: "front", d: body, w: 7 },
    { k: "cut", d: tiles, w: 1.3 },
    { k: "hole", d: holes },
    { k: "line", d: bars, w: 1.6 },
  ];
}

// ---- The Merlion, after the statue at Marina Bay: lion's head, long mane,
// fish body with a fin in front, standing on a wave. Drawn from photographs of
// the statue by eye, facing right. It is not the Tourism Board's symbol. ----
function merlion(): Mark[] {
  let scales = "";
  const r = 6.4;
  for (let row = 0, y = -80; y < -28; row++, y += 8)
    for (let x = 13 + (row % 2 ? r : 0); x + 2 * r < 80 - (y > -36 ? 6 : 0); x += 2 * r) {
      if (y < -74 && x > 60) continue;
      scales += `M${r1(x)} ${r1(y)}q${r} 9.5 ${2 * r} 0`;
    }
  return [
    // The jet falls behind the statue's fin, so it is drawn first.
    { k: "water", d: "M78 -155C112 -172 168 -150 190 -4", w: 4.6 },
    { k: "flow", d: "M80 -152C110 -164 154 -136 174 -4M80 -149C106 -156 140 -122 158 -4", w: 3.6 },
    {
      k: "ink",
      d:
        // Crown, brow, nose, muzzle, open mouth and chin.
        "M34 -206C44 -210 54 -208 60 -203C67 -203 73 -198 75 -191C80 -190 87 -191 92 -188C99 -186 100 -180 96 -176C100 -170 99 -161 92 -158C84 -154 76 -162 66 -158C66 -149 75 -144 86 -147C94 -147 94 -138 88 -133C84 -124 76 -127 74 -120" +
        // Chest, the fin, the fish body and back up to the mane.
        "C77 -112 78 -108 77 -101C85 -106 88 -114 87 -126C101 -119 103 -97 84 -77C82 -62 88 -48 84 -34C82 -26 76 -22 64 -22L26 -22C14 -26 8 -42 10 -58C11 -70 12 -80 12 -88" +
        // Locks of the mane, from the hem to the crown.
        "C6 -84 0 -82 -8 -84C-3 -90 -2 -96 -3 -102C-8 -100 -13 -101 -17 -104C-9 -109 -6 -116 -7 -124C-11 -123 -15 -124 -19 -127C-10 -133 -6 -141 -6 -149C-10 -149 -14 -151 -17 -155C-8 -158 -3 -166 -2 -173C-5 -174 -8 -176 -10 -180C-1 -181 4 -187 8 -193C7 -195 6 -198 6 -201C15 -199 24 -203 34 -206Z",
    },
    {
      k: "cut",
      d:
        // The mane, its hem, the fin and the nose.
        "M53 -184C46 -174 48 -165 55 -154C62 -140 62 -120 54 -102M39 -190C30 -172 45 -146 36 -118C33 -108 34 -100 38 -92M28 -192C12 -166 30 -140 20 -112C17 -104 18 -98 22 -90M14 -180C2 -156 16 -134 6 -108" +
        "M12 -88L21 -83L30 -93L41 -85L52 -96L62 -90L77 -101M80 -90C87 -97 91 -105 91 -114M79 -82C90 -90 96 -100 96 -109M96 -176C92 -174 88 -175 86 -178",
      w: 2.2,
    },
    { k: "front", d: "M38 -189C33 -201 41 -210 49 -206C55 -203 56 -194 51 -186Z", w: 4 },
    { k: "cut", d: "M65 -184L74 -181", w: 3.6 },
    { k: "cut", d: scales, w: 1.8 },
    // The wave it stands on.
    { k: "front", d: "M-40 4C-30 -10 -12 -24 14 -24L72 -24C92 -24 98 -12 108 -13C115 -14 115 -20 110 -22C124 -26 132 -12 130 4Z", w: 4 },
    { k: "cut", d: "M-20 -5C-4 -15 14 -17 34 -17C62 -17 74 -7 90 -5C100 -4 108 -5 114 -7M6 -5C24 -11 44 -10 62 -3", w: 2 },
  ];
}

// ---- The two Esplanade domes, with the spikes of their cladding. ----
function dome(w: number, h: number): Mark[] {
  const n = 30;
  let d = "M0 0";
  for (let i = 0; i <= n; i++) {
    const a = Math.PI * (1 - i / n);
    const c = Math.cos(a);
    const k = i % 2 ? 1.06 : 1;
    d += `L${r1(w / 2 + (w / 2) * Math.sign(c) * Math.pow(Math.abs(c), 0.9) * k)} ${r1(-h * Math.pow(Math.sin(a), 0.75) * k)}`;
  }
  let v = "";
  for (let row = 0, y = -9; y > -h + 12; row++, y -= 11) {
    const half = (w / 2) * Math.sqrt(1 - (y / h) ** 2) - 9;
    const m = Math.floor(half / 6);
    for (let i = -m; i <= m; i++) if ((i + row) % 2) v += `M${r1(w / 2 + i * 6 - 3.5)} ${y}l3.5 -5l3.5 5`;
  }
  return [
    { k: "front", d: d + "Z", w: 5 },
    { k: "cut", d: v, w: 1.5 },
  ];
}

// ---- The Singapore Flyer: rim, spokes, two legs and rounded cabins. ----
function flyer(R: number): Mark[] {
  const cy = -(R + 20);
  const p = (a: number, r: number) => `${r1(Math.cos(a) * r)} ${r1(cy + Math.sin(a) * r)}`;
  let spokes = "";
  let cabins = "";
  for (let i = 0; i < 14; i++) spokes += `M0 ${cy}L${p((i / 14) * 2 * Math.PI + 0.1, R)}`;
  for (let i = 0; i < 28; i++) {
    const a = (i / 28) * 2 * Math.PI;
    cabins += circle(Math.cos(a) * (R + 6.6), cy + Math.sin(a) * (R + 6.6), 3.3);
  }
  return [
    { k: "line", d: circle(0, cy, R), w: 4 },
    { k: "line", d: circle(0, cy, R - 8), w: 1.4 },
    { k: "line", d: spokes, w: 1.5 },
    {
      k: "ink",
      d: `${circle(0, cy, 7)}${cabins}M-3 ${cy}L3 ${cy}L34 0L25 0L0 ${cy + 16}L-25 0L-34 0ZM-46 0L-40 -11L40 -11L46 0Z`,
    },
  ];
}

// ---- The ArtScience Museum: an open lotus on a low bowl. Back petals first,
// each one with a thin gap where it passes in front of the last. ----
function lotus(): Mark[] {
  return [
    "M-6 -12C-40 -10 -66 -32 -72 -66C-72 -74 -62 -78 -55 -71C-46 -52 -28 -38 0 -32Z",
    "M6 -12C38 -10 62 -26 70 -54C70 -62 60 -66 53 -59C44 -46 28 -36 0 -32Z",
    "M-4 -12C-38 -22 -56 -54 -51 -90C-48 -99 -33 -101 -27 -93C-24 -68 -12 -46 8 -32Z",
    "M4 -12C36 -20 54 -46 51 -76C48 -85 34 -87 28 -79C24 -58 12 -44 -8 -32Z",
    "M-14 -12C-25 -38 -24 -72 -14 -97C-8 -106 8 -106 14 -97C24 -72 25 -38 14 -12Z",
    "M-44 -26C-26 -33 26 -33 44 -26C35 -9 18 -7 12 -6L18 0L-18 0L-12 -6C-18 -7 -35 -9 -44 -26Z",
  ].map((d) => ({ k: "front", d, w: 5 }));
}

// ---- Marina Bay Sands: three towers, wide at the foot, and the long deck that
// overhangs far past the first one, with its garden of small trees. ----
function sands(seed: number, pitch = 9): Mark[] {
  const R = rng(seed);
  const W = 54;
  const step = 94;
  let body = "";
  let cut = "";
  let lit = "";
  for (let k = 0; k < 3; k++) {
    const x = k * step;
    body += `M${x - 15} 0C${x - 4} -50 ${x} -100 ${x} -166L${x + W} -166L${x + W} 0L${x + 24} 0C${x + 23} -24 ${x + 20} -48 ${x + 18} -62C${x + 14} -40 ${x + 9} -18 ${x + 4} 0Z`;
    for (let y = -156; y < -70; y += pitch) {
      const m = 14 + R() * 20;
      cut += `M${x + 8} ${y}L${r1(x + m)} ${y}`;
      if (R() < 0.3) lit += `M${r1(x + m + 6)} ${y}L${x + W - 7} ${y}`;
      else cut += `M${r1(x + m + 6)} ${y}L${x + W - 7} ${y}`;
    }
    for (let y = -66; y < -10; y += pitch) if (R() < 0.8) cut += `M${x + 30} ${y}L${x + W - 7} ${y}`;
  }
  const L = -76;
  const E = 2 * step + W + 24;
  let garden = "";
  for (let x = L + 26; x < E - 14; x += 13 + R() * 9) garden += circle(x, -186 - R() * 2, 4 + R() * 3.4);
  return [
    { k: "ink", d: `${body}M${L} -186L${E} -186C${E - 2} -176 ${E - 8} -166 ${E - 22} -166L${L + 86} -166C${L + 50} -166 ${L + 24} -172 ${L} -186Z${garden}` },
    { k: "cut", d: cut, w: pitch / 5 },
    { k: "lit", d: lit, w: pitch / 5 },
  ];
}

// ---- One Supertree: a slim trunk that opens into a wide flat crown. ----
function supertree(h: number): Mark[] {
  const c = h * 0.27 + 8;
  const f = -h * 0.5;
  let ribs = "";
  for (const i of [-2.6, -1.6, -0.6, 0.6, 1.6, 2.6]) ribs += `M${r1(i * 1.1)} ${r1(f)}Q${r1(i * 2.4)} ${r1(-h * 0.8)} ${r1((i / 3.1) * c)} ${r1(-h + 5)}`;
  return [
    {
      k: "front",
      d: `M-7 0L-4 ${r1(f)}Q${r1(-5)} ${r1(-h * 0.84)} ${r1(-c)} ${r1(-h)}Q0 ${r1(-h + 7)} ${r1(c)} ${r1(-h)}Q5 ${r1(-h * 0.84)} 4 ${r1(f)}L7 0Z`,
      w: 4,
    },
    { k: "cut", d: ribs, w: 1.1 },
  ];
}

// Writes a path with steps from the last point instead of full positions: the
// repeated lines and scales then read the same, and the page stays light.
function compact(d: string, floor: number): string {
  let [x, y, sx, sy] = [0, 0, 0, 0];
  const t = (n: number) => Math.round(n * 10) / 10;
  const list = (n: number[]) => n.map((v, i) => (i && v >= 0 ? " " : "") + r1(v)).join("");
  return d.replace(/([MLCQZa-y])([^A-Za-z]*)/g, (_, c: string, rest: string) => {
    const n = (rest.match(/-?\d*\.?\d+/g) ?? []).map(Number);
    if (c === "Z") {
      [x, y] = [sx, sy];
      return "z";
    }
    if (c >= "a") {
      x = t(x + n[n.length - 2]);
      y = t(y + n[n.length - 1]);
      return c + list(n);
    }
    const p = n.map((v, i) => t(i % 2 ? v + floor : v));
    const [ex, ey] = p.slice(-2);
    const step = p.map((v, i) => v - (i % 2 ? y : x));
    const out =
      c === "L" && !t(step[0]) ? "v" + r1(step[1]) : c === "L" && !t(step[1]) ? "h" + r1(step[0]) : c.toLowerCase() + list(step);
    [x, y] = [ex, ey];
    if (c === "M") [sx, sy] = [x, y];
    return out;
  });
}

// Joins groups of marks and stands them on `floor`.
function stand(groups: Mark[][], floor: number): Mark[] {
  const marks: Mark[] = [];
  for (const m of groups.flat()) {
    const last = marks[marks.length - 1];
    if (!m.d) continue;
    if (last && last.k === m.k && last.w === m.w && m.k !== "front") last.d += m.d;
    else marks.push({ ...m });
  }
  return marks.map((m) => ({ ...m, d: compact(m.d, floor) }));
}

const TOWERS = [
  at(tower({ w: 50, h: 96, form: box(50, 96), win: "level" }, 3), -12),
  at(tower({ w: 58, h: 196, top: 40, win: "up", form: "M0 0L0 -150L8 -160L8 -182L18 -196L40 -196L50 -182L50 -160L58 -150L58 0Z" }, 8), 44),
  at(tower({ w: 46, h: 140, top: 20, win: "level", form: "M0 0L0 -124C0 -146 46 -146 46 -124L46 0Z" }, 5), 108),
  at(tower({ w: 48, h: 214, win: "up", form: "M0 0L0 -214L48 -240L48 0Z" }, 11), 160),
  at(tower({ w: 56, h: 172, top: 52, left: 12, win: "up", form: "M0 0C0 -70 6 -140 44 -178L56 -178L56 0Z" }, 21), 216),
  at(tower({ w: 44, h: 112, win: "level", form: box(44, 112) }, 4), 280),
  at(shophouses(4), 272),
];

const WIDE = MERLION
  ? [
      at(merlion(), 446),
      at(dome(70, 45), 662),
      at(dome(86, 57), 712),
      at(flyer(80), 875),
      at(lotus(), 1035, 0.88),
      at(sands(7), 1110, 0.84),
      at(supertree(74), 1359),
      at(supertree(112), 1394),
    ]
  : [
      at(shophouses(4), 400),
      at(dome(70, 45), 560),
      at(dome(86, 57), 612),
      at(flyer(80), 800),
      at(lotus(), 962, 0.88),
      at(sands(7), 1042, 0.84),
      at(supertree(74), 1286),
      at(supertree(112), 1330),
      at(supertree(90), 1396),
    ];

const PHONE = MERLION
  ? [at(merlion(), 26, 0.62), at(flyer(80), 186, 0.44), at(sands(7, 18), 252, 0.41), at(supertree(112), 372, 0.44)]
  : [at(dome(86, 57), -22, 0.6), at(flyer(80), 86, 0.57), at(sands(7, 18), 184, 0.5), at(supertree(74), 337, 0.6), at(supertree(112), 368, 0.6)];

export const SKYLINE: Skyline = { width: 1440, height: 356, floor: 257, marks: stand([...TOWERS, ...WIDE], 257) };
export const SKYLINE_PHONE: Skyline = { width: 390, height: 236, floor: 160, marks: stand(PHONE, 160) };
