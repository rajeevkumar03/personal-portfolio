// One-off: detect each source logo's content bounding box (they're all
// huge mostly-white/transparent canvases with the actual mark in the
// top-left) and crop tightly to it, with a small margin. Run with:
//   node scripts/crop-logos.mjs
import sharp from 'sharp';
import { existsSync } from 'fs';

const logos = [
  { src: 'mobility-global-logo.png', out: 'src/assets/logos/mobility-global.png' },
  { src: 'sp-global-logo.png', out: 'src/assets/logos/sp-global.png' },
  { src: 'infosys-logo.png', out: 'src/assets/logos/infosys.png' },
  { src: 'tiaa-logo.png', out: 'src/assets/logos/tiaa.png' },
  { src: 'uncc-logo.png', out: 'src/assets/logos/uncc.png' },
  { src: 'wns-logo.png', out: 'src/assets/logos/wns.png' },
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

for (const { src, out } of logos) {
  if (!existsSync(src)) {
    console.log('MISSING', src);
    continue;
  }
  const box = await boundingBox(src);
  const margin = Math.round(Math.max(box.maxX - box.minX, box.maxY - box.minY) * 0.08);
  const left = Math.max(0, box.minX - margin);
  const top = Math.max(0, box.minY - margin);
  const width = Math.min(box.width - left, box.maxX - box.minX + margin * 2);
  const height = Math.min(box.height - top, box.maxY - box.minY + margin * 2);

  await sharp(src)
    .extract({ left, top, width, height })
    .png()
    .toFile(out);

  console.log(src, '->', out, { left, top, width, height });
}
