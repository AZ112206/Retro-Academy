import fs from 'fs';
import path from 'path';
import { pathToFileURL } from 'url';
import zlib from 'zlib';
import { createRequire } from 'module';

// --- PNG decode (minimal) via raw pixel extraction using System not available;
// instead re-render from worldData and compare ASCII occupancy to a precomputed target mask.

const mod = await import(
  pathToFileURL(path.resolve('src/components/Game World/worldData.js')).href + '?t=' + Date.now()
);
const { GRID, HALLS, ROOMS, DOORS } = mod;
const GW = GRID.w;
const GH = GRID.h;

// Build occupancy map
const occ = Array.from({ length: GH }, () => Array(GW).fill(0));
const stamp = (r, v = 1) => {
  for (let y = r.y; y < r.y + r.h; y++) {
    for (let x = r.x; x < r.x + r.w; x++) {
      if (x >= 0 && x < GW && y >= 0 && y < GH) occ[y][x] = v;
    }
  }
};
HALLS.forEach((h) => stamp(h, 1));
ROOMS.forEach((r) => stamp(r, 1));

// Print ASCII
console.log('GRID', GW, 'x', GH);
for (let y = 0; y < GH; y += 2) {
  let line = String(y).padStart(2, '0') + '|';
  for (let x = 0; x < GW; x += 2) line += occ[y][x] ? '#' : '.';
  console.log(line);
}

// Render PNG (same as render-map.mjs)
const TYPE = { room: 1, hall: 2, cafeteria: 3, utility: 4, courtyard: 5 };
const idMap = new Int16Array(GW * GH).fill(-1);
const typeMap = new Uint8Array(GW * GH);
const stampId = (r, id, type) => {
  const t = TYPE[type] || 1;
  for (let y = r.y; y < r.y + r.h; y++) {
    for (let x = r.x; x < r.x + r.w; x++) {
      if (x >= 0 && x < GW && y >= 0 && y < GH) {
        idMap[y * GW + x] = id;
        typeMap[y * GW + x] = t;
      }
    }
  }
};
HALLS.forEach((h) => stampId(h, 0, 'hall'));
ROOMS.forEach((r, i) => stampId(r, i + 1, r.type));
const doorSet = new Set();
DOORS.forEach((d) => {
  for (let i = 0; i < (d.len || 1); i++) {
    doorSet.add(d.dir === 'S' ? `${d.x + i},${d.y},S` : `${d.x},${d.y + i},E`);
  }
});

const tile = 10;
const W = GW * tile + 40;
const H = GH * tile + 40;
const ox = 20;
const oy = 20;
const rgba = Buffer.alloc(W * H * 4);
const set = (x, y, r, g, b) => {
  if (x < 0 || y < 0 || x >= W || y >= H) return;
  const i = (y * W + x) * 4;
  rgba[i] = r;
  rgba[i + 1] = g;
  rgba[i + 2] = b;
  rgba[i + 3] = 255;
};
const fill = (x, y, w, h, r, g, b) => {
  for (let yy = y; yy < y + h; yy++) for (let xx = x; xx < x + w; xx++) set(xx, yy, r, g, b);
};
fill(0, 0, W, H, 227, 235, 241);
const idAt = (x, y) => (x < 0 || y < 0 || x >= GW || y >= GH ? -1 : idMap[y * GW + x]);
for (let gy = 0; gy < GH; gy++) {
  for (let gx = 0; gx < GW; gx++) {
    const id = idAt(gx, gy);
    if (id < 0) continue;
    const t = typeMap[gy * GW + gx];
    const col = t === 5 ? [233, 240, 245] : [217, 209, 167];
    fill(ox + gx * tile, oy + gy * tile, tile, tile, ...col);
  }
}
const wt = 3;
const wtE = 5;
for (let gy = 0; gy < GH; gy++) {
  for (let gx = 0; gx < GW; gx++) {
    const id = idAt(gx, gy);
    if (id < 0) continue;
    const px = ox + gx * tile;
    const py = oy + gy * tile;
    const nN = idAt(gx, gy - 1);
    const nS = idAt(gx, gy + 1);
    const nW = idAt(gx - 1, gy);
    const nE = idAt(gx + 1, gy);
    if (nN !== id) {
      if (nN < 0) fill(px, py, tile, wtE, 27, 27, 27);
      else if (!doorSet.has(`${gx},${gy - 1},S`)) fill(px, py, tile, wt, 27, 27, 27);
    }
    if (nS !== id) {
      if (nS < 0) fill(px, py + tile - wtE, tile, wtE, 27, 27, 27);
      else if (!doorSet.has(`${gx},${gy},S`)) fill(px, py + tile - wt, tile, wt, 27, 27, 27);
    }
    if (nW !== id) {
      if (nW < 0) fill(px, py, wtE, tile, 27, 27, 27);
      else if (!doorSet.has(`${gx - 1},${gy},E`)) fill(px, py, wt, tile, 27, 27, 27);
    }
    if (nE !== id) {
      if (nE < 0) fill(px + tile - wtE, py, wtE, tile, 27, 27, 27);
      else if (!doorSet.has(`${gx},${gy},E`)) fill(px + tile - wt, py, wt, tile, 27, 27, 27);
    }
  }
}

function crc32(buf) {
  let c = ~0;
  for (let i = 0; i < buf.length; i++) {
    c ^= buf[i];
    for (let k = 0; k < 8; k++) c = (c >>> 1) ^ (0xedb88320 & -(c & 1));
  }
  return ~c >>> 0;
}
function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length);
  const td = Buffer.concat([Buffer.from(type), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(td));
  return Buffer.concat([len, td, crc]);
}
const raw = Buffer.alloc((W * 4 + 1) * H);
for (let y = 0; y < H; y++) {
  raw[y * (W * 4 + 1)] = 0;
  rgba.copy(raw, y * (W * 4 + 1) + 1, y * W * 4, (y + 1) * W * 4);
}
const ihdr = Buffer.alloc(13);
ihdr.writeUInt32BE(W, 0);
ihdr.writeUInt32BE(H, 4);
ihdr[8] = 8;
ihdr[9] = 6;
const png = Buffer.concat([
  Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
  chunk('IHDR', ihdr),
  chunk('IDAT', zlib.deflateSync(raw)),
  chunk('IEND', Buffer.alloc(0)),
]);
fs.mkdirSync('tmp-map-compare', { recursive: true });
fs.writeFileSync('tmp-map-compare/render-new.png', png);
console.log('Wrote tmp-map-compare/render-new.png', `${W}x${H}`);
