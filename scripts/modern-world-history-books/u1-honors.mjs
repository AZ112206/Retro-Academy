// u1-honors.mjs — Grade 10 Modern World History [Honors], Unit 1
// Unit 1: The World in 1750 & Early Global Connections (Pre-1750 – ~1750 CE)
// 1 chapter, 2 sections. Adds cross-regional comparisons, silver-flow context, and honors-level synthesis.
import { S, C, R, P } from './authoring.mjs';

export default {
  title: 'Unit 1: The World in 1750 & Early Global Connections',
  summary: 'In 1750, Eurasian land-based empires—including the Qing, Mughal, Ottoman, Safavid, and Russian empires—still commanded the largest populations and shares of global production, while European maritime empires expanded oceanic trade, silver flows, and mercantilist networks across the Atlantic and Indian Oceans.',
  chapters: [
    C(
      'Land Empires & Maritime Networks in 1750',
      'In 1750, how did land-based empires across Eurasia and emerging European maritime empires compare in power, trade, and global influence?',
      R({
        vocabCheck: [
          'Explain how a land-based empire such as the Qing Dynasty or Ottoman Empire differed in territorial structure and governance from a European maritime empire.',
          'How did the Qianlong Emperor use the Canton system to regulate European access to Chinese markets?',
          'Compare how Louis XIV exercised absolute monarchy in France with how the Tokugawa Shogunate structured feudalism (Japan) to maintain domestic stability.',
          'Identify the geographic heartlands and religious or cultural traditions of the Mughal Empire, Safavid Empire, and Russian Empire in 1750.',
          'Explain how mercantilism encouraged European states to grant a trade monopoly to joint-stock companies (EIC/VOC).',
          'Trace how the Manila galleons connected silver mining in the Americas to global trade networks in East Asia.',
          'Describe the relationship between the Columbian Exchange, the commercial revolution, and the rise of a transatlantic economy.',
          'How did Triangular Trade and the Middle Passage link enslaved African labor to European wealth and plantation production in the Americas?',
          'Compare how Asian land empires and European maritime powers each benefited from or sought to control silver flows in 1750.'
        ],
        timelineOrder: [
          'Ottoman forces capture Constantinople (1453), consolidating control over eastern Mediterranean overland trade routes and prompting European states to seek sea routes to Asia.',
          'Columbus reaches the Americas (1492), initiating the Columbian Exchange and opening transatlantic colonization and silver extraction.',
          'Spanish Manila galleons begin regular Pacific voyages (1565), linking American silver mines directly to Ming and Qing markets in East Asia.',
          'The English and Dutch East India Companies are chartered (1600–1602), using state-backed monopolies and joint-stock capital to expand European maritime trade in Asia.',
          'By c. 1750, the Qing Dynasty under the Qianlong Emperor restricts European merchants to Guangzhou under the Canton system, while European maritime empires compete for Atlantic and Indian Ocean trade.'
        ],
        visualAnalysis: [
          'Examine the 1750 global GDP share chart (hist-g10-u1-gdp-share-1750). Which two regions accounted for the largest shares of world economic output in 1750, and how does this data challenge the assumption that Europe already dominated the global economy?',
          'Compare the 1750 world empires map (hist-g10-u1-world-1750-map) with the silver trade flow diagram (hist-g10-u1-silver-trade-flow). How did Asian land-based empires and European maritime empires occupy different roles in the global silver economy?'
        ],
        checkUnderstanding: [
          'Why did Eurasian land-based empires such as the Qing, Mughal, and Ottoman states remain wealthier and more populous than European kingdoms in 1750?',
          'How did gunpowder weaponry, centralized taxation, and religious or bureaucratic legitimacy enable land-based empires to govern diverse populations?',
          'What economic and political motives drove European states to adopt mercantilism and charter joint-stock companies for overseas expansion?',
          'How did the demand for silver in China and India reshape labor systems, oceanic shipping, and colonial rivalries across the Atlantic and Pacific worlds?'
        ],
        discussion: [
          'In 1750, Qing China and Mughal India produced a far greater share of global manufacturing than Western Europe. Why did European states nevertheless gain disproportionate leverage over oceanic trade routes?',
          'Compare the strategies of selective engagement (such as the Canton system) and strict seclusion (such as Tokugawa Japan) in responding to European maritime traders. Which approach better protected state sovereignty in 1750, and at what cost?'
        ],
        writingPrompt: 'Write a well-structured comparative paragraph comparing land-based empires across Eurasia with emerging European maritime empires in 1750. Address how each type of empire built political authority, organized trade, and projected global influence, using at least four vocabulary terms and evidence from the unit.'
      }),
      [
        S(
          'Major Land Empires & Societies in 1750',
          [
            'In 1750, the world’s largest populations, cities, and manufacturing centers were concentrated in Eurasian land-based empires—especially the Qing Dynasty in East Asia, the Mughal Empire in South Asia, and the Ottoman Empire spanning the eastern Mediterranean.',
            'Under the Qianlong Emperor (r. 1735–1796), the Qing Dynasty reached its greatest territorial extent and managed foreign maritime trade through the Canton system, restricting European merchants to Guangzhou.',
            'Across Eurasia, land-based empires relied on gunpowder armies, centralized bureaucracies, and religious or dynastic legitimacy—from Sunni Ottoman sultans and Shi’a Safavid shahs to Russian tsars and French absolute monarchy under Louis XIV.',
            'In South Asia, the Mughal Empire blended Persian, Turkic, and South Asian traditions and remained a global textile powerhouse, even as regional governors and European trading posts began testing imperial authority by the mid-1700s.',
            'In East Asia, the Tokugawa Shogunate maintained over two centuries of domestic peace through rigid social hierarchy and Japanese feudalism, strictly limiting foreign contact to a few closely supervised ports such as Nagasaki.'
          ],
          [
            ['Qing Dynasty', 'The Manchu-led imperial dynasty (1644–1912) that expanded China’s borders into Inner Asia and presided over major population and commercial growth in 1750.'],
            ['Mughal Empire', 'An Islamic empire in South Asia (1526–1857) renowned for monumental architecture, religious diversity, and leading global cotton textile production.'],
            ['Ottoman Empire', 'A transcontinental Islamic empire (c. 1299–1922) centered in Anatolia that controlled key overland trade crossroads between Europe, North Africa, and Southwest Asia.'],
            ['Tokugawa Shogunate', 'The military government of Japan (1603–1868) that unified the archipelago, enforced strict social order, and tightly restricted foreign trade and travel.'],
            ['absolute monarchy', 'A political system in which a hereditary ruler claims supreme, unchecked authority over law, taxation, and military power, often justified by divine right.'],
            ['land-based empire', 'A state that expands primarily across contiguous territory, relying on overland armies, agricultural taxation, and regional administration to govern diverse peoples.'],
            ['Safavid Empire', 'A Persian Shi’a Islamic empire (1501–1736) positioned between the Ottoman and Mughal empires, remembered for silk production, state-sponsored Shi’ism, and artistic patronage.'],
            ['Russian Empire', 'An expanding Eurasian empire stretching from Eastern Europe across Siberia to the Pacific, built through fur trade, serf labor, and autocratic tsarist rule.'],
            ['Canton system', 'The Qing policy (1757–1842) confining European maritime trade to the single southern port of Guangzhou (Canton) under licensed Chinese merchant guilds.'],
            ['Qianlong Emperor', 'The fourth Qing emperor (r. 1735–1796), under whom China achieved peak territorial size, economic prosperity, and strict regulation of European trade.'],
            ['Louis XIV', 'The Bourbon king of France (r. 1643–1715), known as the "Sun King," whose palace at Versailles and centralized administration exemplified European absolute monarchy.'],
            ['feudalism (Japan)', 'A hereditary system under the Tokugawa Shogunate in which daimyo lords and samurai warriors held land and status in exchange for loyalty and military service to the shogun.']
          ],
          ['hist-g10-u1-world-1750-map', 'hist-g10-u1-empires-comparison', 'hist-g10-u1-gdp-share-1750'],
          [
            P(
              "Qianlong Emperor's Letter to King George III (1793 preview)",
              'Imperial Edict / Diplomatic Letter (Comparing Viewpoints)',
              'Preview how Qing rulers viewed China as self-sufficient and positioned European traders as tribute-bearing outsiders rather than equal partners.'
            ),
            P(
              'European Diplomatic Account of the Ottoman or Mughal Court',
              'Diplomatic Memoir / Travelogue (Comparing Viewpoints)',
              'Compare how European envoys described the wealth, ceremony, and military power of Eurasian land empires before European industrial dominance.'
            )
          ]
        ),
        S(
          'Global Trade, Silver & Maritime Networks in 1750',
          [
            'By 1750, European states such as Britain, France, Spain, Portugal, and the Dutch Republic had built oceanic maritime empires that linked the Americas, Africa, Europe, and Asia through regular sea lanes.',
            'Following the Columbian Exchange, European powers practiced mercantilism—seeking a favorable balance of trade and bullion reserves by granting monopoly charters to joint-stock companies such as the British EIC and Dutch VOC.',
            'A commercial revolution transformed European finance through banking, maritime insurance, and joint-stock investment, fueling fierce competition over Caribbean sugar islands and Indian Ocean spice and textile ports.',
            'The transatlantic economy depended on Triangular Trade and the brutal Middle Passage, which forcibly transported millions of enslaved Africans to labor on American sugar, tobacco, and rice plantations.',
            'American silver mined at Potosí and in Mexico flowed across both the Atlantic and the Pacific via Spanish Manila galleons, ultimately concentrating in Qing China and Mughal India to pay for porcelain, silk, tea, and cotton textiles.'
          ],
          [
            ['maritime empire', 'A sea-based empire that projects power across oceans through naval fleets, coastal trading posts, and overseas colonies rather than contiguous land borders.'],
            ['Columbian Exchange', 'The post-1492 global transfer of plants, animals, people, technologies, and diseases between the Americas and Afro-Eurasia, reshaping diets, populations, and ecosystems.'],
            ['Triangular Trade', 'The interconnected Atlantic trading system linking European manufactured goods, enslaved Africans, and American plantation commodities such as sugar and tobacco.'],
            ['mercantilism', 'An early modern economic theory holding that national power depends on accumulating precious metals and maintaining a favorable balance of trade through state regulation.'],
            ['global trade', 'Long-distance commercial exchange connecting every inhabited continent through integrated oceanic shipping routes, bullion flows, and regional specialization.'],
            ['silver', 'The primary global currency of the early modern era, mined in Spanish America and Japan and demanded in vast quantities by Chinese and South Asian markets.'],
            ['joint-stock companies (EIC/VOC)', 'State-chartered corporations such as the British East India Company (EIC) and Dutch East India Company (VOC) that pooled investor capital and held armed trading monopolies in Asia.'],
            ['Manila galleons', 'Annual Spanish treasure ships sailing between Acapulco in Mexico and Manila in the Philippines, exchanging American silver for Chinese silk, porcelain, and spices.'],
            ['Middle Passage', 'The horrific transatlantic voyage across which millions of enslaved Africans were forcibly transported in crowded ship holds to the Americas.'],
            ['commercial revolution', 'The rapid expansion of European banking, credit, insurance, and long-distance maritime commerce between the 16th and 18th centuries.'],
            ['monopoly', 'Exclusive state-granted control over a trade route, commodity, or regional market, shielding chartered companies from domestic and foreign competitors.'],
            ['transatlantic economy', 'The integrated Atlantic basin system of European capital, African forced labor, and American plantation and mining production that enriched port cities across Europe.']
          ],
          ['hist-g10-u1-silver-trade-flow'],
          [
            P(
              'European Mercantilist Trade Charter / Merchant Account',
              'Commercial Charter / Merchant Record (Comparing Viewpoints)',
              'Examine how European joint-stock directors and state officials justified monopoly privileges, armed shipping, and colonial bullion extraction.'
            ),
            P(
              'Qing/Asian Coastal Trade Perspective',
              'Coastal Official Memorial / Merchant Account (Comparing Viewpoints)',
              'Compare how Chinese coastal officials and Asian merchants viewed silver inflows, foreign ship arrivals, and the regulation of port commerce.'
            )
          ]
        )
      ]
    )
  ]
};
