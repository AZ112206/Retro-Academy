// honors-data.mjs — Expanded Honors Physics (20 chapters, 7 units).
// The 24 sections of the legacy physics textbook are the foundation; the
// OLD helper imports their facts, vocab, and formulas verbatim (trimmed to the
// honors quotas) and adds worked examples + practice problems.
import legacy from './legacy-honors.json' with { type: 'json' };

const OLD_MAP = {};
for (const unit of legacy.units || []) {
  for (const chapter of unit.chapters || []) {
    for (const section of chapter.sections || []) OLD_MAP[section.id] = section;
  }
}

const OLD = (oldId, extra = {}) => {
  const s = OLD_MAP[oldId];
  if (!s) throw new Error(`honors: missing legacy section ${oldId}`);
  return {
    title: extra.title || s.title,
    facts: extra.facts || s.keyFacts,
    vocab: (extra.vocab ? [...s.vocab.map((v) => [v.term, v.definition]), ...extra.vocab] : s.vocab.map((v) => [v.term, v.definition])).slice(0, 10),
    formulas: (extra.formulas ? (extra.replaceFormulas ? extra.formulas : [...s.formulas.map((f) => [f.name, f.equation, f.latex, f.variables]), ...extra.formulas]) : s.formulas.map((f) => [f.name, f.equation, f.latex, f.variables])).slice(0, 7),
    figures: extra.figures || s.figureIds || [],
    examples: extra.examples || [],
    problems: extra.problems || []
  };
};
const S = (title, facts, vocab, formulas, examples, problems, figures = []) => ({
  title, facts, vocab, formulas, examples, problems, figures
});
const C = (title, sections) => ({ title, sections });

