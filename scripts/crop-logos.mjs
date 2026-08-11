// One-off: detect each source logo's content bounding box (they're all
// huge mostly-white/transparent canvases with the actual mark in the
// top-left) and crop tightly to it, with a small margin. Run with:
//   node scripts/crop-logos.mjs
import sharp from 'sharp';
import { existsSync } from 'fs';

const logos = [
  { src: 'mobility-global-logo.png', out: 'src/assets/logos/mobility-global.png', margin: 0.08 },
  { src: 'sp-global-logo.png', out: 'src/assets/logos/sp-global.png', margin: 0.08 },
  // These three are displayed with object-fit:cover (they carry their own
  // solid background and fill the badge edge to edge, no padding) — any
  // margin here becomes a permanent sliver of background baked into the
  // file that cover can shrink but never fully eliminate. Zero margin.
  { src: 'infosys-logo.png', out: 'src/assets/logos/infosys.png', margin: 0 },
  { src: 'tiaa-logo.png', out: 'src/assets/logos/tiaa.png', margin: 0.08 },
  { src: 'uncc-logo.png', out: 'src/assets/logos/uncc.png', margin: 0 },
  { src: 'wns-logo.png', out: 'src/assets/logos/wns.png', margin: 0 },
];

async function boundingBox(src) {
  const img = sharp(src).ensureAlpha();
  const { data, info } = await img.raw().toBuffer({ resolveWithObject: true });
  const { width, height, channels } = info;

  let minX = width, minY = height, maxX = 0, maxY = 0;
  const isBackground = (r, g, b, a) => a < 10 || (r > 248 && g > 248 && b > 248);

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const idx = (y * width + x) * channels;
      const r = data[idx], g = data[idx + 1], b = data[idx + 2], a = data[idx + 3];
      if (!isBackground(r, g, b, a)) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }
  return { minX, minY, maxX, maxY, width, height };
}

for (const { src, out, margin: marginRatio } of logos) {
  if (!existsSync(src)) {
    console.log('MISSING', src);
    continue;
  }
  const box = await boundingBox(src);
  // Per-axis margin, not a single value based on whichever axis is
  // larger — these logos are wide and short, so a shared margin computed
  // from width was blowing out the vertical padding (left a ~25-37%
  // white band at the bottom of Infosys/UNCC/WNS after crop).
  const marginX = Math.round((box.maxX - box.minX) * marginRatio);
  const marginY = Math.round((box.maxY - box.minY) * marginRatio);
  const left = Math.max(0, box.minX - marginX);
  const top = Math.max(0, box.minY - marginY);
  const width = Math.min(box.width - left, box.maxX - box.minX + marginX * 2);
  const height = Math.min(box.height - top, box.maxY - box.minY + marginY * 2);

  await sharp(src)
    .extract({ left, top, width, height })
    .png()
    .toFile(out);

  console.log(src, '->', out, { left, top, width, height });
}
