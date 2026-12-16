/**
 * Turns a sprite (palette + rows) into PNG bytes, with no dependencies, so the dev server
 * and the export script can keep a picture of every version in the sprites/ folder.
 * Transparent cells ('.') stay transparent; every sprite pixel becomes a `scale`×`scale` block.
 */

const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    table[n] = c >>> 0;
  }
  return table;
})();

function crc32(bytes: Uint8Array): number {
  let c = 0xffffffff;
  for (const b of bytes) c = CRC_TABLE[(c ^ b) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function adler32(bytes: Uint8Array): number {
  let a = 1;
  let b = 0;
  for (const byte of bytes) {
    a = (a + byte) % 65521;
    b = (b + a) % 65521;
  }
  return ((b << 16) | a) >>> 0;
}

/** A zlib stream made of uncompressed ("stored") deflate blocks: valid, simple, and small enough for sprites */
function zlibStored(data: Uint8Array): Uint8Array {
  const blocks = Math.max(1, Math.ceil(data.length / 65535));
  const out = new Uint8Array(2 + blocks * 5 + data.length + 4);
  out[0] = 0x78;
  out[1] = 0x01;
  let o = 2;
  for (let i = 0; i < blocks; i++) {
    const chunk = data.subarray(i * 65535, Math.min(data.length, (i + 1) * 65535));
    out[o++] = i === blocks - 1 ? 1 : 0;
    out[o++] = chunk.length & 0xff;
    out[o++] = chunk.length >>> 8;
    out[o++] = ~chunk.length & 0xff;
    out[o++] = (~chunk.length >>> 8) & 0xff;
    out.set(chunk, o);
    o += chunk.length;
  }
  const sum = adler32(data);
  out[o++] = sum >>> 24;
  out[o++] = (sum >>> 16) & 0xff;
  out[o++] = (sum >>> 8) & 0xff;
  out[o] = sum & 0xff;
  return out;
}

function chunk(type: string, data: Uint8Array): Uint8Array {
  const out = new Uint8Array(12 + data.length);
  const view = new DataView(out.buffer);
  view.setUint32(0, data.length);
  for (let i = 0; i < 4; i++) out[4 + i] = type.charCodeAt(i);
  out.set(data, 8);
  view.setUint32(8 + data.length, crc32(out.subarray(4, 8 + data.length)));
  return out;
}

/** Pixel size that makes the longest side about 256 px, so the files preview nicely */
export function defaultScale(rows: string[]): number {
  const side = Math.max(rows.length, ...rows.map((r) => r.length));
  return Math.max(4, Math.floor(256 / side));
}

type Rgba = [number, number, number, number];

function hexToRgba(hex: string | undefined): Rgba {
  if (!hex || !/^#[0-9a-fA-F]{6}$/.test(hex)) return [0, 0, 0, 0];
  const n = parseInt(hex.slice(1), 16);
  return [n >> 16, (n >> 8) & 0xff, n & 0xff, 255];
}

/** Compresses image data into a zlib stream; node:zlib's deflateSync fits, and the default stores it as is */
export type Deflate = (data: Uint8Array) => Uint8Array;

/** Encodes an RGBA image, asking `pixel` for the color of every point */
export function encodePng(W: number, H: number, pixel: (x: number, y: number) => Rgba, deflate: Deflate = zlibStored): Uint8Array {
  // Each scanline starts with filter type 0 (none)
  const raw = new Uint8Array(H * (1 + W * 4));
  for (let y = 0; y < H; y++) {
    const line = y * (1 + W * 4);
    for (let x = 0; x < W; x++) raw.set(pixel(x, y), line + 1 + x * 4);
  }

  const header = new Uint8Array(13);
  const hv = new DataView(header.buffer);
  hv.setUint32(0, W);
  hv.setUint32(4, H);
  header[8] = 8; // bit depth
  header[9] = 6; // RGBA

  const parts = [
    new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk('IHDR', header),
    chunk('IDAT', deflate(raw)),
    chunk('IEND', new Uint8Array(0)),
  ];
  const out = new Uint8Array(parts.reduce((n, p) => n + p.length, 0));
  let o = 0;
  parts.forEach((p) => {
    out.set(p, o);
    o += p.length;
  });
  return out;
}

export function spriteToPng(
  palette: Record<string, string>,
  rows: string[],
  scale = defaultScale(rows),
  deflate?: Deflate
): Uint8Array {
  const w = Math.max(...rows.map((r) => r.length));
  return encodePng(
    w * scale,
    rows.length * scale,
    (x, y) => hexToRgba(palette[rows[Math.floor(y / scale)][Math.floor(x / scale)] ?? '.']),
    deflate
  );
}

/**
 * A sprite centered on a solid background, as used for the app icons and the link preview.
 * `scale` is the size of one sprite pixel; the sprite is centered in a width×height canvas.
 */
export function spriteOnBackground(
  palette: Record<string, string>,
  rows: string[],
  width: number,
  height: number,
  scale: number,
  background: string,
  deflate?: Deflate
): Uint8Array {
  const w = Math.max(...rows.map((r) => r.length));
  const ox = Math.floor((width - w * scale) / 2);
  const oy = Math.floor((height - rows.length * scale) / 2);
  const bg = hexToRgba(background);
  return encodePng(width, height, (x, y) => {
    const sx = Math.floor((x - ox) / scale);
    const sy = Math.floor((y - oy) / scale);
    if (x < ox || y < oy || sy >= rows.length || sx >= w) return bg;
    const c = hexToRgba(palette[rows[sy][sx] ?? '.']);
    return c[3] ? c : bg;
  }, deflate);
}

/** The sprite as an SVG with one path per color, crisp at any size */
export function spriteToSvg(palette: Record<string, string>, rows: string[]): string {
  const w = Math.max(...rows.map((r) => r.length));
  const paths = Object.entries(palette)
    .map(([key, hex]) => {
      const d = rows
        .flatMap((row, y) => [...row].map((c, x) => (c === key ? `M${x},${y}h1v1h-1z` : '')))
        .join('');
      return d ? `  <path fill="${hex}" d="${d}"/>` : '';
    })
    .filter(Boolean);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${rows.length}" shape-rendering="crispEdges">\n${paths.join('\n')}\n</svg>\n`;
}

/** An .ico that holds PNG images (supported by every current browser) */
export function pngsToIco(images: { size: number; png: Uint8Array }[]): Uint8Array {
  const headerSize = 6 + images.length * 16;
  const total = headerSize + images.reduce((n, i) => n + i.png.length, 0);
  const out = new Uint8Array(total);
  const v = new DataView(out.buffer);
  v.setUint16(2, 1, true); // type: icon
  v.setUint16(4, images.length, true);
  let offset = headerSize;
  images.forEach((img, i) => {
    const e = 6 + i * 16;
    out[e] = img.size >= 256 ? 0 : img.size;
    out[e + 1] = img.size >= 256 ? 0 : img.size;
    v.setUint16(e + 4, 1, true); // color planes
    v.setUint16(e + 6, 32, true); // bits per pixel
    v.setUint32(e + 8, img.png.length, true);
    v.setUint32(e + 12, offset, true);
    out.set(img.png, offset);
    offset += img.png.length;
  });
  return out;
}

/** Where a sprite's pictures live: sprites/<group>/<id>.png is the original, and every save adds a dated copy */
export function versionPaths(group: string, id: string, date: Date): { original: string; version: string } {
  const pad = (n: number) => String(n).padStart(2, '0');
  const stamp = `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}_${pad(date.getHours())}${pad(date.getMinutes())}${pad(date.getSeconds())}`;
  return { original: `sprites/${group}/${id}.png`, version: `sprites/${group}/${id}.${stamp}.png` };
}
