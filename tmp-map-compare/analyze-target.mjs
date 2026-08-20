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

function buildingBBox(img) {
  let minX = img.w, minY = img.h, maxX = 0, maxY = 0;
  for (let y = 0; y < img.h; y++) {
    for (let x = 0; x < img.w; x++) {
      const i = (y * img.w + x) * 4;
      if (isBuilt(img.rgba[i], img.rgba[i + 1], img.rgba[i + 2])) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }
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
      occ[gy * GW + gx] = hit > n * 0.28 ? 1 : 0;
    }
  }
  return occ;
}

function printOcc(occ, GW, GH, step = 2) {
  for (let gy = 0; gy < GH; gy += step) {
    let line = String(gy).padStart(2) + ' ';
    for (let gx = 0; gx < GW; gx++) line += occ[gy * GW + gx] ? 'X' : '.';
    console.log(line);
  }
}

const full = decodePNG(fs.readFileSync('tmp-map-compare/user-left-121508.png'));
const left = cropHalf(full, 'L');
const bbox = buildingBBox(left);
console.log('bbox', bbox, 'size', bbox.maxX - bbox.minX + 1, 'x', bbox.maxY - bbox.minY + 1);

// Prefer grid matching aspect of building
const aspect = (bbox.maxX - bbox.minX + 1) / (bbox.maxY - bbox.minY + 1);
const GH = 88;
const GW = Math.round(GH * aspect);
console.log('suggested grid', GW, 'x', GH, 'aspect', aspect.toFixed(3));

const occ = sampleOcc(left, bbox, GW, GH);
fs.writeFileSync('tmp-map-compare/new-left-occ.json', JSON.stringify({ GW, GH, bbox, occ: [...occ] }));
printOcc(occ, GW, GH, 1);

// Also dump row/col run-lengths for key bands
console.log('\\n--- row fill spans ---');
for (let gy = 0; gy < GH; gy++) {
  let spans = [], start = -1;
  for (let gx = 0; gx <= GW; gx++) {
    const on = gx < GW && occ[gy * GW + gx];
    if (on && start < 0) start = gx;
    if (!on && start >= 0) {
      spans.push([start, gx - 1]);
      start = -1;
    }
  }
  if (spans.length) console.log('y' + gy, spans.map(([a, b]) => a + '-' + b + '(' + (b - a + 1) + ')').join(' '));
}
