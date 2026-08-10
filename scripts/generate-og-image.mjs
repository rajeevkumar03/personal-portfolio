// One-off generator for the default OG image. Run with:
//   node scripts/generate-og-image.mjs
import sharp from 'sharp';

const svg = `
<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <rect width="1200" height="630" fill="#0B0E13"/>
  <rect x="0" y="0" width="1200" height="630" fill="none" stroke="#232A33" stroke-width="2"/>

  <text x="80" y="140" font-family="'Courier New', monospace" font-size="26" fill="#7DD3C0">// data scientist &#183; researcher &#183; charlotte, nc</text>

  <text x="76" y="250" font-family="'Courier New', monospace" font-weight="700" font-size="76" fill="#E4E7EB">Meetu Malhotra</text>

  <text x="80" y="310" font-family="'Courier New', monospace" font-size="15" fill="#7DD3C0">$</text>
  <text x="105" y="310" font-family="'Courier New', monospace" font-size="15" fill="#E8A87C">Data Scientist · PhD Researcher · IEEE Senior Member</text>

  <text x="80" y="380" font-family="Arial, sans-serif" font-size="24" fill="#E4E7EB" opacity="0.85">Turning large-scale data into decisions that ship.</text>

  <g font-family="'Courier New', monospace" font-size="18" fill="#E4E7EB" opacity="0.6">
    <text x="80" y="560">108 citations</text>
    <text x="280" y="560">·</text>
    <text x="310" y="560">h-index 6</text>
    <text x="480" y="560">·</text>
    <text x="510" y="560">19 publications</text>
    <text x="740" y="560">·</text>
    <text x="770" y="560">17+ years</text>
  </g>

  <rect x="1080" y="70" width="44" height="44" rx="8" fill="none" stroke="#7DD3C0" stroke-width="2"/>
  <text x="1102" y="98" font-family="'Courier New', monospace" font-size="14" fill="#7DD3C0" text-anchor="middle">⌘K</text>
</svg>
`;

sharp(Buffer.from(svg))
  .jpeg({ quality: 90 })
  .toFile('public/images/og-default.jpg')
  .then((info) => console.log('og image written', info));
