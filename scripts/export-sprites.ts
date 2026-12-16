// Saves a PNG of every game sprite as its original version in sprites/<group>/<id>.png.
// Existing originals are kept; pass --force to replace them with what the code has now.
//   npm run sprites:export [-- --force]
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { deflateSync } from 'node:zlib';
import { PIXEL_GRIDS } from '../src/components/AnimalSprite';
import { ICONS, SCENERY, type PixelGrid } from '../src/components/PixelArt';
import { spriteToPng, versionPaths } from '../src/utils/spritePng';

const force = process.argv.includes('--force');
const groups: Record<string, Record<string, PixelGrid>> = {
  animals: PIXEL_GRIDS,
  scenery: SCENERY as Record<string, PixelGrid>,
  icons: ICONS as Record<string, PixelGrid>,
};

let written = 0;
let kept = 0;
for (const [group, sprites] of Object.entries(groups)) {
  for (const [id, grid] of Object.entries(sprites)) {
    const { original } = versionPaths(group, id, new Date());
    if (existsSync(original) && !force) {
      kept++;
      continue;
    }
    mkdirSync(dirname(original), { recursive: true });
    writeFileSync(original, spriteToPng(grid.palette, grid.rows, undefined, (d) => deflateSync(d, { level: 9 })));
    written++;
  }
}
console.log(`Wrote ${written} originals, kept ${kept} that already existed.`);
