// u2-standard.mjs — Unit 2: Supply, Demand & Market Equilibrium [Standard Track]
import { S, C, R, P, F } from './authoring.mjs';

const ch3 = C(
  'Demand, Supply & Market Equilibrium',
  'How do buyers and sellers interact to set market prices, and what happens to equilibrium price and quantity when supply, demand, or both shift at once?',
  R({
    vocabCheck: [
      'law of demand',
      'law of supply',
      'change in quantity demanded vs. change in demand',
      'substitutes',
      'complements',
      'market equilibrium',
      'surplus',
      'shortage',
    ],
    checkUnderstanding: [
      'What is the difference between a change in quantity demanded along a curve and a shift of the entire demand curve?',
      'How do changes in input costs or the prices of substitutes and complements affect market equilibrium?',
      'Why do prices tend to fall during a surplus and rise during a shortage?',
    ],
    discussion: [
      'When a hurricane or supply shock creates a sudden shortage, should prices be allowed to rise to signal more supply, or capped to keep essentials affordable?',
    ],
  }),
  [
    S(
      'Demand, Supply & Non-Price Shifters',
      [
        'The law of demand states that price and quantity demanded move in opposite directions, while the law of supply states that price and quantity supplied move together.',
        'A price change causes movement along a curve, whereas non-price determinants shift the entire demand or supply curve.',
        'Substitutes, complements, normal vs. inferior goods, and input costs regularly shift real-world markets.',
      ],
      [
        ['law of demand', 'Inverse relationship between a good\'s price and the quantity buyers are willing and able to purchase, *ceteris paribus*.'],
        ['law of supply', 'Direct relationship between a good\'s price and the quantity sellers are willing and able to produce, *ceteris paribus*.'],
        ['change in quantity demanded vs. change in demand', 'A price change moves buyers along a fixed demand curve (quantity demanded); a non-price shifter moves the entire curve (demand).'],
        ['substitutes', 'Goods that replace each other, so a price hike in one raises demand for the other (e.g., coffee and tea).'],
        ['complements', 'Goods used together, so a price hike in one lowers demand for the other (e.g., printers and ink).'],
        ['normal vs. inferior goods', 'Normal goods see higher demand as income rises; inferior goods see lower demand as income rises.'],
        ['input costs', 'Prices of raw materials, wages, and energy paid by producers, which shift supply when they rise or fall.'],
      ],
      ['econ-g12-u2-supply-demand-shifts'],
      [
        P(
          'Flexible Price Signals vs. Sticky Prices',
          'Comparing Viewpoints',
          'Compare arguments that flexible price signals coordinate millions of buyers and sellers efficiently with observations that sticky wages and prices slow adjustments.'
        ),
      ],
      {
        formulas: [],
        paragraphs: [
          'Markets bring buyers and sellers together through prices. Under the *law of demand* (**law of demand**), when the price of a good rises—holding other factors constant (*ceteris paribus*)—consumers buy less; when price falls, they buy more. Conversely, under the *law of supply* (**law of supply**), higher prices encourage firms to produce and sell larger quantities because higher revenue helps cover production costs and boosts profit margins.',
          'Economists draw a sharp distinction between **change in quantity demanded vs. change in demand**. A change in the good\'s own price moves buyers along an existing curve, changing quantity demanded. By contrast, non-price factors shift the entire demand curve left or right. For example, higher prices for **substitutes** (like tea when coffee prices jump) raise demand for coffee, whereas higher prices for **complements** (like game consoles and controllers) reduce demand for both. Rising household income increases demand for **normal vs. inferior goods** differently—boosting restaurant meals (normal) while reducing instant-noodle purchases (inferior).',
          'Supply curves shift when production conditions change rather than the product\'s own price. Higher **input costs**—such as pricier steel, electricity, or worker wages—shift supply left, whereas new automation or lower shipping costs shift supply right. In competing viewpoints, market advocates highlight how flexible price signals coordinate millions of independent decisions automatically without central planners, while critics note that real-world prices and wages are often "sticky" due to contracts and menus, slowing market adjustments.',
          'Understanding what moves *along* a curve versus what *shifts* a curve prevents common errors when analyzing news about oil prices, grocery inflation, or housing demand across local and national markets. Recognizing how substitutes, complements, and input costs interact prepares consumers and businesses to anticipate price changes before they hit store shelves.'
        ]
      }
    ),
    S(
      'Equilibrium, Surplus, Shortage & Double Shifts',
      [
        'Market equilibrium occurs where quantity demanded equals quantity supplied (Q_d = Q_s), clearing the market.',
        'Prices above equilibrium create a surplus that pushes prices down, while prices below equilibrium create a shortage that pushes prices up.',
        'Shifting demand or supply predicts clear changes in equilibrium price & quantity.',
      ],
      [
        ['market equilibrium', 'State where buyers\' quantity demanded equals sellers\' quantity supplied (Q_d = Q_s) with no pressure for price to change.'],
        ['equilibrium price & quantity', 'The market-clearing price (P*) and quantity (Q*) where the demand and supply curves intersect.'],
        ['surplus', 'Excess supply occurring when price sits above equilibrium, leaving unsold goods that push prices downward.'],
        ['shortage', 'Excess demand occurring when price sits below equilibrium, leaving empty shelves that bid prices upward.'],
      ],
      ['econ-g12-u2-supply-demand-shifts'],
      [
        P(
          'Self-Correcting Markets vs. Emergency Price Spikes',
          'Comparing Viewpoints',
          'Compare arguments that rising prices eliminate shortages by attracting new supply with concerns over price gouging during emergencies.'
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
          'Where demand and supply intersect, buyers and sellers reach **market equilibrium**, establishing the **equilibrium price & quantity** (`Q_d = Q_s`). At this market-clearing price, every consumer willing to pay `P*` finds a product, and every producer willing to sell at `P*` finds a buyer, leaving neither unsold inventory nor frustrated shoppers waiting in line.',
          'When market prices stray from equilibrium, automatic pressures push them back. If a store prices winter coats too high above `P*`, sellers face a **surplus** (`Q_s > Q_d`) as racks fill with unsold merchandise, prompting discounts until excess inventory clears. Conversely, if concert tickets or apartments are priced below `P*`, buyers create a **shortage** (`Q_d > Q_s`), bidding prices upward until quantity demanded falls and quantity supplied rises back to equilibrium.',
          'When non-price shifters move either curve, `P*` and `Q*` adjust predictably: higher demand raises both price and quantity, while higher supply lowers price and raises quantity. In competing viewpoints, market defenders argue that letting prices rise during shortages—such as storm-related generator demand—signals suppliers to rush extra inventory into hard-hit areas quickly. Critics counter that sharp emergency price spikes price out lower-income families from food, fuel, or shelter, defending temporary anti-gouging laws.',
          'Tracking how surpluses, shortages, and curve shifts move `P*` and `Q*` equips citizens to interpret everyday price swings—from seasonal airline fares to agricultural harvests and semiconductor bottlenecks. When both demand and supply shift at once, one variable—price or quantity—moves predictably while the other depends on which curve shifted farther, reminding observers to examine both sides of the market carefully before drawing conclusions about prices, shortages, or future inventory levels across industries, local retail shops, and national commodity exchanges throughout the year.'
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
      'total revenue',
      'substitutes & necessity',
      'price elasticity of supply',
      'short-run vs. long-run flexibility',
    ],
    checkUnderstanding: [
      'Why does raising price increase total revenue when demand is inelastic but decrease total revenue when demand is elastic?',
      'What makes a good like insulin inelastic in demand while a specific brand of soda is elastic?',
      'Why is price elasticity of supply usually much more elastic in the long run than in the immediate short run?',
    ],
    discussion: [
      'When firms sell life-saving medicines or utilities with highly inelastic demand, should governments regulate prices or let market pricing fund innovation?',
    ],
  }),
  [
    S(
      'Price Elasticity of Demand & Total Revenue',
      [
        'Price elasticity of demand measures how sensitively quantity demanded responds to a percentage change in price.',
        'Demand is elastic when |E_d| > 1, inelastic when |E_d| < 1, and unit elastic when |E_d| = 1.',
        'Total revenue (TR = P × Q) moves in the same direction as price when demand is inelastic and in the opposite direction when demand is elastic.',
      ],
      [
        ['elastic vs. inelastic vs. unit elastic', 'Elastic demand responds strongly to price (|E_d| > 1), inelastic responds weakly (|E_d| < 1), and unit elastic changes proportionally (|E_d| = 1).'],
        ['total revenue', 'Total dollars received by sellers from sales, calculated as Price multiplied by Quantity (TR = P × Q).'],
        ['substitutes & necessity', 'Key demand-elasticity determinants: goods with close substitutes and luxury status are elastic; necessities with few substitutes are inelastic.'],
        ['determinants of elasticity', 'Factors shaping price sensitivity, including available substitutes, necessity vs. luxury, share of budget, and adjustment time.'],
      ],
      ['econ-g12-u2-elasticity-total-revenue'],
      [
        P(
          'Pricing Power on Inelastic Necessities vs. Consumer Protection',
          'Comparing Viewpoints',
          'Compare arguments that higher prices on inelastic goods fund research and signal conservation with consumer-protection concerns over affordability.'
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
            'form-econ-4-1-tr',
            'Total Revenue Test',
            'TR = P × Q',
            '\\text{TR} = P \\times Q',
            'TR = total revenue, P = price per unit, Q = quantity sold'
          )
        ],
        paragraphs: [
          'Knowing that higher prices reduce quantity demanded is only half the story; businesses and policymakers also need to know *how much* quantity changes. Price elasticity of demand (`|E_d| = |%ΔQ_d / %ΔP|`) measures buyer responsiveness. Economists classify demand into **elastic vs. inelastic vs. unit elastic**: when a 10 percent price hike cuts purchases by 25 percent (`|E_d| = 2.5`), demand is elastic; when it cuts purchases by only 3 percent (`|E_d| = 0.3`), demand is inelastic; and when both change by 10 percent (`|E_d| = 1`), demand is unit elastic.',
          'Several **determinants of elasticity** explain why products differ. Most importantly, **substitutes & necessity** drive buyer flexibility: restaurant meals or specific sneaker brands have many close substitutes and behave elastically, whereas insulin, electricity, and gasoline are daily necessities with few immediate substitutes and behave inelastically. Goods that take up a tiny share of a household\'s budget, like table salt, also tend to be inelastic.',
          'Elasticity directly controls **total revenue** (`TR = P × Q`). When demand is inelastic, raising price increases total revenue because buyers barely cut back; when demand is elastic, raising price *lowers* total revenue because lost sales outweigh the higher price. In competing viewpoints, firms selling patented medicines or essential utilities argue that revenue from inelastic demand funds expensive research and grid upgrades, while consumer advocates warn that unchecked pricing power burdens families who cannot walk away.',
          'Understanding elasticity helps explain why coffee shops offer coupons (targeting elastic bargain hunters) while states tax cigarettes heavily without losing much sales volume. By comparing percentage changes in quantity against percentage changes in price, businesses can forecast whether a discount or price increase will grow or shrink total revenue for a specific product.'
        ]
      }
    ),
    S(
      'Supply, Income & Cross-Price Elasticity',
      [
        'Price elasticity of supply measures how quickly producers can increase output when market prices rise.',
        'Short-run vs. long-run flexibility explains why supply is often inelastic immediately but becomes much more elastic over time.',
        'Income and cross-price elasticities help firms forecast how recessions or rival price cuts affect sales.',
      ],
      [
        ['price elasticity of supply', 'Responsiveness of quantity supplied to a percentage change in price (E_s = %ΔQ_s / %ΔP).'],
        ['short-run vs. long-run flexibility', 'Producers face fixed factories and capacity in the short run (inelastic supply) but can build new plants over the long run (elastic supply).'],
        ['time horizon', 'Length of time producers have to adjust inputs and facilities in response to a price change.'],
        ['capacity constraints', 'Physical limits on factories, skilled labor, or farmland that make immediate supply expansion difficult.'],
      ],
      [],
      [
        P(
          'Short-Run Supply Inelasticity vs. Long-Run Expansion',
          'Comparing Viewpoints',
          'Compare short-run housing and energy price spikes caused by tight capacity with long-run supply expansion when builders and producers respond.'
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
          )
        ],
        paragraphs: [
          'Just as buyers vary in sensitivity to price, sellers vary in how easily they can expand production when prices climb. Economists measure this using **price elasticity of supply** (`E_s = %ΔQ_s / %ΔP`). When concert tickets sell out at a 20,000-seat arena, extra seats cannot be built overnight, making immediate supply nearly vertical and highly inelastic. By contrast, software companies or t-shirt printers with spare machinery can boost output rapidly when prices rise.',
          'The biggest driver of supply elasticity is **short-run vs. long-run flexibility**. In the immediate short run, **capacity constraints**—fixed farmland, factory space, and specialized equipment—prevent businesses from scaling up quickly. Over a longer **time horizon**, however, firms can construct new warehouses, train workers, and adopt faster machinery, making long-run supply substantially more elastic.',
          'In competing viewpoints, housing and energy analysts note that when urban demand surges suddenly, inelastic short-run supply sends rents or fuel prices soaring before new construction arrives—leading some leaders to call for temporary relief, while market economists emphasize that higher prices provide the exact profit incentive needed to finance long-run supply expansion. Economists also track how rising incomes shift demand for normal versus inferior goods and how rival price cuts affect related products.',
          'Recognizing the difference between short-run bottlenecks and long-run adjustment explains why temporary price spikes often cool once new factories, crops, or apartments finally come online. Over time, flexible supply allows markets to absorb rising demand at more stable prices, whereas rigid zoning or permitting limits can keep supply inelastic for years and prolong affordability pressures for local households and growing businesses alike, especially when population growth outpaces new construction permits, zoning approvals, and material deliveries across growing cities.'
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
      'price ceiling',
      'price floor',
      'excise tax',
      'tariff',
    ],
    checkUnderstanding: [
      'What do consumer surplus, producer surplus, and deadweight loss measure on a supply-and-demand graph?',
      'Why does a binding price ceiling (like rent control) create a shortage, whereas a binding price floor (like minimum wage) creates a surplus?',
      'How do excise taxes, subsidies, tariffs, and import quotas change market prices and quantities?',
    ],
    discussion: [
      'Should cities use rent control to keep apartments affordable for current tenants, or focus on building more housing supply to lower equilibrium rents?',
    ],
  }),
  [
    S(
      'Consumer/Producer Surplus & Price Controls',
      [
        'Consumer surplus measures the extra value buyers receive above market price, while producer surplus measures sellers\' net gain above marginal cost.',
        'At market equilibrium, total surplus is maximized; policies that block mutually beneficial trades create deadweight loss.',
        'A binding price ceiling (such as rent control) causes shortages, while a binding price floor (such as minimum wage) can create surpluses.',
      ],
      [
        ['consumer surplus', 'Difference between the maximum price a buyer is willing to pay and the actual market price paid (CS = 0.5 × base × height).'],
        ['producer surplus', 'Difference between the market price a seller receives and the minimum price (marginal cost) needed to supply the unit.'],
        ['deadweight loss', 'Lost total surplus from mutually beneficial trades that no longer happen due to price controls, taxes, or quotas.'],
        ['price ceiling', 'Legal maximum price sellers may charge for a good or service, which is binding when set below equilibrium.'],
        ['price floor', 'Legal minimum price buyers must pay for a good or service, which is binding when set above equilibrium.'],
        ['minimum wage', 'Legally mandated lowest hourly wage employers may pay workers, functioning as a price floor in labor markets.'],
        ['rent control', 'Local price ceiling capping how much landlords may charge tenants for apartments.'],
      ],
      ['econ-g12-u2-price-controls-cs-ps'],
      [
        P(
          'Goals of Rent Control & Minimum Wages vs. Market Trade-Offs',
          'Comparing Viewpoints',
          'Compare equity goals of protecting tenants and raising worker pay against trade-offs including housing shortages, fewer entry-level jobs, and deadweight loss.'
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
          'Competitive equilibrium maximizes total economic welfare. **Consumer surplus** is the benefit buyers enjoy when they pay less than their maximum willingness to pay, while **producer surplus** is the extra gain sellers earn above their production costs. Because every trade up to `Q*` creates value for both sides, blocking trades below `Q*` shrinks total welfare and creates **deadweight loss**—lost gains that neither consumers nor producers capture.',
          'Governments sometimes intervene with price controls to help vulnerable groups. A **price ceiling** sets a legal maximum price; when set below equilibrium, as with **rent control**, it creates persistent housing shortages because more families want apartments at the capped rent while landlords convert units or cut maintenance. Conversely, a **price floor** sets a legal minimum price; when set above equilibrium, as with a **minimum wage** above market clearing pay, it raises pay for employed workers while potentially creating a labor surplus if firms hire fewer entry-level workers.',
          'In competing viewpoints, supporters of rent control and higher minimum wages argue that families cannot wait years for market supply to adjust and deserve immediate protection against eviction and poverty wages. Critics counter that price ceilings discourage new apartment construction and trigger long waitlists, while high wage floors can accelerate automation and reduce teen or entry-level job openings.',
          'Measuring consumer surplus, producer surplus, and deadweight loss gives policymakers a clear lens for comparing price controls against alternatives like housing vouchers or earned-income tax credits. Even well-intentioned price caps alter incentives for buyers and sellers, making it essential to weigh immediate relief for some households against reduced supply, longer waitlists, and lost trades across the broader market over time, helping communities compare costs and benefits fairly.'
        ]
      }
    ),
    S(
      'Excise Taxes, Subsidies & International Trade',
      [
        'An excise tax raises buyer prices, lowers seller net prices, generates government tax revenue, and creates deadweight loss.',
        'A subsidy lowers costs to encourage more production and consumption, though it requires taxpayer funding.',
        'Opening to trade at a lower world price expands consumer surplus, whereas a tariff or import quota raises domestic prices to protect local producers.',
      ],
      [
        ['excise tax', 'Per-unit tax levied on the sale of a specific good—such as gasoline, cigarettes, or airline tickets.'],
        ['subsidy', 'Government payment per unit to producers or buyers to lower costs and encourage greater output or consumption.'],
        ['tariff', 'Tax placed on imported goods, raising domestic prices to protect local producers and collect government revenue.'],
        ['import quota', 'Legal limit on the physical quantity of a foreign good allowed into a country.'],
        ['world price', 'Prevailing international market price of a good determined by global supply and demand.'],
      ],
      ['econ-g12-u2-excise-tax-incidence'],
      [
        P(
          'Tariffs & Subsidies for Domestic Industry vs. Consumer Costs',
          'Comparing Viewpoints',
          'Compare arguments for shielding domestic manufacturing and strategic goods through tariffs and subsidies against higher consumer prices and deadweight loss.'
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
          'Governments also reshape markets through taxes and payments. An **excise tax**—a per-unit tax on goods like gasoline or tobacco—drives a wedge between the higher price buyers pay and the lower net price sellers keep. That wedge shrinks quantity traded, raises government tax revenue (`Tax × Q_after_tax`), and leaves behind deadweight loss. By contrast, a **subsidy** pays producers or buyers per unit—such as solar-panel credits or farm support—expanding output beyond equilibrium at taxpayer expense.',
          'International trade follows similar surplus mechanics. When a country opens to trade and the **world price** sits below the domestic price, domestic consumers buy more at lower prices, expanding consumer surplus even though domestic producers sell less. To shield local firms, governments sometimes impose a **tariff** (a tax on imports) or an **import quota** (a strict cap on imported units), both of which push domestic prices back up and reduce total imports.',
          'In competing viewpoints, supporters of tariffs and domestic subsidies argue that strategic industries—from steel and electric vehicles to semiconductors—deserve protection to preserve domestic manufacturing jobs and national security. Critics counter that tariffs act as a hidden tax on families and downstream businesses, invite foreign retaliation against domestic exporters, and create deadweight loss.',
          'Evaluating excise taxes, subsidies, and trade barriers through surplus and deadweight loss clarifies exactly who gains, who pays, and what trade-offs each policy creates. Whether a city debates a fuel tax or Congress debates new import tariffs, tracking consumer prices, domestic production, government revenue, and lost trades helps citizens weigh economic efficiency alongside equity and national priorities when evaluating tax bills, agricultural subsidies, or international trade agreements that affect household budgets and domestic jobs.'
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
