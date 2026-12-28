/**
 * One-off image optimisation for public/uploads:
 *  - caps oversized images at 1600px wide and re-encodes heavy files (WebP q80)
 *  - writes 800px-wide variants to public/uploads/responsive/ for srcset
 * Run with: node scripts/optimize-images.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const dir = 'public/uploads';
const outDir = path.join(dir, 'responsive');
fs.mkdirSync(outDir, { recursive: true });

// clean any leftover temp files from an interrupted run
for (const f of fs.readdirSync(dir)) {
  if (f.endsWith('.tmp')) fs.unlinkSync(path.join(dir, f));
}

const files = fs.readdirSync(dir).filter((f) => f.toLowerCase().endsWith('.webp') && fs.statSync(path.join(dir, f)).isFile());
let before = 0;
let after = 0;
let variants = 0;
let variantsBytes = 0;

for (const file of files) {
  const src = path.join(dir, file);
  const original = fs.readFileSync(src);
  const size = original.length;
  before += size;
  const meta = await sharp(original).metadata();
  const w = meta.width || 0;

  // 1) cap oversized / heavy originals
  let optimized = original;
  if (w > 1600 || size > 120 * 1024) {
    const out = await sharp(original)
      .resize({ width: 1600, withoutEnlargement: true })
      .webp({ quality: 80, effort: 5 })
      .toBuffer();
    if (out.length < size) {
      fs.writeFileSync(src, out);
      optimized = out;
    }
  }
  after += optimized.length;

  // 2) 800w variant for responsive delivery
  if (w > 800) {
    const base = file.replace(/\.webp$/i, '');
    const dest = path.join(outDir, `${base}-800.webp`);
    const variant = await sharp(optimized)
      .resize({ width: 800, withoutEnlargement: true })
      .webp({ quality: 78, effort: 5 })
      .toBuffer();
    fs.writeFileSync(dest, variant);
    variants += 1;
    variantsBytes += variant.length;
  }
}

console.log(`originals: ${files.length} files, ${(before / 1048576).toFixed(2)} MB -> ${(after / 1048576).toFixed(2)} MB`);
console.log(`responsive variants: ${variants} files, ${(variantsBytes / 1048576).toFixed(2)} MB`);
