import { describe, expect, it } from 'vitest';
import { ICONS, PixelGrid, SCENERY } from '../components/PixelArt';
import { PIXEL_GRIDS } from '../components/AnimalSprite';
import {
  EMPTY,
  MAX_COLORS,
  blankSprite,
  copyRegion,
  pasteRegion,
  rectBetween,
  floodFill,
  flipHorizontal,
  fromPixelGrid,
  nextFreeKey,
  paint,
  parseSourceCode,
  resize,
  toIdentifier,
  toPixelGrid,
  toSourceCode,
  usedKeys,
} from './spriteEditor';

const grid = (rows: string[]) => rows.map((r) => r.split(''));

describe('sprite editor helpers', () => {
  it('paints one cell without touching the original grid', () => {
    const cells = grid(['...', '...']);
    const next = paint(cells, 1, 0, 'K');
    expect(next.map((r) => r.join(''))).toEqual(['.K.', '...']);
    expect(cells[0][1]).toBe(EMPTY);
  });

  it('mirrors a stroke across the vertical center', () => {
    const next = paint(grid(['....']), 0, 0, 'K', true);
    expect(next[0].join('')).toBe('K..K');
  });

  it('ignores strokes outside the canvas', () => {
    const cells = grid(['..']);
    expect(paint(cells, 5, 0, 'K')).toBe(cells);
  });

  it('fills only the connected area of the same color', () => {
    const cells = grid(['..K..', '..K..', '..K..']);
    const next = floodFill(cells, 0, 0, 'G');
    expect(next.map((r) => r.join(''))).toEqual(['GGK..', 'GGK..', 'GGK..']);
  });

  it('keeps the sprite anchored to the bottom center when the canvas grows or shrinks', () => {
    const grown = resize(grid(['KK', 'WW']), 4, 4);
    expect(grown.map((r) => r.join(''))).toEqual(['....', '....', '.KK.', '.WW.']);
    const cropped = resize(grid(['......', '......', '..KK..', '..WW..']), 4, 4);
    expect(cropped.map((r) => r.join(''))).toEqual(['....', '....', '.KK.', '.WW.']);
  });

  it('flips a sprite horizontally', () => {
    expect(flipHorizontal(grid(['KW.']))[0].join('')).toBe('.WK');
  });

  it('picks the next free palette key', () => {
    expect(nextFreeKey({ K: '#000000' })).toBe('W');
    expect(nextFreeKey({})).toBe('K');
  });

  it('turns names into safe identifiers', () => {
    expect(toIdentifier('Mi Búho 2')).toBe('miBuho2');
    expect(toIdentifier('3 ojos')).toBe('sprite3Ojos');
  });

  it('drops unused palette colors when going back to the source format', () => {
    const sprite = blankSprite('test', 4, 4);
    sprite.cells[0][0] = 'K';
    expect(toPixelGrid(sprite).palette).toEqual({ K: '#2b2b2b' });
  });

  it('writes source code that reads back to the same sprite', () => {
    const sprite = fromPixelGrid('Búho', PIXEL_GRIDS.owl);
    const code = toSourceCode(sprite);
    expect(code).toContain('buho: {');
    expect(code).toContain('K: OUTLINE');
    const parsed = parseSourceCode(code);
    expect(parsed).not.toBeNull();
    expect(toPixelGrid(parsed!)).toEqual(toPixelGrid(sprite));
  });

  it('rejects text without a sprite and clears cells that use unknown colors', () => {
    expect(parseSourceCode('hola')).toBeNull();
    const parsed = parseSourceCode("x: { palette: { K: OUTLINE }, rows: ['KZ'] }");
    expect(parsed!.cells[0].join('')).toBe('K.');
  });
});

describe('copy and paste', () => {
  const sprite = {
    name: 'test',
    palette: { K: '#2b2b2b', W: '#fbfbf7' },
    cells: grid(['KW....', 'WK....', '......', '......']),
  };

  it('builds the same rectangle whichever way it is dragged, inside the canvas', () => {
    expect(rectBetween(sprite.cells, [1, 1], [0, 0])).toEqual({ x0: 0, y0: 0, x1: 1, y1: 1 });
    expect(rectBetween(sprite.cells, [4, 2], [9, 9])).toEqual({ x0: 4, y0: 2, x1: 5, y1: 3 });
  });

  it('pastes the block from its top-left corner, reading left to right and top to bottom', () => {
    const clip = copyRegion(sprite, { x0: 0, y0: 0, x1: 1, y1: 1 });
    expect(clip.cells).toEqual(grid(['KW', 'WK']));
    const out = pasteRegion(sprite, clip, 3, 2)!;
    expect(out.sprite.cells.map((r) => r.join(''))).toEqual(['KW....', 'WK....', '...KW.', '...WK.']);
    expect(out.rect).toEqual({ x0: 3, y0: 2, x1: 4, y1: 3 });
    expect(sprite.cells[2].join('')).toBe('......');
  });

  it('cuts off what falls outside the canvas', () => {
    const clip = copyRegion(sprite, { x0: 0, y0: 0, x1: 1, y1: 1 });
    const out = pasteRegion(sprite, clip, 5, 3)!;
    expect(out.sprite.cells[3].join('')).toBe('.....K');
    expect(out.rect).toEqual({ x0: 5, y0: 3, x1: 5, y1: 3 });
  });

  it('keeps the transparent cells of the selection', () => {
    const clip = copyRegion(sprite, { x0: 1, y0: 0, x1: 2, y1: 0 });
    const out = pasteRegion(sprite, clip, 0, 1)!;
    expect(out.sprite.cells[1].join('')).toBe('W.....');
  });

  it('brings the copied colors into another sprite', () => {
    const clip = copyRegion(sprite, { x0: 0, y0: 0, x1: 1, y1: 0 });
    const other = { name: 'o', palette: { K: '#ff0000', W: '#fbfbf7' }, cells: grid(['....']) };
    const out = pasteRegion(other, clip, 0, 0)!;
    const outline = Object.entries(out.sprite.palette).find(([, v]) => v === '#2b2b2b')![0];
    expect(outline).not.toBe('K');
    expect(out.sprite.cells[0].join('')).toBe(`${outline}W..`);
    expect(out.sprite.palette.K).toBe('#ff0000');
  });
});

describe('sprite library', () => {
  const all: Record<string, PixelGrid> = {
    ...Object.fromEntries(Object.entries(PIXEL_GRIDS).map(([k, g]) => [`animal ${k}`, g])),
    ...Object.fromEntries(Object.entries(SCENERY).map(([k, g]) => [`scenery ${k}`, g])),
    ...Object.fromEntries(Object.entries(ICONS).map(([k, g]) => [`icon ${k}`, g])),
  };

  it.each(Object.entries(all))('%s has even rows and paints only palette colors', (_, g) => {
    const width = g.rows[0].length;
    expect(g.rows.every((r) => r.length === width)).toBe(true);
    const used = usedKeys(g.rows.map((r) => r.split('')));
    used.forEach((k) => expect(g.palette).toHaveProperty(k));
  });

  it.each(Object.entries(PIXEL_GRIDS))(
    '%s is a 16x16 animal with at most four colors',
    (_, g) => {
      expect(g.rows).toHaveLength(16);
      expect(g.rows[0]).toHaveLength(16);
      expect(usedKeys(g.rows.map((r) => r.split(''))).size).toBeLessThanOrEqual(MAX_COLORS);
    }
  );
});
