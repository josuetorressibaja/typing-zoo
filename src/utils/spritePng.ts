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

export function spriteToPng(palette: Record<string, string>, rows: string[], scale = defaultScale(rows)): Uint8Array {
  const w = Math.max(...rows.map((r) => r.length));
  const h = rows.length;
  const W = w * scale;
  const H = h * scale;

  const rgba = (key: string): [number, number, number, number] => {
    const hex = palette[key];
    if (!hex || !/^#[0-9a-fA-F]{6}$/.test(hex)) return [0, 0, 0, 0];
    const n = parseInt(hex.slice(1), 16);
    return [n >> 16, (n >> 8) & 0xff, n & 0xff, 255];
  };

  // Each scanline starts with filter type 0 (none)
  const raw = new Uint8Array(H * (1 + W * 4));
  for (let y = 0; y < H; y++) {
    const line = y * (1 + W * 4);
    const row = rows[Math.floor(y / scale)];
    for (let x = 0; x < W; x++) {
      raw.set(rgba(row[Math.floor(x / scale)] ?? '.'), line + 1 + x * 4);
    }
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
    chunk('IDAT', zlibStored(raw)),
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

/** Where a sprite's pictures live: sprites/<group>/<id>.png is the original, and every save adds a dated copy */
export function versionPaths(group: string, id: string, date: Date): { original: string; version: string } {
  const pad = (n: number) => String(n).padStart(2, '0');
  const stamp = `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}_${pad(date.getHours())}${pad(date.getMinutes())}${pad(date.getSeconds())}`;
  return { original: `sprites/${group}/${id}.png`, version: `sprites/${group}/${id}.${stamp}.png` };
}
