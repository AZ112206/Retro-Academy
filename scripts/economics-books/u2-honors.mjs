// u2-honors.mjs — Unit 2: Supply, Demand & Market Equilibrium [Honors Track]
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
      'market equilibrium',
      'surplus',
      'shortage',
      'simultaneous (double) shifts',
      'indeterminate price or quantity',
    ],
    timelineOrder: [
      'Identify whether an event affects buyers (demand shifter) or sellers (supply shifter)',
      'Shift the appropriate curve left (decrease) or right (increase)',
      'Observe the temporary surplus or shortage at the old equilibrium price',
      'Track the new equilibrium price and quantity—noting any indeterminate variable in double shifts',
    ],
    visualAnalysis: [
      'Using the Supply, Demand & Equilibrium graph, trace how a rightward demand shift from D₁ to D₂ creates a temporary shortage at P* before price rises to E₂.',
    ],
    checkUnderstanding: [
      'How do the income effect, substitution effect, and diminishing marginal utility together explain why the demand curve slopes downward?',
      'Distinguish the five demand shifters from the major supply shifters using real-world examples for each.',
      'If consumer income rises for a normal good at the same time input costs fall, what happens to equilibrium price and quantity—and which variable becomes indeterminate?',
    ],
    discussion: [
      'During natural disasters, should flexible prices be allowed to eliminate shortages rapidly, or should anti-price-gouging laws cap prices despite longer lines?',
      'Why do real-world wages and retail prices sometimes adjust slowly even when market demand shifts sharply?',
    ],
    writingPrompt:
      'Write a comparative paragraph explaining why simultaneous (double) shifts in supply and demand always make one equilibrium variable predictable and the other indeterminate unless curve magnitudes are known.',
  }),
  [
    S(
      'Demand, Supply & Non-Price Shifters',
      [
        'The law of demand is driven by the income effect vs. substitution effect and diminishing marginal utility.',
        'The law of supply reflects rising marginal production costs as firms expand output.',
        'A price change causes a change in quantity demanded or supplied along a curve, whereas five demand shifters and supply shifters move entire curves.',
        'Substitutes, complements, normal vs. inferior goods, and input costs shift real-world market curves predictably.',
      ],
      [
        ['law of demand', 'Inverse relationship between price and quantity demanded, *ceteris paribus*.'],
        ['law of supply', 'Direct relationship between price and quantity supplied, *ceteris paribus*.'],
        ['change in quantity demanded vs. change in demand', 'Price changes move buyers along a fixed demand curve; non-price determinants shift the entire demand curve.'],
        ['substitutes', 'Competing goods where a price increase in one raises demand for the other.'],
        ['complements', 'Paired goods consumed together where a price increase in one lowers demand for the other.'],
        ['normal vs. inferior goods', 'Goods whose demand rises with income (normal) versus goods whose demand falls as income rises (inferior).'],
        ['input costs', 'Costs of raw materials, wages, and energy that shift supply when they rise or fall.'],
        ['income effect vs. substitution effect', 'Lower prices raise purchasing power (income effect) and make a good cheaper relative to alternatives (substitution effect).'],
        ['diminishing marginal utility', 'Declining extra satisfaction from each additional unit, requiring lower prices to induce larger purchases.'],
        ['five demand shifters', 'Tastes/preferences, related-goods prices (substitutes/complements), income, number of buyers, and future expectations.'],
        ['supply shifters', 'Input costs, technology, government taxes/subsidies, expectations, number of sellers, and prices of related outputs.'],
      ],
      ['econ-g12-u2-supply-demand-shifts'],
      [
        P(
          'Flexible Price Signals vs. Sticky Prices',
          'Comparing Viewpoints',
          'Contrast classical market coordination through flexible price signals with New Keynesian observations on sticky wages and menu costs.'
        ),
      ],
      {
        formulas: [],
        paragraphs: [
          '## Why Demand Slopes Down and Supply Slopes Up',
          'Every market rests on the *law of demand* (**law of demand**) and *law of supply* (**law of supply**). Demand slopes downward for three reinforcing reasons: the **income effect vs. substitution effect**—when pizza prices fall, consumers feel richer in real purchasing power (income effect) and switch away from pricier burgers (substitution effect)—paired with **diminishing marginal utility**, meaning buyers will only purchase extra slices if price drops to match lower added satisfaction. Supply slopes upward because expanding output pushes firms into higher marginal costs, requiring higher prices to justify extra shifts or overtime.',
          '## Movements Along Curves vs. Shifters',
          'Students must separate **change in quantity demanded vs. change in demand**. A change in the good\'s own price moves along the curve; non-price determinants shift the whole curve. The **five demand shifters** are tastes, number of buyers, expectations, income (**normal vs. inferior goods**), and related-goods prices (**substitutes** and **complements**). Meanwhile, **supply shifters** include **input costs**, technology, taxes or subsidies, seller expectations, and the number of producers.',
          '> **Competing Viewpoints.** Classical economists argue that flexible prices rapidly transmit scarcity information across millions of buyers and sellers without central direction. Critics note that real-world labor contracts, long-term leases, and "menu costs" make prices sticky in the short run, delaying smooth adjustment.',
          '## Worked Example: Identifying Shifters',
          'Consider the electric-vehicle (EV) market when lithium battery costs drop by 30 percent while gasoline prices surge. Lower battery **input costs** shift EV supply right, while higher gasoline prices (a complement to gas cars, making EVs stronger **substitutes**) shift EV demand right. Separating supply shifters from demand shifters keeps market predictions disciplined.',
          '## Real-World Application',
          'Whether analyzing coffee harvests, smartphone launches, or housing markets, checking whether a news event changes own-price or a non-price shifter prevents faulty predictions. For example, if a freeze damages Florida orange groves, the supply curve for orange juice shifts left, raising equilibrium price and causing consumers to move *along* the demand curve to a smaller quantity demanded—not a shift of demand itself. At the same time, higher orange juice prices may push shoppers toward apple juice as a substitute, shifting apple juice demand right. Tracing those primary and secondary effects cleanly across related markets is the foundation of microeconomic reasoning and business forecasting. Similarly, when a new smartphone model triggers higher expectations of future discounts, buyers delay purchases today—shifting current demand left—whereas an influx of new software developers shifts app supply right. Understanding how each non-price shifter operates independently equips students to read real-world supply and demand graphs with precision and avoid confusing movements along a curve with shifts of the curve itself across changing market conditions, empowering consumers and business owners to interpret price news accurately every day.'
        ]
      }
    ),
    S(
      'Equilibrium, Surplus, Shortage & Double Shifts',
      [
        'Market equilibrium occurs where Q_d = Q_s, establishing equilibrium price & quantity (P*, Q*).',
        'Prices above P* produce a surplus that drives prices down; prices below P* produce a shortage that bids prices up.',
        'Single-curve shifts predict both P* and Q* unambiguously.',
        'Simultaneous (double) shifts always leave either price or quantity indeterminate without knowing curve magnitudes.',
      ],
      [
        ['market equilibrium', 'State where quantity demanded equals quantity supplied (Q_d = Q_s) and market price stabilizes.'],
        ['equilibrium price & quantity', 'Market-clearing price (P*) and quantity (Q*) at the intersection of demand and supply.'],
        ['surplus', 'Condition where Q_s > Q_d at a price above equilibrium, pushing prices downward.'],
        ['shortage', 'Condition where Q_d > Q_s at a price below equilibrium, bidding prices upward.'],
        ['simultaneous (double) shifts', 'Market event in which both demand and supply shift at the same time.'],
        ['indeterminate price or quantity', 'Outcome in a double shift where one variable moves predictably while the other depends on which curve shifted farther.'],
      ],
      ['econ-g12-u2-supply-demand-shifts'],
      [
        P(
          'Self-Correcting Markets vs. Emergency Price Spikes',
          'Comparing Viewpoints',
          'Contrast arguments that rising prices cure shortages quickly with equity concerns over emergency price gouging.'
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
          '## Reaching Market Equilibrium',
          'At **market equilibrium**, buyers\' plans match sellers\' plans (`Q_d = Q_s`), setting the **equilibrium price & quantity** (`P*`, `Q*`). If price sits above `P*`—for example, \$18 for a meal whose equilibrium is \$12—sellers produce a **surplus** (`Q_s > Q_d`) and cut prices to clear unsold food. If price sits below `P*`, a **shortage** (`Q_d > Q_s`) emerges as eager buyers outnumber available supply, bidding price upward toward `P*`.',
          '## Worked Example: Simultaneous (Double) Shifts',
          'Real markets often experience **simultaneous (double) shifts**. Suppose health studies boost demand for avocados (demand shifts right: `P ↑, Q ↑`) at the exact same time ideal weather yields a bumper harvest (supply shifts right: `P ↓, Q ↑`). Both shifts push `Q*` upward, so equilibrium quantity unambiguously rises. However, demand pushes price up while supply pushes price down, making price an **indeterminate price or quantity** unless we know which shift was larger. Conversely, if demand rises (`P ↑, Q ↑`) while supply falls (`P ↑, Q ↓`), price rises unambiguously while quantity becomes indeterminate.',
          '> **Competing Viewpoints.** Market advocates argue that letting equilibrium prices rise during sudden shortages—such as post-storm bottled water or generator spikes—rewards rapid restocking and discourages hoarding. Critics counter that unchecked emergency price spikes lock low-income families out of essentials, supporting temporary anti-gouging caps.',
          '## Market Self-Correction in Practice',
          'From holiday toy crazes to microchip shortages, tracking single and double shifts explains why prices sometimes jump while quantities expand, and why one variable remains uncertain until magnitudes are measured.',
          '## Worked Example: Supply Falls While Demand Rises',
          'Consider the rental-housing market in a fast-growing city when remote-work migration increases apartment demand (`P ↑, Q ↑`) at the same time higher lumber and borrowing costs reduce new apartment construction (`P ↑, Q ↓`). Because both shifts push equilibrium price upward, rents unambiguously rise. Equilibrium quantity, however, becomes indeterminate: if migration outpaces construction slowdowns, more units are rented overall; if construction collapses more sharply than demand grows, total occupied units fall. Checking each curve independently—and then combining their directional arrows—ensures accurate equilibrium predictions without guessing. In addition, understanding how surpluses and shortages automatically self-correct when prices are free to move explains why competitive markets rarely experience permanent empty shelves or overflowing warehouses. Whenever a new tax, technology shock, or seasonal surge alters buying or selling conditions, tracking `P*` and `Q*` from the initial intersection to the new equilibrium reveals exactly how prices coordinate scarce goods across households and firms. Whether a shift stems from rising incomes, new technology, or changing input prices, equilibrium analysis keeps market predictions grounded in supply-and-demand logic rather than guesswork whenever external shocks disrupt local or global commerce, helping consumers, business owners, and policymakers interpret price signals accurately.'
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
      'perfectly elastic vs. perfectly inelastic',
      'substitutes & necessity',
      'price elasticity of supply',
      'income elasticity (normal vs. inferior)',
      'cross-price elasticity (substitutes vs. complements)',
    ],
    timelineOrder: [
      'Record initial and new price–quantity pairs (P₁, Q₁) and (P₂, Q₂)',
      'Compute percentage changes using the midpoint formula to avoid direction bias',
      'Evaluate |E_d| against 1 to classify elastic, unit elastic, or inelastic demand',
      'Apply the total revenue test (TR = P × Q) to predict how price changes affect revenue',
    ],
    visualAnalysis: [
      'Using the Elasticity & Total Revenue Arch figure, explain why cutting price increases Total Revenue in the upper elastic segment, peaks at |E_d| = 1, and lowers Total Revenue in the lower inelastic segment.',
    ],
    checkUnderstanding: [
      'Using the midpoint formula, calculate |E_d| if price rises from $8 to $10 and quantity demanded falls from 120 to 80 units, and state whether Total Revenue rises or falls.',
      'How do perfectly elastic (horizontal) and perfectly inelastic (vertical) demand curves differ conceptually?',
      'Given an income elasticity of +1.8 and a cross-price elasticity of -0.6, classify each good accurately.',
    ],
    discussion: [
      'Should governments regulate prices on goods with near-inelastic demand—such as life-saving drugs or municipal water—even if caps reduce long-run investment incentives?',
      'Why does housing supply appear inelastic in the short run yet become far more elastic over a ten-year horizon?',
    ],
    writingPrompt:
      'Write a comparative paragraph contrasting how the signs (+ or -) of income elasticity and cross-price elasticity distinguish normal vs. inferior goods and substitutes vs. complements.',
  }),
  [
    S(
      'Price Elasticity of Demand & Total Revenue',
      [
        'Price elasticity of demand measures percentage quantity responsiveness using the direction-free midpoint formula.',
        'Demand ranges from perfectly inelastic (vertical, |E_d| = 0) through inelastic, unit elastic, and elastic to perfectly elastic (horizontal).',
        'The total revenue test shows TR rises with price when demand is inelastic and falls with price when demand is elastic.',
        'Substitutes & necessity, budget share, and time horizon determine how elastic buyer demand is.',
      ],
      [
        ['elastic vs. inelastic vs. unit elastic', 'Elastic demand has |E_d| > 1, inelastic has |E_d| < 1, and unit elastic has |E_d| = 1.'],
        ['total revenue', 'Seller receipts equal to price multiplied by quantity sold (TR = P × Q).'],
        ['substitutes & necessity', 'Key elasticity determinants: close substitutes and luxuries raise elasticity; necessities with few substitutes lower it.'],
        ['perfectly elastic vs. perfectly inelastic', 'Perfectly elastic demand (horizontal) drops to zero on any price hike; perfectly inelastic (vertical) buys the same quantity at any price.'],
        ['total revenue test', 'Rule that TR moves with P when demand is inelastic, opposite P when elastic, and peaks at unit elasticity.'],
        ['midpoint formula', 'Elasticity calculation dividing percentage changes by the average of starting and ending values so results match regardless of direction.'],
      ],
      ['econ-g12-u2-elasticity-total-revenue'],
      [
        P(
          'Pricing Power on Inelastic Necessities vs. Consumer Protection',
          'Comparing Viewpoints',
          'Contrast arguments that pricing power on inelastic goods finances R&D and conservation with consumer-protection concerns.'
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
          '## Measuring Responsiveness with the Midpoint Formula',
          'Economists measure buyer sensitivity via price elasticity of demand (`|E_d| = |%ΔQ_d / %ΔP|`), classifying results as **elastic vs. inelastic vs. unit elastic**, with extremes of **perfectly elastic vs. perfectly inelastic** (horizontal vs. vertical curves). Because standard percent changes differ depending on whether price rises or falls, economists use the **midpoint formula**, dividing changes by the average of old and new values.',
          '## Worked Example and the Total Revenue Test',
          'Suppose concert ticket prices rise from \$8 to \$10 (`ΔP / avg P = 2 / 9 ≈ 22.2%`) and attendance drops from 120 to 80 (`ΔQ / avg Q = -40 / 100 = -40%`). Then `|E_d| = 40% / 22.2% = 1.80`, indicating elastic demand. Checking **total revenue** via the **total revenue test** (`TR = P × Q`): at \$8, `TR = $960`; at \$10, `TR = $800`. Because demand is elastic (`|E_d| > 1`), raising price *reduced* total revenue. By contrast, when **substitutes & necessity** make demand inelastic (such as insulin), raising price increases total revenue.',
          '> **Competing Viewpoints.** Defenders of market pricing argue that high revenue on inelastic innovations—like breakthrough pharmaceuticals—rewards risky R&D and encourages conservation on scarce utilities. Consumer advocates counter that unchecked pricing on life-saving necessities exploits captive buyers who have zero substitutes.',
          '## Business and Tax Strategy',
          'Businesses use elasticity to target discounts toward elastic customers while cities rely on inelastic goods like fuel and tobacco for predictable tax revenue.',
          '## Elasticity Along a Linear Demand Curve',
          'Even along a straight-line demand curve with constant slope, elasticity varies continuously from top to bottom. At high prices and low quantities near the upper intercept, a `$1` price cut represents a small percentage drop in price but a large percentage jump in quantity, making demand elastic (`|E_d| > 1`). Near the midpoint, percentage changes balance (`|E_d| = 1`), maximizing total revenue. Below the midpoint, at low prices and high quantities, demand becomes inelastic (`|E_d| < 1`), so further price cuts shrink total revenue—explaining why firms rarely slash prices all the way down into the inelastic zone. Moreover, time horizon strongly shapes demand elasticity: when gasoline prices jump overnight, commuters have few immediate alternatives and buy nearly the same amount, whereas over several years drivers purchase hybrid vehicles, move closer to transit, or carpool, making long-run demand substantially more elastic. Recognizing both the midpoint formula and the Total Revenue Test gives students a practical toolkit for analyzing pricing decisions. Whenever a firm considers raising ticket prices, subscription fees, or retail markups, estimating whether buyers sit in the elastic or inelastic zone determines whether revenues rise or fall, making elasticity essential for pricing and tax policy across both competitive and regulated industries nationwide.'
        ]
      }
    ),
    S(
      'Supply, Income & Cross-Price Elasticity',
      [
        'Price elasticity of supply (E_s = %ΔQ_s / %ΔP) rises with greater short-run vs. long-run flexibility.',
        'Income elasticity (E_I = %ΔQ_d / %ΔI) is positive for normal goods and negative for inferior goods.',
        'Cross-price elasticity (E_xy = %ΔQ_x / %ΔP_y) is positive for substitutes and negative for complements.',
        'Time horizons and capacity constraints determine whether supply shocks trigger lasting shortages or rapid expansion.',
      ],
      [
        ['price elasticity of supply', 'Percentage change in quantity supplied divided by percentage change in price (E_s = %ΔQ_s / %ΔP).'],
        ['short-run vs. long-run flexibility', 'Supply is inelastic in the short run due to fixed plants, becoming much more elastic in the long run as firms expand capacity.'],
        ['income elasticity (normal vs. inferior)', 'Measures %ΔQ_d / %ΔI: positive for normal goods (E_I > 0) and negative for inferior goods (E_I < 0).'],
        ['cross-price elasticity (substitutes vs. complements)', 'Measures %ΔQ_x / %ΔP_y: positive for substitutes (E_xy > 0) and negative for complements (E_xy < 0).'],
        ['time horizon', 'Length of time producers and consumers have to adjust behavior after a price change, raising elasticity over time.'],
        ['capacity constraints', 'Short-run physical limits on factories, skilled labor, or land that keep E_s low until new investment arrives.'],
      ],
      [],
      [
        P(
          'Short-Run Supply Inelasticity vs. Long-Run Expansion',
          'Comparing Viewpoints',
          'Contrast short-run price spikes in housing and energy with long-run supply expansion once new capacity is built.'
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
          '**Price elasticity of supply** (`E_s = %ΔQ_s / %ΔP`) measures how aggressively producers expand output when prices climb. The decisive determinant is **short-run vs. long-run flexibility**: over a weekend, apartment or semiconductor supply is nearly fixed (inelastic), whereas over several years builders construct new complexes and chipmakers open new fabs, making long-run supply highly elastic.',
          '## Income and Cross-Price Elasticities',
          'Unlike price elasticity of demand (where absolute value is standard), *signs* matter critically for income and cross-price elasticities. **Income elasticity (normal vs. inferior)** (`E_I = %ΔQ_d / %ΔI`) is positive for normal goods—if a 10 percent income rise boosts restaurant dining by 15 percent, `E_I = +1.5`—and negative for inferior goods like bus passes or budget ramen (`E_I < 0`). Meanwhile, **cross-price elasticity (substitutes vs. complements)** (`E_xy = %ΔQ_x / %ΔP_y`) is positive for substitutes (higher butter prices raise margarine sales, `E_xy > 0`) and negative for complements (higher printer-ink prices reduce printer demand, `E_xy < 0`).',
          '> **Competing Viewpoints.** Housing advocates point out that inelastic short-run supply lets sudden population inflows drive painful rent spikes long before builders finish projects. Market economists counter that higher rents signal developers to build more units in the long run, whereas capping rents freezes supply permanently.',
          '## Forecasting Market Shifts',
          'Businesses rely on income and cross-price coefficients to anticipate how recessions or competitor price cuts will reshape demand across product lines.',
          '## Worked Example: Computing Income and Cross-Price Coefficients',
          'Suppose median household income rises by 8 percent during an economic expansion, causing restaurant sales to climb 12 percent while generic canned-soup sales fall 4 percent. Using `E_I = %ΔQ_d / %ΔI`, restaurant meals have `E_I = +12% / +8% = +1.5` (a normal luxury good), whereas canned soup has `E_I = -4% / +8% = -0.5` (an inferior good). Meanwhile, if a 10 percent drop in streaming-bundle price boosts smart-TV sales by 6 percent, `E_xy = +6% / -10% = -0.6`, confirming that streaming bundles and smart TVs are complements whose demand moves together. Together, price elasticity of supply, income elasticity, and cross-price elasticity give firms and policymakers a complete map of market responsiveness. Whether predicting how a recession will shift shoppers from sit-down restaurants to discount grocers, or estimating how quickly solar manufacturers can expand output when subsidies raise prices, retaining exact elasticity signs and comparing short-run versus long-run flexibility prevents costly forecasting errors across industries. In practice, manufacturers, city planners, and tax agencies all depend on supply, income, and cross-price elasticities to anticipate how growth, recessions, and rival prices reshape markets across industries, helping businesses plan production and helping cities evaluate local housing and transit policies with clear empirical expectations over both short and long time horizons.'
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
      'persistent shortages vs. surpluses',
      'black markets',
      'excise tax',
      'tax incidence',
      'tariff',
      'import quota',
    ],
    timelineOrder: [
      'Identify competitive equilibrium (P*, Q*) where consumer plus producer surplus is maximized',
      'Apply a binding price control, excise tax, or tariff that alters the market price',
      'Measure the drop in quantity traded below Q* and resulting deadweight loss triangle',
      'Compare consumer vs. producer tax incidence or domestic winners vs. losers',
    ],
    visualAnalysis: [
      'Using the Binding Price Controls and Excise Tax Wedge graphs, explain why a binding ceiling creates a shortage and DWL while an excise tax places a larger burden on the more inelastic side of the market.',
    ],
    checkUnderstanding: [
      'Why is a price ceiling above P* non-binding, whereas a price ceiling below P* creates persistent shortages, black markets, and deadweight loss?',
      'If a $2 per-unit excise tax shrinks quantity traded from 100 to 80 units, calculate total tax revenue and deadweight loss.',
      'How do domestic consumers, domestic producers, and government revenue fare under a tariff versus an import quota?',
    ],
    discussion: [
      'Do the equity benefits of minimum wages and rent control outweigh the efficiency losses shown by deadweight loss triangles?',
      'When should a country accept higher consumer prices from tariffs to protect domestic producers and strategic supply chains?',
    ],
    writingPrompt:
      'Write a comparative paragraph evaluating the economic trade-offs of rent control or minimum wages using consumer surplus, producer surplus, shortages/surpluses, and deadweight loss.',
  }),
  [
    S(
      'Consumer/Producer Surplus & Price Controls',
      [
        'Consumer surplus and producer surplus are maximized at market equilibrium (P*, Q*).',
        'Only binding vs. non-binding controls—ceilings below P* and floors above P*—distort market outcomes.',
        'Binding controls create persistent shortages vs. surpluses, black markets, and deadweight loss.',
        'Minimum wage and rent control debates weigh immediate equity goals against reduced quantity and efficiency loss.',
      ],
      [
        ['consumer surplus', 'Area below Demand and above price P*, calculated as CS = 0.5 × base × height.'],
        ['producer surplus', 'Area above Supply and below price P*, calculated as PS = 0.5 × base × height.'],
        ['deadweight loss', 'Lost total surplus from mutually beneficial trades prevented by intervention (DWL = 0.5 × base × height).'],
        ['price ceiling', 'Legal maximum price, binding only when set below equilibrium P*.'],
        ['price floor', 'Legal minimum price, binding only when set above equilibrium P*.'],
        ['minimum wage', 'Price floor in labor markets setting a legal minimum hourly wage.'],
        ['rent control', 'Price ceiling capping residential apartment rents below market-clearing levels.'],
        ['binding vs. non-binding controls', 'A control is binding only when it prevents the market from reaching P* (ceiling < P* or floor > P*).'],
        ['persistent shortages vs. surpluses', 'Chronic excess demand under binding ceilings versus chronic excess supply under binding floors.'],
        ['black markets', 'Illegal underground markets emerging when binding price ceilings create severe shortages.'],
      ],
      ['econ-g12-u2-price-controls-cs-ps'],
      [
        P(
          'Affordability & Living Wages vs. Shortages & Deadweight Loss',
          'Comparing Viewpoints',
          'Contrast equity goals of rent control and minimum wages against reduced housing supply, unemployment risks, and deadweight loss.'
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
          '## Measuring Welfare: CS, PS, and Deadweight Loss',
          'At competitive equilibrium, **consumer surplus** (`CS = 0.5 × base × height`) and **producer surplus** (`PS = 0.5 × base × height`) together reach their maximum possible sum. Any policy that prevents trades between `Q_restricted` and `Q*` creates **deadweight loss** (`DWL = 0.5 × base × height`)—value destroyed rather than transferred.',
          '## Binding vs. Non-Binding Price Controls',
          'Only **binding vs. non-binding controls** alter market outcomes: a **price ceiling** above `P*` or a **price floor** below `P*` is non-binding and leaves equilibrium untouched. By contrast, a binding ceiling below `P*`—like **rent control**—triggers **persistent shortages vs. surpluses** (`Q_d > Q_s`), deteriorating maintenance, and **black markets** (such as illegal key-money fees). A binding floor above `P*`—like a **minimum wage** set well above market clearing pay—raises wages for employed workers while creating a labor surplus if firms hire fewer workers.',
          '> **Competing Viewpoints.** Supporters argue that rent control prevents sudden displacement of working-class tenants and that living wages lift families out of poverty while boosting morale. Critics counter that caps shrink housing supply and create deadweight loss, while high wage floors can reduce youth hiring—urging targeted vouchers or wage subsidies instead.',
          '## Worked Example: Area Math',
          'If equilibrium `P* = $10` at `Q* = 100` (with Demand intercept `$20` and Supply intercept `$0`), `CS = 0.5 × 100 × 10 = $500` and `PS = 0.5 × 100 × 10 = $500`. A binding ceiling at `$6` shrinks quantity supplied to `60`, creating a `40`-unit drop and `DWL = 0.5 × 40 × (14 - 6) = $160` in lost welfare.',
          '## Comparing Non-Binding Controls and Alternative Policies',
          'By contrast, if a city sets a price ceiling of `$14` when `P* = $10`, the ceiling is non-binding and equilibrium stays at `($10, 100)` with zero deadweight loss. Similarly, a `$7` minimum wage where market wages already clear at `$15` has no direct market effect. When policymakers want to help low-income renters or workers without creating shortages or surpluses, economists often highlight targeted housing vouchers or earned-income tax credits, which boost purchasing power directly while preserving price signals at `Q*`. Ultimately, comparing consumer surplus, producer surplus, and deadweight loss across alternative policies equips citizens to evaluate whether a proposed law achieves fairness efficiently or creates unintended side effects—such as deteriorating apartment quality, long waitlists, or reduced hiring—that fall hardest on the very households the policy aimed to help, turning abstract welfare geometry into practical tools for evaluating housing and labor laws while comparing price controls against targeted subsidies or vouchers. By tracking consumer surplus, producer surplus, and deadweight loss triangles visually and numerically, students can separate well-meaning policy intentions from actual market consequences across housing, labor, and agricultural markets.'
        ]
      }
    ),
    S(
      'Excise Taxes, Subsidies & International Trade',
      [
        'An excise tax creates a price wedge yielding Tax Revenue = (Tax) × Q_after_tax alongside a deadweight loss of a tax.',
        'Tax incidence falls more heavily on whichever side of the market—buyers or sellers—is more price inelastic.',
        'A subsidy lowers costs and expands output beyond Q*, creating a different DWL from overproduction.',
        'A tariff or import quota raises domestic prices above the world price, creating distinct domestic winners vs. losers.',
      ],
      [
        ['excise tax', 'Per-unit tax imposed on specific goods such as fuel, alcohol, or tobacco.'],
        ['subsidy', 'Per-unit government payment lowering production costs to expand output or consumption.'],
        ['tariff', 'Tax on imported goods raising domestic prices above the world price.'],
        ['import quota', 'Physical cap limiting the maximum quantity of an imported good.'],
        ['world price', 'Global market price of a traded good.'],
        ['tax incidence', 'Distribution of a tax\'s actual economic burden between buyers (higher P_c) and sellers (lower P_p).'],
        ['deadweight loss of a tax', 'Lost total surplus from mutually beneficial trades eliminated by an excise tax wedge.'],
        ['domestic winners vs. losers', 'Under tariffs/quotas, domestic producers gain surplus while domestic consumers pay higher prices; total national surplus falls.'],
      ],
      ['econ-g12-u2-excise-tax-incidence'],
      [
        P(
          'Supporting Domestic Industries vs. Higher Consumer Prices',
          'Comparing Viewpoints',
          'Contrast arguments for tariffs and subsidies to protect domestic jobs and security against consumer costs and deadweight loss.'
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
          '## Excise Taxes, Incidence, and Deadweight Loss',
          'An **excise tax** shifts supply vertically by the tax amount, driving a wedge between the higher buyer price (`P_c`) and lower seller price (`P_p`). Even if collected from sellers, **tax incidence** depends on relative elasticity: whichever side is more inelastic bears the larger share of the tax burden. Suppose a `$2` per-unit tax reduces sales from `100` to `80` units, raising `P_c` from `$10` to `$11.50` and lowering `P_p` to `$9.50`. Consumers bear `$1.50` per unit (`$120`), sellers bear `$0.50` (`$40`), government collects `$2 × 80 = $160` in tax revenue, and the **deadweight loss of a tax** equals `0.5 × 20 × $2 = $20`.',
          '## Subsidies and Trade Interventions',
          'Conversely, a **subsidy** lowers firm costs and expands output beyond `Q*`, boosting consumer and producer surplus at taxpayer cost. In international trade, when the **world price** is below the domestic price, free trade expands consumer surplus. Imposing a **tariff** or **import quota** pushes domestic prices upward, creating **domestic winners vs. losers**: local producers gain surplus and governments collect tariff revenue (whereas quotas hand "quota rents" to import license holders), while consumers pay more and DWL emerges.',
          '> **Competing Viewpoints.** Proponents of tariffs and subsidies argue that shielding domestic steel, green tech, or semiconductors protects regional jobs and national security. Critics counter that protectionism raises family living costs, triggers foreign retaliation, and destroys net national surplus.',
          '## Policy Evaluation',
          'Tracking tax incidence boxes and DWL triangles shows why policymakers weigh both revenue needs and efficiency costs before taxing or restricting markets.',
          '## Worked Comparison: Tariff vs. Import Quota',
          'Suppose domestic equilibrium for steel sits at `$800` per ton, while the **world price** is `$500`. At `$500`, domestic mills supply 20 tons and domestic buyers purchase 100 tons, importing 80 tons. If Congress imposes a `$100` per-ton **tariff**, domestic price rises to `$600`, domestic mills expand to 35 tons, imports shrink to 50 tons, and the treasury collects `$100 × 50 = $5,000` in tariff revenue alongside two small DWL triangles. If instead Congress imposes a 50-ton **import quota**, prices still rise to `$600`, but the `$5,000` windfall goes as quota rent to import-license holders rather than taxpayers. Likewise, when governments levy domestic excise taxes on gasoline, soda, or hotel rooms, comparing the buyer price increase against the seller net price drop reveals who truly bears the tax burden. Because the more inelastic side of the market cannot easily walk away, relative elasticity—not who writes the check to the government—always determines actual tax incidence and total deadweight loss across every taxed or regulated market, giving citizens a clear framework for evaluating gasoline taxes, subsidies, and international trade barriers, clarifying both who bears the burden and how much total surplus is lost.'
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
