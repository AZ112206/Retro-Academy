import { C, F, P, R, S } from './authoring.mjs';

export default {
  id: 'econ-g12-u3',
  unitNumber: 3,
  title: 'Unit 3: Production, Costs & Market Structures',
  overview:
    'Provides AP Microeconomics analytical mastery of production functions, short-run and long-run cost curves, profit maximization and shutdown rules, and equilibrium efficiency across perfect competition, monopoly, monopolistic competition, and oligopoly.',
  chapters: [
    C(
      'Production Functions, Costs & Profit',
      'How do diminishing marginal returns shape a firm\'s cost curves, and how do firms use MR = MC to decide how much to produce and when to shut down?',
      R({
        vocabCheck: [
          ['short run vs. long run', 'Short run fixes at least one input (capital); long run allows all inputs and plant scale to vary.'],
          ['marginal product (MP)', 'Additional output from one more unit of labor (ΔTP / ΔL).'],
          ['diminishing marginal returns', 'Short-run fall in MP once variable labor crowds fixed capital.'],
          ['MC intersects ATC & AVC at minimums', 'Mathematical relationship where MC < average pulls it down and MC > average pulls it up.'],
          ['economies vs. diseconomies of scale', 'Downward-sloping vs. upward-sloping segments of LRATC as plant size expands.'],
          ['constant returns to scale (LRATC)', 'Flat segment of LRATC where doubling all inputs doubles output at unchanged unit cost.'],
          ['accounting profit vs. economic profit', 'TR minus explicit costs versus TR minus both explicit and implicit opportunity costs.'],
          ['shutdown rule (P < AVC)', 'Short-run rule to halt output when price cannot cover average variable cost.'],
          ['sunk costs vs. fixed costs', 'Irrecoverable past outlays versus ongoing short-run fixed commitments that matter only before exit.'],
          ['profit/loss rectangle area calculations', 'Computing π = (P - ATC) × Q at the MR = MC output level.']
        ],
        timelineOrder: [
          'Specialization initially raises MP and AP while MC falls.',
          'Fixed capital crowding triggers diminishing marginal returns; MP declines and MC rises.',
          'Rising MC crosses AVC at its minimum, then crosses ATC at its minimum.',
          'Manager locates MR = MC output and checks P vs. AVC (short-run shutdown) and ATC (long-run exit).',
          'Calculate economic profit or loss rectangle using π = (P - ATC) × Q.'
        ],
        visualAnalysis: [
          'On the Short-Run Cost Curves diagram, explain mathematically why MC must cross AVC at a lower output than ATC, and why the vertical gap between ATC and AVC narrows as Q rises.',
          'Trace how a jump in fixed rent shifts AFC and ATC upward without shifting AVC or MC, and explain why profit-maximizing output (MR = MC) does not change in the short run.'
        ],
        sourceAnalysis: [
          'Compare how scaling up captures specialization and bulk discounts against how organizational complexity creates diseconomies of scale along LRATC.',
          'Contrast financial-statement accounting profit with economic profit when evaluating whether an entrepreneur should keep capital in its current industry.'
        ],
        checkUnderstanding: [
          'Given L = 1, 2, 3, 4 yielding TP = 12, 30, 45, 55, compute MP and AP at each worker, identify where diminishing marginal returns begin, and calculate MC at each step if wage = $150/day.',
          'A firm has FC = $200, and at Q = 25 units its VC = $450. Compute TC, ATC, AVC, and AFC. If P = $22 and MR = MC at Q = 25, calculate the exact profit or loss rectangle and state the short-run and long-run decisions.',
          'Why are sunk costs excluded from marginal decision-making even when fixed costs enter the long-run exit calculation?'
        ],
        discussion: [
          'How can a firm experience falling marginal cost initially, rising marginal cost later, and still enjoy falling average total cost over a wide range of output?',
          'Why do legacy airlines and manufacturers often continue operating despite negative economic profits during recessions?'
        ],
        writingPrompt: 'Explain step-by-step how diminishing marginal returns determine the U-shape of MC, AVC, and ATC in the short run, and contrast that mechanism with economies and diseconomies of scale along LRATC in the long run.'
      }),
      [
        S(
          'Production Function & Short-Run Costs',
          [
            'Diminishing marginal returns drive rising short-run marginal cost (MC = w / MP).',
            'MC intersects both AVC and ATC at their exact minimum points.',
            'Long-run LRATC reflects economies, constant returns, and diseconomies of scale.',
            'Fixed-cost changes shift AFC and ATC without altering AVC or MC.'
          ],
          [
            ['short run vs. long run', 'Short run has at least one fixed input; long run allows all inputs and plant capacity to adjust.'],
            ['total product (TP)', 'Total output produced by a given quantity of variable and fixed inputs.'],
            ['marginal product (MP)', 'Change in total product per additional unit of labor (ΔTP / ΔL).'],
            ['diminishing marginal returns', 'Short-run principle that adding variable labor to fixed capital eventually lowers marginal product.'],
            ['fixed vs. variable costs', 'Short-run expenses independent of output (FC) versus expenses that rise with output (VC).'],
            ['total cost (TC)', 'Sum of fixed cost and variable cost at each output level (TC = FC + VC).'],
            ['average product (AP)', 'Total product divided by labor input (TP / L).'],
            ['average total/variable/fixed costs (ATC, AVC, AFC)', 'Per-unit costs where ATC = AFC + AVC = (FC + VC) / Q.'],
            ['marginal cost (MC)', 'Incremental cost of one more unit of output (ΔTC / ΔQ = w / MP).'],
            ['MC intersects ATC & AVC at minimums', 'Mathematical average-marginal relationship: MC < average lowers the average; MC > average raises it.'],
            ['economies vs. diseconomies of scale', 'Falling vs. rising long-run average total cost as plant scale expands.'],
            ['constant returns to scale (LRATC)', 'Flat portion of LRATC where unit cost stays constant as all inputs scale proportionally.']
          ],
          ['econ-g12-u3-cost-curves-set'],
          [
            P(
              'Economies vs. Diseconomies of Scale',
              'Comparing Viewpoints',
              'Contrast specialization and indivisible capital gains along downward-sloping LRATC with coordination failures along upward-sloping LRATC.'
            )
          ],
          {
            formulas: [
              F('econ-f-mp', 'Marginal Product', 'MP = ΔTP / ΔL', 'MP = \\frac{\\Delta TP}{\\Delta L}', 'MP = marginal product of labor, ΔTP = change in total product, ΔL = change in labor'),
              F('econ-f-ap', 'Average Product', 'AP = TP / L', 'AP = \\frac{TP}{L}', 'AP = average product of labor, TP = total product, L = units of labor'),
              F('econ-f-tc', 'Total Cost', 'TC = FC + VC', 'TC = FC + VC', 'TC = total cost, FC = fixed cost, VC = variable cost'),
              F('econ-f-mc', 'Marginal Cost', 'MC = ΔTC / ΔQ', 'MC = \\frac{\\Delta TC}{\\Delta Q}', 'MC = marginal cost, ΔTC = change in total cost, ΔQ = change in output'),
              F('econ-f-atc', 'Average Total Cost', 'ATC = TC / Q = AFC + AVC', 'ATC = \\frac{TC}{Q} = AFC + AVC', 'ATC = average total cost, AFC = average fixed cost, AVC = average variable cost'),
              F('econ-f-avc-afc', 'Average Variable & Fixed Cost', 'AVC = VC / Q, AFC = FC / Q', 'AVC = \\frac{VC}{Q},\\quad AFC = \\frac{FC}{Q}', 'AVC = average variable cost, AFC = average fixed cost, Q = quantity of output')
            ],
            paragraphs: [
              '## Short-Run Production: Total, Average, and Marginal Product',
              'Microeconomic cost theory begins with physical production across the **short run vs. long run**. In the short run, capital is fixed while labor varies. Consider a workshop paying `$120` per worker and `$200` in daily fixed rent: `L = 1` yields **total product (TP)** of `10` (`MP = 10`, `AP = 10`), `L = 2` yields `TP = 26` (**marginal product (MP)** `= 16`, **average product (AP)** `= 13`), `L = 3` yields `TP = 38` (`MP = 12`, `AP = 12.7`), and `L = 4` yields `TP = 46` (`MP = 8`, `AP = 11.5`). Specialization lifts `MP` initially, then **diminishing marginal returns** set in at the third worker as crowded machinery lowers each new hire\'s incremental output while total product continues to rise at a slower pace.',
              '## Translating Product Schedules into Cost Curves',
              'Because **fixed vs. variable costs** sum to **total cost (TC)** (`TC = FC + VC`), **marginal cost (MC)** equals wage divided by marginal product (`MC = w / MP`). At `L = 2`, adding 16 units for `$120` yields `MC = $120 / 16 = $7.50`; at `L = 3`, `MC = $120 / 12 = $10.00`; at `L = 4`, `MC = $120 / 8 = $15.00`. Thus, falling `MP` directly generates a rising `MC` curve. Dividing `TC`, `VC`, and `FC` by `Q` gives **average total/variable/fixed costs (ATC, AVC, AFC)**. Since `AFC = FC / Q` shrinks hyperbolically, the vertical gap `ATC - AVC = AFC` narrows continuously as output expands, while fixed costs never shift `MC` or `AVC`.',
              '## The Average-Marginal Intersection Rule',
              'A foundational geometric rule on AP Microeconomics exams is that **MC intersects ATC & AVC at minimums**. Whenever `MC < AVC`, the next unit costs less than the current average, pulling `AVC` downward; whenever `MC > AVC`, the next unit pulls `AVC` upward. The identical logic holds for `ATC`, and because `ATC` includes `AFC`, `MC` crosses `AVC` at a lower quantity than `ATC`. Notice also that raising fixed rent shifts `AFC` and `ATC` upward without altering `VC`, `AVC`, or `MC`, leaving short-run profit-maximizing output unchanged.',
              '## Long-Run Scale: Economies, Constant Returns, and Diseconomies',
              'In the long run, firms choose among plant sizes, tracing an envelope `LRATC` curve tangent to short-run `ATC` curves. Initially, **economies vs. diseconomies of scale** favor expansion: larger factories use specialized automation, indivisible machinery, and bulk input discounts to lower `LRATC`. Next comes **constant returns to scale (LRATC)**, a flat minimum-efficient-scale range where doubling all inputs doubles output at unchanged unit cost. Beyond that range, coordination layers, principal-agent friction, and bureaucratic inertia push `LRATC` upward into diseconomies of scale.',
              '## Competing Viewpoints and Firm Strategy',
              'Growth advocates argue that scaling toward minimum efficient scale cuts consumer prices and strengthens global competitiveness, whereas organizational critics warn that over-centralized conglomerates lose agility and incur hidden management costs. Mastering both short-run diminishing returns (`MC = w / MP`) and long-run `LRATC` scale shifts gives analysts complete precision when diagnosing firm cost tables, production bottlenecks, and capacity expansion plans.',
              '## Worked Cost-Table Verification for AP Microeconomics',
              'To verify these relationships in a numerical table, track `Q = 0, 1, 2, 3` when `FC = $60` and `VC = $0, $20, $35, $60`. At `Q = 1`, `TC = $80`, `MC = $20`, `AVC = $20`, `AFC = $60`, and `ATC = $80`. At `Q = 2`, `TC = $95`, `MC = $15`, `AVC = $17.50`, `AFC = $30`, and `ATC = $47.50`. At `Q = 3`, `TC = $120`, `MC = $25`, `AVC = $20`, `AFC = $20`, and `ATC = $40`. Notice that between `Q = 2` and `Q = 3`, `MC = $25` rises above `AVC = $17.50`, pulling `AVC` upward from `$17.50` to `$20`, while `MC = $25` remains below `ATC = $47.50`, still pulling `ATC` downward from `$47.50` to `$40`—demonstrating the exact average-marginal mechanics tested on AP FRQs.'
            ]
          }
        ),
        S(
          'Profit Maximization & Shutdown Rules',
          [
            'Economic profit deducts both explicit outlays and implicit opportunity costs.',
            'Profit-maximizing firms produce at MR = MC and compute π = (P - ATC) × Q.',
            'Sunk costs are irrelevant to short-run shutdown (P < AVC) vs. long-run exit (P < ATC).',
            'Per-unit taxes shift MC, AVC, and ATC upward, whereas lump-sum taxes shift only AFC and ATC.'
          ],
          [
            ['accounting profit vs. economic profit', 'TR minus explicit cash outlays versus TR minus both explicit and implicit opportunity costs.'],
            ['explicit vs. implicit costs', 'Out-of-pocket payments (wages, rent) versus foregone returns on owner time and capital.'],
            ['normal profit', 'Zero economic profit, where total revenue covers all explicit and implicit costs.'],
            ['profit-maximization rule (MR = MC)', 'Marginal rule stating optimal output occurs where marginal revenue equals marginal cost.'],
            ['shutdown rule (P < AVC)', 'Short-run rule to stop operating when price falls below minimum average variable cost.'],
            ['break-even condition', 'Output where P = min ATC so economic profit equals zero.'],
            ['long-run exit (P < ATC)', 'Long-run decision to leave an industry permanently when price remains below ATC.'],
            ['sunk costs vs. fixed costs', 'Past unrecoverable expenditures (ignored in marginal choices) versus short-run fixed commitments.'],
            ['profit/loss rectangle area calculations', 'Calculating π = (P - ATC) × Q using price and ATC at the MR = MC quantity.']
          ],
          ['econ-g12-u3-cost-curves-set'],
          [
            P(
              'Financial Accounting vs. Economic Opportunity Cost',
              'Comparing Viewpoints',
              'Compare GAAP accounting statements focused on explicit cash flows with economic profit frameworks incorporating foregone capital and labor returns.'
            )
          ],
          {
            formulas: [
              F('econ-f-acct-profit', 'Accounting Profit', 'Accounting Profit = TR - Explicit Costs', '\\text{Accounting Profit} = TR - \\text{Explicit Costs}', 'TR = total revenue, Explicit Costs = direct cash outlays'),
              F('econ-f-econ-profit', 'Economic Profit', 'Economic Profit = TR - (Explicit Costs + Implicit Costs)', '\\text{Economic Profit} = TR - (\\text{Explicit} + \\text{Implicit})', 'TR = total revenue, Implicit Costs = opportunity costs of owner resources'),
              F('econ-f-mr-mc', 'Profit Maximization Rule', 'MR = MC', 'MR = MC', 'MR = marginal revenue, MC = marginal cost'),
              F('econ-f-profit-rect', 'Profit / Loss Rectangle', 'π = (P - ATC) * Q', '\\pi = (P - ATC) \\times Q', 'π = economic profit or loss, P = market price, ATC = average total cost at Q'),
              F('econ-f-shutdown', 'Short-Run Shutdown Rule', 'Shut down if P < AVC', 'P < AVC \\Rightarrow \\text{Shut down}', 'P = market price, AVC = average variable cost at MR = MC')
            ],
            paragraphs: [
              '## Explicit, Implicit, and Normal Profit Calculations',
              'Comparing **accounting profit vs. economic profit** separates cash flow from true resource allocation. Suppose a software consultancy generates `TR = $400,000`, pays `$260,000` in **explicit vs. implicit costs** for salaries and cloud servers, and uses owner-invested savings that could earn `$30,000` in bonds alongside an owner salary opportunity cost of `$110,000`. Accounting profit is `$140,000`, whereas economic profit is `$400,000 - ($260,000 + $140,000) = $0`—a **normal profit** that keeps the owner indifferent to switching careers, since total revenue covers every explicit bill and implicit opportunity cost.',
              '## Marginal Revenue Equals Marginal Cost and Area Rectangles',
              'To maximize profit, a firm follows the **profit-maximization rule (MR = MC)**, expanding whenever an incremental unit adds more revenue than cost. Suppose at `MR = MC`, output is `Q* = 50`, market price is `P = $24`, `ATC = $20`, and `AVC = $15`. Using **profit/loss rectangle area calculations**, total revenue is `$24 × 50 = $1,200`, total cost is `$20 × 50 = $1,000`, and economic profit is `π = (P - ATC) × Q* = ($24 - $20) × 50 = +$200`. If market price drops to `$20`, the firm hits the **break-even condition** (`P = ATC`), earning zero economic profit while covering all explicit and implicit costs.',
              '## Short-Run Shutdown vs. Long-Run Exit and Sunk Costs',
              'Now suppose price falls to `P = $17`, where `MR = MC` occurs at `Q = 40`, `ATC = $21`, and `AVC = $15`. Total loss is `($17 - $21) × 40 = -$160`. Should the firm shut down? Fixed cost equals `(ATC - AVC) × Q = ($21 - $15) × 40 = $240`. Shutting down yields `Q = 0` and loses the entire `$240` fixed cost, whereas operating loses only `$160` because `P = $17 > AVC = $15` contributes `$2` per unit (`$80` total) toward fixed rent. Under the **shutdown rule (P < AVC)**, the firm operates in the short run (`MC` above `min AVC` is its short-run supply curve) and only shuts down if `P < $15`. In the long run, all leases expire and all costs become variable, triggering **long-run exit (P < ATC)** whenever `P < min ATC`.',
              '## Ignoring Sunk Costs in Marginal Decisions',
              'Understanding **sunk costs vs. fixed costs** prevents costly managerial errors. Non-refundable past outlays—such as an unrecoverable franchise fee, custom equipment with zero resale value, or expired R&D spend—are sunk costs that remain gone whether the firm produces `0` or `50` units; rational managers ignore sunk costs and compare forward-looking `MR` against `MC` and `P` against `AVC`.',
              '## Competing Viewpoints on Profit Metrics',
              'Tax accountants and commercial lenders rely on explicit accounting profit to verify cash solvency, collateral, and tax liability, while economists insist on deducting implicit opportunity costs to measure whether capital is deployed in its highest-value industry. Combining `MR = MC`, rectangle area calculations, and shutdown thresholds equips students to solve every quantitative firm-decision problem on AP Microeconomics exams.',
              '## Worked Profit, Shutdown, and Lump-Sum Tax Analysis',
              'Consider one final AP-style test: what happens if the government imposes a `$100` lump-sum license fee (raising fixed cost) versus a `$3` per-unit excise tax (raising marginal cost)? A lump-sum tax shifts `AFC` and `ATC` upward by `$100 / Q`, reducing economic profit without changing `MC` or `AVC`, so short-run profit-maximizing output (`MR = MC`) stays completely unchanged unless the firm exits in the long run. By contrast, a `$3` per-unit tax shifts `MC`, `AVC`, and `ATC` upward by `$3`, reducing the firm\'s profit-maximizing quantity immediately in the short run. Distinguishing fixed-cost shifts from marginal-cost shifts is essential for predicting short-run supply responses and long-run exit decisions. Always checking `P` against `AVC` in the short run and `ATC` in the long run prevents sunk-cost fallacies.'
            ]
          }
        )
      ]
    ),
    C(
      'Perfect Competition & Monopoly',
      'Why do perfectly competitive firms earn zero economic profit in the long run, and how does monopoly pricing create deadweight loss?',
      R({
        vocabCheck: [
          ['perfect competition', 'Market with many small price-taking firms, homogeneous goods, and free entry and exit.'],
          ['price taker', 'Firm facing perfectly elastic horizontal demand (MR = D = AR = P).'],
          ['allocative efficiency', 'Producing where P = MC so marginal social benefit equals marginal cost.'],
          ['productive efficiency (P = min ATC)', 'Producing at minimum average total cost in long-run competitive equilibrium.'],
          ['constant-cost vs. increasing-cost industry adjustment', 'Horizontal vs. upward-sloping long-run market supply depending on whether input prices rise with entry.'],
          ['monopoly', 'Single seller of a unique good with no close substitutes behind high barriers to entry.'],
          ['MR below Demand curve', 'Single-price monopoly property where MR = P + Q(dP/dQ) < P because cutting price lowers revenue on inframarginal units.'],
          ['socially optimal (P = MC) vs. fair return (P = ATC) regulation', 'Regulatory pricing rules trading off zero DWL against break-even without subsidies.'],
          ['price discrimination', 'Charging different buyers different prices based on willingness to pay when resale is prevented.'],
          ['eliminating DWL & capturing consumer surplus', 'Outcome of 1st-degree (perfect) price discrimination where MR = D and CS transfers to monopoly profit.']
        ],
        timelineOrder: [
          'Positive demand shock shifts market D right, raising P* above firms\' min ATC.',
          'Price-taking firms expand along MC to the new MR = MC and earn positive economic profit.',
          'Free entry shifts market supply S right; in an increasing-cost industry, rising input prices also lift firm ATC.',
          'Market price falls until it reaches the new minimum ATC.',
          'Entry halts at P = MR = MC = min ATC, restoring long-run zero economic profit at higher industry output.'
        ],
        visualAnalysis: [
          'On the Side-by-Side Perfect Competition diagram, trace how a negative demand shock shifts market D left, creates short-run firm losses, triggers exit, and restores P = MR = MC = min ATC.',
          'On the Single-Price Monopoly graph, locate the exact coordinates for Q_M (where MR = MC), P_M (on D), the profit rectangle, and the DWL triangle between Q_M and Q_soc.'
        ],
        sourceAnalysis: [
          'Evaluate the trade-off between perfect competition as a static efficiency ideal and Schumpeterian or patent-based arguments for temporary monopoly profits.',
          'Compare rate-of-return regulation (P = ATC) versus marginal-cost pricing with lump-sum subsidies (P = MC) for a natural monopoly.'
        ],
        checkUnderstanding: [
          'A single-price monopoly faces linear demand P = 100 - 2Q (so MR = 100 - 4Q) and constant MC = ATC = $20. Compute Q_M, P_M, monopoly profit, Q_soc, and the exact DWL triangle area.',
          'If the same monopoly practices 1st-degree (perfect) price discrimination, what output does it produce, what is consumer surplus, and what happens to deadweight loss?',
          'Contrast how a constant-cost industry and an increasing-cost industry adjust in the long run after a permanent increase in market demand.'
        ],
        discussion: [
          'Is perfect price discrimination—such as personalized algorithmic pricing—more efficient than single-price monopoly even though it transfers all consumer surplus to the firm?',
          'Why do antitrust authorities treat network effects in digital platforms differently from traditional physical natural monopolies?'
        ],
        writingPrompt: 'Evaluate how regulators should price a natural monopoly: compare socially optimal pricing (P = MC) with fair-return pricing (P = ATC), addressing deadweight loss, firm losses, subsidies, and investment incentives.'
      }),
      [
        S(
          'Perfect Competition: Short Run to Long Run',
          [
            'Price-taking firms face MR = D = AR = P and produce where P = MC.',
            'Free entry and exit restore zero economic profit at P = MR = MC = min ATC.',
            'Long-run industry supply depends on constant-cost vs. increasing-cost input conditions.',
            'Long-run competitive equilibrium achieves both allocative and productive efficiency.'
          ],
          [
            ['perfect competition', 'Market with many small sellers, identical goods, full information, and free entry and exit.'],
            ['price taker', 'Firm with zero market power facing a horizontal demand curve where MR = D = AR = P.'],
            ['identical products', 'Standardized goods viewed as perfect substitutes by buyers.'],
            ['free entry & exit', 'Absence of barriers allowing firms to enter on profits and exit on losses.'],
            ['allocative efficiency', 'Condition where P = MC, exhausting all trades where marginal benefit exceeds marginal cost.'],
            ['productive efficiency (P = min ATC)', 'Producing at the lowest point on ATC in long-run competitive equilibrium.'],
            ['long-run zero economic profit', 'Equilibrium where entry and exit drive P to min ATC, leaving normal profit only.'],
            ['side-by-side market & firm graphs', 'Linked market S&D and firm MC/ATC/MR diagrams showing price transmission and entry/exit adjustments.'],
            ['constant-cost vs. increasing-cost industry adjustment', 'Whether industry expansion leaves input prices unchanged (horizontal LRS) or bids up input costs (upward-sloping LRS).'],
            ['market supply shift restoring equilibrium', 'Rightward shift on entry or leftward shift on exit returning price to zero-profit equilibrium.']
          ],
          ['econ-g12-u3-perfect-comp-side-by-side'],
          [
            P(
              'Efficiency Benchmark vs. Real-World Assumptions',
              'Comparing Viewpoints',
              'Assess perfect competition as a normative welfare standard alongside critiques regarding R&D capacity and product variety.'
            )
          ],
          {
            formulas: [
              F('econ-f-pc-lr', 'Long-Run Equilibrium Condition', 'P = MR = MC = min ATC', 'P = MR = MC = \\min ATC', 'P = market price, MR = marginal revenue, MC = marginal cost, min ATC = minimum average total cost')
            ],
            paragraphs: [
              '## Market Price Transmission to the Price-Taking Firm',
              'In **perfect competition**, numerous small firms sell **identical products** with **free entry & exit**. On **side-by-side market & firm graphs**, industry supply and demand determine equilibrium price `P*`, which becomes a horizontal demand curve (`MR = D = AR = P`) for each **price taker**. Because selling an extra unit never requires cutting price on prior units, marginal revenue equals price, so profit maximization (`MR = MC`) simplifies directly to `P = MC`, provided `P ≥ min AVC` in the short run.',
              '## Entry, Exit, and Long-Run Equilibrium',
              'Suppose market demand rises, lifting `P*` from `$12` to `$16` while the representative firm\'s minimum `ATC` is `$12`. The firm increases output along `MC` to where `MC = $16`, earning positive economic profit `(16 - ATC) × q`. Attracted by those profits, new firms enter, triggering a **market supply shift restoring equilibrium** as market `S` shifts right and drives `P*` back down. Conversely, if `P*` falls below `$12`, losses cause exit, shifting `S` left until price rebounds to **long-run zero economic profit** at `P = MR = MC = min ATC`, where total industry output adjusts to the new demand.',
              '## Constant-Cost vs. Increasing-Cost Industries',
              'A classic AP Microeconomics distinction involves **constant-cost vs. increasing-cost industry adjustment**. In a constant-cost industry, new entrants do not bid up input prices, so `ATC` stays fixed at `$12`, the final long-run price returns to `$12`, and the long-run market supply curve (`LRS`) is horizontal. In an increasing-cost industry, expansion bids up specialized wages or land rents, shifting every firm\'s `ATC` and `MC` upward so the new zero-profit equilibrium settles at a higher price (`$13.50`) along an upward-sloping `LRS`. In rare decreasing-cost industries, input specialization lowers `ATC` and slopes `LRS` downward.',
              '## Allocative and Productive Efficiency',
              'At long-run equilibrium, perfect competition uniquely achieves both **allocative efficiency** (`P = MC`, maximizing consumer plus producer surplus because the marginal buyer\'s willingness to pay equals marginal resource cost) and **productive efficiency (P = min ATC)**, producing every unit at minimum average resource cost with zero deadweight loss and no idle excess capacity.',
              '## Competing Viewpoints on the Competitive Ideal',
              'Economists treat perfect competition as the gold-standard welfare benchmark for evaluating tariffs, excise taxes, and monopolies. Yet critics note that zero economic profit leaves tiny firms with little retained cash for long-horizon R&D, and consumers often value differentiated goods over homogeneous commodities. Balancing static efficiency against dynamic innovation remains central to industrial policy and antitrust analysis.',
              '## Worked Side-by-Side Adjustment Problem',
              'Suppose a perfectly competitive constant-cost industry begins in long-run equilibrium at `P* = $15`, where each of 100 identical firms produces `q* = 40` units (`Q* = 4,000`) at minimum `ATC = $15`. Now a permanent drop in consumer income shifts market demand left, driving `P` down to `$11`, where `MC = $11` at `q = 32`, `ATC = $14`, and `AVC = $9`. In the short run, each firm operates at a loss of `($11 - $14) × 32 = -$96` because `P = $11 > AVC = $9`. Over the long run, high-cost or marginal firms exit, shifting market supply left until `P` returns to `min ATC = $15`, remaining firms produce `q* = 40` at zero economic profit, and industry quantity settles permanently lower (say `3,200` units across 80 surviving firms). Notice how tracking both the market diagram and the representative firm\'s `MC` and `ATC` curves connects individual exit decisions directly to aggregate long-run supply. In every case, free entry and exit enforce `P = MR = MC = min ATC` as the anchor of competitive equilibrium, ensuring both productive and allocative efficiency in the long run.'
            ]
          }
        ),
        S(
          'Monopoly, Natural Monopoly & Price Discrimination',
          [
            'Single-price monopolies set MR = MC, charge P_M > MC on Demand, and create DWL.',
            'Natural monopoly regulation compares P = MC (socially optimal) vs. P = ATC (fair return).',
            'First-degree price discrimination turns MR into Demand, eliminates DWL, and captures all CS.',
            'Linear demand gives MR the same intercept and twice the slope, confining output to the elastic range.'
          ],
          [
            ['monopoly', 'Single seller of a unique product protected by insurmountable barriers to entry.'],
            ['barriers to entry', 'Patents, resource control, scale economies, or legal franchises blocking rivals.'],
            ['price maker', 'Firm facing market demand directly and choosing both price and output.'],
            ['natural monopoly', 'Industry where continuously declining ATC makes one firm cheaper than multiple competitors.'],
            ['deadweight loss', 'Net welfare loss from restricting output below the P = MC socially optimal quantity.'],
            ['MR below Demand curve', 'Single-price monopoly condition where MR falls twice as fast as linear demand.'],
            ['socially optimal (P = MC) vs. fair return (P = ATC) regulation', 'Utility pricing rules balancing zero DWL (needing subsidies if MC < ATC) against break-even pricing.'],
            ['price discrimination', 'Charging different customers different prices for identical goods when market segmentation and no-resale hold.'],
            ['eliminating DWL & capturing consumer surplus', 'Result of perfect (1st-degree) price discrimination where each buyer pays exact willingness to pay.']
          ],
          ['econ-g12-u3-monopoly-graph'],
          [
            P(
              'Utility Regulation vs. Schumpeterian Innovation',
              'Comparing Viewpoints',
              'Contrast deadweight-loss reduction through price caps with patent-driven R&D incentives.'
            )
          ],
          {
            formulas: [
              F('econ-f-mono-profit', 'Monopoly Profit Rectangle', 'π = (P_M - ATC) * Q_M', '\\pi = (P_M - ATC) \\times Q_M', 'π = monopoly economic profit, P_M = monopoly price on Demand, ATC = average total cost at Q_M, Q_M = profit-maximizing monopoly output')
            ],
            paragraphs: [
              '## Why MR Lies Below Demand',
              'Protected by **barriers to entry**, a **monopoly** acts as a **price maker** facing market demand. If linear demand is `P = 80 - Q`, selling `Q = 20` yields `P = $60` (`TR = $1,200`), whereas selling `Q = 21` requires lowering price to `$59` on all 21 units (`TR = $1,239`, so `MR = $39 < $59`). Algebraically, `MR = 80 - 2Q` shares the same vertical intercept (`$80`) and has twice the slope (`-2`), placing **MR below Demand curve** and confining profit maximization strictly to the elastic upper half of demand (`MR > 0`, where lowering price raises total revenue).',
              '## Single-Price Monopoly Equilibrium and Deadweight Loss',
              'Suppose `MC = $20` and `ATC = $25` at `Q_M`. Setting `MR = MC` (`80 - 2Q = 20`) gives `Q_M = 30`. Moving vertically up to Demand sets `P_M = 80 - 30 = $50`. Profit is `π = ($50 - $25) × 30 = $750`, while consumer surplus is `0.5 × ($80 - $50) × 30 = $450`. Socially optimal output occurs where `P = MC` (`80 - Q = 20`), yielding `Q_soc = 60`. Because the monopolist restricts output from `60` to `30`, **deadweight loss** equals `0.5 × ($50 - $20) × (60 - 30) = $450`.',
              '## Natural Monopoly Regulation: P = MC vs. P = ATC',
              'In a **natural monopoly**, `ATC` falls across the entire relevant demand range due to massive fixed infrastructure, so `MC < ATC`. Regulators compare **socially optimal (P = MC) vs. fair return (P = ATC) regulation**. Forcing `P = MC` achieves allocative efficiency (`DWL = 0`), but because `P < ATC`, the firm suffers an economic loss requiring a taxpayer subsidy. Setting `P = ATC` yields zero economic profit without subsidies, eliminating most DWL while leaving a small efficiency triangle.',
              '## Perfect Price Discrimination',
              'If a monopolist can segment buyers by willingness to pay and prevent resale, it can practice **price discrimination**. Under first-degree (perfect) price discrimination, each buyer pays their exact reservation price along Demand. Because selling an extra unit no longer lowers price on prior units, `MR` becomes identical to `D`. The firm expands output all the way to `Q_soc = 60` where `P = MC`, **eliminating DWL & capturing consumer surplus** entirely as producer profit (`CS = $0`, total surplus maximized).',
              '## Competing Viewpoints on Monopoly and Pricing',
              'Critics of monopoly stress regressive wealth transfers, `P_M > MC` allocative inefficiency, and consumer-surplus extraction under personalized pricing. Conversely, defenders point out that natural-monopoly scale avoids wasteful infrastructure duplication, patent rents fund risky drug discovery, and price discrimination actually expands access for low-willingness-to-pay buyers who would be priced out under a single monopoly price.',
              '## Third-Degree Price Discrimination and Elasticity Intuition',
              'In addition to perfect (first-degree) price discrimination, monopolies frequently practice third-degree price discrimination—segmenting distinct groups such as students, seniors, or peak-hour commuters and charging each group according to its price elasticity of demand. Buyers with more inelastic demand (such as last-minute business flyers) pay higher prices, whereas buyers with more elastic demand (such as leisure travelers booking months ahead) receive lower prices. So long as resale between groups is blocked, segmenting demand raises monopoly profit while often increasing total output above the single-price monopoly level. Comparing single-price monopoly (`MR = MC`, `P_M > MC`), regulated natural monopoly (`P = MC` vs. `P = ATC`), and first- or third-degree price discrimination gives AP Microeconomics students a complete toolkit for evaluating market power, deadweight loss, and surplus distribution across both unregulated and regulated industries, preparing students to solve multi-part graphical and algebraic monopoly FRQs accurately on AP Microeconomics exams. Understanding how `MR = MC` interacts with demand elasticity and `ATC` ensures complete precision.'
            ]
          }
        )
      ]
    ),
    C(
      'Monopolistic Competition & Oligopoly',
      'How do product differentiation and strategic interdependence change firm behavior in monopolistic competition and oligopoly?',
      R({
        vocabCheck: [
          ['monopolistic competition', 'Many firms selling differentiated products with low entry barriers.'],
          ['product differentiation', 'Creating distinct features, branding, or locations so firm demand slopes downward.'],
          ['non-price competition', 'Advertising, service, and quality competition used instead of price cuts.'],
          ['long-run tangency (P = ATC)', 'Zero-profit equilibrium where downward-sloping D is tangent to ATC at MR = MC.'],
          ['excess capacity', 'Gap between output at min ATC and smaller output produced at long-run tangency.'],
          ['oligopoly', 'Few large interdependent firms protected by high barriers to entry.'],
          ['payoff matrix', '2x2 table displaying payoffs for each combination of rivals\' strategies.'],
          ['dominant strategy', 'Strategy yielding the highest payoff regardless of the rival\'s action.'],
          ['prisoners\' dilemma', 'Game where dominant strategies produce a jointly worse outcome than cooperation.'],
          ['*Nash equilibrium*', 'Outcome where neither player can increase its payoff by unilaterally changing strategy.'],
          ['antitrust laws', 'Federal statutes prohibiting price-fixing cartels and anticompetitive mergers.']
        ],
        timelineOrder: [
          'Construct the 2x2 payoff matrix for Firm A and Firm B.',
          'Check Firm A\'s best response to each of Firm B\'s actions to test for a dominant strategy.',
          'Check Firm B\'s best response to each of Firm A\'s actions.',
          'Identify the *Nash equilibrium* cell where neither firm has a unilateral incentive to deviate.',
          'Compare the *Nash equilibrium* payoffs against the cooperative cartel outcome to test for a prisoners\' dilemma.'
        ],
        visualAnalysis: [
          'On the Oligopoly Payoff Matrix, verify both firms\' dominant strategies, explain why ($10M, $10M) is unstable, and prove why ($5M, $5M) is the unique *Nash equilibrium*.',
          'Sketch how a monopolistically competitive firm\'s demand curve shifts leftward upon entry until D is tangent to ATC to the left of min ATC, highlighting excess capacity.'
        ],
        sourceAnalysis: [
          'Compare consumer-welfare defenses of advertising and product variety in monopolistic competition against excess-capacity critiques.',
          'Evaluate antitrust enforcement against cartel collusion alongside scale-efficiency defenses in capital-intensive oligopolies.'
        ],
        checkUnderstanding: [
          'Compare perfect competition, monopolistic competition, and single-price monopoly across P vs. MC, P vs. min ATC, DWL, and long-run economic profit.',
          'If a monopolistically competitive firm earns short-run profits, trace the exact shifts in D, MR, Q, P, and profit as new entrants enter.',
          'In a 2x2 game where Firm A has a dominant strategy to Advertise, but Firm B has no dominant strategy, explain how Firm B still reaches a *Nash equilibrium*.'
        ],
        discussion: [
          'Why do repeated interactions or price-matching guarantees sometimes help oligopolists sustain higher prices without signing an illegal cartel contract?',
          'Should antitrust regulators block mergers that lower production costs if the combined firm gains greater pricing power?'
        ],
        writingPrompt: 'Evaluate whether product differentiation and excess capacity in monopolistic competition represent a market failure or a reasonable trade-off for consumer choice, comparing the long-run equilibrium to perfect competition.'
      }),
      [
        S(
          'Monopolistic Competition & Excess Capacity',
          [
            'Product differentiation gives firms downward-sloping demand despite free entry.',
            'Entry shifts demand left to long-run tangency (P = ATC) above min ATC.',
            'Firms exhibit both excess capacity and allocative inefficiency (P > MC).',
            'Non-price competition uses advertising and branding to shift demand rightward.'
          ],
          [
            ['monopolistic competition', 'Market structure combining many sellers, free entry and exit, and differentiated products.'],
            ['product differentiation', 'Real or perceived differences in quality, style, or location creating downward-sloping demand.'],
            ['non-price competition', 'Advertising, branding, and service rivalry designed to shift demand rightward and make it less elastic.'],
            ['free entry & exit', 'Low barriers allowing entry during short-run profits and exit during losses.'],
            ['long-run tangency (P = ATC)', 'Zero-profit equilibrium where downward-sloping D touches ATC at the MR = MC quantity.'],
            ['excess capacity', 'Difference between minimum-ATC output and the smaller equilibrium output at long-run tangency.'],
            ['comparing efficiency across perfect competition, monopoly & monopolistic competition', 'Evaluating P vs. MC (allocative), P vs. min ATC (productive), and long-run profit across structures.'],
            ['markups & deadweight loss', 'Consequence of downward-sloping demand where P > MC at MR = MC output.']
          ],
          [],
          [
            P(
              'Product Variety vs. Excess Capacity',
              'Comparing Viewpoints',
              'Weigh welfare gains from consumer choice and informational advertising against higher unit costs from operating below min ATC.'
            )
          ],
          {
            formulas: [
              F('econ-f-mc-lr', 'Long-Run Tangency Condition', 'MR = MC, P = ATC', 'MR = MC,\\quad P = ATC', 'MR = marginal revenue, MC = marginal cost, P = price on Demand, ATC = average total cost')
            ],
            paragraphs: [
              '## Differentiation, Downward-Sloping Demand, and Non-Price Rivalry',
              'In **monopolistic competition**, numerous firms compete with **free entry & exit**, yet **product differentiation** gives each seller a downward-sloping demand curve and `MR` below `D`. Rather than competing strictly on price, firms invest heavily in **non-price competition**—such as branding, store ambiance, warranties, and targeted advertising—to shift demand rightward and reduce price elasticity, temporarily widening economic profit above zero in the short run.',
              '## Short-Run Profits to Long-Run Tangency',
              'Suppose a specialty coffee roaster earns short-run profit at `MR = MC` where `P = $6` and `ATC = $4.50`. Because entry barriers are low, positive short-run profits attract new rivals offering close substitutes. As customers disperse across more brands and storefronts, each incumbent\'s `D` and `MR` curves shift leftward and become flatter (more elastic) until profit disappears at **long-run tangency (P = ATC)**, where `MR = MC` and `P = ATC` (`π = 0`). Notice the geometry: because `D` slopes downward, it can only be tangent to the U-shaped `ATC` curve along its downward-sloping left side—never at `min ATC`. Conversely, short-run losses trigger exit, shifting remaining firms\' demand rightward back to tangency.',
              '## Excess Capacity and Markups',
              'Operating to the left of `min ATC` creates **excess capacity**: the firm could lower its average total cost by expanding output, yet doing so would require cutting price below `ATC` and incurring losses. Simultaneously, `P > MC` generates modest **markups & deadweight loss**, meaning monopolistic competition fails both productive efficiency (`P > min ATC`) and allocative efficiency (`P > MC`), even when firms earn zero long-run economic profit.',
              '## Comparing Efficiency Across Market Structures',
              'When **comparing efficiency across perfect competition, monopoly & monopolistic competition**, a clear spectrum emerges. Perfect competition achieves both `P = MC` and `P = min ATC` with zero long-run profit; single-price monopoly sustains barriers to earn long-run profit with `P > MC`, `P > min ATC`, and large `DWL`; and monopolistic competition lands in between—eliminating long-run profit through free entry while retaining `P > MC` and excess capacity due to product differentiation.',
              '## Competing Viewpoints on Variety vs. Waste',
              'Defenders argue that excess capacity is a modest price for diverse restaurants, software, and clothing tailored to varied consumer preferences, and that informational advertising lowers buyer search costs. Critics counter that persuasive branding inflates unit costs, encourages wasteful duplication, and induces artificial differentiation without improving underlying product quality.',
              '## Worked Graphical & Policy Diagnostic',
              'On AP Microeconomics FRQs, students are frequently asked to draw a monopolistically competitive firm in long-run equilibrium and identify three key quantities: `Q_MC` (where `MR = MC`), `Q_ATC` (the productive-efficiency minimum of `ATC`), and `Q_alloc` (where `D` intersects `MC`). Because `D` slopes downward, `Q_MC < Q_alloc < Q_ATC`, visually proving both deadweight loss (`Q_MC < Q_alloc`) and excess capacity (`Q_ATC - Q_MC`). Furthermore, if a lump-sum tax or fixed rent increase hits the firm, `ATC` shifts upward, creating short-run losses that force some brands to exit until remaining firms\' demand curves shift right back to a new tangency at higher prices. Tracing these demand-and-tangency shifts confirms why monopolistically competitive markets sustain product variety without earning long-run economic profits. Moreover, comparing `Q_MC`, `Q_alloc`, and `Q_ATC` on a single graph gives AP Microeconomics students an immediate visual check for both excess capacity and deadweight loss under imperfect competition, linking market structure directly to consumer welfare and productive efficiency. Understanding how entry shifts `D` and `MR` leftward until `P = ATC` at a smaller scale than `min ATC` equips students to compare all four market structures seamlessly on AP Microeconomics exams and evaluate non-price competition. Analyzing both short-run profit adjustment and long-run tangency demonstrates why differentiated brands never reach minimum average total cost even when economic profit equals zero.'
            ]
          }
        ),
        S(
          'Oligopoly, Collusion & Game Theory',
          [
            'Oligopolies feature few interdependent firms protected by high entry barriers.',
            'Dominant strategies in a payoff matrix often lead to a prisoners\' dilemma *Nash equilibrium*.',
            'Why cartels tend to cheat explains both cartel instability and antitrust enforcement.',
            'Antitrust laws target price-fixing cartels and anticompetitive horizontal mergers.'
          ],
          [
            ['oligopoly', 'Market dominated by a few large firms behind high economies of scale or legal barriers.'],
            ['interdependence', 'Strategic link where each firm\'s profit depends on rivals\' pricing and output choices.'],
            ['collusion', 'Coordination among rivals to restrict output or fix prices above competitive levels.'],
            ['cartel', 'Formal producer alliance setting joint quotas and prices to mimic monopoly outcomes.'],
            ['game theory', 'Analytical tool for modeling strategic decisions with interdependent payoffs.'],
            ['payoff matrix', '2x2 table mapping each firm\'s profits across every combination of rivals\' moves.'],
            ['dominant strategy', 'Action maximizing a player\'s payoff regardless of the rival\'s choice.'],
            ['prisoners\' dilemma', 'Game in which rational self-interest yields a worse joint payoff than mutual cooperation.'],
            ['*Nash equilibrium*', 'Strategy pair where neither firm can gain by changing its own move unilaterally.'],
            ['why cartels tend to cheat', 'Incentive to secretly cut price or exceed quotas when P > MC to capture rivals\' market share.'],
            ['antitrust laws', 'Laws such as the Sherman and Clayton Acts barring price-fixing and anticompetitive mergers.']
          ],
          ['econ-g12-u3-prisoners-dilemma-matrix'],
          [
            P(
              'Antitrust Enforcement vs. Scale Efficiencies',
              'Comparing Viewpoints',
              'Evaluate aggressive antitrust breakups and merger scrutiny against efficiency defenses in capital-intensive global industries.'
            )
          ],
          {
            formulas: [],
            paragraphs: [
              '## Concentration and Strategic Interdependence',
              'An **oligopoly** arises when high fixed capital, patents, or network effects limit a market to a handful of dominant firms, often measured by four-firm concentration ratios or the Herfindahl-Hirschman Index. Unlike price takers or isolated monopolists, oligopolists face acute **interdependence**: every pricing discount, capacity expansion, or ad campaign alters rivals\' profits and triggers strategic countermoves across the industry.',
              '## Solving a 2×2 Payoff Matrix for Dominant Strategies and Nash Equilibrium',
              'Economists model these rivalries using **game theory** and a 2×2 **payoff matrix**. Suppose Firm A and Firm B consider **collusion** via a **cartel**: if both charge a High Price, each earns `$10M`. If Firm B holds a High Price while Firm A secretly cuts to a Low Price, Firm A earns `$14M` and Firm B drops to `$3M`. If both choose Low Price, each earns `$5M`. Checking Firm A\'s best responses: if B plays High, A prefers Low (`$14M > $10M`); if B plays Low, A prefers Low (`$5M > $3M`). Because Low Price wins in every column, Low Price is A\'s **dominant strategy**—and symmetrically B\'s—driving both into a **prisoners\' dilemma** where rational self-interest yields `($5M, $5M)` instead of `($10M, $10M)`.',
              '## Why Nash Equilibrium Destabilizes Cartels',
              'The `(Low, Low)` cell earning `($5M, $5M)` is a ***Nash equilibrium***: holding the rival\'s choice fixed, neither firm can raise its profit by unilaterally switching back to High Price (which would drop its payoff to `$3M`). Even in games where only one player has a dominant strategy, checking best responses locates the stable *Nash equilibrium*. This logic explains **why cartels tend to cheat**: because cartel price sits well above `MC`, any single member can boost profit by secretly exceeding its quota or offering quiet rebates, causing cartels to fracture unless repeated punishment or monitoring enforces discipline.',
              '## Antitrust Laws and Market Power',
              'To protect consumers when oligopolists succeed at tacit or explicit coordination, governments enforce **antitrust laws** (such as the Sherman and Clayton Acts), prosecuting price-fixing conspiracies, challenging predatory practices, and blocking horizontal mergers that raise market concentration sharply.',
              '## Competing Viewpoints on Concentration and Antitrust',
              'Antitrust advocates argue that strict merger enforcement prevents cartel markups, preserves competitive wages, and keeps entry paths open for innovators. Industry defenders counter that blocking scale in capital-intensive sectors like semiconductors, aerospace, or telecoms can sacrifice economies of scale, reduce R&D capacity, and weaken domestic firms against subsidized foreign competitors.',
              '## Asymmetric Games and Sequential Strategy Extensions',
              'Not every oligopoly game is symmetric or simultaneous. In an asymmetric payoff matrix where only Firm A possesses a dominant strategy (say, Always Advertise), Firm B still solves for its best response knowing Firm A will choose its dominant move, locking in a unique *Nash equilibrium*. Similarly, in sequential entry-deterrence games or repeated interactions with grim-trigger retaliation, credible threats of future price wars can sustain higher prices—explaining why antitrust agencies scrutinize "meet-the-competition" clauses and signaling announcements in concentrated industries. Mastering payoff matrices, dominant strategies, and *Nash equilibrium* enables analysts to predict when oligopolies will collude, when cartels will fracture, and how antitrust enforcement reshapes strategic incentives. Furthermore, checking best-response arrows cell by cell ensures students never confuse a mutually beneficial cooperative outcome with a stable *Nash equilibrium* when solving AP Microeconomics game-theory FRQs or evaluating real-world merger and cartel cases. Recognizing how dominant strategies, repeated-game retaliation, and legal penalties interact completes the analysis of imperfect competition before turning to factor markets and market failure in subsequent units. Evaluating payoff matrices cell by cell remains essential for AP Microeconomics. Understanding how high entry barriers, strategic interdependence, and antitrust enforcement interact explains why oligopoly markets behave differently from both perfect competition and pure monopoly in modern economies, shaping consumer prices and market concentration.'
            ]
          }
        )
      ]
    )
  ]
};
