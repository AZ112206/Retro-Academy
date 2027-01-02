// u1-honors.mjs — Unit 1: Basic Economic Concepts [Honors Track]
import { S, C, R, P, F } from './authoring.mjs';

const ch1 = C(
  'Scarcity, Economic Systems & the PPC',
  'How does scarcity force individuals and societies to make trade-offs, and how does the Production Possibilities Curve visualize efficiency, opportunity cost, and growth?',
  R({
    vocabCheck: [
      'scarcity',
      'opportunity cost',
      'factors of production',
      'invisible hand',
      'The Wealth of Nations',
      'three economic questions',
      'Production Possibilities Curve (PPC)',
      'constant vs. increasing opportunity cost',
      'capital vs. consumer goods',
    ],
    timelineOrder: [
      'Identify unlimited wants colliding with scarce factors of production',
      'Select an economic system (command, market, or mixed) to answer the three economic questions',
      'Map feasible output combinations on a Production Possibilities Curve (PPC)',
      'Invest in capital goods and technology to shift the PPC outward (economic growth)',
    ],
    visualAnalysis: [
      'Using the Production Possibilities Curve (PPC) graph, explain what points A/B, point I, point U, and the outward shift to PPC₂ indicate about employment, efficiency, and growth.',
    ],
    checkUnderstanding: [
      'Why did Adam Smith argue in The Wealth of Nations (1776) that an "invisible hand" coordinates market outcomes without central planners?',
      'Why does a bowed-out PPC reflect increasing opportunity cost whereas a straight-line PPC reflects constant opportunity cost?',
      'Suppose an economy moves along its PPC from 100 consumer goods and 40 capital goods to 130 consumer goods and 25 capital goods. What is the opportunity cost of 1 additional consumer good?',
    ],
    discussion: [
      'How should a mixed economy balance market efficiency driven by price signals against government regulations and social safety nets?',
      'Should a developing nation prioritize capital-goods investment for future PPC growth or consumer goods for immediate living standards?',
    ],
    writingPrompt:
      'Write a comparative paragraph contrasting how command, market, and mixed economies answer what, how, and for whom to produce, noting one strength and one trade-off of each.',
  }),
  [
    S(
      'Scarcity, Factors of Production & Economic Systems',
      [
        'Scarcity forces every society to make trade-offs and incur opportunity costs across limited resources.',
        'Every economic system must answer three economic questions using four factors of production.',
        'Adam Smith\'s The Wealth of Nations (1776) explained how self-interest and competition act as an invisible hand in market systems.',
        'Modern nations operate mixed economies balancing private price signals with public regulation and safety nets.',
      ],
      [
        ['scarcity', 'Condition in which unlimited human wants exceed limited productive resources.'],
        ['trade-offs', 'All alternatives sacrificed whenever an individual, firm, or government chooses one course of action.'],
        ['opportunity cost', 'The value of the next-best alternative forgone when a choice is made.'],
        ['factors of production', 'Land, labor, physical/human capital, and entrepreneurship combined to produce goods and services.'],
        ['command vs. market vs. mixed', 'Command economies rely on central state plans, market economies rely on private prices, and mixed economies combine both.'],
        ['invisible hand', 'Adam Smith\'s metaphor for how self-interested buyers and sellers, guided by competition and prices, unintentionally promote social welfare.'],
        ['*The Wealth of Nations* (Adam Smith, 1776)', 'Foundational 1776 treatise arguing that specialization, free markets, and limited mercantilist barriers expand national prosperity.'],
        ['three economic questions', 'The core allocation questions every society must answer: what to produce, how to produce, and for whom to produce.'],
      ],
      ['econ-g12-u1-economic-systems-spectrum'],
      [
        P(
          'Adam Smith\'s Invisible Hand vs. Central Planning & Safety Nets',
          'Comparing Viewpoints',
          'Contrast Adam Smith\'s defense of market self-regulation in *The Wealth of Nations* (1776) with arguments for government planning and social safety nets.'
        ),
      ],
      {
        formulas: [],
        paragraphs: [
          '## Scarcity and the Factors of Production',
          'Every economic decision begins with **scarcity**: human desires for housing, healthcare, education, and leisure are boundless, while the resources to satisfy them are finite. Scarcity forces **trade-offs** and creates an **opportunity cost**—the value of the next-best alternative forgone. For instance, if a city spends \$10 million repaving highways instead of upgrading school science labs, the labs represent the opportunity cost. To produce any output, societies combine four **factors of production**: land (natural resources), labor (human time and skill), capital (tools, factories, and human training), and entrepreneurship (innovators who organize inputs and bear financial risk).',
          '## The Three Economic Questions',
          'Because inputs are scarce, every nation must answer **three economic questions**: (1) *What* goods and services should be produced? (2) *How* should they be produced? (3) *For whom* should they be produced? Societies answer these questions along a spectrum of **command vs. market vs. mixed** systems. In a command economy, central planners own major industries and set production quotas; in a market economy, private households and firms respond to profit incentives and flexible prices.',
          '> **Competing Viewpoints.** In ***The Wealth of Nations* (1776)**, Scottish philosopher Adam Smith argued that when individuals pursue their own economic interest under competitive rules, an **invisible hand** guides resources toward what consumers value most—producing bread, shoes, and tools far more efficiently than government ministries. Defenders of mixed and command systems counter that unregulated markets neglect public goods like clean air, tolerate monopolies, and leave low-income workers vulnerable without minimum wages, antitrust laws, and social safety nets.',
          '## Mixed Economies in Practice',
          'Virtually all modern nations therefore operate mixed economies, blending private markets with targeted public oversight. Recognizing how prices, competition, and government rules interact equips citizens to evaluate debates over taxes, healthcare, and regulation.',
          '## Applying Scarcity and Systems to Real Policy',
          'Consider how different systems respond when energy prices spike or housing becomes scarce. In a market-oriented system, rising prices signal builders to construct more apartments and encourage households to conserve fuel, whereas price controls without new supply can create persistent waiting lines. Yet mixed economies also step in with targeted vouchers, building-safety codes, and antitrust enforcement when private markets leave low-income families priced out or allow dominant firms to restrict competition. Every policy choice therefore carries an opportunity cost—spending more on public subsidies means fewer resources elsewhere—making clear economic reasoning essential for voters and lawmakers alike. Comparing how command, market, and mixed systems distribute scarce land, labor, capital, and entrepreneurship also illuminates why property rights, competition, and transparent legal institutions remain central to rising living standards across generations. Without reliable rules and price signals, even resource-rich nations struggle to turn raw inputs into broad prosperity, higher wages, and innovation over time.'
        ]
      }
    ),
    S(
      'The Production Possibilities Curve (PPC) & Growth',
      [
        'The Production Possibilities Curve (PPC) models trade-offs, productive efficiency, inefficiency, and unattainable output.',
        'Constant vs. increasing opportunity cost determines whether a PPC is drawn as a straight line or a bowed-out curve.',
        'Calculating opportunity cost divides what is given up by what is gained along the frontier.',
        'Investing in capital vs. consumer goods shifts the PPC outward over time, generating long-run economic growth.',
      ],
      [
        ['Production Possibilities Curve (PPC)', 'Model graphing maximum feasible output combinations of two goods given fixed resources and technology.'],
        ['efficiency', 'Operating on the PPC frontier where more of one good requires sacrificing some of the other.'],
        ['inefficiency', 'Operating inside the PPC due to unemployed labor, idle factories, or misallocated inputs.'],
        ['unattainable', 'Output combinations beyond the current PPC that cannot be reached without new resources or technology.'],
        ['economic growth', 'Outward shift of the PPC reflecting expanded productive capacity over time.'],
        ['constant vs. increasing opportunity cost', 'Constant cost gives up the same amount of Y per X; increasing cost gives up progressively more Y as X expands.'],
        ['straight vs. bowed-out PPC', 'Straight PPCs reflect identical, adaptable inputs; bowed-out (concave) PPCs reflect specialized resources suited to different goods.'],
        ['capital vs. consumer goods', 'Capital goods (machinery, factories) expand future productive capacity; consumer goods (food, clothing) satisfy immediate wants.'],
      ],
      ['econ-g12-u1-ppc-curve'],
      [
        P(
          'Capital Investment vs. Current Consumption',
          'Comparing Viewpoints',
          'Contrast long-run growth strategies favoring capital-goods investment with policies prioritizing immediate consumer well-being.'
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
          '## Mapping Efficiency and Opportunity Cost',
          'The **Production Possibilities Curve (PPC)** graphs the trade-off between two goods—say, robots and grain—when an economy uses all resources and current technology. Points directly on the frontier show productive **efficiency**, points inside show **inefficiency** (such as recessionary unemployment), and points outside are **unattainable** today. Moving along the frontier reveals exact opportunity costs: if producing 10 more robots requires giving up 30 tons of grain, the opportunity cost of 1 robot is 30 ÷ 10 = 3 tons of grain.',
          '## Straight vs. Bowed-Out Curves',
          'The shape of the curve captures **constant vs. increasing opportunity cost**, producing **straight vs. bowed-out PPC** models. A straight-line PPC assumes resources are equally skilled at making either good—for example, dough shaped into pizzas or calzones. Real economies, however, display a bowed-out (concave) PPC because resources are specialized: shifting fertile farmland and agronomists into microchip manufacturing yields tiny chip gains at enormous agricultural cost, so opportunity cost rises as output expands.',
          '## Capital vs. Consumer Goods and Growth',
          'Long-run **economic growth**—an outward shift of the PPC—occurs when an economy expands labor, builds infrastructure, discovers resources, or invents better technology. Choices between **capital vs. consumer goods** directly affect that shift: devoting more resources to machinery, research, and education sacrifices some consumer goods today in exchange for a larger PPC tomorrow.',
          '> **Competing Viewpoints.** Growth-focused policymakers argue that restraining current consumption to fund capital investment, factories, and STEM education compounds national wealth for future generations. Critics counter that excessive austerity or forced capital drives—such as historic five-year plans—can impose severe hardship on today\'s households who need food, healthcare, and housing now.',
          'By separating short-run recessions (moving inside the curve) from long-run capacity expansion (shifting the curve outward), the PPC clarifies why growth and employment require distinct policies. For example, stimulus spending or interest-rate cuts can help pull idle workers back from an inefficient interior point toward the existing frontier, whereas tax incentives for research, vocational training, and modern power grids expand the frontier itself. Moreover, the PPC illustrates why wartime or emergency mobilization forces rapid trade-offs: shifting factories from civilian automobiles to defense equipment moves an economy sharply along its curve without necessarily creating new total capacity. Understanding both movement along the curve and shifts of the curve gives citizens a clear visual framework for evaluating national budget priorities and long-run living standards. When governments invest wisely in education, broadband, and reliable energy networks—while avoiding policies that leave workers idle inside the frontier—they help sustain higher output of both capital and consumer goods over time, raising real wages and expanding economic opportunity for future generations while illustrating the permanent trade-off between present consumption and future growth.'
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
      'terms of trade',
      'output tables',
      'marginal benefit (MB)',
      'marginal cost (MC)',
      'sunk costs',
      'budget constraint',
    ],
    timelineOrder: [
      'Measure maximum output combinations in an output table for two producers',
      'Calculate each producer\'s opportunity cost using OC_X = Y / X',
      'Assign specialization to the producer with the lower opportunity cost',
      'Negotiate terms of trade strictly between the two countries\' opportunity costs',
    ],
    visualAnalysis: [
      'Using the Comparative Advantage Output Table and the MB = MC graph, explain how mutually beneficial terms of trade let both countries consume beyond their PPCs and why rational actors stop at Q*.',
    ],
    checkUnderstanding: [
      'Using an output table where Nation A makes 30 wheat or 10 chips and Nation B makes 10 wheat or 5 chips, calculate both opportunity costs and identify a valid terms-of-trade price for 1 chip.',
      'Why should a business or student ignore sunk costs when applying cost–benefit analysis at the margin?',
      'How does diminishing marginal utility interact with a consumer\'s budget constraint when deciding how much of two goods to buy?',
    ],
    discussion: [
      'When comparative advantage lowers consumer prices but disrupts specific domestic industries, what combination of trade policy and worker support is fairest?',
      'Do behavioral biases mean marginal cost–benefit models fail to describe real life, or do they still predict broad market trends accurately?',
    ],
    writingPrompt:
      'Write a comparative paragraph evaluating free trade based on comparative advantage versus domestic protectionism for strategic industries and workers.',
  }),
  [
    S(
      'Absolute vs. Comparative Advantage & Terms of Trade',
      [
        'Absolute advantage measures total productivity, while comparative advantage measures lower opportunity cost.',
        'Output tables allow economists to compute opportunity cost via OC_X = Y / X and identify specialization.',
        'Mutually beneficial terms of trade must lie strictly between the two trading partners\' opportunity costs.',
        'Trade allows both nations to enjoy gains from trade and consume beyond their domestic PPCs.',
      ],
      [
        ['absolute advantage', 'Ability to produce more total output of a good than another producer using identical inputs.'],
        ['comparative advantage', 'Ability to produce a good at a lower opportunity cost than a trading partner.'],
        ['specialization', 'Focusing resources on producing the good in which an economy has a comparative advantage.'],
        ['gains from trade', 'Increased combined output and consumption achieved through specialization and voluntary exchange.'],
        ['terms of trade', 'Exchange ratio at which two goods trade between nations, benefiting both when set between their opportunity costs.'],
        ['output tables', 'Data tables showing how many units of two goods different producers can make with fixed time or resources.'],
      ],
      ['econ-g12-u1-comparative-advantage-table'],
      [
        P(
          'Free Trade & Specialization vs. Domestic Job Protection',
          'Comparing Viewpoints',
          'Contrast Ricardian comparative-advantage gains from free trade with arguments for tariffs and domestic supply-chain resilience.'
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
          '## Absolute vs. Comparative Advantage',
          'Even if one nation is more productive in every industry, trade still benefits both partners. **Absolute advantage** asks who produces *more* output per worker or acre, whereas **comparative advantage** asks who gives up *less*—who has the lower opportunity cost. Using **output tables**, economists apply the *Other Over* (*OOO*) rule (`OC_X = Y / X`). Suppose Country A produces 30 wheat or 10 microchips per day, while Country B produces 10 wheat or 5 microchips. Country A holds the absolute advantage in both goods, yet Country A sacrifices 30 ÷ 10 = 3 wheat per microchip, whereas Country B sacrifices only 10 ÷ 5 = 2 wheat per microchip.',
          '## Specialization and Terms of Trade',
          'Because 2 wheat < 3 wheat, Country B holds the comparative advantage in microchips, while Country A holds the comparative advantage in wheat (giving up 1/3 chip per wheat versus Country B\'s 1/2 chip). Through **specialization**, Country A focuses on wheat and Country B focuses on microchips. For voluntary exchange to create **gains from trade**, the **terms of trade**—the price of 1 microchip in wheat—must fall strictly between the two nations\' opportunity costs: between 2 and 3 wheat. At 1 chip = 2.5 wheat, Country B sells a chip for 2.5 wheat instead of settling for 2 domestically, while Country A buys a chip for 2.5 wheat instead of sacrificing 3 domestically.',
          '> **Competing Viewpoints.** Free-trade advocates argue that comparative advantage raises global output, lowers everyday consumer prices, and lets both nations consume outside their individual PPCs. Critics counter that concentrated job losses in import-competing factories, wage pressure, and geopolitical risks in critical industries like semiconductors or pharmaceuticals justify targeted tariffs and domestic industrial subsidies.',
          '## Trade in the Real World',
          'Understanding terms of trade explains why nations with vastly different productivity levels trade profitably every day—and why domestic politics often centers on how those gains are shared across workers and regions.',
          '## Worked Example: Moving Beyond the Domestic PPC',
          'To see **gains from trade** numerically, return to Country A (max 30 wheat or 10 microchips) and Country B (max 10 wheat or 5 microchips). Without trade, if Country A splits its resources evenly, it produces 15 wheat and 5 chips; Country B produces 5 wheat and 2.5 chips—a combined world total of 20 wheat and 7.5 chips. If instead Country A specializes completely in 30 wheat and Country B in 5 chips, world wheat output jumps by 10 bushels at zero loss of chips. When Country A trades 10 wheat for 4 chips (an acceptable price of 2.5 wheat per chip), Country A ends with 20 wheat and 4 chips, while Country B keeps 10 wheat and 1 chip—putting both nations outside their self-sufficient frontiers and proving how specialization expands mutual well-being.'
        ]
      }
    ),
    S(
      'Marginal Analysis & Consumer Choice',
      [
        'Cost–benefit analysis compares marginal benefit (MB) against marginal cost (MC), stopping where MB = MC.',
        'Diminishing marginal utility explains why marginal benefit declines as additional units are consumed.',
        'Rational decision-makers ignore sunk costs and respond to changes in incentives.',
        'A consumer\'s budget constraint limits affordable combinations, guiding optimal allocation across goods via MU_x / P_x = MU_y / P_y.',
      ],
      [
        ['marginal benefit (MB)', 'Extra satisfaction or revenue gained from one additional unit of an activity or good.'],
        ['marginal cost (MC)', 'Extra cost—in dollars, time, or forgone alternatives—of one additional unit.'],
        ['incentives', 'Financial or nonfinancial rewards and penalties that alter marginal costs or benefits.'],
        ['diminishing marginal utility', 'Principle that each additional unit consumed yields smaller extra satisfaction than the prior unit.'],
        ['sunk costs', 'Past expenses already paid and unrecoverable, which rational decision-makers ignore when weighing future marginal choices.'],
        ['cost–benefit analysis', 'Systematic comparison of marginal benefits and marginal costs to select the option maximizing net gain.'],
        ['budget constraint', 'Limit on total consumption combinations imposed by a consumer\'s fixed income and market prices.'],
      ],
      ['econ-g12-u1-mb-mc-intersection'],
      [
        P(
          'Rational Self-Interest Models vs. Behavioral Limits',
          'Comparing Viewpoints',
          'Contrast neoclassical marginal-utility optimization with behavioral-economics findings on sunk-cost fallacies and imperfect information.'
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
          ),
          F(
            'form-econ-2-2-utility-rule',
            'Utility-Maximizing Rule',
            'MU_x ÷ P_x = MU_y ÷ P_y',
            '\\dfrac{MU_x}{P_x} = \\dfrac{MU_y}{P_y}',
            'MU = marginal utility of each good, P = price of each good'
          )
        ],
        paragraphs: [
          '## Thinking at the Margin and Sunk Costs',
          'Rather than making all-or-nothing choices, rational actors use **cost–benefit analysis** at the margin, comparing **marginal benefit (MB)** against **marginal cost (MC)** unit by unit. For example, if staying open an extra hour brings \$220 in café sales (MB) and costs \$150 in wages and electricity (MC), the owner stays open; if the next hour brings \$120 against \$150 in cost, the owner closes right where MB = MC. Crucially, rational actors ignore **sunk costs**—such as a nonrefundable \$15 movie ticket—because past spending cannot be recovered and should not trap someone in a bad two-hour film.',
          '## Diminishing Utility, Incentives, and Budget Constraints',
          'Because of **diminishing marginal utility**, each extra slice of pizza or hour of streaming adds less satisfaction than the last, causing the MB curve to slope downward. Consumers also face a **budget constraint** determined by income and prices. To squeeze maximum total satisfaction from limited dollars, buyers compare marginal utility per dollar across goods (`MU_x / P_x = MU_y / P_y`) and shift spending whenever price **incentives** change.',
          '> **Competing Viewpoints.** Classical rational-choice models assume households and firms respond predictably to marginal incentives and maximize net utility within budget limits. Behavioral economists counter that real people frequently fall for the sunk-cost fallacy, misjudge probabilities, or succumb to present bias under imperfect information.',
          '## Everyday Applications',
          'Even when individuals make occasional errors, marginal thinking accurately explains why businesses adjust shifts, why taxes alter consumer habits, and how households stretch tight budgets.',
          '## Worked Example: Budget Constraints and Marginal Utility',
          'Suppose a student has a \$12 weekly snack **budget constraint** with tacos priced at \$4 and smoothies at \$2. Buying only tacos yields 3 tacos; buying only smoothies yields 6 smoothies. As the student buys a second and third smoothie, **diminishing marginal utility** lowers the extra satisfaction from each cup, while the first taco delivers high marginal utility per dollar. By comparing `MU / P` across both items—and ignoring any **sunk costs** such as a lost coupon from last week—the student adjusts purchases until the last dollar spent on tacos yields the same satisfaction as the last dollar spent on smoothies (`MU_x / P_x = MU_y / P_y`), squeezing maximum value from limited income. Even as prices rise or fall across the week, applying the marginal rule (`MB = MC`) and comparing `MU / P` across alternatives equips households to adapt quickly—buying more of goods whose price dropped and cutting back on goods whose marginal cost now exceeds their marginal benefit. Understanding these core consumer principles prepares students for supply, demand, and market equilibrium in the next unit, where marginal decisions across millions of households and competing businesses shape everyday market prices and resource allocation.'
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
