// u1-advanced.mjs — Grade 10 Modern World History [Advanced], Unit 1
// Unit 1: The World in 1750 & Early Global Connections (Pre-1750 – ~1750 CE)
// 1 chapter, 2 sections. Rigorous comparative analysis, historiography, and document-based writing.
import { S, C, R, P } from './authoring.mjs';

export default {
  title: 'Unit 1: The World in 1750 & Early Global Connections',
  summary:
    'A comparative examination of the world around 1750 CE: how Eurasian land-based empires maintained demographic, military, and manufacturing supremacy while European maritime states used mercantilism, joint-stock companies, silver flows, and coerced labor to build interconnected oceanic networks.',
  chapters: [
    C(
      'Land Empires & Maritime Networks in 1750',
      'In 1750, how did land-based empires across Eurasia and emerging European maritime empires compare in power, trade, and global influence?',
      R({
        vocabCheck: [
          'Distinguish between a land-based empire and a maritime empire using two 1750 examples, and explain how each projected power across space.',
          'Explain how the Qing tributary system and the Canton system operated together to regulate foreign diplomacy and maritime commerce.',
          'Compare how the Ottoman millet system and the Mughal mansabdar system managed religious diversity and elite loyalty within multiethnic empires.',
          'Analyze why tax farming in the Ottoman Empire and serfdom (Russia) initially stabilized state revenue or labor but created long-term structural vulnerabilities.',
          'Explain how Louis XIV used the divine right of kings and absolutist court politics to centralize authority, and contrast that with Tokugawa sankin-kotai.',
          'Define the global silver cycle and explain how mining at Potosí & Mexico financed European participation in Asian markets.',
          'Explain how the trade imbalance (Europe ↔ China) shaped European reliance on bullion rather than manufactured exports in 1750.',
          'Contrast chartered monopolies such as joint-stock companies (EIC/VOC) with state-directed trade under the Manila galleons.',
          'Explain how the Atlantic plantation complex depended on chattel slavery and the Middle Passage, and how this system drove the African diaspora.',
          'Trace how mercantilism, the commercial revolution, and the Columbian Exchange transformed the transatlantic economy into an integrated capitalist-imperial network.'
        ],
        timelineOrder: [
          'c. 1450–1500: Ottoman expansion across the eastern Mediterranean and early Iberian oceanic voyages link Afro-Eurasia and the Americas, initiating the Columbian Exchange.',
          '1545–1571: Discovery of rich silver deposits at Potosí & Mexico and the founding of Manila (1571) establish the transpacific Manila galleons and the global silver cycle.',
          '1600–1603: Chartering of the English (EIC) and Dutch (VOC) joint-stock companies institutionalizes armed maritime monopolies, while the Tokugawa Shogunate consolidates feudalism (Japan) and sankin-kotai.',
          '1644–1683: Manchu forces establish the Qing Dynasty and lift coastal bans after consolidating Taiwan, expanding tributary diplomacy and silver-backed tax collection.',
          '1661–1725: Louis XIV exemplifies divine right absolute monarchy in France while Peter the Great modernizes the Russian Empire and deepens serfdom (Russia) to fund military reform.',
          'c. 1750–1757: Qianlong Emperor oversees peak Qing territorial reach and restricts European merchants to the Canton system, even as European maritime empires rival land empires in oceanic reach.'
        ],
        visualAnalysis: [
          'Examine the 1750 world map (hist-g10-u1-world-1750-map): Compare the contiguous territorial footprint of Eurasian land-based empires (Qing, Russian, Ottoman, Mughal) with the coastal enclaves and oceanic corridors of European maritime empires. What geographic advantages and vulnerabilities did each spatial model carry?',
          'Analyze the 1750 global manufacturing and GDP share bar chart (hist-g10-u1-gdp-share-1750): Why did Qing China and Mughal India together account for more than half of world manufacturing output in 1750, and how does this data challenge Eurocentric assumptions about global power on the eve of industrialization?'
        ],
        sourceAnalysis: [
          "Compare Qianlong Emperor's Letter to King George III (1793 preview) with the European Diplomatic Account of the Ottoman or Mughal Court: How do both sources reveal competing imperial hierarchies, and why did Eurasian rulers view European envoys through the lens of tribute or courtly subordination rather than equal sovereignty?",
          'Compare the European Mercantilist Trade Charter / Merchant Account with the Qing/Asian Coastal Trade Perspective: How did European merchants justify armed monopoly and bullion-seeking trade, whereas Qing coastal officials prioritized social order, revenue regulation, and containment of foreign maritime disruption?'
        ],
        checkUnderstanding: [
          'Evaluate the administrative strategies used by land-based empires in 1750: how did gunpowder weaponry, bureaucratic recruitment (such as the mansabdar system), and religious accommodation (such as the millet system) sustain imperial rule over vast populations?',
          'Compare the mechanisms of elite control in Tokugawa Japan (feudalism and sankin-kotai) and Bourbon France (divine right of kings under Louis XIV). Which system more effectively prevented regional rebellion, and at what fiscal or social cost?',
          'Trace the causal chain connecting American silver extraction in Potosí & Mexico, European commercial revolution institutions, and Qing China’s tax and monetary systems. Why did silver act as the connective tissue of the 1750 world economy?',
          'Analyze how the Atlantic plantation complex and chattel slavery linked European consumer demand, African forced migration (the African diaspora), and imperial rivalry in the transatlantic economy.'
        ],
        discussion: [
          'Structured Debate 1 — Where Did True Global Power Lie in 1750?: Resolved, that in 1750 Eurasian land-based empires (especially the Qing and Ottoman states) remained fundamentally stronger than European maritime empires. Argue both sides using demographic, manufacturing, fiscal, and naval-projection evidence.',
          'Structured Debate 2 — Coercion vs. Commerce in Early Globalization: To what extent was the 1750 global economy driven by free-flowing commercial integration versus state-backed violence, chartered monopolies, and chattel slavery? Defend your position with specific examples from both Atlantic and Asian trade networks.'
        ],
        writingPrompt:
          'CCOT / MINI-DBQ SHORT ESSAY: Using two primary sources from this chapter—comparing either the diplomatic/courtly perspectives in Section 1.1 or the maritime trade perspectives in Section 1.2—write a concise analytical essay evaluating the global balance of power in 1750. Develop a defensible thesis that addresses both continuity (the enduring strength of Eurasian land empires and Asian manufacturing) and change (the rise of armed European maritime networks, silver circulation, and Atlantic coercive labor), supporting your argument with specific evidence from both sources and broader historical context.'
      }),
      [
        S(
          'Major Land Empires & Societies in 1750',
          [
            'In 1750, Eurasia was dominated by massive contiguous land-based empires—the Qing Dynasty, Mughal Empire, Ottoman Empire, Safavid Empire (in fragmented post-Safavid transition), and Russian Empire—that commanded the majority of the world’s population, agricultural wealth, and manufacturing output.',
            'Imperial rulers legitimized and administered diverse populations through distinct institutional frameworks: the Qing tributary system and Banner armies, the Ottoman millet system and tax farming, and the Mughal mansabdar system of ranked military-administrative service.',
            'Under the Qianlong Emperor (r. 1735–1796), the Qing Dynasty reached its greatest territorial extent in Inner Asia while funneling Western maritime trade through the tightly regulated Canton system.',
            'In Europe and East Asia, rulers consolidated central authority through contrasting hierarchies: Louis XIV’s absolute monarchy rested on the divine right of kings and court patronage, the Russian Empire paired autocracy with the expansion of serfdom (Russia), and the Tokugawa Shogunate stabilized feudalism (Japan) through sankin-kotai.',
            'By 1750, however, several land-based empires faced mounting fiscal and structural pressures—including Ottoman tax farming decentralization, Mughal regional fragmentation after Aurangzeb, and rigid social orders—that would later shape their encounters with European maritime powers.'
          ],
          [
            ['Qing Dynasty', 'Manchu-led imperial dynasty (1644–1912) that ruled China and Inner Asia, reaching peak territorial size and economic output in the mid-eighteenth century.'],
            ['Mughal Empire', 'South Asian Islamic gunpowder empire (1526–1857) renowned for its textile manufacturing, monumental architecture, and administration over a predominantly Hindu population, though increasingly decentralized after 1707.'],
            ['Ottoman Empire', 'Transcontinental Islamic empire (c. 1299–1922) spanning southeastern Europe, Anatolia, the Levant, and North Africa, governing diverse communities through imperial law and religious autonomy.'],
            ['Tokugawa Shogunate', 'Military government (1603–1868) that unified Japan under hereditary shoguns, enforcing internal peace, strict social hierarchy, and tightly restricted foreign contact.'],
            ['absolute monarchy', 'A centralized form of government in which a monarch claims supreme, unchecked political authority, exemplified in Europe by Bourbon France.'],
            ['land-based empire', 'A state that expands primarily across contiguous landmass using overland armies, bureaucracy, and agrarian taxation rather than distant oceanic colonies.'],
            ['Safavid Empire', 'Shi’a Islamic empire centered in Persia (1501–1736) whose rivalry with the Sunni Ottomans hardened sectarian borders in West Asia and left a contested political legacy by 1750.'],
            ['Russian Empire', 'Vast Eurasian empire stretching from Eastern Europe across Siberia to the Pacific, modernized militarily under Peter the Great while remaining economically agrarian.'],
            ['Canton system', 'Qing trade policy (formalized in 1757) restricting all Western maritime commerce to the single port of Guangzhou (Canton) under licensed Chinese merchant guilds (Cohong).'],
            ['Qianlong Emperor', 'Fourth Qing ruler of China (r. 1735–1796) whose reign combined military expansion into Xinjiang and Tibet with immense domestic prosperity and strict oversight of foreign trade.'],
            ['Louis XIV', 'King of France (r. 1643–1715), the “Sun King,” who centralized royal power at Versailles, weakened the independent nobility, and became the archetype of European absolutism.'],
            ['feudalism (Japan)', 'Decentralized socio-military order in which regional lords (daimyo) and samurai warriors owed loyalty to the shogun in exchange for land rights and stipends.'],
            ['tributary system', 'Sinocentric diplomatic framework in which neighboring states acknowledged Qing cultural and political supremacy through ritual gifts in exchange for trade privileges and security.'],
            ['millet system', 'Ottoman administrative arrangement granting recognized non-Muslim religious communities (such as Orthodox Christians, Armenians, and Jews) internal legal, educational, and tax autonomy under community leaders.'],
            ['tax farming', 'Fiscal practice (notably i̇ltizam in the Ottoman Empire) in which the state auctioned the right to collect taxes to private financiers, providing immediate cash but often fostering local corruption and peasant exploitation.'],
            ['mansabdar system', 'Mughal bureaucratic-military ranking system in which officials received numerical ranks (mansabs) and temporary land-revenue assignments (jagirs) rather than hereditary fiefs.'],
            ['divine right of kings', 'Political doctrine asserting that a monarch derives authority directly from God and is therefore accountable only to divine judgment, not to subjects or parliaments.'],
            ['serfdom (Russia)', 'Coercive legal status binding Russian peasants to noble estates and state obligations, intensified in the seventeenth and eighteenth centuries to sustain noble service and military expansion.'],
            ['sankin-kotai', 'Tokugawa “alternate attendance” policy requiring daimyo lords to reside in Edo every other year and leave families as hostages, draining noble wealth and preventing rebellion.']
          ],
          ['hist-g10-u1-world-1750-map', 'hist-g10-u1-empires-comparison', 'hist-g10-u1-gdp-share-1750'],
          [
            P(
              "Qianlong Emperor's Letter to King George III (1793 preview)",
              'Imperial Edict (Comparing Viewpoints)',
              'Although issued in 1793, Qianlong’s dismissal of British requests for open ports and a resident ambassador crystallizes the 1750 Qing worldview: China as self-sufficient center of a tributary order rather than one nation among equals. Compare how Qianlong frames British merchants as distant petitioners seeking imperial favor.'
            ),
            P(
              'European Diplomatic Account of the Ottoman or Mughal Court',
              'Diplomatic Dispatch (Comparing Viewpoints)',
              'Eighteenth-century European envoys to Istanbul or Delhi recorded awe at imperial wealth and court ceremony alongside frustration over strict diplomatic protocol and gift-giving expectations. Contrast their assumptions of European commercial entitlement with the Eurasian courts’ assertion of territorial sovereignty.'
            )
          ]
        ),
        S(
          'Global Trade, Silver & Maritime Networks in 1750',
          [
            'While Eurasian land empires commanded continental production, European maritime empires—led by Britain, France, the Dutch Republic, Spain, and Portugal—built oceanic networks sustained by naval power, fortified trading posts, and mercantilist state policy.',
            'The global silver cycle served as the monetary engine of 1750 commerce: silver mined by coerced indigenous and African labor at Potosí & Mexico flowed eastward across the Atlantic to Europe and westward across the Pacific via Manila galleons to satisfy Ming/Qing tax and currency demand.',
            'Because European manufactured goods found limited demand in Asian markets, a persistent trade imbalance (Europe ↔ China) forced European merchants to pay for Chinese tea, silk, and porcelain predominantly in American silver.',
            'States accelerated the commercial revolution by granting chartered monopolies to joint-stock companies (EIC/VOC), which combined pooled private capital with sovereign powers to wage war, sign treaties, and control spice and textile routes.',
            'In the Atlantic basin, Triangular Trade and the Atlantic plantation complex generated immense European capital accumulation through chattel slavery, the Middle Passage, and the forced African diaspora, permanently linking ecological, demographic, and economic systems begun during the Columbian Exchange.'
          ],
          [
            ['maritime empire', 'A sea-based empire whose power rests on naval superiority, overseas colonies, and control of oceanic trade chokepoints rather than contiguous landmass.'],
            ['Columbian Exchange', 'The post-1492 global transfer of crops, domesticated animals, diseases, technologies, and peoples between the Americas and Afro-Eurasia.'],
            ['Triangular Trade', 'Multi-legged Atlantic commercial network linking European manufactured goods, enslaved Africans, and American plantation commodities such as sugar, tobacco, and cotton.'],
            ['mercantilism', 'Early modern economic doctrine holding that national power depends on accumulating bullion (gold and silver) and maintaining a favorable balance of trade through state regulation and colonial monopolies.'],
            ['global trade', 'Sustained, interconnected exchange of goods, capital, and commodities across all major world oceans and continents, fully linked by the sixteenth through eighteenth centuries.'],
            ['silver', 'Precious metal mined primarily in Spanish America and Japan that functioned as the principal international currency settling trade between Europe, the Americas, and East Asia.'],
            ['joint-stock companies (EIC/VOC)', 'State-chartered corporations—such as the English East India Company (EIC) and Dutch East India Company (VOC)—that pooled investor capital, limited individual risk, and exercised quasi-governmental military power abroad.'],
            ['Manila galleons', 'Annual Spanish treasure ships sailing between Acapulco (Mexico) and Manila (Philippines) from 1565 to 1815, exchanging American silver for Chinese silk, porcelain, and spices.'],
            ['Middle Passage', 'The brutal, high-mortality transatlantic voyage in which millions of enslaved Africans were transported in chains to the Americas.'],
            ['commercial revolution', 'Early modern expansion of European banking, credit, insurance, stock exchanges, and long-distance maritime trade from the sixteenth through eighteenth centuries.'],
            ['monopoly', 'Exclusive legal or military control over the supply, trade route, or sale of a commodity or region, eliminating rival competition.'],
            ['transatlantic economy', 'Integrated economic system connecting Europe, West and Central Africa, and the Americas through capital investment, coerced labor, and plantation exports.'],
            ['global silver cycle', 'Worldwide circuit in which American silver entered Europe and Manila, funded European and Asian trade deficits, and ultimately accumulated in silver-based Asian economies, especially Qing China.'],
            ['Potosí & Mexico', 'The principal Spanish American silver-mining complexes—Potosí in the Andes (modern Bolivia) and Zacatecas/Guanajuato in Mexico—whose output financed global trade at severe human and ecological cost.'],
            ['Atlantic plantation complex', 'Large-scale, export-oriented agricultural estates in the Caribbean, Brazil, and North America specializing in monoculture cash crops (especially sugar) worked by enslaved labor.'],
            ['African diaspora', 'The forced dispersion of millions of Africans across the Americas, Europe, and the Indian Ocean world through the slave trade, reshaping Atlantic cultures, languages, and economies.'],
            ['chattel slavery', 'A legal system in which enslaved human beings are treated as heritable, buyable, and sellable personal property with no legal personhood or freedom for their descendants.'],
            ['chartered monopolies', 'Exclusive commercial privileges granted by European monarchs to specific companies or guilds to trade in designated overseas regions in return for state revenue and naval support.'],
            ['trade imbalance (Europe ↔ China)', 'Structural deficit in which European consumers eagerly bought Chinese tea, silk, and porcelain while China demanded little from Europe except silver bullion.']
          ],
          ['hist-g10-u1-silver-trade-flow', 'hist-g10-u1-timeline-bridge'],
          [
            P(
              'European Mercantilist Trade Charter / Merchant Account',
              'Commercial Charter / Merchant Memoir (Comparing Viewpoints)',
              'Chartered company directors and mercantilist writers framed armed monopolies, fortified factories, and bullion accumulation as vital instruments of national rivalry and wealth. Examine how this perspective treats maritime trade as zero-sum state competition.'
            ),
            P(
              'Qing/Asian Coastal Trade Perspective',
              'Coastal Memorial / Port Regulation (Comparing Viewpoints)',
              'Qing coastal governors and merchant-officials viewed foreign maritime traders through the lens of coastal security, customs revenue, and the containment of piracy or smuggling. Compare their emphasis on regulated port access with European demands for unrestricted commercial penetration.'
            )
          ]
        )
      ]
    )
  ]
};
