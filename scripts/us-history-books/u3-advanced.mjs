// u3-advanced.mjs — Grade 11 U.S. History [Advanced], Unit 3
// Unit 3: Expansion, Market Revolution & Democracy (1800 – 1848)
// 4 chapters (Ch. 6–9), 8 sections. Rigorous comparative analysis, historiography, and document-based writing.
import { S, C, R, P } from './authoring.mjs';

export default {
  title: 'Unit 3: Expansion, Market Revolution & Democracy',
  summary:
    'An analytical examination of the United States from 1800 to 1848: how Jeffersonian expansion, the Marshall Court, the War of 1812, and the Missouri Compromise reshaped federal authority and early sectionalism; how the Market Revolution linked Northern industry, Midwest commercial agriculture, and Southern cotton while transforming labor, immigration, and gender norms; how Jacksonian political democratization coincided with executive assertion and the forced removal of Indigenous nations; and how the rise of "King Cotton" collided with enslaved resistance, the Second Great Awakening, abolitionism, and early women’s rights.',
  chapters: [
    C(
      'Jefferson, the War of 1812 & Regional Interests (1800 – 1824)',
      'How did the United States assert its power on the world stage and strengthen federal authority while regional tensions over slavery began to emerge?',
      R({
        vocabCheck: [
          'Analyze how Thomas Jefferson’s execution of the Louisiana Purchase (1803) illustrated a pragmatic loose vs. strict construction (shift) despite his earlier constitutional principles.',
          'Evaluate the scientific, diplomatic, and geopolitical purposes of the Lewis & Clark expedition and the indispensable linguistic and navigational role of Sacagawea.',
          'Explain how Chief Justice John Marshall’s opinion in Marbury v. Madison (1803) established judicial review and positioned the Supreme Court as a co-equal branch of federal power.',
          'Compare the Marshall Court’s rulings in McCulloch v. Maryland (1819) and Gibbons v. Ogden (1824), showing how implied powers and the Commerce Clause strengthened national supremacy over state interference.',
          'Contrast Jefferson’s naval projection in the Barbary Wars with his coercive economic diplomacy under the Embargo Act (1807), and assess why the embargo backfired on American port economies.',
          'Trace how British impressment and frontier conflicts involving Tecumseh and congressional War Hawks pushed the republic into the War of 1812.',
          'Explain how the Treaty of Ghent, the Battle of New Orleans, and the discredited Hartford Convention (end of Federalists) ushered in the nationalist Era of Good Feelings.',
          'Analyze how Henry Clay’s American System (Henry Clay) sought to knit regional economies together through protective tariffs, a national bank, and federally funded internal improvements.',
          'Assess how the Panic of 1819 and the debate over Missouri statehood shattered one-party harmony, resulting in the Missouri Compromise (1820) and the 36°30′ line.',
          'Connect the territorial gains of the Adams-Onís Treaty (1819) to the diplomatic assertion of Western Hemisphere non-colonization in the Monroe Doctrine (1823).'
        ],
        timelineOrder: [
          '1801–1803: President Jefferson dispatches naval squadrons in the Barbary Wars, executes the Louisiana Purchase (1803) through a loose vs. strict construction (shift), and sees the Supreme Court establish judicial review in Marbury v. Madison (1803).',
          '1804–1807: Guided across critical stretches by Sacagawea, Lewis & Clark map the Missouri-Columbia corridor to the Pacific, while British maritime seizures prompt Congress to pass the economically disruptive Embargo Act (1807).',
          '1811–1815: Driven by British impressment and frontier clashes against Tecumseh’s confederacy, War Hawks secure a declaration opening the War of 1812, which concludes with the Treaty of Ghent, the collapse of Federalists after the Hartford Convention (end of Federalists), and Andrew Jackson’s victory at the Battle of New Orleans.',
          '1816–1819: Amid the Era of Good Feelings, nationalists advance the American System (Henry Clay) featuring protective tariffs and internal improvements, before land speculation triggers the Panic of 1819 and McCulloch v. Maryland (1819) upholds the Second Bank alongside the Adams-Onís Treaty (1819) acquiring Florida.',
          '1820: Sectional crisis over slavery’s westward expansion produces the Missouri Compromise (1820), admitting Missouri as a slave state and Maine as a free state while drawing the 36°30′ line across the Louisiana Territory.',
          '1823–1824: President Monroe proclaims the Monroe Doctrine (1823) warning European powers against new American colonization, while Gibbons v. Ogden (1824) affirms broad federal authority over interstate commerce (causal chain: territorial expansion & maritime crisis → nationalist surge → Marshall Court supremacy & sectional compromise).'
        ],
        visualAnalysis: [
          'Examine the U.S. Territorial Expansion & Boundaries map (hist-g11-u3-expansion-1803-1823-map): Trace the geographic scope of the Louisiana Purchase (1803), the Lewis & Clark route, the Florida cession and Pacific boundary of the Adams-Onís Treaty (1819), and the 36°30′ line of the Missouri Compromise (1820). Why did doubling the republic’s territory make the question of slave versus free state admission unavoidable?',
          'Analyze the early segment of the Unit 3 chronology (hist-g11-u3-timeline) from 1803 to 1823: Identify how milestones of national consolidation (Louisiana Purchase, War of 1812, Monroe Doctrine) intersected with rising sectional alarm over the Missouri Compromise (1820).'
        ],
        sourceAnalysis: [
          'Compare Thomas Jefferson’s 1803 private correspondence wrestling with the constitutionality of the Louisiana Purchase against Chief Justice John Marshall’s opinion in Marbury v. Madison (1803): How did executive pragmatism and judicial assertion each expand federal authority beyond strict textual literalism?',
          'Compare Shawnee leader Tecumseh’s 1810–1811 speeches urging pan-Indigenous unity against U.S. land cessions with Henry Clay’s speeches defending the American System: How did Clay’s vision of internal improvements and western integration depend directly on the dispossession that Tecumseh resisted?'
        ],
        checkUnderstanding: [
          'Why did Democratic-Republicans who once championed strict construction in the 1790s adopt Hamiltonian tools—treaty-based land acquisition, a rechartered national bank, and protective tariffs—between 1803 and 1816?',
          'How did John Marshall’s decisions in Marbury v. Madison (1803), McCulloch v. Maryland (1819), and Gibbons v. Ogden (1824) entrench Federalist constitutional nationalism long after the Federalist Party collapsed following the Hartford Convention (end of Federalists)?',
          'Why did the Era of Good Feelings prove misleading as a label for the years 1815–1824 when examined alongside the Panic of 1819, tariff disputes, and the Missouri debate?',
          'Evaluate why Thomas Jefferson described the Missouri Compromise (1820) as a “fire bell in the night”: how did the 36°30′ line temporarily preserve Senate parity while hardening geographic battle lines over slavery?'
        ],
        discussion: [
          'Structured Debate 1 — Principle vs. Statecraft in 1803: Was Jefferson’s decision to ratify the Louisiana Purchase (1803) without a constitutional amendment a statesmanlike act securing the republic’s agrarian future, or a dangerous precedent proving that strict construction disappears whenever the party in power wants to act?',
          'Structured Debate 2 — Nationalism vs. Regional Interest: Did Henry Clay’s American System (Henry Clay)—combining protective tariffs, a national bank, and federally funded internal improvements—genuinely serve the whole Union, or did it disproportionately favor Northern manufacturers and Western commercial towns at the expense of Southern exporters and Indigenous homelands?'
        ],
        writingPrompt:
          'MINI-DBQ / LEQ SHORT ESSAY (1800 – 1824): Evaluate the extent to which Marshall Court rulings, territorial expansion, and economic nationalism strengthened federal authority while intensifying sectionalism between 1800 and 1824. Develop a historically defensible thesis addressing judicial nationalism (Marbury, McCulloch, Gibbons), western expansion (Louisiana Purchase, War of 1812, Adams-Onís Treaty), and sectional conflict (American System, Panic of 1819, Missouri Compromise), citing primary source perspectives (such as Jefferson, Marshall, Tecumseh, or Henry Clay).'
      }),
      [
        S(
          'The Era of Jefferson, the Marshall Court & Expansion',
          [
            'In the Election of 1800, an Electoral College tie between Democratic-Republican running mates Thomas Jefferson and Aaron Burr forced thirty-six ballots in the House of Representatives and led directly to the Twelfth Amendment (1804), separating presidential and vice-presidential electoral ballots.',
            'Taking office after 1800 pledging agrarian simplicity and limited government, Thomas Jefferson swiftly demonstrated a loose vs. strict construction (shift): he dispatched naval forces without a formal declaration of war in the Barbary Wars (1801–1805) and doubled U.S. territory via the Louisiana Purchase (1803) despite doubting the Constitution explicitly authorized acquiring and incorporating foreign land.',
            'To survey the vast trans-Mississippi acquisition, establish trade and diplomatic claims with Plains and Northwest Native nations, and locate a Pacific water route, Jefferson commissioned the Lewis & Clark expedition (1804–1806), whose survival and diplomacy relied heavily on Shoshone interpreter and guide Sacagawea.',
            'Caught between Napoleonic Britain and France on the high seas, Jefferson sought peaceful coercion through the Embargo Act (1807), banning all U.S. foreign exports—a policy that crippled New England shipping and Southern agricultural exports while inadvertently stimulating early domestic manufacturing.',
            'Meanwhile, Federalist Chief Justice John Marshall transformed the judiciary into an engine of constitutional nationalism: Marbury v. Madison (1803) established judicial review over federal statutes, McCulloch v. Maryland (1819) upheld implied powers for the Second Bank and barred states from taxing federal institutions, and Gibbons v. Ogden (1824) struck down state steamboat monopolies under federal interstate commerce power.',
            'Continental borders consolidated further through the Adams-Onís Treaty (1819), in which Spain ceded Florida to the United States and relinquished its Pacific Northwest claims north of the 42nd parallel in exchange for U.S. recognition of Spanish sovereignty over Texas.'
          ],
          [
            ['Twelfth Amendment (1804)', 'Constitutional amendment ratified in 1804 following the deadlocked Election of 1800 between Thomas Jefferson and Aaron Burr, requiring presidential electors to cast separate ballots for president and vice president.'],
            ['Louisiana Purchase (1803)', '1803 treaty with Napoleonic France acquiring roughly 828,000 square miles west of the Mississippi River for $15 million, doubling U.S. territory while accelerating westward settler expansion onto Indigenous lands.'],
            ['Lewis & Clark', '1804–1806 Corps of Discovery expedition led by Meriwether Lewis and William Clark to map the Louisiana Territory, document western ecology, and assert U.S. diplomatic presence to the Pacific Ocean.'],
            ['Sacagawea', 'Lemhi Shoshone woman whose geographic knowledge, linguistic interpretation, and presence with her infant son proved vital to the safe passage and Indigenous diplomacy of the Lewis & Clark expedition.'],
            ['Marbury v. Madison (1803)', 'Landmark Supreme Court decision authored by Chief Justice John Marshall that struck down part of the Judiciary Act of 1789, firmly establishing the federal judiciary’s power of judicial review.'],
            ['judicial review', 'Constitutional authority of the Supreme Court to examine acts of Congress, the executive, and state governments and invalidate those found contrary to the U.S. Constitution.'],
            ['Embargo Act (1807)', 'Jeffersonian statute prohibiting all American vessels from sailing to foreign ports in hopes of forcing Britain and France to respect U.S. neutrality; devastated U.S. maritime trade and drew fierce New England protest.'],
            ['loose vs. strict construction (shift)', 'Ironic reversal in which Jeffersonian Democratic-Republicans—formerly champions of strict Tenth Amendment limits—invoked broad federal treaty and executive powers to purchase Louisiana and enforce the Embargo Act.'],
            ['Barbary Wars', '1801–1805 (and 1815) U.S. naval campaigns in the Mediterranean against North African Barbary states (particularly Tripoli) to end tribute payments and protect American merchant shipping.'],
            ['McCulloch v. Maryland (1819)', 'Marshall Court ruling affirming that Congress possessed implied powers under the Necessary and Proper Clause to charter the Second Bank of the United States and that states could not tax federal institutions (“the power to tax involves the power to destroy”).'],
            ['Gibbons v. Ogden (1824)', 'Marshall Court decision invalidating a New York state steamboat monopoly and defining Congress’s Interstate Commerce Clause authority broadly to encompass navigation and commercial intercourse across state lines.'],
            ['Adams-Onís Treaty (1819)', '1819 Transcontinental Treaty negotiated by Secretary of State John Quincy Adams in which Spain ceded Florida to the U.S. and defined the western boundary of the Louisiana Purchase all the way to the Pacific Ocean.']
          ],
          ['hist-g11-u3-expansion-1803-1823-map'],
          [
            P(
              'Thomas Jefferson, Letter to John Breckinridge on the Louisiana Purchase (August 12, 1803)',
              'Presidential Constitutional Correspondence',
              'Jefferson admits that the Constitution “has made no provision for our holding foreign territory, still less for incorporating foreign nations into our Union,” yet urges swift ratification like a guardian investing prudently for a ward. Examine how national expansion overrode his strict-constructionist scruples.'
            ),
            P(
              'Chief Justice John Marshall, *Marbury v. Madison* Opinion (1803)',
              'Supreme Court Constitutional Ruling',
              'Declaring that “it is emphatically the province and duty of the judicial department to say what the law is,” Marshall denies Marbury’s commission on jurisdictional grounds while claiming supreme judicial authority to void unconstitutional statutes. Notice how judicial restraint in the immediate dispute secured enduring institutional power.'
            )
          ]
        ),
        S(
          'The War of 1812, the American System & Missouri',
          [
            'Persistent British impressment of sailors from American ships, British trade orders in council, and frontier conflict in the Old Northwest—where Shawnee brothers Tecumseh and Tenskwatawa forged a pan-Indigenous confederacy to halt U.S. land treaties—rallied young Southern and Western War Hawks in Congress to declare the War of 1812.',
            'Despite early U.S. invasions of Canada stalling and British troops burning federal buildings in Washington, Tecumseh’s death at the Battle of the Thames shattered Northwest Indigenous unity, the Treaty of Ghent (1814) restored prewar boundaries, and Andrew Jackson’s post-treaty triumph at the Battle of New Orleans (1815) ignited nationalist pride while discrediting New England’s antiwar Hartford Convention (end of Federalists).',
            'During the ensuing Era of Good Feelings under James Monroe, nationalist Republicans championed the American System (Henry Clay)—combining the Second Bank of the United States, protective tariffs (starting in 1816) to shield infant textile mills, and federal subsidies for roads and canals known as internal improvements, though presidents Madison and Monroe vetoed several infrastructure bills on constitutional grounds.',
            'In reality, the celebratory label "Era of Good Feelings" masked deep sectional and economic divisions over tariffs, banking, internal improvements, and slavery that were sharply exposed by the Panic of 1819 and the Missouri Crisis (1820).',
            'Economic harmony fractured during the Panic of 1819, the nation’s first major market depression, when falling global cotton prices and credit contraction by the Second Bank triggered widespread western farm foreclosures, urban unemployment, and populist resentment toward eastern financiers.',
            'Simultaneously, Missouri’s application for statehood as a slave state threatened Senate sectional balance until Henry Clay brokered the Missouri Compromise (1820) (admitting Missouri as slave, Maine as free, and barring slavery north of the 36°30′ line in the remaining Louisiana Territory), while Secretary of State John Quincy Adams crafted the Monroe Doctrine (1823) asserting U.S. diplomatic primacy against European recolonization in the Americas.'
          ],
          [
            ['War of 1812', '1812–1815 conflict between the United States and Great Britain (and Britain’s Indigenous allies) sparked by maritime impressment, trade restrictions, and western frontier expansion; confirmed U.S. sovereignty and devastated Indigenous confederacies east of the Mississippi.'],
            ['impressment', 'Royal Navy practice of forcibly boarding American merchant ships and seizing sailors alleged to be British deserters, outraging U.S. public opinion as an assault on national honor.'],
            ['Tecumseh', 'Shawnee political and military leader who, alongside his brother Tenskwatawa (the Prophet), organized a pan-Indigenous confederacy resisting U.S. land cessions before dying allied with Britain at the Battle of the Thames (1813).'],
            ['Battle of New Orleans', 'January 1815 lopsided American victory led by General Andrew Jackson over veteran British forces—fought two weeks after the Treaty of Ghent was signed—making Jackson a national hero.'],
            ['Treaty of Ghent', 'December 1814 peace agreement signed in Belgium ending the War of 1812 on status quo ante bellum terms (restoring prewar borders without resolving impressment), while abandoning Britain’s demand for an Indigenous buffer state.'],
            ['Era of Good Feelings', 'Period roughly spanning James Monroe’s presidency (1817–1825) marked by one-party Democratic-Republican dominance and postwar nationalism, yet masking deep disputes over tariffs, banking, internal improvements, and slavery.'],
            ['American System (Henry Clay)', 'Nationalist economic program championed by Speaker Henry Clay uniting three pillars: protective tariffs for domestic industry, a national bank for stable currency, and federally financed internal improvements (roads and canals).'],
            ['Missouri Compromise (1820)', '1820 legislative bargain engineered by Henry Clay admitting Missouri as a slave state and Maine as a free state to preserve Senate equality, while prohibiting slavery in the Louisiana Purchase north of latitude 36°30′.'],
            ['Monroe Doctrine (1823)', '1823 foreign-policy declaration drafted largely by John Quincy Adams warning European powers against further colonization or monarchical intervention in the Western Hemisphere in return for U.S. noninterference in European wars.'],
            ['War Hawks', 'Group of ardent young Southern and Western Democratic-Republican congressmen (led by Henry Clay and John C. Calhoun) elected in 1810 who demanded war with Britain to defend national honor, conquer Canada, and crush frontier Indigenous resistance.'],
            ['Hartford Convention (end of Federalists)', 'Late 1814 gathering of New England Federalist delegates proposing constitutional amendments to curb Southern and Western power; arriving alongside news of Ghent and New Orleans, it branded Federalists as disloyal and doomed the party.'],
            ['Panic of 1819', 'First major U.S. financial crisis caused by collapsing postwar commodity prices, speculative western land booms, and sudden credit tightening by the Second Bank of the United States, fueling sectional distrust.'],
            ['36°30′ line', 'Geographic boundary established by the Missouri Compromise (along Missouri’s southern border) dividing future free territory to the north from territory open to slavery to the south within the Louisiana Purchase.'],
            ['protective tariffs', 'Import taxes (such as the Tariff of 1816) designed not merely for revenue but to raise the price of foreign manufactured goods, protecting Northern factories while raising living and equipment costs for Southern planters.'],
            ['internal improvements', 'Federally or state-funded infrastructure projects—turnpikes, canals, harbors, and bridges—debated fiercely over whether the Constitution permitted federal spending on local or regional public works.']
          ],
          [],
          [
            P(
              'Tecumseh, Speech to the Osage & Address to Governor William Henry Harrison (1810–1811)',
              'Pan-Indigenous Diplomatic Oratory',
              'Tecumseh condemns piecemeal land-cession treaties by arguing that the land belongs collectively to all Native peoples (“Sell a country! Why not sell the air, the great sea, as well as the earth?”) and warns that only intertribal unity can stop relentless U.S. encroachment.'
            ),
            P(
              'Henry Clay, Speech in Defense of the American System (1824 / echoes of 1816–1820 Nationalist Program)',
              'Congressional Economic Address',
              'Clay argues that protective tariffs and internal improvements will free the United States from reliance on volatile European markets by creating a self-sustaining “home market” linking Western grain, Southern cotton, and Northern factories. Compare whom Clay’s national vision includes—and whom it displaces.'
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
          'Define the Market Revolution and explain how it shifted American households from local subsistence and artisan production toward wage labor and distant cash markets.',
          'Analyze how Eli Whitney’s cotton gin (Eli Whitney) and interchangeable parts simultaneously revitalized Southern plantation slavery and accelerated Northern mechanized manufacturing.',
          'Evaluate how the Erie Canal, the steamboat (Robert Fulton), railroads, and Samuel Morse’s telegraph compressed travel times, slashed freight costs, and bound the Midwest to Northeastern ports.',
          'Explain how the mechanical reaper and steel plow propelled Midwest commercial farming and entrenched three-way regional specialization across the North, West, and South.',
          'Examine labor conditions in the Lowell mills and explain why wage cuts and speedups prompted female operatives and urban journeymen to form Early trade unions.',
          'Compare the push-pull factors, settlement patterns, and occupational niches of antebellum Irish immigration and German immigration.',
          'Connect rapid urbanization, overcrowded tenements, and immigrant canal/rail labor to the transformation of Northern and Midwestern cities.',
          'Trace how anti-immigrant and anti-Catholic nativism crystallized politically into the secretive Know-Nothing Party.',
          'Analyze how the rise of a white-collar urban middle class fostered the ideology of the cult of domesticity / separate spheres alongside changing family size.',
          'Contrast the idealized middle-class domestic sphere with the lived economic realities of Lowell mill workers, immigrant domestic servants, and enslaved women.'
        ],
        timelineOrder: [
          '1793–1807: Eli Whitney introduces the cotton gin (Eli Whitney) and demonstrates interchangeable parts for firearms, while Robert Fulton’s Clermont proves the commercial viability of the steamboat (Robert Fulton) on the Hudson River.',
          '1814–1825: Francis Cabot Lowell establishes integrated textile production leading to the Lowell mills in Massachusetts, and New York completes the 363-mile Erie Canal (1825), slashing freight costs between the Great Lakes and New York City.',
          '1830s: Early railroads begin competing with canals while Cyrus McCormick’s mechanical reaper and John Deere’s steel plow unlock prairie commercial farming and deepen regional specialization.',
          '1834–1842: Female textile operatives stage ”turn-outs” at the Lowell mills and urban artisans organize Early trade unions (gaining legal recognition in Commonwealth v. Hunt, 1842) as urbanization accelerates.',
          '1844: Samuel F. B. Morse transmits the first intercity message over the electric telegraph, synchronizing commodity prices, rail schedules, and news across regions.',
          '1845–1854: The Great Hunger in Ireland and political upheaval in the German states drive massive Irish immigration and German immigration into urban tenements and canal/rail labor, provoking fierce nativism and the rise of the Know-Nothing Party (causal chain: technological & transport innovation → regional market integration → wage labor & mass immigration → class stratification & nativist backlash).'
        ],
        visualAnalysis: [
          'Examine the Market Revolution transportation and economic network map (hist-g11-u3-market-rev-map): Trace how the Erie Canal, Great Lakes shipping, steamboats, and early railroads connected Midwest commercial farming directly to Northeastern manufacturing hubs while leaving the South’s riverine transport oriented toward coastal cotton exports.',
          'Analyze regional economic divergence on hist-g11-u3-market-rev-map: Explain why this East-West transportation web forged closer economic and political alignment between the Northeast and Old Northwest while increasing the South’s isolation—even as Northern Lowell mills depended heavily on Southern slave-grown cotton.'
        ],
        sourceAnalysis: [
          'Compare a Waltham-Lowell Company promotional circular touting moral boardinghouses and respectable wages with a Lowell mill worker’s letter (or Voice of Industry editorial) describing 13-hour shifts, lint-filled air, and wage reductions: How did industrialists and workers contest the meaning of “free labor” and republican independence?',
          'Compare a nativist tract warning that Catholic immigrants threatened American republican institutions (such as Samuel Morse’s or Know-Nothing rhetoric) with an Irish immigrant laborer’s letter home describing canal/rail construction and urban tenements: How do these sources illuminate the gap between American economic reliance on immigrant labor and civic exclusion?'
        ],
        checkUnderstanding: [
          'Why do historians argue that the cotton gin (Eli Whitney) and Northern Lowell mills were two halves of a single interdependent economic system rather than wholly separate regional economies?',
          'How did the shift from artisan workshops to factory wage labor alter workers’ control over time, skill, and economic independence, and what legal and economic obstacles hindered Early trade unions?',
          'Why did Irish immigration concentrate predominantly in Northeastern coastal cities and canal/rail labor, whereas German immigration more frequently established Midwest farming communities and skilled artisan trades?',
          'How did the Market Revolution reshape gender expectations through the cult of domesticity / separate spheres and changing family size, and which groups of women were excluded from that ideal?'
        ],
        discussion: [
          'Structured Debate 1 — Liberation or Exploitation in the Lowell Mills?: For young New England farm women in the 1820s and 1830s, did working in the Lowell mills represent unprecedented personal autonomy and cash independence, or a new form of industrial exploitation disguised as paternalism?',
          'Structured Debate 2 — Market Integration and Democratic Equality: Did the Market Revolution widen economic opportunity by lowering consumer prices and opening commercial farming and middle-class professions, or did it erode Jeffersonian equality by concentrating wealth, crowding workers into tenements, and fueling nativism?'
        ],
        writingPrompt:
          'MINI-DBQ / LEQ SHORT ESSAY (1800 – 1848): Evaluate the extent to which the Market Revolution transformed regional economies, labor systems, immigration patterns, and gender roles in the United States between 1800 and 1848. Develop a historically defensible thesis that accounts for transportation and industrial innovations alongside the lived experiences of factory operatives, Irish and German immigrants, and middle-class women, citing primary source evidence (such as Lowell company versus worker accounts, or nativist versus immigrant writings).'
      }),
      [
        S(
          'Industrialization, Inventions & Transportation',
          [
            'Between 1800 and 1848, the Market Revolution reoriented American life from household self-sufficiency and local barter toward national and transatlantic commodity markets, driven by mechanized factories, credit networks, and dramatic reductions in shipping time and cost.',
            'Technological breakthroughs linked disparate regions: Eli Whitney’s cotton gin (Eli Whitney) (1793) made short-staple cotton dramatically more profitable and massively expanded chattel slavery across the Deep South rather than reducing the demand for enslaved labor, while his promotion of interchangeable parts laid the groundwork for mass manufacturing, exemplified by the water-powered Lowell mills in Massachusetts that integrated spinning and weaving under one roof using young New England farm women.',
            'A transportation and communications revolution knit the Northeast and Old Northwest into a unified economic corridor: Robert Fulton’s steamboat (Robert Fulton) (1807) enabled two-way river commerce, New York’s Erie Canal (1825) connected the Great Lakes to the Hudson River, early railroads provided year-round overland freight transit, and Samuel Morse’s telegraph (1844) transmitted instant market data.',
            'On western prairies, John Deere’s steel plow and Cyrus McCormick’s mechanical reaper enabled families to cultivate vast acreages for distant markets, shifting farmers into commercial farming and cementing three-way regional specialization—Midwest grain and livestock, Southern raw cotton, and Northeastern textiles, shoes, and finance.',
            'As competition intensified in the 1830s and 1840s, mill owners cut piece rates and sped up looms, prompting Lowell women to organize strikes (“turn-outs”) and urban artisans to form Early trade unions demanding a ten-hour workday—winning a key legal milestone when the Massachusetts Supreme Court ruled in Commonwealth v. Hunt (1842) that unions were not unlawful conspiracies.'
          ],
          [
            ['Market Revolution', 'Sweeping antebellum economic transformation (c. 1800–1848) in which innovations in transportation, communication, agriculture, and manufacturing shifted Americans from subsistence production into integrated national wage and commodity markets.'],
            ['cotton gin (Eli Whitney)', '1793 mechanical device invented by Eli Whitney that rapidly separated sticky seeds from short-staple cotton fibers, making cotton overwhelmingly profitable and fueling the massive expansion of Deep South slavery.'],
            ['interchangeable parts', 'Manufacturing method pioneered in firearms production by Eli Whitney and Simeon North using standardized, machine-made components rather than custom artisan fitting, enabling mass assembly and easy repair.'],
            ['Lowell mills', 'Integrated water-powered textile factories in Lowell, Massachusetts (modeled on Francis Cabot Lowell’s Waltham system) that initially recruited young New England farm women to live in supervised company boardinghouses before shifting toward immigrant labor.'],
            ['Erie Canal', '363-mile New York state waterway completed in 1825 linking Lake Erie at Buffalo to the Hudson River at Albany; slashed freight rates by over 85%, spurred Midwestern settlement, and made New York City the nation’s commercial capital.'],
            ['steamboat (Robert Fulton)', 'Steam-powered river vessel commercially demonstrated by Robert Fulton’s Clermont on the Hudson River in 1807, allowing cargo and passengers to travel upstream against powerful currents on the Mississippi and Ohio rivers.'],
            ['railroads', 'Steam locomotive networks expanding rapidly from the 1830s onward (principally in the North and Midwest) that operated year-round independent of frozen waterways and forged dense East-West commercial ties.'],
            ['telegraph', 'Electrical communication system perfected by Samuel F. B. Morse in 1844 allowing instantaneous transmission of coded messages along wires, coordinating railroad lines, journalism, and national market prices.'],
            ['mechanical reaper', 'Horse-drawn harvesting machine patented by Cyrus McCormick in the 1830s that multiplied the acreage of wheat a single farm family could harvest, fueling commercial grain production across the Midwest.'],
            ['steel plow', 'Polished steel plowshare developed by Illinois blacksmith John Deere in 1837 capable of slicing through thick, sticky Midwestern prairie sod without clogging, accelerating western agricultural settlement.'],
            ['regional specialization', 'Interdependent antebellum division of production: the Northeast concentrated on factories, shipping, and banking; the Midwest produced commercial grain and livestock; and the South exported slave-grown cotton to Britain and New England.'],
            ['commercial farming', 'Shift among Northern and Midwestern agriculturalists from growing diverse crops primarily for family and village consumption to specializing in cash staples sold across regional and international markets via canals and railroads.'],
            ['Early trade unions', 'Antebellum labor organizations formed by skilled urban journeymen and factory operatives (such as the Lowell Female Labor Reform Association) to protest wage cuts, deskilling, and 12-to-14-hour workdays; legally affirmed in Commonwealth v. Hunt (1842).']
          ],
          ['hist-g11-u3-market-rev-map'],
          [
            P(
              'Merrimack / Waltham-Lowell Company Boarding-House Rules & Promotional Circular (c. 1830s)',
              'Corporate Recruitment & Regulatory Document',
              'Mill agents assure rural New England parents that female operatives enjoy cash wages, clean company boardinghouses, mandatory church attendance, and strict curfews. Consider why owners emphasized moral supervision to distinguish American mills from impoverished British industrial cities.'
            ),
            P(
              'Harriet Robinson / Lowell Factory Operative Letter in *The Lowell Offering* & *Voice of Industry* (1836–1845)',
              'Worker Testimony & Labor Press Critique',
              'Describing deafening machinery, cotton-dust-choked air, 13-hour shifts regulated by factory bells, and sudden wage reductions during the 1834 and 1836 “turn-outs,” operatives declare themselves “daughters of freemen” resisting industrial “wage slavery.”'
            )
          ]
        ),
        S(
          'Immigration, Urbanization & Shifting Gender Roles',
          [
            'Between 1830 and 1860, nearly five million European immigrants arrived in the United States, driven by distinct push-pull factors: famine, tenant evictions, and failed revolutions abroad (“push”) combined with abundant U.S. demand for industrial, agricultural, and infrastructure labor (“pull”).',
            'The two largest newcomer groups followed divergent paths: catastrophic potato blight (1845–1852) propelled impoverished Irish immigration primarily into Northeastern port cities where men performed hazardous canal/rail labor and women worked as domestic servants or mill hands, whereas German immigration included more families with modest capital, skilled artisans, and farmers who settled across the Midwest (“German Triangle” of Cincinnati, St. Louis, and Milwaukee).',
            'Rapid urbanization transformed cities like New York, Boston, Philadelphia, and Cincinnati into crowded commercial hubs marked by stark class segregation, as low-wage workers and immigrants packed into poorly ventilated, disease-prone tenements lacking clean water or sanitation.',
            'Rising Catholic immigration sparked virulent Protestant nativism: native-born workers feared wage competition while anti-Catholic propagandists portrayed papal loyalty as incompatible with republican liberty, culminating in urban riots and the secretive Know-Nothing Party (American Party), which demanded a 21-year naturalization wait and bans on foreign-born officeholders.',
            'Simultaneously, the separation of workplace from home among clerks, managers, and merchants created an urban middle class defined by the cult of domesticity / separate spheres—idealizing men as competitive public breadwinners and women as moral guardians of the private home—accompanied by changing family size (declining middle-class birthrates and child-centered parenting), even as working-class, immigrant, and enslaved women labored outside any protected domestic sphere.'
          ],
          [
            ['Irish immigration', 'Massive wave of predominantly Catholic migrants fleeing the 1845–1852 Great Famine in Ireland; lacking capital for western farms, most settled in Northeastern cities, providing crucial factory, domestic, and infrastructure labor while building urban political machines.'],
            ['German immigration', 'Diverse 1830s–1850s migration of Protestants, Catholics, and Jews escaping crop failures, industrialization, and the failed Revolutions of 1848; frequently settled in Midwestern farming communities and urban skilled trades (brewing, carpentry, printing).'],
            ['nativism', 'Anti-immigrant hostility among native-born Protestant Americans who accused Catholic newcomers (especially Irish and German immigrants) of depressing wages, corrupting elections, and owing allegiance to the Pope over the U.S. Constitution.'],
            ['Know-Nothing Party', 'Popular name for the secretive nativist American Party of the early 1850s (members replied “I know nothing” when questioned), which campaigned to restrict immigration, lengthen naturalization from 5 to 21 years, and bar Catholics from public office.'],
            ['urbanization', 'Explosive antebellum growth of commercial and industrial cities along Atlantic ports, rivers, and Great Lakes corridors, bringing new cultural institutions alongside widening wealth inequality, crime, and public health crises.'],
            ['middle class', 'Emerging antebellum social stratum of salaried clerks, accountants, managers, doctors, lawyers, and shopkeepers whose rising incomes supported genteel neighborhoods, consumer goods, and domestic servants.'],
            ['cult of domesticity / separate spheres', 'Dominant middle-class gender ideology holding that men belonged in the competitive public world of commerce and politics while women possessed innate moral piety suited to nurturing children and maintaining a virtuous domestic refuge.'],
            ['tenements', 'Subdivided, overcrowded multi-family urban apartment buildings housing low-wage factory hands and recent immigrants, notorious for poor ventilation, raw sewage, and outbreaks of cholera and typhus.'],
            ['canal/rail labor', 'Grueling, dangerous construction work excavating canals and laying thousands of miles of railroad track, performed predominantly by Irish immigrants (and later Chinese workers in the West) under harsh conditions and low pay.'],
            ['push-pull factors', 'Demographic framework explaining migration through forces driving people out of homelands (famine, landlessness, political/religious persecution) alongside attractions drawing them to a destination (jobs, cheap land, civic freedom).'],
            ['changing family size', 'Antebellum demographic transition—most pronounced among urban middle-class families—in which average births per woman declined significantly as children shifted from farm labor assets to dependents requiring prolonged schooling.']
          ],
          [],
          [
            P(
              'Samuel F. B. Morse, *Foreign Conspiracy Against the Liberties of the United States* (1835) / Know-Nothing Platform',
              'Nativist Political Tract',
              'Arguing that European monarchs and the Catholic hierarchy are intentionally flooding America with immigrants to subvert Protestant self-government through the ballot box, nativist writers demand strict curbs on naturalization and immigrant voting.'
            ),
            P(
              'Irish Canal & Railroad Worker Letter Home (1840s Immigrant Correspondence)',
              'Immigrant Personal Letter',
              'Writing to family in Ireland while remitting hard-earned wages, an Irish laborer describes backbreaking 14-hour days digging canal beds and laying iron rails amid deadly fevers and anti-Irish prejudice, yet urges relatives to migrate for survival and opportunity.'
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
          'Explain how the elimination of property qualifications ushered in universal white male suffrage while simultaneously tightening racial and gender exclusions in state constitutions.',
          'Trace how the contested Election of 1824 ("corrupt bargain") split the old Democratic-Republican coalition and propelled Andrew Jackson to the presidency in 1828.',
          'Evaluate Jackson’s defense of the spoils system (“rotation in office”) alongside his opponents’ depiction of executive overreach as "King Andrew the First".',
          'Compare Jackson’s strict-constructionist Maysville Road veto with his forceful nationalist stance during the Nullification Crisis.',
          'Analyze how the Tariff of Abominations prompted John C. Calhoun’s nullification doctrine, and how Jackson paired the Force Bill with a compromise tariff in 1833.',
          'Explain why Jackson waged the Bank War against Nicholas Biddle’s Second Bank of the United States, and trace how “pet banks” and the Specie Circular contributed to the Panic of 1837.',
          'Contrast the political ideology, economic program, and voter coalitions of Jacksonian Democrats and the Whig Party within the Second Party System.',
          'Distinguish Chief Justice John Marshall’s rulings in Cherokee Nation v. Georgia (1831) and Worcester v. Georgia (1832), and explain why they failed to halt the Indian Removal Act (1830).',
          'Trace how the unauthorized Treaty of New Echota was used to justify the forced military roundup of the Cherokee Nation along the Trail of Tears.',
          'Compare the legal and diplomatic resistance of the Cherokee among the Five Civilized Tribes with armed resistance in the Black Hawk War and the Seminole Wars (Osceola).'
        ],
        timelineOrder: [
          '1824–1828: Amid expanding universal white male suffrage, John Quincy Adams wins the House-decided Election of 1824 ("corrupt bargain") over Andrew Jackson; after Congress passes the 1828 Tariff of Abominations, Jackson sweeps to victory in 1828 and introduces the spoils system.',
          '1830: Jackson vetoes federal funding for an intrastate Kentucky turnpike in the Maysville Road veto and signs the Indian Removal Act (1830), authorizing pressured land-exchange treaties to relocate the Five Civilized Tribes west of the Mississippi.',
          '1831–1832: Chief Justice John Marshall rules on Indigenous status in Cherokee Nation v. Georgia (1831) and affirms Cherokee sovereignty against Georgia state laws in Worcester v. Georgia (1832), while U.S. forces crush Sauk and Meskwaki resistance in the Black Hawk War (1832).',
          '1832–1833: South Carolina adopts John C. Calhoun’s nullification ordinance against federal tariffs, sparking the Nullification Crisis resolved by the Force Bill and Tariff of 1833; simultaneously, Jackson vetoes the recharter of the Second Bank in the Bank War, inspiring "King Andrew the First" critiques.',
          '1834–1837: Opponents of Jacksonian executive power coalesce into the Whig Party, crystallizing the Second Party System, while Jackson’s Specie Circular (1836) and wildcat credit instability trigger the devastating Panic of 1837 under Martin Van Buren.',
          '1835–1842: Armed resistance erupts in Florida during the Second of the Seminole Wars (Osceola), while federal troops enforce the fraudulent Treaty of New Echota (1835) by marching the Cherokee Nation west on the deadly Trail of Tears (1838–1839) (causal chain: mass white male suffrage → populist executive assertion → party polarization & coercive Indigenous removal).'
        ],
        visualAnalysis: [
          'Examine the 1832–1833 political cartoon "King Andrew the First" (hist-g11-u3-king-andrew-cartoon): Identify the visual symbols—royal robes, crown, scepter labeled “Veto,” and trampled copies of the U.S. Constitution, Internal Improvements, and the U.S. Bank—and explain how critics used anti-monarchical Revolutionary imagery to rally the Whig Party.',
          'Analyze the Indian Removal & Trail of Tears map (hist-g11-u3-indian-removal-map): Trace the forced land and water routes of the Five Civilized Tribes (Cherokee, Choctaw, Chickasaw, Creek/Muscogee, and Seminole) from their Southeastern homelands into Indian Territory (modern Oklahoma), and connect their removal directly to the expansion of Deep South cotton plantations.'
        ],
        sourceAnalysis: [
          'Compare Andrew Jackson’s Bank Veto Message (July 10, 1832) with Daniel Webster’s Senate rebuttal (and the "King Andrew the First" cartoon): How did Jackson frame the presidential veto as the tribune of “humble members of society” against monied monopoly, whereas Webster warned that Jackson was inciting class warfare and usurping legislative and judicial authority?',
          'Compare Andrew Jackson’s Second Annual Message on Indian Removal (December 1830) with Principal Chief John Ross’s Cherokee Nation Memorial and Protest to Congress (1836): How did Jackson cloak coercive dispossession in paternalistic rhetoric of “philanthropy” and inevitable progress, while Ross invoked U.S. treaties, Worcester v. Georgia (1832), and constitutional honor to expose the illegitimacy of the Treaty of New Echota?'
        ],
        checkUnderstanding: [
          'Why is the Jacksonian era described as a paradox in which political democracy expanded dramatically for non-elite white men through universal white male suffrage and party conventions, even as free Black men lost voting rights in several states and women and Native nations remained excluded?',
          'How could Andrew Jackson simultaneously champion states’ rights and limited federal spending in the Maysville Road veto and Bank War, yet threaten military force to uphold federal supremacy against John C. Calhoun and South Carolina in the Nullification Crisis?',
          'Compare the core constituencies and governing philosophies of Democrats and the Whig Party in the Second Party System regarding the Market Revolution, federal economic intervention, and moral reform.',
          'Evaluate the diverse strategies Indigenous nations deployed against removal—comparing Cherokee constitutionalism and Supreme Court litigation (Worcester v. Georgia) with armed defense in the Black Hawk War and Seminole Wars (Osceola).'
        ],
        discussion: [
          'Structured Debate 1 — Tribune of the People or "King Andrew the First"?: Did Andrew Jackson’s aggressive use of the veto, the spoils system, and the dismantling of the Second Bank democratize an elitist federal government, or did it dangerously concentrate unchecked power in the presidency and destabilize the economy prior to the Panic of 1837?',
          'Structured Debate 2 — Constitutional Crisis and Moral Accountability in Indian Removal: Given Chief Justice John Marshall’s ruling in Worcester v. Georgia (1832) that Georgia laws had no force inside Cherokee territory, how did the executive branch, Congress, and state governments subvert the rule of law to carry out the Trail of Tears?'
        ],
        writingPrompt:
          'MINI-DBQ / LEQ SHORT ESSAY (1824 – 1840): Evaluate the extent to which Jacksonian democracy expanded political participation and egalitarian ideals while simultaneously reinforcing racial exclusion, executive power, and Indigenous dispossession between 1824 and 1840. Develop a historically defensible thesis addressing suffrage and the Second Party System, federal clashes (Nullification Crisis and Bank War), and Indian Removal, supporting your argument with primary source perspectives (such as Jackson’s Bank Veto or Removal Message, Webster/"King Andrew," and John Ross’s Cherokee petition).'
      }),
      [
        S(
          'Expanding Suffrage, the Second Party System & Federal Clashes',
          [
            'Between the 1810s and 1830s, new western states and revised eastern state constitutions abolished property and taxpaying requirements to establish universal white male suffrage, fueling mass voter turnout, partisan newspapers, and nominating conventions—even as states like New York (imposing high property thresholds on Black voters) and Pennsylvania (disenfranchising Black men in 1838) restricted suffrage along explicitly racial lines.',
            'In the four-way Election of 1824 ("corrupt bargain"), Andrew Jackson won pluralities of the popular and electoral votes, but when Speaker Henry Clay threw House support to John Quincy Adams and became Secretary of State, Jacksonians denounced an elite conspiracy, organized a grassroots Democratic coalition, rode popular fury to victory in 1828, and instituted the spoils system of partisan patronage.',
            'Jackson wielded federal power selectively: he vetoed federal funds for a local Kentucky turnpike in the Maysville Road veto (1830) as an unconstitutional subsidy, yet when South Carolina invoked Vice President John C. Calhoun’s nullification theory to declare the 1828 Tariff of Abominations and 1832 tariff void within its borders during the Nullification Crisis, Jackson condemned nullification as treason and secured the Force Bill alongside Clay’s Compromise Tariff of 1833.',
            'Determined to destroy what he called a privileged “hydra of corruption,” Jackson waged the Bank War by vetoing the 1832 recharter of the Second Bank of the United States and withdrawing federal deposits into state “pet banks”—fueling runaway credit inflation that Jackson tried to halt with the Specie Circular (1836) requiring gold or silver for public land purchases, a shock that helped trigger the severe Panic of 1837.',
            'Denouncing Jackson’s twelve vetoes and executive defiance in cartoons dubbing him "King Andrew the First", nationalists, industrialists, evangelical reformers, and states’-rights critics formed the Whig Party (backing Henry Clay’s American System), squaring off against Jacksonian Democrats in the high-turnout Second Party System.'
          ],
          [
            ['universal white male suffrage', 'Elimination of property-holding and taxpaying qualifications for voting across nearly all states by the 1830s, enfranchising non-elite white farmers and wage earners while excluding women, Native Americans, and most free Black men.'],
            ['Election of 1824 ("corrupt bargain")', 'Disputed four-candidate presidential election decided in the House of Representatives when Henry Clay backed John Quincy Adams over popular-vote leader Andrew Jackson and was named Secretary of State, fracturing the Democratic-Republican Party.'],
            ['Andrew Jackson', 'Seventh U.S. president (1829–1837), frontier military hero, and founder of the Democratic Party who championed white populism, expanded presidential veto power, crushed nullification, destroyed the Second Bank, and enforced Indian Removal.'],
            ['spoils system', 'Jacksonian practice of rewarding loyal party activists with federal government jobs (“to the victor belong the spoils”), defended by Jackson as democratic “rotation in office” preventing an entrenched bureaucracy.'],
            ['Nullification Crisis', '1832–1833 constitutional confrontation in which South Carolina declared federal tariffs null and void and threatened secession; defused when Congress paired the military Force Bill with Henry Clay’s gradual tariff reduction.'],
            ['Tariff of Abominations', 'Southern epithet for the high protective Tariff of 1828, which protected Northern manufacturers while raising prices on imported goods and inviting British retaliation against Southern cotton exports.'],
            ['Bank War', 'Political struggle (1832–1836) in which Andrew Jackson vetoed the recharter of Nicholas Biddle’s Second Bank of the United States and shifted federal funds to state “pet banks,” dismantling central banking oversight.'],
            ['Whig Party', 'Opposition party formed in 1834 uniting supporters of Henry Clay’s American System, commercial modernization, a national bank, internal improvements, and Protestant moral reform against Jacksonian executive power.'],
            ['Second Party System', 'Vibrant national two-party competition (c. 1834–1854) between Democrats (favoring laissez-faire markets, states’ rights, and territorial expansion) and Whigs (favoring active economic development and moral order), marked by ~80% voter turnout.'],
            ['John C. Calhoun', 'South Carolina statesman and Jackson’s first vice president who secretly authored the South Carolina Exposition and Protest (1828), asserting that sovereign states could nullify unconstitutional federal laws and ultimately secede.'],
            ['Force Bill', 'March 1833 congressional statute requested by President Jackson authorizing the president to deploy the U.S. Army and Navy to collect federal customs duties in South Carolina during the Nullification Crisis.'],
            ['Specie Circular', '1836 executive order issued by Andrew Jackson requiring payment for federal western lands exclusively in hard currency (gold and silver specie) rather than state bank notes, draining eastern banks of reserves.'],
            ['Panic of 1837', 'Severe multi-year economic depression beginning early in Martin Van Buren’s presidency—triggered by speculative land bubbles, the Bank War, the Specie Circular, and British credit contraction—causing bank failures and mass unemployment.'],
            ['Maysville Road veto', 'Jackson’s 1830 veto of a bill providing federal funds for a 60-mile turnpike wholly within Henry Clay’s home state of Kentucky, asserting that federal spending must be strictly national rather than local.'],
            ['"King Andrew the First"', 'Famous 1832–1833 opposition political cartoon depicting Andrew Jackson in royal regalia trampling the Constitution and federal laws, encapsulating Whig charges of executive tyranny.']
          ],
          ['hist-g11-u3-king-andrew-cartoon'],
          [
            P(
              'Andrew Jackson, Veto Message Regarding the Bank of the United States (July 10, 1832)',
              'Presidential Veto Message',
              'Jackson denounces the Second Bank as an unconstitutional monopoly enriching wealthy domestic and foreign stockholders at the expense of farmers, mechanics, and laborers, asserting that the president possesses independent authority alongside the Supreme Court to judge constitutionality.'
            ),
            P(
              'Daniel Webster, Senate Reply to Jackson’s Bank Veto (July 11, 1832) & *"King Andrew the First"* Lithograph',
              'Congressional Rebuttal & Political Satire',
              'Webster accuses Jackson of inflaming class envy (“arraying the poor against the rich”) and claiming despotic veto power that overrides settled Supreme Court precedent (*McCulloch v. Maryland*), echoing the cartoon’s warning of executive monarchy.'
            )
          ]
        ),
        S(
          'Indian Removal & the Trail of Tears',
          [
            'Hungry for fertile cotton lands and newly discovered gold in Georgia, Southern states pressured the federal government to extinguish Indigenous land titles—culminating in the narrowly passed Indian Removal Act (1830), which authorized President Jackson to negotiate the exchange of eastern Indigenous homelands for territory west of the Mississippi River.',
            'Among the Southeastern Five Civilized Tribes, the Cherokee Nation had adopted a written language (Sequoyah’s syllabary), a bilingual newspaper, commercial plantations, and an 1827 constitutional republic, choosing to defend their sovereignty through the U.S. federal courts rather than immediate armed conflict.',
            'Chief Justice John Marshall issued two foundational Indigenous-law rulings: in Cherokee Nation v. Georgia (1831), the Court classified tribes as “domestic dependent nations” rather than foreign states, and in Worcester v. Georgia (1832), Marshall ruled that the Cherokee Nation was a distinct political community in which Georgia state laws had “no force”—a decision Georgia defied and the Jackson administration refused to enforce.',
            'In 1835, U.S. officials bypassed Principal Chief John Ross and the overwhelmingly anti-removal Cherokee majority to sign the unauthorized Treaty of New Echota with a small minority faction; despite Ross submitting a protest petition signed by nearly 16,000 Cherokees, the Senate ratified the treaty by one vote, leading U.S. troops in 1838–1839 to round up ~16,000 Cherokees into stockades and march them west along the Trail of Tears, where roughly 4,000 perished.',
            'Elsewhere, Indigenous nations mounted fierce armed resistance to dispossession: in the Old Northwest, Sauk and Meskwaki families led by Black Hawk fought to reclaim Illinois homelands in the Black Hawk War (1832), while in Florida, Seminole fighters alongside Black Seminoles (escaped enslaved allies) led by war chief Osceola waged guerrilla warfare in the Everglades during the Second of the Seminole Wars (Osceola) (1835–1842), the costliest Indian war in U.S. history.'
          ],
          [
            ['Indian Removal Act (1830)', 'Federal statute championed by Andrew Jackson authorizing funds and executive negotiations to relocate eastern Indigenous nations to federal “Indian Territory” west of the Mississippi River; implemented through coercion, fraud, and military force.'],
            ['Trail of Tears', 'Forced 1838–1839 military roundup and 1,000-mile overland and riverine march of the Cherokee Nation (following earlier deadly removals of Choctaw, Creek, and Chickasaw peoples) to modern Oklahoma, killing roughly one-quarter of the detainees from cold, starvation, and disease.'],
            ['Cherokee Nation', 'Sovereign Indigenous republic in the Appalachian Southeast (centered in Georgia, Tennessee, North Carolina, and Alabama) that established a written constitution, syllabary, and press and fought removal through U.S. courts and congressional petitions.'],
            ['Worcester v. Georgia (1832)', 'Landmark Supreme Court decision written by Chief Justice John Marshall holding that the Cherokee Nation was a distinct sovereign community subject only to federal treaty relations, rendering Georgia’s state laws over Cherokee territory unconstitutional.'],
            ['John Marshall', 'Longest-serving Chief Justice of the United States (1801–1835) whose opinions entrenched federal supremacy, judicial review, market contract protections, and federal recognition of tribal sovereignty against state intrusion.'],
            ['Five Civilized Tribes', 'Euro-American nineteenth-century term applied to five major Southeastern Indigenous nations—the Cherokee, Chickasaw, Choctaw, Creek (Muscogee), and Seminole—who practiced centralized agriculture and diplomacy yet were still forcibly removed to open Deep South cotton lands.'],
            ['Cherokee Nation v. Georgia (1831)', 'Supreme Court case dismissing the Cherokee Nation’s original-jurisdiction suit by defining Indigenous nations not as foreign states under Article III, but as “domestic dependent nations” existing in a ward-to-guardian relationship with the U.S.'],
            ['Treaty of New Echota', 'Fraudulent December 1835 removal treaty signed by a tiny, unauthorized Cherokee minority (“Treaty Party”) ceding all eastern Cherokee lands for $5 million; rejected by Chief John Ross and ~90% of Cherokees but enforced by the U.S. Army.'],
            ['Seminole Wars (Osceola)', 'Series of three conflicts in Florida—especially the Second Seminole War (1835–1842) led by war leader Osceola alongside Black Seminole allies—using Everglades guerrilla tactics that cost the U.S. thousands of soldiers and $30–40 million while allowing a remnant to remain in Florida.'],
            ['Black Hawk War', '1832 conflict in Illinois and Wisconsin in which Sauk leader Black Hawk led men, women, and children back across the Mississippi to plant corn on contested ancestral land, ending in a brutal militia and U.S. Army massacre at Bad Axe.']
          ],
          ['hist-g11-u3-indian-removal-map'],
          [
            P(
              'Andrew Jackson, Second Annual Message to Congress on Indian Removal (December 6, 1830)',
              'Presidential Policy Address',
              'Asking “What good man would prefer a country covered with forests and ranged by a few thousand savages to our extensive Republic, studded with cities, towns, and prosperous farms?”, Jackson portrays removal as a benevolent measure saving Native peoples from inevitable extinction.'
            ),
            P(
              'Principal Chief John Ross & the Cherokee Nation, Memorial and Protest to the U.S. Congress (June 21, 1836)',
              'Indigenous Diplomatic & Constitutional Petition',
              'Speaking for nearly 16,000 Cherokee signatories, Ross exposes the Treaty of New Echota as a fraud signed by unauthorized individuals, warning lawmakers that stripping Cherokees of treaty-guaranteed property and legal rights reduces them to “denationalized” outlaws.'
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
          'Explain how global textile demand turned "King Cotton" into the nation’s leading export and fueled the forced internal migration of over one million enslaved people via the domestic slave trade.',
          'Analyze the social pyramid of the white South, explaining why non-slaveholding yeoman farmers largely supported or acquiesced to the political dominance of the Southern planter elite.',
          'Trace the ideological shift among Southern leaders from apologizing for slavery as a “necessary evil” to asserting John C. Calhoun’s positive good defense (Calhoun) and enforcing the congressional gag rule (Congress).',
          'Compare overt enslaved uprisings and conspiracies—such as Denmark Vesey and Nat Turner\'s Rebellion (1831)—with daily covert resistance & spirituals, escape along the Underground Railroad led by conductors like Harriet Tubman, and organizing within free Black communities.',
          'Explain how the Second Great Awakening’s theology of free will and moral perfectionism energized social crusades including temperance, Horace Mann (public education), and Dorothea Dix (asylums).',
          'Connect Romanticism in the Hudson River School and transcendentalism (Emerson/Thoreau) with radical social experiments in utopian communities (Oneida/Brook Farm).',
          'Contrast the gradualist relocation strategy of the American Colonization Society vs. immediate abolition championed by William Lloyd Garrison (The Liberator).',
          'Evaluate the unique persuasive authority and intersectional activism of former enslaved abolitionists Frederick Douglass and Sojourner Truth.',
          'Trace how exclusion and activism within the abolitionist movement propelled Lucretia Mott and Elizabeth Cady Stanton to convene the Seneca Falls Convention (1848).',
          'Analyze why modeling the Declaration of Sentiments directly on the 1776 Declaration of Independence was both rhetorically powerful and politically controversial—especially its demand for female suffrage.'
        ],
        timelineOrder: [
          '1800–1817: Revivalist camp meetings ignite the Second Great Awakening across the frontier and upstate New York’s “Burned-Over District,” while the founding of the American Colonization Society (1816–1817) highlights the early divide over American Colonization Society vs. immediate abolition.',
          '1803–1820: Territorial expansion via the Louisiana Purchase and cotton’s boom into "King Cotton" fuel the domestic slave trade into the Deep South, culminating in the sectional warning of the Missouri Compromise (1820).',
          '1822–1830: Authorities in Charleston crush Denmark Vesey’s planned uprising (1822), the Erie Canal (1825) accelerates Market Revolution links across the North, and Congress passes the Indian Removal Act (1830) clearing Southeastern lands for cotton plantations.',
          '1831: William Lloyd Garrison launches The Liberator demanding immediate, uncompensated emancipation, and months later Nat Turner\'s Rebellion (1831) shakes Virginia, prompting harsher slave codes across the South.',
          '1836–1837: As abolitionist petitions flood Washington, Southern representatives and Northern allies impose the House gag rule (Congress) (1836–1844) while John C. Calhoun articulates the positive good defense (Calhoun) (1837) and Ralph Waldo Emerson advances transcendentalism (Emerson/Thoreau).',
          '1840s: Reformers expand institutional campaigns—Horace Mann (public education), Dorothea Dix (asylums), temperance, and utopian communities (Oneida/Brook Farm)—while Frederick Douglass, Sojourner Truth, and Harriet Tubman on the Underground Railroad galvanize Northern antislavery audiences.',
          'July 1848: Organized by Elizabeth Cady Stanton and Lucretia Mott, delegates at the Seneca Falls Convention (1848) adopt the Declaration of Sentiments demanding equal civil, property, educational, and voting rights for women (causal chain: cotton expansion & revivalist awakening → radical abolitionism & Southern proslavery reaction → intersecting women’s rights & deepening sectional crisis).'
        ],
        visualAnalysis: [
          'Examine the Antebellum Reform Movements comparison matrix (hist-g11-u3-reform-matrix): Compare the core goals, leading figures, strategies, and achievements/limits across temperance, public education (Horace Mann), asylum/prison reform (Dorothea Dix), abolitionism (Garrison, Douglass, Tubman, Truth), and women’s rights (Stanton, Mott). How did the Second Great Awakening and middle-class women’s organizing link these movements together?',
          'Synthesize the full Unit 3 chronology (hist-g11-u3-timeline) from 1803 to 1848: Trace how territorial expansion (1803, 1820, 1830), Market Revolution infrastructure (1825), Jacksonian conflicts, and radical reform milestones (1831, 1848) steadily polarized the North and South onto incompatible paths.'
        ],
        sourceAnalysis: [
          'Compare John C. Calhoun’s “Slavery a Positive Good” Senate speech (1837) with Frederick Douglass’s *Narrative of the Life of Frederick Douglass* (1845) (or “What to the Slave Is the Fourth of July?”): How did Calhoun contrast Southern paternalism against Northern “wage slavery,” and how did Douglass dismantle paternalist myths through firsthand testimony of family separation, violence, and suppressed literacy?',
          'Compare William Lloyd Garrison’s inaugural editorial in *The Liberator* (January 1, 1831—“I will not equivocate—I will not excuse—I will not retreat a single inch—AND I WILL BE HEARD”) with Elizabeth Cady Stanton’s *Declaration of Sentiments* (1848): How did both texts reject gradual compromise by appealing directly to natural-rights foundational principles?'
        ],
        checkUnderstanding: [
          'Although roughly three-quarters of white Southern families owned no enslaved people, why did most yeoman farmers defend racial slavery rather than ally politically with enslaved Black workers against the Southern planter elite?',
          'How did the closure of the transatlantic slave trade in 1808 interact with Deep South cotton expansion to create the coercive domestic slave trade (“Second Middle Passage”), and how did enslaved families sustain community and resist dehumanization?',
          'Why did the Second Great Awakening shift American Protestantism away from strict Calvinist predestination toward human agency and social reform, and how did transcendentalism (Emerson/Thoreau) challenge conformist market materialism from a philosophical angle?',
          'Explain the ideological splits within antebellum reform: why did the antislavery movement fracture over American Colonization Society vs. immediate abolition, political participation, and women’s public leadership preceding the Seneca Falls Convention (1848)?'
        ],
        discussion: [
          'Structured Debate 1 — Strategy of Moral Suasion vs. Political Action: Compare William Lloyd Garrison’s uncompromising moral suasion (condemning the Constitution as a proslavery compact), Frederick Douglass’s turn toward constitutional antislavery politics, and direct liberation/rebellion via Harriet Tubman and Nat Turner. Which strategies most effectively undermined the institution of slavery?',
          'Structured Debate 2 — Reform as Liberation vs. Social Control: Did antebellum movements like Horace Mann (public education), temperance, and Dorothea Dix (asylums) primarily empower marginalized Americans toward democratic self-improvement, or did middle-class Protestant reformers also seek to discipline unruly factory workers and Catholic immigrants?'
        ],
        writingPrompt:
          'MINI-DBQ / LEQ SHORT ESSAY (1800 – 1848): Evaluate the extent to which territorial expansion, the Market Revolution, and Second Great Awakening reform movements deepened sectional tensions between the North and the South from 1800 to 1848. Develop a historically defensible thesis tracking continuity and change across "King Cotton" and proslavery ideology, enslaved resistance, immediate abolitionism, and women’s rights, supporting your essay with specific historical evidence and primary sources (such as Calhoun’s “positive good” speech, Frederick Douglass, Garrison’s *Liberator*, or the *Declaration of Sentiments*).'
      }),
      [
        S(
          'The Cotton Kingdom & Enslaved Resistance',
          [
            'By 1840, the Lower South supplied over half the world’s cotton, enshrining "King Cotton" as the engine of U.S. export earnings while binding Southern planters directly to British and New England textile mills, Northern shipping lines, and Wall Street credit.',
            'Because Congress outlawed the Atlantic slave importation in 1808, planters met surging labor demand in Alabama, Mississippi, Louisiana, and Texas through the brutal domestic slave trade (“Second Middle Passage”), forcibly marching or shipping more than one million enslaved people from the Upper South (Virginia, Maryland) and shattering hundreds of thousands of marriages and parent-child bonds.',
            'White Southern society was starkly stratified: a small Southern planter elite (owning 20 or more enslaved people) monopolized prime river-bottom land and state legislatures, while the majority consisted of non-slaveholding yeoman farmers and landless poor whites—most of whom nonetheless defended slavery out of racial solidarity, white supremacist legal status, kinship/credit ties to planters, and aspirations of future slaveownership.',
            'Enslaved people resisted bondage continuously across a spectrum: daily covert resistance & spirituals (work slowdowns, tool breaking, feigning illness, clandestine literacy, and coded ring-shout songs affirming liberation), flight northward via safe houses of the Underground Railroad guided by conductors such as Harriet Tubman (aided by Northern free Black communities), and armed conspiracies or revolts including Denmark Vesey’s 1822 Charleston plot and Nat Turner\'s Rebellion (1831) in Southampton County, Virginia.',
            'Terrified by Turner’s uprising and stung by rising Northern abolitionist print campaigns, Southern legislatures outlawed enslaved literacy and unsupervised Black preaching, censored federal mails, imposed the House gag rule (Congress) (1836–1844) automatically tabling antislavery petitions, and embraced John C. Calhoun’s positive good defense (Calhoun)—arguing that racial chattel slavery was a benevolent, Christian institution superior to Northern industrial “wage slavery.”'
          ],
          [
            ['"King Cotton"', 'Antebellum economic reality and Southern political slogan reflecting cotton’s dominance (exceeding 50% of all U.S. exports by 1840), convincing planters that neither Northern industry nor Great Britain dared challenge Southern slavery.'],
            ['Southern planter elite', 'Wealthy aristocratic minority of Southern families owning 20 or more enslaved laborers (fewer than 4% of white households) who dominated Deep South cotton wealth, county courts, state legislatures, and Southern congressional delegations.'],
            ['domestic slave trade', 'Forced internal commerce (“Second Middle Passage”) that sold and relocated over one million enslaved African Americans from the tobacco-depleted Upper South to booming Deep South cotton and sugar plantations between 1808 and 1860.'],
            ["Nat Turner's Rebellion (1831)", 'August 1831 armed uprising in Southampton County, Virginia, led by enslaved preacher Nat Turner that killed roughly 55–60 white residents before militia suppression and retaliatory terror killed over 100 Black people and triggered draconian slave codes across the South.'],
            ['Harriet Tubman', 'Formerly enslaved Maryland woman and celebrated conductor on the Underground Railroad (“Moses”) who risked her life on roughly thirteen clandestine missions back into the South to guide scores of family members and freedom seekers to safety.'],
            ['Underground Railroad', 'Decentralized, secret network of safe houses (“stations”), routes, and courageous Black and white abolitionist allies (“conductors”) assisting enslaved fugitives escaping from the South into Northern states, Canada, Mexico, and the Caribbean.'],
            ['positive good defense (Calhoun)', 'Proslavery ideological shift articulated by John C. Calhoun (1837) abandoning Jeffersonian apologies for slavery as a “necessary evil” and proclaiming racial bondage a permanent moral, economic, and paternalistic blessing for both races.'],
            ['yeoman farmers', 'Independent, non-slaveholding small landowners who formed the numerical majority of white Southern families; typically raised subsistence crops and livestock in upland regions while generally supporting the racial hierarchy of slave society.'],
            ['Denmark Vesey', 'Formerly enslaved carpenter who purchased his freedom in Charleston, South Carolina, and allegedly organized a vast 1822 conspiracy of urban and plantation Black residents to seize city armories; betrayed before execution, leading to 35 hangings and strict curfews.'],
            ['covert resistance & spirituals', 'Everyday non-insurrectionary survival and defiance by enslaved people—including work slowdowns, breaking hoes, secret night worship, preserving kinship networks, and singing double-meaning biblical spirituals (“Go Down, Moses”) encoding hope and escape.'],
            ['gag rule (Congress)', 'Procedural rule adopted by the U.S. House of Representatives from 1836 to 1844 under Southern pressure that automatically tabled all antislavery petitions without debate; fiercely opposed on First Amendment grounds by former president John Quincy Adams.'],
            ['free Black communities', 'Populations of roughly 250,000 free African Americans in the North and 250,000 in the South by 1860 who—despite legal discrimination and disenfranchisement—built independent Black churches (such as the AME Church), mutual-aid societies, schools, and the backbone of militant abolitionism.']
          ],
          [],
          [
            P(
              'John C. Calhoun, “Slavery a Positive Good” Speech to the U.S. Senate (February 6, 1837)',
              'Proslavery Congressional Address',
              'Calhoun rejects any concession that slavery is an evil, asserting instead that every “wealthy and civilized society” lives off the labor of another class and claiming enslaved Africans receive better lifelong care than sick or aged European and Northern factory wage laborers.'
            ),
            P(
              'Frederick Douglass, *Narrative of the Life of Frederick Douglass, an American Slave* (1845)',
              'Autobiographical Abolitionist Testimony',
              'Writing from lived experience in Maryland, Douglass exposes how enslavers banned enslaved literacy (warning that reading would forever render an enslaved person “unfit to be a slave”), relied on family separation and religious hypocrisy to maintain bondage, and recounts his clandestine pursuit of literacy alongside his physical resistance against slave-breaker Edward Covey.'
            )
          ]
        ),
        S(
          "The Second Great Awakening, Abolition & Women's Rights",
          [
            'Sweeping frontier camp meetings and Northern towns (notably western New York’s “Burned-Over District”) from 1800 into the 1840s, the Second Great Awakening—led by dynamic preachers like Charles Grandison Finney—democratized American Christianity by rejecting strict predestination for free-will salvation and urging believers (especially middle-class women) to eradicate social sins on earth.',
            'Alongside evangelical revivalism flourished a distinctly American cultural and philosophical renaissance: painters of the Hudson River School celebrated sublime American landscapes, thinkers in transcendentalism (Emerson/Thoreau) championed individual intuition, self-reliance, and civil disobedience against unjust laws, and idealists founded experimental utopian communities (Oneida/Brook Farm) challenging competitive capitalism and traditional family norms.',
            'Evangelical and civic reformers built enduring institutions: the temperance crusade (American Temperance Society) targeted alcohol consumption to protect family stability and worker productivity, Horace Mann (public education) pioneered tax-supported “common schools” with trained teachers and standardized terms in Massachusetts, and Dorothea Dix (asylums) investigated jails nationwide to persuade legislatures to build humane mental hospitals.',
            'Antislavery activism underwent a radical transformation from American Colonization Society vs. immediate abolition: rejecting gradual emancipation tied to resettling Black Americans in Liberia, free Black activists (like David Walker) and white printer William Lloyd Garrison (The Liberator) (1831) demanded immediate, uncompensated abolition and racial equality—joined by towering Black orators and writers Frederick Douglass and Sojourner Truth, whose firsthand speeches fused abolitionism with human dignity.',
            'When female abolitionists were barred from speaking or seated behind curtains at the 1840 World Anti-Slavery Convention in London, veterans Lucretia Mott and Elizabeth Cady Stanton resolved to organize an independent women’s rights movement, convening the landmark Seneca Falls Convention (1848) in New York and issuing the Declaration of Sentiments demanding equal property, educational, professional, and voting rights for women.'
          ],
          [
            ['Second Great Awakening', 'Nationwide Protestant religious revival (c. 1800–1840s) emphasizing emotional camp meetings, democratic access to salvation through free will, and moral perfectionism, which galvanized antebellum temperance, education, asylum, abolitionist, and women’s rights reforms.'],
            ['transcendentalism (Emerson/Thoreau)', 'New England philosophical and literary movement led by Ralph Waldo Emerson (Self-Reliance) and Henry David Thoreau (Walden, Civil Disobedience) asserting that truth transcends sensory materialism through individual conscience, communion with nature, and resistance to unjust state power.'],
            ['temperance', 'Largest antebellum mass reform movement, led heavily by evangelical clergy and middle-class women, campaigning for personal abstinence or state legal prohibition (such as the Maine Law of 1851) to curb domestic abuse, poverty, and workplace accidents.'],
            ['Horace Mann (public education)', 'First secretary of the Massachusetts Board of Education (from 1837) and champion of the “common school” movement, establishing tax-funded universal public schooling, longer school years, nonsectarian moral instruction, and teacher-training normal schools.'],
            ['Dorothea Dix (asylums)', 'Massachusetts reformer whose exhaustive 1840s reports documenting mentally ill individuals chained in unheated jails persuaded dozens of state legislatures to separate criminal prisons from therapeutic state mental asylums.'],
            ['William Lloyd Garrison (The Liberator)', 'Radical white Boston abolitionist who launched the newspaper The Liberator in 1831 and co-founded the American Anti-Slavery Society (1833), demanding immediate, uncompensated emancipation, rejecting colonization, and backing full women’s participation.'],
            ['Frederick Douglass', 'Brilliant orator, statesman, and author who escaped Maryland slavery in 1838, published his acclaimed 1845 Narrative and the newspaper The North Star, broke with Garrison to view the Constitution as a potentially antislavery instrument, and championed women’s suffrage at Seneca Falls.'],
            ['Seneca Falls Convention (1848)', 'July 1848 gathering of roughly 300 women and men in Seneca Falls, New York—organized by Elizabeth Cady Stanton and Lucretia Mott—marking the formal launch of the organized U.S. women’s rights movement.'],
            ['Declaration of Sentiments', 'Foundational 1848 manifesto drafted primarily by Elizabeth Cady Stanton at Seneca Falls, modeled directly on the 1776 Declaration of Independence (“We hold these truths to be self-evident: that all men and women are created equal”) and listing 18 legal and social grievances including disenfranchisement.'],
            ['utopian communities (Oneida/Brook Farm)', 'Experimental antebellum intentional societies—such as transcendentalists’ Brook Farm, John Humphrey Noyes’s communal Oneida Community, the Shakers, and Robert Owen’s New Harmony—seeking cooperative alternatives to industrial competition and conventional marriage.'],
            ['Hudson River School', 'First native-born American school of landscape painting (led by Thomas Cole and Asher Durand, c. 1825–1870) depicting awe-inspiring wilderness vistas of the Hudson Valley and American West while reflecting ambivalence over encroaching industrialization.'],
            ['Elizabeth Cady Stanton', 'Pioneering feminist theorist and organizer who co-convened the 1848 Seneca Falls Convention, authored the Declaration of Sentiments, and insisted—over initial hesitation from colleagues—on including the demand for women’s right to vote.'],
            ['Lucretia Mott', 'Quaker minister, veteran Philadelphia abolitionist, and women’s rights leader whose exclusion as a delegate at the 1840 London World Anti-Slavery Convention spurred her collaboration with Elizabeth Cady Stanton to organize Seneca Falls.'],
            ['Sojourner Truth', 'Formerly enslaved New York abolitionist, itinerant preacher, and women’s rights advocate (born Isabella Baumfree) whose powerful speeches—most famously her 1851 Akron Women’s Rights Convention address—challenged both racial slavery and narrow white ideals of fragile femininity.'],
            ['American Colonization Society vs. immediate abolition', 'Strategic rupture within antislavery politics: the ACS (founded 1816–1817 by prominent border-state politicians) advocated gradual manumission paired with relocating Black Americans to Liberia, whereas post-1830 immediatists (Black abolitionists, Garrison, Douglass) condemned colonization as racist exile and demanded instant emancipation with equal U.S. citizenship.']
          ],
          ['hist-g11-u3-reform-matrix', 'hist-g11-u3-timeline'],
          [
            P(
              'William Lloyd Garrison, “To the Public,” Inaugural Editorial of *The Liberator* (January 1, 1831)',
              'Abolitionist Newspaper Manifesto',
              'Repudiating the “popular but pernicious doctrine of gradual abolition,” Garrison vows to be “as harsh as truth, and as uncompromising as justice” on behalf of enslaved Americans. Consider why his moral absolutism electrified Northern reform circles while infuriating Southern authorities and cautious moderates alike.'
            ),
            P(
              'Elizabeth Cady Stanton et al., *Declaration of Sentiments and Resolutions* (Seneca Falls, July 1848)',
              'Women’s Rights Founding Manifesto',
              'Rewriting Thomas Jefferson’s 1776 preamble to proclaim that “all men and women are created equal,” the convention indicts coverture laws stripping married women of property, wages, guardianship, higher education, and the ballot—winning narrow passage of the suffrage resolution with Frederick Douglass’s floor support.'
            )
          ]
        )
      ]
    )
  ]
};
