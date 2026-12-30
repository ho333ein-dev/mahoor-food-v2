import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const root = process.cwd();
const seed = JSON.parse(fs.readFileSync(path.join(root, 'data/seed.json'), 'utf8'));
const outDir = path.join(root, 'public/assets/images/products/album');
fs.mkdirSync(outDir, { recursive: true });

const W = 1000, H = 1250;

for (const p of seed.products) {
  const primary = path.join(root, 'public', (p.images?.[0] || '/assets/images/products/beluga-01.png').replace(/^\//, ''));
  if (!fs.existsSync(primary)) {
    console.warn('missing', primary);
    continue;
  }
  const base = sharp(primary).rotate();
  const meta = await base.metadata();
  const sw = meta.width || 800;
  const sh = meta.height || 800;

  // 01 — full product on a warm studio canvas
  await sharp(primary).rotate().resize({ width: W, height: H, fit: 'contain', background: '#efe6d3', withoutEnlargement: false })
    .sharpen({ sigma: 0.6 }).webp({ quality: 86 }).toFile(path.join(outDir, `${p.slug}-01.webp`));

  // 02 — detail crop (central 64%)
  const cw = Math.round(sw * 0.64), ch = Math.round(sh * 0.64);
  const left = Math.round((sw - cw) / 2), top = Math.round((sh - ch) / 2);
  await sharp(primary).rotate().extract({ left, top, width: cw, height: ch }).resize({ width: W, height: H, fit: 'cover' })
    .sharpen({ sigma: 0.5 }).webp({ quality: 86 }).toFile(path.join(outDir, `${p.slug}-02.webp`));

  // 03 — editorial poster: blurred dark backdrop + framed product
  const bg = await sharp(primary).rotate().resize({ width: W, height: H, fit: 'cover' }).blur(26).modulate({ brightness: 0.52, saturation: 0.85 }).toBuffer();
  const fgW = 820, fgH = 1025;
  const fg = await sharp(primary).rotate().resize({ width: fgW, height: fgH, fit: 'contain', background: '#efe6d3' }).toBuffer();
  const fgX = Math.round((W - fgW) / 2), fgY = Math.round((H - fgH) / 2);
  const frame = Buffer.from(`<svg width="${W}" height="${H}"><rect x="${fgX - 12}" y="${fgY - 12}" width="${fgW + 24}" height="${fgH + 24}" fill="none" stroke="#c49a55" stroke-width="2"/></svg>`);
  await sharp(bg).composite([{ input: frame, left: 0, top: 0 }, { input: fg, left: fgX, top: fgY }]).webp({ quality: 86 }).toFile(path.join(outDir, `${p.slug}-03.webp`));
}

console.log('albums built for', seed.products.length, 'products');
