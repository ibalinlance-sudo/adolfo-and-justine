// Paints the section decorations: soft blush-to-burgundy watercolor washes with gold-leaf ribbons and gold speckles,
// each one a different composition so no two sections look alike. Output: public/decoration/sections/*.webp
// Run: node scripts/make-decor.mjs
import sharp from "sharp";
import { mkdirSync } from "node:fs";

const OUT = "public/decoration/sections";
mkdirSync(OUT, { recursive: true });

function rng(seed) {
  return () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// wash colours, lightest (widest) first
// colours sampled from the original corner art (public/decoration/corner-*.webp): blush → crimson → deep wine
const LAYERS = [
  { color: "#f6d8d6", opacity: 0.85, reach: 1.0, size: 0.5, blur: 7 },
  { color: "#f4bab8", opacity: 0.75, reach: 0.88, size: 0.44, blur: 5.5 },
  { color: "#ef9498", opacity: 0.7, reach: 0.74, size: 0.4, blur: 4.5 },
  { color: "#dd6b78", opacity: 0.72, reach: 0.6, size: 0.36, blur: 3.5 },
  { color: "#bd2f43", opacity: 0.78, reach: 0.46, size: 0.32, blur: 2.8 },
  { color: "#921126", opacity: 0.85, reach: 0.33, size: 0.28, blur: 2.2 },
  { color: "#7c0217", opacity: 0.9, reach: 0.2, size: 0.26, blur: 1.6 },
];

const f = (n) => n.toFixed(1);

/** Catmull-Rom through the points → one smooth cubic path. */
function smooth(pts) {
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] ?? p2;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${f(c1[0])} ${f(c1[1])} ${f(c2[0])} ${f(c2[1])} ${f(p2[0])} ${f(p2[1])}`;
  }
  return d;
}

/** Points along the Catmull-Rom curve through P. */
function sample(P, n) {
  const out = [];
  for (let k = 0; k <= n; k++) {
    const u = (k / n) * (P.length - 1), i = Math.min(P.length - 2, Math.floor(u)), t = u - i;
    const p0 = P[i - 1] ?? P[i], p1 = P[i], p2 = P[i + 1], p3 = P[i + 2] ?? p2;
    const q = (a, b, c, d) => 0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (-a + 3 * b - 3 * c + d) * t ** 3);
    out.push([q(p0[0], p1[0], p2[0], p3[0]), q(p0[1], p1[1], p2[1], p3[1])]);
  }
  return out;
}

/** A filled band along the polyline whose half-width is w(t), t in 0..1. */
function ribbon(line, w) {
  const L = [], R = [];
  line.forEach((p, k) => {
    const a = line[Math.max(0, k - 1)], b = line[Math.min(line.length - 1, k + 1)];
    let nx = -(b[1] - a[1]), ny = b[0] - a[0];
    const len = Math.hypot(nx, ny) || 1; nx /= len; ny /= len;
    const h = w(k / (line.length - 1)) / 2;
    L.push(`${f(p[0] + nx * h)} ${f(p[1] + ny * h)}`); R.push(`${f(p[0] - nx * h)} ${f(p[1] - ny * h)}`);
  });
  return `M${L.join(" L")} L${R.reverse().join(" L")} Z`;
}

/**
 * A wash rising from the bottom edge. `bumps` shape its skyline: [{x, w, h}] in fractions of the width / height.
 * `ribbons`: lists of [x, y] points (fractions) the gold strands pass through. `dots`: [{x, y, spread, n}] speckle clusters.
 */
function paint({ W, H, seed, bumps, ribbons, dots }) {
  const r = rng(seed);
  const height = (x) => {
    const u = x / W;
    return H * Math.min(0.9, bumps.reduce((s, b) => s + b.h * Math.exp(-(((u - b.x) / b.w) ** 2)), 0));
  };

  let defs = "", body = "";
  LAYERS.forEach((L, li) => {
    const fid = `wc${li}`;
    const s = seed * 7 + li * 13;
    defs += `<filter id="${fid}" x="-15%" y="-15%" width="130%" height="130%" color-interpolation-filters="sRGB">
      <feTurbulence type="fractalNoise" baseFrequency="${(0.005 + li * 0.0012).toFixed(4)}" numOctaves="4" seed="${s}" result="t"/>
      <feDisplacementMap in="SourceGraphic" in2="t" scale="${80 - li * 8}" xChannelSelector="R" yChannelSelector="G" result="d"/>
      <feMorphology in="d" operator="erode" radius="${Math.max(1.5, 4 - li * 0.4)}" result="e"/>
      <feComposite in="d" in2="e" operator="out" result="rim"/>
      <feComponentTransfer in="d" result="soft"><feFuncA type="linear" slope=".78"/></feComponentTransfer>
      <feComponentTransfer in="rim" result="rim"><feFuncA type="linear" slope=".5"/></feComponentTransfer>
      <feMerge result="m"><feMergeNode in="soft"/><feMergeNode in="rim"/></feMerge>
      <feTurbulence type="fractalNoise" baseFrequency=".011 .016" numOctaves="4" seed="${s + 3}" result="g"/>
      <feColorMatrix in="g" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 2.1 0 0 0 -.35" result="ga"/>
      <feComposite in="m" in2="ga" operator="in" result="tex"/>
      <feGaussianBlur in="tex" stdDeviation="${L.blur}"/>
    </filter>`;
    let circles = "";
    const count = Math.round(W / 9);
    for (let i = 0; i < count; i++) {
      const x = r() * W;
      const h = height(x) * L.reach;
      if (h < 14) continue;
      const rad = h * L.size * (0.55 + r() * 0.75);
      const y = H - h + rad * (0.75 + r() * 0.5);
      circles += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(rad)}"/>`;
    }
    let base = "M-40 " + (H + 40);
    for (let x = -40; x <= W + 40; x += 20) base += ` L${x} ${f(H - height(Math.min(W, Math.max(0, x))) * L.reach * 0.55)}`;
    circles += `<path d="${base} L${W + 40} ${H + 40} Z"/>`;
    // fill the base so the wash reaches the edge solidly
    body += `<g filter="url(#${fid})" opacity="${L.opacity}" fill="${L.color}">${circles}</g>`;
  });

  // gold leaf
  defs += `<linearGradient id="gold" x1="0" y1="0" x2="1" y2=".25">
      <stop offset="0" stop-color="#a87a2a"/><stop offset=".18" stop-color="#f4dc92"/><stop offset=".34" stop-color="#c99a3e"/>
      <stop offset=".52" stop-color="#fbe8a8"/><stop offset=".7" stop-color="#b8862f"/><stop offset=".86" stop-color="#f0d27e"/>
      <stop offset="1" stop-color="#9c6f24"/></linearGradient>
    <radialGradient id="dot" cx=".38" cy=".35" r=".7"><stop offset="0" stop-color="#f6dc95"/><stop offset=".55" stop-color="#e2bb5f"/><stop offset="1" stop-color="#9c6f24"/></radialGradient>
    <filter id="leaf" x="-5%" y="-5%" width="110%" height="110%">
      <feTurbulence type="fractalNoise" baseFrequency=".02" numOctaves="2" seed="${seed}" result="t"/>
      <feDisplacementMap in="SourceGraphic" in2="t" scale="5" xChannelSelector="R" yChannelSelector="G"/>
      <feDropShadow dx="0" dy="1" stdDeviation="1" flood-color="#6b3a10" flood-opacity=".35"/>
    </filter>`;
  let gold = "";
  ribbons.forEach((pts, i) => {
    const P = pts.map(([x, y]) => [x * W, y * H]);
    const line = sample(P, 260);
    const wmax = (i === 0 ? 5 : 3.2) * (W / 1600 + 0.45);
    const ph = r() * 6;
    // the leaf swells and pinches along its length like hand-laid gold
    const wAt = (t) => wmax * (0.12 + 0.88 * Math.sin(Math.PI * t) ** 0.7) * (0.35 + 0.65 * Math.abs(Math.sin(t * 7 + ph)));
    gold += `<path d="${ribbon(line, wAt)}" fill="url(#gold)"/>`;
    gold += `<path d="${ribbon(line.map(([x, y], k) => [x + 7 + Math.sin(k / 30 + ph) * 4, y + 9]), (t) => wAt(1 - t) * 0.3 + 0.35)}" fill="url(#gold)" opacity=".9"/>`;
    gold += `<path d="${smooth(P)}" stroke="#fff4cf" stroke-width="${f(wmax * 0.12)}" fill="none" stroke-linecap="round" opacity=".6" transform="translate(-.8 -1)"/>`;
  });
  dots.forEach(({ x, y, spread, n }) => {
    for (let i = 0; i < n; i++) {
      const a = r() * Math.PI * 2, dist = spread * W * Math.sqrt(r());
      const rad = 1.3 + 9 * r() ** 3.4;
      gold += `<circle cx="${f(x * W + Math.cos(a) * dist)}" cy="${f(y * H + Math.sin(a) * dist * 0.75)}" r="${f(rad)}" fill="url(#dot)"/>`;
    }
  });

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
    <defs>${defs}</defs>${body}<g filter="url(#leaf)">${gold}</g></svg>`;
}

// ─── the compositions ───
const STRIP = { W: 1600, H: 420 };
const CORNER = { W: 900, H: 760 };

const DESIGNS = {
  // both bottom corners bloom, a dip in the middle, gold ribbons sweeping across (reference #2)
  "sweep": { ...STRIP, seed: 11,
    bumps: [{ x: 0, w: 0.2, h: 0.62 }, { x: 0.3, w: 0.16, h: 0.22 }, { x: 0.78, w: 0.18, h: 0.4 }, { x: 1, w: 0.16, h: 0.72 }],
    ribbons: [[[-0.02, 0.36], [0.15, 0.62], [0.32, 0.88], [0.5, 0.94], [0.7, 0.66], [0.86, 0.48], [1.02, 0.42]],
      [[0.2, 1.02], [0.38, 0.8], [0.55, 0.72], [0.74, 0.62], [0.9, 0.6], [1.02, 0.66]]],
    dots: [{ x: 0.14, y: 0.66, spread: 0.07, n: 26 }, { x: 0.8, y: 0.48, spread: 0.05, n: 16 }] },
  // heavy bloom on the right rising high, a small one on the left (reference #1)
  "rise-right": { ...STRIP, seed: 23,
    bumps: [{ x: 0.12, w: 0.14, h: 0.3 }, { x: 0.62, w: 0.12, h: 0.32 }, { x: 0.88, w: 0.16, h: 0.75 }, { x: 1, w: 0.1, h: 0.4 }],
    ribbons: [[[-0.02, 0.86], [0.16, 0.78], [0.3, 0.86], [0.44, 0.98], [0.58, 0.8], [0.74, 0.5], [0.88, 0.38], [1.02, 0.4]],
      [[0.6, 1.02], [0.72, 0.8], [0.84, 0.62], [1.02, 0.56]]],
    dots: [{ x: 0.1, y: 0.7, spread: 0.08, n: 44 }, { x: 0.7, y: 0.44, spread: 0.05, n: 14 }] },
  // mirror idea of the above but its own wash: high on the left, a low tail on the right
  "rise-left": { ...STRIP, seed: 37,
    bumps: [{ x: 0, w: 0.14, h: 0.5 }, { x: 0.12, w: 0.14, h: 0.6 }, { x: 0.42, w: 0.12, h: 0.24 }, { x: 0.95, w: 0.12, h: 0.28 }],
    ribbons: [[[-0.02, 0.3], [0.1, 0.44], [0.24, 0.72], [0.4, 0.82], [0.56, 0.9], [0.76, 0.84], [1.02, 0.7]]],
    dots: [{ x: 0.3, y: 0.56, spread: 0.06, n: 36 }, { x: 0.9, y: 0.6, spread: 0.04, n: 10 }] },
  // a low, even band across the whole edge with two crossing ribbons — quiet, for busy sections
  "band": { ...STRIP, seed: 51,
    bumps: [{ x: 0, w: 0.12, h: 0.32 }, { x: 0.25, w: 0.12, h: 0.22 }, { x: 0.5, w: 0.14, h: 0.26 }, { x: 0.75, w: 0.12, h: 0.2 }, { x: 1, w: 0.12, h: 0.34 }],
    ribbons: [[[-0.02, 0.7], [0.2, 0.84], [0.4, 0.7], [0.6, 0.86], [0.8, 0.72], [1.02, 0.84]],
      [[-0.02, 0.86], [0.2, 0.72], [0.4, 0.88], [0.6, 0.72], [0.8, 0.86], [1.02, 0.72]]],
    dots: [{ x: 0.5, y: 0.66, spread: 0.08, n: 34 }] },
  // corner pieces (drawn as bottom-left, then flipped for the other corners)
  "corner-a": { ...CORNER, seed: 67,
    bumps: [{ x: 0, w: 0.42, h: 0.86 }, { x: 0.38, w: 0.16, h: 0.3 }],
    ribbons: [[[-0.02, 0.18], [0.12, 0.4], [0.3, 0.6], [0.48, 0.8], [0.66, 1.02]], [[-0.02, 0.5], [0.16, 0.66], [0.28, 0.86], [0.36, 1.02]]],
    dots: [{ x: 0.42, y: 0.56, spread: 0.12, n: 40 }] },
  "corner-b": { ...CORNER, seed: 79,
    bumps: [{ x: 0, w: 0.3, h: 0.8 }, { x: 0.3, w: 0.2, h: 0.42 }, { x: 0.6, w: 0.12, h: 0.16 }],
    ribbons: [[[-0.02, 0.62], [0.14, 0.52], [0.3, 0.62], [0.46, 0.84], [0.62, 0.9], [0.8, 1.02]]],
    dots: [{ x: 0.22, y: 0.4, spread: 0.1, n: 34 }, { x: 0.6, y: 0.8, spread: 0.06, n: 10 }] },
};

for (const [name, d] of Object.entries(DESIGNS)) {
  const png = await sharp(Buffer.from(paint(d))).png().toBuffer();
  const save = (img, n) => img.webp({ quality: 82, alphaQuality: 90, effort: 6 }).toFile(`${OUT}/${n}.webp`);
  if (name.startsWith("corner")) {
    // bl as drawn; br mirrored; tl / tr flipped upside down
    await save(sharp(png), `${name}-bl`);
    await save(sharp(png).flop(), `${name}-br`);
    await save(sharp(png).flip(), `${name}-tl`);
    await save(sharp(png).flip().flop(), `${name}-tr`);
  } else {
    await save(sharp(png), name);
    await save(sharp(png).flop(), `${name}-m`); // mirrored
  }
  console.log("✓", name);
}
