// studentPixelAppearance.js — STUDENTS ON THE DESKS LOOK EXACTLY LIKE THE
// SET UP DIRECTORY'S. This mirrors SchoolDirectoryStep's
// buildStudentAvatarAppearance look-for-look: the same tables (skin tone
// groups, gender-specific hair styles, wardrobe/shoe palettes), the same
// pickers, and a deterministic seeded draw per section/student so a save
// always renders the same kids with the same faces. The result is fed
// straight into PixelAvatar (size 'small', direction 'Front') — the exact
// render the School Directory uses.

function hashString(value) {
  let hash = 5381;
  const text = String(value);
  for (let index = 0; index < text.length; index += 1) {
    hash = ((hash << 5) + hash + text.charCodeAt(index)) | 0;
  }
  return hash >>> 0;
}

const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

// Deterministic seeded PRNG (mulberry-style, matching the directory's look).
function createSeededRandom(seedValue) {
  let state = seedValue || 1;
  return function random() {
    state = (state + 0x6D2B79F5) >> 0;
    let value = Math.imul(state ^ (state >>> 15), state | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

const SKIN_TONE_GROUPS = [
  ['#8B5A3C', '#6F432B', '#55301F'],
  ['#D39A73', '#B97D57', '#9A6142'],
  ['#F3D9C7', '#EBC4AF', '#D9AA8D'],
  ['#F0D2B3', '#D9B089', '#C28F69'],
  ['#D7AC7E', '#BE8C5E', '#9A6945'],
  ['#E3BF9D', '#C68F69', '#8C5D40']
];

const HAIR_STYLES_BY_GENDER = {
  Male: ['Side Part', 'Crop', 'Waves', 'Slick Back', 'Fade'],
  Female: ['Long Straight', 'Curly Long', 'Ponytail', 'Bun', 'Braids']
};

const HAIR_COLORS = ['#20140F', '#4A3728', '#6D4C41', '#8E6B3F', '#0A0A0A'];
const FACE_SHAPES = ['Oval', 'Round', 'Square', 'Heart'];
const EYE_SHAPES = ['Focused', 'Round', 'Narrow', 'Soft'];
const BROW_STYLES = ['Straight', 'Arched', 'Soft', 'Bold'];
const NOSE_SHAPES = ['Short', 'Straight', 'Wide', 'Sharp'];
const MOUTH_STYLES = ['Calm', 'Smile', 'Smirk', 'Focused'];
const EYE_COLORS = ['#201A17', '#4B3428', '#2A5B8A', '#3A7D44', '#6B6F72'];
const LIP_COLORS = ['#542423', '#8B3A62', '#B85C7D', '#D8788A'];
const WARDROBE_COLORS = ['#1F3A5F', '#2D6A4F', '#7A3E2B', '#5B3F8C', '#6E4B2A', '#3C3C3C', '#9A2D2D', '#E8E1D4'];
const SHOE_COLORS = ['#111111', '#3C3C3C', '#5B3F2A', '#E8E1D4', '#7F8C8D'];

/**
 * Pixel-appearance for one student. seedKey identifies the roster/section,
 * studentIndex its seat — the same save always draws the same kid.
 */
export function buildStudentPixelAppearance(seedKey, studentIndex) {
  const seed = hashString(`${seedKey}|student|${studentIndex}`);
  const random = createSeededRandom(seed);
  const gender = random() > 0.5 ? 'Male' : 'Female';
  const pickFrom = (items) => items[Math.floor(random() * items.length)] || items[0];
  const skinTone = pickFrom(pickFrom(SKIN_TONE_GROUPS));

  return {
    gender,
    hairStyle: pickFrom(HAIR_STYLES_BY_GENDER[gender]),
    hairColor: pickFrom(HAIR_COLORS),
    skinTone,
    faceShape: pickFrom(FACE_SHAPES),
    eyeShape: pickFrom(EYE_SHAPES),
    eyeColor: pickFrom(EYE_COLORS),
    browStyle: pickFrom(BROW_STYLES),
    noseShape: pickFrom(NOSE_SHAPES),
    mouthStyle: pickFrom(MOUTH_STYLES),
    lipColor: pickFrom(LIP_COLORS),
    topColor: pickFrom(WARDROBE_COLORS),
    bottomColor: pickFrom(WARDROBE_COLORS),
    shoeColor: pickFrom(SHOE_COLORS)
  };
}
