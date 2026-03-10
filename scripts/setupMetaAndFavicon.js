#!/usr/bin/env node

/**
 * Generates favicon and icon files for the Phonebook PWA.
 *
 * Outputs:
 *   public/favicon.ico   — 32x32 ICO
 *   public/favicon.png   — 64x64 PNG
 *   public/apple-touch-icon.png — 180x180 PNG
 *   src/app/favicon.ico   — 32x32 ICO (Next.js App Router auto-serves this)
 *
 * Run: node scripts/setupMetaAndFavicon.js
 */

const sharp = require("sharp");
const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const PUBLIC = path.join(ROOT, "public");
const APP = path.join(ROOT, "src", "app");

// Phonebook icon: rounded square with a person silhouette + phone receiver
const SVG = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#3B82F6"/>
      <stop offset="100%" stop-color="#1D4ED8"/>
    </linearGradient>
  </defs>
  <!-- Rounded background -->
  <rect width="512" height="512" rx="96" ry="96" fill="url(#bg)"/>
  <!-- Person head -->
  <circle cx="256" cy="180" r="72" fill="white"/>
  <!-- Person body -->
  <path d="M140 400 Q140 300 256 300 Q372 300 372 400 L372 420 Q372 440 352 440 L160 440 Q140 440 140 420 Z" fill="white"/>
  <!-- Phone icon (small, bottom-right) -->
  <g transform="translate(340, 340) scale(0.45)">
    <rect x="0" y="0" width="160" height="160" rx="32" fill="white" opacity="0.9"/>
    <path d="M40 55 Q40 40 55 40 L75 40 Q80 40 80 45 L80 70 Q80 75 75 75 L65 75 Q60 75 58 80 L55 95 Q53 100 58 105 L85 132 Q90 137 95 135 L110 128 Q115 125 115 130 L115 145 Q115 160 100 160 L80 160 Q40 160 40 120 Z" fill="#1D4ED8"/>
  </g>
</svg>
`.trim();

async function generate() {
  // Ensure directories exist
  fs.mkdirSync(PUBLIC, { recursive: true });
  fs.mkdirSync(APP, { recursive: true });

  const svgBuffer = Buffer.from(SVG);

  // 1. favicon.ico (32x32 PNG saved as .ico — browsers accept PNG-in-ICO)
  const ico32 = await sharp(svgBuffer).resize(32, 32).png().toBuffer();
  const icoPath = path.join(PUBLIC, "favicon.ico");
  fs.writeFileSync(icoPath, ico32);
  console.log("  Created:", path.relative(ROOT, icoPath), "(32x32)");

  // Also copy to src/app/ so Next.js App Router auto-serves it
  const appIcoPath = path.join(APP, "favicon.ico");
  fs.writeFileSync(appIcoPath, ico32);
  console.log("  Created:", path.relative(ROOT, appIcoPath), "(32x32)");

  // 2. favicon.png (64x64)
  const png64 = await sharp(svgBuffer).resize(64, 64).png().toBuffer();
  const pngPath = path.join(PUBLIC, "favicon.png");
  fs.writeFileSync(pngPath, png64);
  console.log("  Created:", path.relative(ROOT, pngPath), "(64x64)");

  // 3. apple-touch-icon.png (180x180)
  const png180 = await sharp(svgBuffer).resize(180, 180).png().toBuffer();
  const applePath = path.join(PUBLIC, "apple-touch-icon.png");
  fs.writeFileSync(applePath, png180);
  console.log("  Created:", path.relative(ROOT, applePath), "(180x180)");

  console.log("\nFavicon generation complete.");
}

generate().catch((err) => {
  console.error("Favicon generation failed:", err);
  process.exit(1);
});
