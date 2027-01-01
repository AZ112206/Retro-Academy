// u3-standard.mjs — Grade 10 Modern World History [Standard], Unit 3
// Central & South America and European Unifications (~1780 – 1871)
// 2 chapters (Ch. 5, Ch. 6), 4 sections.
import { S, C, R, P } from './authoring.mjs';

export default {
  title: 'Unit 3: Central & South America and European Unifications',
  summary:
    'How colonial hierarchies and Napoleon’s 1808 invasion of Spain sparked independence movements across Mexico, Central and South America, and Brazil—often leaving social inequalities intact—and how 19th-century European nationalism shifted from the failed Revolutions of 1848 to the state-led unifications of Italy and Germany (~1780 – 1871).',
  chapters: [
    C(
      'Independence in Central & South America (~1780 – 1871)',
      "How did colonial hierarchies, Napoleon's invasion of Spain, and competing revolutionary visions shape independent nations across Central and South America—and why did social inequalities largely persist?",
      R({
        vocabCheck: [
          'Explain how the casta system ranked peninsulares, creoles, and mestizos, and why creoles resented imperial rule despite holding local wealth.',
          "Describe how Napoleon's invasion of Spain (1808) created a power vacuum that led colonial cities to form local juntas.",
          'Contrast the social base and goals of Miguel Hidalgo’s uprising in Mexico with the creole-led campaigns of Simón Bolívar and José de San Martín.',
          'Explain why Gran Colombia broke apart shortly after independence despite Bolívar’s vision of regional unity.',
          'Compare Brazil’s path to independence under Dom Pedro I (Brazil) with the prolonged wars fought in Spanish South America.',
          'Analyze how caudillos came to dominate post-independence politics and why their rule often preserved existing class inequalities.'
        ],
        checkUnderstanding: [
          'How did events in Europe—especially Napoleon’s invasion of Spain in 1808—act as the immediate trigger for Spanish American independence movements?',
          'Why did early dreams of large regional federations like Gran Colombia and the United Provinces of Central America fragment into smaller nations?',
          'In what ways did British loans and trade replace Spanish colonial control, and how did that economic shift affect ordinary people in the new republics?'
        ],
        discussion: [
          'Did Latin American independence truly change daily life for Indigenous people, enslaved Africans, and mixed-race workers, or did it mainly transfer political power from peninsulares to creole elites? Support your argument with specific historical examples.'
        ]
      }),
      [
        S(
          'Colonial Hierarchies & the Trigger for Independence',
          [
            'Spanish and Portuguese colonies in the Americas were organized by the casta system, a rigid racial and social hierarchy that placed European-born peninsulares at the top, followed by American-born creoles, mixed-race mestizos, and Indigenous and enslaved African peoples.',
            'Educated creoles owned land and led local economies, yet imperial Bourbon Reforms reserved the highest government and church offices for peninsulares and imposed mercantilist trade restrictions, fueling creole resentment.',
            "When Napoleon's invasion of Spain (1808) toppled King Ferdinand VII and placed Napoleon’s brother on the Spanish throne, colonial elites questioned who held legitimate authority and formed self-governing juntas.",
            'Although many juntas initially claimed loyalty to the deposed Spanish king, debates over representation, Enlightenment ideas, and fears of popular uprisings—inspired in part by the Haitian Revolution—soon pushed creole leaders toward full independence.'
          ],
          [
            [
              'casta system',
              'A rigid colonial social and racial hierarchy in Spanish America that determined legal rights, tax burdens, and social status based on ancestry and birthplace.'
            ],
            [
              'peninsulares',
              'People born on the Iberian Peninsula (Spain or Portugal) who held the highest political, military, and church offices in colonial Latin America.'
            ],
            [
              'creoles',
              'People of European descent born in the Americas who often owned major estates and mines but were barred from top imperial offices.'
            ],
            [
              'mestizos',
              'People of mixed European and Indigenous ancestry who formed a large working and middle population yet faced discrimination under colonial law.'
            ],
            [
              "Napoleon's invasion of Spain (1808)",
              'The French military occupation of Spain that deposed King Ferdinand VII, shattered royal authority in the Americas, and triggered colonial moves toward self-rule.'
            ],
            [
              'juntas',
              'Local governing councils formed in Spanish and Spanish American cities after 1808 to rule in the absence of the Spanish monarch, many of which evolved into independence governments.'
            ]
          ],
          ['hist-g10-u3-casta-pyramid'],
          [
            P(
              'Simón Bolívar, The Jamaica Letter (1815)',
              'Political Letter · Comparing Viewpoints',
              'Writing from exile, Bolívar argues that Spain treated Americans like perpetual minors barred from governing themselves and outlines why republican institutions are needed across the continent. How does he justify breaking ties with the Spanish Crown?'
            ),
            P(
              'Spanish Royalist Decree Condemning Colonial Rebellion (c. 1810s)',
              'Official Proclamation · Comparing Viewpoints',
              'Colonial authorities denounce insurgent juntas as treasonous threats to throne, altar, and social order, warning of chaos if colonial hierarchies collapse. How does the royalist appeal to stability contrast with Bolívar’s argument for self-rule?'
            )
          ]
        ),
        S(
          "Mexico, South America & Brazil's Paths to Independence",
          [
            'In Mexico, parish priest Miguel Hidalgo launched a mass rebellion of Indigenous and mestizo peasants in 1810; though Hidalgo was executed, conservative creoles later allied with rebels to secure Mexican independence in 1821 under a brief monarchy and then a republic.',
            'Across South America, Simón Bolívar liberated northern regions—forming Gran Colombia—while José de San Martín freed Argentina and Chile before meeting Bolívar in 1822 to complete the liberation of Peru.',
            'Brazil achieved independence in 1822 with far less bloodshed when the Portuguese royal heir, Dom Pedro I (Brazil), sided with Brazilian elites and declared himself constitutional emperor of an independent Brazil.',
            'Soon after independence, Gran Colombia and the United Provinces of Central America fragmented due to mountainous geography and rival regional elites; political instability enabled military strongmen known as caudillos to seize power, while Britain replaced Spain as the dominant economic force through loans, manufactured exports, and trade.'
          ],
          [
            [
              'Miguel Hidalgo',
              'A Mexican Catholic priest (1753–1811) who rallied Indigenous and mestizo peasants in 1810 to fight Spanish rule, sparking Mexico’s War of Independence.'
            ],
            [
              'Simón Bolívar',
              'A Venezuelan creole general and statesman (1783–1830), known as “The Liberator,” who led independence campaigns across Venezuela, Colombia, Ecuador, Peru, and Bolivia.'
            ],
            [
              'José de San Martín',
              'An Argentine general (1778–1850) who liberated Argentina, crossed the Andes to free Chile, and helped initiate the campaign for Peruvian independence.'
            ],
            [
              'Gran Colombia',
              'A short-lived South American republic (1819–1831) led by Simón Bolívar that united present-day Colombia, Venezuela, Ecuador, and Panama before splitting into separate states.'
            ],
            [
              'Dom Pedro I (Brazil)',
              'The Portuguese crown prince (1798–1834) who broke with Portugal in 1822 and ruled as the first emperor of an independent Brazil.'
            ],
            [
              'caudillos',
              'Charismatic military strongmen who rose to power in newly independent Latin American nations, ruling through personal loyalty, armed force, and alliances with wealthy landowners.'
            ]
          ],
          ['hist-g10-u3-latam-independence-map'],
          [
            P(
              'Father Miguel Hidalgo, Grito de Dolores (1810)',
              'Revolutionary Call · Pairing Sources',
              'Hidalgo’s famous cry summoned ordinary villagers to rise against oppressive colonial officials and unjust taxes, framing independence as a struggle for the poor. Who is Hidalgo’s intended audience, and what does he promise them?'
            ),
            P(
              'Simón Bolívar, Angostura Address (1819)',
              'Constitutional Speech · Pairing Sources',
              'Addressing lawmakers in Venezuela, Bolívar warns that newly freed colonies lack experience in self-government and proposes a strong executive and moral senate to hold the republic together. How does Bolívar’s caution about popular rule compare with Hidalgo’s grassroots mobilization?'
            )
          ]
        )
      ]
    ),
    C(
      'Revolutions of 1848 & European Unifications (~1815 – 1871)',
      'How did nationalism shift from failed liberal revolutions in 1848 to successful, state-led wars of unification in Italy and Germany?',
      R({
        vocabCheck: [
          'Explain how conservatives at the Congress of Vienna used conservatism to resist the spread of liberalism and nationalism after 1815.',
          'Describe the goals of the Revolutions of 1848 and why most of those uprisings failed to create lasting constitutional governments.',
          'Compare how nationalists defined a nation-state with the political reality of multi-ethnic empires in central and eastern Europe.',
          'Contrast Giuseppe Garibaldi and his Red Shirts with Camillo di Cavour’s diplomatic strategy in uniting Italy.',
          'Explain how Otto von Bismarck used Realpolitik and three short wars to unite Germany into the German Empire (1871).'
        ],
        checkUnderstanding: [
          'Why did nationalism help unify fragmented regions like Italy and Germany while beginning to destabilize multi-ethnic empires such as the Austrian Empire and Ottoman Empire?',
          'What lessons did European statesmen like Cavour and Bismarck draw from the failure of the liberal Revolutions of 1848?',
          'How did the balance of power in Europe change after the creation of a unified Italy and the German Empire in 1871?'
        ],
        discussion: [
          'Was European unification in the 1860s and 1870s primarily a triumph of popular nationalism, or a victory of conservative state power using nationalism for its own ends? Use evidence from Italy and Germany to support your view.'
        ]
      }),
      [
        S(
          'Nationalism & the Revolutions of 1848',
          [
            'After 1815, European leaders clashed over three competing ideologies: conservatism, which defended monarchy and traditional hierarchy; liberalism, which called for constitutions and individual rights; and nationalism, which held that people sharing a language, history, and culture should form an independent nation-state.',
            'In 1848, economic hardship and demands for constitutional reform sparked the Revolutions of 1848 across France, the German states, Italy, and the Austrian Empire, briefly forcing monarchs to grant parliaments and press freedoms.',
            'Divisions among middle-class liberals, radical workers, and rival ethnic groups allowed conservative armies to crush the 1848 uprisings—yet nationalism continued to grow, unifying movements in Italy and Germany while beginning to destabilize multi-ethnic empires like the Austrian Empire and the Ottoman Empire.'
          ],
          [
            [
              'nationalism',
              'A political ideology holding that a people with a shared culture, language, and history constitute a nation and deserve self-rule in their own state.'
            ],
            [
              'liberalism',
              'A 19th-century political philosophy favoring constitutional government, civil liberties, representative parliaments, and free-market economic policies.'
            ],
            [
              'conservatism',
              'A political philosophy that sought to preserve traditional monarchies, aristocratic privilege, and established churches in order to prevent revolutionary upheaval.'
            ],
            [
              'Revolutions of 1848',
              'A wave of liberal and nationalist uprisings across Europe in 1848 that challenged conservative monarchies before largely failing due to internal divisions and military repression.'
            ],
            [
              'nation-state',
              'A sovereign country whose political borders roughly match the territory of a single shared cultural or national group.'
            ]
          ],
          [],
          [
            P(
              'Giuseppe Mazzini, "Young Italy" Manifesto (1831)',
              'Nationalist Manifesto · Comparing Viewpoints',
              'Mazzini urges Italian youth to cast off foreign rule and unite Italy as a free, democratic republic, calling nationhood a sacred duty. Why does Mazzini link national unification to popular sovereignty?'
            ),
            P(
              'Klemens von Metternich, Conservative Defense of Order (1820s)',
              'Diplomatic Memorandum · Comparing Viewpoints',
              'Austria’s chief minister warns that liberal constitutions and nationalist movements will tear apart multi-ethnic empires and plunge Europe back into war. How does Metternich’s view of stability directly oppose Mazzini’s vision?'
            )
          ]
        ),
        S(
          'Italian & German Unification',
          [
            'Italian unification succeeded through a mix of diplomacy and popular action: Piedmont-Sardinia’s prime minister Camillo di Cavour used alliances with France and Austria’s rivals to win northern Italy, while Giuseppe Garibaldi and his volunteer Red Shirts conquered southern Italy and handed it to King Victor Emmanuel II in 1861.',
            'In Prussia, Chancellor Otto von Bismarck rejected 1848-style parliamentary speeches in favor of Realpolitik—practical, power-focused politics—and built a modern military to unite Germany under Prussian leadership.',
            'Through three calculated wars against Denmark (1864), Austria (1866), and France (1870–1871), Bismarck rallied German states around Prussian victories, culminating in the proclamation of the German Empire (1871) at the Palace of Versailles and shifting Europe’s balance of power.'
          ],
          [
            [
              'Camillo di Cavour',
              'The prime minister of Piedmont-Sardinia (1810–1861) who used shrewd diplomacy, economic modernization, and strategic wars to unify northern Italy.'
            ],
            [
              'Giuseppe Garibaldi',
              'An Italian nationalist and military leader (1807–1882) whose volunteer forces conquered southern Italy and helped establish a united Kingdom of Italy.'
            ],
            [
              'Red Shirts',
              'The volunteer army of roughly 1,000 fighters led by Giuseppe Garibaldi in 1860 to overthrow Bourbon rule in Sicily and southern Italy.'
            ],
            [
              'Otto von Bismarck',
              'The Prussian chancellor (1815–1898) who engineered German unification through Realpolitik, military strength, and three decisive wars.'
            ],
            [
              'Realpolitik',
              'A pragmatic approach to politics and diplomacy based on practical power and national self-interest rather than moral ideals or ideology.'
            ],
            [
              'German Empire (1871)',
              'The unified German nation-state proclaimed in 1871 under Prussian leadership and Kaiser Wilhelm I, making Germany continental Europe’s dominant industrial and military power.'
            ]
          ],
          ['hist-g10-u3-unification-europe-map'],
          [
            P(
              'Otto von Bismarck, "Blood and Iron" Speech (1862)',
              'Parliamentary Address · Pairing Sources',
              'Speaking to the Prussian legislature, Bismarck declares that the great questions of the day will be settled not by speeches and majority votes, but by “iron and blood.” How does this speech capture the essence of Realpolitik?'
            ),
            P(
              'Giuseppe Garibaldi, Appeal to Italian Volunteers (1860)',
              'Military Proclamation · Pairing Sources',
              'Garibaldi calls on ordinary Italians to join his Red Shirts and fight for a united homeland, promising hardship and honor rather than pay. How does Garibaldi’s volunteer appeal contrast with Bismarck’s state-driven strategy?'
            )
          ]
        )
      ]
    )
  ]
};
