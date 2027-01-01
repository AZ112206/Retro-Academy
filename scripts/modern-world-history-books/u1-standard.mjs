// u1-standard.mjs — Grade 10 Modern World History [Standard], Unit 1
// The World in 1750 & Early Global Connections (Pre-1750 – ~1750 CE)
// 1 chapter, 2 sections.
import { S, C, R, P } from './authoring.mjs';

export default {
  title: 'Unit 1: The World in 1750 & Early Global Connections',
  summary:
    'A snapshot of the world around 1750: how powerful Eurasian land empires and emerging European maritime networks governed diverse societies, traded silver and goods across oceans, and shaped early global connections.',
  chapters: [
    C(
      'Land Empires & Maritime Networks in 1750',
      'In 1750, how did land-based empires across Eurasia and emerging European maritime empires compare in power, trade, and global influence?',
      R({
        vocabCheck: [
          'Explain how the Qing Dynasty and the Ottoman Empire each governed large, diverse populations as a land-based empire.',
          'Compare the way power was organized in the Tokugawa Shogunate with an absolute monarchy in Europe.',
          'Describe the role of the Mughal Empire in South Asian trade and culture around 1750.',
          'Explain how a maritime empire used sea routes and colonies differently from a land-based empire.',
          'Show how mercantilism shaped Triangular Trade across the Atlantic Ocean.',
          'Trace how the Columbian Exchange and the global flow of silver connected the Americas, Europe, and Asia in global trade.'
        ],
        checkUnderstanding: [
          'Why were Eurasian land-based empires such as the Qing, Mughal, and Ottoman empires still the wealthiest and most populous powers in 1750?',
          'How did European maritime empires use mercantilism and Triangular Trade to build wealth from overseas colonies?',
          'Why did silver mined in the Americas often end up in China and India by 1750?'
        ],
        discussion: [
          'In 1750, which type of power held greater global influence—the vast land-based empires of Eurasia or the expanding European maritime empires? Support your argument with specific examples of governance, military reach, and trade.'
        ]
      }),
      [
        S(
          'Major Land Empires & Societies in 1750',
          [
            'In 1750, most of the world’s population and wealth lived inside large Eurasian land-based empires, including the Qing Dynasty in China, the Mughal Empire in India, and the Ottoman Empire across the Mediterranean and Middle East.',
            'Qing China was the world’s largest economy in 1750, ruled by Manchu emperors who used Confucian officials and strict border controls to govern hundreds of millions of people.',
            'In Japan, the Tokugawa Shogunate maintained over two centuries of peace and social order by limiting foreign contact and keeping regional lords under close watch.',
            'Across much of Europe, monarchs practiced absolute monarchy, claiming total authority over law, taxes, and armies while competing with rival kingdoms for territory and prestige.'
          ],
          [
            [
              'Qing Dynasty',
              'The Manchu-led dynasty that ruled China from 1644 to 1912, presiding over a massive population, booming agriculture, and strict regulation of foreign trade in 1750.'
            ],
            [
              'Mughal Empire',
              'A major South Asian empire founded in 1526 that united much of the Indian subcontinent and remained a center of textile production and trade, even as regional rulers gained power by 1750.'
            ],
            [
              'Ottoman Empire',
              'A powerful land-based empire centered in Anatolia that controlled parts of southeastern Europe, North Africa, and the Middle East in 1750.'
            ],
            [
              'Tokugawa Shogunate',
              'The military government that ruled Japan from 1603 to 1868, maintaining internal peace while tightly restricting foreign trade and travel.'
            ],
            [
              'absolute monarchy',
              'A system of government in which a king or queen holds unlimited power over the state, laws, and armed forces without constitutional limits.'
            ],
            [
              'land-based empire',
              'An empire that expands and maintains control primarily over contiguous territory across land using armies, roads, and centralized bureaucracy.'
            ]
          ],
          ['hist-g10-u1-world-1750-map', 'hist-g10-u1-empires-comparison'],
          [
            P(
              "Qianlong Emperor's Letter to King George III (1793 preview)",
              'Imperial Edict · Comparing Viewpoints',
              'Emperor Qianlong writes to the British king from a position of imperial confidence, explaining why China already possesses everything it needs. How does this edict reflect the Qing view of its own power compared with European kingdoms?'
            ),
            P(
              'European Diplomatic Account of the Ottoman Court',
              'Diplomatic Letter · Comparing Viewpoints',
              'A European envoy describes the ceremony, wealth, and military discipline of the Ottoman sultan’s court in Istanbul. What details reveal both admiration and rivalry in how European observers viewed Eurasian land empires?'
            )
          ]
        ),
        S(
          'Global Trade, Silver & Maritime Networks in 1750',
          [
            'By 1750, European nations such as Britain, France, Spain, and Portugal had built maritime empires linked by armed merchant ships, coastal forts, and overseas colonies.',
            'The Columbian Exchange continued to reshape diets, populations, and environments worldwide as American crops like potatoes and maize spread to Afro-Eurasia while Afro-Eurasian livestock and diseases transformed the Americas.',
            'Under mercantilism, European governments promoted Triangular Trade—exchanging manufactured goods, enslaved Africans, and colonial cash crops like sugar and tobacco—to accumulate gold and silver.',
            'Global trade in 1750 was powered by silver mined in the Americas, much of which flowed across the Atlantic and Pacific to pay for Chinese silk, porcelain, and tea as well as Indian cotton textiles.'
          ],
          [
            [
              'maritime empire',
              'An empire built and maintained through sea power, naval fleets, coastal trading posts, and overseas colonies rather than contiguous land borders.'
            ],
            [
              'Columbian Exchange',
              'The transatlantic transfer of plants, animals, people, and diseases between the Americas and Afro-Eurasia that began after 1492 and continued reshaping societies in 1750.'
            ],
            [
              'Triangular Trade',
              'A three-part Atlantic trading system in which European goods were traded for enslaved Africans, who were forced to work on American plantations producing sugar, cotton, and tobacco for Europe.'
            ],
            [
              'mercantilism',
              'An economic policy in which European states sought to maximize national wealth by controlling colonial trade, limiting imports, and stockpiling gold and silver.'
            ],
            [
              'global trade',
              'The worldwide exchange of raw materials, manufactured goods, and precious metals linking the Americas, Europe, Africa, and Asia.'
            ],
            [
              'silver',
              'A precious metal mined heavily in Spanish America and Japan that served as the main currency connecting European merchants with Asian markets in 1750.'
            ]
          ],
          ['hist-g10-u1-silver-trade-flow'],
          [
            P(
              'European Mercantilist Trade Charter',
              'Trade Charter · Comparing Viewpoints',
              'A royal charter grants a European trading company monopoly rights to ship colonial goods and protect sea lanes in the name of the crown. How does this document show the link between state power and overseas profit?'
            ),
            P(
              'Qing Coastal Trade & Canton Perspective',
              'Coastal Merchant / Official Account · Comparing Viewpoints',
              'A Chinese official and merchant account explains why foreign traders were confined to the port of Canton and paid in silver for tea and porcelain. How does this perspective contrast with European mercantilist goals?'
            )
          ]
        )
      ]
    )
  ]
};
