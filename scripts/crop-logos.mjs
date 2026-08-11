// One-off: detect each source logo's content bounding box (they're all
// huge mostly-white/transparent canvases with the actual mark in a
// corner) and crop tightly to it, with a small margin. Run with:
//   node scripts/crop-logos.mjs
import sharp from 'sharp';
import { existsSync } from 'fs';

const logos = [
  { src: 'mobility-global-logo.png', out: 'src/assets/logos/mobility-global.png', margin: 0.08 },
  { src: 'sp-global-logo.png', out: 'src/assets/logos/sp-global.png', margin: 0.08 },
  // These are displayed with object-fit:cover (they carry their own solid
  // background and fill the badge edge to edge, no padding) — any margin
  // here becomes a permanent sliver of background baked into the file
  // that cover can shrink but never fully eliminate. Zero margin.
  { src: 'infosys-logo.png', out: 'src/assets/logos/infosys.png', margin: 0 },
  { src: 'tiaa-logo.png', out: 'src/assets/logos/tiaa.png', margin: 0.08 },
  // UNCC's new source is a transparent, tall stacked mark (icon + two
  // lines of text) — not a self-contained colored box like before, so it
  // moved to the contain+padding+white-chip group (see Career.astro's
  // logoByRoleId `fill` flag) instead of cover.
  { src: 'uncc-logo.png', out: 'src/assets/logos/uncc.png', margin: 0.08 },
  { src: 'wns-logo.png', out: 'src/assets/logos/wns.png', margin: 0 },
];

// A word-mark logo is many disconnected pieces (separate letters, an icon
// next to text) — a single "largest connected component" grabs only one
// fragment (learned this the hard way: it picked the underline bar under
// "S&P Global" and left the actual text out). But a couple of source files
// also have tiny stray marks (scan dust) far from the real logo, and a
// plain global bounding box over all foreground pixels stretches out to
// include those too. So: find every component, then merge components
// whose bounding boxes are close together (real logo parts sit within a
// few dozen px of each other) into groups, and keep the group with the
// most total foreground pixels — that discards far-away isolated specks
// without fragmenting a multi-part logo.
const GAP_THRESHOLD = 55;

async function componentGroups(src) {
  const img = sharp(src).ensureAlpha();
  const { data, info } = await img.raw().toBuffer({ resolveWithObject: true });
  const { width, height, channels } = info;

  const isBackground = (r, g, b, a) => a < 10 || (r > 248 && g > 248 && b > 248);
  const foreground = new Uint8Array(width * height);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const idx = (y * width + x) * channels;
      if (!isBackground(data[idx], data[idx + 1], data[idx + 2], data[idx + 3])) {
        foreground[y * width + x] = 1;
      }
    }
  }

  const visited = new Uint8Array(width * height);
  const components = [];

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const i = y * width + x;
      if (!foreground[i] || visited[i]) continue;

      let minX = x, maxX = x, minY = y, maxY = y, size = 0;
      const queue = [i];
      visited[i] = 1;
      while (queue.length) {
        const cur = queue.pop();
        const cy = Math.floor(cur / width);
        const cx = cur % width;
        size++;
        if (cx < minX) minX = cx;
        if (cx > maxX) maxX = cx;
        if (cy < minY) minY = cy;
        if (cy > maxY) maxY = cy;
        for (const [nx, ny] of [[cx - 1, cy], [cx + 1, cy], [cx, cy - 1], [cx, cy + 1]]) {
          if (nx < 0 || nx >= width || ny < 0 || ny >= height) continue;
          const ni = ny * width + nx;
          if (foreground[ni] && !visited[ni]) {
            visited[ni] = 1;
            queue.push(ni);
          }
        }
      }
      components.push({ minX, minY, maxX, maxY, size });
    }
  }

  // Union-find merge by bounding-box gap distance.
  const parent = components.map((_, i) => i);
  const find = (i) => (parent[i] === i ? i : (parent[i] = find(parent[i])));
  const union = (a, b) => {
    const ra = find(a), rb = find(b);
    if (ra !== rb) parent[ra] = rb;
  };
  const bboxGap = (a, b) => {
    const dx = Math.max(a.minX - b.maxX, b.minX - a.maxX, 0);
    const dy = Math.max(a.minY - b.maxY, b.minY - a.maxY, 0);
    return Math.max(dx, dy);
  };
  for (let a = 0; a < components.length; a++) {
    for (let b = a + 1; b < components.length; b++) {
      if (bboxGap(components[a], components[b]) <= GAP_THRESHOLD) union(a, b);
    }
  }

  const groups = new Map();
  components.forEach((c, i) => {
    const root = find(i);
    if (!groups.has(root)) {
      groups.set(root, { minX: c.minX, minY: c.minY, maxX: c.maxX, maxY: c.maxY, size: 0 });
    }
    const g = groups.get(root);
    g.minX = Math.min(g.minX, c.minX);
    g.minY = Math.min(g.minY, c.minY);
    g.maxX = Math.max(g.maxX, c.maxX);
    g.maxY = Math.max(g.maxY, c.maxY);
    g.size += c.size;
  });

  const best = [...groups.values()].sort((a, b) => b.size - a.size)[0];
  return { ...best, width, height };
}

for (const { src, out, margin: marginRatio } of logos) {
  if (!existsSync(src)) {
    console.log('MISSING', src);
    continue;
  }
  const box = await componentGroups(src);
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

  console.log(src, '->', out, { left, top, width, height, groupPixels: box.size });
}
