// u1-standard.mjs — Unit 1: Basic Economic Concepts [Standard Track]
import { S, C, R, P, F } from './authoring.mjs';

const ch1 = C(
  'Scarcity, Economic Systems & the PPC',
  'How does scarcity force individuals and societies to make trade-offs, and how does the Production Possibilities Curve visualize efficiency, opportunity cost, and growth?',
  R({
    vocabCheck: [
      'scarcity',
      'opportunity cost',
      'factors of production',
      'command vs. market vs. mixed',
      'Production Possibilities Curve (PPC)',
      'efficiency',
    ],
    checkUnderstanding: [
      'Why does scarcity force every household, business, and government to face trade-offs and opportunity costs?',
      'How do command, market, and mixed economies answer what, how, and for whom to produce?',
      'On a Production Possibilities Curve, what do points on, inside, and outside the curve represent, and what causes an outward shift?',
    ],
    discussion: [
      'Why do almost all modern nations operate mixed economies rather than pure command or pure laissez-faire market systems?',
    ],
  }),
  [
    S(
      'Scarcity, Factors of Production & Economic Systems',
      [
        'Scarcity exists because human wants are unlimited while productive resources are finite.',
        'Every choice creates trade-offs, and the next-best alternative forgone is the opportunity cost.',
        'Societies combine four factors of production—land, labor, capital, and entrepreneurship—using command, market, or mixed systems.',
      ],
      [
        ['scarcity', 'Fundamental economic condition in which unlimited human wants exceed limited productive resources.'],
        ['trade-offs', 'All alternatives given up whenever a person, business, or society chooses one option over others.'],
        ['opportunity cost', 'The value of the next-best alternative forgone when making a decision.'],
        ['factors of production', 'The four productive resources used to make goods and services: land, labor, physical/human capital, and entrepreneurship.'],
        ['command vs. market vs. mixed', 'Three economic systems: command relies on government planning, market relies on private prices, and mixed blends private markets with government oversight.'],
      ],
      ['econ-g12-u1-economic-systems-spectrum'],
      [
        P(
          'Market Invisible Hand vs. Mixed-Economy Safety Nets',
          'Comparing Viewpoints',
          'Compare Adam Smith\'s case for private markets coordinating production with arguments for government regulation and social safety nets in mixed economies.'
        ),
      ],
      {
        formulas: [],
        paragraphs: [
          'Economics begins with a universal constraint: **scarcity**, the condition in which unlimited human wants collide with limited time, money, and natural resources. Because no society can produce everything its citizens desire, scarcity forces constant **trade-offs**—giving up one option to obtain another. Whenever a student chooses an extra hour of work over studying, or a city builds a library instead of a park, the value of the next-best alternative given up is the **opportunity cost** of that choice.',
          'To produce goods and services, every economy relies on four **factors of production**: land (natural resources like timber, oil, and farmland), labor (human effort and skills), capital (tools, factories, machines, and education), and entrepreneurship (risk-taking leaders who organize resources into new businesses). How a nation allocates these scarce inputs defines its economic system along a spectrum of **command vs. market vs. mixed** economies.',
          'In competing viewpoints, pure market advocates—echoing Adam Smith\'s *The Wealth of Nations* (1776)—argue that private property, competition, and flexible prices act like an invisible hand, guiding businesses to supply what consumers want efficiently without central planners. Defenders of mixed and command approaches counter that unregulated markets can generate extreme inequality, pollution, and monopolies, requiring government oversight, public schools, and social safety nets to protect vulnerable families.',
          'In practice, nearly every modern country—including the United States, Germany, and Japan—operates a mixed economy. Understanding scarcity, opportunity cost, and resource allocation helps citizens evaluate everyday debates over minimum wages, public budgets, and market regulation. Whether a community debates funding public transit, lowering business taxes, or protecting local wetlands, every policy choice reflects how scarce factors of production are directed toward competing human wants across households, businesses, and local governments.'
        ]
      }
    ),
    S(
      'The Production Possibilities Curve (PPC) & Growth',
      [
        'The Production Possibilities Curve (PPC) graphs the maximum combinations of two goods an economy can produce with fixed resources and technology.',
        'Points on the curve show efficiency, points inside show inefficiency, and points outside are currently unattainable.',
        'Economic growth shifts the PPC outward when an economy gains more resources, capital, or better technology.',
      ],
      [
        ['Production Possibilities Curve (PPC)', 'Graph illustrating the maximum output combinations of two goods an economy can achieve using all available resources and technology.'],
        ['efficiency', 'Producing on the PPC frontier so no additional unit of one good can be made without giving up another.'],
        ['inefficiency', 'Producing inside the PPC due to unemployed workers, idle factories, or misallocated resources.'],
        ['unattainable', 'Output combinations lying outside the current PPC that cannot be produced without new resources or technology.'],
        ['economic growth', 'Long-run expansion of an economy\'s productive capacity, shown as an outward shift of the PPC.'],
      ],
      ['econ-g12-u1-ppc-curve'],
      [
        P(
          'Capital Investment vs. Immediate Consumer Goods',
          'Comparing Viewpoints',
          'Compare prioritizing capital goods (factories, education, infrastructure) to grow future output against producing consumer goods for immediate well-being.'
        ),
      ],
      {
        formulas: [
          F(
            'form-econ-1-2-oc-output',
            'Opportunity Cost (Output)',
            'OC_X = Give Up (Y) ÷ Gain (X)',
            '\\text{OC}_X = \\dfrac{\\text{Give Up } (Y)}{\\text{Gain } (X)}',
            'OC_X = opportunity cost per unit of good X, Y = units of good Y given up, X = units of good X gained'
          )
        ],
        paragraphs: [
          'Economists visualize scarcity, trade-offs, and opportunity cost using the **Production Possibilities Curve (PPC)**, a model showing the maximum combinations of two goods—such as laptops and wheat—a country can produce when all resources and technology are fully employed. Every point directly along the curve represents productive **efficiency**, meaning the economy cannot produce more laptops without sacrificing wheat. By dividing the units given up by the units gained, citizens can calculate the exact opportunity cost of moving along the curve.',
          'Locations away from the frontier carry clear meanings. Any point inside the curve reflects **inefficiency**, showing that workers are unemployed or factories are sitting idle during a recession. Conversely, any point beyond the curve is **unattainable** with current inputs; no matter how urgently consumers want both goods, existing land, labor, and technology cannot stretch that far today.',
          'Over time, however, an economy can achieve **economic growth**, shifting the entire PPC outward through new capital equipment, better worker education, or technological breakthroughs. In competing viewpoints, some economists urge societies to invest heavily in capital goods like factories, broadband, and universities to push the future PPC outward, while others emphasize producing consumer goods such as food, housing, and healthcare so families living today do not sacrifice immediate well-being.',
          'By linking unemployment to inside-the-curve inefficiency and innovation to outward shifts, the PPC turns abstract scarcity into a practical tool for analyzing recessions, wartime mobilization, and long-run national prosperity. When an economy recovers from a downturn, output moves from an inside point back toward the frontier; when workers gain new skills or businesses adopt faster machinery, the entire frontier expands outward to make previously unattainable output possible for consumers and businesses.'
        ]
      }
    ),
  ]
);

