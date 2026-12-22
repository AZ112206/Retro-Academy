// fixtures/students.mjs — deterministic student-shaped fixtures for tests.
// Mirrors services/studentGenerator.js output (no UUID randomness in tests).

const fixture = (index, name, trait, behavior) => ({
  id: `fixture_student_${index}`,
  name,
  trait,
  bio: `${name} is a ${trait}.`,
  grades: 50 + (index * 5) % 50,
  behavior,
  attendance: 80,
  appearance: {
    hairStyle: 'Buzzcut',
    hairColor: 'Jet Black',
    clothing: 'Plain Turtleneck Sweater',
    accessory: 'None',
    expression: 'Slightly Bored'
  }
});

export const SPECIAL_STUDENTS = [
  fixture(0, 'Ada Vance', 'Overachiever', 95),
  fixture(1, 'Bo Renner', 'Slacker', 40),
  fixture(2, 'Cyrus Vane', 'Class Clown', 45),
  fixture(3, 'Della Marsh', 'Anxious Prodigy', 80),
  fixture(4, 'Enzo Pike', 'Rebel', 35),
  fixture(5, 'Farah Lund', 'Overachiever', 90),
  fixture(6, 'Gus Hobbs', 'Slacker', 42),
  fixture(7, 'Hana Pratt', 'Class Clown', 50),
  fixture(8, 'Ivan Kerr', 'Rebel', 38),
  fixture(9, 'June Sato', 'Anxious Prodigy', 78),
  fixture(10, 'Kip Dooley', 'Slacker', 30),
  fixture(11, 'Lena Frost', 'Overachiever', 92)
];
