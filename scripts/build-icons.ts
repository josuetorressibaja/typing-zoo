// Builds the favicon set and the link preview image in public/ from one companion sprite.
//   npm run icons:build
import { writeFileSync } from 'node:fs';
import { deflateSync } from 'node:zlib';
import { PIXEL_GRIDS } from '../src/components/AnimalSprite';
import { pngsToIco, spriteOnBackground, spriteToPng, spriteToSvg } from '../src/utils/spritePng';

/** The companion on the icons: the lion */
const ICON_ANIMAL = 'lion';
/** The light theme's page gray, shared with the portfolio */
const BACKGROUND = '#e5e9ee';
const deflate = (data: Uint8Array) => deflateSync(data, { level: 9 });

const { palette, rows } = PIXEL_GRIDS[ICON_ANIMAL];
const out = (file: string, data: Uint8Array | string) => writeFileSync(`public/${file}`, data);

out('favicon.svg', spriteToSvg(palette, rows));
out('favicon.ico', pngsToIco([48, 96].map((size) => ({ size, png: spriteToPng(palette, rows, size / 16, deflate) }))));
out('apple-touch-icon.png', spriteOnBackground(palette, rows, 180, 180, 10, BACKGROUND, deflate));
out('icon-192.png', spriteOnBackground(palette, rows, 192, 192, 10, BACKGROUND, deflate));
out('icon-512.png', spriteOnBackground(palette, rows, 512, 512, 28, BACKGROUND, deflate));
out('og-image.png', spriteOnBackground(palette, rows, 1200, 630, 24, BACKGROUND, deflate));
console.log(`Icons built from the ${ICON_ANIMAL}.`);
