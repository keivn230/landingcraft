/**
 * Post-build pass:
 *  1. writes dist/sitemap.xml from the built pages (skips noindex pages)
 *  2. adds width/height, decoding, responsive srcset and first-image eager hints to <img>
 * Run automatically after `astro build` via package.json "postbuild".
 */
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { transform } from 'esbuild';

const DIST = 'dist';
const SITE = 'https://poseidonlandingcraft.com';

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(p, out);
    else out.push(p);
  }
  return out;
}

const allFiles = walk(DIST);
const htmlFiles = allFiles.filter((f) => f.endsWith('.html'));

// ---------- 1. sitemap ----------
const routes = htmlFiles
  .map((f) => {
    const rel = path.relative(DIST, f).replace(/\\/g, '/');
    if (rel === '404.html') return null;
    const html = fs.readFileSync(f, 'utf8');
    if (/name="robots" content="noindex/i.test(html)) return null;
    if (rel === 'index.html') return { route: '/', file: f };
    if (rel.endsWith('/index.html')) return { route: '/' + rel.slice(0, -'index.html'.length), file: f };
    return null;
  })
  .filter(Boolean)
  .sort((a, b) => a.route.localeCompare(b.route));

const sitemap =
  '<?xml version="1.0" encoding="UTF-8"?>\n' +
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  routes
    .map(({ route, file }) => {
      const mtime = fs.statSync(file).mtime.toISOString().slice(0, 10);
      return `  <url><loc>${SITE}${route}</loc><lastmod>${mtime}</lastmod></url>`;
    })
    .join('\n') +
  '\n</urlset>\n';
fs.writeFileSync(path.join(DIST, 'sitemap.xml'), sitemap);
console.log(`sitemap.xml: ${routes.length} urls`);

// ---------- 2. image attributes ----------
const metaCache = new Map();
async function metaFor(src) {
  if (metaCache.has(src)) return metaCache.get(src);
  const file = path.join(DIST, src.replace(/^\//, ''));
  let meta = null;
  if (fs.existsSync(file) && /\.(webp|jpe?g|png)$/i.test(file)) {
    try {
      const m = await sharp(file).metadata();
      meta = { width: m.width || 0, height: m.height || 0 };
    } catch {
      meta = null;
    }
  }
  metaCache.set(src, meta);
  return meta;
}

function variantFor(src) {
  if (!src.startsWith('/uploads/') || !src.toLowerCase().endsWith('.webp')) return null;
  const name = src.slice('/uploads/'.length).replace(/\.webp$/i, '');
  const variant = `/uploads/responsive/${name}-800.webp`;
  return fs.existsSync(path.join(DIST, variant.replace(/^\//, ''))) ? variant : null;
}

let touched = 0;

for (const file of htmlFiles) {
  let html = fs.readFileSync(file, 'utf8');
  const imgTags = html.match(/<img\b[^>]*>/g) || [];
  if (!imgTags.length) continue;

  // first <img> inside <main> should load eagerly
  let firstMainImgTag = null;
  const mainStart = html.indexOf('<main');
  const mainEnd = html.indexOf('</main>');
  if (mainStart >= 0 && mainEnd > mainStart) {
    const m = html.slice(mainStart, mainEnd).match(/<img\b[^>]*>/);
    if (m) firstMainImgTag = m[0];
  }
  let firstMainImgDone = false;

  const replacements = new Map();
  for (const tag of imgTags) {
    if (replacements.has(tag)) continue;
    const srcMatch = tag.match(/\bsrc="([^"]+)"/);
    if (!srcMatch) continue;
    const src = srcMatch[1];
    const cls = (tag.match(/\bclass="([^"]*)"/) || [])[1] || '';

    const selfClose = /\/>$/.test(tag);
    const close = selfClose ? '/>' : '>';
    let body = tag.slice(0, tag.length - close.length);
    const extras = [];

    const meta = await metaFor(src);
    if (meta && meta.width && meta.height) {
      if (!/\bwidth="/.test(body)) extras.push(`width="${meta.width}"`);
      if (!/\bheight="/.test(body)) extras.push(`height="${meta.height}"`);
    }
    if (!/\bdecoding="/.test(body)) extras.push('decoding="async"');

    const isHero = /hero__image|logo/i.test(cls);
    if (!isHero && meta && meta.width > 400 && !/\bsrcset="/.test(body)) {
      const variant = variantFor(src);
      if (variant) {
        extras.push(`srcset="${variant} 800w, ${src} ${meta.width}w"`);
        extras.push('sizes="(max-width: 900px) 100vw, 640px"');
      }
    }

    if (firstMainImgTag && tag === firstMainImgTag && !firstMainImgDone) {
      firstMainImgDone = true;
      if (/\sloading="lazy"/.test(body)) body = body.replace(/\sloading="lazy"/, ' loading="eager"');
      if (!/\bfetchpriority="/.test(body)) extras.push('fetchpriority="high"');
    }

    const next = extras.length ? `${body} ${extras.join(' ')}${close}` : tag;
    if (next !== tag) {
      replacements.set(tag, next);
      touched += 1;
    }
  }

  if (replacements.size) {
    html = html.replace(/<img\b[^>]*>/g, (tag) => replacements.get(tag) || tag);
    fs.writeFileSync(file, html);
  }
}

console.log(`images updated: ${touched} tags across ${htmlFiles.length} html files`);

// ---------- 3. minify public scripts in dist ----------
const scriptDir = path.join(DIST, 'scripts');
if (fs.existsSync(scriptDir)) {
  let before = 0;
  let after = 0;
  for (const name of fs.readdirSync(scriptDir).filter((f) => f.endsWith('.js'))) {
    const file = path.join(scriptDir, name);
    const source = fs.readFileSync(file, 'utf8');
    const result = await transform(source, { minify: true, legalComments: 'none' });
    fs.writeFileSync(file, result.code);
    before += Buffer.byteLength(source);
    after += Buffer.byteLength(result.code);
  }
  console.log(`scripts minified: ${(before / 1024).toFixed(1)}KB -> ${(after / 1024).toFixed(1)}KB`);
}
