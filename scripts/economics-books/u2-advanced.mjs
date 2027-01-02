// u2-advanced.mjs — Unit 2: Supply, Demand & Market Equilibrium [Advanced Track]
import { S, C, R, P, F } from './authoring.mjs';

const ch3 = C(
  'Demand, Supply & Market Equilibrium',
  'How do buyers and sellers interact to set market prices, and what happens to equilibrium price and quantity when supply, demand, or both shift at once?',
  R({
    vocabCheck: [
      'law of demand',
      'law of supply',
      'income effect vs. substitution effect',
      'five demand shifters',
      'supply shifters',
      'market demand/supply horizontal summation',
      'market equilibrium',
      'surplus',
      'shortage',
      'simultaneous (double) shifts',
      'algebraic equilibrium (Q_d = Q_s)',
      'allocative efficiency at equilibrium',
    ],
    timelineOrder: [
      'Construct market curves via horizontal summation of individual demand and supply schedules',
      'Solve algebraic equilibrium (Q_d = Q_s) to find P* and Q*',
      'Identify non-price demand or supply shifters moving one or both curves',
      'Trace temporary surplus or shortage pressures restoring equilibrium',
      'Determine which equilibrium variable is unambiguous and which is indeterminate in double shifts',
    ],
    visualAnalysis: [
      'Using the Supply, Demand & Equilibrium graph, explain how a simultaneous rightward shift of both D₁ and S₁ guarantees higher Q* while leaving P* indeterminate.',
      'Contrast movement along D₁ caused by a price drop with a rightward shift from D₁ to D₂ caused by rising income for a normal good.',
    ],
    sourceAnalysis: [
      'Compare Hayekian/Smithian arguments for flexible price signals coordinating dispersed knowledge with New Keynesian arguments on sticky wages and prices.',
      'Evaluate competing viewpoints on letting prices spike during emergency shortages versus enforcing temporary anti-gouging price caps.',
    ],
    checkUnderstanding: [
      'Given Q_d = 120 - 4P and Q_s = 20 + 6P, solve algebraically for equilibrium price P* and quantity Q*, and calculate the shortage or surplus if price is set at $8.',
      'Explain how horizontal summation of individual demand curves constructs the market demand curve.',
      'Why does competitive equilibrium (Q_d = Q_s) achieve allocative efficiency (MB = MC) without central planning?',
      'If buyer expectations of future shortages shift demand right while new seller entry shifts supply right, what happens to P* and Q*?',
    ],
    discussion: [
      'When rapid price adjustments eliminate shortages quickly but impose hardship on low-income households, what policy mix best balances efficiency and equity?',
      'How do sticky wages and long-term contracts complicate the classical assumption that markets clear instantaneously?',
    ],
    writingPrompt:
      'AP-Style Micro FRQ: Given a market in equilibrium, trace the effects of a simultaneous increase in input costs and rise in the price of a substitute good on equilibrium price, equilibrium quantity, and allocative efficiency.',
  }),
  [
    S(
      'Demand, Supply & Non-Price Shifters',
      [
        'The law of demand reflects the income effect vs. substitution effect and diminishing marginal utility, while the law of supply reflects rising marginal costs.',
        'Market demand/supply horizontal summation adds individual quantities demanded or supplied at every price.',
        'Price changes cause movement along curves; five demand shifters and supply shifters shift entire curves.',
        'Future expectations & seller count alongside input costs, substitutes, complements, and normal vs. inferior goods drive real-world shifts.',
      ],
      [
        ['law of demand', 'Inverse relationship between price and quantity demanded, *ceteris paribus*.'],
        ['law of supply', 'Direct relationship between price and quantity supplied, *ceteris paribus*.'],
        ['change in quantity demanded vs. change in demand', 'Own-price changes move along a fixed curve; non-price determinants shift the entire curve.'],
        ['substitutes', 'Competing goods where a price increase in one raises demand for the other.'],
        ['complements', 'Paired goods consumed together where a price increase in one lowers demand for the other.'],
        ['normal vs. inferior goods', 'Goods with positive income responsiveness (normal) versus negative income responsiveness (inferior).'],
        ['input costs', 'Resource, wage, and energy prices that shift supply inversely when they change.'],
        ['income effect vs. substitution effect', 'Price drops raise real purchasing power (income effect) and lower relative cost versus alternatives (substitution effect).'],
        ['diminishing marginal utility', 'Declining marginal benefit per extra unit, explaining downward-sloping demand.'],
        ['five demand shifters', 'Tastes, number of buyers, expectations, income, and prices of related goods (substitutes/complements).'],
        ['supply shifters', 'Input costs, technology, taxes/subsidies, seller expectations, number of sellers, and related-output prices.'],
        ['market demand/supply horizontal summation', 'Summing individual buyers\' Q_d (or individual firms\' Q_s) horizontally at each given price to form market curves.'],
        ['future expectations & seller count', 'Anticipated future prices and entry/exit of firms, both of which shift current market curves.'],
      ],
      ['econ-g12-u2-supply-demand-shifts'],
      [
        P(
          'Flexible Price Signals vs. Sticky Prices',
          'Comparing Viewpoints',
          'Analyze how flexible prices aggregate dispersed market knowledge versus New Keynesian explanations of sticky prices and delayed clearing.'
        ),
      ],
      {
        formulas: [],
        paragraphs: [
          '## Foundations of Demand and Supply',
          'Market analysis rests on the *law of demand* (**law of demand**) and *law of supply* (**law of supply**). Downward-sloping demand reflects **diminishing marginal utility** paired with the **income effect vs. substitution effect**: a lower price boosts real purchasing power while making the good cheaper relative to alternatives. Upward-sloping supply reflects rising marginal cost as firms push capacity. To move from one buyer or firm to an entire industry, economists apply **market demand/supply horizontal summation**, adding every participant\'s quantity at each given price (e.g., if Buyer A wants 3 units and Buyer B wants 5 units at `$4`, market `Q_d = 8`).',
          '## Movements Along Curves vs. Non-Price Shifters',
          'Distinguishing **change in quantity demanded vs. change in demand** is essential: own-price movements slide along a fixed curve, whereas **five demand shifters** (tastes, buyer count, **future expectations & seller count**, income via **normal vs. inferior goods**, and related goods via **substitutes** and **complements**) shift demand. Parallel **supply shifters**—including **input costs**, technology, per-unit taxes or subsidies, seller expectations, and seller entry—shift supply.',
          '> **Competing Viewpoints.** Classical and Austrian economists argue that flexible price signals coordinate dispersed information across millions of actors more accurately than any planner. New Keynesian economists counter that union wage contracts, menu costs, and imperfect information create sticky prices that slow market clearing during shocks.',
          '## Real-World Application',
          'Whether forecasting lumber prices after homebuilding surges or cloud-computing rates as new data centers open, separating own-price movements from horizontal curve shifts prevents analytical errors.',
          '## Worked Example: Horizontal Summation and Shifters',
          'To see **market demand/supply horizontal summation** numerically, suppose a local coffee market has two buyers: at `$5`, Buyer 1 demands `2` cups and Buyer 2 demands `4` cups (`Q_d = 6`); at `$3`, Buyer 1 demands `5` cups and Buyer 2 demands `7` cups (`Q_d = 12`). Summing horizontally at every price constructs the market demand curve. Now suppose **future expectations & seller count** shift: if two new cafés open on the block, individual supply curves sum horizontally to shift market supply right, lowering equilibrium price and expanding cups sold. Conversely, if consumers expect coffee bean shortages next month, current demand shifts right today as shoppers stock up early.',
          '## Institutional Context and Market Adjustment',
          'In practice, how quickly markets reach new prices depends on contract flexibility, inventory buffers, and competition. Commodities like wheat or crude oil reprice minute by minute on global exchanges, whereas restaurant menus and unionized wages adjust more gradually. Combining the *ceteris paribus* demand/supply shifters with realistic awareness of sticky short-run prices equips students to evaluate both textbook equilibrium shifts and real-world inflation dynamics across consumer and labor markets. Moreover, tracking how **substitutes**, **complements**, **normal vs. inferior goods**, and **input costs** interact across linked industries—such as crude oil refining, plastics manufacturing, and airline ticket pricing—demonstrates why a single supply shock often ripples across dozens of downstream markets. When firms anticipate rising demand or tighter resource bottlenecks, **future expectations & seller count** begin shifting curves even before current inventories change. Mastering horizontal summation and the exact distinction between movement along a curve and a shift of the entire curve provides the analytical discipline required for all equilibrium, elasticity, and welfare modeling in microeconomics and macroeconomics. Whether evaluating how a rise in remote work reshapes urban office demand or how semiconductor tariffs raise input costs for automakers, separating demand shifters from supply shifters prevents analytical confusion and prepares students for algebraic equilibrium modeling. In addition, recognizing how changes in buyer expectations, technology, and seller entry shift curves independently clarifies why market prices fluctuate continuously in competitive industries while remaining anchored by underlying cost and preference fundamentals across competitive consumer, labor, and resource markets.'
        ]
      }
    ),
    S(
      'Equilibrium, Surplus, Shortage & Double Shifts',
      [
        'Algebraic equilibrium (Q_d = Q_s) solves exact market-clearing P* and Q*.',
        'Prices above P* generate a surplus; prices below P* generate a shortage.',
        'Competitive equilibrium achieves allocative efficiency at equilibrium where marginal benefit equals marginal cost.',
        'Simultaneous (double) shifts leave either P* or Q* indeterminate depending on relative shift magnitudes.',
      ],
      [
        ['market equilibrium', 'Market-clearing state where quantity demanded equals quantity supplied (Q_d = Q_s).'],
        ['equilibrium price & quantity', 'Intersection price P* and quantity Q* where no tendency to change exists.'],
        ['surplus', 'Excess supply (Q_s > Q_d) above P* that pressures price downward.'],
        ['shortage', 'Excess demand (Q_d > Q_s) below P* that bids price upward.'],
        ['simultaneous (double) shifts', 'Concurrent shifts of both demand and supply curves.'],
        ['indeterminate price or quantity', 'Double-shift outcome where opposing forces leave either P* or Q* ambiguous without curve magnitudes.'],
        ['algebraic equilibrium (Q_d = Q_s)', 'Solving linear demand and supply equations simultaneously to find exact P* and Q*.'],
        ['allocative efficiency at equilibrium', 'Condition at Q* where price equals marginal benefit and marginal cost (P* = MB = MC), maximizing total surplus.'],
      ],
      ['econ-g12-u2-supply-demand-shifts'],
      [
        P(
          'Self-Correcting Markets vs. Emergency Price Spikes',
          'Comparing Viewpoints',
          'Evaluate market-clearing efficiency against equity arguments for anti-gouging caps during sudden supply shocks.'
        ),
      ],
      {
        formulas: [
          F(
            'form-econ-3-2-equilibrium',
            'Market Equilibrium Condition',
            'Q_d = Q_s',
            'Q_d = Q_s',
            'Q_d = quantity demanded, Q_s = quantity supplied at equilibrium price P*'
          )
        ],
        paragraphs: [
          '## Worked Algebraic Equilibrium (Q_d = Q_s)',
          'At **market equilibrium**, **algebraic equilibrium (`Q_d = Q_s`)** yields exact **equilibrium price & quantity**. Suppose `Q_d = 120 - 4P` and `Q_s = 20 + 6P`. Setting `120 - 4P = 20 + 6P` gives `100 = 10P`, so `P* = $10` and `Q* = 80` units. If a seller sets price at `$14`, `Q_d = 64` and `Q_s = 104`, creating a `40`-unit **surplus** that forces price down. If price sits at `$8`, `Q_d = 88` and `Q_s = 68`, creating a `20`-unit **shortage** that bids price up.',
          '## Allocative Efficiency and Double Shifts',
          'At `Q*`, competitive markets achieve **allocative efficiency at equilibrium**: every unit produced has `MB >= MC`, and the last unit equates `P* = MB = MC`, maximizing total surplus. Under **simultaneous (double) shifts**, however, one variable always becomes an **indeterminate price or quantity**: if demand rises (`P ↑, Q ↑`) while supply falls (`P ↑, Q ↓`), `P*` rises unambiguously while `Q*` is indeterminate.',
          '> **Competing Viewpoints.** Economists favoring flexible clearing argue that emergency price spikes ration scarce generators or fuel to highest-value uses and accelerate resupply. Critics contend that sudden spikes inflict severe hardship on low-income households, defending temporary anti-gouging rules.',
          '## Analytical Precision',
          'Combining algebraic `Q_d = Q_s` checks with double-shift ambiguity rules prepares students for AP Micro FRQs on shifting markets.',
          '## Worked Example: Algebraic Shift and Double-Shift Ambiguity',
          'Returning to `Q_d = 120 - 4P` and `Q_s = 20 + 6P` (`P* = $10, Q* = 80`), suppose rising consumer income shifts demand to `Q_d2 = 140 - 4P` while supply remains unchanged. Setting `140 - 4P = 20 + 6P` gives `120 = 10P`, raising `P*` to `$12` and `Q*` to `92`. Now suppose simultaneously that input costs rise, shifting supply to `Q_s2 = 10 + 6P`. Solving `140 - 4P = 10 + 6P` yields `P* = $13` and `Q* = 88` (higher than 80), whereas a larger supply drop to `Q_s3 = -20 + 6P` yields `P* = $16` and `Q* = 76` (lower than 80). Thus, when demand rises and supply falls, `P*` rises unambiguously while `Q*` is mathematically indeterminate without shift magnitudes.',
          '## Welfare Efficiency at Equilibrium',
          'Because `P*` at `Q*` reflects both consumers\' marginal willingness to pay (`MB`) and firms\' marginal cost (`MC`), competitive equilibrium exhausts every mutually beneficial trade. Any price held artificially above or below `P*` leaves either unsold surplus or unmet demand, destroying potential gains from exchange until prices clear. Furthermore, comparing algebraic solutions across multiple scenarios shows why **simultaneous (double) shifts** are a staple of AP Microeconomics exams: whenever demand and supply move in opposite directions, equilibrium price is predictable while quantity is indeterminate; whenever demand and supply move in the same direction, equilibrium quantity is predictable while price is indeterminate. Recognizing this symmetry alongside **allocative efficiency at equilibrium** allows students to analyze complex real-world shocks—from simultaneous wage hikes and surging consumer demand to bumper harvests paired with falling export demand—with complete mathematical rigor and clarity. In addition, verifying `Q_d = Q_s` algebraically ensures that students can compute exact surpluses, shortages, and new equilibrium coordinates rather than relying solely on rough visual sketches when solving multi-step AP Microeconomics problems. Furthermore, testing candidate prices above and below `P*`—and confirming how surpluses push prices downward while shortages bid prices upward—connects algebraic equations directly to the self-correcting dynamics of real-world markets, from agricultural commodities to urban housing and digital marketplaces, equipping students for rigorous multi-step AP Microeconomics equilibrium analysis. In particular, tracing how consumer and producer surplus change across simultaneous shifts reveals whether total welfare rises or falls when both demand and supply curves relocate simultaneously in competitive markets.'
        ]
      }
    ),
  ]
);

