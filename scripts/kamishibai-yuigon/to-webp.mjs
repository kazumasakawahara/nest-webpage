// 使い方: node to-webp.mjs <PNG のフォルダ> <出力フォルダ>
import sharp from 'sharp';
import { readdirSync, mkdirSync } from 'node:fs';
const [src, out] = process.argv.slice(2);
mkdirSync(out, { recursive: true });
for (const f of readdirSync(src).filter((f) => /^\d\d-.*\.png$/.test(f))) {
  await sharp(`${src}/${f}`).webp({ quality: 84 }).toFile(`${out}/${f.replace('.png', '.webp')}`);
}
await sharp(`${src}/00-hyoshi.png`).jpeg({ quality: 86 }).toFile(`${out}/00-hyoshi.jpg`);
