import fs from 'fs';
import zlib from 'zlib';
import { pathToFileURL } from 'url';

function decodePNG(buf) {
  let w, h, colorType;
  const idat = [];
  let off = 8;
  while (off < buf.length) {
    const len = buf.readUInt32BE(off); off += 4;
    const type = buf.toString('ascii', off, off + 4); off += 4;
    const data = buf.subarray(off, off + len); off += len; off += 4;
    if (type === 'IHDR') {
      w = data.readUInt32BE(0);
      h = data.readUInt32BE(4);
      colorType = data[9];
    }
    if (type === 'IDAT') idat.push(data);
    if (type === 'IEND') break;
  }
  const raw = zlib.inflateSync(Buffer.concat(idat));
  const bpp = ({ 0: 1, 2: 3, 3: 1, 4: 2, 6: 4 })[colorType] || 4;
  const stride = w * bpp;
  const rgba = Buffer.alloc(w * h * 4);
  let p = 0;
  let prev = Buffer.alloc(stride);
  for (let y = 0; y < h; y++) {
    const filter = raw[p++];
    const row = Buffer.alloc(stride);
    for (let i = 0; i < stride; i++) {
      const x = raw[p + i];
      let a = 0;
      if (filter === 1) a = i >= bpp ? row[i - bpp] : 0;
      else if (filter === 2) a = prev[i];
      else if (filter === 3) a = Math.floor(((i >= bpp ? row[i - bpp] : 0) + prev[i]) / 2);
      else if (filter === 4) {
        const A = i >= bpp ? row[i - bpp] : 0;
        const B = prev[i];
        const C = i >= bpp ? prev[i - bpp] : 0;
        const p0 = A + B - C;
        const pa = Math.abs(p0 - A);
        const pb = Math.abs(p0 - B);
        const pc = Math.abs(p0 - C);
        a = pa <= pb && pa <= pc ? A : pb <= pc ? B : C;
      }
      row[i] = (x + a) & 255;
    }
    p += stride;
    for (let x = 0; x < w; x++) {
      const si = x * bpp;
      const di = (y * w + x) * 4;
      if (bpp >= 3) {
        rgba[di] = row[si];
        rgba[di + 1] = row[si + 1];
        rgba[di + 2] = row[si + 2];
        rgba[di + 3] = bpp === 4 ? row[si + 3] : 255;
      } else {
        rgba[di] = rgba[di + 1] = rgba[di + 2] = row[si];
        rgba[di + 3] = 255;
      }
    }
    prev = row;
  }
  return { w, h, rgba };
}

function cropHalf(img, which) {
  const hw = Math.floor(img.w / 2);
  const x0 = which === 'L' ? 0 : hw;
  const out = Buffer.alloc(hw * img.h * 4);
  for (let y = 0; y < img.h; y++) {
    for (let x = 0; x < hw; x++) {
      const si = (y * img.w + x0 + x) * 4;
      const di = (y * hw + x) * 4;
      out[di] = img.rgba[si];
      out[di + 1] = img.rgba[si + 1];
      out[di + 2] = img.rgba[si + 2];
      out[di + 3] = img.rgba[si + 3];
    }
  }
  return { w: hw, h: img.h, rgba: out };
}

const isTan = (r, g, b) => r > 175 && g > 165 && b > 120 && b < 210 && r + g > b * 2;
const isWall = (r, g, b) => r < 70 && g < 70 && b < 70;
const isBuilt = (r, g, b) => isTan(r, g, b) || isWall(r, g, b);

function tightBBox(img) {
  const colCount = new Array(img.w).fill(0);
  const rowCount = new Array(img.h).fill(0);
  for (let y = 0; y < img.h; y++) {
    for (let x = 0; x < img.w; x++) {
      const i = (y * img.w + x) * 4;
      if (isBuilt(img.rgba[i], img.rgba[i + 1], img.rgba[i + 2])) {
        colCount[x]++;
        rowCount[y]++;
      }
    }
  }
  const thrC = img.h * 0.02;
  const thrR = img.w * 0.02;
  let minX = 0, maxX = img.w - 1, minY = 0, maxY = img.h - 1;
  while (minX < img.w && colCount[minX] < thrC) minX++;
  while (maxX > 0 && colCount[maxX] < thrC) maxX--;
  while (minY < img.h && rowCount[minY] < thrR) minY++;
  while (maxY > 0 && rowCount[maxY] < thrR) maxY--;
  return { minX, minY, maxX, maxY };
}

function sampleOcc(img, bbox, GW, GH) {
  const occ = new Uint8Array(GW * GH);
  const bw = bbox.maxX - bbox.minX + 1;
  const bh = bbox.maxY - bbox.minY + 1;
  for (let gy = 0; gy < GH; gy++) {
    for (let gx = 0; gx < GW; gx++) {
      const x0 = bbox.minX + Math.floor((gx * bw) / GW);
      const x1 = bbox.minX + Math.floor(((gx + 1) * bw) / GW);
      const y0 = bbox.minY + Math.floor((gy * bh) / GH);
      const y1 = bbox.minY + Math.floor(((gy + 1) * bh) / GH);
      let hit = 0, n = 0;
      for (let y = y0; y < y1; y++) {
        for (let x = x0; x < x1; x++) {
          const i = (y * img.w + x) * 4;
          n++;
          if (isBuilt(img.rgba[i], img.rgba[i + 1], img.rgba[i + 2])) hit++;
        }
      }
      occ[gy * GW + gx] = hit > n * 0.3 ? 1 : 0;
    }
  }
  return occ;
}

const mod = await import(
  pathToFileURL('src/components/Game World/worldData.js').href + '?t=' + Date.now()
);
const { GRID, HALLS, ROOMS } = mod;
const GW = GRID.w;
const GH = GRID.h;

const ours = new Uint8Array(GW * GH);
const stamp = (r) => {
  for (let y = r.y; y < r.y + r.h; y++) {
    for (let x = r.x; x < r.x + r.w; x++) {
      if (x >= 0 && x < GW && y >= 0 && y < GH) ours[y * GW + x] = 1;
    }
  }
};
HALLS.forEach(stamp);
ROOMS.forEach(stamp);

const full = decodePNG(fs.readFileSync('tmp-map-compare/user-left-121508.png'));
const left = cropHalf(full, 'L');
const bbox = tightBBox(left);
const target = sampleOcc(left, bbox, GW, GH);

let match = 0, total = 0, tp = 0, fp = 0, fn = 0;
for (let i = 0; i < GW * GH; i++) {
  total++;
  if (ours[i] === target[i]) match++;
  if (ours[i] && target[i]) tp++;
  if (ours[i] && !target[i]) fp++;
  if (!ours[i] && target[i]) fn++;
}
const precision = tp / (tp + fp || 1);
const recall = tp / (tp + fn || 1);
const f1 = (2 * precision * recall) / (precision + recall || 1);
console.log({
  grid: GW + 'x' + GH,
  silhouetteMatch: (match / total * 100).toFixed(1) + '%',
  precision: (precision * 100).toFixed(1) + '%',
  recall: (recall * 100).toFixed(1) + '%',
  f1: (f1 * 100).toFixed(1) + '%',
  tp, fp, fn,
});

// Print diff every 2 rows: T=target only, O=ours only, B=both, .=neither
for (let gy = 0; gy < GH; gy += 2) {
  let line = String(gy).padStart(2) + ' ';
  for (let gx = 0; gx < GW; gx++) {
    const t = target[gy * GW + gx];
    const o = ours[gy * GW + gx];
    line += t && o ? 'B' : t ? 'T' : o ? 'O' : '.';
  }
  console.log(line);
}