const ch4 = C(
  'Elasticity & Total Revenue',
  'How do economists measure how strongly buyers and sellers respond to price changes—and why does elasticity determine whether raising prices increases or decreases revenue?',
  R({
    vocabCheck: [
      'elastic vs. inelastic vs. unit elastic',
      'total revenue test',
      'midpoint formula',
      'elasticity varies along a linear demand curve',
      'price discrimination preview',
      'price elasticity of supply',
      'income elasticity (normal vs. inferior)',
      'cross-price elasticity (substitutes vs. complements)',
      'calculating exact coefficients & sign interpretation',
    ],
    timelineOrder: [
      'Select two price–quantity points (P₁, Q₁) and (P₂, Q₂) along a curve',
      'Compute direction-free percentage changes using the midpoint formula',
      'Interpret coefficient magnitude (|E_d| vs. 1) or sign (+ / - for E_I and E_xy)',
      'Apply the Total Revenue Test (TR = P × Q) along elastic, unit-elastic, and inelastic segments',
      'Predict how elasticity changes between short-run capacity limits and long-run adjustment',
    ],
    visualAnalysis: [
      'Using the Linear Demand & Total Revenue Arch figure, explain why slope is constant along a straight demand line while |E_d| falls from >1 to 1 to <1 as price decreases.',
      'Using the Total Revenue Arch, identify where marginal revenue (MR) is positive, zero, and negative.',
    ],
    sourceAnalysis: [
      'Compare arguments for monopoly or pharmaceutical pricing power on inelastic necessities with consumer-protection arguments for price regulation.',
      'Evaluate how short-run supply inelasticity in housing interacts with long-run construction responses.',
    ],
    checkUnderstanding: [
      'Using the midpoint formula between ($12, 40) and ($8, 60), compute |E_d| and verify the Total Revenue Test.',
      'Why does elasticity vary along a linear demand curve even though its slope is constant, and how does this enable price discrimination?',
      'Compute E_I if a 10% income rise increases Demand from 50 to 45 units, and compute E_xy if a 20% price rise in Good Y raises Good X sales by 10%.',
      'Why is price elasticity of supply higher in the long run than in the immediate short run?',
    ],
    discussion: [
      'When firms use price discrimination—charging higher prices to inelastic business travelers and lower prices to elastic leisure flyers—does total welfare rise or fall?',
      'Why do governments often tax inelastic goods like gasoline and tobacco rather than elastic luxury items?',
    ],
    writingPrompt:
      'AP-Style Quantitative / Argument FRQ: Prove mathematically why elasticity varies along a linear demand curve, link each region to the Total Revenue arch, and explain how firms use elasticity differences for price discrimination.',
  }),
  [
    S(
      'Price Elasticity of Demand & Total Revenue',
      [
        'The midpoint formula computes direction-free |E_d|, classifying elastic, unit-elastic, inelastic, and extreme curves.',
        'Elasticity varies along a linear demand curve—from elastic at high prices to unit elastic at the midpoint to inelastic at low prices.',
        'The total revenue test (TR = P × Q) peaks at |E_d| = 1, where MR = 0.',
        'Understanding elasticity differences sets up price discrimination preview strategies.',
      ],
      [
        ['elastic vs. inelastic vs. unit elastic', 'Elastic (|E_d| > 1), inelastic (|E_d| < 1), and unit elastic (|E_d| = 1) demand responsiveness.'],
        ['total revenue', 'Firm receipts equal to Price × Quantity (TR = P × Q).'],
        ['substitutes & necessity', 'Core determinants: close substitutes and luxuries increase |E_d|; necessities lower it.'],
        ['perfectly elastic vs. perfectly inelastic', 'Horizontal demand (|E_d| = ∞) versus vertical demand (|E_d| = 0).'],
        ['total revenue test', 'TR rises with P on inelastic segments, falls with P on elastic segments, and peaks at unit elasticity.'],
        ['midpoint formula', 'Arc elasticity formula dividing changes by midpoint averages so |E_d| is identical up or down.'],
        ['elasticity varies along a linear demand curve', 'Even with constant slope, percentage changes make the upper half elastic, midpoint unit elastic, and lower half inelastic.'],
        ['price discrimination preview', 'Charging higher prices to inelastic buyers and lower prices to elastic buyers to raise total profit.'],
      ],
      ['econ-g12-u2-elasticity-total-revenue'],
      [
        P(
          'Pricing Power on Inelastic Necessities vs. Consumer Protection',
          'Comparing Viewpoints',
          'Evaluate R&D and conservation arguments for pricing power on inelastic goods against consumer affordability concerns.'
        ),
      ],
      {
        formulas: [
          F(
            'form-econ-4-1-ed',
            'Price Elasticity of Demand',
            '|E_d| = |%ΔQ_d ÷ %ΔP|',
            '|E_d| = \\left|\\dfrac{\\%\\Delta Q_d}{\\%\\Delta P}\\right|',
            'E_d = price elasticity of demand, %ΔQ_d = percent change in quantity demanded, %ΔP = percent change in price'
          ),
          F(
            'form-econ-4-1-midpoint',
            'Midpoint Formula',
            'E_d = ((Q_2 - Q_1)/((Q_2 + Q_1)/2)) ÷ ((P_2 - P_1)/((P_2 + P_1)/2))',
            'E_d = \\dfrac{\\frac{Q_2 - Q_1}{(Q_2 + Q_1)/2}}{\\frac{P_2 - P_1}{(P_2 + P_1)/2}}',
            'P_1, Q_1 = initial price and quantity; P_2, Q_2 = new price and quantity'
          ),
          F(
            'form-econ-4-1-tr',
            'Total Revenue Test',
            'TR = P × Q',
            '\\text{TR} = P \\times Q',
            'TR = total revenue, P = price per unit, Q = quantity sold'
          )
        ],
        paragraphs: [
          '## Midpoint Elasticity and Linear Demand Geometry',
          'Demand responsiveness (**elastic vs. inelastic vs. unit elastic**, plus **perfectly elastic vs. perfectly inelastic** extremes) is measured cleanly with the **midpoint formula**. Crucially, **elasticity varies along a linear demand curve** even though slope is constant: at high prices and low quantities, a `$1` price drop is a small percent change in `P` but a large percent gain in `Q`, making the upper segment elastic (`|E_d| > 1`). At low prices and high quantities, the lower segment is inelastic (`|E_d| < 1`).',
          '## Worked Midpoint & Total Revenue Check',
          'Between `($12, 40)` and `($8, 60)`, `%ΔQ = +20 / 50 = +40%` and `%ΔP = -4 / 10 = -40%`, giving `|E_d| = 1.0` (unit elastic), where **total revenue** peaks at `$12 × 40 = $480` and `$8 × 60 = $480`. Above that midpoint, cutting price increases TR; below it, cutting price lowers TR (**total revenue test**).',
          '## Substitutes, Necessity, and Price Discrimination Preview',
          'Because **substitutes & necessity** vary across buyer groups, firms practice **price discrimination preview**—charging business travelers higher weekday fares (inelastic) while offering student or advance-booking discounts (elastic).',
          '> **Competing Viewpoints.** Defenders argue that pricing power on inelastic goods funds innovation and expands access via discounts for elastic buyers. Critics warn that steep markups on captive necessities like insulin harm vulnerable households.',
          '## Microeconomic Bridge',
          'In Unit 3, this exact `|E_d| = 1` midpoint marks where Marginal Revenue hits zero (`MR = 0`).',
          '## Worked Algebraic Check Along a Linear Demand Curve',
          'Consider the linear demand schedule `P = 20 - 0.2Q` (or `Q = 100 - 5P`), which has a constant slope of `-0.2`. At `P = $16` (`Q = 20`), moving to `P = $12` (`Q = 40`) gives midpoint `%ΔQ = +20 / 30 = +66.7%` and `%ΔP = -4 / 14 = -28.6%`, so `|E_d| = 2.33` (elastic), and `TR` rises from `$320` to `$480`. At the midpoint `($10, 50)`, `TR` reaches its maximum of `$500` (`|E_d| = 1`). Below the midpoint, moving from `P = $8` (`Q = 60`, `TR = $480`) to `P = $4` (`Q = 80`, `TR = $320`) yields `|E_d| = 28.6% / 66.7% = 0.43` (inelastic), so cutting price shrinks `TR`—confirming that **elasticity varies along a linear demand curve** and guiding firms to price strictly in the elastic or unit-elastic region when marginal cost is positive. In addition, understanding the extreme cases—**perfectly elastic vs. perfectly inelastic** demand—clarifies why a single wheat farmer in perfect competition faces a horizontal demand curve (`|E_d| = ∞`, unable to raise price a penny without losing all buyers), whereas a patient needing daily life-saving medication exhibits near-vertical demand (`|E_d| ≈ 0`). Together, the **midpoint formula**, the **total revenue test**, and the determinants of **substitutes & necessity** explain both corporate pricing power and why firms segment customers through **price discrimination preview** strategies across airlines, software subscriptions, and movie theaters. Furthermore, recognizing why `|E_d|` falls continuously from infinity at the vertical price intercept to zero at the horizontal quantity intercept links elasticity directly to marginal revenue (`MR`) and total revenue maximization (`TR = P × Q`). When businesses understand which segment of demand their customers occupy, they avoid self-defeating price wars in inelastic markets and capture higher volume through targeted discounts in elastic markets. Moreover, comparing midpoint elasticity across short-run and long-run adjustment windows explains why consumers initially absorb higher fuel or utility bills before gradually switching to more efficient appliances, transit options, and substitutes over time—reinforcing the link between time horizon, demand elasticity, and total revenue across both competitive and imperfectly competitive firms. Consequently, computing exact midpoint coefficients and testing total-revenue direction before changing list prices helps managers avoid mispricing products along inelastic segments of linear demand schedules.'
        ]
      }
    ),
    S(
      'Supply, Income & Cross-Price Elasticity',
      [
        'Price elasticity of supply rises across time as firms overcome short-run vs. long-run flexibility constraints.',
        'Income elasticity (E_I = %ΔQ_d / %ΔI) distinguishes inferior goods (<0), necessities (0–1), and luxuries (>1).',
        'Cross-price elasticity (E_xy = %ΔQ_x / %ΔP_y) distinguishes substitutes (>0) from complements (<0).',
        'Calculating exact coefficients & sign interpretation guides business forecasting and tax policy.',
      ],
      [
        ['price elasticity of supply', 'Responsiveness of quantity supplied to a price change (E_s = %ΔQ_s / %ΔP).'],
        ['short-run vs. long-run flexibility', 'Fixed plant capacity limits short-run E_s, whereas long-run entry and investment raise E_s.'],
        ['income elasticity (normal vs. inferior)', 'E_I = %ΔQ_d / %ΔI: positive for normal goods (luxuries > 1) and negative for inferior goods.'],
        ['cross-price elasticity (substitutes vs. complements)', 'E_xy = %ΔQ_x / %ΔP_y: positive for substitutes and negative for complements.'],
        ['calculating exact coefficients & sign interpretation', 'Computing arc or percentage ratios while retaining + or - signs to classify goods accurately.'],
        ['time horizon', 'Adjustment period separating inelastic short-run supply from more elastic long-run expansion.'],
        ['capacity constraints', 'Fixed plant, equipment, or land limits that restrict immediate short-run output responses.'],
        ['luxury vs. necessity (income elasticity)', 'Normal goods with E_I > 1 are luxuries (income-sensitive), while those with 0 < E_I < 1 are necessities.'],
      ],
      [],
      [
        P(
          'Short-Run Supply Inelasticity vs. Long-Run Expansion',
          'Comparing Viewpoints',
          'Evaluate short-run supply bottlenecks in housing and energy against long-run market supply responses.'
        ),
      ],
      {
        formulas: [
          F(
            'form-econ-4-2-es',
            'Price Elasticity of Supply',
            'E_s = %ΔQ_s ÷ %ΔP',
            'E_s = \\dfrac{\\%\\Delta Q_s}{\\%\\Delta P}',
            'E_s = price elasticity of supply, %ΔQ_s = percent change in quantity supplied, %ΔP = percent change in price'
          ),
          F(
            'form-econ-4-2-ei',
            'Income Elasticity',
            'E_I = %ΔQ_d ÷ %ΔI',
            'E_I = \\dfrac{\\%\\Delta Q_d}{\\%\\Delta I}',
            'E_I = income elasticity of demand, %ΔQ_d = percent change in quantity demanded, %ΔI = percent change in income'
          ),
          F(
            'form-econ-4-2-exy',
            'Cross-Price Elasticity',
            'E_xy = %ΔQ_x ÷ %ΔP_y',
            'E_xy = \\dfrac{\\%\\Delta Q_x}{\\%\\Delta P_y}',
            'E_xy = cross-price elasticity, %ΔQ_x = percent change in quantity demanded of X, %ΔP_y = percent change in price of Y'
          )
        ],
        paragraphs: [
          '## Supply Elasticity and Time Horizons',
          '**Price elasticity of supply** (`E_s = %ΔQ_s / %ΔP`) hinges on **short-run vs. long-run flexibility**: when factories run at full capacity, immediate supply is inelastic (`E_s < 1`), whereas over years firms expand plants and enter markets (`E_s > 1`).',
          '## Worked Coefficients and Sign Interpretation',
          'AP Micro questions test **calculating exact coefficients & sign interpretation** for **income elasticity (normal vs. inferior)** and **cross-price elasticity (substitutes vs. complements)**. If a 10% income rise drops bus ridership by 5%, `E_I = -5% / +10% = -0.5` (negative -> inferior good). If a 20% hike in streaming-service Y price lifts service X subscriptions by 10%, `E_xy = +10% / +20% = +0.5` (positive -> substitutes); if a 20% rise in console price cuts controller sales by 16%, `E_xy = -16% / +20% = -0.8` (negative -> complements).',
          '> **Competing Viewpoints.** Housing reformers note that inelastic short-run supply lets rapid demand surges cause painful rent spikes, whereas market economists stress that rising prices incentivize long-run construction.',
          '## Strategic Application',
          'Retaining exact signs allows firms to predict how recessions (`%ΔI < 0`) or rival pricing (`%ΔP_y`) will shift demand.',
          '## Worked Midpoint Calculations for Supply, Income, and Cross-Price',
          'Using the midpoint method for **price elasticity of supply**, suppose rising apartment rents from `$1,500` to `$1,800` (`%ΔP = 300 / 1,650 = 18.2%`) prompt builders to expand new units from `1,000` to `1,050` in the short run (`%ΔQ_s = 50 / 1,025 = 4.9%`), giving `E_s = 0.27` (highly inelastic). Over five years, however, quantity supplied expands to `1,600` (`%ΔQ_s = 600 / 1,300 = 46.2%`), raising `E_s` to `2.54` (elastic). Similarly, if a 10% income drop during a recession cuts airline travel by 18% (`E_I = +1.8`, normal luxury) while raising discount-grocery sales by 4% (`E_I = -0.4`, inferior), firms can forecast revenue swings precisely.',
          '## Policy Applications of Elasticity',
          'Policymakers also rely on cross-price and supply elasticities when designing energy, transit, and housing policies. Raising subway fares when bus and ride-share **substitutes** are cheap (`E_xy > 0`) shifts riders onto roads, whereas subsidizing solar manufacturing takes years to show large output gains until factory capacity catches up in the long run. Moreover, **calculating exact coefficients & sign interpretation** allows analysts to separate luxuries (`E_I > 1`, such as international vacations or high-end dining) from necessities (`0 < E_I < 1`, such as groceries or electricity) and inferior goods (`E_I < 0`, such as generic staples). When a sudden economic downturn lowers household incomes by 5%, industries with high positive income elasticity suffer sharp revenue declines, while discount retailers with negative income elasticity often expand—demonstrating why elasticity coefficients serve as essential strategic tools for businesses, investors, and tax authorities alike. Similarly, **price elasticity of supply** explains why commodities with rigid **short-run vs. long-run flexibility**—such as lithium mines, specialized medical labs, or urban housing—experience sharp price swings immediately after demand shocks before eventually stabilizing as new capital enters the industry. By combining `E_s`, `E_I`, and `E_xy` calculations with careful sign interpretation, analysts can forecast both short-run bottlenecks and long-run structural adjustments across interconnected global markets. For instance, understanding why agricultural and housing supply respond slowly during a single season—yet expand substantially once farmers plant new acreage or builders complete new apartments—helps policymakers avoid overreacting to temporary price spikes with rigid controls that undermine long-run investment and capacity growth across housing, agriculture, and clean-energy supply chains. Moreover, pairing cross-price elasticity (`E_xy`) with **income elasticity of demand** (`E_I`) enables corporate strategists and tax analysts to anticipate how macroeconomic booms or recessions shift household spending across **normal vs. inferior goods**, **luxuries**, and **complements** without relying on guesswork.'
        ]
      }
    ),
  ]
);

