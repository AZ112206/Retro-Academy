import { pathToFileURL } from 'url';

const mod = await import(
  pathToFileURL('src/components/Game World/worldData.js').href + '?t=' + Date.now()
);
const { GRID, HALLS, ROOMS, DOORS } = mod;
const GW = GRID.w;
const GH = GRID.h;
const id = new Int16Array(GW * GH).fill(-1);
const stamp = (r, i) => {
  for (let y = r.y; y < r.y + r.h; y++) {
    for (let x = r.x; x < r.x + r.w; x++) {
      if (x >= 0 && x < GW && y >= 0 && y < GH) id[y * GW + x] = i;
    }
  }
};
HALLS.forEach((h) => stamp(h, 0));
ROOMS.forEach((r, i) => stamp(r, i + 1));
const doors = new Set();
DOORS.forEach((d) => {
  for (let i = 0; i < (d.len || 1); i++) {
    doors.add(d.dir === 'S' ? `${d.x + i},${d.y},S` : `${d.x},${d.y + i},E`);
  }
});

let ok = 0;
const bad = [];
ROOMS.forEach((r, i) => {
  const rid = i + 1;
  let found = false;
  for (let y = r.y; y < r.y + r.h && !found; y++) {
    for (let x = r.x; x < r.x + r.w && !found; x++) {
      const checks = [
        [x, y - 1, `${x},${y - 1},S`],
        [x, y + 1, `${x},${y},S`],
        [x - 1, y, `${x - 1},${y},E`],
        [x + 1, y, `${x},${y},E`],
      ];
      for (const [nx, ny, key] of checks) {
        if (nx < 0 || ny < 0 || nx >= GW || ny >= GH) continue;
        if (id[ny * GW + nx] !== rid && id[ny * GW + nx] >= 0 && doors.has(key)) found = true;
      }
    }
  }
  if (found) ok++;
  else bad.push(r.label || rid);
});
console.log('rooms with doors', `${ok}/${ROOMS.length}`);
console.log('missing', bad);
