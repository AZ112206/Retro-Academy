// advanced-data.mjs — Physics [Advanced] (20 chapters, 38 sections).
// Generated from the organized 10-unit Advanced Physics structure.
export default {
  "id": "physics-advanced",
  "title": "Physics [Advanced]",
  "shortTitle": "PHYSICS",
  "tagline": "Models, Systems, and Calculus-Ready Reasoning: Mechanics, Fields, and Modern Physics",
  "edition": "ADVANCED EDITION · RETRO-OS TEXTBOOK",
  "gradeBand": "High School · Advanced",
  "units": [
    {
      "title": "Kinematics",
      "summary": "1D/2D motion, vectors, projectiles, and relative motion at Advanced depth.",
      "chapters": [
        {
          "title": "Systems, Modeling & Experimental Analysis",
          "sections": [
            {
              "title": "Systems, Models & Dimensional Analysis",
              "facts": [
                "A system is the object or group of objects chosen for analysis, and the boundary decides what is inside the system.",
                "A model simplifies a real situation by ignoring effects that do not matter at the current scale.",
                "Dimensional analysis checks that both sides of an equation have the same units.",
                "Valid experiments control variables, repeat trials, and report uncertainty with results."
              ],
              "vocab": [
                [
                  "System",
                  "The chosen object or collection of objects being analyzed."
                ],
                [
                  "Model",
                  "An idealized picture that keeps the important features and drops minor ones."
                ],
                [
                  "Dimensional analysis",
                  "A unit-checking method used to test whether an equation can be correct."
                ],
                [
                  "Significant figures",
                  "The digits in a measurement that carry real information."
                ]
              ],
              "formulas": [
                [
                  "Percent Difference",
                  "% diff = |x₁ − x₂| ÷ ((x₁ + x₂) ÷ 2) × 100%",
                  "\\%\\,\\text{diff} = \\dfrac{|x_1 - x_2|}{(x_1 + x_2)/2} \\times 100\\%",
                  "x₁, x₂ = two measured values"
                ],
                [
                  "Slope",
                  "slope = Δy ÷ Δx",
                  "\\text{slope} = \\dfrac{\\Delta y}{\\Delta x}",
                  "Δy = vertical change, Δx = horizontal change"
                ],
                [
                  "Sphere Volume",
                  "V = (4/3) π r³",
                  "V = \\tfrac{4}{3} \\pi r^3",
                  "V = volume (m³), r = radius (m)"
                ]
              ],
              "examples": [
                [
                  "Check Units of v² = 2ad",
                  "Show that v² = 2ad is dimensionally consistent.",
                  [
                    "Left side: (m/s)² = m²/s².",
                    "Right side: (m/s²)(m) = m²/s². Both sides match, so the equation is possible."
                  ],
                  "Both sides have units m²/s²"
                ],
                [
                  "Percent Difference of Two Trials",
                  "Two measurements of g are 9.7 m/s² and 9.9 m/s². Find the percent difference.",
                  [
                    "Average = (9.7 + 9.9) ÷ 2 = 9.8 m/s².",
                    "Difference = 0.2; percent difference = (0.2 ÷ 9.8) × 100 ≈ 2.0%."
                  ],
                  "About 2.0%"
                ]
              ],
              "problems": [
                [
                  "easy",
                  "multiple_choice",
                  "Which statement best describes a model in physics?",
                  [
                    "A) An exact copy of reality",
                    "B) A simplified picture that keeps key features",
                    "C) A random guess",
                    "D) A final answer with no assumptions"
                  ],
                  "B) A simplified picture that keeps key features",
                  "Models deliberately simplify and state their assumptions."
                ],
                [
                  "medium",
                  "calculation",
                  "Two measurements of a length are 4.9 cm and 5.1 cm. Find their percent difference.",
                  null,
                  "About 4.0%",
                  "Average = 5.0 cm; difference = 0.2 cm; (0.2 ÷ 5.0) × 100 = 4.0%."
                ],
                [
                  "hard",
                  "frq",
                  "FRQ — Experimental Design: Design an experiment to measure the acceleration due to gravity using a dropped ball and a timer. Describe the variables, data table, and one source of uncertainty.",
                  null,
                  "Release the ball from several measured heights, measure fall time for each height with repeated trials, plot 2h versus t² to get slope g, and note reaction-time uncertainty in starting the timer.",
                  "A strong design uses multiple heights, repeated timings, a linearized graph, and a stated uncertainty."
                ],
                [
                  "medium",
                  "short_answer",
                  "Why is a point-mass model useful for studying a thrown football?",
                  null,
                  "The football size is small compared with its flight path, so treating all its mass as one point predicts its motion well.",
                  "When the object size is small relative to motion, rotation and shape effects are minor."
                ]
              ],
              "figures": [
                "adv-scaling-laws"
              ]
            },
            {
              "title": "Graphing, Uncertainty & Experimental Design",
              "facts": [
                "An independent variable is changed on purpose, and the dependent variable is measured in response.",
                "Control variables are held fixed so they do not confuse the result.",
                "The slope of a best-fit line often gives a physical quantity with units.",
                "Uncertainty shows the range of likely error and is often written as a percent of the measurement."
              ],
              "vocab": [
                [
                  "Independent variable",
                  "The variable the experimenter changes on purpose."
                ],
                [
                  "Dependent variable",
                  "The variable measured in response to the change."
                ],
                [
                  "Control variable",
                  "A variable kept fixed to make the test fair."
                ],
                [
                  "Uncertainty",
                  "An estimate of how far a measurement may be from the true value."
                ]
              ],
              "formulas": [
                [
                  "Percent Uncertainty",
                  "% uncertainty = (δx ÷ x) × 100%",
                  "\\%\\,\\text{uncertainty} = \\dfrac{\\delta x}{x} \\times 100\\%",
                  "δx = absolute uncertainty, x = measured value"
                ],
                [
                  "Mean",
                  "x̄ = Σx ÷ n",
                  "\\bar{x} = \\dfrac{\\sum x}{n}",
                  "x̄ = average, Σx = sum of values, n = number of trials"
                ],
                [
                  "Best-Fit Slope",
                  "slope = (y₂ − y₁) ÷ (x₂ − x₁)",
                  "\\text{slope} = \\dfrac{y_2 - y_1}{x_2 - x_1}",
                  "two points on the best-fit line"
                ]
              ],
              "examples": [
                [
                  "Slope From a Best-Fit Line",
                  "A best-fit line passes through (1.0 s, 2.0 m) and (3.0 s, 6.0 m). Find its slope.",
                  [
                    "Slope = (6.0 − 2.0) ÷ (3.0 − 1.0).",
                    "Slope = 4.0 ÷ 2.0 = 2.0 m/s."
                  ],
                  "2.0 m/s"
                ],
                [
                  "Percent Uncertainty of a Reading",
                  "A length is measured as 5.0 cm with uncertainty 0.2 cm. Find the percent uncertainty.",
                  [
                    "Divide uncertainty by the value: 0.2 ÷ 5.0 = 0.04.",
                    "Multiply by 100: 4%."
                  ],
                  "4%"
                ]
              ],
              "problems": [
                [
                  "easy",
                  "multiple_choice",
                  "In an experiment, the variable you change is called what?",
                  [
                    "A) Dependent variable",
                    "B) Independent variable",
                    "C) Control variable",
                    "D) Constant"
                  ],
                  "B) Independent variable",
                  "The independent variable is chosen and changed by the experimenter."
                ],
                [
                  "medium",
                  "calculation",
                  "A measurement is 20.0 N with uncertainty 0.5 N. Find the percent uncertainty.",
                  null,
                  "2.5%",
                  "(0.5 ÷ 20.0) × 100 = 2.5%."
                ],
                [
                  "hard",
                  "frq",
                  "FRQ — Experimental Design: You must test whether a pendulum period depends on bob mass. Describe the procedure, controlled variables, and how to present the results.",
                  null,
                  "Measure the period of several bobs of different masses using the same string length and release angle, repeat each trial, and plot period versus mass with error bars to look for a flat trend.",
                  "A valid test isolates mass, controls length and angle, repeats trials, and reports uncertainty."
                ],
                [
                  "medium",
                  "short_answer",
                  "Why do repeated trials improve an experiment?",
                  null,
                  "Averaging repeated trials reduces random error and makes the result more reliable.",
                  "Random errors partly cancel when trials are averaged."
                ]
              ],
              "figures": []
            }
          ]
        },
        {
          "title": "1D Kinematics & Motion Representations",
          "sections": [
            {
              "title": "Position, Velocity & Acceleration in 1D",
              "facts": [
                "Average velocity is displacement divided by time, while instantaneous velocity is the slope at one point on a position–time graph.",
                "Acceleration is the rate at which velocity changes and is the slope of a velocity–time graph.",
                "The area under a velocity–time graph equals displacement.",
                "Signs of position, velocity, and acceleration are independent and tell direction along the axis."
              ],
              "vocab": [
                [
                  "Displacement",
                  "The change in position with direction along an axis."
                ],
                [
                  "Average velocity",
                  "Displacement divided by the time interval."
                ],
                [
                  "Instantaneous velocity",
                  "The velocity at one exact moment, equal to the graph slope there."
                ],
                [
                  "Acceleration",
                  "The rate of change of velocity with time."
                ]
              ],
              "formulas": [
                [
                  "Average Velocity",
                  "v_avg = Δx ÷ Δt",
                  "v_{\\text{avg}} = \\dfrac{\\Delta x}{\\Delta t}",
                  "v_avg = velocity (m/s), Δx = displacement (m), Δt = time (s)"
                ],
                [
                  "Average Acceleration",
                  "a_avg = Δv ÷ Δt",
                  "a_{\\text{avg}} = \\dfrac{\\Delta v}{\\Delta t}",
                  "a_avg = acceleration (m/s²), Δv = velocity change (m/s), Δt = time (s)"
                ],
                [
                  "Velocity–Time",
                  "v = v₀ + a t",
                  "v = v_0 + a t",
                  "v = final velocity (m/s), v₀ = initial velocity (m/s), a = acceleration (m/s²), t = time (s)"
                ]
              ],
              "examples": [
                [
                  "Velocity From Two Positions",
                  "A cart is at x = 2 m at t = 0 s and x = 14 m at t = 4 s. Find its average velocity.",
                  [
                    "Δx = 14 − 2 = 12 m.",
                    "Δt = 4 s; v_avg = 12 ÷ 4 = 3 m/s."
                  ],
                  "3 m/s"
                ],
                [
                  "Acceleration From Speeds",
                  "A runner speeds up from 2 m/s to 8 m/s in 3 s. Find the average acceleration.",
                  [
                    "Δv = 8 − 2 = 6 m/s.",
                    "a_avg = 6 ÷ 3 = 2 m/s²."
                  ],
                  "2 m/s²"
                ]
              ],
              "problems": [
                [
                  "easy",
                  "multiple_choice",
                  "What does the slope of a position–time graph give?",
                  [
                    "A) Acceleration",
                    "B) Velocity",
                    "C) Mass",
                    "D) Force"
                  ],
                  "B) Velocity",
                  "Rise over run is displacement over time, which is velocity."
                ],
                [
                  "medium",
                  "calculation",
                  "A car moves from 10 m/s to 4 m/s in 2 s. Find its acceleration.",
                  null,
                  "−3 m/s²",
                  "a = (4 − 10) ÷ 2 = −3 m/s²."
                ],
                [
                  "hard",
                  "frq",
                  "FRQ — Translation Between Representations: Describe in words and with a position–time sketch how an object with positive velocity and negative acceleration moves.",
                  null,
                  "The object moves in the positive direction but slows down; the position rises with a slope that gets flatter over time until it may stop.",
                  "Positive velocity means moving forward; negative acceleration means the forward speed is decreasing."
                ],
                [
                  "medium",
                  "short_answer",
                  "How can an object have zero velocity but nonzero acceleration?",
                  null,
                  "At a turning point its velocity is briefly zero while gravity or another force is still changing its velocity.",
                  "A tossed ball at its top has zero velocity but acceleration g downward."
                ]
              ],
              "figures": [
                "position-time-graph",
                "adv-piecewise-motion"
              ]
            },
            {
              "title": "Kinematic Equations & Free Fall",
              "facts": [
                "The kinematic equations apply only when acceleration is constant.",
                "Displacement equals initial velocity times time plus one half acceleration times time squared.",
                "The equation v² = v₀² + 2aΔx connects speed change and displacement without time.",
                "Free fall is constant acceleration g downward when air resistance is ignored."
              ],
              "vocab": [
                [
                  "Constant acceleration",
                  "Acceleration that stays the same in size and direction."
                ],
                [
                  "Free fall",
                  "Motion under gravity alone with no air resistance."
                ],
                [
                  "Acceleration due to gravity",
                  "About 9.8 m/s² downward near Earth."
                ],
                [
                  "Trapezoid area",
                  "The area under a linear velocity–time graph, equal to displacement."
                ]
              ],
              "formulas": [
                [
                  "Kinematic Equation 1 — Velocity–Time",
                  "v_f = v_i + a t",
                  "v_f = v_i + a t",
                  "v_f = final velocity (m/s), v_i = initial velocity (m/s), a = acceleration (m/s²), t = time (s)"
                ],
                [
                  "Kinematic Equation 2 — Displacement–Time",
                  "Δx = v_i t + ½ a t²",
                  "\\Delta x = v_i t + \\tfrac{1}{2} a t^2",
                  "Δx = displacement (m), v_i = initial velocity (m/s), a = acceleration (m/s²), t = time (s)"
                ],
                [
                  "Kinematic Equation 3 — Time-Free Velocity",
                  "v_f² = v_i² + 2 a Δx",
                  "v_f^2 = v_i^2 + 2 a \\Delta x",
                  "v_f = final velocity (m/s), v_i = initial velocity (m/s), a = acceleration (m/s²), Δx = displacement (m)"
                ],
                [
                  "Kinematic Equation 4 — Average Velocity",
                  "Δx = ((v_i + v_f) ÷ 2) t",
                  "\\Delta x = \\left(\\dfrac{v_i + v_f}{2}\\right) t",
                  "Δx = displacement (m), v_i = initial velocity (m/s), v_f = final velocity (m/s), t = time (s)"
                ]
              ],
              "examples": [
                [
                  "Braking Car",
                  "A car at 20 m/s brakes at −4.0 m/s². Find the stopping distance.",
                  [
                    "Use v² = v₀² + 2aΔx with v = 0.",
                    "0 = 400 + 2(−4.0)Δx, so Δx = 400 ÷ 8 = 50 m."
                  ],
                  "50 m"
                ],
                [
                  "Dropped Ball",
                  "A ball is dropped from rest from 20 m. Find its speed just before landing (ignore air resistance).",
                  [
                    "Use v² = v₀² + 2gΔy with v₀ = 0.",
                    "v = √(2 × 9.8 × 20) ≈ 19.8 m/s."
                  ],
                  "About 19.8 m/s"
                ]
              ],
              "problems": [
                [
                  "easy",
                  "multiple_choice",
                  "Which equation has no time variable?",
                  [
                    "A) v = v₀ + at",
                    "B) Δx = v₀t + ½at²",
                    "C) v² = v₀² + 2aΔx",
                    "D) v_avg = Δx ÷ Δt"
                  ],
                  "C) v² = v₀² + 2aΔx",
                  "This equation relates velocity, acceleration, and displacement only."
                ],
                [
                  "medium",
                  "calculation",
                  "A ball is dropped from rest and falls 45 m. Find its landing speed.",
                  null,
                  "About 29.7 m/s",
                  "v = √(2 × 9.8 × 45) ≈ 29.7 m/s."
                ],
                [
                  "hard",
                  "frq",
                  "FRQ — Mathematical Routines: A drag racer starts from rest and accelerates at 8.0 m/s² for 5.0 s. Find its final speed and displacement, and explain which equations you chose.",
                  null,
                  "v = 0 + 8.0(5.0) = 40 m/s; Δx = 0 + ½(8.0)(5.0)² = 100 m. Chosen because acceleration and time are known and initial velocity is zero.",
                  "Substitute knowns carefully and state units."
                ],
                [
                  "medium",
                  "short_answer",
                  "Why is the kinematic equation set invalid for a parachute opening?",
                  null,
                  "Air resistance changes the acceleration during the opening, so acceleration is not constant.",
                  "The equations assume constant acceleration."
                ]
              ],
              "figures": [
                "velocity-time-graph",
                "adv-two-ball-freefall"
              ]
            }
          ]
        },
        {
          "title": "2D Kinematics, Relative Motion & Vectors",
          "sections": [
            {
              "title": "Vectors, Components & Relative Motion",
              "facts": [
                "A vector has magnitude and direction, while a scalar has magnitude only.",
                "Any vector can be split into perpendicular components using sine and cosine.",
                "Vectors add tip-to-tail or by adding matching components.",
                "Relative velocity is found by subtracting the velocity of the observer frame."
              ],
              "vocab": [
                [
                  "Vector",
                  "A quantity with both magnitude and direction."
                ],
                [
                  "Scalar",
                  "A quantity with magnitude only."
                ],
                [
                  "Component",
                  "The part of a vector along one chosen axis."
                ],
                [
                  "Relative velocity",
                  "The velocity of an object as measured from a moving reference frame."
                ]
              ],
              "formulas": [
                [
                  "Components",
                  "Aₓ = A cos θ, Aᵧ = A sin θ",
                  "A_x = A \\cos\\theta, \\quad A_y = A \\sin\\theta",
                  "A = vector size, θ = angle from positive x axis"
                ],
                [
                  "Vector Magnitude",
                  "A = √(Aₓ² + Aᵧ²)",
                  "A = \\sqrt{A_x^2 + A_y^2}",
                  "Aₓ and Aᵧ = perpendicular components"
                ],
                [
                  "Relative Velocity",
                  "v_AB = v_A − v_B",
                  "v_{AB} = v_A - v_B",
                  "v_AB = velocity of A relative to B, v_A and v_B = velocities in the same frame"
                ]
              ],
              "examples": [
                [
                  "Components of a Displacement",
                  "A displacement of 25 m points 53° above the horizontal. Find its x and y components.",
                  [
                    "Aₓ = 25 cos 53° ≈ 25 × 0.602 ≈ 15 m.",
                    "Aᵧ = 25 sin 53° ≈ 25 × 0.799 ≈ 20 m."
                  ],
                  "Aₓ ≈ 15 m, Aᵧ ≈ 20 m"
                ],
                [
                  "Plane With a Crosswind",
                  "A plane flies north at 100 m/s while wind blows west at 30 m/s. Find its velocity relative to the ground.",
                  [
                    "Ground velocity components: x = −30 m/s, y = 100 m/s.",
                    "Magnitude = √(900 + 10,000) ≈ 104.4 m/s; angle = arctan(30 ÷ 100) ≈ 16.7° west of north."
                  ],
                  "About 104.4 m/s at 16.7° west of north"
                ]
              ],
              "problems": [
                [
                  "easy",
                  "multiple_choice",
                  "Which quantity is a scalar?",
                  [
                    "A) Velocity",
                    "B) Displacement",
                    "C) Speed",
                    "D) Acceleration"
                  ],
                  "C) Speed",
                  "Speed has no direction, so it is a scalar."
                ],
                [
                  "medium",
                  "calculation",
                  "A force of 40 N points 60° above the horizontal. Find its horizontal and vertical components.",
                  null,
                  "Fₓ = 20 N, Fᵧ ≈ 34.6 N",
                  "Fₓ = 40 cos 60° = 20 N; Fᵧ = 40 sin 60° ≈ 34.6 N."
                ],
                [
                  "hard",
                  "frq",
                  "FRQ — Translation Between Representations: A hiker walks 3.0 km east, then 4.0 km north. Represent the trip as a vector diagram and compute the total displacement.",
                  null,
                  "Draw the two legs tip-to-tail forming a right triangle; resultant magnitude = √(3² + 4²) = 5.0 km at arctan(4 ÷ 3) ≈ 53° north of east.",
                  "The displacement is the straight arrow from start to finish."
                ],
                [
                  "medium",
                  "short_answer",
                  "How does a moving walkway change a person speed relative to the ground?",
                  null,
                  "The person velocity relative to the ground is the vector sum of walking velocity and walkway velocity.",
                  "Relative velocities add as vectors."
                ]
              ],
              "figures": [
                "adv-vector-subtraction"
              ]
            },
            {
              "title": "Projectile Motion in Two Dimensions",
              "facts": [
                "A projectile moves under gravity alone after launch, ignoring air resistance.",
                "Horizontal velocity stays constant because gravity has no horizontal component.",
                "Vertical motion has constant acceleration g downward and is independent of horizontal motion.",
                "For a launch from level ground, range is greatest at 45° when air resistance is ignored."
              ],
              "vocab": [
                [
                  "Projectile",
                  "An object launched into the air that moves only under gravity."
                ],
                [
                  "Trajectory",
                  "The path traced by a projectile, shaped like a parabola."
                ],
                [
                  "Range",
                  "The horizontal distance covered before landing."
                ],
                [
                  "Apex",
                  "The highest point of a projectile path, where vertical velocity is zero."
                ]
              ],
              "formulas": [
                [
                  "Horizontal Motion",
                  "x = vₓ t",
                  "x = v_x t",
                  "x = horizontal displacement (m), vₓ = constant horizontal velocity (m/s), t = time (s)"
                ],
                [
                  "Vertical Motion",
                  "y = v₀ᵧ t − ½ g t²",
                  "y = v_{0y} t - \\tfrac{1}{2} g t^2",
                  "y = vertical displacement (m), v₀ᵧ = initial vertical velocity (m/s), g = 9.8 m/s²"
                ],
                [
                  "Level-Ground Range",
                  "R = v₀² sin(2θ) ÷ g",
                  "R = \\dfrac{v_0^2 \\sin(2\\theta)}{g}",
                  "R = range (m), v₀ = launch speed (m/s), θ = launch angle above horizontal"
                ]
              ],
              "examples": [
                [
                  "Launch at 40°",
                  "A ball is launched at 30 m/s at 40° above level ground. Find its time of flight and range.",
                  [
                    "v₀ᵧ = 30 sin 40° ≈ 19.3 m/s; time = 2v₀ᵧ ÷ g ≈ 38.6 ÷ 9.8 ≈ 3.94 s.",
                    "vₓ = 30 cos 40° ≈ 23.0 m/s; range = 23.0 × 3.94 ≈ 90.6 m."
                  ],
                  "t ≈ 3.94 s; R ≈ 90.6 m"
                ],
                [
                  "Horizontal Launch From a Cliff",
                  "A ball rolls off a 20 m cliff at 15 m/s horizontally. Find its horizontal distance and landing speed.",
                  [
                    "Fall time: t = √(2 × 20 ÷ 9.8) ≈ 2.02 s.",
                    "x = 15 × 2.02 ≈ 30.3 m; vᵧ = 9.8 × 2.02 ≈ 19.8 m/s; v = √(15² + 19.8²) ≈ 24.8 m/s."
                  ],
                  "x ≈ 30.3 m; v ≈ 24.8 m/s"
                ]
              ],
              "problems": [
                [
                  "easy",
                  "multiple_choice",
                  "What is the horizontal acceleration of a projectile in flight (no air resistance)?",
                  [
                    "A) 9.8 m/s²",
                    "B) Zero",
                    "C) Equal to vₓ",
                    "D) Changing"
                  ],
                  "B) Zero",
                  "Gravity acts only vertically, so horizontal acceleration is zero."
                ],
                [
                  "medium",
                  "calculation",
                  "A projectile is launched at 20 m/s at 30°. Find its range on level ground.",
                  null,
                  "About 35.3 m",
                  "R = v₀² sin(2θ) ÷ g = 400 sin 60° ÷ 9.8 ≈ 35.3 m."
                ],
                [
                  "hard",
                  "frq",
                  "FRQ — Mathematical Routines: Derive the level-ground range formula R = v₀² sin(2θ) ÷ g from the horizontal and vertical motion equations.",
                  null,
                  "Flight time t = 2v₀ sin θ ÷ g; horizontal distance x = v₀ cos θ × t = 2v₀² sin θ cos θ ÷ g = v₀² sin(2θ) ÷ g using the double-angle identity.",
                  "Combine the time from vertical motion with horizontal constant-speed motion."
                ],
                [
                  "medium",
                  "short_answer",
                  "Why does a heavy and a light object dropped together land at nearly the same time in a vacuum?",
                  null,
                  "Gravity gives every mass the same acceleration when air resistance is absent.",
                  "Free-fall acceleration is independent of mass."
                ]
              ],
              "figures": [
                "projectile-motion"
              ]
            }
          ]
        }
      ]
    },
    {
      "title": "Force & Translational Dynamics",
      "summary": "Newton's laws, free-body diagrams, friction, inclines, circular motion, and gravity.",
      "chapters": [
        {
          "title": "Multi-Force Systems, Dedicated FBDs, Friction & Inclined Planes",
          "sections": [
            {
              "title": "Forces, Free-Body Diagrams & Equilibrium",
              "facts": [
                "Net force is the vector sum of all forces acting on an object, and it causes acceleration.",
                "A free-body diagram shows every external force acting on one chosen system.",
                "An object is in equilibrium when its net force and net torque are both zero.",
                "Normal force adjusts to balance perpendicular forces and can differ from weight on an incline or in an elevator."
              ],
              "vocab": [
                [
                  "Net force",
                  "The vector sum of all forces acting on a system."
                ],
                [
                  "Free-body diagram",
                  "A sketch of one system with all external force arrows drawn."
                ],
                [
                  "Equilibrium",
                  "A state where net force is zero, so acceleration is zero."
                ],
                [
                  "Inertia",
                  "The resistance of an object to changes in its state of motion."
                ]
              ],
              "formulas": [
                [
                  "Newton's Second Law",
                  "ΣF = m a",
                  "\\sum F = m a",
                  "ΣF = net force (N), m = mass (kg), a = acceleration (m/s²)"
                ],
                [
                  "Equilibrium",
                  "ΣF = 0",
                  "\\sum F = 0",
                  "Vector sum of all forces is zero"
                ],
                [
                  "Weight",
                  "w = m g",
                  "w = m g",
                  "w = weight (N), m = mass (kg), g = 9.8 m/s²"
                ]
              ],
              "examples": [
                [
                  "Hanging Sign in Equilibrium",
                  "A 5 kg sign hangs from two identical ropes that each make 30° with the vertical. Find the tension in each rope.",
                  [
                    "Vertical force balance: 2T cos 30° = mg = 49 N.",
                    "T = 49 ÷ (2 cos 30°) ≈ 49 ÷ 1.732 ≈ 28.3 N."
                  ],
                  "About 28.3 N each"
                ],
                [
                  "Pushing a Crate on a Frictionless Floor",
                  "A 24 N horizontal force pushes an 8 kg crate on a frictionless floor. Find its acceleration and the normal force.",
                  [
                    "Horizontal: a = F ÷ m = 24 ÷ 8 = 3 m/s².",
                    "Vertical: N = mg = 8 × 9.8 = 78.4 N."
                  ],
                  "a = 3 m/s²; N = 78.4 N"
                ]
              ],
              "problems": [
                [
                  "easy",
                  "multiple_choice",
                  "What must be true for an object to be in equilibrium?",
                  [
                    "A) Zero net force and zero net torque",
                    "B) It must be at rest only",
                    "C) It must have no forces",
                    "D) Its mass must be zero"
                  ],
                  "A) Zero net force and zero net torque",
                  "Equilibrium requires both translational and rotational balance."
                ],
                [
                  "medium",
                  "calculation",
                  "A 5 kg box rests on a level floor. Find the normal force on it.",
                  null,
                  "49 N",
                  "N = mg = 5 × 9.8 = 49 N."
                ],
                [
                  "hard",
                  "frq",
                  "FRQ — Translation Between Representations: Draw the free-body diagram for a person standing in an elevator accelerating upward, and write the vertical Newton's second law equation.",
                  null,
                  "Arrows: normal force N up, weight mg down. Equation: N − mg = ma, so N = m(g + a).",
                  "The net upward force produces upward acceleration."
                ],
                [
                  "medium",
                  "short_answer",
                  "Why does the normal force on a flat table equal the weight of a resting box?",
                  null,
                  "The box has zero vertical acceleration, so the upward normal force must balance the downward weight exactly.",
                  "Zero net vertical force means N = mg."
                ]
              ],
              "figures": [
                "free-body-incline",
                "adv-two-cable-tension"
              ]
            },
            {
              "title": "Friction & Inclined Planes",
              "facts": [
                "Static friction acts before sliding starts and can adjust up to a maximum value.",
                "Kinetic friction opposes sliding and equals the coefficient of kinetic friction times the normal force.",
                "On an incline, weight splits into mg sin θ along the slope and mg cos θ into the slope.",
                "The normal force on an incline is mg cos θ, not mg."
              ],
              "vocab": [
                [
                  "Static friction",
                  "The adjustable friction force that keeps a resting object from sliding."
                ],
                [
                  "Kinetic friction",
                  "The friction force that opposes sliding motion."
                ],
                [
                  "Coefficient of friction",
                  "The ratio of friction force to normal force for two surfaces."
                ],
                [
                  "Inclined plane",
                  "A surface tilted at an angle to the horizontal."
                ]
              ],
              "formulas": [
                [
                  "Kinetic Friction",
                  "f_k = μ_k N",
                  "f_k = \\mu_k N",
                  "f_k = friction force (N), μ_k = coefficient of kinetic friction, N = normal force (N)"
                ],
                [
                  "Normal Force on an Incline",
                  "N = m g cos θ",
                  "N = m g \\cos\\theta",
                  "N = normal force (N), m = mass (kg), g = 9.8 m/s², θ = incline angle"
                ],
                [
                  "Sliding Down an Incline",
                  "a = g(sin θ − μ_k cos θ)",
                  "a = g(\\sin\\theta - \\mu_k \\cos\\theta)",
                  "a = acceleration down slope (m/s²), g = 9.8 m/s², θ = incline angle, μ_k = kinetic friction coefficient"
                ]
              ],
              "examples": [
                [
                  "Block Sliding Down a Rough Ramp",
                  "A 10 kg block slides down a 30° ramp with μ_k = 0.20. Find its acceleration.",
                  [
                    "N = mg cos 30° = 10 × 9.8 × 0.866 ≈ 84.9 N; f = 0.20 × 84.9 ≈ 17.0 N.",
                    "Down-slope gravity = mg sin 30° = 49 N; net = 49 − 17.0 = 32.0 N; a = 32.0 ÷ 10 ≈ 3.2 m/s²."
                  ],
                  "About 3.2 m/s²"
                ],
                [
                  "Will the Box Move?",
                  "A 5 kg box on a level floor has μ_s = 0.50. A 20 N horizontal push is applied. Does it move, and what is the friction force?",
                  [
                    "Maximum static friction = μ_s N = 0.50 × 49 = 24.5 N.",
                    "The push 20 N is less than 24.5 N, so the box stays still and friction equals 20 N."
                  ],
                  "No; friction = 20 N"
                ]
              ],
              "problems": [
                [
                  "easy",
                  "multiple_choice",
                  "What is the normal force on a flat level floor for a resting mass m?",
                  [
                    "A) mg sin θ",
                    "B) mg",
                    "C) Zero",
                    "D) μmg"
                  ],
                  "B) mg",
                  "On a level floor, the normal force balances the full weight."
                ],
                [
                  "medium",
                  "calculation",
                  "A 4 kg block sits on an incline of 25°. Find the normal force on it.",
                  null,
                  "About 35.5 N",
                  "N = mg cos 25° = 4 × 9.8 × 0.906 ≈ 35.5 N."
                ],
                [
                  "hard",
                  "frq",
                  "FRQ — Experimental Design: Describe how to measure the coefficient of static friction between a block and a board using a tilted board.",
                  null,
                  "Slowly raise the board until the block just begins to slide. At that angle θ, μ_s = tan θ because mg sin θ = μ_s mg cos θ. Repeat with several trials and different masses.",
                  "The limiting angle gives μ_s directly from tan θ."
                ],
                [
                  "medium",
                  "short_answer",
                  "Why does a heavy box resist sliding more than a light one with the same surfaces?",
                  null,
                  "The heavier box has a larger normal force, and maximum static friction is proportional to normal force.",
                  "Friction scales with the normal force, which grows with weight."
                ]
              ],
              "figures": [
                "free-body-incline",
                "adv-multi-block-train"
              ]
            }
          ]
        },
        {
          "title": "Coupled Systems, Pulleys & Atwood Machines (Symbolic)",
          "sections": [
            {
              "title": "Newton's Laws Applied & Systems",
              "facts": [
                "Newton's third law pairs act on two different objects and never cancel on the same system.",
                "Objects connected by a taut string move with the same acceleration magnitude.",
                "Internal forces cancel when a system of several objects is treated as one block.",
                "Apparent weight changes when an elevator accelerates, because the normal force changes."
              ],
              "vocab": [
                [
                  "Newton's third law",
                  "For every force on one object there is an equal and opposite force on another object."
                ],
                [
                  "Apparent weight",
                  "The normal force felt by an object, which can differ from true weight under acceleration."
                ],
                [
                  "Internal force",
                  "A force between parts inside the chosen system that cancels in the net sum."
                ],
                [
                  "Tension",
                  "The pulling force transmitted through a string or rope."
                ]
              ],
              "formulas": [
                [
                  "System Acceleration",
                  "a = F_net ÷ m_total",
                  "a = \\dfrac{F_{\\text{net}}}{m_{\\text{total}}}",
                  "a = system acceleration (m/s²), F_net = outside force (N), m_total = total mass (kg)"
                ],
                [
                  "Apparent Weight in an Elevator",
                  "N = m(g + a)",
                  "N = m(g + a)",
                  "N = apparent weight (N), m = mass (kg), g = 9.8 m/s², a = upward acceleration (m/s²)"
                ],
                [
                  "Tension in a Trailing Block",
                  "T = m_trailing a",
                  "T = m_{\\text{trailing}} a",
                  "T = tension (N), m_trailing = mass being pulled (kg), a = acceleration (m/s²)"
                ]
              ],
              "examples": [
                [
                  "Two Connected Blocks",
                  "Blocks of 3 kg and 2 kg sit on a frictionless surface and are pulled together by a 20 N force on the 3 kg block. Find the acceleration and tension.",
                  [
                    "Total mass = 5 kg; a = 20 ÷ 5 = 4 m/s².",
                    "The trailing 2 kg block must accelerate at 4 m/s², so T = 2 × 4 = 8 N."
                  ],
                  "a = 4 m/s²; T = 8 N"
                ],
                [
                  "Elevator Apparent Weight",
                  "A 60 kg student stands on a scale in an elevator accelerating upward at 2.0 m/s². Find the scale reading.",
                  [
                    "Use N = m(g + a).",
                    "N = 60 × (9.8 + 2.0) = 60 × 11.8 = 708 N."
                  ],
                  "708 N"
                ]
              ],
              "problems": [
                [
                  "easy",
                  "multiple_choice",
                  "Why do action and reaction forces not cancel each other?",
                  [
                    "A) They act on the same object",
                    "B) They act on different objects",
                    "C) They have unequal size",
                    "D) They point the same way"
                  ],
                  "B) They act on different objects",
                  "Third-law pairs belong to different systems, so they cannot cancel on one object."
                ],
                [
                  "medium",
                  "calculation",
                  "A 50 kg rider is in an elevator accelerating upward at 2.0 m/s². Find the apparent weight.",
                  null,
                  "590 N",
                  "N = m(g + a) = 50 × (9.8 + 2.0) = 590 N."
                ],
                [
                  "hard",
                  "frq",
                  "FRQ — Mathematical Routines: Two blocks of 4 kg and 1 kg are connected by a string and pulled upward by a rope with 60 N. Find the system acceleration and the string tension.",
                  null,
                  "Total mass = 5 kg; vertical: F − Mg = Ma, so a = (60 − 49) ÷ 5 = 2.2 m/s². Lower 1 kg block: T − 1(9.8) = 1(2.2), so T = 12 N.",
                  "Apply Newton's second law to the whole system, then to one block to get tension."
                ],
                [
                  "medium",
                  "short_answer",
                  "Why is a system treated as one object when finding its acceleration?",
                  null,
                  "Internal forces cancel in pairs, so only external forces affect the total system motion.",
                  "Combining masses simplifies the force equation."
                ]
              ],
              "figures": [
                "adv-pendulum-train"
              ]
            }
          ]
        },
        {
          "title": "Non-Uniform Circular Motion, Banked Curves & Kepler's Laws",
          "sections": [
            {
              "title": "Uniform Circular Motion",
              "facts": [
                "In uniform circular motion, speed is constant but velocity continuously changes direction.",
                "Centripetal acceleration points toward the center and has size v² ÷ r.",
                "Centripetal force is the net inward force needed to keep an object moving in a circle.",
                "Tangential speed equals circumference divided by period, v = 2πr ÷ T."
              ],
              "vocab": [
                [
                  "Uniform circular motion",
                  "Motion in a circle at constant speed."
                ],
                [
                  "Centripetal acceleration",
                  "The inward acceleration of an object moving on a circular path."
                ],
                [
                  "Centripetal force",
                  "The net inward force that produces circular motion."
                ],
                [
                  "Period",
                  "The time for one complete cycle or revolution."
                ]
              ],
              "formulas": [
                [
                  "Centripetal Acceleration",
                  "a_c = v² ÷ r",
                  "a_c = \\dfrac{v^2}{r}",
                  "a_c = centripetal acceleration (m/s²), v = speed (m/s), r = radius (m)"
                ],
                [
                  "Centripetal Force",
                  "F_c = m v² ÷ r",
                  "F_c = \\dfrac{m v^2}{r}",
                  "F_c = net inward force (N), m = mass (kg), v = speed (m/s), r = radius (m)"
                ],
                [
                  "Speed in a Circle",
                  "v = 2π r ÷ T",
                  "v = \\dfrac{2 \\pi r}{T}",
                  "v = speed (m/s), r = radius (m), T = period (s)"
                ]
              ],
              "examples": [
                [
                  "Car on a Flat Curve",
                  "A 1,000 kg car turns on a 50 m radius curve at 15 m/s. Find the required centripetal force.",
                  [
                    "a_c = v² ÷ r = 225 ÷ 50 = 4.5 m/s².",
                    "F_c = ma_c = 1,000 × 4.5 = 4,500 N."
                  ],
                  "4,500 N toward the center"
                ],
                [
                  "Wheel Rim Speed",
                  "A wheel of radius 0.40 m completes one turn every 0.50 s. Find the rim speed and centripetal acceleration.",
                  [
                    "v = 2πr ÷ T = 2π(0.40) ÷ 0.50 ≈ 5.03 m/s.",
                    "a_c = v² ÷ r ≈ 25.3 ÷ 0.40 ≈ 63.2 m/s²."
                  ],
                  "v ≈ 5.03 m/s; a_c ≈ 63.2 m/s²"
                ]
              ],
              "problems": [
                [
                  "easy",
                  "multiple_choice",
                  "In uniform circular motion, which quantity is constant?",
                  [
                    "A) Velocity",
                    "B) Speed",
                    "C) Acceleration direction",
                    "D) Net force direction"
                  ],
                  "B) Speed",
                  "Speed stays constant while velocity direction changes."
                ],
                [
                  "medium",
                  "calculation",
                  "A 0.50 kg ball moves at 4.0 m/s in a circle of radius 0.80 m. Find the centripetal force.",
                  null,
                  "10 N",
                  "F_c = mv² ÷ r = 0.50 × 16 ÷ 0.80 = 10 N."
                ],
                [
                  "hard",
                  "frq",
                  "FRQ — Experimental Design: Design an experiment to study how centripetal force depends on speed for a ball on a string. Describe measurements and graph choice.",
                  null,
                  "Spin a rubber stopper on a string through a tube with hanging masses providing tension; keep radius fixed by adjusting string length, measure period with several trials, compute v = 2πr/T, and plot F versus v² to get a straight line.",
                  "Varying speed while holding radius and mass fixed isolates the v² dependence."
                ],
                [
                  "medium",
                  "short_answer",
                  "Why does a car slide outward if friction is too small on a curve?",
                  null,
                  "The available friction is less than mv² ÷ r, so it cannot provide enough inward force to keep the circular path.",
                  "Insufficient inward force lets inertia carry the car along a wider path."
                ]
              ],
              "figures": [
                "circular-motion",
                "adv-conical-pendulum"
              ]
            },
            {
              "title": "Universal Gravitation & Orbits",
              "facts": [
                "Newton's law of gravitation says every pair of masses attracts with force G m₁ m₂ ÷ r².",
                "Gravitational force follows an inverse-square law, weakening quickly with distance.",
                "For a circular orbit, gravity provides the centripetal force, giving orbital speed √(GM ÷ r).",
                "Kepler's third law states that the square of orbital period is proportional to the cube of orbit radius."
              ],
              "vocab": [
                [
                  "Gravitational constant",
                  "G = 6.67 × 10⁻¹¹ N·m²/kg², the constant in Newton's gravitation law."
                ],
                [
                  "Inverse-square law",
                  "A relationship where force falls as one over distance squared."
                ],
                [
                  "Kepler's third law",
                  "The rule that T² is proportional to r³ for orbiting bodies."
                ],
                [
                  "Geostationary orbit",
                  "A 24-hour equatorial orbit that keeps a satellite above one point on Earth."
                ]
              ],
              "formulas": [
                [
                  "Newton's Law of Gravitation",
                  "F = G m₁ m₂ ÷ r²",
                  "F = \\dfrac{G m_1 m_2}{r^2}",
                  "F = force (N), G = 6.67 × 10⁻¹¹ N·m²/kg², m = masses (kg), r = separation (m)"
                ],
                [
                  "Orbital Speed",
                  "v = √(G M ÷ r)",
                  "v = \\sqrt{\\dfrac{G M}{r}}",
                  "v = orbital speed (m/s), G = gravitational constant, M = central mass (kg), r = orbit radius (m)"
                ],
                [
                  "Kepler's Third Law",
                  "T² = 4 π² r³ ÷ (G M)",
                  "T^2 = \\dfrac{4 \\pi^2 r^3}{G M}",
                  "T = orbital period (s), r = orbit radius (m), G = gravitational constant, M = central mass (kg)"
                ]
              ],
              "examples": [
                [
                  "Surface Gravity of Earth",
                  "Find g at Earth's surface using M = 5.97 × 10²⁴ kg and R = 6.37 × 10⁶ m.",
                  [
                    "Use g = GM ÷ R².",
                    "g = (6.67 × 10⁻¹¹)(5.97 × 10²⁴) ÷ (6.37 × 10⁶)² ≈ 3.98 × 10¹⁴ ÷ 4.06 × 10¹³ ≈ 9.8 m/s²."
                  ],
                  "≈ 9.8 m/s²"
                ],
                [
                  "Low-Earth Orbit Speed",
                  "Find the orbital speed at r = 7.0 × 10⁶ m from Earth's center using GM = 3.99 × 10¹⁴.",
                  [
                    "Use v = √(GM ÷ r).",
                    "v = √(3.99 × 10¹⁴ ÷ 7.0 × 10⁶) ≈ √(5.70 × 10⁷) ≈ 7,550 m/s."
                  ],
                  "≈ 7,550 m/s"
                ]
              ],
              "problems": [
                [
                  "easy",
                  "multiple_choice",
                  "If orbital radius increases, what happens to gravitational force from the central body?",
                  [
                    "A) It increases",
                    "B) It decreases",
                    "C) It stays the same",
                    "D) It becomes zero"
                  ],
                  "B) It decreases",
                  "Gravitational force follows an inverse-square law with distance."
                ],
                [
                  "medium",
                  "calculation",
                  "Find the gravitational force between a 500 kg satellite and Earth (M = 5.97 × 10²⁴ kg) at r = 7.0 × 10⁶ m.",
                  null,
                  "About 4,060 N",
                  "F = GmM ÷ r² = (6.67 × 10⁻¹¹)(500)(5.97 × 10²⁴) ÷ (4.9 × 10¹³) ≈ 4,060 N."
                ],
                [
                  "hard",
                  "frq",
                  "FRQ — Mathematical Routines: Derive the circular orbital speed formula v = √(GM ÷ r) from Newton's second law and gravitation.",
                  null,
                  "Set gravitational force equal to centripetal force: GMm ÷ r² = mv² ÷ r. Cancel m and one r: v² = GM ÷ r, so v = √(GM ÷ r).",
                  "Gravity supplies the centripetal force for the orbit."
                ],
                [
                  "medium",
                  "short_answer",
                  "Why does the Moon have a much longer orbital period than a low-Earth satellite?",
                  null,
                  "The Moon orbits at a much larger radius, so its speed is lower and its path is much longer.",
                  "Period grows strongly with orbit radius by Kepler's third law."
                ]
              ],
              "figures": [
                "adv-escape-potential"
              ]
            }
          ]
        }
      ]
    },
    {
      "title": "Work, Energy, Power & Linear Momentum",
      "summary": "Work–energy theorem, variable forces, conservative systems, impulse, collisions, and center of mass.",
      "chapters": [
        {
          "title": "Work-Energy Theorem, Variable Forces, Springs & Conservative Systems",
          "sections": [
            {
              "title": "Drag Forces & Springs",
              "facts": [
                "Drag force is a fluid resistance that grows with speed and depends on shape and area.",
                "Terminal velocity is reached when drag balances weight, making net force zero.",
                "Hooke's law says an ideal spring pulls back with a force proportional to its stretch.",
                "A stretched or compressed spring stores elastic potential energy equal to ½kx²."
              ],
              "vocab": [
                [
                  "Drag force",
                  "The resistive force a fluid exerts on a moving object."
                ],
                [
                  "Terminal velocity",
                  "The constant speed reached when drag balances weight."
                ],
                [
                  "Spring constant",
                  "The stiffness k of a spring, measured in N/m."
                ],
                [
                  "Hooke's law",
                  "The rule that spring force equals −k times displacement from rest length."
                ]
              ],
              "formulas": [
                [
                  "Drag Force",
                  "F_D = ½ C ρ A v²",
                  "F_D = \\tfrac{1}{2} C \\rho A v^2",
                  "F_D = drag (N), C = drag coefficient, ρ = fluid density (kg/m³), A = area (m²), v = speed (m/s)"
                ],
                [
                  "Hooke's Law",
                  "F_s = −k x",
                  "F_s = -k x",
                  "F_s = spring force (N), k = spring constant (N/m), x = displacement from rest length (m)"
                ],
                [
                  "Elastic Potential Energy",
                  "U_s = ½ k x²",
                  "U_s = \\tfrac{1}{2} k x^2",
                  "U_s = stored spring energy (J), k = spring constant (N/m), x = stretch or compression (m)"
                ]
              ],
              "examples": [
                [
                  "Stretching a Spring",
                  "A spring with k = 300 N/m is stretched 0.050 m. Find the force and elastic potential energy.",
                  [
                    "Force: F = kx = 300 × 0.050 = 15 N.",
                    "Energy: U = ½kx² = 0.5 × 300 × (0.050)² = 0.375 J."
                  ],
                  "F = 15 N; U = 0.375 J"
                ],
                [
                  "Mass Dropped on a Spring",
                  "A 2.0 kg mass is dropped from rest 0.40 m onto a spring with k = 800 N/m. Find the maximum compression x.",
                  [
                    "Energy conservation: mg(h + x) = ½kx².",
                    "19.6(0.40 + x) = 400x² → 400x² − 19.6x − 7.84 = 0.",
                    "x = (19.6 + √(384 + 12,544)) ÷ 800 ≈ 0.167 m."
                  ],
                  "≈ 0.167 m"
                ]
              ],
              "problems": [
                [
                  "easy",
                  "multiple_choice",
                  "What is the net force on a skydiver at terminal velocity?",
                  [
                    "A) Equal to weight downward",
                    "B) Zero",
                    "C) Half the weight",
                    "D) Upward and increasing"
                  ],
                  "B) Zero",
                  "At terminal velocity drag balances weight, so net force is zero."
                ],
                [
                  "medium",
                  "calculation",
                  "A spring with k = 500 N/m is compressed 0.020 m. Find its stored energy.",
                  null,
                  "0.10 J",
                  "U = ½kx² = 0.5 × 500 × 0.0004 = 0.10 J."
                ],
                [
                  "hard",
                  "frq",
                  "FRQ — Qualitative/Quantitative Translation: A skydiver jumps from rest. Explain how drag force, acceleration, and velocity change from the jump to terminal velocity.",
                  null,
                  "At first speed is zero and drag is zero, so acceleration is g downward. As speed grows, drag increases until drag equals weight; acceleration drops to zero and velocity levels off at terminal speed. Before opening, a second terminal speed is reached after the parachute increases drag area.",
                  "Acceleration depends on the changing difference between weight and drag."
                ],
                [
                  "medium",
                  "short_answer",
                  "Why does a parachute slow a skydiver so strongly?",
                  null,
                  "Its large area creates much more drag at the same speed, so the drag force quickly exceeds weight and reduces speed.",
                  "Drag scales with area and speed squared."
                ]
              ],
              "figures": []
            },
            {
              "title": "Work, Kinetic Energy & the Work–Energy Theorem",
              "facts": [
                "Work equals force times displacement times the cosine of the angle between them.",
                "Work is positive when force and motion point the same way, negative when they oppose, and zero when perpendicular.",
                "The work–energy theorem says net work equals the change in kinetic energy.",
                "Power is the rate of doing work and also equals force times speed for constant force."
              ],
              "vocab": [
                [
                  "Work",
                  "The energy transferred by a force acting through a displacement."
                ],
                [
                  "Kinetic energy",
                  "The energy an object has because of its motion, ½mv²."
                ],
                [
                  "Work–energy theorem",
                  "Net work done on an object equals its change in kinetic energy."
                ],
                [
                  "Power",
                  "The rate at which work is done or energy is transformed."
                ]
              ],
              "formulas": [
                [
                  "Work",
                  "W = F d cos θ",
                  "W = F d \\cos\\theta",
                  "W = work (J), F = force (N), d = displacement (m), θ = angle between force and displacement"
                ],
                [
                  "Kinetic Energy",
                  "KE = ½ m v²",
                  "KE = \\tfrac{1}{2} m v^2",
                  "KE = kinetic energy (J), m = mass (kg), v = speed (m/s)"
                ],
                [
                  "Power",
                  "P = W ÷ t = F v",
                  "P = \\dfrac{W}{t} = F v",
                  "P = power (W), W = work (J), t = time (s), F = force (N), v = speed (m/s)"
                ]
              ],
              "examples": [
                [
                  "Pulling a Crate at an Angle",
                  "A 50 N force pulls a 10 kg crate 10 m at 37° above the horizontal on frictionless ice. Find the work and final speed from rest.",
                  [
                    "W = Fd cos 37° = 50 × 10 × 0.80 = 400 J.",
                    "Work–energy theorem: 400 = ½(10)v² → v² = 80 → v ≈ 8.9 m/s."
                  ],
                  "W = 400 J; v ≈ 8.9 m/s"
                ],
                [
                  "Motor Lifting a Mass",
                  "A motor lifts a 20 kg load 5.0 m in 4.0 s at constant speed. Find the work and power output.",
                  [
                    "W = mgh = 20 × 9.8 × 5.0 = 980 J.",
                    "P = W ÷ t = 980 ÷ 4.0 = 245 W."
                  ],
                  "W = 980 J; P = 245 W"
                ]
              ],
              "problems": [
                [
                  "easy",
                  "multiple_choice",
                  "When is work done by a force equal to zero?",
                  [
                    "A) When force is perpendicular to displacement",
                    "B) When the object moves fast",
                    "C) When mass is large",
                    "D) When time is short"
                  ],
                  "A) When force is perpendicular to displacement",
                  "cos 90° = 0, so no work is done perpendicular to motion."
                ],
                [
                  "medium",
                  "calculation",
                  "A 12 N force pushes a crate 5.0 m in the direction of motion. Find the work done.",
                  null,
                  "60 J",
                  "W = Fd cos 0° = 12 × 5.0 = 60 J."
                ],
                [
                  "hard",
                  "frq",
                  "FRQ — Translation Between Representations: A net force starts at 0 N and rises steadily to 20 N over 4.0 m. Describe the work done using an F–x graph and compute it.",
                  null,
                  "The graph is a triangle with base 4.0 m and height 20 N; area = ½ × 4.0 × 20 = 40 J, which equals the net work done.",
                  "Work is the area under a force–displacement graph."
                ],
                [
                  "medium",
                  "short_answer",
                  "Why does a centripetal force do no work on an object in uniform circular motion?",
                  null,
                  "The force points toward the center while motion is tangent, so the angle is 90° and cos 90° = 0.",
                  "A force perpendicular to velocity changes direction but not speed."
                ]
              ],
              "figures": [
                "adv-variable-fx-graph"
              ]
            },
            {
              "title": "Potential Energy & Conservation of Energy",
              "facts": [
                "Gravitational potential energy near Earth equals mgh when height is measured from a chosen reference level.",
                "Elastic potential energy stored in a spring equals ½kx².",
                "Mechanical energy is conserved when only conservative forces do work.",
                "Work done by friction or drag changes mechanical energy into thermal energy."
              ],
              "vocab": [
                [
                  "Conservative force",
                  "A force such as gravity or a spring force whose work depends only on start and end positions."
                ],
                [
                  "Mechanical energy",
                  "The sum of kinetic and potential energy in a system."
                ],
                [
                  "Elastic potential energy",
                  "Energy stored in a stretched or compressed spring."
                ],
                [
                  "Conservation of energy",
                  "The rule that total energy never disappears, only changes form."
                ]
              ],
              "formulas": [
                [
                  "Gravitational Potential Energy",
                  "PE = m g h",
                  "PE = m g h",
                  "PE = potential energy (J), m = mass (kg), g = 9.8 m/s², h = height (m)"
                ],
                [
                  "Spring Potential Energy",
                  "U_s = ½ k x²",
                  "U_s = \\tfrac{1}{2} k x^2",
                  "U_s = stored energy (J), k = spring constant (N/m), x = stretch or compression (m)"
                ],
                [
                  "Mechanical Energy",
                  "E = KE + PE = constant",
                  "E = KE + PE = \\text{constant}",
                  "E = total mechanical energy (J), KE = kinetic energy (J), PE = potential energy (J)"
                ]
              ],
              "examples": [
                [
                  "Roller Coaster With Friction",
                  "A 200 kg car starts from rest at 30 m height and reaches the bottom at 22 m/s. Find the energy lost to friction.",
                  [
                    "Initial PE = mgh = 200 × 9.8 × 30 = 58,800 J.",
                    "Final KE = ½(200)(22²) = 48,400 J.",
                    "Energy lost = 58,800 − 48,400 = 10,400 J."
                  ],
                  "10,400 J lost"
                ],
                [
                  "Swinging Pendulum Speed",
                  "A 1.5 kg pendulum bob is released from a height of 1.2 m. Find its speed at the lowest point (no air resistance).",
                  [
                    "mgh = ½mv², so mass cancels.",
                    "v = √(2 × 9.8 × 1.2) ≈ 4.85 m/s."
                  ],
                  "About 4.85 m/s"
                ]
              ],
              "problems": [
                [
                  "easy",
                  "multiple_choice",
                  "Which force is conservative?",
                  [
                    "A) Friction",
                    "B) Drag",
                    "C) Gravity",
                    "D) Air resistance"
                  ],
                  "C) Gravity",
                  "Gravity is conservative because its work depends only on height change."
                ],
                [
                  "medium",
                  "calculation",
                  "A 3 kg object is lifted 4.0 m. Find its gain in gravitational potential energy.",
                  null,
                  "118 J",
                  "PE = mgh = 3 × 9.8 × 4.0 = 117.6 J ≈ 118 J."
                ],
                [
                  "hard",
                  "frq",
                  "FRQ — Qualitative/Quantitative Translation: A block slides down a rough ramp and compresses a spring. Describe the energy transfers from start to maximum compression.",
                  null,
                  "Gravitational PE becomes kinetic energy and thermal energy through friction; at maximum compression, remaining mechanical energy is stored as spring potential energy, and the block is briefly at rest.",
                  "Track PE, KE, and friction losses step by step."
                ],
                [
                  "medium",
                  "short_answer",
                  "Why can a roller coaster not reach a hill taller than its starting hill?",
                  null,
                  "It cannot create energy, and friction converts some mechanical energy to heat, so total height cannot exceed the start.",
                  "Mechanical energy only decreases when friction is present."
                ]
              ],
              "figures": [
                "energy-conservation"
              ]
            }
          ]
        },
        {
          "title": "Impulse, Center of Mass, 1D/2D Elastic & Inelastic Collisions",
          "sections": [
            {
              "title": "Impulse & Momentum",
              "facts": [
                "Momentum is mass times velocity and is a vector pointing with velocity.",
                "Impulse is average force times contact time and equals the change in momentum.",
                "The area under a force–time graph equals impulse.",
                "A larger contact time lowers the force needed for a given momentum change."
              ],
              "vocab": [
                [
                  "Momentum",
                  "The product of mass and velocity; a vector quantity."
                ],
                [
                  "Impulse",
                  "The product of average force and the time it acts; equals momentum change."
                ],
                [
                  "Impulse–momentum theorem",
                  "Impulse on an object equals its change in momentum."
                ],
                [
                  "Isolated system",
                  "A system with no net external force acting on it."
                ]
              ],
              "formulas": [
                [
                  "Momentum",
                  "p = m v",
                  "p = m v",
                  "p = momentum (kg·m/s), m = mass (kg), v = velocity (m/s)"
                ],
                [
                  "Impulse",
                  "J = F_avg Δt",
                  "J = F_{\\text{avg}} \\Delta t",
                  "J = impulse (N·s), F_avg = average force (N), Δt = contact time (s)"
                ],
                [
                  "Impulse–Momentum",
                  "J = Δp = m v_f − m v_i",
                  "J = \\Delta p = m v_f - m v_i",
                  "J = impulse (N·s), m = mass (kg), v_i and v_f = initial and final velocity (m/s)"
                ]
              ],
              "examples": [
                [
                  "Bouncing Ball Impulse",
                  "A 0.20 kg ball hits a wall at 10 m/s and rebounds at 8 m/s. If contact lasts 0.050 s, find the average force on the ball.",
                  [
                    "Take toward wall as positive: Δp = 0.20(−8 − 10) = −3.6 kg·m/s.",
                    "Impulse magnitude = 3.6 N·s; F_avg = J ÷ Δt = 3.6 ÷ 0.050 = 72 N."
                  ],
                  "72 N"
                ],
                [
                  "Stopping a Car",
                  "A 1,200 kg car at 20 m/s stops in 4.0 s. Find the average braking force.",
                  [
                    "Δp = 1,200(0 − 20) = −24,000 kg·m/s.",
                    "F_avg = Δp ÷ Δt = −24,000 ÷ 4.0 = −6,000 N."
                  ],
                  "6,000 N opposite to motion"
                ]
              ],
              "problems": [
                [
                  "easy",
                  "multiple_choice",
                  "What are the units of impulse?",
                  [
                    "A) N·s",
                    "B) J",
                    "C) W",
                    "D) N/m"
                  ],
                  "A) N·s",
                  "Impulse is force times time, and it equals kg·m/s."
                ],
                [
                  "medium",
                  "calculation",
                  "A 3.0 kg cart speeds up from 2.0 m/s to 6.0 m/s. Find its change in momentum.",
                  null,
                  "12 kg·m/s",
                  "Δp = m(v_f − v_i) = 3.0(6.0 − 2.0) = 12 kg·m/s."
                ],
                [
                  "hard",
                  "frq",
                  "FRQ — Experimental Design: Describe how to test momentum conservation using two carts, a track, and motion sensors.",
                  null,
                  "Measure each cart mass, record velocities before and after collision with sensors, compute total p before and after, repeat with elastic and inelastic setups, and compare within measurement uncertainty.",
                  "Valid tests measure both velocities on each side of the collision and check total momentum."
                ],
                [
                  "medium",
                  "short_answer",
                  "Why do crash-test dummies survive better with crumple zones?",
                  null,
                  "Crumple zones lengthen the stopping time, reducing the average force for the same momentum change.",
                  "Impulse is fixed, so longer time means smaller force."
                ]
              ],
              "figures": [
                "momentum-collision",
                "adv-center-of-mass"
              ]
            },
            {
              "title": "Conservation of Momentum & Collisions",
              "facts": [
                "In an isolated system, total momentum before a collision equals total momentum after.",
                "Momentum is conserved in both elastic and inelastic collisions, and in two dimensions by components.",
                "Kinetic energy is conserved only in elastic collisions.",
                "In a perfectly inelastic collision, objects stick together and move with one shared velocity."
              ],
              "vocab": [
                [
                  "Elastic collision",
                  "A collision that conserves both momentum and kinetic energy."
                ],
                [
                  "Inelastic collision",
                  "A collision that conserves momentum but not kinetic energy."
                ],
                [
                  "Perfectly inelastic collision",
                  "A collision where objects stick together after impact."
                ],
                [
                  "Center of mass",
                  "The balance point of a system, whose motion depends only on external forces."
                ]
              ],
              "formulas": [
                [
                  "Conservation of Momentum",
                  "m₁v₁ᵢ + m₂v₂ᵢ = m₁v₁_f + m₂v₂_f",
                  "m_1 v_{1i} + m_2 v_{2i} = m_1 v_{1f} + m_2 v_{2f}",
                  "m = mass (kg), v = velocity before (i) and after (f) in m/s"
                ],
                [
                  "Elastic Collision Energy",
                  "½m₁v₁ᵢ² + ½m₂v₂ᵢ² = ½m₁v₁_f² + ½m₂v₂_f²",
                  "\\tfrac{1}{2} m_1 v_{1i}^2 + \\tfrac{1}{2} m_2 v_{2i}^2 = \\tfrac{1}{2} m_1 v_{1f}^2 + \\tfrac{1}{2} m_2 v_{2f}^2",
                  "KE is equal before and after only for elastic collisions"
                ],
                [
                  "Center-of-Mass Velocity",
                  "v_cm = (m₁v₁ + m₂v₂) ÷ (m₁ + m₂)",
                  "v_{\\text{cm}} = \\dfrac{m_1 v_1 + m_2 v_2}{m_1 + m_2}",
                  "v_cm = center-of-mass velocity (m/s), m = masses (kg), v = velocities (m/s)"
                ]
              ],
              "examples": [
                [
                  "Ballistic Pendulum",
                  "A 0.010 kg bullet moving at 400 m/s embeds in a 2.0 kg block hanging at rest. Find the block speed after impact and the height it rises.",
                  [
                    "Momentum: 0.010 × 400 = (2.010)v′ → v′ ≈ 1.99 m/s.",
                    "Energy after: h = v′² ÷ (2g) = 3.96 ÷ 19.6 ≈ 0.202 m."
                  ],
                  "v′ ≈ 1.99 m/s; h ≈ 0.202 m"
                ],
                [
                  "Equal-Mass Elastic Collision",
                  "A 1.0 kg cart moving at 6.0 m/s elastically hits an identical cart at rest. Find both final velocities.",
                  [
                    "For equal masses in a 1D elastic collision, velocities swap.",
                    "Final: first cart 0 m/s, second cart 6.0 m/s."
                  ],
                  "0 m/s and 6.0 m/s"
                ]
              ],
              "problems": [
                [
                  "easy",
                  "multiple_choice",
                  "What is conserved in every isolated collision?",
                  [
                    "A) Kinetic energy",
                    "B) Total momentum",
                    "C) Speed of each object",
                    "D) Temperature"
                  ],
                  "B) Total momentum",
                  "Momentum is conserved in all isolated collisions, elastic or inelastic."
                ],
                [
                  "medium",
                  "calculation",
                  "A 2.0 kg cart at 3.0 m/s hits a 1.0 kg cart at rest and they stick together. Find their final speed.",
                  null,
                  "2.0 m/s",
                  "Total p = 6.0 kg·m/s; total mass = 3.0 kg; v = 6.0 ÷ 3.0 = 2.0 m/s."
                ],
                [
                  "hard",
                  "frq",
                  "FRQ — Qualitative/Quantitative Translation: Compare the total momentum and total kinetic energy before and after a perfectly inelastic collision of two carts.",
                  null,
                  "Momentum is unchanged because no external force acts. Kinetic energy decreases because some energy becomes heat, sound, and deformation when the carts stick and move together.",
                  "Momentum conservation always holds; kinetic energy does not in inelastic collisions."
                ],
                [
                  "medium",
                  "short_answer",
                  "How does a rocket move in space with nothing to push against?",
                  null,
                  "It pushes exhaust gas backward, and the reaction pushes the rocket forward, conserving total momentum of the system.",
                  "The rocket and expelled gas exchange opposite momentum."
                ]
              ],
              "figures": [
                "momentum-collision"
              ]
            }
          ]
        }
      ]
    },
    {
      "title": "Rotation & Angular Momentum",
      "summary": "Torque, rotational inertia, rotational dynamics, rolling, and angular momentum.",
      "chapters": [
        {
          "title": "Torque, Static Equilibrium, Rotational Dynamics & Angular Momentum",
          "sections": [
            {
              "title": "Torque & Rotational Equilibrium",
              "facts": [
                "Torque is the turning effect of a force and equals force times lever arm times sine of the angle.",
                "Torque is positive for counterclockwise turns and negative for clockwise turns by convention.",
                "An object is in rotational equilibrium when the net torque about any pivot is zero.",
                "The center of mass is the point where the whole weight of an object can be considered to act."
              ],
              "vocab": [
                [
                  "Torque",
                  "The rotational effect of a force, measured in newton-meters."
                ],
                [
                  "Lever arm",
                  "The perpendicular distance from the pivot to the line of action of a force."
                ],
                [
                  "Rotational equilibrium",
                  "A state where net torque on an object is zero."
                ],
                [
                  "Center of mass",
                  "The balance point of a system where total mass can be treated as concentrated."
                ]
              ],
              "formulas": [
                [
                  "Torque",
                  "τ = r F sin θ",
                  "\\tau = r F \\sin\\theta",
                  "τ = torque (N·m), r = distance from pivot to force (m), F = force (N), θ = angle between r and F"
                ],
                [
                  "Rotational Equilibrium",
                  "Στ = 0",
                  "\\sum \\tau = 0",
                  "Sum of torques about any pivot equals zero"
                ],
                [
                  "Center of Mass (1D)",
                  "x_cm = Σ m_i x_i ÷ Σ m_i",
                  "x_{\\text{cm}} = \\dfrac{\\sum m_i x_i}{\\sum m_i}",
                  "x_cm = center-of-mass position (m), m_i = masses (kg), x_i = positions (m)"
                ]
              ],
              "examples": [
                [
                  "Wrench Torque",
                  "A 50 N force pulls at a right angle on a wrench 0.30 m from the pivot. Find the torque.",
                  [
                    "Use τ = rF sin 90°.",
                    "τ = 0.30 × 50 × 1 = 15 N·m."
                  ],
                  "15 N·m"
                ],
                [
                  "Balancing a Light Beam",
                  "A 2.0 kg mass sits 0.40 m left of the pivot. Where must a 4.0 kg mass sit on the right to balance?",
                  [
                    "Torque balance: 2.0g(0.40) = 4.0g(x).",
                    "x = 0.80 ÷ 4.0 = 0.20 m right of pivot."
                  ],
                  "0.20 m from the pivot"
                ]
              ],
              "problems": [
                [
                  "easy",
                  "multiple_choice",
                  "Which change increases torque for the same force?",
                  [
                    "A) Longer lever arm",
                    "B) Smaller force angle",
                    "C) Shorter lever arm",
                    "D) Less force"
                  ],
                  "A) Longer lever arm",
                  "Torque grows with distance from the pivot."
                ],
                [
                  "medium",
                  "calculation",
                  "A 20 N force acts 0.50 m from a pivot at 90°. Find the torque.",
                  null,
                  "10 N·m",
                  "τ = rF = 0.50 × 20 = 10 N·m."
                ],
                [
                  "hard",
                  "frq",
                  "FRQ — Experimental Design: Describe how to find the mass of an unknown meter stick using a known mass and a balance point.",
                  null,
                  "Balance the stick on a pivot with no extra mass to find its center of mass. Hang a known mass at a measured distance, move the pivot until balanced, and use Στ = 0 with the two lever arms to solve for the stick mass.",
                  "Torque balance about the new pivot relates the known and unknown masses."
                ],
                [
                  "medium",
                  "short_answer",
                  "Why does a doorknob sit far from the hinge?",
                  null,
                  "A larger distance from the hinge gives a larger torque for the same push, so the door turns more easily.",
                  "Torque grows with the distance from the pivot."
                ]
              ],
              "figures": [
                "free-body-incline"
              ]
            },
            {
              "title": "Statics of Beams, Ladders & Supports",
              "facts": [
                "Static equilibrium requires both zero net force and zero net torque.",
                "Choosing the pivot at an unknown force eliminates that force from the torque equation.",
                "For a beam at rest, the upward support forces add to the total weight.",
                "A ladder against a wall needs ground friction to balance the wall normal force."
              ],
              "vocab": [
                [
                  "Static equilibrium",
                  "The condition where an object stays at rest with zero net force and torque."
                ],
                [
                  "Pivot",
                  "The point chosen as the rotation axis for a torque calculation."
                ],
                [
                  "Line of action",
                  "The straight line along which a force acts."
                ],
                [
                  "Normal force",
                  "The perpendicular push from a surface."
                ]
              ],
              "formulas": [
                [
                  "Equilibrium Conditions",
                  "ΣF = 0 and Στ = 0",
                  "\\sum F = 0 \\quad \\text{and} \\quad \\sum \\tau = 0",
                  "Net force and net torque both equal zero"
                ],
                [
                  "Beam Support Sum",
                  "F_L + F_R = W",
                  "F_L + F_R = W",
                  "F_L and F_R = support forces (N), W = total weight (N)"
                ],
                [
                  "Torque Balance About Left End",
                  "F_R L = Σ W_i x_i",
                  "F_R L = \\sum W_i x_i",
                  "F_R = right support (N), L = beam length (m), W_i = weights at distance x_i"
                ]
              ],
              "examples": [
                [
                  "Beam With a Person on It",
                  "A 6.0 m beam weighs 200 N and rests on supports at both ends. A 400 N person stands 1.5 m from the left end. Find both support forces.",
                  [
                    "Force sum: F_L + F_R = 600 N.",
                    "Torque about left end: 400(1.5) + 200(3.0) = F_R(6.0) → 1,200 = 6.0F_R → F_R = 200 N.",
                    "Then F_L = 600 − 200 = 400 N."
                  ],
                  "F_L = 400 N; F_R = 200 N"
                ],
                [
                  "Balancing a Hanging Sign",
                  "A 100 N sign hangs 0.80 m from one end of a 2.0 m beam supported at both ends. Find the support force at the far end.",
                  [
                    "Torque about the near end: 100 × 0.80 = F_far × 2.0.",
                    "F_far = 80 ÷ 2.0 = 40 N."
                  ],
                  "40 N"
                ]
              ],
              "problems": [
                [
                  "easy",
                  "multiple_choice",
                  "How many conditions must a 2D static rigid body satisfy?",
                  [
                    "A) One",
                    "B) Two force equations and one torque equation",
                    "C) Only torque",
                    "D) None"
                  ],
                  "B) Two force equations and one torque equation",
                  "Static equilibrium needs ΣF_x = 0, ΣF_y = 0, and Στ = 0."
                ],
                [
                  "medium",
                  "calculation",
                  "A uniform 4.0 m beam weighs 300 N and is supported at both ends. Find each support force.",
                  null,
                  "150 N each",
                  "By symmetry, each support carries half the weight: 150 N."
                ],
                [
                  "hard",
                  "frq",
                  "FRQ — Translation Between Representations: Draw the force diagram for a resting ladder against a frictionless wall and write the equilibrium equations.",
                  null,
                  "Forces: weight down at center, ground normal up, wall normal horizontal outward, ground friction horizontal inward. Equations: N_ground = W, f = N_wall, and torque about base: N_wall h = W(L/2).",
                  "Torque about the ground eliminates friction and ground normal."
                ],
                [
                  "medium",
                  "short_answer",
                  "Why can a 2D problem be solved with three equilibrium equations?",
                  null,
                  "Unknown forces and torques can be found from ΣF_x = 0, ΣF_y = 0, and Στ = 0.",
                  "Three scalar equations solve for up to three unknown support forces."
                ]
              ],
              "figures": [
                "adv-ladder-equilibrium"
              ]
            },
            {
              "title": "Rotational Kinematics",
              "facts": [
                "Angular displacement is the angle turned, measured in radians, where θ = s ÷ r.",
                "Angular velocity and angular acceleration describe rotation just as linear velocity and acceleration describe straight-line motion.",
                "For constant angular acceleration, rotational kinematic equations mirror the linear ones.",
                "For rolling without slipping, linear speed equals radius times angular velocity."
              ],
              "vocab": [
                [
                  "Angular displacement",
                  "The angle through which an object rotates, in radians."
                ],
                [
                  "Angular acceleration",
                  "The rate of change of angular velocity, in rad/s²."
                ],
                [
                  "Tangential acceleration",
                  "The linear acceleration along the circular path, a_t = rα."
                ],
                [
                  "Radian",
                  "The angle where arc length equals radius; 2π radians = 360°."
                ],
                [
                  "Angular velocity",
                  "The rate of change of angular displacement, measured in rad/s."
                ]
              ],
              "formulas": [
                [
                  "Angular Velocity",
                  "ω = ω₀ + α t",
                  "\\omega = \\omega_0 + \\alpha t",
                  "ω = angular velocity (rad/s), ω₀ = initial angular velocity (rad/s), α = angular acceleration (rad/s²), t = time (s)"
                ],
                [
                  "Angular Displacement",
                  "θ = ω₀ t + ½ α t²",
                  "\\theta = \\omega_0 t + \\tfrac{1}{2} \\alpha t^2",
                  "θ = angle turned (rad), ω₀ = initial angular velocity (rad/s), α = angular acceleration (rad/s²), t = time (s)"
                ],
                [
                  "Rolling Without Slipping",
                  "v = r ω",
                  "v = r \\omega",
                  "v = center speed (m/s), r = radius (m), ω = angular velocity (rad/s)"
                ],
                [
                  "Angular Displacement with Initial Angle",
                  "θ = θ₀ + ω₀ t + ½ α t²",
                  "\\theta = \\theta_0 + \\omega_0 t + \\tfrac{1}{2} \\alpha t^2",
                  "θ = angular displacement (rad), θ₀ = initial angle (rad), ω₀ = initial angular velocity (rad/s), α = angular acceleration (rad/s²), t = time (s)"
                ],
                [
                  "Angular Velocity–Displacement",
                  "ω² = ω₀² + 2 α (θ − θ₀)",
                  "\\omega^2 = \\omega_0^2 + 2 \\alpha (\\theta - \\theta_0)",
                  "ω = final angular velocity (rad/s), ω₀ = initial angular velocity (rad/s), α = angular acceleration (rad/s²), θ − θ₀ = angular displacement (rad)"
                ],
                [
                  "Tangential Acceleration",
                  "a_t = r α",
                  "a_t = r \\alpha",
                  "a_t = tangential acceleration (m/s²), r = radius (m), α = angular acceleration (rad/s²)"
                ]
              ],
              "examples": [
                [
                  "Wheel Starting From Rest",
                  "A wheel starts from rest with α = 3.0 rad/s² for 4.0 s. Find its final angular speed, angle turned, and rim speed at r = 0.20 m.",
                  [
                    "ω = ω₀ + αt = 0 + 3.0(4.0) = 12 rad/s.",
                    "θ = ½αt² = 0.5(3.0)(16) = 24 rad.",
                    "v = rω = 0.20 × 12 = 2.4 m/s."
                  ],
                  "ω = 12 rad/s; θ = 24 rad; v = 2.4 m/s"
                ],
                [
                  "Convert RPM to Radians Per Second",
                  "A motor spins at 2,000 rpm. Express its angular speed in rad/s.",
                  [
                    "One turn is 2π rad, and one minute is 60 s.",
                    "ω = 2,000 × 2π ÷ 60 ≈ 209 rad/s."
                  ],
                  "About 209 rad/s"
                ]
              ],
              "problems": [
                [
                  "easy",
                  "multiple_choice",
                  "What is the angular speed of a wheel that turns 2π rad in 1.0 s?",
                  [
                    "A) 1 rad/s",
                    "B) 2π rad/s",
                    "C) π rad/s",
                    "D) 4π rad/s"
                  ],
                  "B) 2π rad/s",
                  "ω = Δθ ÷ Δt = 2π ÷ 1.0 = 2π rad/s."
                ],
                [
                  "medium",
                  "calculation",
                  "A wheel accelerates from 2.0 rad/s to 10 rad/s in 4.0 s. Find its angular acceleration.",
                  null,
                  "2.0 rad/s²",
                  "α = (10 − 2.0) ÷ 4.0 = 2.0 rad/s²."
                ],
                [
                  "hard",
                  "frq",
                  "FRQ — Translation Between Representations: Compare the linear and rotational kinematic equations for constant acceleration and explain each matching pair.",
                  null,
                  "Linear x = v₀t + ½at² corresponds to angular θ = ω₀t + ½αt²; v = v₀ + at corresponds to ω = ω₀ + αt; each linear quantity maps to its angular partner with r relating them.",
                  "Constant-acceleration structure is identical in both descriptions."
                ],
                [
                  "medium",
                  "short_answer",
                  "Why does a point on the rim of a wheel have greater linear speed than a point halfway out?",
                  null,
                  "Both turn with the same angular speed, but v = rω is larger for larger radius.",
                  "Same ω, larger r gives larger v."
                ]
              ],
              "figures": []
            },
            {
              "title": "Torque, Rotational Inertia & Newton's Second Law for Rotation",
              "facts": [
                "Rotational inertia measures how hard it is to change an object's rotation.",
                "Rotational inertia depends on mass and on how far the mass lies from the rotation axis.",
                "Newton's second law for rotation says net torque equals rotational inertia times angular acceleration.",
                "For a disk or solid cylinder rotating about its center, rotational inertia is ½MR²."
              ],
              "vocab": [
                [
                  "Rotational inertia",
                  "The resistance of an object to changes in rotational motion."
                ],
                [
                  "Moment of inertia",
                  "Another name for rotational inertia, measured in kg·m²."
                ],
                [
                  "Net torque",
                  "The total torque from all forces about the rotation axis."
                ],
                [
                  "Parallel-axis theorem",
                  "The relation I = I_cm + M d² for rotation about a parallel axis."
                ]
              ],
              "formulas": [
                [
                  "Newton's Second Law for Rotation",
                  "τ_net = I α",
                  "\\tau_{\\text{net}} = I \\alpha",
                  "τ_net = net torque (N·m), I = rotational inertia (kg·m²), α = angular acceleration (rad/s²)"
                ],
                [
                  "Rotational Inertia of Point Masses",
                  "I = Σ m_i r_i²",
                  "I = \\sum m_i r_i^2",
                  "I = rotational inertia (kg·m²), m_i = mass (kg), r_i = distance from axis (m)"
                ],
                [
                  "Rotational Inertia of a Disk",
                  "I = ½ M R²",
                  "I = \\tfrac{1}{2} M R^2",
                  "I = rotational inertia (kg·m²), M = disk mass (kg), R = disk radius (m)"
                ]
              ],
              "examples": [
                [
                  "Disk Under a Torque",
                  "A 4.0 kg disk of radius 0.50 m is acted on by a 2.0 N·m net torque. Find its rotational inertia and angular acceleration.",
                  [
                    "I = ½MR² = 0.5 × 4.0 × (0.50)² = 0.50 kg·m².",
                    "α = τ ÷ I = 2.0 ÷ 0.50 = 4.0 rad/s²."
                  ],
                  "I = 0.50 kg·m²; α = 4.0 rad/s²"
                ],
                [
                  "Two Masses on a Rod",
                  "Two point masses, 2.0 kg at 0.30 m and 1.0 kg at 0.60 m from an axis, rotate with the rod. Find the system rotational inertia.",
                  [
                    "I = Σmr² = 2.0(0.30)² + 1.0(0.60)².",
                    "I = 0.18 + 0.36 = 0.54 kg·m²."
                  ],
                  "0.54 kg·m²"
                ]
              ],
              "problems": [
                [
                  "easy",
                  "multiple_choice",
                  "Which object has the greatest rotational inertia for the same mass?",
                  [
                    "A) A small solid ball",
                    "B) A long rod spinning about its far end",
                    "C) A point mass at the axis",
                    "D) A thin ring of zero radius"
                  ],
                  "B) A long rod spinning about its far end",
                  "Mass farther from the axis gives larger rotational inertia."
                ],
                [
                  "medium",
                  "calculation",
                  "A 10 kg solid disk has radius 0.20 m. Find its rotational inertia about its center.",
                  null,
                  "0.20 kg·m²",
                  "I = ½MR² = 0.5 × 10 × 0.04 = 0.20 kg·m²."
                ],
                [
                  "hard",
                  "frq",
                  "FRQ — Qualitative/Quantitative Translation: Explain why a short wrench needs more force than a long wrench for the same bolt torque, using τ = rF sin θ.",
                  null,
                  "Torque must equal the same value; for smaller r, F must be larger. A long wrench provides a larger lever arm r, so less force gives the same torque.",
                  "Torque is the product of force and lever arm."
                ],
                [
                  "medium",
                  "short_answer",
                  "Why is it easier to spin a hollow ring than to stop it once spinning?",
                  null,
                  "Its mass is far from the axis, giving large rotational inertia, so it resists changes in rotation strongly.",
                  "Large rotational inertia means large torque is needed to change angular speed."
                ]
              ],
              "figures": []
            },
            {
              "title": "Rotational Kinetic Energy & Rolling",
              "facts": [
                "A rotating object has kinetic energy ½Iω², even if its center does not move.",
                "A rolling object has both translational kinetic energy and rotational kinetic energy.",
                "Rolling without slipping links speed to angular speed by v = ωr.",
                "For objects rolling down the same incline, the one with the smallest I ÷ (mr²) ratio reaches the bottom first."
              ],
              "vocab": [
                [
                  "Rotational kinetic energy",
                  "The energy an object has because it is spinning."
                ],
                [
                  "Rolling without slipping",
                  "Rolling motion where the contact point is instantaneously at rest."
                ],
                [
                  "Translational kinetic energy",
                  "The ½mv² energy of the center-of-mass motion."
                ],
                [
                  "Flywheel",
                  "A heavy wheel that stores rotational kinetic energy."
                ]
              ],
              "formulas": [
                [
                  "Rotational Kinetic Energy",
                  "KE_rot = ½ I ω²",
                  "KE_{\\text{rot}} = \\tfrac{1}{2} I \\omega^2",
                  "KE_rot = rotational kinetic energy (J), I = rotational inertia (kg·m²), ω = angular speed (rad/s)"
                ],
                [
                  "Rolling Total Kinetic Energy",
                  "KE_total = ½ m v² + ½ I ω²",
                  "KE_{\\text{total}} = \\tfrac{1}{2} m v^2 + \\tfrac{1}{2} I \\omega^2",
                  "m = mass (kg), v = center speed (m/s), I = rotational inertia (kg·m²), ω = angular speed (rad/s)"
                ],
                [
                  "Rolling Link",
                  "v = ω r",
                  "v = \\omega r",
                  "v = center speed (m/s), ω = angular speed (rad/s), r = radius (m)"
                ]
              ],
              "examples": [
                [
                  "Energy of a Spinning Disk",
                  "A disk has rotational inertia 0.50 kg·m² and spins at 10 rad/s. Find its rotational kinetic energy.",
                  [
                    "Use KE_rot = ½Iω².",
                    "KE_rot = 0.5 × 0.50 × 100 = 25 J."
                  ],
                  "25 J"
                ],
                [
                  "Total Energy of a Rolling Disk",
                  "A 2.0 kg disk (I = ½mr², r = 0.20 m) rolls without slipping at 3.0 m/s. Find its total kinetic energy.",
                  [
                    "Translational: ½mv² = 0.5 × 2.0 × 9.0 = 9.0 J.",
                    "ω = v ÷ r = 15 rad/s; I = 0.5 × 2.0 × 0.04 = 0.040 kg·m²; KE_rot = 0.5 × 0.040 × 225 = 4.5 J.",
                    "Total = 9.0 + 4.5 = 13.5 J."
                  ],
                  "13.5 J"
                ]
              ],
              "problems": [
                [
                  "easy",
                  "multiple_choice",
                  "Which rolling object has the largest fraction of its kinetic energy as rotation?",
                  [
                    "A) A solid sphere",
                    "B) A solid cylinder",
                    "C) A hollow hoop",
                    "D) All have the same"
                  ],
                  "C) A hollow hoop",
                  "A hoop has all its mass at radius r, so I = mr² and rotation stores a larger share."
                ],
                [
                  "medium",
                  "calculation",
                  "A hoops rotational inertia is 0.20 kg·m² and it spins at 6.0 rad/s. Find its rotational kinetic energy.",
                  null,
                  "3.6 J",
                  "KE_rot = ½Iω² = 0.5 × 0.20 × 36 = 3.6 J."
                ],
                [
                  "hard",
                  "frq",
                  "FRQ — Experimental Design: Describe how to test which of several round objects rolls down an incline fastest.",
                  null,
                  "Release each object from rest at the same height on the same incline, time each trip with repeated trials, keep mass and radius controlled or varied separately, and compare times to infer the effect of rotational inertia.",
                  "A fair race uses the same incline and start height, with repeated timing."
                ],
                [
                  "medium",
                  "short_answer",
                  "Why does a hollow hoop roll down a ramp slower than a solid disk of the same mass and radius?",
                  null,
                  "The hoop has its mass farther from the axis, so more energy must go into rotation and less into forward speed.",
                  "Larger rotational inertia takes a bigger share of the released potential energy."
                ]
              ],
              "figures": [
                "circular-motion"
              ]
            },
            {
              "title": "Angular Momentum & Conservation",
              "facts": [
                "Angular momentum is the product of rotational inertia and angular speed.",
                "A point mass moving off-axis carries angular momentum mvr sin θ about a chosen pivot.",
                "When no net external torque acts, total angular momentum stays constant.",
                "A skater who pulls in their arms decreases rotational inertia and spins faster to conserve angular momentum."
              ],
              "vocab": [
                [
                  "Angular momentum",
                  "The rotational analog of linear momentum; L = Iω for a rigid body."
                ],
                [
                  "Conservation of angular momentum",
                  "The rule that total angular momentum stays constant when net external torque is zero."
                ],
                [
                  "Angular impulse",
                  "The product of net torque and time, equal to angular momentum change."
                ],
                [
                  "Moment arm",
                  "The perpendicular distance from the axis to a force line of action."
                ]
              ],
              "formulas": [
                [
                  "Angular Momentum",
                  "L = I ω",
                  "L = I \\omega",
                  "L = angular momentum (kg·m²/s), I = rotational inertia (kg·m²), ω = angular speed (rad/s)"
                ],
                [
                  "Point-Mass Angular Momentum",
                  "L = m v r sin θ",
                  "L = m v r \\sin\\theta",
                  "L = angular momentum, m = mass (kg), v = speed (m/s), r = distance from pivot (m), θ = angle between r and v"
                ],
                [
                  "Conservation of Angular Momentum",
                  "I₁ ω₁ = I₂ ω₂",
                  "I_1 \\omega_1 = I_2 \\omega_2",
                  "I = rotational inertia (kg·m²), ω = angular speed (rad/s) at two moments"
                ],
                [
                  "Angular Impulse–Momentum",
                  "ΔL = τ Δt",
                  "\\Delta L = \\tau \\Delta t",
                  "ΔL = change in angular momentum (kg·m²/s), τ = net torque (N·m), Δt = time (s)"
                ],
                [
                  "Conservation of Angular Momentum (Isolated)",
                  "L_i = L_f",
                  "L_i = L_f",
                  "L_i = initial angular momentum (kg·m²/s), L_f = final angular momentum (kg·m²/s)"
                ]
              ],
              "examples": [
                [
                  "Spinning Skater",
                  "A skater has I = 4.0 kg·m² and ω = 2.0 rad/s. The skater pulls in their arms to I = 1.6 kg·m². Find the new angular speed.",
                  [
                    "Conserve angular momentum: I₁ω₁ = I₂ω₂.",
                    "4.0 × 2.0 = 1.6 × ω₂ → ω₂ = 5.0 rad/s."
                  ],
                  "5.0 rad/s"
                ],
                [
                  "Torque Changes Angular Momentum",
                  "A disk with I = 2.0 kg·m² spins at 3.0 rad/s. A net torque of 4.0 N·m acts for 2.0 s. Find the final angular speed.",
                  [
                    "L_i = Iω = 2.0 × 3.0 = 6.0 kg·m²/s.",
                    "ΔL = τΔt = 4.0 × 2.0 = 8.0; L_f = 14.0; ω_f = L_f ÷ I = 7.0 rad/s."
                  ],
                  "7.0 rad/s"
                ]
              ],
              "problems": [
                [
                  "easy",
                  "multiple_choice",
                  "Angular momentum is conserved when what quantity is zero?",
                  [
                    "A) Rotational inertia",
                    "B) Net external torque",
                    "C) Angular speed",
                    "D) Mass"
                  ],
                  "B) Net external torque",
                  "Zero net external torque means angular momentum cannot change."
                ],
                [
                  "medium",
                  "calculation",
                  "A flywheel with I = 5.0 kg·m² spins at 4.0 rad/s. Find its angular momentum.",
                  null,
                  "20 kg·m²/s",
                  "L = Iω = 5.0 × 4.0 = 20 kg·m²/s."
                ],
                [
                  "hard",
                  "frq",
                  "FRQ — Mathematical Routines: Starting from τ_net = ΔL ÷ Δt, explain why angular momentum is constant when net external torque is zero.",
                  null,
                  "If τ_net = 0, then ΔL ÷ Δt = 0, so ΔL = 0; angular momentum L stays constant over time.",
                  "Zero net torque means zero rate of change of angular momentum."
                ],
                [
                  "medium",
                  "short_answer",
                  "Why does a spinning top stay upright for a long time?",
                  null,
                  "Its large angular momentum resists changes in the direction of the axis, so gravity torque changes direction slowly.",
                  "Angular momentum vector resists tilting."
                ]
              ],
              "figures": []
            }
          ]
        }
      ]
    },
    {
      "title": "Oscillations, Waves & Sound",
      "summary": "Simple harmonic motion, mechanical waves, standing waves, resonance, beats, and the Doppler effect.",
      "chapters": [
        {
          "title": "Simple Harmonic Motion (Springs, Pendulums & Damping)",
          "sections": [
            {
              "title": "Simple Harmonic Motion: Springs & Pendulums",
              "facts": [
                "Simple harmonic motion occurs when the restoring force is proportional to displacement and points opposite to it.",
                "A mass on an ideal spring follows SHM with period depending on mass and spring constant.",
                "A simple pendulum follows SHM for small angles, with period depending on length and g.",
                "Acceleration in SHM equals −ω²x and reaches maximum magnitude at the endpoints."
              ],
              "vocab": [
                [
                  "Simple harmonic motion",
                  "Oscillation where restoring force is proportional to displacement."
                ],
                [
                  "Amplitude",
                  "The maximum displacement from equilibrium."
                ],
                [
                  "Period",
                  "The time for one complete oscillation."
                ],
                [
                  "Equilibrium",
                  "The position where net force is zero."
                ],
                [
                  "Restoring force",
                  "A force that points opposite to displacement and pushes a system back toward equilibrium."
                ]
              ],
              "formulas": [
                [
                  "Hooke's Law",
                  "F = −k x",
                  "F = -k x",
                  "F = restoring force (N), k = spring constant (N/m), x = displacement from equilibrium (m)"
                ],
                [
                  "Spring Period",
                  "T = 2π √(m ÷ k)",
                  "T = 2 \\pi \\sqrt{\\dfrac{m}{k}}",
                  "T = period (s), m = mass (kg), k = spring constant (N/m)"
                ],
                [
                  "Pendulum Period",
                  "T = 2π √(L ÷ g)",
                  "T = 2 \\pi \\sqrt{\\dfrac{L}{g}}",
                  "T = period (s), L = pendulum length (m), g = 9.8 m/s²"
                ],
                [
                  "SHM Position–Time",
                  "x(t) = A cos(2π f t)",
                  "x(t) = A \\cos(2\\pi f t)",
                  "x = position (m), A = amplitude (m), f = frequency (Hz), t = time (s)"
                ]
              ],
              "examples": [
                [
                  "Period of a Spring Oscillator",
                  "A 0.50 kg mass hangs on a spring with k = 200 N/m. Find the period and frequency.",
                  [
                    "T = 2π√(m ÷ k) = 2π√(0.50 ÷ 200) = 2π√0.0025 ≈ 0.314 s.",
                    "f = 1 ÷ T ≈ 3.18 Hz."
                  ],
                  "T ≈ 0.314 s; f ≈ 3.18 Hz"
                ],
                [
                  "Period of a Pendulum",
                  "A pendulum is 1.0 m long. Find its period on Earth (g = 9.8 m/s²).",
                  [
                    "Use T = 2π√(L ÷ g).",
                    "T = 2π√(1.0 ÷ 9.8) ≈ 2.0 s."
                  ],
                  "About 2.0 s"
                ]
              ],
              "problems": [
                [
                  "easy",
                  "multiple_choice",
                  "What quantity does the period of a simple pendulum depend on (small angles)?",
                  [
                    "A) Mass",
                    "B) Length",
                    "C) Amplitude",
                    "D) Color"
                  ],
                  "B) Length",
                  "The small-angle period depends on length and g, not mass."
                ],
                [
                  "medium",
                  "calculation",
                  "A spring has k = 100 N/m and supports a 0.40 kg mass. Find its oscillation period.",
                  null,
                  "About 0.40 s",
                  "T = 2π√(0.40 ÷ 100) = 2π(0.0632) ≈ 0.40 s."
                ],
                [
                  "hard",
                  "frq",
                  "FRQ — Experimental Design: Describe how to measure g using a simple pendulum.",
                  null,
                  "Measure length L from pivot to bob center, release at a small angle, time 10 oscillations to reduce timing error, repeat for several lengths, plot T² versus L; the slope is 4π² ÷ g, so g = 4π² ÷ slope.",
                  "Linearizing T² vs L gives g from the slope."
                ],
                [
                  "medium",
                  "short_answer",
                  "Why does a pendulum period not depend on mass?",
                  null,
                  "In the restoring force and inertia, mass appears on both sides and cancels in the period formula.",
                  "Both force and inertia scale with mass."
                ]
              ],
              "figures": [
                "adv-shm-kinematics"
              ]
            },
            {
              "title": "Energy and Graphs in SHM",
              "facts": [
                "Total energy in ideal SHM is constant and equals ½kA².",
                "Energy alternates between kinetic and spring potential throughout each cycle.",
                "Speed is maximum at equilibrium and zero at maximum displacement.",
                "At any position x, speed is v = ω√(A² − x²)."
              ],
              "vocab": [
                [
                  "Total SHM energy",
                  "The constant sum of kinetic and potential energy, ½kA²."
                ],
                [
                  "Angular frequency",
                  "ω = √(k ÷ m), related to period by ω = 2π ÷ T."
                ],
                [
                  "Maximum speed",
                  "v_max = Aω, reached at equilibrium."
                ],
                [
                  "Phase",
                  "The fraction of a cycle completed at a given moment."
                ]
              ],
              "formulas": [
                [
                  "Total Energy in SHM",
                  "E = ½ k A²",
                  "E = \\tfrac{1}{2} k A^2",
                  "E = total energy (J), k = spring constant (N/m), A = amplitude (m)"
                ],
                [
                  "Maximum Speed",
                  "v_max = A ω",
                  "v_{\\text{max}} = A \\omega",
                  "v_max = maximum speed (m/s), A = amplitude (m), ω = angular frequency (rad/s)"
                ],
                [
                  "Angular Frequency",
                  "ω = √(k ÷ m)",
                  "\\omega = \\sqrt{\\dfrac{k}{m}}",
                  "ω = angular frequency (rad/s), k = spring constant (N/m), m = mass (kg)"
                ]
              ],
              "examples": [
                [
                  "Energy of a Spring Oscillator",
                  "A 0.50 kg mass oscillates on a spring with k = 200 N/m and amplitude 0.10 m. Find the total energy and maximum speed.",
                  [
                    "E = ½kA² = 0.5 × 200 × 0.010 = 1.0 J.",
                    "ω = √(200 ÷ 0.50) = 20 rad/s; v_max = Aω = 0.10 × 20 = 2.0 m/s."
                  ],
                  "E = 1.0 J; v_max = 2.0 m/s"
                ],
                [
                  "Speed at Half Amplitude",
                  "Using the same oscillator (ω = 20 rad/s, A = 0.10 m), find the speed at x = 0.050 m.",
                  [
                    "Use v = ω√(A² − x²).",
                    "v = 20√(0.010 − 0.0025) = 20(0.0866) ≈ 1.73 m/s."
                  ],
                  "About 1.73 m/s"
                ]
              ],
              "problems": [
                [
                  "easy",
                  "multiple_choice",
                  "Where does an oscillator have its maximum speed?",
                  [
                    "A) At maximum displacement",
                    "B) At equilibrium",
                    "C) Halfway to the endpoint",
                    "D) Never"
                  ],
                  "B) At equilibrium",
                  "All energy is kinetic at equilibrium, so speed is maximum."
                ],
                [
                  "medium",
                  "calculation",
                  "An oscillator has k = 400 N/m and amplitude 0.050 m. Find its total energy.",
                  null,
                  "0.50 J",
                  "E = ½kA² = 0.5 × 400 × 0.0025 = 0.50 J."
                ],
                [
                  "hard",
                  "frq",
                  "FRQ — Translation Between Representations: Sketch and explain how kinetic energy and potential energy vary with position for a spring oscillator.",
                  null,
                  "PE is a parabola rising from zero at x = 0 to ½kA² at ±A; KE is highest at x = 0 and falls to zero at ±A; the sum is a horizontal line at ½kA².",
                  "The two curves trade places while their sum stays constant."
                ],
                [
                  "medium",
                  "short_answer",
                  "Why does a real pendulum eventually stop swinging?",
                  null,
                  "Air resistance and friction remove mechanical energy as thermal energy, so amplitude decreases.",
                  "Nonconservative forces dissipate energy."
                ]
              ],
              "figures": []
            }
          ]
        },
        {
          "title": "Standing Waves, Resonance, Beats & Quantitative Doppler Effect",
          "sections": [
            {
              "title": "Mechanical Waves",
              "facts": [
                "A mechanical wave carries energy through a medium without carrying the medium along.",
                "Wave speed equals frequency times wavelength, and on a string it depends on tension and linear density.",
                "Superposition means overlapping waves add displacements point by point, producing interference.",
                "Standing waves form on fixed strings with nodes at both ends and resonant frequencies that are multiples of the fundamental."
              ],
              "vocab": [
                [
                  "Wavelength",
                  "The distance between two consecutive matching points on a wave."
                ],
                [
                  "Wave speed",
                  "The speed at which wave crests move through a medium."
                ],
                [
                  "Standing wave",
                  "A fixed vibration pattern formed by reflected waves interfering."
                ],
                [
                  "Resonance",
                  "Large vibration when a driving frequency matches a natural frequency."
                ],
                [
                  "Linear mass density",
                  "The mass per unit length of a string or wire."
                ]
              ],
              "formulas": [
                [
                  "Wave Speed",
                  "v = f λ",
                  "v = f \\lambda",
                  "v = wave speed (m/s), f = frequency (Hz), λ = wavelength (m)"
                ],
                [
                  "String Wave Speed",
                  "v = √(T ÷ μ)",
                  "v = \\sqrt{\\dfrac{T}{\\mu}}",
                  "v = speed (m/s), T = string tension (N), μ = linear mass density (kg/m)"
                ],
                [
                  "String Harmonics",
                  "f_n = n v ÷ (2 L)",
                  "f_n = \\dfrac{n v}{2L}",
                  "f_n = nth harmonic (Hz), n = 1, 2, 3..., v = wave speed (m/s), L = string length (m)"
                ],
                [
                  "String Wave Speed (Tension and Linear Density)",
                  "v = √(F_T ÷ (m ÷ ℓ))",
                  "v = \\sqrt{\\dfrac{F_T}{m/\\ell}}",
                  "v = wave speed (m/s), F_T = tension (N), m = string mass (kg), ℓ = string length (m)"
                ]
              ],
              "examples": [
                [
                  "Speed on a Guitar String",
                  "A string has tension 64 N and linear density 0.0040 kg/m. Find its wave speed and fundamental frequency for L = 1.0 m.",
                  [
                    "v = √(T ÷ μ) = √(64 ÷ 0.0040) = √16,000 ≈ 126.5 m/s.",
                    "f₁ = v ÷ (2L) = 126.5 ÷ 2.0 ≈ 63.2 Hz."
                  ],
                  "v ≈ 126.5 m/s; f₁ ≈ 63.2 Hz"
                ],
                [
                  "Wavelength of a Sound Wave",
                  "A 440 Hz sound wave travels at 343 m/s. Find its wavelength.",
                  [
                    "Rearrange v = fλ to λ = v ÷ f.",
                    "λ = 343 ÷ 440 ≈ 0.78 m."
                  ],
                  "≈ 0.78 m"
                ]
              ],
              "problems": [
                [
                  "easy",
                  "multiple_choice",
                  "What happens to string wave speed if tension increases?",
                  [
                    "A) It decreases",
                    "B) It increases",
                    "C) It stays the same",
                    "D) It becomes zero"
                  ],
                  "B) It increases",
                  "v = √(T ÷ μ), so higher tension gives higher speed."
                ],
                [
                  "medium",
                  "calculation",
                  "A string has wave speed 120 m/s and length 0.80 m. Find its fundamental frequency.",
                  null,
                  "75 Hz",
                  "f₁ = v ÷ (2L) = 120 ÷ 1.6 = 75 Hz."
                ],
                [
                  "hard",
                  "frq",
                  "FRQ — Experimental Design: Describe how to measure wave speed on a string by varying tension.",
                  null,
                  "Attach a string to a signal generator or pluck it, vary hanging mass to change tension, measure wavelength from node spacing and frequency from the driver, and plot v versus √T to check the square-root relation.",
                  "Changing tension while measuring f and λ tests v = √(T/μ)."
                ],
                [
                  "medium",
                  "short_answer",
                  "Why does a guitar string sound higher when pressed against a fret?",
                  null,
                  "Pressing shortens the vibrating length L, raising the fundamental frequency f = v ÷ (2L).",
                  "Shorter string length gives higher resonant frequency."
                ]
              ],
              "figures": [
                "transverse-wave",
                "adv-pipe-harmonics"
              ]
            },
            {
              "title": "Sound, Light & Optics",
              "facts": [
                "Sound is a longitudinal pressure wave that needs a medium and travels at about 343 m/s in air.",
                "The Doppler effect is the change in observed frequency when source and observer move relative to each other.",
                "Light bends at a boundary according to Snell's law because its speed changes in each medium.",
                "A thin lens or mirror forms an image described by the thin lens equation and magnification."
              ],
              "vocab": [
                [
                  "Doppler effect",
                  "The frequency shift caused by relative motion between source and observer."
                ],
                [
                  "Index of refraction",
                  "The ratio of light speed in vacuum to its speed in a material."
                ],
                [
                  "Focal point",
                  "The point where parallel rays converge after passing through a lens or reflecting from a mirror."
                ],
                [
                  "Virtual image",
                  "An image that appears behind an optical device and cannot be projected on a screen."
                ],
                [
                  "Beat frequency",
                  "The frequency of loudness beats caused by two close frequencies."
                ]
              ],
              "formulas": [
                [
                  "Snell's Law",
                  "n₁ sin θ₁ = n₂ sin θ₂",
                  "n_1 \\sin\\theta_1 = n_2 \\sin\\theta_2",
                  "n = refractive index, θ = angle from the normal"
                ],
                [
                  "Thin Lens Equation",
                  "1 ÷ f = 1 ÷ d₀ + 1 ÷ d_i",
                  "\\dfrac{1}{f} = \\dfrac{1}{d_0} + \\dfrac{1}{d_i}",
                  "f = focal length (m), d₀ = object distance (m), d_i = image distance (m)"
                ],
                [
                  "Magnification",
                  "m = −d_i ÷ d₀",
                  "m = -\\dfrac{d_i}{d_0}",
                  "m = magnification, d_i = image distance (m), d₀ = object distance (m)"
                ],
                [
                  "Beat Frequency (Absolute)",
                  "|f_beat| = |f₁ − f₂|",
                  "|f_{\\text{beat}}| = |f_1 - f_2|",
                  "f_beat = beat frequency (Hz), f₁ and f₂ = two close frequencies (Hz)"
                ]
              ],
              "examples": [
                [
                  "Converging Lens Image",
                  "An object is 30 cm from a converging lens with f = 10 cm. Find the image distance and magnification.",
                  [
                    "1/f = 1/d₀ + 1/d_i → 1/10 = 1/30 + 1/d_i → 1/d_i = 1/15.",
                    "d_i = 15 cm; m = −15 ÷ 30 = −0.50."
                  ],
                  "d_i = 15 cm; m = −0.50"
                ],
                [
                  "Refraction Into Glass",
                  "Light in air strikes glass (n = 1.5) at 30° from the normal. Find the refracted angle.",
                  [
                    "Snell: 1.00 × sin 30° = 1.50 × sin θ₂.",
                    "sin θ₂ = 0.5 ÷ 1.5 = 0.333 → θ₂ ≈ 19.5°."
                  ],
                  "≈ 19.5°"
                ]
              ],
              "problems": [
                [
                  "easy",
                  "multiple_choice",
                  "What happens to light speed when it enters glass from air?",
                  [
                    "A) It increases",
                    "B) It decreases",
                    "C) It stays the same",
                    "D) It becomes zero"
                  ],
                  "B) It decreases",
                  "Light slows in a denser optical medium, which causes bending."
                ],
                [
                  "medium",
                  "calculation",
                  "An object is 20 cm from a converging lens with f = 15 cm. Find the image distance.",
                  null,
                  "60 cm",
                  "1/d_i = 1/15 − 1/20 = 1/60, so d_i = 60 cm."
                ],
                [
                  "hard",
                  "frq",
                  "FRQ — Translation Between Representations: Draw a ray diagram for an object inside the focal point of a converging lens and describe the image.",
                  null,
                  "Rays diverge after the lens; extending them backward gives a virtual, upright, enlarged image on the same side as the object.",
                  "Inside the focal point the lens acts like a magnifying glass."
                ],
                [
                  "medium",
                  "short_answer",
                  "Why does a star appear slightly higher than its true position?",
                  null,
                  "Starlight bends as it enters Earth's atmosphere, changing direction before reaching the eye.",
                  "Refraction in air bends rays gradually toward denser lower air."
                ]
              ],
              "figures": [
                "refraction-lens"
              ]
            }
          ]
        }
      ]
    },
    {
      "title": "Fluids",
      "summary": "Density, pressure, buoyancy, continuity, and Bernoulli's equation.",
      "chapters": [
        {
          "title": "Fluid Statics (Density, Pressure, Pascal's Principle & Buoyancy)",
          "sections": [
            {
              "title": "Density, Pressure & Buoyancy",
              "facts": [
                "Density equals mass divided by volume and identifies a material.",
                "Pressure is force per unit area, and fluid pressure increases with depth by ρgh.",
                "Archimedes' principle says buoyant force equals the weight of displaced fluid.",
                "A floating object displaces a weight of fluid equal to its own weight."
              ],
              "vocab": [
                [
                  "Density",
                  "Mass per unit volume of a substance."
                ],
                [
                  "Pressure",
                  "Force acting per unit area on a surface."
                ],
                [
                  "Buoyant force",
                  "The upward force a fluid exerts on an object in it."
                ],
                [
                  "Gauge pressure",
                  "Pressure measured above atmospheric pressure."
                ],
                [
                  "Hydrostatic pressure",
                  "Pressure caused by the weight of fluid above a point."
                ],
                [
                  "Archimedes' principle",
                  "The buoyant force on an object equals the weight of the fluid it displaces."
                ]
              ],
              "formulas": [
                [
                  "Density",
                  "ρ = m ÷ V",
                  "\\rho = \\dfrac{m}{V}",
                  "ρ = density (kg/m³), m = mass (kg), V = volume (m³)"
                ],
                [
                  "Fluid Pressure",
                  "P = P₀ + ρ g h",
                  "P = P_0 + \\rho g h",
                  "P = pressure (Pa), P₀ = surface pressure (Pa), ρ = fluid density (kg/m³), g = 9.8 m/s², h = depth (m)"
                ],
                [
                  "Buoyant Force",
                  "F_b = ρ_f g V_displaced",
                  "F_b = \\rho_f g V_{\\text{displaced}}",
                  "F_b = buoyant force (N), ρ_f = fluid density (kg/m³), V_displaced = displaced volume (m³)"
                ],
                [
                  "Pressure Definition",
                  "P = F⊥ ÷ A",
                  "P = \\dfrac{F_\\perp}{A}",
                  "P = pressure (Pa), F⊥ = perpendicular force (N), A = area (m²)"
                ],
                [
                  "Buoyant Force (Displaced Fluid)",
                  "F_b = ρ_fluid V_disp g",
                  "F_b = \\rho_{\\text{fluid}} V_{\\text{disp}} g",
                  "F_b = buoyant force (N), ρ_fluid = fluid density (kg/m³), V_disp = displaced volume (m³), g = 9.8 m/s²"
                ]
              ],
              "examples": [
                [
                  "Density of a Cube",
                  "A cube of side 0.10 m has a mass of 0.80 kg. Find its density.",
                  [
                    "Volume = (0.10)³ = 0.001 m³.",
                    "ρ = m ÷ V = 0.80 ÷ 0.001 = 800 kg/m³."
                  ],
                  "800 kg/m³"
                ],
                [
                  "Buoyant Force on a Submerged Block",
                  "A block displaces 0.0020 m³ of water. Find the buoyant force on it (ρ_water = 1,000 kg/m³).",
                  [
                    "Use F_b = ρ_f g V_displaced.",
                    "F_b = 1,000 × 9.8 × 0.0020 = 19.6 N."
                  ],
                  "19.6 N"
                ]
              ],
              "problems": [
                [
                  "easy",
                  "multiple_choice",
                  "What causes the buoyant force on an object in water?",
                  [
                    "A) Magnetism",
                    "B) Pressure difference between top and bottom",
                    "C) Gravity only downward",
                    "D) Friction"
                  ],
                  "B) Pressure difference between top and bottom",
                  "Deeper water pushes up more than shallow water pushes down."
                ],
                [
                  "medium",
                  "calculation",
                  "Find the gauge pressure at a depth of 3.0 m in water (ρ = 1,000 kg/m³).",
                  null,
                  "29,400 Pa",
                  "P = ρgh = 1,000 × 9.8 × 3.0 = 29,400 Pa."
                ],
                [
                  "hard",
                  "frq",
                  "FRQ — Experimental Design: Describe how to determine the density of an irregular object using water displacement and a scale.",
                  null,
                  "Measure mass with a scale. Fill a graduated cylinder with water, record the initial volume, submerge the object, record the final volume, and compute volume by difference. Divide mass by volume for density.",
                  "Mass over displaced volume gives density."
                ],
                [
                  "medium",
                  "short_answer",
                  "Why does a steel ship float while a steel block sinks?",
                  null,
                  "The ship shape displaces far more water, so the buoyant force matches the ship weight while the solid block displaces too little.",
                  "Floating depends on displaced volume, not just material density."
                ]
              ],
              "figures": [
                "adv-hydraulic-lift"
              ]
            }
          ]
        },
        {
          "title": "Fluid Dynamics (Continuity & Bernoulli's Principle)",
          "sections": [
            {
              "title": "Fluid Flow, Continuity & Bernoulli",
              "facts": [
                "An ideal fluid is incompressible and has no viscosity or turbulence.",
                "The continuity equation says the volume flow rate is the same in every part of a pipe.",
                "Bernoulli's equation says pressure plus kinetic energy per volume plus gravitational energy per volume stays constant along a streamline.",
                "Faster-moving fluid has lower pressure when height change is ignored."
              ],
              "vocab": [
                [
                  "Continuity equation",
                  "The rule that area times speed is constant along an incompressible pipe."
                ],
                [
                  "Bernoulli's equation",
                  "A conservation-of-energy equation for flowing fluids."
                ],
                [
                  "Incompressible",
                  "A fluid whose volume does not change under pressure."
                ],
                [
                  "Flow rate",
                  "The volume of fluid passing a point each second, Q = Av."
                ]
              ],
              "formulas": [
                [
                  "Volume Flow Rate",
                  "Q = A v",
                  "Q = A v",
                  "Q = flow rate (m³/s), A = cross-section area (m²), v = fluid speed (m/s)"
                ],
                [
                  "Continuity Equation",
                  "A₁ v₁ = A₂ v₂",
                  "A_1 v_1 = A_2 v_2",
                  "A = cross-section area (m²), v = fluid speed (m/s) at two points"
                ],
                [
                  "Bernoulli's Equation",
                  "P + ½ρv² + ρgh = constant",
                  "P + \\tfrac{1}{2} \\rho v^2 + \\rho g h = \\text{constant}",
                  "P = pressure (Pa), ρ = fluid density (kg/m³), v = speed (m/s), g = 9.8 m/s², h = height (m)"
                ],
                [
                  "Bernoulli's Equation (Two Points)",
                  "P₁ + ½ρv₁² + ρgy₁ = P₂ + ½ρv₂² + ρgy₂",
                  "P_1 + \\tfrac{1}{2}\\rho v_1^2 + \\rho g y_1 = P_2 + \\tfrac{1}{2}\\rho v_2^2 + \\rho g y_2",
                  "P = pressure (Pa), ρ = fluid density (kg/m³), v = speed (m/s), y = height (m), g = 9.8 m/s²"
                ]
              ],
              "examples": [
                [
                  "Narrowing Pipe",
                  "Water moves at 2.0 m/s through a 0.010 m² pipe and enters a 0.0040 m² section. Find the new speed.",
                  [
                    "Continuity: A₁v₁ = A₂v₂.",
                    "0.010 × 2.0 = 0.0040 × v₂ → v₂ = 5.0 m/s."
                  ],
                  "5.0 m/s"
                ],
                [
                  "Tank Outflow (Torricelli)",
                  "Water drains from a hole 5.0 m below the surface of a large tank. Find the exit speed.",
                  [
                    "Torricelli: v = √(2gh).",
                    "v = √(2 × 9.8 × 5.0) = √98 ≈ 9.9 m/s."
                  ],
                  "About 9.9 m/s"
                ]
              ],
              "problems": [
                [
                  "easy",
                  "multiple_choice",
                  "When a pipe narrows, what happens to the fluid speed?",
                  [
                    "A) It decreases",
                    "B) It increases",
                    "C) It stays the same",
                    "D) It becomes zero"
                  ],
                  "B) It increases",
                  "By continuity, smaller area gives larger speed for the same flow rate."
                ],
                [
                  "medium",
                  "calculation",
                  "Water flows at 3.0 m/s in a 0.020 m² pipe. Find the volume flow rate.",
                  null,
                  "0.060 m³/s",
                  "Q = Av = 0.020 × 3.0 = 0.060 m³/s."
                ],
                [
                  "hard",
                  "frq",
                  "FRQ — Qualitative/Quantitative Translation: Use Bernoulli's equation to explain why a roof can lift during high winds.",
                  null,
                  "Fast air above the roof has lower pressure than still air below; the pressure difference produces an upward net force on the roof. Bernoulli links higher speed to lower pressure along a streamline.",
                  "Faster air above means lower pressure above than below."
                ],
                [
                  "medium",
                  "short_answer",
                  "Why does a fluid speed up when it flows from a wide pipe into a narrow one?",
                  null,
                  "The same volume must pass through a smaller area each second, so it must move faster.",
                  "Continuity requires A₁v₁ = A₂v₂."
                ]
              ],
              "figures": [
                "adv-torricelli-tank"
              ]
            }
          ]
        }
      ]
    },
    {
      "title": "Thermodynamics",
      "summary": "Ideal gas law, kinetic theory, P–V diagrams, the first and second laws, and Carnot efficiency.",
      "chapters": [
        {
          "title": "Kinetic Theory, Ideal Gas Law, PV Diagrams & Heat Engines",
          "sections": [
            {
              "title": "Temperature, Heat & Thermal Energy Transfer",
              "facts": [
                "Temperature measures average particle kinetic energy, and objects in thermal equilibrium have the same temperature.",
                "Heat transferred at constant phase equals mass times specific heat times temperature change.",
                "During a phase change, energy goes into breaking bonds at constant temperature, Q = mL.",
                "Heat moves by conduction, convection, and radiation."
              ],
              "vocab": [
                [
                  "Temperature",
                  "A measure of the average kinetic energy of particles in a substance."
                ],
                [
                  "Specific heat",
                  "The heat needed to raise 1 kg of a substance by 1°C."
                ],
                [
                  "Latent heat",
                  "The heat needed to change phase of 1 kg of a substance at constant temperature."
                ],
                [
                  "Thermal equilibrium",
                  "The state where two touching objects have the same temperature and no net heat flows."
                ],
                [
                  "Thermal conductivity",
                  "A material property that measures how easily heat flows through it."
                ]
              ],
              "formulas": [
                [
                  "Heat Exchange",
                  "Q = m c ΔT",
                  "Q = m c \\Delta T",
                  "Q = heat (J), m = mass (kg), c = specific heat (J/kg·°C), ΔT = temperature change (°C)"
                ],
                [
                  "Phase Change Heat",
                  "Q = m L",
                  "Q = m L",
                  "Q = heat (J), m = mass (kg), L = latent heat (J/kg)"
                ],
                [
                  "Linear Thermal Expansion",
                  "ΔL = α L₀ ΔT",
                  "\\Delta L = \\alpha L_0 \\Delta T",
                  "ΔL = length change (m), α = expansion coefficient (1/°C), L₀ = original length (m), ΔT = temperature change (°C)"
                ],
                [
                  "Ideal Gas Law",
                  "PV = nRT",
                  "PV = nRT",
                  "P = pressure (Pa), V = volume (m³), n = moles, R = 8.31 J/(mol·K), T = temperature (K)"
                ]
              ],
              "examples": [
                [
                  "Mixing Hot and Cold Water",
                  "Mix 0.20 kg of water at 80°C with 0.30 kg of water at 20°C. Find the final temperature (no heat loss).",
                  [
                    "Heat lost = heat gained: 0.20(80 − T) = 0.30(T − 20).",
                    "16 − 0.20T = 0.30T − 6 → 22 = 0.50T → T = 44°C."
                  ],
                  "44°C"
                ],
                [
                  "Melting Ice",
                  "How much heat melts 0.50 kg of ice at 0°C? Use L_f = 3.34 × 10⁵ J/kg.",
                  [
                    "Use Q = mL.",
                    "Q = 0.50 × 3.34 × 10⁵ = 1.67 × 10⁵ J."
                  ],
                  "1.67 × 10⁵ J"
                ]
              ],
              "problems": [
                [
                  "easy",
                  "multiple_choice",
                  "What happens to temperature while ice melts at 0°C?",
                  [
                    "A) It rises steadily",
                    "B) It stays constant",
                    "C) It drops",
                    "D) It doubles"
                  ],
                  "B) It stays constant",
                  "During a phase change, added heat breaks bonds instead of raising temperature."
                ],
                [
                  "medium",
                  "calculation",
                  "How much heat warms 0.25 kg of water by 40°C? Use c = 4,200 J/kg·°C.",
                  null,
                  "42,000 J",
                  "Q = mcΔT = 0.25 × 4,200 × 40 = 42,000 J."
                ],
                [
                  "hard",
                  "frq",
                  "FRQ — Experimental Design: Describe a calorimetry experiment to measure the specific heat of an unknown metal block.",
                  null,
                  "Heat the metal block to a known temperature in boiling water, transfer it to a known mass of cool water in an insulated cup, measure the final equilibrium temperature, and equate heat lost by metal to heat gained by water to solve for c.",
                  "Isolation and temperature measurements let Q_lost = Q_gain solve for c."
                ],
                [
                  "medium",
                  "short_answer",
                  "Why does metal feel colder than wood at the same room temperature?",
                  null,
                  "Metal conducts heat away from your hand faster, so your skin loses heat quickly.",
                  "Higher thermal conductivity pulls heat from skin more rapidly."
                ]
              ],
              "figures": []
            },
            {
              "title": "Thermodynamics: First Law, PV Diagrams & Entropy",
              "facts": [
                "The first law of thermodynamics says internal energy change equals heat added minus work done by the gas.",
                "Work done by a gas equals the area under a pressure–volume graph or PΔV at constant pressure.",
                "The second law says total entropy increases, and heat cannot flow spontaneously from cold to hot.",
                "The maximum possible efficiency of a heat engine is 1 − T_C ÷ T_H using kelvin temperatures."
              ],
              "vocab": [
                [
                  "First law of thermodynamics",
                  "Energy conservation for thermal systems: ΔU = Q − W."
                ],
                [
                  "Isothermal process",
                  "A process at constant temperature."
                ],
                [
                  "Adiabatic process",
                  "A process with no heat exchange with the surroundings."
                ],
                [
                  "Entropy",
                  "A measure of disorder or spread-out energy in a system."
                ],
                [
                  "Root-mean-square speed",
                  "The typical speed of gas particles calculated from their average kinetic energy."
                ],
                [
                  "Internal energy",
                  "The total kinetic and potential energy of the particles in a system."
                ],
                [
                  "Monatomic gas",
                  "A gas whose particles are single atoms with no internal rotation or vibration."
                ],
                [
                  "Boltzmann constant",
                  "The constant k_B that relates a gas particle's average kinetic energy to temperature."
                ]
              ],
              "formulas": [
                [
                  "First Law",
                  "ΔU = Q − W",
                  "\\Delta U = Q - W",
                  "ΔU = internal energy change (J), Q = heat added (J), W = work done by the gas (J)"
                ],
                [
                  "Work at Constant Pressure",
                  "W = P ΔV",
                  "W = P \\Delta V",
                  "W = work done by gas (J), P = pressure (Pa), ΔV = volume change (m³)"
                ],
                [
                  "Maximum Engine Efficiency",
                  "e_max = 1 − T_C ÷ T_H",
                  "e_{\\text{max}} = 1 - \\dfrac{T_C}{T_H}",
                  "T_C = cold reservoir temperature (K), T_H = hot reservoir temperature (K)"
                ],
                [
                  "Kinetic Theory Average KE",
                  "K_avg = (3/2) k_B T = ½ m v_rms²",
                  "K_{\\text{avg}} = \\tfrac{3}{2} k_B T = \\tfrac{1}{2} m v_{\\text{rms}}^2",
                  "K_avg = average kinetic energy (J), k_B = Boltzmann constant, T = temperature (K), m = particle mass (kg), v_rms = root-mean-square speed (m/s)"
                ],
                [
                  "Internal Energy of Monatomic Ideal Gas",
                  "U = (3/2) n R T",
                  "U = \\tfrac{3}{2} n R T",
                  "U = internal energy (J), n = moles, R = 8.31 J/(mol·K), T = temperature (K)"
                ]
              ],
              "examples": [
                [
                  "Gas Absorbs Heat and Expands",
                  "A gas absorbs 500 J of heat and does 200 J of work. Find its internal energy change.",
                  [
                    "Use ΔU = Q − W.",
                    "ΔU = 500 − 200 = 300 J."
                  ],
                  "300 J"
                ],
                [
                  "Carnot Efficiency",
                  "A heat engine operates between 600 K and 300 K. Find its maximum possible efficiency.",
                  [
                    "Use e_max = 1 − T_C ÷ T_H.",
                    "e_max = 1 − 300 ÷ 600 = 0.50 = 50%."
                  ],
                  "50%"
                ]
              ],
              "problems": [
                [
                  "easy",
                  "multiple_choice",
                  "In an adiabatic process, what is Q?",
                  [
                    "A) Equal to work",
                    "B) Zero",
                    "C) Equal to ΔU",
                    "D) Negative always"
                  ],
                  "B) Zero",
                  "Adiabatic means no heat enters or leaves the system."
                ],
                [
                  "medium",
                  "calculation",
                  "A gas expands at constant pressure 2.0 × 10⁵ Pa by 0.010 m³. Find the work done by the gas.",
                  null,
                  "2,000 J",
                  "W = PΔV = 2.0 × 10⁵ × 0.010 = 2,000 J."
                ],
                [
                  "hard",
                  "frq",
                  "FRQ — Qualitative/Quantitative Translation: For a gas cycle that expands at constant pressure and then returns along a vertical line on a PV diagram, explain the sign of work and total work.",
                  null,
                  "Expansion at constant pressure gives positive area under the curve (work done by gas); the vertical return has zero area (no work). Net work for the cycle equals the positive rectangle area.",
                  "Work is the signed area under the PV path."
                ],
                [
                  "medium",
                  "short_answer",
                  "Why can no engine be 100% efficient?",
                  null,
                  "The second law requires some heat to be rejected to a colder reservoir, so not all absorbed heat can become work.",
                  "A temperature difference is needed to run a cycle and some energy must flow to the cold side."
                ]
              ],
              "figures": []
            }
          ]
        }
      ]
    },
    {
      "title": "Electric Force, Field, Potential & DC Circuits",
      "summary": "Coulomb's law, electric fields and potential, capacitors, Ohm's law, Kirchhoff's rules, and RC circuits.",
      "chapters": [
        {
          "title": "Electrostatics, Electric Fields, Gauss (Conceptual) & Capacitors",
          "sections": [
            {
              "title": "Electric Charge, Coulomb's Law & Electric Fields",
              "facts": [
                "Electric charge is quantized in units of the electron charge and is conserved in isolated systems.",
                "Coulomb's law gives the electric force between two point charges as k q₁ q₂ ÷ r².",
                "An electric field is force per unit positive test charge and points away from positive charges.",
                "The field of a point charge falls off as one over distance squared."
              ],
              "vocab": [
                [
                  "Electric charge",
                  "A property of matter that produces electric forces; measured in coulombs."
                ],
                [
                  "Coulomb's law",
                  "The inverse-square law for electric force between point charges."
                ],
                [
                  "Electric field",
                  "Force per unit positive charge at a point in space (N/C)."
                ],
                [
                  "Test charge",
                  "A small positive charge used to measure an electric field without disturbing it much."
                ]
              ],
              "formulas": [
                [
                  "Coulomb's Law",
                  "F = k q₁ q₂ ÷ r²",
                  "F = \\dfrac{k q_1 q_2}{r^2}",
                  "F = force (N), k = 9 × 10⁹ N·m²/C², q = charges (C), r = distance (m)"
                ],
                [
                  "Electric Field From Force",
                  "E = F ÷ q",
                  "E = \\dfrac{F}{q}",
                  "E = field (N/C), F = force (N), q = test charge (C)"
                ],
                [
                  "Field of a Point Charge",
                  "E = k q ÷ r²",
                  "E = \\dfrac{k q}{r^2}",
                  "E = electric field (N/C), k = 9 × 10⁹ N·m²/C², q = source charge (C), r = distance (m)"
                ],
                [
                  "Electric Potential Energy of Two Charges",
                  "U_E = k q₁ q₂ ÷ r",
                  "U_E = \\dfrac{k q_1 q_2}{r}",
                  "U_E = electric potential energy (J), k = Coulomb constant, q₁ and q₂ = charges (C), r = separation (m)"
                ]
              ],
              "examples": [
                [
                  "Force Between Two Charges",
                  "Two charges of 2.0 μC and 3.0 μC are 0.10 m apart. Find the electric force between them.",
                  [
                    "Use F = kq₁q₂ ÷ r².",
                    "F = (9 × 10⁹)(2 × 10⁻⁶)(3 × 10⁻⁶) ÷ 0.01 = 5.4 N."
                  ],
                  "5.4 N"
                ],
                [
                  "Electric Field of a Point Charge",
                  "Find the electric field 0.20 m from a 4.0 μC point charge.",
                  [
                    "Use E = kq ÷ r².",
                    "E = (9 × 10⁹)(4 × 10⁻⁶) ÷ 0.04 = 9.0 × 10⁵ N/C."
                  ],
                  "9.0 × 10⁵ N/C"
                ]
              ],
              "problems": [
                [
                  "easy",
                  "multiple_choice",
                  "Which direction does an electric field point near a positive charge?",
                  [
                    "A) Toward the charge",
                    "B) Away from the charge",
                    "C) Always downward",
                    "D) Nowhere"
                  ],
                  "B) Away from the charge",
                  "Field lines point outward from positive charges."
                ],
                [
                  "medium",
                  "calculation",
                  "Two 1.0 μC charges are 0.30 m apart. Find the electric force between them.",
                  null,
                  "About 0.10 N",
                  "F = (9 × 10⁹)(10⁻⁶)(10⁻⁶) ÷ 0.09 = 0.10 N."
                ],
                [
                  "hard",
                  "frq",
                  "FRQ — Experimental Design: Describe how to map the electric field lines around two charged electrodes in a shallow dish.",
                  null,
                  "Place two electrodes in a shallow dish of oil with grass seeds or small bits, apply a voltage, and observe how the seeds align along field lines; repeat for like and opposite charges and sketch the patterns.",
                  "Field direction is shown by how test bits align between electrodes."
                ],
                [
                  "medium",
                  "short_answer",
                  "Why does electric force weaken quickly as distance grows?",
                  null,
                  "The force follows an inverse-square law, so doubling distance cuts force to one quarter.",
                  "F is proportional to 1 ÷ r²."
                ]
              ],
              "figures": []
            },
            {
              "title": "Electric Potential, Capacitance & Energy",
              "facts": [
                "Electric potential equals electric potential energy per unit charge and is measured in volts.",
                "The potential from a point charge equals kq ÷ r, and the work to move charge q through voltage V is qV.",
                "Equipotential lines are always perpendicular to electric field lines.",
                "A capacitor stores charge and energy, with capacitance C = Q ÷ V."
              ],
              "vocab": [
                [
                  "Electric potential",
                  "Electric potential energy per unit charge (volts)."
                ],
                [
                  "Equipotential",
                  "A surface where every point has the same electric potential."
                ],
                [
                  "Capacitance",
                  "The charge stored per volt of potential difference (farads)."
                ],
                [
                  "Farad",
                  "The SI unit of capacitance; one coulomb per volt."
                ],
                [
                  "Equipotential surface",
                  "A surface on which every point has the same electric potential."
                ],
                [
                  "Electric potential energy",
                  "The energy a charge has because of its position in an electric field."
                ],
                [
                  "Potential gradient",
                  "The change in electric potential per unit distance."
                ],
                [
                  "Dielectric",
                  "An insulating material placed between capacitor plates to increase capacitance."
                ]
              ],
              "formulas": [
                [
                  "Point-Charge Potential",
                  "V = k q ÷ r",
                  "V = \\dfrac{k q}{r}",
                  "V = potential (V), k = 9 × 10⁹ N·m²/C², q = charge (C), r = distance (m)"
                ],
                [
                  "Electric Work",
                  "W = q V",
                  "W = q V",
                  "W = work (J), q = charge (C), V = potential difference (V)"
                ],
                [
                  "Capacitor Energy",
                  "U = ½ C V²",
                  "U = \\tfrac{1}{2} C V^2",
                  "U = stored energy (J), C = capacitance (F), V = voltage (V)"
                ],
                [
                  "Capacitance Definition",
                  "C = Q ÷ V",
                  "C = \\dfrac{Q}{V}",
                  "C = capacitance (F), Q = charge (C), V = voltage (V)"
                ],
                [
                  "Parallel-Plate Capacitance",
                  "C = ε₀ A ÷ d",
                  "C = \\dfrac{\\varepsilon_0 A}{d}",
                  "C = capacitance (F), ε₀ = permittivity of free space, A = plate area (m²), d = plate separation (m)"
                ],
                [
                  "Electric Potential Energy Change",
                  "ΔU_E = q ΔV",
                  "\\Delta U_E = q \\Delta V",
                  "ΔU_E = change in electric potential energy (J), q = charge (C), ΔV = potential difference (V)"
                ],
                [
                  "Potential Gradient",
                  "|E| = |ΔV ÷ Δr|",
                  "|E| = \\left|\\dfrac{\\Delta V}{\\Delta r}\\right|",
                  "E = electric field magnitude (N/C), ΔV = potential difference (V), Δr = distance (m)"
                ]
              ],
              "examples": [
                [
                  "Work Moving a Charge",
                  "How much work moves a 2.0 μC charge through a 100 V potential difference?",
                  [
                    "Use W = qV.",
                    "W = (2.0 × 10⁻⁶)(100) = 2.0 × 10⁻⁴ J."
                  ],
                  "2.0 × 10⁻⁴ J"
                ],
                [
                  "Energy Stored in a Capacitor",
                  "A 4.0 μF capacitor is charged to 12 V. Find its stored energy.",
                  [
                    "Use U = ½CV².",
                    "U = 0.5 × (4.0 × 10⁻⁶) × 144 = 2.88 × 10⁻⁴ J."
                  ],
                  "2.88 × 10⁻⁴ J"
                ]
              ],
              "problems": [
                [
                  "easy",
                  "multiple_choice",
                  "What is the unit of electric potential?",
                  [
                    "A) Coulomb",
                    "B) Volt",
                    "C) Newton",
                    "D) Farad"
                  ],
                  "B) Volt",
                  "Volt equals joule per coulomb."
                ],
                [
                  "medium",
                  "calculation",
                  "A 10 μF capacitor is connected to 50 V. Find the charge stored.",
                  null,
                  "5.0 × 10⁻⁴ C",
                  "Q = CV = (10 × 10⁻⁶)(50) = 5.0 × 10⁻⁴ C."
                ],
                [
                  "hard",
                  "frq",
                  "FRQ — Qualitative/Quantitative Translation: Explain how the electric field and potential change between two parallel plates with voltage V and separation d.",
                  null,
                  "The field is uniform, E = V ÷ d, pointing from positive to negative plate; potential decreases linearly from positive to negative. A positive charge moved toward the positive plate gains potential energy.",
                  "Uniform field means constant E and linear potential change."
                ],
                [
                  "medium",
                  "short_answer",
                  "Why are equipotential lines perpendicular to electric field lines?",
                  null,
                  "No work is done moving a charge along an equipotential surface, so the field cannot have a component along it.",
                  "Movement along an equipotential needs zero work."
                ]
              ],
              "figures": [
                "adv-thin-film"
              ]
            }
          ]
        },
        {
          "title": "Compound Circuits, Simultaneous Kirchhoff's Loops & RC Circuits (Intro)",
          "sections": [
            {
              "title": "Current, Resistance & Ohm's Law",
              "facts": [
                "Electric current is the rate at which charge flows through a conductor, measured in amperes.",
                "Resistance depends on a material resistivity, length, and cross-sectional area.",
                "Ohm's law relates voltage, current, and resistance for many conductors at constant temperature.",
                "Electric power in a resistor equals voltage times current, or current squared times resistance."
              ],
              "vocab": [
                [
                  "Electric current",
                  "The rate of charge flow through a cross section, measured in amperes."
                ],
                [
                  "Resistance",
                  "The opposition to current flow in a conductor, measured in ohms."
                ],
                [
                  "Resistivity",
                  "A material property describing how strongly it resists current."
                ],
                [
                  "Drift speed",
                  "The average slow forward speed of charge carriers in a wire."
                ]
              ],
              "formulas": [
                [
                  "Resistance of a Wire",
                  "R = ρ L ÷ A",
                  "R = \\dfrac{\\rho L}{A}",
                  "R = resistance (Ω), ρ = resistivity (Ω·m), L = length (m), A = cross-sectional area (m²)"
                ],
                [
                  "Ohm's Law",
                  "V = I R",
                  "V = I R",
                  "V = voltage (V), I = current (A), R = resistance (Ω)"
                ],
                [
                  "Electric Power",
                  "P = I V = I² R",
                  "P = I V = I^2 R",
                  "P = power (W), I = current (A), V = voltage (V), R = resistance (Ω)"
                ],
                [
                  "Current Definition",
                  "I = Δq ÷ Δt",
                  "I = \\dfrac{\\Delta q}{\\Delta t}",
                  "I = current (A), Δq = charge passing a point (C), Δt = time (s)"
                ],
                [
                  "Electric Power (Current and Resistance)",
                  "P = I² R",
                  "P = I^2 R",
                  "P = power (W), I = current (A), R = resistance (Ω)"
                ],
                [
                  "Electric Power (Voltage and Resistance)",
                  "P = V² ÷ R",
                  "P = \\dfrac{V^2}{R}",
                  "P = power (W), V = voltage (V), R = resistance (Ω)"
                ]
              ],
              "examples": [
                [
                  "Resistance of a Copper Wire",
                  "A copper wire has ρ = 1.7 × 10⁻⁸ Ω·m, length 2.0 m, and area 1.0 × 10⁻⁶ m². Find its resistance.",
                  [
                    "Use R = ρL ÷ A.",
                    "R = (1.7 × 10⁻⁸)(2.0) ÷ (1.0 × 10⁻⁶) = 0.034 Ω."
                  ],
                  "0.034 Ω"
                ],
                [
                  "Current and Power in a Resistor",
                  "A 12 V battery is connected to a 3.0 Ω resistor. Find the current and power.",
                  [
                    "I = V ÷ R = 12 ÷ 3.0 = 4.0 A.",
                    "P = IV = 4.0 × 12 = 48 W."
                  ],
                  "I = 4.0 A; P = 48 W"
                ]
              ],
              "problems": [
                [
                  "easy",
                  "multiple_choice",
                  "What happens to resistance if a wire is made twice as long?",
                  [
                    "A) It halves",
                    "B) It doubles",
                    "C) It stays the same",
                    "D) It becomes zero"
                  ],
                  "B) It doubles",
                  "Resistance is proportional to length."
                ],
                [
                  "medium",
                  "calculation",
                  "A 6.0 V battery drives 0.50 A through a resistor. Find its resistance.",
                  null,
                  "12 Ω",
                  "R = V ÷ I = 6.0 ÷ 0.50 = 12 Ω."
                ],
                [
                  "hard",
                  "frq",
                  "FRQ — Experimental Design: Describe how to measure the resistivity of a wire using a battery, ammeter, voltmeter, and meter stick.",
                  null,
                  "Connect the wire in series with an ammeter and battery, measure voltage across a measured length with a voltmeter, compute R = V/I, measure wire diameter to find area, and plot R versus L; slope = ρ ÷ A so ρ = slope × A.",
                  "Varying length gives a linear R vs L graph whose slope yields resistivity."
                ],
                [
                  "medium",
                  "short_answer",
                  "Why does a light bulb filament get hot while connecting wires stay cool?",
                  null,
                  "The filament has much higher resistance for the same current, so it dissipates much more power as heat.",
                  "P = I²R means higher resistance at the same current gives more heating."
                ]
              ],
              "figures": [
                "circuit-series-parallel"
              ]
            },
            {
              "title": "Series, Parallel, Kirchhoff's Rules & RC Circuits",
              "facts": [
                "Kirchhoff's junction rule says charge entering a junction equals charge leaving.",
                "Kirchhoff's loop rule says the sum of voltage changes around any closed loop is zero.",
                "Equivalent resistance is the single resistance that would draw the same total current from the source.",
                "In an RC circuit, charge builds with a time constant τ = RC."
              ],
              "vocab": [
                [
                  "Kirchhoff's junction rule",
                  "Total current into a junction equals total current out."
                ],
                [
                  "Kirchhoff's loop rule",
                  "The sum of potential differences around a closed loop is zero."
                ],
                [
                  "Equivalent resistance",
                  "The single resistance replacing a network without changing total current."
                ],
                [
                  "Time constant",
                  "The RC time in seconds that sets how fast a capacitor charges or discharges."
                ],
                [
                  "RC circuit",
                  "A circuit with a resistor and a capacitor that charges and discharges over a time constant."
                ]
              ],
              "formulas": [
                [
                  "Junction Rule",
                  "Σ I_in = Σ I_out",
                  "\\sum I_{\\text{in}} = \\sum I_{\\text{out}}",
                  "Current into a junction equals current out (A)"
                ],
                [
                  "Loop Rule",
                  "Σ ΔV = 0",
                  "\\sum \\Delta V = 0",
                  "Sum of voltage changes around a closed loop is zero"
                ],
                [
                  "RC Time Constant",
                  "τ = R C",
                  "\\tau = R C",
                  "τ = time constant (s), R = resistance (Ω), C = capacitance (F)"
                ]
              ],
              "examples": [
                [
                  "Series Circuit Check",
                  "A 10 V source is connected to 4 Ω and 6 Ω resistors in series. Find the current and each resistor voltage.",
                  [
                    "Total R = 4 + 6 = 10 Ω; I = 10 ÷ 10 = 1.0 A.",
                    "V₄ = 1.0 × 4 = 4 V; V₆ = 1.0 × 6 = 6 V."
                  ],
                  "I = 1.0 A; V = 4 V and 6 V"
                ],
                [
                  "RC Time Constant",
                  "A 1.0 kΩ resistor charges a 2.0 μF capacitor. Find the time constant.",
                  [
                    "Convert units: R = 1,000 Ω, C = 2.0 × 10⁻⁶ F.",
                    "τ = RC = 1,000 × 2.0 × 10⁻⁶ = 2.0 × 10⁻³ s = 2.0 ms."
                  ],
                  "2.0 ms"
                ]
              ],
              "problems": [
                [
                  "easy",
                  "multiple_choice",
                  "What does Kirchhoff's junction rule come from?",
                  [
                    "A) Energy conservation",
                    "B) Charge conservation",
                    "C) Momentum conservation",
                    "D) Gravity"
                  ],
                  "B) Charge conservation",
                  "Charge cannot pile up at a junction, so total current in equals out."
                ],
                [
                  "medium",
                  "calculation",
                  "Two 10 Ω resistors are connected in parallel. Find the equivalent resistance.",
                  null,
                  "5 Ω",
                  "1/R_eq = 1/10 + 1/10 = 1/5, so R_eq = 5 Ω."
                ],
                [
                  "hard",
                  "frq",
                  "FRQ — Mathematical Routines: Derive the equivalent resistance formula for two resistors in parallel, 1/R_eq = 1/R₁ + 1/R₂.",
                  null,
                  "Both resistors share the same voltage V; total current is I = I₁ + I₂ = V/R₁ + V/R₂ = V(1/R₁ + 1/R₂). Since R_eq = V/I, 1/R_eq = 1/R₁ + 1/R₂.",
                  "Use the shared voltage and add the branch currents."
                ],
                [
                  "medium",
                  "short_answer",
                  "Why should a voltmeter have very high resistance?",
                  null,
                  "It must draw almost no current from the circuit so it measures potential difference without changing it.",
                  "High resistance keeps the meter from disturbing the circuit."
                ]
              ],
              "figures": [
                "adv-rc-charging"
              ]
            }
          ]
        }
      ]
    },
    {
      "title": "Magnetism & Electromagnetism",
      "summary": "Magnetic force, magnetic flux, Faraday's and Lenz's laws, and motional EMF.",
      "chapters": [
        {
          "title": "Magnetic Forces, Faraday/Lenz Induction & Electromagnetism",
          "sections": [
            {
              "title": "Magnetism, Magnetic Forces & Induction",
              "facts": [
                "A magnetic field surrounds magnets and moving charges and is measured in teslas.",
                "The magnetic force on a moving charge is qvB sin θ and acts perpendicular to both velocity and field.",
                "Magnetic flux is B A cos θ, the amount of field passing through a loop area.",
                "Faraday's law says a changing magnetic flux induces an EMF, and Lenz's law says the induced current opposes the change."
              ],
              "vocab": [
                [
                  "Magnetic field",
                  "The region where magnetic forces act on moving charges and magnets, measured in teslas."
                ],
                [
                  "Magnetic flux",
                  "The product of field and perpendicular loop area, BA cos θ."
                ],
                [
                  "Electromagnetic induction",
                  "Creating a voltage by changing magnetic flux through a circuit."
                ],
                [
                  "Lenz's law",
                  "The induced current direction opposes the change in flux that caused it."
                ],
                [
                  "Permeability of free space",
                  "The constant μ₀ that measures how easily a vacuum supports a magnetic field."
                ],
                [
                  "Lorentz force",
                  "The combined electric and magnetic force on a moving charge."
                ],
                [
                  "Motional EMF",
                  "The induced voltage created when a conductor moves through a magnetic field."
                ]
              ],
              "formulas": [
                [
                  "Magnetic Force on a Charge",
                  "F = q v B sin θ",
                  "F = q v B \\sin\\theta",
                  "F = force (N), q = charge (C), v = speed (m/s), B = field (T), θ = angle between v and B"
                ],
                [
                  "Magnetic Flux",
                  "Φ = B A cos θ",
                  "\\Phi = B A \\cos\\theta",
                  "Φ = flux (Wb), B = field (T), A = loop area (m²), θ = angle between field and area normal"
                ],
                [
                  "Faraday's Law",
                  "EMF = N ΔΦ ÷ Δt",
                  "\\text{EMF} = N \\dfrac{\\Delta \\Phi}{\\Delta t}",
                  "EMF = induced voltage (V), N = coil turns, ΔΦ = flux change (Wb), Δt = time (s)"
                ],
                [
                  "Magnetic Force on a Current-Carrying Wire",
                  "F_B = I ℓ B sin θ",
                  "F_B = I \\ell B \\sin\\theta",
                  "F_B = magnetic force (N), I = current (A), ℓ = wire length (m), B = field (T), θ = angle between wire and field"
                ],
                [
                  "Magnetic Field of a Long Straight Wire",
                  "B = μ₀ I ÷ (2π r)",
                  "B = \\dfrac{\\mu_0 I}{2\\pi r}",
                  "B = magnetic field (T), μ₀ = permeability of free space, I = current (A), r = distance (m)"
                ],
                [
                  "Faraday's Law (Induced EMF)",
                  "ε = −N ΔΦ ÷ Δt",
                  "\\varepsilon = -N \\dfrac{\\Delta \\Phi}{\\Delta t}",
                  "ε = induced EMF (V), N = number of turns, ΔΦ = change in magnetic flux (Wb), Δt = time (s)"
                ]
              ],
              "examples": [
                [
                  "Force on a Moving Proton",
                  "A proton moves at 2.0 × 10⁶ m/s perpendicular to a 0.50 T magnetic field. Find the magnetic force on it (q = 1.6 × 10⁻¹⁹ C).",
                  [
                    "Use F = qvB sin 90°.",
                    "F = (1.6 × 10⁻¹⁹)(2.0 × 10⁶)(0.50) = 1.6 × 10⁻¹³ N."
                  ],
                  "1.6 × 10⁻¹³ N"
                ],
                [
                  "Induced EMF in a Coil",
                  "A 100-turn coil experiences a flux change of 0.020 Wb in 0.10 s. Find the average induced EMF.",
                  [
                    "Use EMF = N ΔΦ ÷ Δt.",
                    "EMF = 100 × 0.020 ÷ 0.10 = 20 V."
                  ],
                  "20 V"
                ]
              ],
              "problems": [
                [
                  "easy",
                  "multiple_choice",
                  "What causes an induced current in a loop?",
                  [
                    "A) Constant magnetic flux",
                    "B) Changing magnetic flux",
                    "C) Zero field",
                    "D) High mass"
                  ],
                  "B) Changing magnetic flux",
                  "Faraday's law needs a change in flux over time."
                ],
                [
                  "medium",
                  "calculation",
                  "A 50-turn coil has a flux change of 0.010 Wb in 0.25 s. Find the induced EMF.",
                  null,
                  "2.0 V",
                  "EMF = NΔΦ ÷ Δt = 50 × 0.010 ÷ 0.25 = 2.0 V."
                ],
                [
                  "hard",
                  "frq",
                  "FRQ — Experimental Design: Describe how to induce a larger EMF by moving a bar magnet in and out of a coil.",
                  null,
                  "Move the magnet faster (increase ΔΦ ÷ Δt), use more coil turns N, and use a stronger magnet or larger coil area to increase flux change; measure voltage with a voltmeter for each change.",
                  "Faraday's law shows EMF grows with turns and rate of flux change."
                ],
                [
                  "medium",
                  "short_answer",
                  "Why does a magnet moving through a coil feel a resisting force?",
                  null,
                  "The induced current creates a magnetic field that opposes the motion by Lenz's law.",
                  "The induced effect always opposes the change that produced it."
                ]
              ],
              "figures": [
                "electromagnetic-induction",
                "adv-motional-emf"
              ]
            }
          ]
        }
      ]
    },
    {
      "title": "Optics & Modern Physics",
      "summary": "Reflection, refraction, mirrors and lenses, interference and diffraction, thin films, photons, atoms, and nuclei.",
      "chapters": [
        {
          "title": "Geometric Optics: Reflection, Refraction, Mirrors & Lenses",
          "sections": [
            {
              "title": "Geometric Optics: Reflection, Refraction, Mirrors & Lenses",
              "facts": [
                "Light reflects from a smooth surface so the angle of reflection equals the angle of incidence.",
                "Refraction bends light toward the normal when it enters a slower medium, as described by Snell's law.",
                "Total internal reflection occurs when light in a denser medium strikes a boundary above the critical angle.",
                "A converging lens or concave mirror can form a real image, while a diverging lens or convex mirror forms a virtual image.",
                "The thin lens equation relates focal length, object distance, and image distance for thin lenses and mirrors."
              ],
              "vocab": [
                [
                  "Reflection",
                  "The bouncing of light from a surface at an equal angle."
                ],
                [
                  "Refraction",
                  "The bending of light when it changes speed at a boundary between media."
                ],
                [
                  "Snell's law",
                  "The relation n₁ sin θ₁ = n₂ sin θ₂ for light crossing a boundary."
                ],
                [
                  "Total internal reflection",
                  "Reflection of all light inside a denser medium when the angle exceeds the critical angle."
                ],
                [
                  "Critical angle",
                  "The angle of incidence that gives a 90° refracted ray at a boundary."
                ],
                [
                  "Converging lens",
                  "A lens that brings parallel light rays together at a focal point."
                ],
                [
                  "Diverging lens",
                  "A lens that spreads parallel light rays apart."
                ],
                [
                  "Focal length",
                  "The distance from a lens or mirror to its focal point."
                ]
              ],
              "formulas": [
                [
                  "Thin Lens Equation",
                  "1 ÷ f = 1 ÷ d_o + 1 ÷ d_i",
                  "\\dfrac{1}{f} = \\dfrac{1}{d_o} + \\dfrac{1}{d_i}",
                  "f = focal length (m), d_o = object distance (m), d_i = image distance (m)"
                ],
                [
                  "Snell's Law",
                  "n₁ sin θ₁ = n₂ sin θ₂",
                  "n_1 \\sin\\theta_1 = n_2 \\sin\\theta_2",
                  "n₁ and n₂ = indices of refraction, θ₁ = incident angle, θ₂ = refracted angle"
                ],
                [
                  "Magnification",
                  "m = −d_i ÷ d_o",
                  "m = -\\dfrac{d_i}{d_o}",
                  "m = magnification, d_i = image distance (m), d_o = object distance (m)"
                ],
                [
                  "Critical Angle",
                  "sin θ_c = n₂ ÷ n₁",
                  "\\sin\\theta_c = \\dfrac{n_2}{n_1}",
                  "θ_c = critical angle, n₁ = incident medium index, n₂ = other medium index"
                ]
              ],
              "examples": [
                [
                  "Image From a Converging Lens",
                  "An object is 30 cm from a converging lens with focal length 10 cm. Find the image distance.",
                  [
                    "Use 1/f = 1/do + 1/di.",
                    "1/10 = 1/30 + 1/di gives 1/di = 1/15, so di = 15 cm."
                  ],
                  "15 cm"
                ],
                [
                  "Critical Angle for Water",
                  "Find the critical angle for light going from water (n = 1.33) to air (n = 1.00).",
                  [
                    "Use sin θc = n₂ ÷ n₁.",
                    "sin θc = 1.00 ÷ 1.33 ≈ 0.752, so θc ≈ 48.8°."
                  ],
                  "About 48.8°"
                ]
              ],
              "problems": [
                [
                  "easy",
                  "multiple_choice",
                  "Which quantity stays equal for light reflecting from a plane mirror?",
                  [
                    "A) Speed",
                    "B) Frequency",
                    "C) Angle of incidence and angle of reflection",
                    "D) Wavelength"
                  ],
                  "C) Angle of incidence and angle of reflection",
                  "The law of reflection states that the angle of incidence equals the angle of reflection."
                ],
                [
                  "medium",
                  "calculation",
                  "An object is 20 cm from a converging lens with focal length 10 cm. Find the image distance.",
                  null,
                  "20 cm",
                  "1/f = 1/do + 1/di gives 1/di = 1/10 − 1/20 = 1/20, so di = 20 cm."
                ],
                [
                  "hard",
                  "frq",
                  "FRQ — Qualitative/Quantitative Translation: Explain why a converging lens can form a real image for some object distances and a virtual image for others.",
                  null,
                  "When the object lies beyond the focal point, rays converge on the far side and form a real inverted image. When the object lies inside the focal point, the rays diverge on the far side and appear to come from a virtual upright image on the same side as the object.",
                  "The sign and size of the image distance from the thin lens equation show whether the image is real or virtual."
                ],
                [
                  "medium",
                  "short_answer",
                  "Why does a straw look bent in a glass of water?",
                  null,
                  "Light from the straw bends as it moves from water into air, so the eye traces the rays back to a shifted position.",
                  "Refraction at the water–air boundary changes the direction of the light rays."
                ]
              ],
              "figures": []
            }
          ]
        },
        {
          "title": "Wave Optics: Interference, Diffraction & Thin Films",
          "sections": [
            {
              "title": "Wave Optics: Interference, Diffraction & Thin Films",
              "facts": [
                "Two coherent waves interfere constructively when their path difference is a whole number of wavelengths and destructively when it is a half-integer number.",
                "In a double-slit experiment, bright fringes occur at angles where d sin θ = m λ.",
                "For small angles, a bright fringe on a screen sits at y_max ≈ m λ L ÷ d.",
                "A diffraction grating has many slits and produces narrow bright orders at the same grating equation.",
                "Thin-film interference depends on the extra path length inside the film and on phase changes at the boundaries."
              ],
              "vocab": [
                [
                  "Constructive interference",
                  "Overlapping waves add to make a larger amplitude."
                ],
                [
                  "Destructive interference",
                  "Overlapping waves cancel and make a smaller amplitude."
                ],
                [
                  "Thin-film interference",
                  "Interference of light reflected from the two surfaces of a thin film."
                ],
                [
                  "Diffraction grating",
                  "A device with many closely spaced slits that separates light into sharp orders."
                ],
                [
                  "Path length difference",
                  "The extra distance one wave travels compared with another."
                ],
                [
                  "Slit separation",
                  "The distance d between two adjacent slits."
                ],
                [
                  "Order number (m)",
                  "The integer that labels a bright fringe or diffraction order."
                ],
                [
                  "Coherent waves",
                  "Waves with a constant phase difference."
                ]
              ],
              "formulas": [
                [
                  "Double-Slit Maxima",
                  "d sin θ = m λ",
                  "d \\sin\\theta = m \\lambda",
                  "d = slit separation (m), θ = angle to bright fringe, m = order number, λ = wavelength (m)"
                ],
                [
                  "Double-Slit Fringe Position",
                  "d y_max ÷ L ≈ m λ",
                  "d \\dfrac{y_{\\max}}{L} \\approx m \\lambda",
                  "d = slit separation (m), y_max = fringe position (m), L = slit-to-screen distance (m), m = order number, λ = wavelength (m)"
                ],
                [
                  "Path Difference",
                  "Δr = d sin θ",
                  "\\Delta r = d \\sin\\theta",
                  "Δr = path length difference (m), d = slit separation (m), θ = angle"
                ],
                [
                  "Thin-Film Condition",
                  "2 n t = m λ",
                  "2 n t = m \\lambda",
                  "n = film index of refraction, t = film thickness (m), m = order number, λ = wavelength (m)"
                ]
              ],
              "examples": [
                [
                  "First Bright Fringe",
                  "A double slit has d = 0.20 mm and light of λ = 600 nm. Find the angle of the first bright fringe.",
                  [
                    "Use d sin θ = mλ with m = 1.",
                    "sin θ = λ ÷ d = 600 × 10⁻⁹ ÷ 0.20 × 10⁻³ = 3.0 × 10⁻³, so θ ≈ 0.17°."
                  ],
                  "About 0.17°"
                ],
                [
                  "Fringe Position on a Screen",
                  "For the same slit and wavelength, find the first bright fringe position on a screen L = 2.0 m away.",
                  [
                    "Use y ≈ m λ L ÷ d.",
                    "y ≈ 1 × (600 × 10⁻⁹)(2.0) ÷ (0.20 × 10⁻³) = 6.0 × 10⁻³ m."
                  ],
                  "6.0 mm"
                ]
              ],
              "problems": [
                [
                  "easy",
                  "multiple_choice",
                  "What happens where two coherent waves meet in phase?",
                  [
                    "A) Destructive interference",
                    "B) Constructive interference",
                    "C) No interference",
                    "D) Total reflection"
                  ],
                  "B) Constructive interference",
                  "In-phase waves add their amplitudes and make a brighter or louder point."
                ],
                [
                  "medium",
                  "calculation",
                  "A diffraction grating has slit separation 2.0 × 10⁻⁶ m. Find the angle of the second-order maximum for λ = 500 nm.",
                  null,
                  "About 30°",
                  "d sin θ = mλ gives sin θ = 2 × 500 × 10⁻⁹ ÷ 2.0 × 10⁻⁶ = 0.50, so θ = 30°."
                ],
                [
                  "hard",
                  "frq",
                  "FRQ — Experimental Design: Describe how to measure the wavelength of light with a double-slit interference pattern.",
                  null,
                  "Measure the slit separation d, the slit-to-screen distance L, and the distance from the center to several bright fringes. Use y ≈ m λ L ÷ d and average over several orders to reduce measurement error.",
                  "Plotting fringe position y against order m gives a slope equal to λ L ÷ d, so λ = slope × d ÷ L."
                ],
                [
                  "medium",
                  "short_answer",
                  "Why does a soap film show colored bands?",
                  null,
                  "Light reflecting from the front and back surfaces of the film interferes; different wavelengths interfere constructively at different film thicknesses, producing colors.",
                  "The path difference inside the thin film depends on thickness and wavelength."
                ]
              ],
              "figures": []
            }
          ]
        },
        {
          "title": "Modern Physics: Quantum, Atomic & Nuclear Physics",
          "sections": [
            {
              "title": "Quantum Physics, Atomic Models & Nuclear Physics",
              "facts": [
                "Light comes in photon packets with energy E = hf, where h is Planck's constant.",
                "The photoelectric effect happens only when photon energy exceeds a threshold frequency.",
                "Electrons in atoms occupy quantized energy levels and emit or absorb photons when they change levels.",
                "Radioactive decay follows a half-life, and mass converts to energy according to E = mc²."
              ],
              "vocab": [
                [
                  "Photon",
                  "A quantum packet of electromagnetic energy with E = hf."
                ],
                [
                  "Photoelectric effect",
                  "Emission of electrons from a metal when light of high enough frequency strikes it."
                ],
                [
                  "Quantized energy level",
                  "A discrete allowed energy that an electron can have in an atom."
                ],
                [
                  "Half-life",
                  "The time for half of a radioactive sample to decay."
                ],
                [
                  "Work function",
                  "The minimum energy needed to remove an electron from a metal surface."
                ],
                [
                  "Threshold frequency",
                  "The minimum light frequency that can eject electrons in the photoelectric effect."
                ],
                [
                  "Compton scattering",
                  "The scattering of a photon by an electron that increases the photon wavelength."
                ],
                [
                  "Mass defect",
                  "The difference between the mass of a nucleus and the total mass of its separate nucleons."
                ],
                [
                  "Binding energy",
                  "The energy required to break a nucleus into its separate nucleons."
                ]
              ],
              "formulas": [
                [
                  "Photon Energy",
                  "E = h f",
                  "E = h f",
                  "E = photon energy (J), h = 6.63 × 10⁻³⁴ J·s, f = frequency (Hz)"
                ],
                [
                  "Mass–Energy Equivalence",
                  "E = m c²",
                  "E = m c^2",
                  "E = energy (J), m = mass (kg), c = 3 × 10⁸ m/s"
                ],
                [
                  "Radioactive Decay",
                  "N = N₀ (½)^(t ÷ T½)",
                  "N = N_0 \\left(\\tfrac{1}{2}\\right)^{t/T_{1/2}}",
                  "N = remaining nuclei, N₀ = initial nuclei, t = time, T½ = half-life"
                ],
                [
                  "Photoelectric Maximum KE",
                  "KE_max = h f − φ",
                  "KE_{\\max} = h f - \\phi",
                  "KE_max = maximum photoelectron kinetic energy (J), h = Planck constant, f = light frequency (Hz), φ = work function (J)"
                ],
                [
                  "de Broglie Wavelength",
                  "λ = h ÷ p",
                  "\\lambda = \\dfrac{h}{p}",
                  "λ = matter wavelength (m), h = Planck constant, p = momentum (kg·m/s)"
                ],
                [
                  "Compton Scattering Shift",
                  "Δλ = (h ÷ (m_e c))(1 − cos θ)",
                  "\\Delta\\lambda = \\left(\\dfrac{h}{m_e c}\\right)(1 - \\cos\\theta)",
                  "Δλ = wavelength shift (m), h = Planck constant, m_e = electron mass (kg), c = speed of light (m/s), θ = scattering angle"
                ],
                [
                  "Mass–Energy Equivalence (Mass Defect)",
                  "E = Δm c²",
                  "E = \\Delta m c^2",
                  "E = energy (J), Δm = mass defect (kg), c = 3.00 × 10⁸ m/s"
                ]
              ],
              "examples": [
                [
                  "Energy of a Photon",
                  "Find the energy of a photon with frequency 6.0 × 10¹⁴ Hz.",
                  [
                    "Use E = hf.",
                    "E = (6.63 × 10⁻³⁴)(6.0 × 10¹⁴) ≈ 3.98 × 10⁻¹⁹ J."
                  ],
                  "≈ 3.98 × 10⁻¹⁹ J"
                ],
                [
                  "Fraction After Three Half-Lives",
                  "A sample has a half-life of 5 years. What fraction remains after 15 years?",
                  [
                    "15 years is 15 ÷ 5 = 3 half-lives.",
                    "Remaining fraction = (1/2)³ = 1/8."
                  ],
                  "1/8 remains"
                ]
              ],
              "problems": [
                [
                  "easy",
                  "multiple_choice",
                  "What does the photoelectric effect prove about light?",
                  [
                    "A) It is always a continuous wave",
                    "B) It delivers energy in photons",
                    "C) It has no energy",
                    "D) It cannot eject electrons"
                  ],
                  "B) It delivers energy in photons",
                  "Electrons absorb single photon packets of energy hf."
                ],
                [
                  "medium",
                  "calculation",
                  "A photon has frequency 5.0 × 10¹⁴ Hz. Find its energy.",
                  null,
                  "About 3.32 × 10⁻¹⁹ J",
                  "E = hf = (6.63 × 10⁻³⁴)(5.0 × 10¹⁴) ≈ 3.32 × 10⁻¹⁹ J."
                ],
                [
                  "hard",
                  "frq",
                  "FRQ — Qualitative/Quantitative Translation: Sketch and explain a graph of maximum photoelectron kinetic energy versus light frequency for a metal.",
                  null,
                  "The graph is a straight line with slope h and horizontal axis intercept at the threshold frequency f₀; below f₀ no electrons are emitted, and the vertical-axis intercept relates to the work function.",
                  "Einstein's photoelectric equation gives KE = hf − work function."
                ],
                [
                  "medium",
                  "short_answer",
                  "Why does raising light intensity not increase photoelectron energy, only count?",
                  null,
                  "Intensity adds more photons of the same energy; each electron still absorbs one photon of energy hf.",
                  "Photon energy depends on frequency, not brightness."
                ]
              ],
              "figures": [
                "half-life-decay",
                "adv-binding-energy"
              ]
            }
          ]
        }
      ]
    }
  ]
};
