// standard-data.mjs — conceptual / CP Physics (14 chapters).
const C = (title, sections) => ({ title, sections });
const S = (title, facts, vocab, formulas, examples, problems, figures = []) => ({
  title, facts, vocab, formulas, examples, problems, figures
});

export default {
  id: 'physics-standard',
  title: 'Physics [Standard]',
  shortTitle: 'PHYSICS',
  tagline: 'Everyday Physics: Motion, Energy, Waves, Circuits & the World Around You',
  edition: 'CONCEPTUAL EDITION · RETRO-OS TEXTBOOK',
  gradeBand: 'High School · Standard / Conceptual',
  units: [
    {
      title: 'Foundations & Motion',
      summary: 'Start with how physics works, how to measure, and how to describe motion in plain English.',
      chapters: [
        C('Introduction to Physics & Measurements', [
          S('What Physics Studies & How Scientists Work',
            [
              'Physics is the study of matter, energy, motion, and forces in the natural world.',
              'Scientists use the scientific method: observe, ask a question, form a hypothesis, test it, and share the result.',
              'A model is a simple picture or idea that helps explain something too big or too small to see directly.'
            ],
            [
              ['Physics', 'The science that explains matter, energy, motion, and forces.'],
              ['Hypothesis', 'A testable prediction made before an experiment.'],
              ['Scientific method', 'The orderly steps used to investigate a question and check an answer.'],
              ["Control variable", "A factor kept unchanged during an experiment so it cannot skew the results."],
              ["Dependent variable", "The factor measured as the outcome in an experiment."],
              ["Independent variable", "The factor changed on purpose by the experimenter."]
            ],
            [
              ['Percent Error', 'percent error = (|measured − accepted| ÷ accepted) × 100%', '\\text{percent error} = \\dfrac{|\\text{measured} - \\text{accepted}|}{\\text{accepted}} \\times 100\\%', 'measured = your experimental value, accepted = known value']
            ],
            [
              { title: 'Find the Percent Error', prompt: 'A student measures a block as 48 g. The accepted mass is 50 g. What is the percent error?', steps: ['Find the difference: 50 − 48 = 2 g.', 'Divide by the accepted value and multiply by 100: (2 ÷ 50) × 100 = 4%.'], answer: '4% error' }
            ],
            [
              { d: 'easy', t: 'multiple_choice', p: 'Which step belongs to the scientific method?', c: ['A) Guess without testing', 'B) Test a hypothesis with an experiment', 'C) Ignore the data', 'D) Skip the question'], a: 'B) Test a hypothesis with an experiment', s: 'A hypothesis must be tested with evidence.' },
              { d: 'easy', t: 'short_answer', p: 'What is a model in physics?', a: 'A simple picture or idea that helps explain something hard to observe directly.', s: 'Models make complex things easier to picture and reason about.' }
            ]
          ),
          S('Measurements, Units & Precision',
            [
              'All measurements need a number and a unit, such as 12 meters or 5 seconds.',
              'SI units are the standard units used by scientists around the world: meter, kilogram, second, ampere, and kelvin.',
              'Accuracy means how close a measurement is to the true value; precision means how close repeated measurements are to each other.'
            ],
            [
              ['SI unit', 'A standard unit used in science, such as the meter or kilogram.'],
              ['Accuracy', 'How close a measurement is to the true or accepted value.'],
              ['Precision', 'How close repeated measurements are to one another.'],
              ["Significant figures", "The digits in a measurement that carry meaningful precision, including one estimated digit."],
              ["Uncertainty", "The estimated range within which a true measurement is expected to lie."]
            ],
            [
              ['Density', 'D = m ÷ V', 'D = \\dfrac{m}{V}', 'D = density (kg/m³), m = mass (kg), V = volume (m³)']
            ],
            [
              { title: 'Find Density', prompt: 'A stone has a mass of 300 g and a volume of 100 cm³. What is its density?', steps: ['Use the formula D = m ÷ V.', 'Divide: 300 g ÷ 100 cm³ = 3 g/cm³.'], answer: '3 g/cm³' }
            ],
            [
              { d: 'easy', t: 'multiple_choice', p: 'Which is the SI unit for mass?', c: ['A) Meter', 'B) Second', 'C) Kilogram', 'D) Liter'], a: 'C) Kilogram', s: 'The SI unit of mass is the kilogram.' },
              { d: 'medium', t: 'short_answer', p: 'A scale gives the same reading of 20.1 kg five times. Is the scale precise, and why?', a: 'Yes, it is precise because the repeated readings are very close to each other.', s: 'Precision compares repeated readings with each other.' }
            ]
          )
        ]),
        C('Motion in One Dimension (Speed & Velocity)', [
          S('Distance, Displacement, Speed & Velocity',
            [
              'Distance is the total path covered, while displacement is the straight-line change from start to finish and includes direction.',
              'Speed tells how fast distance is covered: speed equals distance divided by time.',
              'Velocity tells how fast displacement changes: velocity equals displacement divided by time, with a direction such as north or east.'
            ],
            [
              ['Distance', 'The total length of the path traveled.'],
              ['Displacement', 'The straight-line change in position from start to finish, with direction.'],
              ['Speed', 'Distance traveled per unit of time.'],
              ['Velocity', 'Displacement per unit of time, including direction.'],
              ["Scalar", "A physical quantity described by magnitude alone, with no direction."],
              ["Vector", "A physical quantity that has both magnitude and direction."],
              ["Average speed", "Total distance traveled divided by total elapsed time."],
              ["Average velocity", "Total displacement divided by total elapsed time, including direction."]
            ],
            [
              ['Average Speed', 'v = d ÷ t', 'v = \\dfrac{d}{t}', 'v = speed (m/s), d = distance (m), t = time (s)'],
              ['Average Velocity', 'v = Δx ÷ Δt', 'v = \\dfrac{\\Delta x}{\\Delta t}', 'v = velocity (m/s), Δx = displacement (m), Δt = time (s)']
            ],
            [
              { title: 'Speed on a Walk', prompt: 'A student walks 300 m in 150 s. What is the average speed?', steps: ['Write the formula: v = d ÷ t.', 'Divide: 300 m ÷ 150 s = 2 m/s.'], answer: '2 m/s' }
            ],
            [
              { d: 'easy', t: 'multiple_choice', p: 'A runner goes around a 400 m track once and stops at the start. What is the displacement?', c: ['A) 400 m', 'B) 200 m', 'C) 0 m', 'D) 100 m'], a: 'C) 0 m', s: 'Start and finish are the same point, so the straight-line change is zero.' },
              { d: 'medium', t: 'short_answer', p: 'A car travels 120 km north in 2 h. What is its average velocity?', a: '60 km/h north', s: 'Velocity = displacement ÷ time = 120 km ÷ 2 h = 60 km/h north.' }
            ],
            ['position-time-graph']
          ),
          S('Reading Position–Time Graphs',
            [
              'A position–time graph plots location on the vertical axis and time on the horizontal axis.',
              'The slope of a position–time graph gives the velocity of the object.',
              'A flat line means the object is at rest; a steeper slope means faster motion.'
            ],
            [
              ['Position–time graph', 'A graph that shows where an object is at each time.'],
              ['Slope', 'The rise of a graph line divided by its run.'],
              ['Reference point', 'The fixed point you measure position from.'],
              ["Constant velocity", "Motion in a straight line at an unchanging speed and direction."]
            ],
            [
              ['Slope', 'slope = rise ÷ run', '\\text{slope} = \\dfrac{\\text{rise}}{\\text{run}}', 'rise = change in position (m), run = change in time (s)']
            ],
            [
              { title: 'Velocity From a Graph', prompt: 'A position–time line rises from 0 m at 0 s to 20 m at 4 s. What is the velocity?', steps: ['Find the rise: 20 − 0 = 20 m.', 'Find the run: 4 − 0 = 4 s.', 'Divide: 20 m ÷ 4 s = 5 m/s.'], answer: '5 m/s' }
            ],
            [
              { d: 'easy', t: 'multiple_choice', p: 'What does a flat section on a position–time graph mean?', c: ['A) The object moves fast', 'B) The object is at rest', 'C) The object accelerates', 'D) The object falls'], a: 'B) The object is at rest', s: 'Position does not change while time passes, so velocity is zero.' },
              { d: 'medium', t: 'short_answer', p: 'A graph line rises 30 m in 6 s. What velocity does its slope show?', a: '5 m/s', s: 'Slope = rise ÷ run = 30 m ÷ 6 s = 5 m/s.' }
            ],
            ['position-time-graph']
          )
        ]),
        C('Acceleration & Gravity', [
          S('Acceleration',
            [
              'Acceleration is how quickly velocity changes; it happens when an object speeds up, slows down, or turns.',
              'Acceleration equals the change in velocity divided by the time taken.',
              'The unit of acceleration is meters per second squared (m/s²).',
              "The four kinematic equations relate displacement, velocity, acceleration, and time for motion with constant acceleration."
            ],
            [
              ['Acceleration', 'The rate at which velocity changes.'],
              ['Deceleration', 'Acceleration that slows an object down.'],
              ['Velocity–time graph', 'A graph of velocity against time; its slope is acceleration.'],
              ["Constant acceleration", "Acceleration that stays unchanged in magnitude and direction over time."],
              ["Initial velocity", "The velocity of an object at the start of a time interval."],
              ["Final velocity", "The velocity of an object at the end of a time interval."],
              ["Kinematic equations", "Equations relating displacement, initial velocity, final velocity, acceleration, and time under constant acceleration."]
            ],
            [
              ['Average Acceleration', 'a = (v_f − v_i) ÷ t', 'a = \\dfrac{v_f - v_i}{t}', 'a = acceleration (m/s²), v_f = final velocity (m/s), v_i = initial velocity (m/s), t = time (s)'],
              ["Kinematic Equation 1 — Velocity–Time", "v_f = v_i + a × t", "v_f = v_i + a t", "v_f = final velocity (m/s), v_i = initial velocity (m/s), a = acceleration (m/s²), t = time (s)", "form-phys-3-1-kinematic-1"],
              ["Kinematic Equation 2 — Displacement–Time", "Δx = v_i × t + ½ × a × t²", "\\Delta x = v_i t + \\tfrac{1}{2} a t^2", "Δx = displacement (m), v_i = initial velocity (m/s), a = acceleration (m/s²), t = time (s)", "form-phys-3-1-kinematic-2"],
              ["Kinematic Equation 3 — Time-Free Velocity", "v_f² = v_i² + 2 × a × Δx", "v_f^2 = v_i^2 + 2 a \\Delta x", "v_f = final velocity (m/s), v_i = initial velocity (m/s), a = acceleration (m/s²), Δx = displacement (m)", "form-phys-3-1-kinematic-3"],
              ["Kinematic Equation 4 — Average Velocity", "Δx = ((v_i + v_f) ÷ 2) × t", "\\Delta x = \\left(\\dfrac{v_i + v_f}{2}\\right) t", "Δx = displacement (m), v_i = initial velocity (m/s), v_f = final velocity (m/s), t = time (s)", "form-phys-3-1-kinematic-4"]
            ],
            [
              { title: 'Find Acceleration', prompt: 'A bicycle speeds up from 2 m/s to 10 m/s in 4 s. What is its acceleration?', steps: ['Find the change in velocity: 10 − 2 = 8 m/s.', 'Divide by time: 8 m/s ÷ 4 s = 2 m/s².'], answer: '2 m/s²' }
            ],
            [
              { d: 'easy', t: 'multiple_choice', p: 'A baseball slows down after it is hit. What is this called?', c: ['A) Speed', 'B) Deceleration', 'C) Displacement', 'D) Inertia'], a: 'B) Deceleration', s: 'Slowing down is negative acceleration, also called deceleration.' },
              { d: 'medium', t: 'short_answer', p: 'A car goes from 0 m/s to 20 m/s in 5 s. Find its acceleration.', a: '4 m/s²', s: 'a = (20 − 0) ÷ 5 = 4 m/s².' }
            ],
            ['velocity-time-graph']
          ),
          S('Gravity & Falling Objects',
            [
              'Gravity pulls every object toward Earth, giving falling objects a downward acceleration of about 9.8 m/s².',
              'Weight is the force of gravity on an object and is measured in newtons.',
              'Without air resistance, a heavy object and a light object fall at the same rate.'
            ],
            [
              ['Gravity', 'The attractive force that pulls objects toward Earth or another mass.'],
              ['Free fall', 'Motion under gravity alone, with air resistance ignored.'],
              ['Air resistance', 'The upward push of air against a moving object.']
            ],
            [
              ['Weight', 'w = m × g', 'w = m \\times g', 'w = weight (N), m = mass (kg), g = 9.8 m/s²']
            ],
            [
              { title: 'Find Weight', prompt: 'A backpack has a mass of 8 kg. What is its weight on Earth?', steps: ['Use w = m × g.', 'Multiply: 8 kg × 9.8 m/s² = 78.4 N.'], answer: '78.4 N' }
            ],
            [
              { d: 'easy', t: 'multiple_choice', p: 'Ignoring air resistance, which falls with the greater acceleration?', c: ['A) A bowling ball', 'B) A feather', 'C) A soccer ball', 'D) All fall at the same rate'], a: 'D) All fall at the same rate', s: 'Gravity gives every object the same acceleration when air resistance is ignored.' },
              { d: 'medium', t: 'short_answer', p: 'A 5 kg box sits on a table. What is its weight?', a: '49 N', s: 'w = m × g = 5 × 9.8 = 49 N.' }
            ],
            ['velocity-time-graph']
          )
        ])
      ]
    },
    {
      title: 'Forces, Energy & Momentum',
      summary: 'Use forces, work, energy, and momentum to explain why objects move, stop, or bounce.',
      chapters: [
        C('Forces & Newton\'s Laws of Motion', [
          S('What Is a Force? Balanced & Unbalanced Forces',
            [
              'A force is a push or a pull that can start, stop, or change the motion of an object.',
              'Balanced forces cancel out, so the net force is zero and motion does not change.',
              'Unbalanced forces leave a net force and cause an object to speed up, slow down, or turn.',
              "Friction force equals the coefficient of friction times the normal force: f = μN."
            ],
            [
              ['Force', 'A push or a pull on an object.'],
              ['Net force', 'The total force left after all forces are combined.'],
              ['Newton', 'The SI unit of force; 1 N is the force that gives 1 kg an acceleration of 1 m/s².'],
              ["Balanced forces", "Equal and opposite forces acting on an object that produce a net force of zero."],
              ["Unbalanced forces", "Forces whose vector sum is nonzero, causing a change in motion."],
              ["Friction", "A contact force that opposes relative sliding between surfaces."],
              ["Normal force", "The support force exerted perpendicular to a surface in contact with an object."]
            ],
            [
              ['Net Force', 'F_net = F_applied − F_friction', 'F_{\\text{net}} = F_{\\text{applied}} - F_{\\text{friction}}', 'F_net = net force (N), F_applied = push or pull (N), F_friction = opposing force (N)'],
              ["Friction Force", "f = μ × N", "f = \\mu N", "f = friction force (N), μ = coefficient of friction, N = normal force (N)", "form-phys-4-1-friction"]
            ],
            [
              { title: 'Net Force in a Tug-of-War', prompt: 'Team A pulls with 50 N to the right and Team B pulls with 30 N to the left. What is the net force?', steps: ['Subtract the opposite forces: 50 − 30 = 20 N.', 'The larger force points right, so the net force points right.'], answer: '20 N to the right' }
            ],
            [
              { d: 'easy', t: 'multiple_choice', p: 'A box sits still on a table. What is the net force on it?', c: ['A) 10 N', 'B) 0 N', 'C) 9.8 N', 'D) It cannot be known'], a: 'B) 0 N', s: 'The forces are balanced, so the net force is zero.' },
              { d: 'medium', t: 'short_answer', p: 'A wagon is pushed right with 40 N while friction pulls left with 15 N. Find the net force.', a: '25 N to the right', s: 'F_net = 40 − 15 = 25 N to the right.' }
            ],
            ['free-body-incline']
          ),
          S('Newton\'s Three Laws of Motion',
            [
              'Newton\'s first law says an object stays at rest or keeps moving in a straight line unless a net force acts on it.',
              'Newton\'s second law says force equals mass times acceleration.',
              'Newton\'s third law says every action force has an equal and opposite reaction force.'
            ],
            [
              ['Inertia', 'The tendency of an object to resist a change in its motion.'],
              ['Newton\'s first law', 'An object keeps its state of motion unless a net force acts on it.'],
              ['Newton\'s third law', 'For every action force there is an equal and opposite reaction force.'],
              ["Action–reaction pair", "Two equal and opposite forces exerted on two different objects by each other."],
              ["Tension", "The pulling force transmitted along a taut rope, string, or cable."]
            ],
            [
              ['Newton\'s Second Law', 'F = m × a', 'F = m \\times a', 'F = net force (N), m = mass (kg), a = acceleration (m/s²)']
            ],
            [
              { title: 'Force on a Cart', prompt: 'A 10 kg cart accelerates at 3 m/s². What net force acts on it?', steps: ['Use Newton\'s second law: F = m × a.', 'Multiply: 10 kg × 3 m/s² = 30 N.'], answer: '30 N' }
            ],
            [
              { d: 'easy', t: 'multiple_choice', p: 'A book stays still on a desk until you push it. Which law explains this?', c: ['A) First law', 'B) Second law', 'C) Third law', 'D) Law of gravity'], a: 'A) First law', s: 'The first law describes inertia and resistance to changes in motion.' },
              { d: 'medium', t: 'short_answer', p: 'A 4 kg ball is pushed with a net force of 12 N. What is its acceleration?', a: '3 m/s²', s: 'a = F ÷ m = 12 N ÷ 4 kg = 3 m/s².' }
            ],
            []
          )
        ]),
        C('Gravity, Weight & Orbits', [
          S('Gravity & Weight',
            [
              'Gravity is a pull between masses, and near Earth it pulls objects downward.',
              'Mass is the amount of matter in an object and does not change with location.',
              'Weight is the force of gravity on an object and changes when gravity changes.'
            ],
            [
              ['Mass', 'The amount of matter in an object, measured in kilograms.'],
              ['Weight', 'The force of gravity on an object, measured in newtons.'],
              ['Gravitational field strength', 'The gravity force on each kilogram of mass, about 9.8 N/kg on Earth.']
            ],
            [
              ['Weight', 'w = m × g', 'w = m \\times g', 'w = weight (N), m = mass (kg), g = gravitational field strength (N/kg)']
            ],
            [
              { title: 'Weight on Earth', prompt: 'A student has a mass of 60 kg. What is the student\'s weight on Earth?', steps: ['Use w = m × g with g = 9.8 N/kg.', 'Multiply: 60 kg × 9.8 N/kg = 588 N.'], answer: '588 N' }
            ],
            [
              { d: 'easy', t: 'multiple_choice', p: 'Which value does NOT change when an astronaut goes to the Moon?', c: ['A) Weight', 'B) Mass', 'C) Gravitational pull', 'D) Force on a scale'], a: 'B) Mass', s: 'Mass is the amount of matter and stays the same everywhere.' },
              { d: 'medium', t: 'short_answer', p: 'What is the weight of a 60 kg astronaut on the Moon, where g = 1.6 N/kg?', a: '96 N', s: 'w = m × g = 60 kg × 1.6 N/kg = 96 N.' }
            ],
            []
          ),
          S('Orbits & Satellites',
            [
              'An orbit is a curved path that one object takes around a larger object because of gravity.',
              'A satellite stays in orbit when its forward speed balances the inward pull of gravity.',
              'Centripetal force is the inward force that keeps an object moving in a circle.',
              "Universal gravitation and centripetal formulas describe the forces and accelerations in orbital motion."
            ],
            [
              ['Orbit', 'A curved path around a larger object caused by gravity.'],
              ['Satellite', 'An object that orbits a planet or star.'],
              ['Centripetal force', 'The inward force that keeps an object moving in a circle.'],
              ["Universal gravitation", "The attractive force acting between every pair of masses in the universe."],
              ["Centripetal acceleration", "Inward acceleration directed toward the center of a circular path."]
            ],
            [
              ['Orbital Speed', 'v = (2πr) ÷ T', 'v = \\dfrac{2 \\pi r}{T}', 'v = orbital speed (m/s), r = orbit radius (m), T = time for one orbit (s)'],
              ["Universal Gravitation", "F = G × m₁ × m₂ ÷ d²", "F = G \\dfrac{m_1 m_2}{d^2}", "F = gravitational force (N), G = gravitational constant, m₁, m₂ = masses (kg), d = distance between centers (m)", "form-phys-5-2-universal-gravitation"],
              ["Centripetal Acceleration", "a_c = v² ÷ r", "a_c = \\dfrac{v^2}{r}", "a_c = centripetal acceleration (m/s²), v = speed (m/s), r = radius (m)", "form-phys-5-2-centripetal-accel"],
              ["Centripetal Force", "F_c = m × v² ÷ r", "F_c = \\dfrac{m v^2}{r}", "F_c = centripetal force (N), m = mass (kg), v = speed (m/s), r = radius (m)", "form-phys-5-2-centripetal-force"]
            ],
            [
              { title: 'Speed of a Satellite', prompt: 'A satellite orbits at radius 7,000,000 m and takes 5,800 s for one orbit. What is its speed?', steps: ['Find the orbit distance: 2 × 3.14 × 7,000,000 ≈ 43,960,000 m.', 'Divide by the time: 43,960,000 ÷ 5,800 ≈ 7,580 m/s.'], answer: 'About 7,580 m/s' }
            ],
            [
              { d: 'easy', t: 'multiple_choice', p: 'What force keeps the Moon in orbit around Earth?', c: ['A) Friction', 'B) Magnetism', 'C) Gravity', 'D) Air pressure'], a: 'C) Gravity', s: 'Earth\'s gravity pulls the Moon inward and keeps it in orbit.' },
              { d: 'medium', t: 'short_answer', p: 'Why does a satellite not fall straight down to Earth?', a: 'It moves sideways fast enough that its curved fall matches the curve of Earth.', s: 'The forward speed and gravity together make a curved orbit.' }
            ],
            ['circular-motion']
          )
        ]),
        C('Work, Energy & Simple Machines', [
          S('Work & Power',
            [
              'Work happens when a force moves an object in the direction of the force.',
              'Work equals force times distance, and it is measured in joules.',
              'Power is how fast work is done: power equals work divided by time.'
            ],
            [
              ['Work', 'The energy transferred when a force moves an object through a distance.'],
              ['Power', 'The rate at which work is done or energy is transferred.'],
              ['Joule', 'The SI unit of work and energy.'],
              ["Efficiency", "The ratio of useful energy or work output to total energy or work input, often expressed as a percent."],
              ["Watt", "The SI unit of power, equal to one joule per second."]
            ],
            [
              ['Work', 'W = F × d', 'W = F \\times d', 'W = work (J), F = force (N), d = distance (m)'],
              ['Power', 'P = W ÷ t', 'P = \\dfrac{W}{t}', 'P = power (W), W = work (J), t = time (s)']
            ],
            [
              { title: 'Work and Power on a Box', prompt: 'A worker pushes a box with 20 N for 5 m in 10 s. Find the work and the power.', steps: ['Work: W = F × d = 20 N × 5 m = 100 J.', 'Power: P = W ÷ t = 100 J ÷ 10 s = 10 W.'], answer: '100 J of work and 10 W of power' }
            ],
            [
              { d: 'easy', t: 'multiple_choice', p: 'What is the unit of work?', c: ['A) Watt', 'B) Joule', 'C) Newton', 'D) Meter'], a: 'B) Joule', s: 'Work and energy are measured in joules.' },
              { d: 'medium', t: 'short_answer', p: 'A machine does 600 J of work in 20 s. What is its power?', a: '30 W', s: 'P = W ÷ t = 600 J ÷ 20 s = 30 W.' }
            ],
            []
          ),
          S('Energy & Simple Machines',
            [
              'Kinetic energy is the energy of motion, and it depends on mass and speed.',
              'Potential energy is stored energy due to an object\'s height above the ground.',
              'A simple machine makes work easier by changing the size or direction of a force.',
              "Conservation of mechanical energy means initial kinetic plus potential energy equals final kinetic plus potential energy."
            ],
            [
              ['Kinetic energy', 'Energy that an object has because it is moving.'],
              ['Potential energy', 'Stored energy that an object has because of its position or height.'],
              ['Simple machine', 'A tool such as a lever, pulley, or ramp that makes work easier.'],
              ["Conservation of mechanical energy", "The principle that total mechanical energy stays constant when only conservative forces do work."],
              ["Mechanical energy", "The sum of kinetic energy and potential energy in a system."],
              ["Inclined plane", "A sloped surface used to raise loads with less input force over a longer distance."],
              ["Lever", "A rigid bar that pivots around a fulcrum to multiply force or change direction."],
              ["Pulley", "A grooved wheel that changes the direction or mechanical advantage of a rope force."]
            ],
            [
              ['Kinetic Energy', 'KE = ½ × m × v²', 'KE = \\tfrac{1}{2} m v^2', 'KE = kinetic energy (J), m = mass (kg), v = speed (m/s)'],
              ['Potential Energy', 'PE = m × g × h', 'PE = m g h', 'PE = potential energy (J), m = mass (kg), g = 9.8 m/s², h = height (m)'],
              ["Conservation of Mechanical Energy", "KE_i + PE_i = KE_f + PE_f", "KE_i + PE_i = KE_f + PE_f", "KE_i, PE_i = initial kinetic/potential energy (J); KE_f, PE_f = final kinetic/potential energy (J)", "form-phys-6-2-mech-energy-cons"]
            ],
            [
              { title: 'Potential Energy on a Shelf', prompt: 'A 2 kg book sits on a shelf 3 m above the floor. What is its potential energy?', steps: ['Use PE = m × g × h.', 'Multiply: 2 kg × 9.8 m/s² × 3 m = 58.8 J.'], answer: '58.8 J' }
            ],
            [
              { d: 'easy', t: 'multiple_choice', p: 'A ramp is an example of which of these?', c: ['A) Simple machine', 'B) Wave', 'C) Circuit', 'D) Magnet'], a: 'A) Simple machine', s: 'A ramp is an inclined plane, a simple machine.' },
              { d: 'medium', t: 'short_answer', p: 'A 4 kg ball moves at 5 m/s. What is its kinetic energy?', a: '50 J', s: 'KE = ½ × 4 × 5² = 0.5 × 4 × 25 = 50 J.' }
            ],
            ['energy-conservation']
          )
        ]),
        C('Momentum & Collisions', [
          S('Momentum & Impulse',
            [
              'Momentum is mass in motion: momentum equals mass times velocity.',
              'Impulse is force times the time it acts, and it changes an object\'s momentum.',
              'A longer stopping time lowers the force needed to stop a moving object.'
            ],
            [
              ['Momentum', 'The product of an object\'s mass and velocity.'],
              ['Impulse', 'The product of force and the time over which it acts.'],
              ['Collision', 'An event where two or more objects push on each other.'],
              ["Impulse–momentum theorem", "The principle that the impulse applied to an object equals its change in momentum."],
              ["Isolated system", "A system experiencing no net external force."]
            ],
            [
              ['Momentum', 'p = m × v', 'p = m \\times v', 'p = momentum (kg·m/s), m = mass (kg), v = velocity (m/s)'],
              ['Impulse', 'Impulse = F × t', '\\text{Impulse} = F \\times t', 'Impulse = change in momentum (N·s), F = force (N), t = time (s)']
            ],
            [
              { title: 'Momentum of a Car', prompt: 'A 1,200 kg car moves at 15 m/s. What is its momentum?', steps: ['Use p = m × v.', 'Multiply: 1,200 kg × 15 m/s = 18,000 kg·m/s.'], answer: '18,000 kg·m/s' }
            ],
            [
              { d: 'easy', t: 'multiple_choice', p: 'Which unit is used for momentum?', c: ['A) kg·m/s', 'B) N', 'C) J', 'D) W'], a: 'A) kg·m/s', s: 'Momentum is mass times velocity, so kg times m/s.' },
              { d: 'medium', t: 'short_answer', p: 'Why do airbags reduce injury in a crash?', a: 'They increase the time of the stop, which lowers the force on the passenger.', s: 'For the same change in momentum, a longer time gives a smaller force.' }
            ],
            ['momentum-collision']
          ),
          S('Conservation of Momentum',
            [
              'In a collision with no outside forces, total momentum before equals total momentum after.',
              'In an elastic collision, objects bounce apart and kinetic energy is also conserved.',
              'In an inelastic collision, objects may stick together and kinetic energy changes to heat or sound.'
            ],
            [
              ['Conservation of momentum', 'The rule that total momentum stays the same when no outside force acts.'],
              ['Elastic collision', 'A collision where objects bounce and kinetic energy is conserved.'],
              ['Inelastic collision', 'A collision where objects stick or deform and kinetic energy is not conserved.']
            ],
            [
              ['Momentum in a Perfectly Inelastic Collision', 'm₁v₁ + m₂v₂ = (m₁ + m₂)v′', 'm_1 v_1 + m_2 v_2 = (m_1 + m_2) v\' ', 'm = mass (kg), v = velocity (m/s), v′ = shared velocity after collision (m/s)']
            ],
            [
              { title: 'Carts That Stick Together', prompt: 'A 2 kg cart moving at 6 m/s hits a 4 kg cart at rest and they stick together. What is their shared speed?', steps: ['Momentum before: 2 kg × 6 m/s + 4 kg × 0 = 12 kg·m/s.', 'Total mass after: 2 + 4 = 6 kg.', 'Divide: 12 ÷ 6 = 2 m/s.'], answer: '2 m/s' }
            ],
            [
              { d: 'easy', t: 'multiple_choice', p: 'Two clay balls collide and stick together. What type of collision is this?', c: ['A) Elastic', 'B) Inelastic', 'C) Perfectly elastic', 'D) No collision'], a: 'B) Inelastic', s: 'Sticking together is an inelastic collision.' },
              { d: 'medium', t: 'short_answer', p: 'A 1 kg cart at 4 m/s hits a 1 kg cart at rest and they stick. What is their final speed?', a: '2 m/s', s: 'Total momentum = 4 kg·m/s; total mass = 2 kg; 4 ÷ 2 = 2 m/s.' }
            ],
            ['momentum-collision']
          )
        ])
      ]
    },
    {
      title: 'Heat, Waves & Light',
      summary: 'Explain warmth, sound, and light as energy that moves from place to place.',
      chapters: [
        C('Thermal Energy & Heat', [
          S('Temperature & Thermal Energy',
            [
              'Temperature measures the average kinetic energy of the particles in a substance.',
              'Thermal energy is the total kinetic energy of all the particles in an object.',
              'Heat flows naturally from a hotter object to a cooler object until they reach the same temperature.'
            ],
            [
              ['Temperature', 'A measure of the average kinetic energy of particles.'],
              ['Thermal energy', 'The total kinetic energy of all particles in a substance.'],
              ['Heat', 'Energy that moves from a hotter object to a cooler object.'],
              ["Specific heat capacity", "The heat required to raise the temperature of one kilogram of a substance by one degree Celsius or kelvin."],
              ["Thermal equilibrium", "The state in which two objects in thermal contact have the same temperature and no net heat flows."]
            ],
            [
              ['Heat Gained or Lost', 'Q = m × c × ΔT', 'Q = m c \\Delta T', 'Q = heat (J), m = mass (kg), c = specific heat (J/kg·°C), ΔT = temperature change (°C)']
            ],
            [
              { title: 'Heat Water', prompt: 'How much heat is needed to warm 2 kg of water by 10°C? Use c = 4,200 J/kg·°C.', steps: ['Use Q = m × c × ΔT.', 'Multiply: 2 × 4,200 × 10 = 84,000 J.'], answer: '84,000 J' }
            ],
            [
              { d: 'easy', t: 'multiple_choice', p: 'Which way does heat flow between a hot mug and cool air?', c: ['A) From air to mug', 'B) From mug to air', 'C) Both directions equally', 'D) It does not flow'], a: 'B) From mug to air', s: 'Heat always moves from hotter to cooler objects.' },
              { d: 'medium', t: 'short_answer', p: 'What happens to particle motion when a substance gets hotter?', a: 'Particles move faster on average.', s: 'Temperature is the average kinetic energy of particles.' }
            ],
            []
          ),
          S('Heat Transfer & Changes of State',
            [
              'Conduction moves heat through direct contact between particles.',
              'Convection moves heat by the flow of a liquid or gas, and radiation moves heat by electromagnetic waves.',
              'Melting and boiling take in energy without changing temperature until the change of state is complete.',
              "Heat of vaporization is the heat needed to change a unit mass from liquid to gas at its boiling point."
            ],
            [
              ['Conduction', 'Heat transfer by direct contact between particles.'],
              ['Convection', 'Heat transfer by the movement of a liquid or gas.'],
              ['Radiation', 'Heat transfer by waves that can travel through empty space.'],
              ["Heat of fusion", "The heat required to melt (or released when freezing) a unit mass of a substance at its melting point."],
              ["Heat of vaporization", "The heat required to vaporize (or released when condensing) a unit mass of a substance at its boiling point."]
            ],
            [
              ['Heat of Fusion', 'Q = m × L_f', 'Q = m \\times L_f', 'Q = heat to melt (J), m = mass (kg), L_f = heat of fusion (J/kg)'],
              ["Heat of Vaporization", "Q = m × L_v", "Q = m L_v", "Q = heat (J), m = mass (kg), L_v = heat of vaporization (J/kg)", "form-phys-8-2-heat-of-vaporization"]
            ],
            [
              { title: 'Melt Ice', prompt: 'How much heat melts 0.5 kg of ice at 0°C? Use L_f = 334,000 J/kg.', steps: ['Use Q = m × L_f.', 'Multiply: 0.5 kg × 334,000 J/kg = 167,000 J.'], answer: '167,000 J' }
            ],
            [
              { d: 'easy', t: 'multiple_choice', p: 'How does the Sun warm Earth through empty space?', c: ['A) Conduction', 'B) Convection', 'C) Radiation', 'D) Melting'], a: 'C) Radiation', s: 'Radiation can travel through empty space as waves.' },
              { d: 'medium', t: 'short_answer', p: 'Why does water stay at 100°C while it boils?', a: 'The added energy goes into changing liquid to gas instead of raising temperature.', s: 'Energy during a change of state breaks attractions between particles.' }
            ],
            []
          )
        ]),
        C('Waves & Wave Properties', [
          S('What Is a Wave?',
            [
              'A wave carries energy from place to place without carrying the medium along with it.',
              'In a transverse wave, particles move back and forth across the direction of the wave.',
              'Wavelength is the distance between two matching points on a wave, and amplitude is its height from the rest line.'
            ],
            [
              ['Wave', 'A disturbance that carries energy through space or matter.'],
              ['Medium', 'The material a wave travels through.'],
              ['Transverse wave', 'A wave where particles move across the direction the wave travels.'],
              ["Amplitude", "The maximum displacement of a wave from its equilibrium position."],
              ["Wavelength", "The distance between two consecutive matching points on a wave, such as crest to crest."],
              ["Longitudinal wave", "A wave in which particles oscillate parallel to the direction of wave propagation."]
            ],
            [
              ['Wave Speed', 'v = f × λ', 'v = f \\lambda', 'v = wave speed (m/s), f = frequency (Hz), λ = wavelength (m)']
            ],
            [
              { title: 'Wave Speed', prompt: 'A wave has a frequency of 2 Hz and a wavelength of 3 m. What is its speed?', steps: ['Use v = f × λ.', 'Multiply: 2 Hz × 3 m = 6 m/s.'], answer: '6 m/s' }
            ],
            [
              { d: 'easy', t: 'multiple_choice', p: 'What does a wave carry from one place to another?', c: ['A) Matter', 'B) Energy', 'C) Weight', 'D) Charge only'], a: 'B) Energy', s: 'Waves transfer energy, not the medium itself.' },
              { d: 'medium', t: 'short_answer', p: 'A wave has a frequency of 5 Hz and a wavelength of 2 m. Find its speed.', a: '10 m/s', s: 'v = f × λ = 5 × 2 = 10 m/s.' }
            ],
            ['transverse-wave']
          ),
          S('Wave Behaviors',
            [
              'Reflection happens when a wave bounces off a surface.',
              'Refraction happens when a wave bends as it enters a new medium and changes speed.',
              'Diffraction happens when a wave spreads out after passing an edge or an opening.'
            ],
            [
              ['Reflection', 'The bouncing of a wave off a surface.'],
              ['Refraction', 'The bending of a wave when its speed changes in a new medium.'],
              ['Diffraction', 'The spreading of a wave around an edge or through a gap.'],
              ["Period", "The time required for one complete wave cycle."],
              ["Frequency", "The number of complete wave cycles passing a point per second, measured in hertz."],
              ["Standing wave", "A wave pattern formed by interference that appears to oscillate in place with fixed nodes and antinodes."],
              ["Node", "A point of zero displacement along a standing wave."],
              ["Antinode", "A point of maximum displacement along a standing wave."]
            ],
            [
              ['Frequency and Period', 'f = 1 ÷ T', 'f = \\dfrac{1}{T}', 'f = frequency (Hz), T = period (s)']
            ],
            [
              { title: 'Find Frequency', prompt: 'A wave repeats every 0.5 s. What is its frequency?', steps: ['Use f = 1 ÷ T.', 'Divide: 1 ÷ 0.5 s = 2 Hz.'], answer: '2 Hz' }
            ],
            [
              { d: 'easy', t: 'multiple_choice', p: 'Sound bending around a doorway is an example of what?', c: ['A) Reflection', 'B) Diffraction', 'C) Absorption', 'D) Melting'], a: 'B) Diffraction', s: 'Waves spread out around edges and through openings.' },
              { d: 'medium', t: 'short_answer', p: 'A wave has a period of 0.25 s. What is its frequency?', a: '4 Hz', s: 'f = 1 ÷ 0.25 = 4 Hz.' }
            ],
            ['transverse-wave']
          )
        ]),
        C('Sound', [
          S('Sound Waves & Speed',
            [
              'Sound is a vibration that travels as a longitudinal wave through a medium.',
              'Sound needs a medium, so it cannot travel through the vacuum of space.',
              'Pitch depends on frequency and loudness depends on amplitude.'
            ],
            [
              ['Sound wave', 'A longitudinal wave caused by vibrating matter.'],
              ['Pitch', 'How high or low a sound is; it depends on frequency.'],
              ['Loudness', 'How strong a sound seems; it depends on amplitude.']
            ],
            [
              ['Wave Speed', 'v = f × λ', 'v = f \\lambda', 'v = sound speed (m/s), f = frequency (Hz), λ = wavelength (m)']
            ],
            [
              { title: 'Wavelength of a Tone', prompt: 'A 440 Hz tone travels at 343 m/s. What is its wavelength?', steps: ['Rearrange v = f × λ to λ = v ÷ f.', 'Divide: 343 m/s ÷ 440 Hz ≈ 0.78 m.'], answer: 'About 0.78 m' }
            ],
            [
              { d: 'easy', t: 'multiple_choice', p: 'Can sound travel through empty space?', c: ['A) Yes, very fast', 'B) Yes, slowly', 'C) No, it needs a medium', 'D) Only at night'], a: 'C) No, it needs a medium', s: 'Sound is a vibration of matter, so it needs particles to pass through.' },
              { d: 'medium', t: 'short_answer', p: 'Why does sound travel faster in steel than in air?', a: 'Particles in steel are closer together and pass vibrations along faster.', s: 'Tighter bonds transfer vibrations more quickly.' }
            ],
            ['transverse-wave']
          ),
          S('Echoes, Resonance & Hearing',
            [
              'An echo is a sound wave that reflects from a surface and returns to your ear.',
              'Resonance happens when an object vibrates strongly because it matches the frequency of a driving wave.',
              'Loudness is measured in decibels, and long exposure above about 85 dB can damage hearing.'
            ],
            [
              ['Echo', 'A reflected sound wave heard again after it bounces back.'],
              ['Resonance', 'A strong vibration that occurs when a wave matches an object\'s natural frequency.'],
              ['Decibel', 'The unit used to measure sound loudness.']
            ],
            [
              ['Echo Distance', 'd = (v × t) ÷ 2', 'd = \\dfrac{v \\times t}{2}', 'd = distance to surface (m), v = sound speed (m/s), t = round-trip time (s)']
            ],
            [
              { title: 'Distance to a Cliff', prompt: 'A shout echoes back after 0.5 s. Sound travels at 340 m/s. How far is the cliff?', steps: ['Find the round-trip distance: 340 m/s × 0.5 s = 170 m.', 'Divide by 2 for one way: 170 ÷ 2 = 85 m.'], answer: '85 m' }
            ],
            [
              { d: 'easy', t: 'multiple_choice', p: 'Which unit measures sound loudness?', c: ['A) Hertz', 'B) Decibel', 'C) Joule', 'D) Volt'], a: 'B) Decibel', s: 'Loudness is measured in decibels (dB).' },
              { d: 'medium', t: 'short_answer', p: 'A sound reflects from a wall and returns in 0.6 s. With v = 340 m/s, how far is the wall?', a: '102 m', s: 'd = (340 × 0.6) ÷ 2 = 204 ÷ 2 = 102 m.' }
            ],
            []
          )
        ]),
        C('Light & the Electromagnetic Spectrum', [
          S('Light, Reflection & Refraction',
            [
              'Light is an electromagnetic wave that travels in straight lines through a uniform material.',
              'Reflection follows the rule that the angle of incidence equals the angle of reflection.',
              'Refraction happens when light enters a new material, changes speed, and bends.',
              "The law of reflection states that the angle of incidence equals the angle of reflection."
            ],
            [
              ['Reflection', 'The bouncing of light off a surface.'],
              ['Refraction', 'The bending of light when it changes speed in a new material.'],
              ['Electromagnetic wave', 'A wave made of vibrating electric and magnetic fields.'],
              ["Angle of incidence", "The angle between an incoming ray and the normal line perpendicular to the surface."],
              ["Angle of reflection", "The angle between a reflected ray and the normal line perpendicular to the surface."],
              ["Refractive index", "The ratio of the speed of light in a vacuum to its speed in a medium."]
            ],
            [
              ['Index of Refraction', 'n = c ÷ v', 'n = \\dfrac{c}{v}', 'n = index of refraction, c = speed of light in vacuum (3 × 10⁸ m/s), v = speed in material (m/s)'],
              ["Law of Reflection", "θ_i = θ_r", "\\theta_i = \\theta_r", "θ_i = angle of incidence, θ_r = angle of reflection", "form-phys-11-1-law-of-reflection"]
            ],
            [
              { title: 'Index of Refraction of Glass', prompt: 'Light travels at 2 × 10⁸ m/s in glass. What is the index of refraction?', steps: ['Use n = c ÷ v.', 'Divide: (3 × 10⁸) ÷ (2 × 10⁸) = 1.5.'], answer: '1.5' }
            ],
            [
              { d: 'easy', t: 'multiple_choice', p: 'A straw looks bent in a glass of water because of what?', c: ['A) Reflection', 'B) Refraction', 'C) Conduction', 'D) Diffraction'], a: 'B) Refraction', s: 'Light bends as it moves between water and air.' },
              { d: 'medium', t: 'short_answer', p: 'Why does a diamond sparkle so much?', a: 'It bends and reflects light many times inside, sending it out in many directions.', s: 'A high index of refraction causes strong bending and internal reflection.' }
            ],
            ['refraction-lens']
          ),
          S('Electromagnetic Spectrum & Color',
            [
              'The electromagnetic spectrum lists waves from long-wavelength radio waves to short-wavelength gamma rays.',
              'Visible light sits between infrared and ultraviolet, and red has the longest visible wavelength.',
              'An object looks red because it reflects red light and absorbs most other colors.'
            ],
            [
              ['Electromagnetic spectrum', 'The full range of electromagnetic waves arranged by wavelength and frequency.'],
              ['Wavelength', 'The distance between two matching points on a wave.'],
              ['Visible light', 'The small range of electromagnetic waves that human eyes can see.'],
              ["Focal point", "The point where parallel light rays converge (or appear to diverge from) after passing a lens or mirror."]
            ],
            [
              ['Wave Speed', 'v = f × λ', 'v = f \\lambda', 'v = speed (m/s), f = frequency (Hz), λ = wavelength (m)']
            ],
            [
              { title: 'Frequency of Red Light', prompt: 'Red light has a wavelength of 6 × 10⁻⁷ m. What is its frequency? Use c = 3 × 10⁸ m/s.', steps: ['Rearrange v = f × λ to f = v ÷ λ.', 'Divide: (3 × 10⁸) ÷ (6 × 10⁻⁷) = 5 × 10¹⁴ Hz.'], answer: '5 × 10¹⁴ Hz' }
            ],
            [
              { d: 'easy', t: 'multiple_choice', p: 'Which color of visible light has the longest wavelength?', c: ['A) Violet', 'B) Blue', 'C) Green', 'D) Red'], a: 'D) Red', s: 'Red sits at the long-wavelength end of visible light.' },
              { d: 'medium', t: 'short_answer', p: 'Why does a leaf look green in white light?', a: 'It reflects green light and absorbs most other colors.', s: 'The color you see is the light reflected to your eyes.' }
            ],
            ['refraction-lens']
          )
        ])
      ]
    },
    {
      title: 'Electricity, Magnetism & Modern Physics',
      summary: 'Charge, circuits, and magnets come together to power everyday machines and reveal the atom.',
      chapters: [
        C('Static Electricity', [
          S('Electric Charge & Forces',
            [
              'There are two kinds of electric charge, positive and negative, and like charges repel while opposite charges attract.',
              'Static electricity is a buildup of charge that moved by friction or contact and is not flowing.',
              'An electric field is the space around a charge where another charge feels an electric force.'
            ],
            [
              ['Electric charge', 'A property of matter that comes in positive and negative types and creates electric forces.'],
              ['Static electricity', 'A buildup of electric charge on an object.'],
              ['Electric field', 'The region around a charge where another charge feels a force.']
            ],
            [
              ['Coulomb\'s Law', 'F = k × q₁ × q₂ ÷ d²', 'F = \\dfrac{k q_1 q_2}{d^2}', 'F = force (N), k = 9 × 10⁹ N·m²/C², q = charge (C), d = distance (m)']
            ],
            [
              { title: 'Force Between Two Charges', prompt: 'Two 1 × 10⁻⁶ C charges are 0.1 m apart. What is the electric force between them?', steps: ['Use F = k × q₁ × q₂ ÷ d².', 'Substitute: (9 × 10⁹) × (1 × 10⁻⁶) × (1 × 10⁻⁶) ÷ (0.1)² = 0.9 N.'], answer: '0.9 N' }
            ],
            [
              { d: 'easy', t: 'multiple_choice', p: 'Two inflated balloons with the same charge do what?', c: ['A) Attract', 'B) Repel', 'C) Melt', 'D) Do nothing'], a: 'B) Repel', s: 'Like charges repel each other.' },
              { d: 'medium', t: 'short_answer', p: 'What happens to the electric force if the distance between two charges doubles?', a: 'The force becomes one quarter as strong.', s: 'Force follows 1 ÷ d²; doubling d gives 1 ÷ 4 of the force.' }
            ],
            []
          ),
          S('Charging & Electric Fields',
            [
              'A conductor lets electric charge move through it easily, while an insulator holds charge in place.',
              'Charging by induction charges an object without direct contact by rearranging its charges.',
              'Grounding lets extra charge flow into Earth so an object becomes neutral again.'
            ],
            [
              ['Conductor', 'A material that lets electric charge move through it easily.'],
              ['Insulator', 'A material that does not let electric charge move easily.'],
              ['Grounding', 'Connecting an object to Earth to remove extra charge.'],
              ["Capacitor", "A circuit component that stores electric charge and electrical energy."],
              ["Electric potential", "Electric potential energy per unit charge."]
            ],
            [
              ['Electric Force', 'F = q × E', 'F = q \\times E', 'F = force (N), q = charge (C), E = electric field (N/C)']
            ],
            [
              { title: 'Force on a Charge in a Field', prompt: 'A 2 × 10⁻⁶ C charge sits in a 500 N/C electric field. What force acts on it?', steps: ['Use F = q × E.', 'Multiply: (2 × 10⁻⁶) × 500 = 0.001 N.'], answer: '0.001 N' }
            ],
            [
              { d: 'easy', t: 'multiple_choice', p: 'Which material lets charge move easily?', c: ['A) Rubber', 'B) Glass', 'C) Copper', 'D) Plastic'], a: 'C) Copper', s: 'Metals such as copper are good conductors.' },
              { d: 'medium', t: 'short_answer', p: 'Why does a charged comb attract small paper bits?', a: 'The comb\'s electric field pulls on the charges inside the paper bits.', s: 'A charged object creates an electric field that pushes or pulls nearby charges.' }
            ],
            []
          )
        ]),
        C('Simple Electric Circuits (Ohm\'s Law)', [
          S('Current, Voltage & Resistance',
            [
              'Electric current is the flow of electric charge and is measured in amperes.',
              'Voltage is the energy per charge that pushes current through a circuit.',
              'Resistance is how strongly a material opposes current and is measured in ohms.',
              "Electric current is charge divided by time, and related power formulas describe circuit energy use."
            ],
            [
              ['Electric current', 'The flow of electric charge, measured in amperes.'],
              ['Voltage', 'The energy per unit charge that drives current, measured in volts.'],
              ['Resistance', 'The opposition to current flow, measured in ohms.'],
              ["Potential difference", "The difference in electric potential between two points in a circuit, measured in volts."]
            ],
            [
              ['Ohm\'s Law', 'V = I × R', 'V = I \\times R', 'V = voltage (V), I = current (A), R = resistance (Ω)'],
              ["Electric Current", "I = q ÷ t", "I = \\dfrac{q}{t}", "I = electric current (A), q = charge (C), t = time (s)", "form-phys-13-1-electric-current"]
            ],
            [
              { title: 'Voltage Across a Resistor', prompt: 'A 2 A current passes through a 6 Ω resistor. What voltage is across it?', steps: ['Use V = I × R.', 'Multiply: 2 A × 6 Ω = 12 V.'], answer: '12 V' }
            ],
            [
              { d: 'easy', t: 'multiple_choice', p: 'What is the unit of resistance?', c: ['A) Volt', 'B) Ampere', 'C) Ohm', 'D) Watt'], a: 'C) Ohm', s: 'Resistance is measured in ohms (Ω).' },
              { d: 'medium', t: 'short_answer', p: 'A 12 V battery is connected to a 4 Ω resistor. What current flows?', a: '3 A', s: 'I = V ÷ R = 12 V ÷ 4 Ω = 3 A.' }
            ],
            ['circuit-series-parallel']
          ),
          S('Series & Parallel Circuits',
            [
              'A series circuit has one path, so the same current flows through every part and resistances add.',
              'A parallel circuit has branches, so each branch gets the same voltage and the currents add.',
              'Electric power equals voltage times current and is measured in watts.',
              "Parallel resistance and power formulas (P = I²R, P = V²/R) describe multi-resistor circuits."
            ],
            [
              ['Series circuit', 'A circuit with one path for current.'],
              ['Parallel circuit', 'A circuit with more than one branch for current.'],
              ['Electric power', 'The rate at which a circuit uses or delivers electrical energy.'],
              ["Closed circuit", "A complete, unbroken conducting path that allows electric current to flow."],
              ["Open circuit", "A broken conducting path in which current cannot flow."]
            ],
            [
              ['Electric Power', 'P = V × I', 'P = V \\times I', 'P = power (W), V = voltage (V), I = current (A)'],
              ['Series Resistance', 'R_eq = R₁ + R₂', 'R_{\\text{eq}} = R_1 + R_2', 'R_eq = total resistance (Ω), R₁ and R₂ = branch resistances (Ω)'],
              ["Parallel Resistance", "1 ÷ R_eq = 1 ÷ R₁ + 1 ÷ R₂", "\\dfrac{1}{R_{\\text{eq}}} = \\dfrac{1}{R_1} + \\dfrac{1}{R_2}", "R_eq = equivalent resistance (Ω), R₁, R₂ = individual resistances (Ω)", "form-phys-13-2-parallel-resistance"],
              ["Electric Power (Current & Resistance)", "P = I² × R", "P = I^2 R", "P = power (W), I = current (A), R = resistance (Ω)", "form-phys-13-2-power-i2r"],
              ["Electric Power (Voltage & Resistance)", "P = V² ÷ R", "P = \\dfrac{V^2}{R}", "P = power (W), V = voltage (V), R = resistance (Ω)", "form-phys-13-2-power-v2r"]
            ],
            [
              { title: 'Bulb Power and Series Resistance', prompt: 'A bulb uses 12 V and 2 A. What is its power? Two 2 Ω and 3 Ω resistors sit in series; what is the total resistance?', steps: ['Power: P = V × I = 12 V × 2 A = 24 W.', 'Series resistance: R_eq = 2 Ω + 3 Ω = 5 Ω.'], answer: '24 W and 5 Ω' }
            ],
            [
              { d: 'easy', t: 'multiple_choice', p: 'If one bulb goes out in a simple series string, what happens?', c: ['A) Others stay on', 'B) All go out', 'C) They get brighter', 'D) Nothing changes'], a: 'B) All go out', s: 'A series circuit has only one path, so the current stops everywhere.' },
              { d: 'medium', t: 'short_answer', p: 'A 6 V battery drives 0.5 A through a lamp. What is the lamp\'s power?', a: '3 W', s: 'P = V × I = 6 × 0.5 = 3 W.' }
            ],
            ['circuit-series-parallel']
          )
        ]),
        C('Magnetism & Intro to Modern/Nuclear Physics', [
          S('Magnetism & Electromagnetism',
            [
              'A magnetic field is the space around a magnet where magnetic forces act, and like poles repel while opposite poles attract.',
              'An electric current creates a magnetic field, which makes an electromagnet that can be switched on and off.',
              'Electromagnetic induction happens when a changing magnetic field produces an electric current in a wire.'
            ],
            [
              ['Magnetic field', 'The region around a magnet or current where magnetic forces act.'],
              ['Electromagnet', 'A coil of wire that becomes a magnet when current flows through it.'],
              ['Electromagnetic induction', 'Making a current appear by changing the magnetic field through a wire.'],
              ["Magnetic pole", "A region on a magnet where magnetic force is strongest; opposite poles attract and like poles repel."]
            ],
            [
              ['Force on a Current-Carrying Wire', 'F = B × I × L', 'F = B I L', 'F = force (N), B = magnetic field (T), I = current (A), L = wire length (m)']
            ],
            [
              { title: 'Force on a Wire', prompt: 'A 2 m wire carries 4 A across a 0.5 T magnetic field. What force does it feel?', steps: ['Use F = B × I × L.', 'Multiply: 0.5 T × 4 A × 2 m = 4 N.'], answer: '4 N' }
            ],
            [
              { d: 'easy', t: 'multiple_choice', p: 'How can you make an electromagnet stronger?', c: ['A) Use fewer coils', 'B) Increase the current', 'C) Remove the iron core', 'D) Turn it sideways'], a: 'B) Increase the current', s: 'More current creates a stronger magnetic field.' },
              { d: 'medium', t: 'short_answer', p: 'A magnet is pushed quickly into a coil of wire. What happens?', a: 'A current is induced in the coil.', s: 'A changing magnetic field through the coil produces a current.' }
            ],
            ['electromagnetic-induction']
          ),
          S('Intro to Modern & Nuclear Physics',
            [
              'An atom has a tiny dense nucleus of protons and neutrons with electrons moving around it.',
              'Isotopes are atoms of the same element with different numbers of neutrons.',
              'Radioactive atoms decay over time, and half-life is the time for half of a sample to decay.',
              'Mass can change into energy according to E = mc².'
            ],
            [
              ['Atom', 'The smallest unit of an element, made of a nucleus and electrons.'],
              ['Isotope', 'A form of an element with the same protons but a different number of neutrons.'],
              ['Half-life', 'The time it takes for half of a radioactive sample to decay.'],
              ["Alpha decay", "Radioactive decay in which a nucleus emits an alpha particle (two protons and two neutrons)."],
              ["Beta decay", "Radioactive decay in which a nucleus emits a beta particle (an electron or positron)."],
              ["Gamma decay", "Radioactive decay in which a nucleus emits high-energy gamma radiation."],
              ["Nuclear fission", "The splitting of a heavy atomic nucleus into lighter nuclei, releasing energy."],
              ["Nuclear fusion", "The joining of light atomic nuclei into a heavier nucleus, releasing energy."],
              ["Binding energy", "The energy required to separate a nucleus into its individual protons and neutrons."]
            ],
            [
              ['Mass–Energy Equivalence', 'E = m × c²', 'E = m c^2', 'E = energy (J), m = mass (kg), c = speed of light (3 × 10⁸ m/s)']
            ],
            [
              { title: 'Energy From Mass', prompt: 'How much energy comes from converting 0.001 kg of mass completely to energy?', steps: ['Use E = m × c².', 'Substitute: 0.001 kg × (3 × 10⁸ m/s)² = 9 × 10¹³ J.'], answer: '9 × 10¹³ J' }
            ],
            [
              { d: 'easy', t: 'multiple_choice', p: 'Which particle in the nucleus has a positive charge?', c: ['A) Electron', 'B) Neutron', 'C) Proton', 'D) Photon'], a: 'C) Proton', s: 'Protons are positive, neutrons are neutral, and electrons are negative.' },
              { d: 'medium', t: 'short_answer', p: 'A sample has a half-life of 10 days. What fraction remains after 30 days?', a: 'One eighth (12.5%)', s: '30 days is three half-lives, so (1/2)³ = 1/8 remains.' }
            ],
            ['half-life-decay']
          )
        ])
      ]
    }
  ]
};