const ch5 = C(
  'Surplus, Government Intervention & Trade',
  'How do price controls, excise taxes, subsidies, and tariffs redistribute consumer and producer surplus—and why do they create deadweight loss?',
  R({
    vocabCheck: [
      'consumer surplus',
      'producer surplus',
      'deadweight loss',
      'binding vs. non-binding controls',
      'area calculations for CS, PS & DWL',
      'allocative inefficiency of price controls',
      'excise tax',
      'tax incidence depends on relative elasticity',
      'tariff revenue vs. quota rent',
      'world price',
    ],
    timelineOrder: [
      'Calculate pre-intervention CS, PS, and total surplus at competitive equilibrium (P*, Q*)',
      'Introduce a binding price control, per-unit excise tax, or trade barrier',
      'Identify the new quantity traded and separate consumer vs. producer price impacts',
      'Compute new CS, PS, tax revenue (or quota rent), and the resulting DWL triangle',
      'Evaluate who bears the larger burden using relative price elasticities',
    ],
    visualAnalysis: [
      'Using the Binding Price Controls graph, show how a binding ceiling transfers some PS to remaining buyers while destroying total surplus via DWL.',
      'Using the Excise Tax Wedge graph, explain why a steeper (more inelastic) Demand curve shifts most of the tax revenue box onto consumers.',
    ],
    sourceAnalysis: [
      'Compare equity arguments for rent control and minimum wages with economic analyses of allocative inefficiency and black markets.',
      'Contrast tariff revenue collected by governments against quota rents captured by foreign exporters or import-license holders.',
    ],
    checkUnderstanding: [
      'Given Demand P = 20 - 0.1Q and Supply P = 0.1Q, compute P*, Q*, CS, and PS, then calculate DWL if a binding price ceiling is set at $6.',
      'Explain why tax incidence depends on relative elasticity—and what happens when Demand is perfectly inelastic.',
      'Compare how a $2 tariff versus an equivalent import quota affect domestic prices, consumer surplus, producer surplus, and government revenue.',
      'Why do binding price ceilings and floors both create allocative inefficiency even when they help some buyers or sellers?',
    ],
    discussion: [
      'Why do economists often prefer targeted cash transfers or housing vouchers over binding price controls like rent control?',
      'In international trade, why do tariffs and import quotas frequently persist despite creating measurable deadweight loss?',
    ],
    writingPrompt:
      'AP-Style Micro FRQ: Explain how relative elasticity of demand and supply determines the tax incidence of a per-unit excise tax, illustrate how tax revenue and deadweight loss are calculated, and compare a tariff with an import quota.',
  }),
  [
    S(
      'Consumer/Producer Surplus & Price Controls',
      [
        'Area calculations for CS, PS & DWL quantify exact welfare gains and losses on linear supply-and-demand graphs.',
        'Binding vs. non-binding controls determine whether a price ceiling or price floor alters equilibrium.',
        'Binding controls cause persistent shortages vs. surpluses, black markets, and allocative inefficiency of price controls.',
        'Minimum wage and rent control debates balance targeted equity against reduced quantity and DWL.',
      ],
      [
        ['consumer surplus', 'Buyer net gain below Demand and above price (CS = 0.5 × base × height).'],
        ['producer surplus', 'Seller net gain above Supply and below price (PS = 0.5 × base × height).'],
        ['deadweight loss', 'Total surplus destroyed by underproduction below Q* (DWL = 0.5 × base × height).'],
        ['price ceiling', 'Legal maximum price, binding only below P*.'],
        ['price floor', 'Legal minimum price, binding only above P*.'],
        ['minimum wage', 'Labor-market price floor setting a legal minimum hourly wage.'],
        ['rent control', 'Housing price ceiling capping apartment rents below equilibrium.'],
        ['binding vs. non-binding controls', 'Controls are binding only when they block equilibrium (ceiling < P* or floor > P*).'],
        ['persistent shortages vs. surpluses', 'Chronic excess demand under binding ceilings versus chronic excess supply under binding floors.'],
        ['black markets', 'Illegal side-markets arising under binding price ceilings.'],
        ['area calculations for CS, PS & DWL', 'Computing triangle and trapezoid surplus areas before and after market interventions.'],
        ['allocative inefficiency of price controls', 'Welfare loss occurring because MB > MC on unproduced units and goods may not go to highest-value buyers.'],
      ],
      ['econ-g12-u2-price-controls-cs-ps'],
      [
        P(
          'Equity Goals of Controls vs. Allocative Inefficiency',
          'Comparing Viewpoints',
          'Evaluate tenant and worker protections under rent control and minimum wages against shortages, reduced supply, and DWL.'
        ),
      ],
      {
        formulas: [
          F(
            'form-econ-5-1-cs',
            'Consumer Surplus',
            'CS = 0.5 × base × height',
            '\\text{CS} = \\tfrac{1}{2} \\times \\text{base} \\times \\text{height}',
            'CS = consumer surplus triangle area above P* and below Demand'
          ),
          F(
            'form-econ-5-1-ps',
            'Producer Surplus',
            'PS = 0.5 × base × height',
            '\\text{PS} = \\tfrac{1}{2} \\times \\text{base} \\times \\text{height}',
            'PS = producer surplus triangle area below P* and above Supply'
          ),
          F(
            'form-econ-5-1-dwl',
            'Deadweight Loss',
            'DWL = 0.5 × base × height',
            '\\text{DWL} = \\tfrac{1}{2} \\times \\text{base} \\times \\text{height}',
            'DWL = lost total surplus triangle between restricted quantity and Q*'
          )
        ],
        paragraphs: [
          '## Worked Area Calculations for CS, PS & DWL',
          'At competitive equilibrium (`P* = $10, Q* = 100`, with Demand `P = 20 - 0.1Q` and Supply `P = 0.1Q`), **area calculations for CS, PS & DWL** give **consumer surplus** `CS = 0.5 × 100 × 10 = $500` and **producer surplus** `PS = 0.5 × 100 × 10 = $500`, totaling `$1,000`. If a **price ceiling** is set at `$6` (**binding vs. non-binding controls**: `$6 < $10`, so binding), `Q_s` falls to `60` while `Q_d` rises to `140`, creating an `80`-unit shortage. At `Q = 60`, buyers\' marginal value on Demand is `$14`, so **deadweight loss** equals `0.5 × (100 - 60) × (14 - 6) = $160`.',
          '## Allocative Inefficiency, Surpluses, and Black Markets',
          'Binding ceilings like **rent control** create **persistent shortages vs. surpluses**, **black markets**, and **allocative inefficiency of price controls**—since apartments may go to lucky insiders rather than highest-value renters. Binding **price floor** laws like a **minimum wage** above equilibrium raise pay for employed workers while risking a labor surplus.',
          '> **Competing Viewpoints.** Proponents argue that minimum wages and rent caps protect vulnerable households when housing or labor markets adjust slowly (or when employers hold monopsony power). Critics emphasize DWL, reduced apartment construction, and potential job losses, favoring housing vouchers or wage subsidies.',
          '## Welfare Benchmark',
          'Quantifying CS, PS, and DWL triangles turns abstract fairness debates into measurable welfare comparisons.',
          '## Worked Example: Binding Price Floor vs. Non-Binding Control',
          'Using the same market (`P = 20 - 0.1Q` and `P = 0.1Q`, `P* = $10, Q* = 100`), suppose the government instead imposes a binding **price floor** at `$14`. At `$14`, `Q_d` drops to `60` while `Q_s` rises to `140`, creating an `80`-unit surplus. Only `60` units are actually bought; at `Q = 60`, Supply sits at `$6`, so `CS` shrinks to `0.5 × 60 × (20 - 14) = $180`, `PS` becomes the trapezoid `0.5 × (14 + 8) × 60 = $660` (a transfer from consumers to remaining sellers), and **deadweight loss** again equals `0.5 × (100 - 60) × (14 - 6) = $160`. By contrast, a price floor at `$8` (`< $10`) or a price ceiling at `$12` (`> $10`) is non-binding and leaves `CS = $500`, `PS = $500`, and `DWL = $0`.',
          '## Policy Alternatives',
          'Recognizing that binding controls shrink total surplus explains why many economists favor targeted cash transfers, earned-income tax credits, or supply-side zoning reforms that support low-income households without creating chronic shortages or deadweight loss. In addition, **allocative inefficiency of price controls** extends beyond the simple DWL triangle: when a binding **price ceiling** creates a shortage, scarce apartments or concert tickets are often rationed by luck, long queues, personal connections, or **black markets** rather than going to the buyers who value them most, further reducing consumer surplus. Similarly, under a binding **price floor**, high-cost producers may stay in business while low-cost workers struggle to find hours. Comparing exact **area calculations for CS, PS & DWL** before and after intervention allows students to quantify both the distributional transfers and the net efficiency losses of every price-control policy. Moreover, contrasting binding ceilings (`P_ceil < P*`) and binding floors (`P_floor > P*`) with non-binding rules reinforces why market-clearing prices matter: only when law forces price away from `P*` do persistent shortages, surpluses, and deadweight loss emerge. Evaluating those welfare triangles equips citizens to compare price caps against direct income support or supply-expanding reforms objectively, clarifying why competitive equilibrium (`Q*`) serves as the benchmark for allocative efficiency even when societies debate how best to distribute income fairly across workers, renters, and producers. Calculating exact dollar changes in **consumer surplus**, **producer surplus**, and **deadweight loss** across multiple price levels therefore remains essential for evaluating housing, labor, and agricultural policy proposals.'
        ]
      }
    ),
    S(
      'Excise Taxes, Subsidies & International Trade',
      [
        'An excise tax generates Tax Revenue = Tax × Q_after_tax alongside a deadweight loss of a tax.',
        'Tax incidence depends on relative elasticity—the more inelastic side bears the larger burden.',
        'A subsidy expands output beyond Q*, creating overproduction DWL.',
        'Tariff revenue vs. quota rent highlights why tariffs yield public revenue while import quotas transfer rents to license holders.',
      ],
      [
        ['excise tax', 'Per-unit tax creating a wedge between buyer price P_c and seller price P_p.'],
        ['subsidy', 'Per-unit government payment lowering firm costs and expanding output beyond Q*.'],
        ['tariff', 'Per-unit tax on imports raising domestic prices above the world price.'],
        ['import quota', 'Quantitative ceiling restricting imported units.'],
        ['world price', 'Global market price of a traded good.'],
        ['tax incidence', 'Economic split of a tax burden between consumers and producers.'],
        ['deadweight loss of a tax', 'Lost surplus triangle from trades eliminated by a tax wedge.'],
        ['domestic winners vs. losers', 'Domestic producers gain under trade barriers while domestic consumers lose more surplus, creating net DWL.'],
        ['tax incidence depends on relative elasticity', 'Rule that whichever side of the market is more price inelastic bears the larger share of an excise tax.'],
        ['tariff revenue vs. quota rent', 'Tariffs generate government tax revenue; quotas create windfall "quota rents" captured by import license holders or foreign exporters.'],
      ],
      ['econ-g12-u2-excise-tax-incidence'],
      [
        P(
          'Domestic Protection vs. Consumer Welfare & Trade Efficiency',
          'Comparing Viewpoints',
          'Evaluate strategic arguments for tariffs and subsidies against consumer costs, tariff-revenue vs. quota-rent effects, and DWL.'
        ),
      ],
      {
        formulas: [
          F(
            'form-econ-5-2-tax-rev',
            'Tax Revenue',
            'Tax Revenue = (Per-Unit Tax) × Q_after_tax',
            '\\text{Tax Revenue} = \\text{Tax} \\times Q_{\\text{after-tax}}',
            'Tax = per-unit excise tax, Q_after_tax = quantity traded after tax'
          )
        ],
        paragraphs: [
          '## Tax Incidence and Elasticity',
          'An **excise tax** drives a wedge between buyer price `P_c` and seller net price `P_p`. Crucially, **tax incidence depends on relative elasticity**: if Demand is steeper (more inelastic) than Supply, consumers bear most of the **tax incidence**; if Demand is perfectly inelastic, consumers bear 100% of the tax. Suppose a `$4` tax shrinks `Q` from `100` to `70`, raising `P_c` from `$10` to `$13` and lowering `P_p` to `$9`: consumers pay `$3 × 70 = $210`, producers pay `$1 × 70 = $70`, total tax revenue is `$280`, and the **deadweight loss of a tax** is `0.5 × 30 × $4 = $60`.',
          '## Subsidies and Tariff Revenue vs. Quota Rent',
          'Conversely, a **subsidy** pushes output past `Q*` (`MC > MB`), creating overproduction DWL. In open trade, when **world price** sits below domestic equilibrium, imports expand consumer surplus. A **tariff** or **import quota** raises domestic price, creating **domestic winners vs. losers**—domestic producers gain while consumers lose more—with a key distinction in **tariff revenue vs. quota rent**: tariffs deliver revenue to the domestic treasury, whereas quotas often hand windfall "quota rents" to foreign exporters or license holders.',
          '> **Competing Viewpoints.** Advocates of tariffs and subsidies prioritize domestic jobs and strategic resilience, whereas free-trade economists warn of higher prices, retaliation, and DWL.',
          '## Analytical Synthesis',
          'Mastering tax wedges, subsidy DWL, and tariff vs. quota graphs completes the core microeconomic supply-and-demand toolkit.',
          '## Worked Welfare Comparison: Tariff vs. Quota at World Price',
          'Suppose domestic Demand is `P = 100 - Q` and domestic Supply is `P = 20 + Q`, yielding domestic autarky equilibrium `P* = $60, Q* = 40`. When the country opens to trade at **world price** `$30`, domestic production falls to `Q_s = 10`, domestic consumption rises to `Q_d = 70`, and imports equal `60` units—expanding `CS` from `$800` to `0.5 × 70 × 70 = $2,450`. If Congress imposes a `$10` **tariff**, domestic price rises to `$40`, domestic output rises to `20`, consumption falls to `60`, and imports shrink to `40`. Government collects `$10 × 40 = $400` in tariff revenue, while two DWL triangles—`0.5 × 10 × 10 = $50` (inefficient domestic production) plus `0.5 × 10 × 10 = $50` (lost consumption)—create `$100` of deadweight loss. Under an equivalent 40-unit **import quota**, domestic price and DWL match identically, except that the `$400` becomes quota rent rather than public tax revenue.',
          '## Extreme Elasticity Cases in Tax Incidence',
          'Finally, if Demand is perfectly inelastic (vertical), buyers pay 100% of any excise tax with zero DWL; if Supply is perfectly elastic (horizontal), buyers likewise bear 100% of the tax burden, underscoring why relative elasticity governs every tax incidence outcome. Conversely, if Supply is perfectly inelastic (vertical, such as fixed urban land), sellers absorb 100% of the tax and quantity remains unchanged with zero deadweight loss. Understanding how **excise tax** wedges, **subsidy** overproduction, and **tariff revenue vs. quota rent** redistribute surplus among **domestic winners vs. losers** equips students to evaluate real-world fiscal and trade debates—from gasoline taxes and agricultural subsidies to steel tariffs—using rigorous welfare economics rather than political slogans. Whether comparing a domestic **excise tax** on fuel, a clean-energy **subsidy**, or **tariff revenue vs. quota rent** under international trade restrictions, tracking consumer surplus, producer surplus, government revenue, and deadweight loss reveals the full economic footprint of public policy. Understanding how relative elasticity splits tax burdens and how **world price** openings expand total welfare completes the foundational microeconomic toolkit before examining firm production and market structures in Unit 3, giving students a rigorous quantitative framework for every policy intervention in microeconomics and international trade. Calculating exact tax wedges, per-unit subsidy costs, and tariff-revenue rectangles alongside **deadweight loss** triangles ensures that analysts can measure both efficiency losses and distributional transfers across households, firms, and governments.'
        ]
      }
    ),
  ]
);

export default {
  number: 2,
  title: 'Supply, Demand & Market Equilibrium',
  period: 'Markets · Elasticity · Surplus & Policy',
  chapters: [ch3, ch4, ch5],
};
