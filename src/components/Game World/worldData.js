// Floor-plan geometry matched to the left-target elementary silhouette.
// Grid in tile units. Halls/rooms share the same tan fill in the renderer.

export const GRID = { w: 70, h: 86 };

export const HALLS = [
  // North corridor under the top classroom band (inset; courtyard opens below)
  { x: 16, y: 9, w: 54, h: 3 },
  // Main east-west corridor
  { x: 0, y: 30, w: 70, h: 4 },
  // Left wing double-loaded hallway
  { x: 18, y: 18, w: 3, h: 68 },
  // Right wing hallway (upper only — ends at main corridor)
  { x: 57, y: 9, w: 3, h: 25 },
];

export const ROOMS = [
  // ===== NORTH BAND (inset from far left) =====
  { x: 16, y: 0, w: 14, h: 9, type: 'room', wing: 'kindergarten', label: 'K-Pod A' },
  { x: 30, y: 0, w: 14, h: 9, type: 'room', wing: 'kindergarten', label: 'K-Pod B' },
  { x: 44, y: 0, w: 13, h: 9, type: 'room', wing: 'kindergarten', label: 'K-Pod C' },
  // Art spans full right-wing width at the top (no hall gap above y=9)
  { x: 57, y: 0, w: 13, h: 9, type: 'room', wing: 'right', label: 'Art Room' },

  // Top-band restroom cutouts
  { x: 26, y: 6, w: 3, h: 3, type: 'utility', wing: 'kindergarten', restroom: 'k-toilet-a-right' },
  { x: 40, y: 6, w: 3, h: 3, type: 'utility', wing: 'kindergarten', restroom: 'k-toilet-b-right' },
  { x: 44, y: 6, w: 3, h: 3, type: 'utility', wing: 'kindergarten', restroom: 'k-toilet-c-left' },

  // ===== RIGHT WING (upper only — beside open courtyard) =====
  { x: 60, y: 12, w: 10, h: 9, type: 'room', wing: 'right', label: 'Grade 1 Room A' },
  { x: 60, y: 21, w: 10, h: 9, type: 'room', wing: 'right', label: 'Grade 1 Room B' },

  // ===== LEFT WING outer (6) =====
  { x: 0, y: 18, w: 18, h: 12, type: 'room', wing: 'left-outer', label: 'Science Lab 1' },
  { x: 0, y: 34, w: 18, h: 10, type: 'room', wing: 'left-outer', label: 'Science Lab 2' },
  { x: 0, y: 44, w: 18, h: 10, type: 'room', wing: 'left-outer', label: 'Science Lab 3' },
  { x: 0, y: 54, w: 18, h: 10, type: 'room', wing: 'left-outer', label: 'Science Lab 4' },
  { x: 0, y: 64, w: 18, h: 11, type: 'room', wing: 'left-outer', label: 'Science Lab 5' },
  { x: 0, y: 75, w: 18, h: 11, type: 'room', wing: 'left-outer', label: 'Science Lab 6' },

  // ===== LEFT WING inner (5) =====
  { x: 21, y: 18, w: 17, h: 12, type: 'room', wing: 'left-inner', label: 'Grade 5 Room' },
  { x: 21, y: 34, w: 17, h: 10, type: 'room', wing: 'left-inner', label: 'Grade 4 Room A' },
  { x: 21, y: 44, w: 17, h: 10, type: 'room', wing: 'left-inner', label: 'Grade 4 Room B' },
  { x: 21, y: 54, w: 17, h: 10, type: 'room', wing: 'left-inner', label: 'Grade 3 Room A' },
  { x: 21, y: 64, w: 17, h: 22, type: 'room', wing: 'left-inner', label: 'Grade 3 Room B' },

  // ===== ADMIN ROW under main corridor (right of left wing, fills through y=43) =====
  { x: 38, y: 34, w: 3, h: 10, type: 'room', restroom: 'boys', label: 'Boys WC' },
  { x: 41, y: 34, w: 3, h: 10, type: 'room', restroom: 'girls', label: 'Girls WC' },
  { x: 44, y: 34, w: 5, h: 10, type: 'room', wing: 'admin', label: 'Principal' },
  { x: 49, y: 34, w: 5, h: 10, type: 'room', wing: 'admin', label: 'Asst Principal' },
  { x: 54, y: 34, w: 5, h: 10, type: 'room', wing: 'admin', label: 'Main Office' },
  { x: 59, y: 34, w: 5, h: 10, type: 'room', wing: 'admin', label: 'Counselor' },
  { x: 64, y: 34, w: 6, h: 10, type: 'room', wing: 'admin', label: 'Staff Lounge' },
];

export const DOORS = [
  // Top band -> north corridor
  { x: 22, y: 8, dir: 'S', len: 2 },
  { x: 36, y: 8, dir: 'S', len: 2 },
  { x: 50, y: 8, dir: 'S', len: 2 },
  { x: 62, y: 8, dir: 'S', len: 2 },

  // Kindergarten ensuite toilets <-> classroom
  { x: 25, y: 7, dir: 'E', len: 1 },
  { x: 39, y: 7, dir: 'E', len: 1 },
  { x: 46, y: 7, dir: 'E', len: 1 },

  // Right wing -> right hallway
  { x: 59, y: 15, dir: 'E', len: 2 },
  { x: 59, y: 24, dir: 'E', len: 2 },

  // Left outer -> left hallway
  { x: 17, y: 23, dir: 'E', len: 2 },
  { x: 17, y: 38, dir: 'E', len: 2 },
  { x: 17, y: 48, dir: 'E', len: 2 },
  { x: 17, y: 58, dir: 'E', len: 2 },
  { x: 17, y: 68, dir: 'E', len: 2 },
  { x: 17, y: 79, dir: 'E', len: 2 },

  // Left inner -> left hallway
  { x: 20, y: 23, dir: 'E', len: 2 },
  { x: 20, y: 38, dir: 'E', len: 2 },
  { x: 20, y: 48, dir: 'E', len: 2 },
  { x: 20, y: 58, dir: 'E', len: 2 },
  { x: 20, y: 72, dir: 'E', len: 2 },

  // Admin / WC -> main corridor
  { x: 38, y: 33, dir: 'S', len: 2 },
  { x: 41, y: 33, dir: 'S', len: 2 },
  { x: 45, y: 33, dir: 'S', len: 2 },
  { x: 50, y: 33, dir: 'S', len: 2 },
  { x: 55, y: 33, dir: 'S', len: 2 },
  { x: 60, y: 33, dir: 'S', len: 2 },
  { x: 65, y: 33, dir: 'S', len: 2 },
];

export const SCHOOL_ZONES = {};
export const BLUEPRINT_AREAS = ROOMS;
export const BLUEPRINT_GRID = GRID;
export const BLUEPRINT_PARTITIONS = [];
