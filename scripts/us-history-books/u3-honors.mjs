// u3-honors.mjs — Grade 11 U.S. History [Honors], Unit 3
// Unit 3: Expansion, Market Revolution & Democracy (1800 – 1848)
// 4 chapters (Ch. 6–9), 8 sections. Honors-level synthesis examining Jeffersonian expansion, federal judicial and economic nationalism, the Market Revolution, Jacksonian democracy alongside Indigenous dispossession, the Cotton Kingdom, enslaved resistance, and antebellum reform.
import { S, C, R, P } from './authoring.mjs';

export default {
  title: 'Unit 3: Expansion, Market Revolution & Democracy',
  summary: 'Between 1800 and 1848, the United States doubled its territory, asserted diplomatic autonomy in the Western Hemisphere, and underwent a Market Revolution of canals, railroads, factories, and telegraph lines that bound the North and Midwest together while entrenching cotton slavery in the South. Expanding white male suffrage under Jacksonian democracy coincided with fierce clashes over federal authority and the forced removal of Native nations, even as the Second Great Awakening inspired abolitionists, women’s rights advocates, and social reformers to challenge the nation’s contradictions.',
  chapters: [
    C(
      'Jefferson, the War of 1812 & Regional Interests (1800 – 1824)',
      'How did the United States assert its power on the world stage and strengthen federal authority while regional tensions over slavery began to emerge?',
      R({
        vocabCheck: [
          'Explain why the Louisiana Purchase (1803) posed a constitutional dilemma for Thomas Jefferson, and describe how Lewis & Clark and Sacagawea contributed to American knowledge of the trans-Mississippi West.',
          'How did Chief Justice John Marshall’s ruling in Marbury v. Madison (1803) establish the principle of judicial review and strengthen the federal judiciary?',
          'Why did Jefferson support the Embargo Act (1807), and what unintended economic consequences did it produce in New England ports and American manufacturing?',
          'Trace how British impressment of American sailors and frontier conflicts involving Tecumseh’s confederacy pushed the United States into the War of 1812.',
          'Compare the diplomatic terms of the Treaty of Ghent with the political and psychological impact of Andrew Jackson’s victory at the Battle of New Orleans.',
          'Define the Era of Good Feelings and explain how the three pillars of the American System (Henry Clay) sought to unify the national economy.',
          'How did the Missouri Compromise (1820) temporarily defuse sectional conflict over slavery, and what global warning did the Monroe Doctrine (1823) issue to European powers?'
        ],
        timelineOrder: [
          '1803: Chief Justice John Marshall establishes judicial review in Marbury v. Madison (1803), and the United States doubles its claimed territory through the Louisiana Purchase (1803).',
          '1804–1807: Lewis & Clark explore the Missouri and Columbia River basins with guidance from Sacagawea; Congress enacts the Embargo Act (1807) in response to European maritime seizures.',
          '1811–1815: Tecumseh builds a pan-Indigenous alliance before the War of 1812 erupts over impressment and western expansion, concluding with the Treaty of Ghent (1814) and the Battle of New Orleans (1815).',
          '1816–1820: Postwar nationalism during the Era of Good Feelings promotes the American System (Henry Clay), while sectional crisis over western slavery forces the Missouri Compromise (1820).',
          '1823: President James Monroe proclaims the Monroe Doctrine (1823), warning European empires against new colonization or intervention in the Western Hemisphere.'
        ],
        visualAnalysis: [
          'Examine the U.S. territorial expansion and boundary map (hist-g11-u3-expansion-1803-1823-map). How did the Louisiana Purchase (1803), subsequent boundary treaties with Britain and Spain, and the 36°30′ Missouri Compromise line reshape both national borders and Indigenous homelands?',
          'Using hist-g11-u3-expansion-1803-1823-map, explain why control of New Orleans and the Mississippi River basin was vital for western farmers—and why adding new states carved from Louisiana Territory immediately provoked conflict between free and slave states.'
        ],
        checkUnderstanding: [
          'Why did Thomas Jefferson—long an advocate of strict constitutional construction—ultimately set aside his constitutional doubts to ratify the Louisiana Purchase (1803), and how did expansion affect Native nations across the Great Plains?',
          'How did John Marshall’s Supreme Court decisions, beginning with Marbury v. Madison (1803), assert federal supremacy and protect national commerce even while Democratic-Republicans controlled the presidency?',
          'In what ways did the War of 1812 weaken Indigenous military resistance east of the Mississippi River while stimulating domestic American manufacturing and postwar nationalism?',
          'Why did Thomas Jefferson describe the Missouri crisis as "a fire bell in the night," and why did the Missouri Compromise (1820) fail to permanently settle the question of slavery’s expansion?'
        ],
        discussion: [
          'Was the "Era of Good Feelings" truly an era of national harmony, or did one-party rule mask sharpening regional divisions over tariffs, a national bank, internal improvements, and slavery?',
          'Compare Tecumseh’s vision of collective Indigenous land ownership and pan-tribal sovereignty with U.S. treaty practices that negotiated land cessions piecemeal with individual bands.'
        ],
        writingPrompt: 'Write a well-structured comparative paragraph contrasting the forces of nationalism and sectionalism in the United States between 1800 and 1824. Compare how judicial rulings, postwar diplomacy, and economic proposals fostered national unity while debates over tariffs, the Embargo Act, and slavery in Missouri exposed deep regional divides, using at least four vocabulary terms and specific historical evidence.'
      }),
      [
        S(
          'The Era of Jefferson, the Marshall Court & Expansion',
          [
            'In the Election of 1800, an Electoral College tie between Democratic-Republican running mates Thomas Jefferson and Aaron Burr threw the election into the House of Representatives and led to the Twelfth Amendment (1804), requiring separate electoral ballots for president and vice president.',
            'Elected in 1800 promising frugal governance and agrarian republicanism, President Thomas Jefferson reduced federal excise taxes and military spending yet pragmatically used executive treaty power to complete the Louisiana Purchase (1803) when Napoleon offered all of French Louisiana for $15 million.',
            'Acquiring 828,000 square miles doubled U.S. territorial claims and secured New Orleans for western trade, though the treaty ignored the sovereignty of dozens of Indigenous nations who inhabited and governed the Mississippi and Missouri basins.',
            'Dispatched to chart commercial routes and assert U.S. claims to the Pacific, the Lewis & Clark expedition (1804–1806) relied heavily on the diplomacy, translation, and geographic knowledge of Sacagawea, a Lemhi Shoshone woman, to navigate across the Rockies.',
            'Meanwhile, Federalist Chief Justice John Marshall cemented the Supreme Court as a coequal branch in Marbury v. Madison (1803), establishing judicial review—the authority to strike down federal laws that conflict with the Constitution—and issuing subsequent rulings upholding federal supremacy and contract rights.',
            'Caught in the Napoleonic Wars as Britain and France seized U.S. merchant ships, Jefferson championed the Embargo Act (1807) banning all American foreign exports; rather than coercing Europe, the embargo crippled New England maritime commerce while unintentionally spurring early domestic manufacturing.'
          ],
          [
            ['Twelfth Amendment (1804)', 'The 1804 constitutional amendment ratified after the 1800 Electoral College tie between Thomas Jefferson and Aaron Burr, requiring electors to cast separate ballots for president and vice president.'],
            ['Louisiana Purchase (1803)', 'The 1803 treaty in which the United States bought approximately 828,000 square miles west of the Mississippi River from France for $15 million, doubling the republic’s claimed territory.'],
            ['Lewis & Clark', 'Meriwether Lewis and William Clark, leaders of the 1804–1806 Corps of Discovery expedition commissioned by Jefferson to map the Louisiana Territory, study its ecology, and establish diplomatic contact with Western Native nations.'],
            ['Sacagawea', 'A Lemhi Shoshone interpreter and guide whose linguistic skill, botanical knowledge, and presence alongside her infant son helped secure safe passage and horses for the Lewis and Clark expedition.'],
            ['Marbury v. Madison (1803)', 'The landmark 1803 Supreme Court case in which Chief Justice John Marshall refused to deliver William Marbury’s judicial commission on the grounds that part of the Judiciary Act of 1789 was unconstitutional.'],
            ['judicial review', 'The constitutional power of the Supreme Court to examine acts of Congress and the executive branch and invalidate those that violate the U.S. Constitution.'],
            ['Embargo Act (1807)', 'A Jefferson-backed 1807 federal law prohibiting all U.S. ships from trading in foreign ports in an effort to pressure Britain and France to respect American neutrality without going to war.']
          ],
          ['hist-g11-u3-expansion-1803-1823-map'],
          [
            P(
              'Thomas Jefferson, Letter to John Breckinridge on the Louisiana Treaty (August 12, 1803)',
              'Presidential Correspondence (Constitutional Interpretation & Federal Power)',
              'Analyze how Jefferson acknowledged that the Constitution contained no explicit clause for acquiring foreign territory yet argued that national necessity justified moving quickly before Napoleon reconsidered.'
            ),
            P(
              'Chief Justice John Marshall, Opinion in Marbury v. Madison (1803)',
              'Supreme Court Opinion (Constitutional Interpretation & Federal Power)',
              'Examine Marshall’s declaration that "it is emphatically the province and duty of the judicial department to say what the law is," establishing the Court as final arbiter of the Constitution.'
            )
          ]
        ),
        S(
          'The War of 1812, the American System & Missouri',
          [
            'Continued British impressment of sailors from American vessels, trade restrictions, and War Hawk ambitions for western and Canadian lands collided with Shawnee leader Tecumseh and his brother Tenskwatawa, who forged a pan-Indigenous confederacy in the Old Northwest to halt U.S. settler land cessions.',
            'During the War of 1812 (1812–1815), the United States weathered coastal blockades, the burning of Washington, D.C., and New England Federalist opposition, while U.S. campaigns killed Tecumseh at the Battle of the Thames (1813) and shattered Creek resistance in the Southeast.',
            'The Treaty of Ghent (December 1814) restored prewar U.S.–British boundaries without resolving maritime grievances, yet General Andrew Jackson’s lopsided victory at the Battle of New Orleans (January 1815) ignited a surge of popular nationalism and sealed the political collapse of the Federalist Party.',
            'Although postwar nationalism and one-party rule earned Monroe’s presidency the label "Era of Good Feelings," that surface harmony masked deep sectional and economic divisions that were sharply exposed by the Panic of 1819 and the Missouri Crisis (1820).',
            'Fierce regional debates accompanied the American System (Henry Clay)—combining protective tariffs, a Second Bank of the United States, and federally funded roads and canals—before Congress temporarily defused the Missouri Crisis via the Missouri Compromise (1820), admitting Missouri as a slave state, Maine as a free state, and banning slavery north of 36°30′ in the remaining Louisiana Purchase.',
            'As Latin American republics won independence from Spain, President James Monroe and Secretary of State John Quincy Adams issued the Monroe Doctrine (1823), declaring the Americas closed to future European colonization while pledging U.S. noninterference in European wars.'
          ],
          [
            ['War of 1812', 'A 1812–1815 conflict between the United States and Great Britain (alongside Britain’s Indigenous allies) sparked by maritime impressment, trade restrictions, and American expansion into Native homelands.'],
            ['impressment', 'The Royal Navy practice of stopping American merchant ships on the high seas and forcibly seizing sailors claimed to be British subjects or deserters.'],
            ['Tecumseh', 'A Shawnee political and military leader who traveled from the Great Lakes to the Gulf Coast organizing a pan-Indigenous confederacy to resist U.S. land treaties before dying in battle in 1813.'],
            ['Battle of New Orleans', 'A January 1815 engagement fought after the Treaty of Ghent was signed, in which Andrew Jackson’s diverse force of militia, regulars, free Black soldiers, and pirates repelled a major British assault.'],
            ['Treaty of Ghent', 'The December 1814 peace agreement ending the War of 1812 on the basis of status quo ante bellum—restoring prewar borders while leaving Indigenous allies without British protection.'],
            ['Era of Good Feelings', 'The period during James Monroe’s presidency (1817–1825) marked by post-1812 national pride and the collapse of the Federalist Party, though strained by the Panic of 1819 and sectionalism.'],
            ['American System (Henry Clay)', 'Speaker Henry Clay’s nationalist economic program calling for protective tariffs to nurture industry, a Second Bank of the United States for stable credit, and federal subsidies for internal improvements.'],
            ['Missouri Compromise (1820)', 'A legislative bargain brokered by Henry Clay that preserved the Senate balance by admitting Missouri as a slave state and Maine as a free state while prohibiting slavery north of latitude 36°30′ in the Louisiana Territory.'],
            ['Monroe Doctrine (1823)', 'A cornerstone 1823 foreign-policy statement warning European powers not to establish new colonies or reimpose monarchy in the Western Hemisphere.']
          ],
          [],
          [
            P(
              'Tecumseh, Speech to Governor William Henry Harrison at Vincennes (August 1810)',
              'Indigenous Diplomatic Oratory (Sovereignty vs. National Expansion)',
              'Analyze Tecumseh’s argument that the land belonged in common to all Native peoples and that no single chief or band had authority to sell shared territory to the United States.'
            ),
            P(
              'Henry Clay, "In Defense of the American System" Speech in the U.S. Senate (1832 / 1824 platform)',
              'Congressional Address (Sovereignty vs. National Expansion)',
              'Contrast Clay’s vision of protective tariffs and internal improvements binding western farms and eastern factories into a self-sufficient national home market.'
            )
          ]
        )
      ]
    ),
    C(
      'The Market Revolution & American Society (1800 – 1848)',
      'How did new transportation, communication, and factory systems link the North and Midwest together while reshaping work, immigration, and gender roles?',
      R({
        vocabCheck: [
          'Define the Market Revolution and explain how it shifted Northern and Midwestern households from local subsistence farming and artisan workshops to wage labor and commercial production.',
          'How did the cotton gin (Eli Whitney) and interchangeable parts simultaneously expand Southern slave-grown cotton and accelerate Northern mechanized manufacturing?',
          'Explain why New England entrepreneurs built the Lowell mills, who worked in those factories initially, and how working conditions changed by the 1830s and 1840s.',
          'Compare the economic and geographic impact of the Erie Canal, the steamboat (Robert Fulton), and early railroads on trade between the Midwest and Northeastern cities.',
          'How did the telegraph transform commercial pricing, journalism, and coordination across expanding rail networks?',
          'Contrast the primary push factors, settlement patterns, and occupational roles associated with Irish immigration and German immigration before 1848.',
          'Explain how rapid urbanization fueled nativism and the rise of the Know-Nothing Party while simultaneously fostering a distinct urban middle class.'
        ],
        timelineOrder: [
          '1793–1798: The cotton gin (Eli Whitney) revitalizes Southern plantation slavery while Whitney’s promotion of interchangeable parts lays foundations for mass manufacturing.',
          '1807: The steamboat (Robert Fulton), Clermont, steamed up the Hudson River, demonstrating two-way commercial navigation along major American rivers.',
          '1823–1825: Textile corporations expand the water-powered Lowell mills in Massachusetts, and New York completes the 363-mile Erie Canal linking the Great Lakes to the Atlantic.',
          '1830s–1844: Early railroads begin competing with canals across the Eastern states, and Samuel Morse demonstrates the commercial telegraph (1844) between Washington and Baltimore.',
          '1845–1850s: The Irish Potato Famine and European political upheaval accelerate Irish immigration and German immigration, prompting organized nativism and the movement that formed the Know-Nothing Party.'
        ],
        visualAnalysis: [
          'Examine the Market Revolution transportation and economic regions map (hist-g11-u3-market-rev-map). How did the Erie Canal, Great Lakes shipping, and early trunk railroads reorient Midwestern grain and livestock trade eastward toward New York and New England rather than solely down the Mississippi River?',
          'Using hist-g11-u3-market-rev-map, explain how regional specialization connected Southern cotton plantations, Northeastern textile factories, and Midwestern commercial farms even as the North and South diverged over wage labor versus enslaved labor.'
        ],
        checkUnderstanding: [
          'Why did the invention of the cotton gin—which Eli Whitney hoped might ease agricultural labor—instead trigger an explosive expansion of chattel slavery across the Deep South and supply raw fiber to Northern and British mills?',
          'How did the Lowell Factory Girls Association strikes of 1834 and 1836 challenge corporate paternalism, and why did mill owners increasingly turn to immigrant labor in the 1840s?',
          'What economic and cultural anxieties led native-born Protestant workers and politicians to embrace nativism against Catholic Irish and German newcomers?',
          'How did the shift of paid production from the household to factories and offices foster the "cult of domesticity" among the emerging middle class while excluding working-class, immigrant, and enslaved women from that ideal?'
        ],
        discussion: [
          'Did the Market Revolution expand economic freedom and opportunity for ordinary Americans, or did wage dependency, factory discipline, and boom-and-bust panics undermine Jefferson’s ideal of independent producers?',
          'How did canals, steamboats, railroads, and telegraphs create a stronger East–West economic alliance between the Northeast and Midwest—and what political consequences would that alliance carry by the 1850s?'
        ],
        writingPrompt: 'Write a well-structured comparative paragraph either (a) contrasting how the Market Revolution linked and transformed the North and Midwest versus the South, OR (b) comparing the causes, settlement patterns, and social reception of Irish immigration and German immigration before 1850. Support your comparison with at least four vocabulary terms and specific historical evidence.'
      }),
      [
        S(
          'Industrialization, Inventions & Transportation',
          [
            'During the first half of the nineteenth century, the Market Revolution transformed the United States from scattered local economies of yeoman farms and artisan shops into an interconnected national marketplace driven by cash crops, factory wage labor, and long-distance credit.',
            'Two innovations associated with Eli Whitney reshaped divergent regions: the cotton gin (Eli Whitney) made short-staple cotton dramatically more profitable—rapidly expanding enslaved plantation labor across the Deep South rather than reducing it—while interchangeable parts enabled Northern factories to mass-produce firearms, clocks, and farm machinery.',
            'In New England, Boston capitalists established the water-powered Lowell mills, recruiting young farm women ("mill girls") to live in supervised boardinghouses; when owners cut wages and sped up looms in the 1830s, women organized early labor walkouts and ten-hour-day petitions before employers increasingly hired desperate immigrant families.',
            'A state- and privately financed transportation boom slashed freight costs and travel times: the steamboat (Robert Fulton) turned the Mississippi and Ohio Rivers into two-way highways, New York’s Erie Canal (1825) connected the Great Lakes to New York City, and early railroads offered year-round overland speed independent of frozen waterways.',
            'Complementing steam transport, Samuel Morse’s electric telegraph (1844) separated communication from physical travel, transmitting market prices, rail schedules, and breaking news instantaneously across regions.'
          ],
          [
            ['Market Revolution', 'The early-nineteenth-century economic transformation in which transportation networks, mechanization, and commercial banking shifted Americans from household self-sufficiency toward market production and wage labor.'],
            ['cotton gin (Eli Whitney)', 'Eli Whitney’s 1793 mechanical device that rapidly separated sticky seeds from short-staple cotton fibers, fueling the rapid expansion of cotton cultivation and slavery across the Deep South.'],
            ['interchangeable parts', 'Standardized, machine-made components engineered to fit any product of the same model, pioneered in U.S. arms manufacturing to enable mass production and easy repair.'],
            ['Lowell mills', 'Integrated water-powered textile factories in Lowell, Massachusetts, that combined spinning and weaving under one roof and initially employed young New England farm women in company boardinghouses.'],
            ['Erie Canal', 'The 363-mile artificial waterway completed by New York State in 1825 connecting Lake Erie at Buffalo to the Hudson River, drastically cutting shipping costs and making New York City the nation’s commercial capital.'],
            ['steamboat (Robert Fulton)', 'Steam-powered river vessels popularized after Robert Fulton’s 1807 Clermont voyage, enabling fast upstream freight and passenger commerce on the Hudson, Ohio, and Mississippi Rivers.'],
            ['railroads', 'Steam-locomotive rail networks expanding rapidly from the 1830s onward that linked interior towns and Midwestern farms directly to Eastern ports regardless of terrain or winter freezes.'],
            ['telegraph', 'Samuel F. B. Morse’s electrical communication system (demonstrated in 1844) that sent coded pulses over wires, synchronizing national commodity markets, rail traffic, and newspaper reporting.']
          ],
          ['hist-g11-u3-market-rev-map'],
          [
            P(
              'Lowell Manufacturing Company Recruitment Handbill & Boarding-House Regulations (1830s)',
              'Corporate Broadside (Industrial Paternalism vs. Worker Reality)',
              'Examine how mill owners marketed Lowell to New England parents as a moral, educational, and well-paid temporary opportunity for young rural women.'
            ),
            P(
              'Harriet Hanson Robinson & "A Lowell Mill Girl" Letter in Voice of Industry (1845)',
              'Labor Press Testimony (Industrial Paternalism vs. Worker Reality)',
              'Contrast factory workers’ accounts of thirteen-hour shifts, lint-filled air, deafening machinery, and wage reductions that sparked the 1834 and 1836 Lowell turnouts.'
            )
          ]
        ),
        S(
          'Immigration, Urbanization & Shifting Gender Roles',
          [
            'Between 1820 and 1850, rising European population pressures, industrialization, and crises brought millions of newcomers across the Atlantic, led by Irish immigration fleeing British colonial poverty and the devastating 1845–1849 Potato Famine; arriving largely penniless, Irish newcomers clustered in Northeastern port cities and dug canals, laid railroad track, or worked in mills and domestic service.',
            'Concurrently, German immigration included displaced artisans, peasant farmers, and political refugees from the failed revolutions of 1848; often arriving with modest capital, many Germans established farms, breweries, and skilled trades in Midwestern cities such as Cincinnati, St. Louis, and Milwaukee.',
            'Rapid urbanization swelled cities like New York, Boston, Philadelphia, and Chicago faster than clean water, sanitation, or policing could keep pace, packing low-wage native and immigrant workers into crowded tenements while fueling street politics and voluntary associations.',
            'Anti-immigrant and anti-Catholic hostility—known as nativism—erupted in workplace competition, Bible riots, and secret societies that coalesced into the American or Know-Nothing Party, which demanded longer naturalization periods and restrictions on immigrant voting and officeholding.',
            'As factories and offices separated paid work from the home, a growing urban middle class of clerks, managers, merchants, and professionals embraced the ideology of "separate spheres," idealizing women as moral guardians of the private household even as working-class, immigrant, and enslaved women labored outside or under bondage.'
          ],
          [
            ['Irish immigration', 'The massive 1840s–1850s influx of predominantly Catholic refugees from Ireland’s Great Famine who settled mainly in Northeastern cities and provided essential labor for canals, railroads, factories, and households.'],
            ['German immigration', 'A diverse mid-nineteenth-century migration of Protestant, Catholic, and Jewish farmers, skilled craftworkers, and 1848 democratic reformers who settled heavily across the Midwest and Old Northwest.'],
            ['nativism', 'Anti-immigrant hostility driven by native-born Protestant fears that Catholic newcomers threatened American jobs, public schools, temperance, and republican institutions.'],
            ['Know-Nothing Party', 'Formally the American Party, an anti-Catholic, anti-immigrant political movement emerging from secret nativist orders that sought to curb immigrant naturalization and political influence.'],
            ['urbanization', 'The rapid growth of commercial and manufacturing cities along Atlantic ports, Great Lakes harbors, and river junctions, creating both vibrant civic life and severe tenement overcrowding.'],
            ['middle class', 'An expanding social stratum of white-collar clerks, merchants, professionals, and managers whose households emphasized domesticity, childhood education, and moral self-discipline.']
          ],
          [],
          [
            P(
              'Samuel F. B. Morse, Foreign Conspiracy Against the Liberties of the United States (1835)',
              'Nativist Tract (Nativist Fear vs. Immigrant Labor)',
              'Analyze how prominent nativists portrayed Catholic immigration as an organized European plot to subvert American public schools and democratic self-government.'
            ),
            P(
              'Irish Canal & Railroad Worker Letter Home to County Cork (1840s)',
              'Immigrant Personal Letter (Nativist Fear vs. Immigrant Labor)',
              'Contrast an Irish laborer’s firsthand account of grueling infrastructure work, anti-Irish "No Irish Need Apply" prejudice, remittances sent to starving relatives, and pride in American wages.'
            )
          ]
        )
      ]
    ),
    C(
      'Jacksonian Democracy, Federal Power & Indian Removal (1824 – 1840)',
      'How democratic was the Age of Jackson—who gained political voice, and who was excluded or forcibly removed?',
      R({
        vocabCheck: [
          'Explain how states achieved universal white male suffrage by the 1820s and 1830s—and identify which groups simultaneously lost or were denied voting rights.',
          'Why did supporters of Andrew Jackson denounce the outcome of the Election of 1824 ("corrupt bargain"), and how did that controversy reshape presidential campaigning in 1828?',
          'Define the spoils system and explain how Jackson defended rotating appointed federal offices among loyal party supporters.',
          'Trace how Southern anger over the Tariff of Abominations triggered the Nullification Crisis, and compare John C. Calhoun’s state-sovereignty theory with Jackson’s response.',
          'Why did Jackson wage the Bank War against the Second Bank of the United States, and how did his policies contribute to the formation of the opposition Whig Party?',
          'Explain the purpose of the Indian Removal Act (1830) and why white settlers and state governments in the Southeast demanded Cherokee, Creek, Choctaw, Chickasaw, and Seminole lands.',
          'How did Chief Justice John Marshall rule in Worcester v. Georgia (1832) regarding the Cherokee Nation, and how did federal defiance culminate in the Trail of Tears?'
        ],
        timelineOrder: [
          '1824: No candidate wins an Electoral College majority; the House elects John Quincy Adams after Henry Clay’s endorsement, prompting Jacksonians to decry the Election of 1824 ("corrupt bargain").',
          '1828: Expanded universal white male suffrage sweeps Andrew Jackson into the presidency just as Congress passes the high protective tariff critics label the Tariff of Abominations.',
          '1830: Congress narrowly passes the Indian Removal Act (1830), authorizing the president to negotiate the relocation of Eastern Native nations west of the Mississippi River.',
          '1832–1833: Jackson vetoes the Second Bank recharter in the Bank War, confronts South Carolina during the Nullification Crisis, and ignores the Supreme Court’s pro-sovereignty ruling in Worcester v. Georgia (1832).',
          '1834–1839: Opponents organize the Whig Party against executive overreach, while U.S. troops forcibly march the Cherokee Nation westward along the Trail of Tears (1838–1839).'
        ],
        visualAnalysis: [
          'Examine the Whig political cartoon "King Andrew the First" (hist-g11-u3-king-andrew-cartoon). What visual symbols—such as royal robes, a scepter, the "Veto" scroll, and the trampled Constitution—did critics use to argue that Andrew Jackson abused executive power?',
          'Inspect the map of Southeastern removals (hist-g11-u3-indian-removal-map). Trace the overland and river routes forced upon the Cherokee, Muscogee (Creek), Choctaw, Chickasaw, and Seminole nations into Indian Territory, and explain how cotton expansion drove their dispossession.'
        ],
        checkUnderstanding: [
          'Why did the elimination of property qualifications for white men expand mass party participation—parades, conventions, partisan newspapers—while many Northern and border states simultaneously stripped free Black men of the ballot?',
          'How could Andrew Jackson champion states’ rights when vetoing internal improvements and backing Georgia against the Cherokee, yet threaten military force to uphold federal supremacy during South Carolina’s Nullification Crisis?',
          'What economic consequences followed Jackson’s destruction of the Second Bank of the United States, transfer of federal deposits to "pet banks," and issuance of the Specie Circular ahead of the Panic of 1837?',
          'How did the Cherokee Nation use constitutional governance, print literacy, and the U.S. federal court system to defend their homeland—and what does the failure to enforce Worcester v. Georgia (1832) reveal about the limits of judicial power?'
        ],
        discussion: [
          'Evaluate the cartoon "King Andrew the First": was Andrew Jackson a champion of the "common man" checking unaccountable financial elites, or an authoritarian president who disregarded Congress, the Supreme Court, and constitutional limits?',
          'Compare the paths of resistance chosen by the Cherokee Nation in federal courts and petitions under Principal Chief John Ross with the armed guerrilla resistance of the Seminole Nation in Florida.'
        ],
        writingPrompt: 'Write a well-structured comparative paragraph contrasting the expansion of Jacksonian democracy for white male citizens with the federal policy of Indian Removal toward Native nations between 1824 and 1840. Analyze how popular sovereignty, executive power, and racial exclusion operated together in both developments, using at least four vocabulary terms and specific historical evidence.'
      }),
      [
        S(
          'Expanding Suffrage, the Second Party System & Federal Clashes',
          [
            'By the late 1820s, most states abolished property and taxpaying requirements to establish universal white male suffrage, fueling mass voter turnout, nominating conventions, and Penny Press campaigning—even as women remained disenfranchised and several states revoked voting rights previously held by property-owning free Black men.',
            'After winning a plurality of popular and electoral votes only to lose the House runoff to John Quincy Adams, supporters of war hero Andrew Jackson denounced the Election of 1824 ("corrupt bargain") and organized the Democratic Party to carry Jackson to victory in 1828.',
            'Presenting himself as the direct tribune of the common white citizen, Jackson institutionalized the spoils system—rewarding partisan loyalists with federal jobs—and exercised the presidential veto twelve times, more than all six previous presidents combined.',
            'When South Carolina invoked states’ rights to nullify the protective Tariff of Abominations (1828) and the Tariff of 1832, igniting the Nullification Crisis, Jackson proclaimed nullification treasonous and secured the Force Bill while Henry Clay brokered a gradual Compromise Tariff of 1833.',
            'Simultaneously, Jackson waged the Bank War, vetoing the Second Bank of the United States as a privileged monopoly favoring wealthy insiders and withdrawing federal funds into state "pet banks"—an assertion of executive power and economic disruption that united critics under Henry Clay and Daniel Webster into the rival Whig Party.'
          ],
          [
            ['universal white male suffrage', 'The early-nineteenth-century abolition of state property qualifications that extended voting rights to nearly all adult white men while explicitly excluding women, Native people, and most free Black men.'],
            ['Election of 1824 ("corrupt bargain")', 'The disputed 1824 presidential contest decided in the House of Representatives when Speaker Henry Clay backed John Quincy Adams and was subsequently named Secretary of State, infuriating Jacksonians.'],
            ['Andrew Jackson', 'Seventh U.S. president (1829–1837), frontier general, and founder of the Democratic Party who championed mass white male politics, executive veto power, hard-money banking, and Indian Removal.'],
            ['spoils system', 'The Jacksonian practice of rotating appointed government offices to reward loyal political party workers after an election victory ("to the victor belong the spoils").'],
            ['Nullification Crisis', 'The 1832–1833 constitutional standoff in which South Carolina declared federal tariffs void within its borders and threatened secession until Congress paired the Force Bill with a compromise tariff reduction.'],
            ['Tariff of Abominations', 'The Southern nickname for the steep 1828 protective tariff, which raised costs on imported manufactured goods and invited foreign retaliation against Southern cotton exports.'],
            ['Bank War', 'Andrew Jackson’s political campaign to destroy the Second Bank of the United States by vetoing its 1832 recharter bill and transferring federal deposits to state-chartered banks.'],
            ['Whig Party', 'The opposition political party formed in 1834 uniting supporters of Henry Clay’s American System, evangelical reformers, and critics of "King Andrew’s" executive authority.']
          ],
          ['hist-g11-u3-king-andrew-cartoon'],
          [
            P(
              'Andrew Jackson, Veto Message Regarding the Bank of the United States (July 10, 1832)',
              'Presidential Veto Message (Populist Executive Power vs. Constitutional Union)',
              'Examine how Jackson cast the Second Bank as an unconstitutional engine of aristocracy that enriched wealthy domestic and foreign stockholders at the expense of farmers and mechanics.'
            ),
            P(
              'Daniel Webster, Second Reply to Hayne (1830) & "King Andrew the First" Lithograph (c. 1833)',
              'Senate Oratory & Whig Satire (Populist Executive Power vs. Constitutional Union)',
              'Contrast Webster’s defense of perpetual constitutional union ("Liberty and Union, now and forever, one and inseparable!") and Whig warnings that Jackson’s vetoes trampled the separation of powers.'
            )
          ]
        ),
        S(
          'Indian Removal & the Trail of Tears',
          [
            'Hungry for fertile cotton lands and newly discovered gold in northern Georgia, Southern states and white settlers pressured Washington to extinguish Indigenous title; backed by Jackson, Congress narrowly passed the Indian Removal Act (1830) to relocate Eastern Native nations to Indian Territory (present-day Oklahoma).',
            'Unlike federal caricatures of wandering nomads, the Cherokee Nation in Georgia, Tennessee, and North Carolina had adopted a written constitution (1827), bilingual newspapers in Sequoyah’s syllabary, commercial farms, and schools while insisting on treaty-guaranteed sovereignty.',
            'Rather than taking up arms immediately, Cherokee leaders challenged Georgia’s seizure of their territory in the U.S. Supreme Court; in Worcester v. Georgia (1832), Chief Justice John Marshall ruled that the Cherokee Nation was a "distinct community" in which Georgia state laws had no force and only the federal government held diplomatic authority.',
            'Both Georgia officials and the Jackson administration refused to enforce the Court’s ruling, instead negotiating the fraudulent 1835 Treaty of New Echota with an unauthorized minority faction while Principal Chief John Ross submitted protest petitions signed by nearly 16,000 Cherokee citizens.',
            'After Choctaw, Muscogee (Creek), and Chickasaw removals and fierce Seminole armed resistance in Florida, U.S. soldiers rounded up Cherokee families into stockades in 1838 and forced them roughly 1,000 miles west on the Trail of Tears, where exposure, starvation, and disease killed approximately 4,000 of 16,000 Cherokee people.'
          ],
          [
            ['Indian Removal Act (1830)', 'An 1830 federal law championed by Andrew Jackson authorizing land exchanges and funds to relocate Native nations living east of the Mississippi River to western Indian Territory.'],
            ['Trail of Tears', 'The forced 1838–1839 military roundup and winter march of the Cherokee Nation from their Southeastern homelands to Oklahoma, resulting in the deaths of roughly one-quarter of those deported.'],
            ['Cherokee Nation', 'A sovereign Indigenous nation in the Southeast that established a constitutional republic, bilingual print culture, and legal defense of its ancestral lands against Georgia encroachment.'],
            ['Worcester v. Georgia (1832)', 'The 1832 Supreme Court decision holding that the Cherokee Nation possessed distinct territorial sovereignty and that Georgia had no constitutional authority to enforce state laws within Cherokee borders.'],
            ['John Marshall', 'Longest-serving Chief Justice of the United States (1801–1835), whose landmark rulings established judicial review, strengthened federal commercial power, and recognized tribal sovereignty against state intrusion.']
          ],
          ['hist-g11-u3-indian-removal-map'],
          [
            P(
              'Andrew Jackson, Second Annual Message to Congress on Indian Policy (December 6, 1830)',
              'Presidential Message (Paternalist Removal vs. Indigenous Sovereignty)',
              'Analyze how Jackson framed forced relocation as a "benevolent" and inevitable march of civilization that would allegedly save Native peoples from annihilation alongside white settlers.'
            ),
            P(
              'Principal Chief John Ross & the Cherokee Nation, Memorial and Protest to the U.S. Congress (1836)',
              'Indigenous Diplomatic Petition (Paternalist Removal vs. Indigenous Sovereignty)',
              'Contrast Ross’s constitutional and moral rebuttal condemning the fraudulent Treaty of New Echota and invoking binding federal treaties and natural rights to defend Cherokee nationhood.'
            )
          ]
        )
      ]
    ),
    C(
      'The Antebellum South, Religion & the Age of Reform (1800 – 1848)',
      "How did the Second Great Awakening inspire bold reform movements—and how did the rise of 'King Cotton' deepen defenses of slavery and sectional conflict?",
      R({
        vocabCheck: [
          'Explain how "King Cotton" came to dominate the U.S. export economy and how Northern banks, ships, and textile mills profited alongside the Southern planter elite.',
          'Describe the human toll of the domestic slave trade ("Second Middle Passage") from the Upper South to the expanding cotton frontier of the Deep South.',
          'Compare overt armed uprisings such as Nat Turner’s Rebellion (1831) with everyday resistance, family and religious resilience, and escape via Harriet Tubman and the Underground Railroad.',
          'How did the theology of the Second Great Awakening—emphasizing individual free will and moral perfectionism—motivate citizens to launch antebellum social reforms?',
          'Compare the philosophical and social goals of transcendentalism (Emerson/Thoreau), the temperance movement, Horace Mann (public education), and Dorothea Dix (asylums).',
          'How did William Lloyd Garrison (The Liberator) and Frederick Douglass transform antislavery activism from gradual colonization proposals to demands for immediate emancipation?',
          'Trace how female abolitionists organized the Seneca Falls Convention (1848) and modeled the Declaration of Sentiments on the Declaration of Independence.'
        ],
        timelineOrder: [
          '1800–1820s: Camp-meeting revivals of the Second Great Awakening sweep from the frontier to New York’s "Burned-Over District," inspiring voluntary moral reform societies as "King Cotton" expands across the Deep South.',
          '1831: William Lloyd Garrison (The Liberator) launches his militant abolitionist newspaper in Boston; eight months later, Nat Turner’s Rebellion (1831) in Virginia prompts harsher slave codes and Southern censorship.',
          '1837–1841: Horace Mann (public education) begins reforming Massachusetts common schools while Dorothea Dix (asylums) investigates the mistreatment of people with mental illness in local jails.',
          '1845: After escaping bondage in Maryland, Frederick Douglass publishes his bestselling Narrative, electrifying antislavery audiences in the United States and Britain.',
          '1848–1850s: Elizabeth Cady Stanton and Lucretia Mott convene the Seneca Falls Convention (1848) to adopt the Declaration of Sentiments, while Harriet Tubman escapes slavery and conducts daring missions on the Underground Railroad.'
        ],
        visualAnalysis: [
          'Examine the antebellum reform movements comparison matrix (hist-g11-u3-reform-matrix). How did religious revivalism and democratic ideals connect diverse causes—temperance, public schools, asylum reform, abolitionism, and women’s rights—through shared tactics of moral suasion, print media, and petitioning?',
          'Using hist-g11-u3-reform-matrix, explain why reform movements flourished primarily in the urbanizing North and Midwest while white Southern leaders increasingly viewed Northern reform—especially abolitionism—as a direct threat to Southern social order.'
        ],
        checkUnderstanding: [
          'If roughly three-quarters of white Southern families owned no enslaved people, why did many non-slaveholding yeoman farmers nonetheless support the racial hierarchy and political power of the Southern planter elite?',
          'How did Nat Turner’s Rebellion (1831) and the rise of Northern immediatist abolitionism shift white Southern politicians from apologizing for slavery as a "necessary evil" to defending it as a "positive good"?',
          'In what ways did enslaved African Americans build enduring kinship networks, syncretic Christian faith, spirituals, and covert resistance to preserve human dignity under chattel slavery?',
          'Why did participation in the abolitionist movement—including exclusion from the floor of the 1840 World Anti-Slavery Convention and fights over women speaking in public—catalyze the organized women’s rights movement at Seneca Falls?'
        ],
        discussion: [
          'Compare Henry David Thoreau’s transcendentalist argument for individual "civil disobedience" against unjust laws supporting slavery with institutional reformers like Horace Mann and Dorothea Dix who worked through state legislatures.',
          'Why did the demand for female suffrage in the Declaration of Sentiments prove far more controversial—even among many reformers present at Seneca Falls—than calls for married women’s property rights and educational access?'
        ],
        writingPrompt: 'Write a well-structured comparative paragraph comparing the antebellum abolitionist movement and the early women’s rights movement between 1830 and 1848. Analyze their shared roots in the Second Great Awakening, overlapping leadership, rhetorical strategies, and internal debates, using at least four vocabulary terms and specific historical evidence.'
      }),
      [
        S(
          'The Cotton Kingdom & Enslaved Resistance',
          [
            'By 1840, the Deep South supplied more than half of the world’s cotton, making "King Cotton" the nation’s leading export and enriching not only plantations from Georgia to Texas but also Northern textile mills, shipping firms, insurance companies, and banks.',
            'Although a majority of white Southerners—roughly three-quarters of white households—did not own enslaved people, a wealthy Southern planter elite (families enslaving twenty or more people) dominated Southern politics, law, and culture while cultivating white racial solidarity across class lines.',
            'After Congress banned the transatlantic slave importation in 1808, cotton expansion fueled a brutal domestic slave trade ("Second Middle Passage") that forcibly marched or shipped roughly one million enslaved men, women, and children from Virginia and Maryland to the Deep South, tearing apart countless families.',
            'Enslaved people resisted dehumanization daily through work slowdowns, tool breaking, covert literacy, extended kinship ties, and spirituals promising deliverance, while thousands escaped northward with aid from free Black and white allies along the Underground Railroad—led most famously by conductor Harriet Tubman.',
            'When enslaved preacher Nat Turner led Nat Turner’s Rebellion (1831) in Southampton County, Virginia, terrified Southern legislatures enacted stricter slave codes banning Black literacy and unsupervised worship, silenced Southern antislavery debate, and shifted from calling slavery a "necessary evil" to proclaiming it a paternalistic "positive good."'
          ],
          [
            ['"King Cotton"', 'The economic and political dominance of short-staple cotton in the antebellum South, which accounted for over half of U.S. exports and bound Southern planters to Northern and British textile markets.'],
            ['Southern planter elite', 'The wealthy minority of slaveholding families owning large plantations and twenty or more enslaved people who held disproportionate economic, cultural, and political power across the antebellum South.'],
            ['domestic slave trade', 'The forced internal commerce—often called the Second Middle Passage—that sold and relocated approximately one million enslaved people from the Upper South to booming Deep South cotton and sugar fields.'],
            ["Nat Turner's Rebellion (1831)", 'An August 1831 armed uprising of enslaved people in Virginia led by lay preacher Nat Turner that killed nearly sixty white residents before harsh repression and sweeping Southern laws banning enslaved literacy.'],
            ['Harriet Tubman', 'Born into bondage in Maryland, an escaped abolitionist, scout, and fearless Underground Railroad conductor who returned South repeatedly to guide roughly seventy enslaved family members and others to freedom.'],
            ['Underground Railroad', 'A clandestine, decentralized network of free Black communities, formerly enslaved people, and white abolitionist allies offering safe houses ("stations") and guides ("conductors") to freedom seekers heading North or to Canada.']
          ],
          [],
          [
            P(
              'John C. Calhoun, "Slavery a Positive Good" Speech in the U.S. Senate (February 6, 1837)',
              'Proslavery Senate Address (Proslavery Ideology vs. Enslaved Testimony)',
              'Examine how Calhoun rejected Jeffersonian apologies for bondage, claiming instead that Southern chattel slavery was a stable, paternalistic institution superior to Northern industrial "wage slavery."'
            ),
            P(
              'Frederick Douglass, Narrative of the Life of Frederick Douglass, an American Slave (1845)',
              'Abolitionist Autobiography (Proslavery Ideology vs. Enslaved Testimony)',
              'Contrast Douglass’s firsthand testimony exposing family separation, violent coercion, and the transformative power of clandestine literacy and resistance against proslavery paternalist myths.'
            )
          ]
        ),
        S(
          "The Second Great Awakening, Abolition & Women's Rights",
          [
            'Sweeping across frontier camp meetings and urban churches from 1800 through the 1840s, the Second Great Awakening rejected strict Calvinist predestination in favor of democratic salvation and moral free will, inspiring hundreds of thousands—especially women and African Americans—to perfect society by eradicating sin and injustice.',
            'Alongside evangelical revivalists, New England writers associated with transcendentalism (Emerson/Thoreau)—Ralph Waldo Emerson and Henry David Thoreau—championed individual conscience, nature, self-reliance, and peaceful civil disobedience against laws that upheld slavery or unjust war.',
            'Middle-class and working-class reformers organized massive voluntary campaigns: the temperance movement urged abstinence or legal bans to curb alcohol abuse, Horace Mann (public education) pioneered tax-supported common schools and teacher training, and Dorothea Dix (asylums) persuaded legislatures to build humane psychiatric hospitals rather than chaining mentally ill patients in prisons.',
            'Antislavery activism radicalized in 1831 when white printer William Lloyd Garrison (The Liberator) demanded immediate, uncompensated emancipation without overseas colonization, partnering alongside brilliant Black abolitionist orators and writers such as Sojourner Truth and Frederick Douglass despite mob violence and Congressional "gag rules."',
            'Experiencing gender discrimination within abolitionist societies and under coverture laws that denied married women property or legal standing, Elizabeth Cady Stanton and Lucretia Mott organized the Seneca Falls Convention (1848) in New York, issuing the Declaration of Sentiments ("all men and women are created equal") to launch the organized campaign for women’s legal, educational, and voting rights.'
          ],
          [
            ['Second Great Awakening', 'A widespread early-nineteenth-century Protestant religious revival emphasizing emotional preaching, individual free will, and the Christian duty to reform moral and social evils.'],
            ['transcendentalism (Emerson/Thoreau)', 'A New England philosophical and literary movement led by Ralph Waldo Emerson and Henry David Thoreau emphasizing intuition, nature, individual conscience, and moral resistance to unjust authority.'],
            ['temperance', 'A mass antebellum reform crusade—heavily led by evangelical women and middle-class associations—seeking to reduce or prohibit alcohol consumption to protect families and worker discipline.'],
            ['Horace Mann (public education)', 'Massachusetts educational reformer who championed free, tax-supported common schools, standardized curricula, longer school terms, and professional normal schools for teachers.'],
            ['Dorothea Dix (asylums)', 'Social reformer whose meticulous investigations of jails and almshouses convinced state legislatures across the country to establish dedicated, humane public mental asylums.'],
            ['William Lloyd Garrison (The Liberator)', 'Radical Boston abolitionist who founded the antislavery newspaper The Liberator in 1831 and co-founded the American Anti-Slavery Society to demand immediate emancipation and racial equality.'],
            ['Frederick Douglass', 'Formerly enslaved statesman, author, and publisher of The North Star whose towering speeches and autobiographies became the most influential voice for abolition and equal citizenship.'],
            ['Seneca Falls Convention (1848)', 'The landmark July 1848 gathering in Seneca Falls, New York, organized by Elizabeth Cady Stanton and Lucretia Mott that launched the formal women’s rights movement in the United States.'],
            ['Declaration of Sentiments', 'The 1848 manifesto drafted primarily by Elizabeth Cady Stanton at Seneca Falls, modeled on the Declaration of Independence to list legal grievances against male supremacy and demand women’s suffrage.']
          ],
          ['hist-g11-u3-reform-matrix'],
          [
            P(
              'William Lloyd Garrison, "To the Public," Inaugural Editorial in The Liberator (January 1, 1831)',
              'Abolitionist Manifesto (Moral Urgency & Equal Rights)',
              'Analyze Garrison’s uncompromising break with gradualism: "I will be as harsh as truth, and as uncompromising as justice... AND I WILL BE HEARD."'
            ),
            P(
              'Elizabeth Cady Stanton et al., The Declaration of Sentiments (Seneca Falls, July 1848)',
              'Women’s Rights Manifesto (Moral Urgency & Equal Rights)',
              'Examine how delegates recast Jefferson’s 1776 preamble—"that all men and women are created equal"—to indict coverture, educational exclusion, and the denial of the Elective Franchise.'
            )
          ]
        )
      ]
    )
  ]
};
