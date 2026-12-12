/**
 * Build-time generator (runs automatically before `npm run build`):
 *  - public/calendar/*.ics   from src/content/events.ts
 *  - public/brand/instagram-qr.svg  from the canonical Instagram URL, then verified by decoding it.
 */
import fs from "node:fs";
import path from "node:path";
import QRCode from "qrcode";
import sharp from "sharp";
import jsQR from "jsqr";
import { icsFiles } from "../src/lib/calendar";
import { site } from "../src/content/site";

async function main() {
  const calDir = path.join("public", "calendar");
  fs.mkdirSync(calDir, { recursive: true });
  for (const f of fs.readdirSync(calDir)) if (f.endsWith(".ics")) fs.unlinkSync(path.join(calDir, f));
  const files = icsFiles();
  for (const [name, body] of Object.entries(files)) fs.writeFileSync(path.join(calDir, name), body);
  console.log(`calendar: wrote ${Object.keys(files).length} .ics files`);

  const svg = await QRCode.toString(site.instagram.url, {
    type: "svg",
    errorCorrectionLevel: "M",
    margin: 2,
    color: { dark: "#292C25", light: "#FFFDF9" },
  });
  fs.writeFileSync(path.join("public", "brand", "instagram-qr.svg"), svg);

  // Verify: render and decode.
  const { data, info } = await sharp(Buffer.from(svg)).resize(600).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const decoded = jsQR(new Uint8ClampedArray(data), info.width, info.height);
  if (!decoded || decoded.data !== site.instagram.url) {
    throw new Error(`QR verification failed: decoded ${decoded?.data ?? "nothing"}`);
  }
  console.log(`qr: verified → ${decoded.data}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
