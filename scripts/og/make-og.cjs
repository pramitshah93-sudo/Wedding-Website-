// Regenerates public/og.jpg (the WhatsApp / social preview, 1200×630).
// Usage: node scripts/og/make-og.cjs   (needs Playwright + Chromium installed on the machine)
/* eslint-disable @typescript-eslint/no-require-imports */
const path = require("path");
const { chromium } = require("playwright");
const sharp = require("sharp");
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  await p.goto("file://" + path.join(__dirname, "og.html"), { waitUntil: "networkidle" });
  await p.evaluate(() => document.fonts.ready);
  const png = await p.screenshot({ type: "png" });
  await sharp(png).jpeg({ quality: 86, mozjpeg: true }).toFile(path.join(__dirname, "..", "..", "public", "og.jpg"));
  await b.close();
  console.log("public/og.jpg written");
})();
