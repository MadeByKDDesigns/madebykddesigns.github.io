import { existsSync, readdirSync } from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const root = process.cwd();
const publicDir = path.join(root, 'public');

const WIDTH = 1200;
const HEIGHT = 630;
const PADDING = 70;
const BG = { r: 255, g: 253, b: 251, alpha: 1 };
const TITLE = 'KD Designs';
const SUBTITLE = 'Indie app creator';
const ACCENT = { r: 247, g: 7, b: 70 };

async function svgBuffer(svg) {
  return sharp(Buffer.from(svg)).png().toBuffer();
}

function textSvg(text, size, weight, color, family = 'sans-serif') {
  return `<svg width="${WIDTH}" height="${size * 2}" xmlns="http://www.w3.org/2000/svg">
    <text x="0" y="${size}" font-family="${family}" font-size="${size}" font-weight="${weight}" fill="${color}">${text}</text>
  </svg>`;
}

async function main() {
  const appImages = readdirSync(path.join(publicDir, 'images'))
    .filter((file) => /\.(png|jpe?g|webp)$/i.test(file))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
    .map((file) => path.join(publicDir, 'images', file))
    .filter((file) => existsSync(file));

  const columns = Math.min(Math.max(appImages.length, 1), 4);
  const rows = Math.ceil(appImages.length / columns);
  const gap = 24;
  const cardW = Math.floor((WIDTH - PADDING * 2 - gap * (columns - 1)) / columns);
  const cardH = Math.min(260, Math.floor((HEIGHT - 255 - gap * (rows - 1)) / rows));
  const rowWidth = columns * cardW + (columns - 1) * gap;
  const rowX = Math.round((WIDTH - rowWidth) / 2);
  const rowY = 255;
  const composites = [];

  for (let i = 0; i < appImages.length; i++) {
    const column = i % columns;
    const row = Math.floor(i / columns);
    const x = rowX + column * (cardW + gap);
    const y = rowY + row * (cardH + gap);
    const cardBg = await sharp({
      create: {
        width: cardW,
        height: cardH,
        channels: 4,
        background: { r: 255, g: 255, b: 255, alpha: 1 },
      },
    })
      .png()
      .toBuffer();
    const image = await sharp(appImages[i])
      .resize(cardW, cardH, { fit: 'cover', position: 'top' })
      .png()
      .toBuffer();

    composites.push({ input: cardBg, left: x - 2, top: y - 2 });
    composites.push({ input: image, left: x, top: y });
  }

  const title = await svgBuffer(textSvg(TITLE, 84, '700', '#14151d'));
  const subtitle = await svgBuffer(textSvg(SUBTITLE, 34, '600', '#646570'));
  composites.push({ input: title, left: PADDING, top: PADDING });
  composites.push({ input: subtitle, left: PADDING, top: PADDING + 92 });

  const accent = await sharp({
    create: { width: 90, height: 8, channels: 4, background: { ...ACCENT, alpha: 1 } },
  })
    .png()
    .toBuffer();
  composites.push({ input: accent, left: PADDING, top: 205 });

  await sharp({
    create: { width: WIDTH, height: HEIGHT, channels: 4, background: BG },
  })
    .composite(composites)
    .png()
    .toFile(path.join(publicDir, 'social-card.png'));

  console.log(`Generated public/social-card.png from ${appImages.length} app images`);
}

main().catch((err) => {
  console.warn('social-card generation failed:', err.message);
});
