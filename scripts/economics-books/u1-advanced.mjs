// u1-advanced.mjs — Unit 1: Basic Economic Concepts [Advanced Track]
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
      'positive vs. normative economics',
      'allocation methods',
      'Production Possibilities Curve (PPC)',
      'constant vs. increasing opportunity cost',
      'asymmetric (single-good) PPC shifts',
      'productivity & technology shifters',
    ],
    timelineOrder: [
      'Distinguish positive economic analysis from normative policy value judgments',
      'Identify scarce factors of production and societal allocation methods',
      'Construct a bowed-out Production Possibilities Curve (PPC) showing increasing opportunity cost',
      'Calculate marginal opportunity cost along the frontier via OC_X = Give Up (Y) / Gain (X)',
      'Model symmetric vs. asymmetric (single-good) PPC shifts driven by technology or capital investment',
    ],
    visualAnalysis: [
      'Using the Economic Systems Spectrum, explain how command, mixed, and market systems differ in their allocation methods and how each addresses efficiency versus equity.',
      'Using the Production Possibilities Curve (PPC) graph, explain how a technology breakthrough limited to Consumer Goods (X) creates an asymmetric shift rather than a parallel outward shift to PPC₂.',
    ],
    sourceAnalysis: [
      'Analyze Adam Smith\'s *The Wealth of Nations* (1776): how does the "invisible hand" use price signals and competition to solve the three economic questions without central planning?',
      'Compare a positive economic statement about PPC trade-offs with a normative statement about whether an economy should prioritize capital goods or consumer goods.',
    ],
    checkUnderstanding: [
      'Given a bowed-out PPC producing Capital Goods (Y) and Consumer Goods (X) across combinations (0, 60), (10, 54), (20, 42), (30, 24), and (40, 0), calculate the opportunity cost of X in each interval and prove increasing opportunity cost.',
      'Why does a straight-line PPC indicate constant opportunity cost while a concave PPC reflects specialized resources?',
      'How do asymmetric (single-good) PPC shifts differ from economy-wide productivity & technology shifters?',
      'Why is an economy operating inside its PPC experiencing productive inefficiency rather than a shortage of resources?',
    ],
    discussion: [
      'When price-based allocation produces efficient outcomes alongside wide income inequality, how should a mixed economy balance efficiency and equity?',
      'Why do policymakers frequently disagree on economic policy even when they agree on the underlying positive economic data?',
    ],
    writingPrompt:
      'AP-Style Micro/Macro FRQ: Explain how an economy\'s choice between capital goods and consumer goods today affects its future Production Possibilities Curve, and evaluate the trade-offs between market price allocation and government intervention in a mixed economy.',
  }),
  [
    S(
      'Scarcity, Factors of Production & Economic Systems',
      [
        'Scarcity forces trade-offs and opportunity costs across four factors of production: land, labor, capital, and entrepreneurship.',
        'Positive vs. normative economics separates testable cause-and-effect claims from value-based policy prescriptions.',
        'Societies answer the three economic questions using distinct allocation methods—price, central planning, or tradition.',
        'Adam Smith\'s The Wealth of Nations (1776) articulated how market prices act as an invisible hand, while modern nations blend markets with public oversight.',
      ],
      [
        ['scarcity', 'Fundamental condition in which unlimited wants exceed finite productive resources.'],
        ['trade-offs', 'All alternatives sacrificed whenever an economic actor chooses one option over others.'],
        ['opportunity cost', 'Value of the next-best alternative forgone—including both explicit outlays and implicit forgone income—when making a choice.'],
        ['factors of production', 'Land, labor, physical/human capital, and entrepreneurship combined to generate goods and services.'],
        ['command vs. market vs. mixed', 'Economic systems distinguished by state planning (command), private price signals (market), or a hybrid of both (mixed).'],
        ['invisible hand', 'Adam Smith\'s insight that competition and price signals channel self-interest into socially beneficial production without central direction.'],
        ['*The Wealth of Nations* (Adam Smith, 1776)', 'Landmark 1776 work demonstrating how division of labor, specialization, and competitive markets generate national wealth.'],
        ['three economic questions', 'Universal allocation choices: what to produce, how to produce, and for whom to produce.'],
        ['positive vs. normative economics', 'Positive economics tests objective, falsifiable facts ("what is"); normative economics makes value judgments ("what ought to be").'],
        ['allocation methods', 'Mechanisms—including market prices, government planning, tradition, lottery, or first-come-first-served—used to distribute scarce goods.'],
      ],
      ['econ-g12-u1-economic-systems-spectrum'],
      [
        P(
          'Adam Smith\'s *The Wealth of Nations* (1776) vs. Mixed-Economy Oversight',
          'Comparing Viewpoints',
          'Analyze Adam Smith\'s defense of price signals and the *invisible hand* alongside arguments for public goods, antitrust enforcement, and safety nets in mixed economies.'
        ),
      ],
      {
        formulas: [],
        paragraphs: [
          '## Scarcity, Opportunity Cost, and Positive vs. Normative Analysis',
          'Economics studies how individuals and societies manage **scarcity**—unlimited wants confronting finite **factors of production** (land, labor, physical and human capital, and entrepreneurship). Every choice generates **trade-offs**, and the **opportunity cost** equals the next-best forgone alternative, combining explicit dollar spending with implicit costs such as forgone wages while attending college. In analyzing these choices, economists separate **positive vs. normative economics**: a positive statement (*"Raising a tariff increases domestic steel prices by 8%"*) can be tested against data, whereas a normative statement (*"The government ought to protect domestic steelworkers"*) rests on value judgments.',
          '## Allocation Methods and the Three Economic Questions',
          'Every society must answer the **three economic questions**—what, how, and for whom to produce—using distinct **allocation methods** such as market prices, central planning, or tradition. Along the spectrum of **command vs. market vs. mixed** systems, command economies rely on state ownership and production quotas, whereas market economies allocate resources to whoever is willing and able to pay market-clearing prices.',
          '## Adam Smith and the Invisible Hand',
          'In ***The Wealth of Nations* (1776)**, Adam Smith explained why decentralized markets rarely collapse into chaos: when consumers want more bread, rising prices signal bakers to hire workers and expand ovens, illustrating the **invisible hand**. Self-interest disciplined by competition aligns private profit with public supply far more flexibly than distant bureaucrats.',
          '> **Competing Viewpoints.** Free-market proponents argue that price allocation maximizes productive and allocative efficiency while protecting individual liberty. Critics counter that unregulated markets fail when confronted with pollution externalities, natural monopolies, public goods like national defense, and stark wealth inequality—justifying mixed-economy interventions such as progressive taxation, antitrust law, and social safety nets.',
          '## Mixed Economies and Institutional Trade-Offs',
          'Modern mixed economies therefore pair dynamic private markets with legal property protections and targeted regulation. Distinguishing positive cause-and-effect from normative goals equips citizens to debate tax, wage, and environmental policies rigorously.',
          '## Comparing Allocation Methods and Policy Trade-Offs',
          'Beyond market prices and central planning, societies also use alternative **allocation methods**—such as lotteries for public housing, first-come-first-served queues for concert tickets, or equal-share rationing during wartime—each creating distinct incentives and opportunity costs. When governments cap prices below market equilibrium, queues or black markets often emerge because non-price allocation fails to signal producers to expand supply. Conversely, pure price allocation can leave vital goods out of reach for low-income households during natural disasters. In practice, mixed economies combine private ownership and competitive pricing for most consumer goods with targeted public provision of infrastructure, courts, education, and social insurance. Analyzing those institutional trade-offs through positive data—measuring unemployment, productivity, and household income—before applying normative value judgments allows economists and citizens to evaluate competing economic reforms objectively across changing business cycles and global pressures. Furthermore, distinguishing between explicit financial outlays and implicit opportunity costs (such as forgone wages or alternative public investments) reveals why even "free" government programs or zero-price services still consume scarce land, labor, and capital that could have produced hospitals, bridges, or private goods elsewhere. Ultimately, mastering scarcity, the four factors of production, and Adam Smith\'s invisible hand provides the foundation for every supply-and-demand, market-structure, and macroeconomic policy model in the remainder of the course. Every society must continually revisit how much weight to place on price efficiency versus public equity as technology, demographics, and global trade evolve. For example, when artificial intelligence transforms labor markets or clean-energy mandates reshape manufacturing, positive analysis tracks shifts in wages, prices, and employment while citizens debate normative goals—demonstrating how scarcity, opportunity cost, and allocation methods remain central to every modern economic controversy from healthcare financing to housing affordability, wage policy, environmental regulation, public budgets, and labor markets across modern global economies.'
        ]
      }
    ),
    S(
      'The Production Possibilities Curve (PPC) & Growth',
      [
        'The Production Possibilities Curve (PPC) distinguishes productive efficiency (on curve), inefficiency (inside), and unattainable output (outside).',
        'Constant vs. increasing opportunity cost determines straight vs. bowed-out PPC geometry.',
        'Productivity & technology shifters expand the entire frontier, whereas sector-specific breakthroughs trigger asymmetric (single-good) PPC shifts.',
        'Allocating output toward capital vs. consumer goods shapes future economic growth at the expense of current consumption.',
      ],
      [
        ['Production Possibilities Curve (PPC)', 'Frontier graphing maximum feasible output combinations of two goods given fixed resources and technology.'],
        ['efficiency', 'Producing on the PPC frontier (productive efficiency) and matching society\'s preferred mix (allocative efficiency).'],
        ['inefficiency', 'Producing inside the PPC due to cyclical unemployment, idle capital, or misallocated inputs.'],
        ['unattainable', 'Output combinations lying outside the current PPC without expanded inputs or technological progress.'],
        ['economic growth', 'Outward shift of the PPC reflecting expanded long-run productive capacity.'],
        ['constant vs. increasing opportunity cost', 'Constant cost sacrifices equal Y per extra X; increasing cost sacrifices rising amounts of Y as X expands.'],
        ['straight vs. bowed-out PPC', 'Straight PPCs reflect perfectly substitutable inputs; bowed-out PPCs reflect specialized resources with diminishing returns.'],
        ['capital vs. consumer goods', 'Capital goods (machinery, infrastructure, R&D) raise future capacity; consumer goods satisfy immediate household wants.'],
        ['asymmetric (single-good) PPC shifts', 'Rotation of only one PPC intercept when a technological breakthrough or resource gain affects one industry exclusively.'],
        ['productivity & technology shifters', 'Changes in labor force size, human capital, physical capital stock, or technology that shift the PPC outward or inward.'],
      ],
      ['econ-g12-u1-ppc-curve'],
      [
        P(
          'Capital Accumulation vs. Immediate Consumer Welfare',
          'Comparing Viewpoints',
          'Evaluate the intertemporal trade-off between sacrificing current consumer goods for capital-driven PPC growth versus prioritizing present living standards.'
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
          '## PPC Geometry and Worked Opportunity Cost',
          'The **Production Possibilities Curve (PPC)** maps maximum output combinations of two goods—such as Capital Goods (Y) and Consumer Goods (X)—under fixed inputs. Points on the curve demonstrate productive **efficiency**, points inside indicate **inefficiency** (unemployment), and points outside are **unattainable** today. Consider a bowed-out schedule for (X, Y): (0, 60), (10, 54), (20, 42), (30, 24), (40, 0). Moving from 0 to 10 units of X sacrifices 6 units of Y (`OC_X = 6 / 10 = 0.6 Y`); moving from 10 to 20 sacrifices 12 Y (`1.2 Y`); moving from 20 to 30 sacrifices 18 Y (`1.8 Y`); and moving from 30 to 40 sacrifices 24 Y (`2.4 Y`).',
          '## Constant vs. Increasing Opportunity Cost',
          'Those rising marginal sacrifices illustrate **constant vs. increasing opportunity cost**, explaining **straight vs. bowed-out PPC** shapes. A linear PPC arises only when inputs are equally adaptable across both goods. Most economies exhibit a concave, bowed-out PPC because resources are specialized: pulling engineers and precision tools away from capital machinery to expand consumer farming yields diminishing gains at escalating cost.',
          '## Symmetric vs. Asymmetric PPC Shifts',
          'Long-run **economic growth** shifts the PPC outward via **productivity & technology shifters**—larger labor forces, better education, new capital stock, or economy-wide innovations like electricity and computing. Conversely, a breakthrough confined to one sector—such as drought-resistant wheat seeds—causes **asymmetric (single-good) PPC shifts**, pivoting the wheat intercept outward while leaving the capital-goods intercept unchanged.',
          '> **Competing Viewpoints.** Choosing between **capital vs. consumer goods** along the PPC sparks classic intertemporal debate: prioritizing capital investment, R&D, and infrastructure sacrifices current consumption to push future PPC₂ further outward, whereas prioritizing consumer goods maximizes immediate living standards for today\'s households.',
          '## Macroeconomic Link',
          'In Macro Unit 3 and Micro Unit 1, this same frontier distinguishes short-run recovery (moving from inside the PPC back to the curve) from true long-run potential growth (shifting the frontier outward).',
          '## Capital Accumulation, Human Capital, and Real-World Shocks',
          'Real-world events illustrate both inward and outward shifts of the frontier. Severe pandemics, natural disasters, or prolonged wars destroy physical factories and shrink available labor, shifting the PPC inward and rendering previously attainable output levels impossible. Conversely, sustained investment in **capital vs. consumer goods**—alongside higher college graduation rates, artificial intelligence tools, and modern logistics—acts as a powerful **productivity & technology shifter** that expands long-run potential GDP. Similarly, when a nation transitions from a deep recession back to full employment, no curve shift is required: fiscal or monetary stabilization simply moves production from an inefficient interior point back onto the existing frontier. Mastering how slope reflects marginal opportunity cost and how resource or technology shocks shift one or both intercepts prepares students to analyze aggregate supply, economic growth, and international trade models throughout Semester 2. For instance, if an economy experiences rapid automation in microchip manufacturing while agricultural productivity remains flat, the microchip intercept pivots outward asymmetrically, lowering the opportunity cost of chips and altering the nation\'s comparative advantage in global trade. Conversely, brain drain or aging workforces can shrink labor supply and pull the entire frontier inward unless offset by higher human capital and technological innovation. Thus, the PPC connects microeconomic resource allocation directly to macroeconomic long-run growth and national competitiveness. Moreover, understanding why opportunity costs increase along a concave frontier—and why only productivity, capital accumulation, human-capital training, or new resources can push the frontier outward—prevents policymakers from confusing short-run demand stimulus with permanent supply-side growth across changing business cycles, demographic transitions, global supply shifts, and rapid technological eras. Ultimately, mastering both movements along the frontier and outward or asymmetric shifts of the PPC gives students a durable visual model for evaluating long-run economic growth.'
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
      'input vs. output tables',
      'consuming beyond the PPC',
      'marginal benefit (MB)',
      'marginal cost (MC)',
      'sunk costs',
      'budget constraint',
      'utility-maximizing rule',
      'utils per dollar',
    ],
    timelineOrder: [
      'Identify whether trade data is presented as an Output Table (OOO) or Input Table (IOU)',
      'Compute each producer\'s opportunity cost using OC_X = Y / X (output) or OC_X = X / Y (input)',
      'Assign specialization to the lower-opportunity-cost producer for each good',
      'Establish mutually beneficial terms of trade strictly between the two opportunity costs',
      'Demonstrate how trade lets both nations consume beyond their domestic PPCs',
    ],
    visualAnalysis: [
      'Using the Comparative Advantage Output & Input Table figure, solve both tables step by step and explain why Alpha specializes in Cars despite Beta needing fewer hours for Trucks.',
      'Using the MB = MC graph, explain why producing below Q* leaves net gains on the table and producing past Q* destroys net welfare.',
    ],
    sourceAnalysis: [
      'Connect Adam Smith\'s division-of-labor argument in *The Wealth of Nations* to David Ricardo\'s comparative advantage model: why do both frameworks predict rising total output from specialization?',
      'Evaluate competing arguments on free trade versus strategic protectionism using both comparative-advantage efficiency and national-security supply-chain concerns.',
    ],
    checkUnderstanding: [
      'In an Input Table where Alpha needs 4 hours per Car and 8 hours per Truck while Beta needs 6 hours per Car and 6 hours per Truck, calculate each nation\'s opportunity cost (IOU) and state who has comparative advantage in Cars.',
      'Why must acceptable terms of trade for 1 Truck lie strictly between 1 Car and 2 Cars in the input example above?',
      'Given a $20 budget constraint where Good X costs $4 (MU = 24, 20, 16, 12) and Good Y costs $2 (MU = 14, 12, 10, 8, 6), find the utility-maximizing bundle using utils per dollar (MU_x / P_x = MU_y / P_y).',
      'Why do rational economic actors exclude sunk costs when evaluating MB = MC?',
    ],
    discussion: [
      'Do gains from trade justify open markets even when import competition displaces specific domestic manufacturing communities, or should tariffs and adjustment aid offset those losses?',
      'How do behavioral-economics findings on bounded rationality and framing challenge—or complement—the marginal utility-maximizing rule?',
    ],
    writingPrompt:
      'AP-Style Argument / Quantitative FRQ: Using worked opportunity-cost logic, explain why two nations can both consume beyond their PPCs through specialization and trade, and evaluate whether domestic protectionist tariffs are justified on equity or national-security grounds.',
  }),
  [
    S(
      'Absolute vs. Comparative Advantage & Terms of Trade',
      [
        'Absolute advantage compares total productivity, whereas comparative advantage compares opportunity costs.',
        'Output tables use the OOO (Other Over) formula OC_X = Y / X, while input tables use IOU (Other Under) OC_X = X / Y.',
        'Mutually beneficial terms of trade sit strictly between the two trading partners\' opportunity costs.',
        'Specialization and trade let both nations reach consumption bundles beyond their domestic PPCs.',
      ],
      [
        ['absolute advantage', 'Ability to produce more output with fixed inputs—or produce one unit using fewer input hours—than another producer.'],
        ['comparative advantage', 'Ability to produce a good at a lower opportunity cost than a trading partner.'],
        ['specialization', 'Concentrating production on the good where a producer holds a comparative advantage.'],
        ['gains from trade', 'Extra total output and consumption achieved when partners specialize and trade.'],
        ['terms of trade', 'Agreed exchange ratio between two traded goods that leaves both partners better off than self-sufficiency.'],
        ['input vs. output tables', 'Output tables list units produced per fixed input (*OOO*: `OC_X = Y / X`); input tables list hours or resources needed per unit (*IOU*: `OC_X = X / Y`).'],
        ['consuming beyond the PPC', 'Ability of trading nations to reach consumption combinations outside their domestic production frontiers.'],
        ['strategic protectionism', 'Targeted use of tariffs or industrial subsidies to shield domestic workers or national-security supply chains from import competition.'],
      ],
      ['econ-g12-u1-comparative-advantage-table'],
      [
        P(
          'Free Trade & Specialization vs. Strategic Protectionism',
          'Comparing Viewpoints',
          'Evaluate Ricardian gains from trade against domestic arguments for protecting strategic supply chains and displaced manufacturing workers.'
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
          ),
          F(
            'form-econ-2-1-oc-iou',
            'Opportunity Cost (Input Method — IOU)',
            'OC_X = X ÷ Y',
            '\\text{OC}_X = \\dfrac{X}{Y}',
            'OC_X = opportunity cost of 1 unit of X, X = input required per unit of X, Y = input required per unit of Y'
          )
        ],
        paragraphs: [
          '## Absolute vs. Comparative Advantage',
          'David Ricardo demonstrated that mutually beneficial trade depends on **comparative advantage** (lower opportunity cost), not **absolute advantage** (higher total productivity or fewer input hours). Even if Country A outperforms Country B in every sector, **specialization** according to comparative advantage increases combined world output.',
          '## Worked Calculations: Output (*OOO*) vs. Input (*IOU*) Tables',
          'AP problems test **input vs. output tables** carefully. In an *Output* table (*OOO*: Other Over, `OC_X = Y / X`), if Country A makes 30 Wheat or 10 Chips, 1 Chip costs `30 / 10 = 3` Wheat, while Country B (10 Wheat or 5 Chips) sacrifices `10 / 5 = 2` Wheat per Chip—so B specializes in Chips and A in Wheat. In an *Input* table (*IOU*: Other Under, `OC_X = X / Y`), suppose Alpha needs 4 hours per Car and 8 hours per Truck, while Beta needs 6 hours per Car and 6 hours per Truck. Alpha\'s opportunity cost of 1 Car is `4 / 8 = 0.5` Truck, whereas Beta\'s is `6 / 6 = 1` Truck—so Alpha specializes in Cars (`0.5 < 1`) and Beta in Trucks (`1 < 2`).',
          '## Terms of Trade and Consuming Beyond the PPC',
          'Acceptable **terms of trade** must lie strictly between both producers\' opportunity costs. In the output example, 1 Chip must trade between 2 and 3 Wheat (e.g., 2.5 Wheat); in the input example, 1 Truck must trade between 1 and 2 Cars (e.g., 1.5 Cars). At those prices, both partners acquire imports more cheaply than domestic production, achieving **gains from trade** and **consuming beyond the PPC**—reaching bundles unattainable in isolation.',
          '> **Competing Viewpoints.** Trade economists emphasize that specialization lowers prices, expands consumer choice, and boosts aggregate real income. Critics counter that concentrated layoffs in import-competing towns, wage stagnation for non-college workers, and national-security vulnerabilities in semiconductors or pharmaceuticals justify targeted tariffs and domestic reshoring.',
          '## Policy Synthesis',
          'Consequently, modern trade policy frequently pairs open markets with trade-adjustment assistance and strategic supply-chain safeguards rather than treating free trade and protection as all-or-nothing absolutes.',
          '## Step-by-Step Gains: Consuming Beyond the Domestic PPC',
          'Tracing exact consumption bundles proves why **consuming beyond the PPC** is possible for both partners. In the output table above (Country A: 30 Wheat or 10 Chips; Country B: 10 Wheat or 5 Chips), suppose without trade Country A produces 18 Wheat and 4 Chips, while Country B produces 4 Wheat and 3 Chips (world total: 22 Wheat, 7 Chips). Under complete **specialization**, Country A produces 30 Wheat and Country B produces 5 Chips. If Country A exports 10 Wheat to Country B in exchange for 4 Chips—an acceptable **terms of trade** ratio of `10 / 4 = 2.5` Wheat per Chip, strictly between 2 and 3 Wheat—Country A consumes 20 Wheat and 4 Chips (2 more Wheat than before), while Country B consumes 10 Wheat and 1 Chip (6 more Wheat, though choosing a bundle with 2.5 Chips at 1 Chip = 2.5 Wheat leaves both strictly ahead on every good). Thus, voluntary exchange expands feasible consumption outside both nations\' individual frontiers. Importantly, these same comparative-advantage principles apply inside domestic economies as well: surgeons hire administrative assistants, and regions specialize in software, agriculture, or aerospace according to local human capital and natural resources. Whenever technology or transportation costs fall, new comparative advantages emerge and trade patterns shift—creating higher aggregate real income alongside distributional debates over how societies support workers transitioning out of shrinking industries into growing sectors. Ultimately, mastering both output (*OOO*) and input (*IOU*) comparative-advantage calculations equips students to identify mutually beneficial terms of trade and recognize why open exchange expands consumption possibilities beyond domestic resource limits for both large and small trading partners alike, while informing trade policy debates over tariffs, worker retraining, and domestic industrial resilience across changing global supply chains and geopolitical eras.'
        ]
      }
    ),
    S(
      'Marginal Analysis & Consumer Choice',
      [
        'Rational decision-makers maximize net benefit by equating marginal benefit and marginal cost (MB = MC).',
        'Diminishing marginal utility explains downward-sloping marginal benefit curves while sunk costs remain irrelevant.',
        'Consumers allocate limited income along a budget constraint using the utility-maximizing rule (MU_x / P_x = MU_y / P_y).',
        'Behavioral economics highlights cognitive limits and imperfect information alongside rational marginal incentives.',
      ],
      [
        ['marginal benefit (MB)', 'Additional utility or dollar gain from consuming or producing one more unit.'],
        ['marginal cost (MC)', 'Additional dollar or opportunity cost of one more unit.'],
        ['incentives', 'Rewards or penalties—prices, wages, taxes, or subsidies—that alter marginal decisions.'],
        ['diminishing marginal utility', 'Law that each extra unit consumed yields smaller added satisfaction than the preceding unit.'],
        ['sunk costs', 'Unrecoverable past outlays that rational actors exclude from marginal cost–benefit decisions.'],
        ['cost–benefit analysis', 'Comparing MB and MC unit by unit to identify the net-benefit-maximizing quantity (MB = MC).'],
        ['budget constraint', 'Linear boundary `Income = (P_x * Q_x) + (P_y * Q_y)` showing all affordable bundles given income and prices.'],
        ['utility-maximizing rule', 'Optimal allocation condition where marginal utility per dollar is equalized across all goods (`MU_x / P_x = MU_y / P_y`).'],
        ['utils per dollar', 'Marginal utility divided by price (`MU / P`), measuring satisfaction gained per extra dollar spent on a good.'],
      ],
      ['econ-g12-u1-mb-mc-intersection'],
      [
        P(
          'Rational Optimization vs. Behavioral Economics',
          'Comparing Viewpoints',
          'Contrast neoclassical marginal-utility optimization (`MU_x/P_x = MU_y/P_y`) with behavioral findings on sunk-cost bias and bounded rationality.'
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
          ),
          F(
            'form-econ-2-2-budget-constraint',
            'Budget Constraint',
            'Income = (P_x × Q_x) + (P_y × Q_y)',
            '\\text{Income} = (P_x \\cdot Q_x) + (P_y \\cdot Q_y)',
            'P_x, P_y = prices of goods X and Y; Q_x, Q_y = quantities purchased'
          )
        ],
        paragraphs: [
          '## Marginal Cost–Benefit Analysis and Sunk Costs',
          'Microeconomic optimization rests on **cost–benefit analysis** at the margin: continue any activity while **marginal benefit (MB)** exceeds **marginal cost (MC)**, and stop at `MB = MC` (`Q*` on the graph). Going past `Q*` reduces net welfare because `MC > MB`. Rational actors also ignore **sunk costs**: a nonrefundable factory lease or concert ticket cannot be recovered, so only future marginal costs and benefits matter.',
          '## Diminishing Utility and the Utility-Maximizing Rule',
          'Because of **diminishing marginal utility**, each extra unit yields fewer additional utils. To maximize satisfaction within a **budget constraint** (`Income = P_x·Q_x + P_y·Q_y`), consumers apply the **utility-maximizing rule**, comparing **utils per dollar** (`MU / P`) until `MU_x / P_x = MU_y / P_y` and all income is spent.',
          '## Worked Numeric Example: Utils per Dollar',
          'Suppose a student has \$20 to spend on Good X (`$4`, with MU = 24, 20, 16, 12) and Good Y (`$2`, with MU = 14, 12, 10, 8, 6). Dividing MU by price gives `MU_x / P_x` = 6, 5, 4, 3 utils/\$ and `MU_y / P_y` = 7, 6, 5, 4, 3 utils/\$. Buying dollar by dollar toward the highest utils/\$ yields 1st Y (7), 1st X and 2nd Y (6), 2nd X and 3rd Y (5), and 3rd X and 4th Y (4)—spending `(3 × $4) + (4 × $2) = $20` where `MU_x / P_x = MU_y / P_y = 4` utils/\$. If `P_x` rises, `MU_x / P_x` falls, creating strong **incentives** to substitute toward Y.',
          '> **Competing Viewpoints.** Neoclassical economists note that marginal rules accurately predict market demand shifts when prices or taxes change. Behavioral economists counter that bounded rationality, framing effects, and present bias often prevent real households from calculating utils per dollar cleanly.',
          '## Bridge to Supply, Demand, and Firm Theory',
          'This marginal framework underpins both the downward-sloping demand curve in Unit 2 and profit maximization (`MR = MC`) for firms in Unit 3.',
          '## Policy Applications: Taxes, Subsidies, and Opportunity Cost',
          'Marginal analysis also explains how government policies alter household and firm behavior through **incentives**. A per-unit carbon tax raises the **marginal cost (MC)** of emitting pollutants, shifting the MC curve upward and reducing the optimal quantity `Q*` where `MB = MC` without banning energy use outright. Conversely, a clean-tech subsidy or tuition tax credit lowers effective marginal cost, encouraging higher adoption. Similarly, when a firm evaluates whether to run a third factory shift, it ignores **sunk costs** such as past building construction outlays and compares only the extra revenue (`MB`) against extra overtime wages and electricity (`MC`). By linking **budget constraint** geometry, **utils per dollar**, and `MB = MC` optimization, Unit 1 establishes the analytical toolkit used across all microeconomic and macroeconomic models in Semester 2. Whether analyzing a household choosing groceries under inflation, a firm deciding how many workers to hire, or a central bank weighing the marginal benefits and costs of interest-rate changes, rational marginal analysis clarifies how incentives shape behavior. Even when behavioral economics reveals real-world biases such as framing or loss aversion, comparing actual choices against the `MB = MC` and `MU_x / P_x = MU_y / P_y` benchmarks helps economists diagnose errors and design smarter institutions—from automatic retirement savings to transparent pricing disclosures. Whether evaluating a business shift schedule, a consumer grocery budget, or a government tax credit, marginal analysis remains the unifying logic of rational choice across microeconomics and macroeconomics alike, linking individual decisions to market outcomes, firm pricing, tax policy, resource efficiency, and public policy across generations, proving why marginal thinking anchors both microeconomics and macroeconomics in every market economy worldwide today, from local family budgets to national central banks.'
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
