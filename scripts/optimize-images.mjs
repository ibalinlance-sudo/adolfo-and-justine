// Converts the original photos in public/images/portrait (mobile) and
// public/images/landscape (desktop) into small WebP files in public/images.
// Edit MAP and THUMBS to change which photo goes where. Run: pnpm images
import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

// Finds "couples (n)" in the folder with any of these extensions.
const EXTS = ['jpg', 'jpeg', 'png', 'webp'];
// Accepts "couples (n)" or "coupless (n)", extension in any case (.jpg / .JPG).
const find = (dir, n) => {
  const files = fs.existsSync(dir) ? fs.readdirSync(dir) : [];
  for (const ext of EXTS) {
    const hit = files.find((f) => new RegExp(`^coupless? \\(${n}\\)\\.${ext}$`, 'i').test(f));
    if (hit) return `${dir}/${hit}`;
  }
  console.error(`Missing photo: ${dir}/couples (${n}).{${EXTS.join(',')}}`);
  process.exit(1);
};
const M = (n) => find('public/images/portrait', n);
const D = (n) => find('public/images/landscape', n);

// name -> { m: mobile (portrait) source, d: desktop (landscape) source }
const MAP = {
  loader:    { d: D(9) },
  hero:      { m: M(74), d: D(8) },
  savedate:  { m: M(6), d: D(5) },
  ceremony:  { d: D(2) },
  reception: { d: D(11) },
  dresscode: { m: M(79), d: D(4) },   // full-length: shows what they wear
  entourage: { m: M(14), d: D(3) },
  polaroid:  { m: M(29) },
  rsvp:      { m: M(95), d: D(7) },
  thanks:    { m: M(72), d: D(13) },
  // gallery
  g1: { m: M(18) }, g2: { d: D(12) }, g3: { m: M(26) }, g4: { d: D(10) },
  g5: { m: M(39) }, g6: { d: D(14) }, g7: { m: M(60) }, g8: { d: D(1) },
  g9: { m: M(33) }, g10: { d: D(9) }, g11: { m: M(49) }, g12: { d: D(6) },
};

const out = 'public/images';
fs.mkdirSync(out, { recursive: true });

for (const [name, src] of Object.entries(MAP)) {
  for (const [kind, file] of Object.entries(src)) {
    const width = kind === 'm' ? 1080 : 2000;
    const dest = path.join(out, `${name}-${kind}.webp`);
    await sharp(file).rotate().resize({ width, withoutEnlargement: true }).webp({ quality: 72 }).toFile(dest);
    console.log(dest, Math.round(fs.statSync(dest).size / 1024) + 'K');
  }
}

// Small prints for the opening-screen collage (c1..c12)
const THUMBS = [M(3), D(1), M(21), D(10), M(25), D(14), M(36), M(57), D(12), M(76), D(13), M(107)];
for (const [i, file] of THUMBS.entries()) {
  const dest = path.join(out, `c${i + 1}.webp`);
  await sharp(file).rotate().resize({ width: 520, withoutEnlargement: true }).webp({ quality: 70 }).toFile(dest);
  console.log(dest, Math.round(fs.statSync(dest).size / 1024) + 'K');
}