export default {
  id: 'physics-honors',
  title: 'Physics [Honors]',
  shortTitle: 'PHYSICS',
  tagline: 'Algebra, Vectors, and Real Problems: Motion, Forces, Energy, Waves, Fields & the Quantum World',
  edition: 'EXPANDED EDITION · RETRO-OS TEXTBOOK',
  gradeBand: 'High School · Honors',
  units: [
    {
      title: 'Foundations & Motion',
      summary: 'Use units, vectors, graphs, and equations to describe motion in one and two dimensions.',
      chapters: [
        C('Introduction to Physics, Units & Vectors', [
          S('Physics, Measurement & Units',
            [
              'Physics studies matter, energy, motion, and forces, and it depends on careful measurement.',
              'SI units give scientists shared standards such as the meter, kilogram, second, ampere, and kelvin.',
              'Accuracy is closeness to the true value, while precision is closeness among repeated readings.',
              'Scientific notation writes very large or very small numbers as a coefficient times a power of ten.'
            ],
            [
              ['SI unit', 'A standard measurement unit used in science, such as the meter or kilogram.'],
              ['Accuracy', 'How close a measurement is to the true value.'],
              ['Precision', 'How close repeated measurements are to each other.'],
              ['Scientific notation', 'A compact way to write numbers using a power of ten.'],
              ['Independent variable', 'The quantity changed or controlled in an experiment.'],
              ['Dependent variable', 'The quantity measured as the outcome in an experiment.'],
              ['Control variable', 'A quantity kept constant so it does not affect the result.'],
              ['Significant figures', 'The digits in a measurement that carry meaningful precision.']
            ],
            [
              ['Density', 'D = m ÷ V', 'D = \\dfrac{m}{V}', 'D = density (kg/m³), m = mass (kg), V = volume (m³)'],
              ['Percent Error', 'percent error = (|measured − accepted| ÷ accepted) × 100%', '\\text{percent error} = \\dfrac{|\\text{measured} - \\text{accepted}|}{\\text{accepted}} \\times 100\\%', 'measured = experimental value, accepted = known value']
            ],
            [
              ['Density of a Metal Sample', 'A metal block has a mass of 540 g and a volume of 200 cm³. Find its density.', ['Use D = m ÷ V.', 'Divide: 540 g ÷ 200 cm³ = 2.7 g/cm³.'], '2.7 g/cm³']
            ],
            [
              ['easy', 'multiple_choice', 'Which SI unit measures electric current?', ['A) Volt', 'B) Ohm', 'C) Ampere', 'D) Watt'], 'C) Ampere', 'The ampere (A) is the SI unit of current.'],
              ['medium', 'calculation', 'A student measures a length as 19.6 cm; the accepted value is 20.0 cm. Find the percent error.', null, '2.0%', 'Percent error = (|19.6 − 20.0| ÷ 20.0) × 100 = 2.0%.'],
              ['easy', 'short_answer', 'What is the difference between accuracy and precision?', null, 'Accuracy is closeness to the true value; precision is closeness between repeated readings.', 'Accuracy compares a reading to the accepted value; precision compares repeated readings to each other.']
            ],
            []
          ),
          OLD('sec-2-1', {
            vocab: [
              ['Vector resolution', 'Breaking a vector into perpendicular components.']
            ],
            examples: [
              ['Resolve a Force Vector', 'A 50 N force points at 37° above the horizontal. Find its horizontal and vertical components.', ['Horizontal: Fx = F cos θ = 50 cos 37° ≈ 39.9 N.', 'Vertical: Fy = F sin θ = 50 sin 37° ≈ 30.1 N.'], 'Fx ≈ 39.9 N, Fy ≈ 30.1 N']
            ],
            problems: [
              ['easy', 'multiple_choice', 'Which quantity is a vector?', ['A) Mass', 'B) Speed', 'C) Displacement', 'D) Temperature'], 'C) Displacement', 'Displacement has both magnitude and direction.'],
              ['medium', 'calculation', 'A 20 m displacement points 30° above the horizontal. Find its x and y components.', null, 'x ≈ 17.3 m, y = 10 m', 'x = 20 cos 30° ≈ 17.3 m; y = 20 sin 30° = 10 m.'],
              ['medium', 'short_answer', 'How do you add two perpendicular vectors?', null, 'Use the Pythagorean theorem for the magnitude and find direction with tan θ = opposite ÷ adjacent.', 'Perpendicular vectors form a right triangle, so magnitude is the hypotenuse.']
            ]
          })
        ]),
        C('Motion in One Dimension', [
          OLD('sec-1-1', {
            vocab: [
              ['Constant velocity', 'Motion at an unchanging speed in a straight line.'],
              ['Initial velocity', 'The velocity of an object at the start of a time interval.'],
              ['Final velocity', 'The velocity of an object at the end of a time interval.']
            ],
            examples: [
              ['Average Speed vs. Velocity', 'A cyclist rides 120 m east in 20 s, then 40 m west in 10 s. Find average speed and average displacement velocity.', ['Distance = 160 m; speed = 160 ÷ 30 ≈ 5.3 m/s.', 'Displacement = 120 − 40 = 80 m east; velocity = 80 ÷ 30 ≈ 2.7 m/s east.'], 'Speed ≈ 5.3 m/s; velocity ≈ 2.7 m/s east']
            ],
            problems: [
              ['easy', 'multiple_choice', 'A car returns to its starting point after a trip. What is its displacement?', ['A) Equal to the distance', 'B) Zero', 'C) Half the distance', 'D) Always positive'], 'B) Zero', 'Start and finish are the same point, so displacement is zero.'],
              ['medium', 'calculation', 'A train travels 180 km north in 2.5 h. Find its average velocity.', null, '72 km/h north', 'v = Δx ÷ Δt = 180 km ÷ 2.5 h = 72 km/h north.'],
              ['medium', 'short_answer', 'Can speed be positive while velocity is negative? Explain.', null, 'Yes. Speed is the size of velocity, and a negative sign shows the opposite direction.', 'Velocity includes direction; speed is only its magnitude.']
            ]
          }),
          S('Motion Graphs & Kinematic Equations',
            [
              'The slope of a position–time graph equals velocity, and the slope of a velocity–time graph equals acceleration.',
              'The area under a velocity–time graph equals displacement.',
              'For constant acceleration, the kinematic equations connect initial velocity, final velocity, acceleration, time, and displacement.',
              'A curved position–time graph means acceleration is present because the slope is changing.'
            ],
            [
              ['Velocity–time graph', 'A graph whose slope is acceleration and whose area is displacement.'],
              ['Area under the curve', 'The region between a graph line and the time axis; on a v–t graph it equals displacement.'],
              ['Kinematic equation', 'An equation that relates motion quantities when acceleration is constant.'],
              ['Constant acceleration', 'Acceleration that does not change in size or direction.']
            ],
            [
              ['Kinematic Equation 1 — Velocity–Time', 'v = v₀ + a × t', 'v = v_0 + a t', 'v = final velocity (m/s), v₀ = initial velocity (m/s), a = acceleration (m/s²), t = time (s)', 'form-phys-2-2-kinematic-1'],
              ['Kinematic Equation 2 — Displacement–Time', 'Δx = v₀ × t + ½ × a × t²', '\\Delta x = v_0 t + \\tfrac{1}{2} a t^2', 'Δx = displacement (m), v₀ = initial velocity (m/s), a = acceleration (m/s²), t = time (s)', 'form-phys-2-2-kinematic-2'],
              ['Kinematic Equation 3 — Time-Free Velocity', 'v² = v₀² + 2 × a × Δx', 'v^2 = v_0^2 + 2 a \\Delta x', 'v = final velocity (m/s), v₀ = initial velocity (m/s), a = acceleration (m/s²), Δx = displacement (m)', 'form-phys-2-2-kinematic-3'],
              ['Kinematic Equation 4 — Average Velocity', 'v_avg = (v₀ + v) ÷ 2', 'v_{\\text{avg}} = \\dfrac{v_0 + v}{2}', 'v_avg = average velocity (m/s), v₀ = initial velocity (m/s), v = final velocity (m/s)', 'form-phys-2-2-kinematic-4']
            ],
            [
              ['Displacement From a Velocity Graph', 'A cart starts at 4 m/s and speeds up steadily to 12 m/s in 5 s. Find its displacement.', ['Use the trapezoid area: average velocity = (4 + 12) ÷ 2 = 8 m/s.', 'Δx = 8 m/s × 5 s = 40 m.'], '40 m']
            ],
            [
              ['easy', 'multiple_choice', 'What does the slope of a position–time graph give?', ['A) Acceleration', 'B) Velocity', 'C) Mass', 'D) Force'], 'B) Velocity', 'Slope = rise ÷ run = displacement ÷ time = velocity.'],
              ['medium', 'calculation', 'A car moving at 5 m/s accelerates at 2 m/s² for 4 s. Find its final velocity and displacement.', null, 'v = 13 m/s; Δx = 36 m', 'v = 5 + 2(4) = 13 m/s; Δx = 5(4) + ½(2)(16) = 36 m.'],
              ['hard', 'short_answer', 'How can a velocity–time graph show negative acceleration?', null, 'The line slopes downward, meaning velocity decreases as time passes.', 'A negative slope on a v–t graph is negative acceleration.']
            ],
            ['velocity-time-graph']
          )
        ]),
        C('Acceleration & Free Fall', [
          OLD('sec-1-2', {
            vocab: [
              ['Kinematic equations', 'Equations relating displacement, velocity, acceleration, and time for constant acceleration.']
            ],
            replaceFormulas: true,
            formulas: [
              ['Kinematic Equation 1 — Velocity–Time', 'v = v₀ + a × t', 'v = v_0 + a t', 'v = final velocity (m/s), v₀ = initial velocity (m/s), a = acceleration (m/s²), t = time (s)', 'form-phys-3-1-kinematic-1'],
              ['Kinematic Equation 2 — Displacement–Time', 'Δx = v₀ × t + ½ × a × t²', '\\Delta x = v_0 t + \\tfrac{1}{2} a t^2', 'Δx = displacement (m), v₀ = initial velocity (m/s), a = acceleration (m/s²), t = time (s)', 'form-phys-3-1-kinematic-2'],
              ['Kinematic Equation 3 — Time-Free Velocity', 'v² = v₀² + 2 × a × Δx', 'v^2 = v_0^2 + 2 a \\Delta x', 'v = final velocity (m/s), v₀ = initial velocity (m/s), a = acceleration (m/s²), Δx = displacement (m)', 'form-phys-3-1-kinematic-3'],
              ['Kinematic Equation 4 — Average Velocity', 'Δx = ((v₀ + v) ÷ 2) × t', '\\Delta x = \\left(\\dfrac{v_0 + v}{2}\\right) t', 'Δx = displacement (m), v₀ = initial velocity (m/s), v = final velocity (m/s), t = time (s)', 'form-phys-3-1-kinematic-4']
            ],
            examples: [
              ['Drop From a Cliff', 'A stone is dropped from a 45 m cliff. How long does it take to hit the ground? Use g = 9.8 m/s².', ['Use Δy = ½ g t² with v₀ = 0.', 't = √(2 × 45 ÷ 9.8) = √9.18 ≈ 3.0 s.'], 'About 3.0 s']
            ],
            problems: [
              ['easy', 'multiple_choice', 'Ignoring air resistance, which object falls with acceleration g?', ['A) Only heavy objects', 'B) Only light objects', 'C) All objects', 'D) Only metal objects'], 'C) All objects', 'Free-fall acceleration is the same for all masses when air resistance is ignored.'],
              ['medium', 'calculation', 'A ball is dropped from rest and falls for 2.0 s. How far does it fall?', null, '19.6 m', 'Δy = ½ g t² = 0.5 × 9.8 × 4 = 19.6 m.'],
              ['medium', 'short_answer', 'Why do a feather and a hammer land together on the Moon?', null, 'The Moon has no air resistance, so gravity alone acts on both and gives the same acceleration.', 'Without air resistance, all objects fall with the same acceleration.']
            ]
          }),
          S('Acceleration, g & Motion Graphs',
            [
              'Acceleration is the rate at which velocity changes and is measured in m/s².',
              'Near Earth, free-fall acceleration g is about 9.8 m/s² downward.',
              'On a velocity–time graph, a straight line means constant acceleration.',
              'Terminal velocity is reached when air resistance balances weight, so acceleration becomes zero.'
            ],
            [
              ['Acceleration', 'The rate of change of velocity with time.'],
              ['Free fall', 'Motion under gravity alone with no air resistance.'],
              ['Terminal velocity', 'The constant speed reached when drag balances weight.'],
              ['Instantaneous velocity', 'The velocity of an object at one exact moment.']
            ],
            [
              ['Average Acceleration', 'a = Δv ÷ Δt', 'a = \\dfrac{\\Delta v}{\\Delta t}', 'a = acceleration (m/s²), Δv = change in velocity (m/s), Δt = time (s)'],
              ['Free-Fall Velocity', 'v = v₀ − g t', 'v = v_0 - g t', 'v = velocity (m/s), v₀ = initial upward velocity (m/s), g = 9.8 m/s², t = time (s)'],
              ['Free-Fall Height', 'Δy = v₀t − ½ g t²', '\\Delta y = v_0 t - \\tfrac{1}{2} g t^2', 'Δy = vertical displacement (m), v₀ = initial upward velocity (m/s), g = 9.8 m/s², t = time (s)']
            ],
            [
              ['Upward Throw', 'A ball is thrown upward at 19.6 m/s. Find the time to reach its highest point.', ['At the top, v = 0. Use v = v₀ − g t.', '0 = 19.6 − 9.8t, so t = 2.0 s.'], '2.0 s']
            ],
            [
              ['easy', 'multiple_choice', 'What is the acceleration of a ball at the highest point of its upward throw?', ['A) Zero always', 'B) 9.8 m/s² downward', 'C) 9.8 m/s² upward', 'D) Equal to its speed'], 'B) 9.8 m/s² downward', 'Gravity acts at all times, including at the top where velocity is briefly zero.'],
              ['medium', 'calculation', 'A car slows from 25 m/s to 10 m/s in 3.0 s. Find its acceleration.', null, '−5.0 m/s²', 'a = (10 − 25) ÷ 3.0 = −5.0 m/s².'],
              ['hard', 'short_answer', 'Explain why acceleration is zero at terminal velocity.', null, 'Weight and air resistance are equal and opposite, so net force and acceleration are zero.', 'Zero net force gives zero acceleration even though the object keeps moving.']
            ],
            ['velocity-time-graph']
          )
        ]),
        C('Motion in Two Dimensions & Projectiles', [
          OLD('sec-2-2', {
            examples: [
              ['Kicked Soccer Ball', 'A ball is kicked at 20 m/s at 30° above the horizontal. Find the horizontal speed and time of flight (cancel air resistance).', ['vx = 20 cos 30° ≈ 17.3 m/s; vy0 = 20 sin 30° = 10 m/s.', 'Flight time t = 2vy0 ÷ g = 20 ÷ 9.8 ≈ 2.04 s.'], 'vx ≈ 17.3 m/s; t ≈ 2.04 s']
            ],
            problems: [
              ['easy', 'multiple_choice', 'In projectile motion without air resistance, which component stays constant?', ['A) Vertical velocity', 'B) Horizontal velocity', 'C) Speed', 'D) Total acceleration'], 'B) Horizontal velocity', 'Gravity only acts vertically, so horizontal velocity is constant.'],
              ['medium', 'calculation', 'A ball is launched horizontally at 12 m/s from a 20 m cliff. How long is it in the air?', null, 'About 2.0 s', 't = √(2h ÷ g) = √(40 ÷ 9.8) ≈ 2.0 s.'],
              ['hard', 'short_answer', 'Why are horizontal and vertical motion analyzed separately?', null, 'They are independent: gravity changes only the vertical velocity, while horizontal velocity stays constant.', 'Perpendicular components do not affect each other.']
            ]
          }),
          S('Projectile Problem Solving & Relative Motion',
            [
              'A projectile is an object moving under gravity alone after launch.',
              'The horizontal motion has constant velocity because gravity has no horizontal component.',
              'The vertical motion has constant acceleration g downward.',
              'Relative velocity compares motion as seen from different reference frames.'
            ],
            [
              ['Projectile', 'An object launched into the air that then moves under gravity alone.'],
              ['Trajectory', 'The curved path followed by a projectile.'],
              ['Range', 'The horizontal distance a projectile travels before landing.'],
              ['Relative velocity', 'The velocity of one object measured from another moving object or frame.']
            ],
            [
              ['Horizontal Motion', 'x = vₓ t', 'x = v_x t', 'x = horizontal displacement (m), vₓ = horizontal velocity (m/s), t = time (s)'],
              ['Vertical Motion', 'y = v₀ᵧ t − ½ g t²', 'y = v_{0y} t - \\tfrac{1}{2} g t^2', 'y = vertical displacement (m), v₀ᵧ = initial vertical velocity (m/s), g = 9.8 m/s², t = time (s)'],
              ['Range on Level Ground', 'R = v₀² sin(2θ) ÷ g', 'R = \\dfrac{v_0^2 \\sin(2\\theta)}{g}', 'R = range (m), v₀ = launch speed (m/s), θ = launch angle, g = 9.8 m/s²'],
              ['Projectile Maximum Height', 'H = (v₀² × sin²θ) ÷ (2 × g)', 'H = \\dfrac{v_0^2 \\sin^2\\theta}{2g}', 'H = maximum height (m), v₀ = launch speed (m/s), θ = launch angle, g = 9.8 m/s²', 'form-phys-4-2-max-height']
            ],
            [
              ['Range of a Kicked Ball', 'A ball leaves the ground at 20 m/s at 30°. Find its range on level ground.', ['Use R = v₀² sin(2θ) ÷ g.', 'sin 60° ≈ 0.866, so R = 400(0.866) ÷ 9.8 ≈ 35.3 m.'], 'About 35.3 m']
            ],
            [
              ['easy', 'multiple_choice', 'At the top of its arc, what is the vertical velocity of a projectile?', ['A) Maximum', 'B) Zero', 'C) Equal to horizontal velocity', 'D) 9.8 m/s'], 'B) Zero', 'Vertical velocity briefly becomes zero at the highest point.'],
              ['medium', 'calculation', 'A stone is thrown horizontally at 8 m/s from a 45 m height. How far does it travel horizontally before landing?', null, 'About 24 m', 't = √(2 × 45 ÷ 9.8) ≈ 3.03 s; x = 8 × 3.03 ≈ 24 m.'],
              ['hard', 'short_answer', 'A boat moves 4 m/s east across a river flowing 3 m/s south. Describe the boat\'s velocity relative to the shore.', null, '5 m/s at about 37° south of east, from the vector sum of the two perpendicular velocities.', 'Magnitude = √(4² + 3²) = 5 m/s; direction from tan θ = 3 ÷ 4.']
            ],
            ['projectile-motion']
          )
        ])
      ]
    },
    {
      title: 'Forces & Gravity',
      summary: 'Use free-body diagrams, Newton\'s laws, friction, circular motion, and gravitation to explain motion.',
      chapters: [
        C('Forces & Newton\'s Laws of Motion', [
          OLD('sec-3-1', {
            vocab: [
              ['Action–reaction pair', 'Two equal and opposite forces exerted on different objects.'],
              ['Equilibrium', 'A state where net force is zero and motion does not change.']
            ],
            examples: [
              ['Normal Force on a Table', 'A 10 kg box rests on a level table. Draw its vertical forces and find the normal force.', ['Weight acts down: w = mg = 10 × 9.8 = 98 N.', 'Vertical acceleration is zero, so N = w = 98 N upward.'], 'N = 98 N upward']
            ],
            problems: [
              ['easy', 'multiple_choice', 'Which force is always perpendicular to a surface?', ['A) Friction', 'B) Normal force', 'C) Weight', 'D) Tension'], 'B) Normal force', 'The normal force acts perpendicular to the surface of contact.'],
              ['medium', 'calculation', 'A 6 kg box sits on a level floor. Find the normal force on it.', null, '58.8 N', 'N = mg = 6 × 9.8 = 58.8 N.'],
              ['medium', 'short_answer', 'Why does a free-body diagram show only one dot for an object?', null, 'The dot represents the whole object, and only the external forces acting on it are drawn.', 'Treating the object as one point keeps the force inventory focused on external forces.']
            ]
          }),
          OLD('sec-3-2', {
            examples: [
              ['Pushing a Box With Friction', 'A 2 kg box is pushed right with 10 N while friction pulls left with 2 N. Find its acceleration.', ['Net force = 10 − 2 = 8 N.', 'a = F ÷ m = 8 ÷ 2 = 4 m/s² to the right.'], '4 m/s² to the right']
            ],
            problems: [
              ['easy', 'multiple_choice', 'A rocket pushes gas backward, and the gas pushes the rocket forward. Which law is this?', ['A) First law', 'B) Second law', 'C) Third law', 'D) Law of gravity'], 'C) Third law', 'Every action force has an equal and opposite reaction force.'],
              ['medium', 'calculation', 'A net force of 18 N acts on a 3 kg cart. Find its acceleration.', null, '6 m/s²', 'a = F ÷ m = 18 ÷ 3 = 6 m/s².'],
              ['hard', 'short_answer', 'A book rests on a table. Explain the equal and opposite forces acting on the book.', null, 'Earth pulls the book down with weight, and the table pushes it up with the normal force of equal size.', 'The book is in equilibrium, so the upward normal force balances the downward weight.']
            ]
          })
        ]),
        C('Friction & Inclined Planes', [
          OLD('sec-4-1', {
            examples: [
              ['Pulling a Box With Friction', 'A 5 kg box is pulled with 20 N on a floor with coefficient of friction 0.30. Find its acceleration.', ['Normal force N = mg = 5 × 9.8 = 49 N.', 'Friction f = 0.30 × 49 = 14.7 N; net force = 20 − 14.7 = 5.3 N.', 'a = 5.3 ÷ 5 ≈ 1.06 m/s².'], 'About 1.06 m/s²']
            ],
            problems: [
              ['easy', 'multiple_choice', 'What causes friction between a box and the floor?', ['A) Gravity alone', 'B) Microscopic roughness and sticking between surfaces', 'C) Magnetism', 'D) Air pressure'], 'B) Microscopic roughness and sticking between surfaces', 'Surfaces touch at many tiny high points and resist sliding.'],
              ['medium', 'calculation', 'A 4 kg block has a friction force of 8 N. Find the coefficient of friction.', null, 'About 0.20', 'N = mg = 4 × 9.8 = 39.2 N; μ = f ÷ N = 8 ÷ 39.2 ≈ 0.20.'],
              ['hard', 'short_answer', 'Why is static friction often larger than kinetic friction for the same surfaces?', null, 'Tiny surface bonds must be broken to start sliding, so it takes more force to begin moving than to keep moving.', 'Starting motion requires breaking microscopic welds between surfaces.']
            ]
          }),
          S('Inclined Planes & Connected Systems',
            [
              'On a frictionless incline, the acceleration down the slope is a = g sin θ.',
              'The normal force on an incline is N = mg cos θ, which is less than the object\'s full weight.',
              'Kinetic friction equals the coefficient of kinetic friction times the normal force.',
              'Objects connected by a taut string share the same speed and the same magnitude of acceleration.'
            ],
            [
              ['Inclined plane', 'A flat surface tilted at an angle to the horizontal.'],
              ['Normal force', 'The perpendicular push of a surface against an object.'],
              ['Coefficient of friction', 'The ratio of friction force to normal force for two surfaces.'],
              ['Tension', 'The pulling force transmitted along a string, rope, or cable.']
            ],
            [
              ['Normal Force on an Incline', 'N = m g cos θ', 'N = m g \\cos\\theta', 'N = normal force (N), m = mass (kg), g = 9.8 m/s², θ = incline angle'],
              ['Frictionless Incline Acceleration', 'a = g sin θ', 'a = g \\sin\\theta', 'a = acceleration down slope (m/s²), g = 9.8 m/s², θ = incline angle'],
              ['Kinetic Friction', 'f_k = μ_k N', 'f_k = \\mu_k N', 'f_k = friction force (N), μ_k = coefficient of kinetic friction, N = normal force (N)']
            ],
            [
              ['Block on a Frictionless Ramp', 'A 4 kg block slides down a frictionless 30° ramp. Find its acceleration and the normal force.', ['a = g sin 30° = 9.8 × 0.5 = 4.9 m/s².', 'N = mg cos 30° = 4 × 9.8 × 0.866 ≈ 33.9 N.'], 'a = 4.9 m/s²; N ≈ 33.9 N']
            ],
            [
              ['easy', 'multiple_choice', 'What is the acceleration of a block on a frictionless 20° incline?', ['A) 9.8 m/s²', 'B) g sin 20°', 'C) g cos 20°', 'D) Zero'], 'B) g sin 20°', 'The component of gravity along the slope is g sin θ.'],
              ['medium', 'calculation', 'A 10 kg crate rests on a 25° incline. Find the normal force.', null, 'About 88.8 N', 'N = mg cos 25° = 10 × 9.8 × 0.906 ≈ 88.8 N.'],
              ['hard', 'short_answer', 'Two blocks are tied together on a level frictionless surface and pulled by one force. Why is their acceleration the same?', null, 'The string stays taut, so both blocks move together with the same speed and acceleration at each moment.', 'A taut string makes the connected blocks share one acceleration.']
            ],
            ['free-body-incline']
          )
        ]),
        C('Circular & Rotational Motion', [
          OLD('sec-4-2', {
            examples: [
              ['Ball on a String', 'A 0.5 kg ball moves at 3 m/s in a circle of radius 1.2 m. Find the centripetal force.', ['Use Fc = mv² ÷ r.', 'Fc = 0.5 × 9 ÷ 1.2 = 3.75 N toward the center.'], '3.75 N toward the center']
            ],
            problems: [
              ['easy', 'multiple_choice', 'What direction is centripetal force always pointing?', ['A) Along the motion', 'B) Away from the center', 'C) Toward the center', 'D) Straight down'], 'C) Toward the center', 'Centripetal force always points inward to keep the object turning.'],
              ['medium', 'calculation', 'A car takes a 50 m curve at 10 m/s. Find its centripetal acceleration.', null, '2 m/s²', 'a_c = v² ÷ r = 100 ÷ 50 = 2 m/s².'],
              ['hard', 'short_answer', 'Explain why the horizontal force from the road keeps a car turning on a flat curve.', null, 'Friction between tire and road pushes inward toward the center and provides the centripetal force.', 'Inertia tends to carry the car straight, so inward friction is needed to turn it.']
            ]
          }),
          S('Rotational Motion & Angular Quantities',
            [
              'Angular displacement measures how far an object turns, usually in radians.',
              'Angular velocity is angular displacement divided by time, with units of radians per second.',
              'Tangential speed at the rim equals radius times angular velocity.',
              'Centripetal acceleration equals speed squared divided by radius.'
            ],
            [
              ['Angular displacement', 'The angle through which an object rotates, measured in radians.'],
              ['Angular velocity', 'The rate of change of angular displacement, measured in rad/s.'],
              ['Radian', 'The angle that subtends an arc equal to the radius; 2π radians = 360°.'],
              ['Centripetal acceleration', 'The inward acceleration that keeps an object on a circular path.'],
              ['Torque', 'A twisting force that causes rotation about an axis.'],
              ['Moment of inertia', 'A measure of how mass is distributed relative to the rotation axis.'],
              ['Angular acceleration', 'The rate of change of angular velocity.'],
              ['Angular momentum', 'The rotational motion of an object, equal to Iω.']
            ],
            [
              ['Angular Velocity', 'ω = Δθ ÷ Δt', '\\omega = \\dfrac{\\Delta \\theta}{\\Delta t}', 'ω = angular velocity (rad/s), Δθ = angle turned (rad), Δt = time (s)'],
              ['Tangential Speed', 'v = r ω', 'v = r \\omega', 'v = speed at the rim (m/s), r = radius (m), ω = angular velocity (rad/s)'],
              ['Centripetal Acceleration', 'a_c = v² ÷ r', 'a_c = \\dfrac{v^2}{r}', 'a_c = centripetal acceleration (m/s²), v = speed (m/s), r = radius (m)'],
              ['Angular Acceleration', 'α = Δω ÷ Δt', '\\alpha = \\dfrac{\\Delta \\omega}{\\Delta t}', 'α = angular acceleration (rad/s²), Δω = change in angular velocity (rad/s), Δt = time (s)', 'form-phys-7-2-angular-accel'],
              ['Torque', 'τ = r × F × sin θ', '\\tau = r F \\sin\\theta', 'τ = torque (N·m), r = lever arm (m), F = force (N), θ = angle between r and F', 'form-phys-7-2-torque'],
              ['Rotational Kinetic Energy', 'KE_rot = ½ × I × ω²', 'KE_{\\text{rot}} = \\tfrac{1}{2} I \\omega^2', 'KE_rot = rotational kinetic energy (J), I = moment of inertia (kg·m²), ω = angular velocity (rad/s)', 'form-phys-7-2-rotational-ke']
            ],
            [
              ['Speed of a Spinning Wheel', 'A wheel of radius 0.30 m spins at 10 rad/s. Find the tangential speed of its rim and its centripetal acceleration.', ['v = rω = 0.30 × 10 = 3.0 m/s.', 'a_c = v² ÷ r = 9 ÷ 0.30 = 30 m/s².'], 'v = 3.0 m/s; a_c = 30 m/s²']
            ],
            [
              ['easy', 'multiple_choice', 'A point farther from the center of a spinning wheel has what?', ['A) Smaller angular velocity', 'B) Greater tangential speed', 'C) Zero speed', 'D) No acceleration'], 'B) Greater tangential speed', 'All points share the same angular velocity, so v = rω is larger for larger r.'],
              ['medium', 'calculation', 'A wheel turns 30 rad in 6 s. Find its angular velocity.', null, '5 rad/s', 'ω = Δθ ÷ Δt = 30 ÷ 6 = 5 rad/s.'],
              ['hard', 'short_answer', 'Why does a point on the outside of a merry-go-round move faster than a point near the center?', null, 'Both turn through the same angle in the same time, but the outer point travels a larger circle, so its speed is greater.', 'Same angular velocity, larger radius gives larger tangential speed.']
            ],
            ['circular-motion']
          )
        ]),
        C('Newton\'s Law of Gravitation & Orbits', [
          S('Newton\'s Law of Gravitation',
            [
              'Every pair of masses attracts each other with a gravitational force that acts along the line between them.',
              'Gravitational force is proportional to the product of the masses and inversely proportional to the square of the distance between them.',
              'The gravitational constant G is very small, so gravity is weak unless one mass is huge like a planet or star.',
              'The gravitational field strength g at a distance r from a mass M equals GM ÷ r².'
            ],
            [
              ['Gravitational constant', 'The constant G = 6.67 × 10⁻¹¹ N·m²/kg² in Newton\'s law of gravitation.'],
              ['Inverse-square law', 'A rule where a quantity decreases with the square of distance.'],
              ['Gravitational field', 'The region where a mass feels a gravitational pull per kilogram.'],
              ['Orbit', 'A curved path around a larger mass under gravity.']
            ],
            [
              ['Newton\'s Law of Gravitation', 'F = G m₁ m₂ ÷ r²', 'F = \\dfrac{G m_1 m_2}{r^2}', 'F = force (N), G = 6.67 × 10⁻¹¹ N·m²/kg², m = masses (kg), r = separation (m)'],
              ['Gravitational Field Strength', 'g = G M ÷ r²', 'g = \\dfrac{G M}{r^2}', 'g = field strength (N/kg), M = central mass (kg), r = distance from center (m)'],
              ['Weight', 'w = m g', 'w = m g', 'w = weight (N), m = mass (kg), g = field strength (N/kg)']
            ],
            [
              ['Force Between Two Masses', 'Find the gravitational force between 10 kg and 5 kg masses that are 2 m apart.', ['Use F = G m₁ m₂ ÷ r².', 'F = (6.67 × 10⁻¹¹)(10)(5) ÷ 4 ≈ 8.3 × 10⁻¹⁰ N.'], 'About 8.3 × 10⁻¹⁰ N']
            ],
            [
              ['easy', 'multiple_choice', 'If the distance between two masses doubles, what happens to the gravitational force?', ['A) It doubles', 'B) It halves', 'C) It drops to one quarter', 'D) It stays the same'], 'C) It drops to one quarter', 'Force follows the inverse-square law, so doubling distance gives 1/4 the force.'],
              ['medium', 'calculation', 'Find the gravitational field strength 2.0 × 10⁷ m from the center of Earth (M = 6.0 × 10²⁴ kg).', null, 'About 1.0 N/kg', 'g = GM ÷ r² = (6.67 × 10⁻¹¹)(6.0 × 10²⁴) ÷ (2.0 × 10⁷)² ≈ 1.0 N/kg.'],
              ['hard', 'short_answer', 'Why does the Moon not crash into Earth even though Earth pulls it?', null, 'The Moon has enough sideways speed that it keeps curving around Earth instead of falling straight in.', 'Its tangential speed and gravity together produce a closed orbit.']
            ],
            []
          ),
          S('Satellites & Orbits',
            [
              'A satellite stays in orbit when its tangential speed is high enough that gravity bends its path into a circle or ellipse.',
              'For a circular orbit, orbital speed equals the square root of GM divided by the orbit radius.',
              'The orbital period is the time for one complete trip around the central body.',
              'A geostationary satellite orbits above the equator with a period of 24 hours, so it stays above the same point on Earth.'
            ],
            [
              ['Satellite', 'An object in orbit around a planet, star, or other body.'],
              ['Orbital period', 'The time a satellite takes to complete one full orbit.'],
              ['Geostationary orbit', 'An equatorial orbit with a 24-hour period so the satellite stays over one spot.'],
              ['Escape velocity', 'The minimum speed needed to leave a body\'s gravity without further thrust.']
            ],
            [
              ['Orbital Speed', 'v = √(G M ÷ r)', 'v = \\sqrt{\\dfrac{G M}{r}}', 'v = orbital speed (m/s), G = 6.67 × 10⁻¹¹ N·m²/kg², M = central mass (kg), r = orbit radius (m)'],
              ['Orbital Period', 'T = 2π r ÷ v', 'T = \\dfrac{2 \\pi r}{v}', 'T = orbital period (s), r = orbit radius (m), v = orbital speed (m/s)'],
              ['Escape Velocity', 'v_esc = √(2 G M ÷ r)', 'v_{\\text{esc}} = \\sqrt{\\dfrac{2 G M}{r}}', 'v_esc = escape speed (m/s), G = 6.67 × 10⁻¹¹ N·m²/kg², M = mass (kg), r = distance from center (m)'],
              ["Kepler's Third Law", 'T² = (4π² × r³) ÷ (G × M)', 'T^2 = \\dfrac{4\\pi^2 r^3}{GM}', 'T = orbital period (s), r = orbit radius (m), G = 6.67 × 10⁻¹¹ N·m²/kg², M = central mass (kg)', 'form-phys-8-2-kepler-third']
            ],
            [
              ['Low-Earth Orbit Speed', 'A satellite orbits at 7.0 × 10⁶ m from Earth\'s center. Find its orbital speed using GM = 3.99 × 10¹⁴.', ['Use v = √(GM ÷ r).', 'v = √(3.99 × 10¹⁴ ÷ 7.0 × 10⁶) ≈ √(5.70 × 10⁷) ≈ 7,550 m/s.'], 'About 7,550 m/s']
            ],
            [
              ['easy', 'multiple_choice', 'What keeps a satellite moving in a circle instead of flying off in a straight line?', ['A) Air pressure', 'B) Gravity', 'C) Friction', 'D) Magnetism'], 'B) Gravity', 'Gravity provides the inward centripetal force for the orbit.'],
              ['medium', 'calculation', 'A satellite orbits Earth at radius 7.0 × 10⁶ m with speed 7,550 m/s. Find its period.', null, 'About 5,830 s', 'T = 2πr ÷ v = 2π(7.0 × 10⁶) ÷ 7,550 ≈ 5,830 s.'],
              ['hard', 'short_answer', 'Explain why a geostationary satellite must orbit above the equator.', null, 'Its orbital center must be Earth\'s center, and only above the equator can it stay fixed over the same point as Earth rotates.', 'A fixed ground point traces a circle around the equator, so the orbit must match that plane.']
            ],
            ['circular-motion']
          )
        ])
      ]
    },
    {
      title: 'Energy, Momentum & Machines',
      summary: 'Track energy and momentum through work, machines, and collisions.',
      chapters: [
        C('Work, Energy & Power', [
          OLD('sec-5-1', {
            examples: [
              ['Work Changes Kinetic Energy', 'A 10 kg cart starts from rest and is pushed by a 40 N net force over 5 m. Find the work done and the final speed.', ['W = Fd = 40 N × 5 m = 200 J.', 'By the work–energy theorem, KE = 200 J, so v = √(2 × 200 ÷ 10) ≈ 6.3 m/s.'], 'W = 200 J; v ≈ 6.3 m/s']
            ],
            problems: [
              ['easy', 'multiple_choice', 'When does a force do zero work on an object?', ['A) When it moves the object', 'B) When the object does not move', 'C) When the force is large', 'D) When the object speeds up'], 'B) When the object does not move', 'Work needs a displacement in the direction of the force.'],
              ['medium', 'calculation', 'A 12 N force pushes a crate 4 m. How much work is done?', null, '48 J', 'W = Fd = 12 × 4 = 48 J.'],
              ['medium', 'short_answer', 'How does the work–energy theorem connect work and speed?', null, 'Net work on an object equals its change in kinetic energy.', 'Work adds or removes kinetic energy, changing speed.'],
            ]
          }),
          OLD('sec-5-2', {
            examples: [
              ['Roller Coaster Drop', 'A 50 kg car starts from rest at a height of 20 m. Ignoring friction, find its speed at ground level.', ['PE at top = mgh = 50 × 9.8 × 20 = 9,800 J.', 'At the bottom all PE becomes KE: v = √(2 × 9,800 ÷ 50) ≈ 19.8 m/s.'], 'About 19.8 m/s']
            ],
            problems: [
              ['easy', 'multiple_choice', 'A ball is at its highest point in a throw. What is its kinetic energy there?', ['A) Maximum', 'B) Zero', 'C) Equal to potential energy always', 'D) Negative'], 'B) Zero', 'At the top its speed is briefly zero, so kinetic energy is zero.'],
              ['medium', 'calculation', 'A 2 kg object is 5 m above the ground. Find its gravitational potential energy.', null, '98 J', 'PE = mgh = 2 × 9.8 × 5 = 98 J.'],
              ['hard', 'short_answer', 'A ball rolls down a ramp and another identical ball falls straight down from the same height. Which arrives with greater speed (no friction)?', null, 'They have the same speed because both convert the same potential energy into kinetic energy.', 'Total energy is conserved, and both lose the same amount of gravitational potential energy.']
            ]
          })
        ]),
        C('Simple Machines & Efficiency', [
          OLD('sec-5-3', {
            examples: [
              ['Efficiency of a Pulley', 'A pulley system lifts a 200 N load by 2 m when 50 N is pulled through 10 m. Find its efficiency.', ['Useful work out = 200 × 2 = 400 J.', 'Input work = 50 × 10 = 500 J.', 'Efficiency = (400 ÷ 500) × 100 = 80%.'], '80%']
            ],
            problems: [
              ['easy', 'multiple_choice', 'Which simple machine changes the direction of a lifting force?', ['A) Ramp', 'B) Fixed pulley', 'C) Wheel and axle', 'D) Wedge'], 'B) Fixed pulley', 'A fixed pulley redirects the pull direction without changing force size.'],
              ['medium', 'calculation', 'A motor does 1,200 J of work in 30 s. Find its power.', null, '40 W', 'P = W ÷ t = 1,200 ÷ 30 = 40 W.'],
              ['medium', 'short_answer', 'Why can no real machine have an efficiency of 100%?', null, 'Some input energy always goes to friction and heat, so useful output is less than input.', 'Friction wastes energy in every real machine.']
            ]
          }),
          S('Machines, Efficiency & Mechanical Advantage',
            [
              'A simple machine multiplies force or changes its direction, but it cannot create energy.',
              'Mechanical advantage is output force divided by input force.',
              'Efficiency is useful work output divided by total work input, written as a percent.',
              'A lever uses a fulcrum to trade a smaller input force over a longer distance for a larger output force.'
            ],
            [
              ['Mechanical advantage', 'The ratio of output force to input force for a machine.'],
              ['Efficiency', 'The percent of input work that becomes useful output work.'],
              ['Lever', 'A rigid bar that turns about a fulcrum to move a load.'],
              ['Pulley', 'A grooved wheel that changes the direction or size of a rope force.']
            ],
            [
              ['Mechanical Advantage', 'MA = F_out ÷ F_in', '\\text{MA} = \\dfrac{F_{\\text{out}}}{F_{\\text{in}}}', 'MA = mechanical advantage, F_out = output force (N), F_in = input force (N)'],
              ['Efficiency', 'efficiency = (W_out ÷ W_in) × 100%', '\\text{efficiency} = \\dfrac{W_{\\text{out}}}{W_{\\text{in}}} \\times 100\%', 'W_out = useful work output (J), W_in = total work input (J)'],
              ['Work', 'W = F d', 'W = F d', 'W = work (J), F = force (N), d = distance (m)']
            ],
            [
              ['Lever Advantage', 'A lever has mechanical advantage 4. An input force of 25 N lifts a load. Find the load force.', ['MA = F_out ÷ F_in, so F_out = MA × F_in.', 'F_out = 4 × 25 = 100 N.'], '100 N']
            ],
            [
              ['easy', 'multiple_choice', 'What is the mechanical advantage of a machine that turns 20 N into 60 N?', ['A) 0.33', 'B) 3', 'C) 40', 'D) 1,200'], 'B) 3', 'MA = F_out ÷ F_in = 60 ÷ 20 = 3.'],
              ['medium', 'calculation', 'A ramp requires 100 J of input work and gives 75 J of useful output work. Find its efficiency.', null, '75%', 'Efficiency = (75 ÷ 100) × 100 = 75%.'],
              ['hard', 'short_answer', 'A pulley system lets you lift a heavy crate with less force. Why is the work you do not reduced?', null, 'You pull with less force but over a longer distance, so input work is at least the output work plus losses.', 'A machine trades force for distance but cannot create energy.']
            ],
            []
          )
        ]),
        C('Momentum, Impulse & Collisions', [
          OLD('sec-6-1', {
            examples: [
              ['Ball Bouncing Off a Wall', 'A 0.15 kg ball hits a wall at 20 m/s and rebounds at 15 m/s. Find the magnitude of its impulse.', ['Take the wall direction as positive: v_i = 20 m/s, v_f = −15 m/s.', 'Δp = m(v_f − v_i) = 0.15(−15 − 20) = −5.25 kg·m/s.', 'Impulse magnitude = 5.25 N·s.'], '5.25 N·s']
            ],
            problems: [
              ['easy', 'multiple_choice', 'Which quantity changes when a force acts for a short time?', ['A) Mass', 'B) Momentum', 'C) Weight always', 'D) Length'], 'B) Momentum', 'Impulse equals the change in momentum.'],
              ['medium', 'calculation', 'A 2 kg ball moves at 6 m/s. Find its momentum.', null, '12 kg·m/s', 'p = mv = 2 × 6 = 12 kg·m/s.'],
              ['medium', 'short_answer', 'Why does a longer collision time reduce the force on an object?', null, 'For the same change in momentum, a longer time gives a smaller force because impulse = F × t.', 'Impulse is fixed for a given momentum change, so increasing time lowers force.']
            ]
          }),
          OLD('sec-6-2', {
            examples: [
              ['Perfectly Inelastic Collision', 'A 3 kg cart at 4 m/s hits a 1 kg cart at rest and they stick together. Find their final speed and the kinetic energy lost.', ['Momentum: 3 × 4 = (3 + 1)v′, so v′ = 3 m/s.', 'KE before = ½(3)(4²) = 24 J; KE after = ½(4)(3²) = 18 J.', 'Energy lost = 6 J.'], 'v′ = 3 m/s; 6 J lost']
            ],
            problems: [
              ['easy', 'multiple_choice', 'Which quantity is always conserved in an isolated collision?', ['A) Kinetic energy', 'B) Total momentum', 'C) Speed', 'D) Temperature'], 'B) Total momentum', 'Total momentum is conserved when outside forces are negligible.'],
              ['medium', 'calculation', 'A 2 kg cart at 5 m/s hits a 3 kg cart at rest and they stick. Find their final speed.', null, '2 m/s', 'Total p = 10 kg·m/s; total m = 5 kg; v = 10 ÷ 5 = 2 m/s.'],
              ['hard', 'short_answer', 'Is kinetic energy conserved in a perfectly inelastic collision? Explain.', null, 'No. Some kinetic energy becomes heat, sound, and deformation, although momentum is conserved.', 'Sticking together is inelastic, so KE before is greater than KE after.']
            ]
          })
        ])
      ]
    },
    {
      title: 'Matter, Heat & Fluids',
      summary: 'Explain how fluids push, how heat moves, and how energy is conserved in thermal systems.',
      chapters: [
        C('Fluids & Pressure', [
          S('Fluids, Density & Pressure',
            [
              'A fluid is a liquid or gas that flows and takes the shape of its container.',
              'Density is mass per unit volume and tells how tightly matter is packed.',
              'Pressure is force per unit area, and it is measured in pascals.',
              'Pressure in a fluid increases with depth because deeper fluid supports more weight above it.'
            ],
            [
              ['Fluid', 'A material that flows, such as a liquid or a gas.'],
              ['Density', 'The mass per unit volume of a substance.'],
              ['Pressure', 'The force acting per unit area on a surface.'],
              ['Pascal', 'The SI unit of pressure; 1 Pa = 1 N/m².'],
              ['Gauge pressure', 'Pressure measured relative to atmospheric pressure.'],
              ['Continuity equation', 'The relation A₁v₁ = A₂v₂ for fluid flow in a pipe.']
            ],
            [
              ['Density', 'ρ = m ÷ V', '\\rho = \\dfrac{m}{V}', 'ρ = density (kg/m³), m = mass (kg), V = volume (m³)'],
              ['Pressure', 'P = F ÷ A', 'P = \\dfrac{F}{A}', 'P = pressure (Pa), F = force (N), A = area (m²)'],
              ['Fluid Pressure With Depth', 'P = P₀ + ρ g h', 'P = P_0 + \\rho g h', 'P = pressure (Pa), P₀ = surface pressure (Pa), ρ = fluid density (kg/m³), g = 9.8 m/s², h = depth (m)']
            ],
            [
              ['Pressure at Depth', 'What is the water pressure increase at a depth of 2 m? Use ρ = 1,000 kg/m³.', ['Use the extra pressure from depth: P = ρgh.', 'P = 1,000 × 9.8 × 2 = 19,600 Pa.'], '19,600 Pa']
            ],
            [
              ['easy', 'multiple_choice', 'What is the SI unit of pressure?', ['A) Newton', 'B) Pascal', 'C) Joule', 'D) Kilogram'], 'B) Pascal', 'One pascal is one newton per square meter.'],
              ['medium', 'calculation', 'A 600 N force acts on an area of 0.20 m². Find the pressure.', null, '3,000 Pa', 'P = F ÷ A = 600 ÷ 0.20 = 3,000 Pa.'],
              ['hard', 'short_answer', 'Why does a sharp knife cut better than a dull one?', null, 'The same force acts on a much smaller area, so the pressure is much greater.', 'Pressure = force ÷ area; smaller area gives larger pressure.']
            ],
            []
          ),
          S('Buoyancy, Pascal & Bernoulli',
            [
              'Buoyant force is the upward push of a fluid on an object placed in it.',
              'Archimedes\' principle says buoyant force equals the weight of the fluid pushed aside.',
              'Pascal\'s principle says pressure applied to a trapped fluid is transmitted equally in all directions.',
              'Bernoulli\'s principle says faster-moving fluid has lower pressure.'
            ],
            [
              ['Buoyant force', 'The upward force a fluid exerts on an object in it.'],
              ['Archimedes\' principle', 'Buoyant force equals the weight of displaced fluid.'],
              ['Pascal\'s principle', 'Pressure applied to a confined fluid is transmitted equally throughout it.'],
              ['Bernoulli\'s principle', 'A faster-moving fluid has lower pressure than a slower one.']
            ],
            [
              ['Buoyant Force', 'F_b = ρ g V', 'F_b = \\rho g V', 'F_b = buoyant force (N), ρ = fluid density (kg/m³), g = 9.8 m/s², V = displaced volume (m³)'],
              ['Pascal\'s Principle', 'F₁ ÷ A₁ = F₂ ÷ A₂', '\\dfrac{F_1}{A_1} = \\dfrac{F_2}{A_2}', 'F = force (N), A = area (m²) on each side of a hydraulic system'],
              ['Continuity Equation', 'A₁ v₁ = A₂ v₂', 'A_1 v_1 = A_2 v_2', 'A = pipe cross-section area (m²), v = fluid speed (m/s)']
            ],
            [
              ['Buoyant Force on a Block', 'A block displaces 0.002 m³ of water. Find the buoyant force on it.', ['Use F_b = ρgV with water density 1,000 kg/m³.', 'F_b = 1,000 × 9.8 × 0.002 = 19.6 N.'], '19.6 N']
            ],
            [
              ['easy', 'multiple_choice', 'When does an object float in a fluid?', ['A) When buoyant force equals or exceeds its weight', 'B) When it is very heavy', 'C) When it has no volume', 'D) When the fluid is moving'], 'A) When buoyant force equals or exceeds its weight', 'Floating happens when the upward buoyant force balances weight.'],
              ['medium', 'calculation', 'A hydraulic press has areas 0.01 m² and 0.50 m². If 100 N is applied on the small side, what force comes out on the large side?', null, '5,000 N', 'F₂ = F₁(A₂ ÷ A₁) = 100 × (0.50 ÷ 0.01) = 5,000 N.'],
              ['hard', 'short_answer', 'Why does a slowly moving river speed up where the channel narrows?', null, 'The same volume of water must pass through a smaller area each second, so it must move faster.', 'Continuity A₁v₁ = A₂v₂: smaller area gives larger speed.']
            ]
          )
        ]),
        C('Thermal Energy, Heat & Thermodynamics', [
          S('Temperature, Thermal Energy & Specific Heat',
            [
              'Temperature measures the average kinetic energy of the particles in a substance.',
              'Thermal energy is the total kinetic energy of all particles in an object.',
              'Heat flows from a hotter object to a cooler one until they reach the same temperature.',
              'Specific heat is the energy needed to raise 1 kg of a substance by 1°C.'
            ],
            [
              ['Temperature', 'A measure of the average kinetic energy of particles.'],
              ['Thermal equilibrium', 'The state where two touching objects have the same temperature.'],
              ['Specific heat', 'The heat needed to raise 1 kg of a substance by 1°C.'],
              ['Internal energy', 'The total energy of the particles inside a substance.'],
              ['Latent heat', 'Heat absorbed or released during a phase change without temperature change.'],
              ['Heat of fusion', 'The heat needed to change a solid into a liquid at its melting point.'],
              ['Heat of vaporization', 'The heat needed to change a liquid into a gas at its boiling point.']
            ],
            [
              ['Heat Exchange', 'Q = m c ΔT', 'Q = m c \\Delta T', 'Q = heat (J), m = mass (kg), c = specific heat (J/kg·°C), ΔT = temperature change (°C)'],
              ['Temperature Change', 'ΔT = Q ÷ (m c)', '\\Delta T = \\dfrac{Q}{m c}', 'ΔT = temperature change (°C), Q = heat (J), m = mass (kg), c = specific heat (J/kg·°C)'],
              ['Kelvin to Celsius', 'T_C = T_K − 273.15', 'T_C = T_K - 273.15', 'T_C = temperature in °C, T_K = temperature in kelvin'],
              ['Heat of Fusion', 'Q = m × L_f', 'Q = m L_f', 'Q = heat (J), m = mass (kg), L_f = heat of fusion (J/kg)', 'form-phys-13-1-heat-fusion'],
              ['Heat of Vaporization', 'Q = m × L_v', 'Q = m L_v', 'Q = heat (J), m = mass (kg), L_v = heat of vaporization (J/kg)', 'form-phys-13-1-heat-vaporization']
            ],
            [
              ['Heating Aluminum', 'How much heat warms 2 kg of aluminum by 30°C? Use c = 900 J/kg·°C.', ['Use Q = mcΔT.', 'Q = 2 × 900 × 30 = 54,000 J.'], '54,000 J']
            ],
            [
              ['easy', 'multiple_choice', 'Which substance warms up most slowly for the same mass and heat added?', ['A) Low specific heat', 'B) High specific heat', 'C) Zero specific heat', 'D) Heat capacity does not matter'], 'B) High specific heat', 'High specific heat means more energy is needed for each degree of warming.'],
              ['medium', 'calculation', 'How much heat is needed to warm 0.5 kg of water by 20°C? Use c = 4,200 J/kg·°C.', null, '42,000 J', 'Q = mcΔT = 0.5 × 4,200 × 20 = 42,000 J.'],
              ['hard', 'short_answer', 'Why is water used in car radiators to carry heat away from an engine?', null, 'Water has a high specific heat, so it carries a large amount of heat for a small temperature rise.', 'High specific heat lets water absorb and transport lots of thermal energy.']
            ],
            []
          ),
          S('Heat Transfer & Thermodynamics',
            [
              'Conduction transfers heat by direct particle collisions, convection by fluid flow, and radiation by electromagnetic waves.',
              'The first law of thermodynamics says energy change equals heat added minus work done by the system.',
              'The second law says heat naturally flows from hot to cold and total disorder always increases.',
              'No heat engine can convert all of its input heat into useful work.'
            ],
            [
              ['Conduction', 'Heat transfer by direct contact between particles.'],
              ['Convection', 'Heat transfer by the movement of a fluid.'],
              ['Radiation', 'Heat transfer by electromagnetic waves.'],
              ['Entropy', 'A measure of the disorder or spread-out energy in a system.'],
              ['Carnot efficiency', 'The maximum possible efficiency of a heat engine between two temperatures.']
            ],
            [
              ['First Law of Thermodynamics', 'ΔU = Q − W', '\\Delta U = Q - W', 'ΔU = change in internal energy (J), Q = heat added (J), W = work done by the system (J)'],
              ['Heat Engine Efficiency', 'efficiency = (W ÷ Q_H) × 100%', '\\text{efficiency} = \\dfrac{W}{Q_H} \\times 100\%', 'W = useful work output (J), Q_H = heat absorbed from hot reservoir (J)'],
              ['Maximum (Carnot) Efficiency', 'e_max = 1 − T_C ÷ T_H', 'e_{\\text{max}} = 1 - \\dfrac{T_C}{T_H}', 'T_C = cold reservoir temperature (K), T_H = hot reservoir temperature (K)']
            ],
            [
              ['Engine Efficiency', 'A heat engine takes in 500 J of heat and does 150 J of work. Find its efficiency and the heat released.', ['Efficiency = (150 ÷ 500) × 100 = 30%.', 'By energy conservation, heat released = 500 − 150 = 350 J.'], '30% efficiency; 350 J released']
            ],
            [
              ['easy', 'multiple_choice', 'How does the Sun transfer heat to Earth through space?', ['A) Conduction', 'B) Convection', 'C) Radiation', 'D) Evaporation'], 'C) Radiation', 'Radiation travels as electromagnetic waves and needs no medium.'],
              ['medium', 'calculation', 'A gas absorbs 800 J of heat and does 300 J of work. Find the change in internal energy.', null, '500 J', 'ΔU = Q − W = 800 − 300 = 500 J.'],
              ['hard', 'short_answer', 'Why must a real heat engine release some heat to a cold reservoir?', null, 'The second law requires some heat to flow to the cooler place; otherwise it would fully convert heat to work with no other change.', 'Total entropy must increase, so some energy spreads to the cold reservoir.']
            ],
            []
          )
        ])
      ]
    },
    {
      title: 'Waves, Sound & Optics',
      summary: 'Describe vibrations, waves, sound, and light with equations and ray ideas.',
      chapters: [
        C('Harmonic Motion & Mechanical Waves', [
          OLD('sec-7-1', {
            examples: [
              ['Wave on a Rope', 'A rope wave has frequency 4 Hz and wavelength 2.5 m. Find its speed and period.', ['v = fλ = 4 × 2.5 = 10 m/s.', 'T = 1 ÷ f = 1 ÷ 4 = 0.25 s.'], 'v = 10 m/s; T = 0.25 s']
            ],
            problems: [
              ['easy', 'multiple_choice', 'Which wave type has particles moving along the wave direction?', ['A) Transverse', 'B) Longitudinal', 'C) Electromagnetic', 'D) Surface only'], 'B) Longitudinal', 'In a longitudinal wave, particles vibrate parallel to wave travel.'],
              ['medium', 'calculation', 'A wave has frequency 6 Hz and speed 18 m/s. Find its wavelength.', null, '3 m', 'λ = v ÷ f = 18 ÷ 6 = 3 m.'],
              ['medium', 'short_answer', 'What happens to wave speed when frequency increases in the same medium?', null, 'Speed stays the same, so wavelength decreases as frequency increases.', 'v is set by the medium, and λ = v ÷ f.']
            ]
          }),
          OLD('sec-7-2', {
            examples: [
              ['Period of a Spring Oscillator', 'A 0.5 kg mass hangs on a spring with k = 200 N/m. Find its period.', ['Use T = 2π√(m ÷ k).', 'T = 2π√(0.5 ÷ 200) = 2π√0.0025 ≈ 0.31 s.'], 'About 0.31 s']
            ],
            problems: [
              ['easy', 'multiple_choice', 'What causes the restoring force in a simple pendulum?', ['A) Air pressure', 'B) The component of gravity along the swing path', 'C) Friction', 'D) Magnetism'], 'B) The component of gravity along the swing path', 'Gravity pulls the bob back toward the lowest point.'],
              ['medium', 'calculation', 'A spring has k = 100 N/m and supports a 4 kg mass. Find its period.', null, 'About 1.26 s', 'T = 2π√(4 ÷ 100) = 2π(0.2) ≈ 1.26 s.'],
              ['hard', 'short_answer', 'Why does a wave reflected from a fixed end invert?', null, 'The fixed end cannot move, so the reflected pulse cancels and flips the displacement to keep the boundary still.', 'A fixed boundary forces zero displacement, which reverses the pulse.']
            ]
          })
        ]),
        C('Sound & Resonance', [
          OLD('sec-8-1', {
            formulas: [
              ['Wave Speed', 'v = f λ', 'v = f \\lambda', 'v = sound speed (m/s), f = frequency (Hz), λ = wavelength (m)'],
              ['Beat Frequency', 'f_beat = |f₁ − f₂|', 'f_{\\text{beat}} = |f_1 - f_2|', 'f_beat = beats per second (Hz), f₁ and f₂ = two close frequencies (Hz)'],
              ['Doppler Shift', 'f′ = f (v ÷ (v ∓ v_s))', 'f\' = f \\dfrac{v}{v \\mp v_s}', 'f′ = observed frequency (Hz), f = source frequency (Hz), v = sound speed (m/s), v_s = source speed (m/s)'],
              ['Sound Intensity', 'I = P ÷ A', 'I = \\dfrac{P}{A}', 'I = intensity (W/m²), P = power (W), A = area (m²)', 'form-phys-15-1-intensity'],
              ['Sound Intensity Level (dB)', 'β = 10 × log₁₀(I ÷ I₀)', '\\beta = 10 \\log_{10}\\!\\left(\\dfrac{I}{I_0}\\right)', 'β = sound level (dB), I = intensity (W/m²), I₀ = reference intensity (W/m²)', 'form-phys-15-1-decibel']
            ],
            examples: [
              ['Beat Frequency of Two Tuning Forks', 'Tuning forks at 440 Hz and 444 Hz sound together. How many beats per second are heard?', ['Use f_beat = |f₁ − f₂|.', 'f_beat = |440 − 444| = 4 Hz, so 4 beats each second.'], '4 beats per second']
            ],
            problems: [
              ['easy', 'multiple_choice', 'What property of a sound wave depends on its frequency?', ['A) Loudness', 'B) Pitch', 'C) Speed in air', 'D) Echo time'], 'B) Pitch', 'Higher frequency sounds have higher pitch.'],
              ['medium', 'calculation', 'A sound wave has frequency 500 Hz and speed 340 m/s. Find its wavelength.', null, '0.68 m', 'λ = v ÷ f = 340 ÷ 500 = 0.68 m.'],
              ['hard', 'short_answer', 'Why does an ambulance siren sound higher as it comes toward you?', null, 'Wave crests bunch up in front of the moving source, so you receive a higher frequency.', 'The Doppler effect raises frequency for an approaching source.']
            ]
          }),
          S('Resonance, Standing Waves & Hearing',
            [
              'A standing wave forms when reflected waves overlap and create fixed points of no motion.',
              'Nodes are points with zero motion, and antinodes are points with maximum motion.',
              'Resonance occurs when a driving frequency matches an object\'s natural frequency, making large vibrations.',
              'Sound loudness is measured in decibels, and long exposure above about 85 dB can damage hearing.'
            ],
            [
              ['Standing wave', 'A wave pattern that appears to stay in place due to interference of reflected waves.'],
              ['Node', 'A point on a standing wave with zero displacement.'],
              ['Antinode', 'A point on a standing wave with maximum displacement.'],
              ['Resonance', 'Large vibration caused when driving frequency matches natural frequency.']
            ],
            [
              ['Fundamental Frequency of a String', 'f₁ = v ÷ (2 L)', 'f_1 = \\dfrac{v}{2L}', 'f₁ = fundamental frequency (Hz), v = wave speed on string (m/s), L = string length (m)'],
              ['String Harmonics', 'f_n = n v ÷ (2 L)', 'f_n = \\dfrac{n v}{2L}', 'f_n = nth harmonic (Hz), n = 1, 2, 3..., v = wave speed (m/s), L = length (m)'],
              ['Beat Frequency', 'f_beat = |f₁ − f₂|', 'f_{\\text{beat}} = |f_1 - f_2|', 'f_beat = beat frequency (Hz), f₁ and f₂ = close frequencies (Hz)']
            ],
            [
              ['Guitar String Fundamental', 'A 0.60 m guitar string carries waves at 120 m/s. Find its fundamental frequency.', ['Use f₁ = v ÷ (2L).', 'f₁ = 120 ÷ (2 × 0.60) = 100 Hz.'], '100 Hz']
            ],
            [
              ['easy', 'multiple_choice', 'What is a node on a standing wave?', ['A) A point of maximum motion', 'B) A point of zero motion', 'C) The wave speed', 'D) The loudness'], 'B) A point of zero motion', 'Nodes are fixed points with no displacement.'],
              ['medium', 'calculation', 'A pipe or string has fundamental frequency 250 Hz. Find its third harmonic.', null, '750 Hz', 'f₃ = 3 × 250 = 750 Hz.'],
              ['hard', 'short_answer', 'Why can a singer shatter a glass by singing the right note?', null, 'The note matches the glass natural frequency, so resonance builds large vibrations until the glass breaks.', 'Matching natural frequency transfers energy efficiently and grows the amplitude.']
            ],
            ['transverse-wave']
          )
        ]),
        C('Light, Mirrors & Lenses (Optics)', [
          OLD('sec-8-2', {
            vocab: [
              ['Focal length', 'The distance from a lens or mirror to its focal point.'],
              ['Critical angle', 'The angle of incidence that produces a 90° refracted ray.'],
              ['Total internal reflection', 'Reflection that occurs when light hits a boundary at an angle greater than the critical angle.'],
              ['Converging lens', 'A lens that brings parallel rays together.'],
              ['Diverging lens', 'A lens that spreads parallel rays apart.']
            ],
            examples: [
              ['Image Formed by a Converging Lens', 'An object sits 30 cm from a converging lens with f = 10 cm. Find the image distance and magnification.', ['Use 1/f = 1/do + 1/di: 1/10 = 1/30 + 1/di, so 1/di = 1/15 and di = 15 cm.', 'm = −di ÷ do = −15 ÷ 30 = −0.5.'], 'di = 15 cm; m = −0.5']
            ],
            problems: [
              ['easy', 'multiple_choice', 'What kind of image does a flat mirror make?', ['A) Real and inverted', 'B) Virtual and upright', 'C) Real and enlarged', 'D) No image'], 'B) Virtual and upright', 'A plane mirror forms an upright virtual image behind the mirror.'],
              ['medium', 'calculation', 'An object is 20 cm from a concave mirror with focal length 10 cm. Find the image distance.', null, '20 cm', '1/f = 1/do + 1/di gives 1/di = 1/10 − 1/20 = 1/20, so di = 20 cm.'],
              ['hard', 'short_answer', 'When does a convex lens form a real image?', null, 'When the object is farther from the lens than the focal point.', 'Rays converge on the far side, forming a real image that can be projected.']
            ]
          }),
          S('Mirrors, Color & the Electromagnetic Spectrum',
            [
              'A plane mirror forms a virtual image that is the same size as the object and upright.',
              'Concave mirrors converge light and can form real or virtual images, while convex mirrors spread light out.',
              'An object appears a color because it reflects that color and absorbs most others.',
              'The electromagnetic spectrum runs from long radio waves to short gamma rays, with visible light in the middle.'
            ],
            [
              ['Virtual image', 'An image that appears behind a mirror or lens and cannot be projected on a screen.'],
              ['Real image', 'An image formed by converging light rays that can be projected on a screen.'],
              ['Concave', 'Curving inward; a concave mirror converges light.'],
              ['Electromagnetic spectrum', 'The full range of electromagnetic waves ordered by frequency and wavelength.']
            ],
            [
              ['Magnification', 'm = h_i ÷ h₀ = −d_i ÷ d₀', 'm = \\dfrac{h_i}{h_0} = -\\dfrac{d_i}{d_0}', 'm = magnification, h = image and object heights, d = image and object distances'],
              ['Snell\'s Law', 'n₁ sin θ₁ = n₂ sin θ₂', 'n_1 \\sin\\theta_1 = n_2 \\sin\\theta_2', 'n = index of refraction, θ = angle from the normal in each medium'],
              ['Wave Speed', 'v = f λ', 'v = f \\lambda', 'v = speed (m/s), f = frequency (Hz), λ = wavelength (m)']
            ],
            [
              ['Refraction Into Glass', 'Light in air strikes glass (n = 1.5) at 30° from the normal. Find the refracted angle.', ['Use Snell\'s law: 1.00 × sin 30° = 1.5 × sin θ₂.', 'sin θ₂ = 0.5 ÷ 1.5 = 0.333, so θ₂ ≈ 19.5°.'], 'About 19.5°']
            ],
            [
              ['easy', 'multiple_choice', 'Why does a red shirt look red?', ['A) It absorbs red light', 'B) It reflects red light and absorbs other colors', 'C) It produces red light', 'D) It blocks all light'], 'B) It reflects red light and absorbs other colors', 'The color seen is the light reflected to the eye.'],
              ['medium', 'calculation', 'Light in air enters water (n = 1.33) at 40° from the normal. Find sin θ₂.', null, 'About 0.483', 'Snell\'s law: sin θ₂ = (1.00 × sin 40°) ÷ 1.33 ≈ 0.643 ÷ 1.33 ≈ 0.483.'],
              ['hard', 'short_answer', 'Why can a convex mirror show a wider view than a flat mirror of the same size?', null, 'It spreads reflected rays outward, making objects look smaller so more of the scene fits in the mirror.', 'Diverging reflections compress a wider field into the same mirror area.']
            ],
            ['refraction-lens']
          )
        ])
      ]
    },
    {
      title: 'Electricity & Magnetism',
      summary: 'Use charge, fields, current, circuits, and magnetic forces to explain electricity and magnetism.',
      chapters: [
        C('Static Electricity & Coulomb\'s Law', [
          OLD('sec-9-1', {
            examples: [
              ['Coulomb Force Between Charges', 'Find the force between charges of 2 × 10⁻⁶ C and 3 × 10⁻⁶ C that are 0.10 m apart.', ['Use F = k q₁ q₂ ÷ r² with k = 9 × 10⁹ N·m²/C².', 'F = (9 × 10⁹)(2 × 10⁻⁶)(3 × 10⁻⁶) ÷ 0.01 = 5.4 N.'], '5.4 N']
            ],
            problems: [
              ['easy', 'multiple_choice', 'What happens to the force between two charges if one charge doubles?', ['A) It halves', 'B) It doubles', 'C) It drops to one quarter', 'D) It stays the same'], 'B) It doubles', 'Coulomb force is proportional to each charge, so doubling one doubles the force.'],
              ['medium', 'calculation', 'Two 1 × 10⁻⁶ C charges are 0.20 m apart. Find the electric force between them.', null, 'About 0.225 N', 'F = (9 × 10⁹)(10⁻⁶)(10⁻⁶) ÷ (0.20)² = 0.225 N.'],
              ['medium', 'short_answer', 'How does charge on an object become neutral after touching the ground?', null, 'Extra electrons flow between the object and Earth through the ground connection.', 'Grounding gives charges a path to move to or from Earth.']
            ]
          }),
          S('Electric Fields, Potential & Charging',
            [
              'An electric field is the force per unit positive charge at a point in space.',
              'Electric field lines point away from positive charges and toward negative charges.',
              'Electric potential equals electric potential energy per unit charge and is measured in volts.',
              'Objects can be charged by friction, contact, or induction, and grounding removes extra charge.'
            ],
            [
              ['Electric field', 'The force per unit charge at a point, measured in N/C.'],
              ['Electric potential', 'Electric potential energy per unit charge, measured in volts.'],
              ['Charging by induction', 'Charging an object by rearranging its charges with a nearby charged object without contact.'],
              ['Grounding', 'Connecting an object to Earth so extra charge can flow away.']
            ],
            [
              ['Electric Field From Force', 'E = F ÷ q', 'E = \\dfrac{F}{q}', 'E = electric field (N/C), F = force on charge (N), q = charge (C)'],
              ['Field of a Point Charge', 'E = k q ÷ r²', 'E = \\dfrac{k q}{r^2}', 'E = field (N/C), k = 9 × 10⁹ N·m²/C², q = source charge (C), r = distance (m)'],
              ['Electric Work', 'W = q V', 'W = q V', 'W = work (J), q = charge (C), V = potential difference (V)']
            ],
            [
              ['Force in an Electric Field', 'A 4 × 10⁻⁶ C charge sits in a 2 × 10⁵ N/C electric field. Find the force on it.', ['Use F = qE.', 'F = (4 × 10⁻⁶)(2 × 10⁵) = 0.8 N.'], '0.8 N']
            ],
            [
              ['easy', 'multiple_choice', 'Which direction do electric field lines point around a positive charge?', ['A) Inward', 'B) Outward', 'C) Clockwise', 'D) Nowhere'], 'B) Outward', 'Field lines point away from positive charges.'],
              ['medium', 'calculation', 'Find the electric field 0.30 m from a 1 × 10⁻⁶ C point charge.', null, 'About 1 × 10⁵ N/C', 'E = kq ÷ r² = (9 × 10⁹)(10⁻⁶) ÷ 0.09 = 1 × 10⁵ N/C.'],
              ['hard', 'short_answer', 'Why is electric potential energy negative for opposite charges that attract?', null, 'They do positive work as they move closer, releasing energy, so the stored energy becomes less than zero at very large separation.', 'Attraction lowers potential energy as the charges approach.']
            ],
            []
          )
        ]),
        C('Electric Current & Circuits', [
          OLD('sec-9-2', {
            vocab: [
              ['Conventional current', 'The flow of positive charge from high to low potential.'],
              ['Ammeter', 'A device that measures electric current.'],
              ['Voltmeter', 'A device that measures potential difference.']
            ],
            formulas: [
              ['Electric Power (Current & Resistance)', 'P = I² × R', 'P = I^2 R', 'P = power (W), I = current (A), R = resistance (Ω)', 'form-phys-18-1-power-i2r'],
              ['Electric Power (Voltage & Resistance)', 'P = V² ÷ R', 'P = \\dfrac{V^2}{R}', 'P = power (W), V = voltage (V), R = resistance (Ω)', 'form-phys-18-1-power-v2r']
            ],
            examples: [
              ['Current and Power', 'A 12 V battery is connected to a 4 Ω resistor. Find the current and the power used.', ['I = V ÷ R = 12 ÷ 4 = 3 A.', 'P = VI = 12 × 3 = 36 W.'], 'I = 3 A; P = 36 W']
            ],
            problems: [
              ['easy', 'multiple_choice', 'Which quantity is the flow of electric charge per second?', ['A) Voltage', 'B) Current', 'C) Resistance', 'D) Power'], 'B) Current', 'Current is charge per unit time, measured in amperes.'],
              ['medium', 'calculation', 'A 9 V battery is connected to a 3 Ω resistor. Find the current.', null, '3 A', 'I = V ÷ R = 9 ÷ 3 = 3 A.'],
              ['medium', 'short_answer', 'Why does a longer wire have more resistance than a short wire of the same material?', null, 'Electrons pass through more material and collide more often along the longer path.', 'Resistance increases with length.'],
            ]
          }),
          OLD('sec-9-3', {
            vocab: [
              ["Kirchhoff's loop rule", 'The sum of potential changes around any closed loop is zero.']
            ],
            examples: [
              ['Series Circuit Voltages', 'A 12 V battery drives a series circuit with 2 Ω and 4 Ω resistors. Find the current and each resistor voltage.', ['Total R = 2 + 4 = 6 Ω; I = 12 ÷ 6 = 2 A.', 'V across 2 Ω = 2 × 2 = 4 V; V across 4 Ω = 2 × 4 = 8 V.'], 'I = 2 A; V = 4 V and 8 V']
            ],
            problems: [
              ['easy', 'multiple_choice', 'In a parallel circuit, what is the same across every branch?', ['A) Current', 'B) Voltage', 'C) Resistance', 'D) Power'], 'B) Voltage', 'Each parallel branch connects directly across the same two nodes.'],
              ['medium', 'calculation', 'Two 6 Ω resistors are connected in parallel. Find the total resistance.', null, '3 Ω', '1/R_eq = 1/6 + 1/6 = 1/3, so R_eq = 3 Ω.'],
              ['hard', 'short_answer', 'Why do household outlets use parallel wiring instead of series wiring?', null, 'Each device gets the full voltage and can switch off without breaking the path for the others.', 'Parallel branches operate independently at the same voltage.']
            ]
          })
        ]),
        C('Magnetism & Electromagnetism', [
          OLD('sec-10-1', {
            examples: [
              ['Force on a Current-Carrying Wire', 'A 2 m wire carries 3 A at a right angle to a 0.4 T magnetic field. Find the magnetic force on it.', ['Use F = BIL.', 'F = 0.4 × 3 × 2 = 2.4 N.'], '2.4 N']
            ],
            problems: [
              ['easy', 'multiple_choice', 'What happens between two parallel wires carrying current in the same direction?', ['A) They repel', 'B) They attract', 'C) Nothing', 'D) They melt'], 'B) They attract', 'Their magnetic fields reinforce between them and pull the wires together.'],
              ['medium', 'calculation', 'A 0.5 m wire carries 4 A perpendicular to a 0.2 T field. Find the force on it.', null, '0.4 N', 'F = BIL = 0.2 × 4 × 0.5 = 0.4 N.'],
              ['medium', 'short_answer', 'How does a compass needle show the direction of a magnetic field?', null, 'Its north pole points along the field line at its location.', 'A compass aligns with the local magnetic field.'],
            ]
          }),
          OLD('sec-10-2', {
            examples: [
              ['Step-Down Transformer', 'A transformer has 200 turns on the primary at 120 V and 50 turns on the secondary. Find the secondary voltage.', ['Use V_s ÷ V_p = N_s ÷ N_p.', 'V_s = 120 × (50 ÷ 200) = 30 V.'], '30 V']
            ],
            problems: [
              ['easy', 'multiple_choice', 'What law gives the direction of an induced current that opposes the change causing it?', ['A) Ohm\'s law', 'B) Lenz\'s law', 'C) Boyle\'s law', 'D) Hooke\'s law'], 'B) Lenz\'s law', 'Lenz\'s law says induced current opposes the change in flux.'],
              ['medium', 'calculation', 'A transformer has 100 primary turns and 400 secondary turns. If primary voltage is 20 V, find the secondary voltage.', null, '80 V', 'V_s = V_p(N_s ÷ N_p) = 20 × (400 ÷ 100) = 80 V.'],
              ['hard', 'short_answer', 'Why does a transformer only work with alternating current?', null, 'Alternating current constantly changes magnetic flux in the core, which is needed to induce voltage in the secondary coil.', 'Induction needs a changing magnetic field, and AC changes direction constantly.']
            ]
          })
        ])
      ]
    },
    {
      title: 'Modern Physics',
      summary: 'Explore photons, atomic models, the nucleus, and nuclear energy.',
      chapters: [
        C('Quantum Nature of Light, The Atom & Nuclear Physics', [
          OLD('sec-11-1', {
            vocab: [
              ['Work function', 'The minimum energy needed to remove an electron from a metal.'],
              ['Threshold frequency', 'The minimum light frequency that can eject electrons in the photoelectric effect.'],
              ['Wave-particle duality', 'The idea that light and matter show both wave and particle properties.']
            ],
            replaceFormulas: true,
            formulas: [
              ['Photon Energy', 'E = h × f', 'E = h f', 'E = photon energy (J), h = Planck’s constant 6.63 × 10⁻³⁴ J·s, f = frequency (Hz)', 'form-phys-20-1-photon-energy'],
              ['Photon Energy from Wavelength', 'E = h × c ÷ λ', 'E = \\dfrac{h c}{\\lambda}', 'E = photon energy (J), h = Planck’s constant (J·s), c = speed of light (m/s), λ = wavelength (m)', 'form-phys-20-1-photon-energy-from-wavelen'],
              ['de Broglie Wavelength', 'λ = h ÷ (m × v)', '\\lambda = \\dfrac{h}{m v}', 'λ = matter wavelength (m), h = Planck’s constant (J·s), m = mass (kg), v = speed (m/s)', 'form-phys-20-1-de-broglie-wavelength'],
              ['Photoelectric Maximum KE', 'KE_max = h × f − φ', 'KE_{\\max} = h f - \\phi', 'KE_max = maximum electron kinetic energy (J), h = Planck’s constant (J·s), f = light frequency (Hz), φ = work function (J)', 'form-phys-20-1-photoelectric']
            ],
            examples: [
              ['Energy of a Photon', 'Find the energy of a photon with frequency 5 × 10¹⁴ Hz. Use h = 6.63 × 10⁻³⁴ J·s.', ['Use E = h f.', 'E = (6.63 × 10⁻³⁴)(5 × 10¹⁴) ≈ 3.32 × 10⁻¹⁹ J.'], 'About 3.32 × 10⁻¹⁹ J']
            ],
            problems: [
              ['easy', 'multiple_choice', 'The photoelectric effect shows that light behaves like what?', ['A) A wave only', 'B) A stream of particles called photons', 'C) Sound', 'D) A solid'], 'B) A stream of particles called photons', 'Light delivers energy in photon packets in the photoelectric effect.'],
              ['medium', 'calculation', 'Find the energy of a photon with frequency 4 × 10¹⁴ Hz.', null, 'About 2.65 × 10⁻¹⁹ J', 'E = h f = (6.63 × 10⁻³⁴)(4 × 10¹⁴) ≈ 2.65 × 10⁻¹⁹ J.'],
              ['hard', 'short_answer', 'Why does the photoelectric effect depend on frequency, not just brightness?', null, 'Each electron needs a minimum photon energy to escape, and photon energy depends on frequency; extra bright low-frequency light still cannot free electrons.', 'Photon energy is h f, so frequency must be high enough for electrons to escape.'],
            ]
          }),
          OLD('sec-11-2', {
            vocab: [
              ['Alpha decay', 'Emission of a helium nucleus from a radioactive nucleus.'],
              ['Beta decay', 'Emission of an electron or positron from a radioactive nucleus.'],
              ['Gamma decay', 'Emission of high-energy photons from an excited nucleus.'],
              ['Mass defect', 'The difference between the mass of a nucleus and its separate nucleons.'],
              ['Binding energy', 'The energy required to break a nucleus into its nucleons.']
            ],
            examples: [
              ['Remaining Carbon-14', 'Carbon-14 has a half-life of 5,730 years. What fraction remains after two half-lives?', ['After one half-life, 1/2 remains.', 'After two half-lives, (1/2)² = 1/4 remains.'], '1/4 remains']
            ],
            problems: [
              ['easy', 'multiple_choice', 'Which nuclear process powers the Sun?', ['A) Fission', 'B) Fusion', 'C) Burning', 'D) Induction'], 'B) Fusion', 'The Sun joins light nuclei into heavier ones and releases energy.'],
              ['medium', 'calculation', 'A sample has a half-life of 8 days. What fraction remains after 24 days?', null, '1/8', '24 days is three half-lives, so (1/2)³ = 1/8 remains.'],
              ['hard', 'short_answer', 'Why does nuclear fission release far more energy than burning coal?', null, 'Fission converts a small loss of mass into energy via E = mc², while burning rearranges electrons with tiny mass change.', 'Strong nuclear binding changes release energy from tiny mass losses multiplied by c².'],
            ]
          })
        ])
      ]
    }
  ]
};
