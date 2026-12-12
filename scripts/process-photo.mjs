#!/usr/bin/env node
// Optimise a photo for the website and strip ALL metadata (EXIF, GPS location, camera data).
// Usage: node scripts/process-photo.mjs <input-file> <output-name>
// Example: node scripts/process-photo.mjs ~/Downloads/IMG_1234.jpg roka-family
// Writes public/photos/<output-name>.jpg (max 2000px on the long edge).
import sharp from "sharp";
import path from "node:path";

const [, , input, name] = process.argv;
if (!input || !name) {
  console.error("Usage: node scripts/process-photo.mjs <input-file> <output-name>");
  process.exit(1);
}
const out = path.join("public", "photos", `${name}.jpg`);
const img = sharp(input).rotate(); // apply orientation, then metadata is dropped (sharp strips by default)
const info = await img
  .resize({ width: 2000, height: 2000, fit: "inside", withoutEnlargement: true })
  .jpeg({ quality: 82, mozjpeg: true, progressive: true })
  .toFile(out);
const check = await sharp(out).metadata();
if (check.exif || check.xmp || check.iptc) throw new Error("Metadata still present in " + out);
console.log(`${out}  ${info.width}x${info.height}  ${(info.size / 1024).toFixed(0)} KB  (metadata stripped)`);
