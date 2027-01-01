// u9-standard.mjs — Grade 9 World History [Standard], Unit 9
// Global Connections & Bridge to 1750 (~1450 CE – ~1750 CE)
// 1 chapter (Ch. 19), 2 sections.
import { S, C, R, P } from './authoring.mjs';

export default {
  title: 'Unit 9: Global Connections & Bridge to 1750',
  summary: 'How maritime exploration, the Columbian Exchange, global silver and labor networks, and colonial resistance linked the hemispheres for the first time and set the stage for modern world history.',
  chapters: [
    C(
      'Global Connections & the Bridge to 1750 (~1450 CE – ~1750 CE)',
      'How did maritime exploration, the Columbian Exchange, global silver and labor networks, and colonial resistance link the hemispheres for the first time—and set the stage for modern world history?',
      R({
        vocabCheck: [
          'Define the Age of Exploration, caravel & compass, and Christopher Columbus.',
          'Explain the Columbian Exchange, smallpox, and Old World vs. New World.',
          'Define the Atlantic slave trade, Middle Passage, Triangular Trade, and plantation economy.',
          'Explain sugar & silver and the Enlightenment (preview).',
          'Explain how maritime exploration and the Columbian Exchange changed the world.'
        ],
        checkUnderstanding: [
          'How did the Columbian Exchange change life in both the Old World and the New World?',
          'How did silver and the Atlantic slave trade connect Europe, Africa, Asia, and the Americas?',
          'How did people resist colonial rule, and what ideas later grew from these changes?'
        ],
        discussion: [
          'Evaluate this statement: "Global connections after 1492 brought more benefits than harms." Use evidence from both sections.'
        ]
      }),
      [
        S(
          'Maritime Exploration & the Columbian Exchange',
          [
            'In the Age of Exploration, European sailors used the caravel & compass—tools adapted from China and the Islamic world—to sail to Africa, Asia, and the Americas.',
            'Christopher Columbus sailed west for Spain in 1492, and the voyages began the Columbian Exchange: the movement of crops, animals, people, and diseases between the Old World vs. New World.',
            'European sailors adapted the compass, astrolabe, and lateen sail from China and the Islamic world; Portugal built coastal trading-post empires in Africa and Asia, while Spain built territorial colonies in the Americas. In Asia, the Qing, Mughals, and Ottomans remained dominant land powers through 1750.',
            'The Columbian Exchange spread maize and potatoes to the Old World, but smallpox and other diseases caused a huge population collapse among Native peoples; sugar and silver soon linked the Atlantic and global economies.'
          ],
          [
            ["Age of Exploration", "The period from about 1400 to 1600 when European sailors explored sea routes to Africa, Asia, and the Americas."],
            ["caravel & compass", "A fast Portuguese sailing ship and the magnetic compass, tools that helped sailors cross oceans; the compass was adapted from China."],
            ["Christopher Columbus", "The Genoese sailor who reached the Caribbean for Spain in 1492, starting European colonization of the Americas."],
            ["Columbian Exchange", "The movement of crops, animals, people, and diseases between the Americas and Europe, Africa, and Asia after 1492."],
            ["smallpox", "A deadly disease brought from Europe that killed millions of Native Americans in the Columbian Exchange."],
            ["Old World vs. New World", "The Old World means Europe, Africa, and Asia; the New World means the Americas; the term describes their contact after 1492."]
          ],
          ['hist-g9-u9-columbian-exchange-diagram', 'hist-g9-u9-exploration-routes-map'],
          [
            P(
              "Christopher Columbus's 1492 Journal (excerpt)",
              "Christopher Columbus",
              "1492 CE · Atlantic Ocean and the Caribbean",
              "Thursday, 11 October: The land appeared, and we gave thanks to God. At dawn we landed and took possession of the island for the king and queen. The people here are gentle and friendly, and they have no weapons. They brought us parrots, cotton thread, and food, and we gave them glass beads. I believe they will easily become Christians and servants of Spain, and that this land will bring great wealth.",
              "What does Columbus say about the land and its people, and what does his view show about how he planned to use them?"
            )
          ]
        ),
        S(
          'The Atlantic World, Silver, Resistance & Global Trade Networks',
          [
            'The Atlantic slave trade forced about 12 million Africans across the Middle Passage to work on plantations in the Americas, where sugar & silver became key products of the plantation economy.',
            'Triangular Trade linked Europe, Africa, and the Americas: manufactured goods went to Africa, enslaved people to the Americas, and plantation crops back to Europe.',
            'Silver from the Americas flowed to Europe and to Asia through Manila galleons, enriching empires and connecting the world economy.',
            'Some people resisted colonial rule, and new ideas about reason and natural rights later grew into the Enlightenment (preview), setting the stage for modern world history.'
          ],
          [
            ["Atlantic slave trade", "The forced transportation of millions of enslaved Africans to the Americas across the Atlantic Ocean from the 1500s to the 1800s."],
            ["Middle Passage", "The brutal sea voyage that carried enslaved Africans from Africa to the Americas."],
            ["Triangular Trade", "The Atlantic trade pattern linking Europe, Africa, and the Americas: manufactured goods to Africa, enslaved people to the Americas, and raw goods to Europe."],
            ["plantation economy", "Large farms worked by enslaved laborers that grew cash crops such as sugar and tobacco for sale in distant markets."],
            ["sugar & silver", "Two key products of the Atlantic and global economy: sugar from slave-worked plantations and silver from American mines."],
            ["Enlightenment (preview)", "The 1700s intellectual movement that used reason and natural rights to question tradition and to shape modern ideas about government."]
          ],
          ['hist-g9-u9-triangular-trade-map'],
          [
            P(
              "Olaudah Equiano's Interesting Narrative (excerpt)",
              "Olaudah Equiano",
              "1789 CE · Britain",
              "When we were taken on board the ship, I was filled with fear and wonder. The hold was crowded with people, and the air was so thick that we could scarcely breathe. I feared I would never see my family again. Later I purchased my freedom and wrote this account so that people would know what slavery truly is, and so that the trade might be ended.",
              "What does Equiano describe about the Middle Passage, and why did he publish his story?"
            )
          ]
        )
      ]
    )
  ]
};