const ch2 = C(
  'Comparative Advantage, Trade & Marginal Analysis',
  'Why can two nations both gain from specializing and trading even when one is better at producing everything, and how does marginal analysis guide rational decisions?',
  R({
    vocabCheck: [
      'absolute advantage',
      'comparative advantage',
      'specialization',
      'gains from trade',
      'marginal benefit (MB)',
      'marginal cost (MC)',
      'diminishing marginal utility',
    ],
    checkUnderstanding: [
      'Why does comparative advantage—not absolute advantage—determine who should specialize in producing which good?',
      'If Country A can produce 30 bushels of wheat or 10 microchips per day, what is its opportunity cost of 1 microchip?',
      'Why does a rational decision-maker stop an activity when marginal benefit equals marginal cost (MB = MC)?',
    ],
    discussion: [
      'Should governments prioritize free trade to maximize total output and lower consumer prices, or protect domestic industries for jobs and supply-chain security?',
    ],
  }),
  [
    S(
      'Absolute vs. Comparative Advantage & Terms of Trade',
      [
        'Absolute advantage belongs to the producer who can make more output with the same resources.',
        'Comparative advantage belongs to the producer with the lower opportunity cost.',
        'Specialization and mutually beneficial terms of trade allow both trading partners to achieve gains from trade.',
      ],
      [
        ['absolute advantage', 'Ability of a person or nation to produce more of a good than a competitor using the same amount of inputs.'],
        ['comparative advantage', 'Ability to produce a good at a lower opportunity cost than another producer.'],
        ['specialization', 'Focusing production on the goods or services in which a producer holds a comparative advantage.'],
        ['gains from trade', 'Extra output and consumption both parties enjoy when they specialize by comparative advantage and trade.'],
      ],
      ['econ-g12-u1-comparative-advantage-table'],
      [
        P(
          'Free Trade & Specialization vs. Domestic Job Protection',
          'Comparing Viewpoints',
          'Compare arguments that specialization lowers prices and expands total output against concerns over displaced domestic workers and fragile supply chains.'
        ),
      ],
      {
        formulas: [
          F(
            'form-econ-2-1-oc-ooo',
            'Opportunity Cost (Output Method — OOO)',
            'OC_X = Y ÷ X',
            '\\text{OC}_X = \\dfrac{Y}{X}',
            'OC_X = opportunity cost of 1 unit of X, Y = max output of Y, X = max output of X'
          )
        ],
        paragraphs: [
          'Why do skilled doctors hire bookkeepers, and why do wealthy nations trade with smaller countries? Economists distinguish **absolute advantage**—the ability to produce more total output with given resources—from **comparative advantage**, the ability to produce a good at a lower opportunity cost. Even when one nation is more productive at making every single product, it cannot hold a comparative advantage in everything because lower opportunity cost in one good mathematically implies higher opportunity cost in another.',
          'When each nation practices **specialization**, concentrating on the good where its opportunity cost is lowest, total combined output rises. Suppose Country A produces 30 wheat or 10 microchips (giving up 3 wheat per chip), while Country B produces 10 wheat or 5 microchips (giving up only 2 wheat per chip). Country B has the comparative advantage in microchips, while Country A has the comparative advantage in wheat. Trading 1 chip for 2.5 wheat creates **gains from trade** that let both countries consume more than they could alone.',
          'In competing viewpoints, free-trade supporters argue that specialization lowers consumer prices, expands variety, and raises overall living standards across borders. Critics and protectionist lawmakers counter that rapid import competition can hollow out factory towns, displace workers, and leave nations dangerously dependent on foreign supply chains for semiconductors, medicine, or defense.',
          'Together, comparative advantage explains why global trade persists while showing why governments continually debate tariffs, retraining programs, and strategic industrial policies. By focusing production on goods with the lowest opportunity cost and exchanging at fair terms of trade, trading partners expand total consumption beyond what either country could produce on its own, even when one nation holds an absolute advantage in every industry and employs more productive workers across all sectors.'
        ]
      }
    ),
    S(
      'Marginal Analysis & Consumer Choice',
      [
        'Rational decision-makers think at the margin, comparing marginal benefit (MB) against marginal cost (MC) for one additional unit.',
        'Diminishing marginal utility explains why each extra unit of a good usually brings less added satisfaction than the one before.',
        'People respond predictably to positive and negative incentives, reaching optimal choice where MB = MC.',
      ],
      [
        ['marginal benefit (MB)', 'Additional satisfaction or dollar gain received from consuming or producing one more unit of a good or activity.'],
        ['marginal cost (MC)', 'Additional cost incurred from consuming or producing one more unit of a good or activity.'],
        ['incentives', 'Rewards or penalties—such as prices, wages, taxes, or subsidies—that motivate changes in behavior.'],
        ['diminishing marginal utility', 'Economic principle that each additional unit of a good consumed adds less extra satisfaction than the previous unit.'],
      ],
      ['econ-g12-u1-mb-mc-intersection'],
      [
        P(
          'Rational Choice Models vs. Behavioral Limits',
          'Comparing Viewpoints',
          'Compare traditional economic assumptions of rational marginal calculation with behavioral insights about imperfect information and cognitive biases.'
        ),
      ],
      {
        formulas: [
          F(
            'form-econ-2-2-mb-mc',
            'Optimal Decision Rule',
            'MB = MC',
            '\\text{MB} = \\text{MC}',
            'MB = marginal benefit of the next unit, MC = marginal cost of the next unit'
          )
        ],
        paragraphs: [
          'Most real-world choices are not all-or-nothing; instead, people decide "how much" at the margin—whether to study one extra hour, hire one more worker, or buy one more slice of pizza. Rational decision-makers compare the **marginal benefit (MB)** of that next unit against its **marginal cost (MC)**. So long as MB exceeds MC, doing more makes the decision-maker better off, whereas stopping right where MB equals MC maximizes net benefit.',
          'Why does marginal benefit usually decline as consumption rises? Economists call this **diminishing marginal utility**: the first cold bottle of water after a long run brings enormous relief, the second adds smaller satisfaction, and the fourth may add almost none. At the same time, people respond strongly to **incentives**—higher wages encourage extra work hours, while higher parking fines discourage illegal parking by raising marginal cost.',
          'In competing viewpoints, classical economists model consumers and firms as disciplined calculators who steadily weigh MB against MC under clear budgets. Behavioral economists counter that real people face imperfect information, time pressure, and emotional habits—such as impulse buying or refusing to abandon bad investments—that cause everyday choices to drift away from textbook perfection.',
          'Even with human quirks, marginal analysis remains one of economics\' sharpest tools, guiding how families budget groceries, how businesses set production levels, and how governments design tax incentives. Whenever a consumer compares whether one more streaming subscription or one more hour of overtime is worth the added cost, they are applying marginal benefit versus marginal cost—and stopping where MB equals MC maximizes their overall well-being while avoiding wasted time or money on low-value extra units across everyday household, student, and business budgets throughout the entire economy.'
        ]
      }
    ),
  ]
);

export default {
  number: 1,
  title: 'Basic Economic Concepts',
  period: 'Scarcity · PPC · Trade · Marginal Analysis',
  chapters: [ch1, ch2],
};
