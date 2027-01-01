// u9-advanced.mjs — Grade 9 World History [Advanced], Unit 9
// Global Connections & Bridge to 1750 (~1450 CE – ~1750 CE)
// 1 chapter (Ch. 19), 2 sections.
import { S, C, R, P } from './authoring.mjs';

const hipp = (historicalSituation, intendedAudience, purpose, pointOfView) => ({
  historicalSituation, intendedAudience, purpose, pointOfView
});

export default {
  title: 'Unit 9: Global Connections & Bridge to 1750',
  summary: 'How maritime exploration, the Columbian Exchange, global silver and labor networks, and colonial resistance linked the hemispheres for the first time and set the stage for modern world history, with historiography, HIPP source analysis, and document-based writing.',
  chapters: [
    C(
      'Global Connections & the Bridge to 1750 (~1450 CE – ~1750 CE)',
      'How did maritime exploration, the Columbian Exchange, global silver and labor networks, and colonial resistance link the hemispheres for the first time—and set the stage for modern world history?',
      R({
        vocabCheck: [
          'Define the Age of Exploration, caravel & compass, Christopher Columbus, and the Columbian Exchange.',
          'Explain smallpox, Old World vs. New World, potatoes & maize impact, demographic collapse, and the Great Dying.',
          'Describe Vasco da Gama, Ferdinand Magellan, Bartolomeu Dias, Prince Henry the Navigator, astrolabe & lateen sail, and diffusion of maritime tech (China/Islamic world → Europe).',
          'Define Treaty of Tordesillas, trading-post empire (Portugal), coastal vs. territorial colonization, mercantilism, and joint-stock companies (VOC/EIC).',
          'Explain livestock & ecological transformation and its effects on the Americas.',
          'Define the Atlantic slave trade, Middle Passage, Triangular Trade, plantation economy, sugar & silver, and the transatlantic economy.',
          'Describe Potosí silver mines, Manila galleons, chattel slavery, the African diaspora, Olaudah Equiano, and the Asiento.',
          'Explain the encomienda (labor grant) vs. hacienda (estate), casta system, peninsulares / creoles / mestizos, and global silver flow (Americas → Europe/Manila → Ming/Qing China).',
          'Analyze Maroon societies (Palmares), Pueblo Revolt (1680), Metacom\'s War, resistance to colonial rule, and globalization.',
          'Evaluate how exploration, exchange, and labor systems transformed the early modern world.'
        ],
        timelineOrder: [
          'Bartolomeu Dias rounds the Cape of Good Hope (1488 CE)',
          'Christopher Columbus reaches the Caribbean (1492 CE)',
          'The Treaty of Tordesillas divides overseas claims between Spain and Portugal (1494 CE)',
          'Vasco da Gama reaches India and Magellan\'s expedition circles the globe (1498–1522 CE)',
          'Metacom\'s War and the Pueblo Revolt challenge colonial expansion in North America (1675–1680 CE)',
          'CAUSE/EFFECT: Explain how maritime technology, the Columbian Exchange, silver, and coerced labor together created the first truly global economy.'
        ],
        visualAnalysis: [
          'Analyze the Columbian Exchange diagram. Evaluate how crops, animals, diseases, and population changes transformed both the Old World and the New World.',
          'Study the exploration routes map and the global silver flow diagram. Evaluate how sea routes and silver flows linked Europe, Africa, Asia, and the Americas.'
        ],
        sourceAnalysis: [
          'Compare Christopher Columbus\'s 1492 Journal with Bartolomé de las Casas\'s A Short Account of the Destruction of the Indies using HIPP. How do two Spanish-side observers describe the same encounter?',
          'Compare Olaudah Equiano\'s Interesting Narrative with the Potosí silver mining account using HIPP. How do two labor systems—the Middle Passage and Andean mining—appear in these sources?'
        ],
        checkUnderstanding: [
          'Explain how European sailors adapted maritime technology from China and the Islamic world.',
          'Analyze the difference between Portuguese coastal trading-post empires and Spanish territorial colonization in the Americas.',
          'Evaluate how the Columbian Exchange and the Great Dying transformed societies on both sides of the Atlantic.',
          'Explain how silver, coerced labor, and colonial resistance shaped the Atlantic world and the wider global economy.'
        ],
        discussion: [
          'To what extent did the global connections after 1450 create a new world system rather than simply expand older trade networks? Use evidence from both sections.',
          'Evaluate this claim: "The Columbian Exchange was the most important event in early modern world history." Use evidence from both sections.'
        ],
        writingPrompt: 'DBQ SHORT ESSAY: Using Christopher Columbus\'s 1492 Journal, Bartolomé de las Casas\'s A Short Account of the Destruction of the Indies, Olaudah Equiano\'s Interesting Narrative, and the Potosí silver mining account, write a short document-based essay that explains how maritime exploration, the Columbian Exchange, global silver and labor networks, and colonial resistance linked the hemispheres and set the stage for modern world history. State a thesis, cite at least three documents, and explain the HIPP of two documents.'
      }),
      [
        S(
          'Maritime Exploration & the Columbian Exchange',
          [
            'European sailors adapted the compass, astrolabe, and lateen sail from China and the Islamic world; with the caravel & compass, they could sail farther and against winds across the Atlantic, Indian, and Pacific Oceans.',
            'Prince Henry the Navigator supported Portuguese voyages, Bartolomeu Dias rounded the Cape of Good Hope in 1488, Vasco da Gama reached India in 1498, and Ferdinand Magellan\'s Spanish expedition circled the globe in 1519–1522.',
            'Christopher Columbus sailed west for Spain in 1492; the Treaty of Tordesillas (1494) divided overseas claims between Spain and Portugal, beginning the Columbian Exchange between the Old World vs. New World.',
            'Portugal built a coastal trading-post empire of fortified ports in Africa and Asia, while Spain built territorial colonies in the Americas; in Asia, the Qing, Mughals, and Ottomans remained dominant land powers through 1750, and joint-stock companies (VOC/EIC) organized Dutch and English trade.',
            'Potatoes & maize impact changed diets and populations in the Old World, but smallpox and other diseases caused demographic collapse and the Great Dying among Native peoples; livestock & ecological transformation reshaped American landscapes.'
          ],
          [
            ["Age of Exploration", "The period from about 1400 to 1600 when European sailors explored sea routes to Africa, Asia, and the Americas."],
            ["caravel & compass", "A fast Portuguese sailing ship and the magnetic compass, tools that helped sailors cross oceans; the compass was adapted from China."],
            ["Christopher Columbus", "The Genoese sailor who reached the Caribbean for Spain in 1492, starting European colonization of the Americas."],
            ["Columbian Exchange", "The movement of crops, animals, people, and diseases between the Americas and Europe, Africa, and Asia after 1492."],
            ["smallpox", "A deadly disease brought from Europe that killed millions of Native Americans in the Columbian Exchange."],
            ["Old World vs. New World", "The Old World means Europe, Africa, and Asia; the New World means the Americas; the term describes their contact after 1492."],
            ["Vasco da Gama", "The Portuguese explorer who sailed around Africa to reach India by sea in 1498."],
            ["Ferdinand Magellan", "The Portuguese explorer whose Spanish-backed expedition first sailed around the world (1519–1522)."],
            ["Treaty of Tordesillas", "The 1494 agreement between Spain and Portugal that divided newly claimed overseas lands along a line in the Atlantic."],
            ["trading-post empire (Portugal)", "A Portuguese empire built mainly from fortified coastal ports in Africa and Asia to control trade rather than from large land conquests."],
            ["coastal vs. territorial colonization", "Coastal colonization uses a few fortified ports to control trade; territorial colonization takes and rules large areas of land and people."],
            ["potatoes & maize impact", "American crops that spread to Europe, Africa, and Asia and helped populations grow by providing reliable food."],
            ["demographic collapse", "The sharp fall in Native American population after 1492, mostly from European diseases such as smallpox."],
            ["mercantilism", "The economic idea that a nation should build wealth by controlling trade, colonies, and precious metals so that exports exceed imports."],
            ["Bartolomeu Dias", "The Portuguese explorer who rounded the Cape of Good Hope in 1488, opening the sea route toward India."],
            ["Prince Henry the Navigator", "A Portuguese prince (1394–1460) who funded voyages along Africa and supported better maps and navigation."],
            ["astrolabe & lateen sail", "Navigation and sailing tools adapted from the Islamic world and Mediterranean that helped sailors find latitude and sail against the wind."],
            ["diffusion of maritime tech (China/Islamic world → Europe)", "The spread of the compass, astrolabe, and lateen sail from China and the Islamic world to Europe, which made long ocean voyages possible."],
            ["Great Dying", "The massive death of Native Americans from European diseases after 1492, killing up to most of the population in many regions."],
            ["livestock & ecological transformation", "The spread of horses, cattle, pigs, sheep, and Old World plants into the Americas, which changed landscapes, farming, and Native societies."],
            ["joint-stock companies (VOC/EIC)", "The Dutch East India Company and English East India Company, investor-owned companies that built fleets and forts to control Asian trade."]
          ],
          ['hist-g9-u9-columbian-exchange-diagram', 'hist-g9-u9-exploration-routes-map'],
          [
            P(
              "Christopher Columbus's 1492 Journal (excerpt)",
              "Christopher Columbus",
              "1492 CE · Atlantic Ocean and the Caribbean",
              "Thursday, 11 October: The land appeared, and we gave thanks to God. At dawn we landed and took possession of the island for the king and queen. The people here are gentle and friendly, and they have no weapons. They brought us parrots, cotton thread, and food, and we gave them glass beads. I believe they will easily become Christians and servants of Spain, and that this land will bring great wealth.",
              "Using HIPP, analyze Columbus's journal. How does he present the land, its people, and Spain's claims?",
              {
                hipp: hipp(
                  'The Caribbean, October 1492, during the first voyage of Columbus, funded by the Spanish monarchs to find a western route to Asia.',
                  'The Spanish king and queen, officials, and European readers who would receive his report.',
                  'To claim the islands for Spain, describe their wealth, and argue that the people could be converted and used as servants.',
                  'A Spanish colonizer\'s view: it treats Native peoples as friendly but inferior and as future subjects and laborers, while presenting possession as a right.'
                )
              }
            ),
            P(
              "Bartolomé de las Casas, A Short Account of the Destruction of the Indies (excerpt)",
              "Bartolomé de las Casas, Dominican friar",
              "1552 CE · Spain and New Spain",
              "The Spaniards entered the towns and villages and killed the people, not sparing women or children. They took the gold and forced the survivors to work in the mines and on the farms until they died. I have seen these cruelties with my own eyes, and I write so that the king and the people of Spain may know the truth and stop them.",
              "Using HIPP, analyze las Casas's account. How does he describe Spanish actions, and why did he address the Spanish king?",
              {
                hipp: hipp(
                  'Spain and New Spain, 1552, after decades of conquest and forced labor in the Caribbean and Mexico.',
                  'King Charles V, Spanish officials, and the Spanish public.',
                  'To expose Spanish cruelty and persuade the crown to reform colonial rule and protect Native peoples.',
                  'A reformist friar\'s view: it condemns conquest from within Spanish society, but still speaks as a European seeking royal protection for Native peoples rather than as their equal.'
                )
              }
            )
          ]
        ),
        S(
          'The Atlantic World, Silver, Resistance & Global Trade Networks',
          [
            'The Atlantic slave trade forced about 12 million Africans across the Middle Passage as part of a transatlantic economy built on sugar & silver, the plantation economy, chattel slavery, and the African diaspora.',
            'Potosí silver mines in the Andes and Mexican mines produced silver that flowed through Europe and Manila galleons into Ming/Qing China, where silver was the main money; this global silver flow linked the Americas, Europe, Africa, and Asia.',
            'Triangular Trade linked Europe, Africa, and the Americas: manufactured goods went to Africa, enslaved people to the Americas, and plantation crops back to Europe; the Asiento granted Spain\'s slave-trade contracts.',
            'Spanish colonies used the encomienda (labor grant) and hacienda (estate) and organized society through the casta system and the categories peninsulares / creoles / mestizos.',
            'Enslaved and Indigenous peoples resisted: Maroon societies (Palmares) formed free communities, the Pueblo Revolt (1680) drove the Spanish from New Mexico for years, Metacom\'s War (1675–1676) challenged English expansion in New England, and Olaudah Equiano\'s narrative later fed abolitionism.'
          ],
          [
            ["Atlantic slave trade", "The forced transportation of millions of enslaved Africans to the Americas across the Atlantic Ocean from the 1500s to the 1800s."],
            ["Middle Passage", "The brutal sea voyage that carried enslaved Africans from Africa to the Americas."],
            ["Triangular Trade", "The Atlantic trade pattern linking Europe, Africa, and the Americas: manufactured goods to Africa, enslaved people to the Americas, and raw goods to Europe."],
            ["plantation economy", "Large farms worked by enslaved laborers that grew cash crops such as sugar and tobacco for sale in distant markets."],
            ["sugar & silver", "Two key products of the Atlantic and global economy: sugar from slave-worked plantations and silver from American mines."],
            ["Enlightenment (preview)", "The 1700s intellectual movement that used reason and natural rights to question tradition and to shape modern ideas about government."],
            ["transatlantic economy", "The trading system linking Europe, Africa, and the Americas through goods, enslaved people, and colonial products."],
            ["Potosí silver mines", "The huge silver mines at Potosí in Bolivia, worked largely by forced Indigenous and enslaved labor, that enriched Spain and world trade."],
            ["Manila galleons", "Spanish ships that carried silver and goods across the Pacific between Manila in the Philippines and Acapulco in Mexico."],
            ["chattel slavery", "A system in which enslaved people are treated as property that can be bought, sold, and inherited."],
            ["Maroon societies (Palmares)", "Communities of escaped enslaved people, such as the long-lasting Palmares in Brazil, who built free settlements and resisted re-enslavement."],
            ["Pueblo Revolt (1680)", "A major uprising of Pueblo peoples in New Mexico that drove Spanish colonists out for more than a decade."],
            ["resistance to colonial rule", "Many forms of opposition to colonial power, from rebellion and escape to preserving culture and refusing demands."],
            ["globalization", "The growing connections among the world's regions through trade, migration, ideas, and disease."],
            ["encomienda (labor grant) vs. hacienda (estate)", "The encomienda gave Spaniards the right to demand Native labor; the hacienda was a large landed estate that later used coerced labor."],
            ["casta system", "The colonial social ranking that classified people by ancestry, with peninsulares at the top and Native and African peoples below."],
            ["peninsulares / creoles / mestizos", "Spanish-born Spaniards; American-born people of Spanish descent; and people of mixed Spanish and Indigenous ancestry in colonial society."],
            ["Asiento", "The Spanish contract that granted a company or country the right to supply enslaved Africans to Spanish colonies."],
            ["African diaspora", "The spread of African peoples and cultures across the Americas and other regions through the slave trade."],
            ["Olaudah Equiano", "A formerly enslaved African and writer (c. 1745–1797) whose 1789 narrative described the Middle Passage and supported abolitionism."],
            ["Metacom's War", "A major conflict (1675–1676) between New England colonists and Wampanoag and allied Native nations over land and sovereignty."],
            ["global silver flow (Americas → Europe/Manila → Ming/Qing China)", "The movement of American silver through Europe and the Manila galleons to China, where it served as money and tied the world economy together."]
          ],
          ['hist-g9-u9-triangular-trade-map', 'hist-g9-u9-silver-global-flow'],
          [
            P(
              "Olaudah Equiano's Interesting Narrative (excerpt)",
              "Olaudah Equiano",
              "1789 CE · Britain",
              "When we were taken on board the ship, I was filled with fear and wonder. The hold was crowded with people, and the air was so thick that we could scarcely breathe. I feared I would never see my family again. Later I purchased my freedom and wrote this account so that people would know what slavery truly is, and so that the trade might be ended.",
              "Using HIPP, analyze Equiano's narrative. How does a formerly enslaved author describe the Middle Passage and why?",
              {
                hipp: hipp(
                  'Britain, 1789, when the abolition movement was growing and Equiano wrote as a free Black author in London.',
                  'British readers, members of Parliament, and supporters of abolition.',
                  'To expose the cruelty of slavery and persuade readers to support ending the slave trade.',
                  'A formerly enslaved African\'s view: it presents enslaved people as human beings who suffer and remember, and it uses his own experience as testimony.'
                )
              }
            ),
            P(
              "Potosí silver mining account",
              "Nueva Corónica y Buen Gobierno account of Potosí",
              "1615 CE · Potosí, Viceroyalty of Peru",
              "The mountain of Potosí is full of silver ore, and the Indians are forced to go down into the mines and carry the ore to the surface. Many work long days in the cold and dark, and the town lives on the wealth that comes from their labor. The silver is taken to Spain and to other lands, while the workers receive little.",
              "Using HIPP, analyze the Potosí account. How does it describe coerced labor and the global silver economy?",
              {
                hipp: hipp(
                  'Potosí, in the Viceroyalty of Peru, 1615, when silver mining relied on forced Indigenous labor and fed Spain\'s global trade.',
                  'Spanish officials, church readers, and later historians of colonial Peru.',
                  'To document the conditions of mining and the flow of silver wealth from the Andes.',
                  'A critical colonial observer\'s view: it notes the suffering of Native workers and the unfairness of the wealth they produce.'
                )
              }
            )
          ]
        )
      ]
    )
  ]
};
