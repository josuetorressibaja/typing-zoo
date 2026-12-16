// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { defaultScale, spriteToPng, versionPaths } from './spritePng';

/** Reads the chunks back and inflates the image data, like a PNG viewer would */
async function decode(png: Uint8Array) {
  const view = new DataView(png.buffer, png.byteOffset, png.byteLength);
  const chunks: Record<string, Uint8Array> = {};
  let o = 8;
  while (o < png.length) {
    const len = view.getUint32(o);
    const type = String.fromCharCode(...png.subarray(o + 4, o + 8));
    chunks[type] = png.subarray(o + 8, o + 8 + len);
    o += 12 + len;
  }
  const ih = new DataView(chunks.IHDR.buffer, chunks.IHDR.byteOffset, 13);
  const stream = new Blob([chunks.IDAT]).stream().pipeThrough(new DecompressionStream('deflate'));
  const raw = new Uint8Array(await new Response(stream).arrayBuffer());
  return { width: ih.getUint32(0), height: ih.getUint32(4), raw, types: Object.keys(chunks) };
}

describe('sprite PNG export', () => {
  it('writes a valid PNG with the sprite scaled up and transparent background', async () => {
    const png = spriteToPng({ K: '#2b2b2b', W: '#ff0000' }, ['K.', '.W'], 2);
    expect([...png.subarray(0, 8)]).toEqual([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
    const img = await decode(png);
    expect(img.types).toEqual(['IHDR', 'IDAT', 'IEND']);
    expect([img.width, img.height]).toEqual([4, 4]);
    const px = (x: number, y: number) => [...img.raw.subarray(y * 17 + 1 + x * 4, y * 17 + 1 + x * 4 + 4)];
    expect(px(0, 0)).toEqual([0x2b, 0x2b, 0x2b, 255]);
    expect(px(1, 1)).toEqual([0x2b, 0x2b, 0x2b, 255]);
    expect(px(2, 0)).toEqual([0, 0, 0, 0]);
    expect(px(3, 3)).toEqual([255, 0, 0, 255]);
  });

  it('pads short rows with transparent pixels', async () => {
    const img = await decode(spriteToPng({ K: '#000000' }, ['KK', 'K'], 1));
    expect([...img.raw.subarray(9 + 1 + 4, 9 + 1 + 8)]).toEqual([0, 0, 0, 0]);
  });

  it('sizes sprites to about 256 pixels', () => {
    expect(defaultScale(Array(16).fill('.'.repeat(16)))).toBe(16);
    expect(defaultScale(Array(11).fill('.'.repeat(7)))).toBe(23);
  });

  it('names the original and each dated version', () => {
    expect(versionPaths('animals', 'owl', new Date(2026, 11, 15, 9, 5, 7))).toEqual({
      original: 'sprites/animals/owl.png',
      version: 'sprites/animals/owl.2026-12-15_090507.png',
    });
  });
});
