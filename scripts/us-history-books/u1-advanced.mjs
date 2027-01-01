// u1-advanced.mjs — Grade 11 U.S. History [Advanced], Unit 1
// Unit 1: Indigenous North America & Colonial Foundations (Pre-1491 – 1754)
// 2 chapters, 4 sections. Rigorous comparative analysis, historiography, and document-based writing.
import { S, C, R, P } from './authoring.mjs';

export default {
  title: 'Unit 1: Indigenous North America & Colonial Foundations',
  summary:
    'An analytical examination of North America from Pre-1491 to 1754: how diverse Indigenous civilizations adapted to varied environments, how the Columbian Exchange and competing European empires reshaped the Atlantic World, and how regional British colonies, mercantilism, chattel slavery, resistance, and intellectual-religious movements forged distinct colonial societies.',
  chapters: [
    C(
      'Diverse Indigenous Societies & European Encounters (Pre-1491 – 1607)',
      'How did geography shape distinct Indigenous societies across North America, and how did the Columbian Exchange and Spanish colonization transform the Atlantic World?',
      R({
        vocabCheck: [
          'Explain how maize cultivation and Three Sisters farming transformed settlement patterns, population density, and labor organization across Indigenous North America.',
          'Compare the urban hierarchy and trade reach of Cahokia and Mississippian culture with the decentralized, mobile adaptations of Great Basin mobile lifestyles and the Great Plains.',
          'Analyze how the Iroquois Confederacy and the Powhatan Confederacy used confederated diplomacy and matrilineal kinship to coordinate defense, trade, and governance.',
          'Contrast Southwest irrigation systems with Pacific Northwest resource abundance and potlatch feasts as distinct environmental adaptations.',
          'Trace how the Columbian Exchange altered global demography, ecology, and imperial wealth, highlighting the asymmetrical impact of smallpox demographic collapse.',
          'Explain how the Treaty of Tordesillas and the encomienda system institutionalized Iberian claims to land and Indigenous labor in the Americas.',
          'Distinguish between the encomienda system and the hacienda system as evolving Spanish colonial labor and landholding structures.',
          'Evaluate how the Valladolid Debate between Bartolomé de las Casas and Juan Ginés de Sepúlveda exposed competing legal, theological, and economic justifications for conquest.',
          'Analyze how the casta system codified racialized social hierarchies in New Spain, and how the Pueblo Revolt (1680) demonstrated the limits of Spanish imperial control.',
          'Define the Black Legend and explain how rival European empires used accounts of Spanish atrocities as geopolitical propaganda while pursuing their own colonial ambitions.'
        ],
        timelineOrder: [
          'c. 1050–1350 CE: Rise of Cahokia and Mississippian culture along the Mississippi River Valley, driven by maize cultivation and long-distance riverine trade networks.',
          'c. 1450 (pre-contact): Consolidation of the Iroquois Confederacy under the Great Law of Peace, establishing a representative federal council among five Haudenosaunee nations.',
          '1492–1494: Christopher Columbus initiates sustained transatlantic contact, followed by the Treaty of Tordesillas (1494) dividing non-European lands between Spain and Portugal and accelerating the Columbian Exchange.',
          '1512–1551: Early Spanish colonization deploys the encomienda system alongside smallpox demographic collapse, culminating in the Valladolid Debate (1550–1551) between Bartolomé de las Casas and Juan Ginés de Sepúlveda.',
          '1565: Spain establishes St. Augustine in Florida, the oldest continuously inhabited European-founded settlement in the continental United States, to guard treasure fleets.',
          '1680: Following decades of forced labor, tribute, and religious suppression under the hacienda and mission systems, Popé leads the Pueblo Revolt (1680), temporarily expelling Spanish authorities from New Mexico (causal chain: environmental adaptation → transatlantic contact → demographic/labor coercion → Indigenous armed resistance).'
        ],
        visualAnalysis: [
          'Examine the Native North America cultural regions map (hist-g11-u1-native-regions-map): Identify how precipitation, river systems, and resource distribution produced contrasting settlement patterns—from permanent agrarian towns along the Atlantic seaboard and Southwest irrigation canals to seasonal mobility in the Great Basin and Great Plains.',
          'Analyze the European colonial comparison matrix (hist-g11-u1-colonial-comparison-matrix): Compare Spanish, French, Dutch, and English colonization across imperial goals, demographic composition, labor systems, and Indigenous relations. Why did Spanish and French models rely more heavily on Indigenous alliances or coerced Indigenous labor than early English settler-colonialism?'
        ],
        sourceAnalysis: [
          'Compare the Iroquois Great Law of Peace (oral governance tradition) with the archaeological overview of Cahokia’s urban trade network: How do these two sources challenge nineteenth-century stereotypes of pre-1491 North America as an unorganized wilderness, and what different models of political complexity do they illustrate?',
          'Compare Bartolomé de las Casas’s critique of Spanish abuses with Juan Ginés de Sepúlveda’s defense of conquest from the Valladolid Debate (1550–1551): What philosophical, religious, and legal arguments did each thinker use regarding Indigenous humanity and sovereignty, and how did their debate influence Spanish imperial law versus colonial practice?'
        ],
        checkUnderstanding: [
          'Evaluate how the spread of maize cultivation from Mesoamerica northward catalyzed social diversification across the Southwest, Mississippi Valley, and Atlantic seaboard.',
          'Explain why pre-1491 Indigenous societies in the Pacific Northwest developed stratified hierarchies and potlatch feasts without relying on intensive agriculture.',
          'Analyze the biological, economic, and political dimensions of the Columbian Exchange: why did European pathogens cause catastrophic demographic collapse in the Americas while American crops sparked population growth across Afro-Eurasia?',
          'Assess the long-term legacy of the Pueblo Revolt (1680): how did armed Indigenous resistance force the Spanish crown to modify mission policies, land grants, and religious toleration upon its return in 1692?'
        ],
        discussion: [
          'Structured Debate 1 — Complex Civilizations Before 1491: How should historians weigh monumental urban centers like Cahokia alongside decentralized confederacies like the Iroquois Confederacy when defining political and cultural complexity in pre-contact North America?',
          'Structured Debate 2 — Reform, Rhetoric, and Empire: Did the Valladolid Debate and the writings of Bartolomé de las Casas meaningfully restrain Spanish colonial exploitation, or did they primarily serve to legitimize imperial rule under a more paternalistic legal framework—and how did rival powers weaponize the Black Legend?'
        ],
        writingPrompt:
          'MINI-DBQ / LEQ SHORT ESSAY (Pre-1491 – 1680): Evaluate the extent to which environmental factors, interregional trade, and European contact reshaped Indigenous societies and imperial hierarchies in North America between 1491 and 1680. Develop a historically defensible thesis that accounts for both Indigenous agency/continuity and colonial transformation, supporting your argument with specific evidence from the chapter’s primary sources (such as the Iroquois Great Law of Peace, Cahokia’s archaeological record, and the Valladolid Debate) and historical developments.'
      }),
      [
        S(
          'Native North America Before 1491',
          [
            'Prior to 1492, millions of Indigenous peoples inhabited North America across hundreds of distinct nations, languages, and ecological zones, developing sophisticated political, economic, and spiritual systems tailored to local environments.',
            'The northward diffusion of maize cultivation from Mesoamerica—frequently paired with beans and squash in Three Sisters farming—enabled higher population densities, permanent villages, and pronounced social diversification across the Southwest, the Mississippi Valley, and the Atlantic seaboard.',
            'Along the fertile Mississippi River Valley, Mississippian culture built stratified urban mound-building centers exemplified by Cahokia (near modern St. Louis), which sustained a population in the tens of thousands through intensive agriculture and continental trade networks.',
            'In arid and semi-arid regions, communities engineered complex adaptive strategies: Ancestral Puebloans and Hohokam societies built Southwest irrigation canals and multi-story pueblos, whereas societies in the Great Basin mobile lifestyles and the Great Plains relied on seasonal foraging, bison hunting, and flexible band organization.',
            'Along the Pacific Northwest coast, abundant salmon runs and cedar forests supported dense, sedentary, ranked societies practicing potlatch feasts, while in the Eastern Woodlands, confederacies such as the Iroquois Confederacy (Haudenosaunee) and Powhatan Confederacy organized diplomacy, trade, and matrilineal kinship networks.'
          ],
          [
            ['maize cultivation', 'The domestication and northward spread of corn from Mesoamerica, which provided a reliable caloric surplus and supported larger, more sedentary Indigenous populations across North America.'],
            ['Three Sisters farming', 'An Indigenous intercropping system planting maize, beans, and squash together so maize stalks support climbing beans, beans fix nitrogen in the soil, and squash leaves retain moisture and suppress weeds.'],
            ['Cahokia', 'The largest urban center of Mississippian culture (peaking c. 1050–1250 CE near the confluence of the Mississippi and Missouri rivers), featuring monumental earthen mounds, plazas, and far-reaching trade links.'],
            ['Iroquois Confederacy', 'A powerful political alliance of five (later six) Haudenosaunee nations—Mohawk, Oneida, Onondaga, Cayuga, and Seneca—in the Northeast, governed by a consensus-based Grand Council under the Great Law of Peace.'],
            ['Great Plains', 'The vast interior grassland stretching from the Mississippi River to the Rocky Mountains, where pre-contact societies combined river-valley horticulture with seasonal pedestrian bison hunting.'],
            ['Southwest irrigation', 'Engineered canal networks, check dams, and terraced fields constructed by Ancestral Puebloan and Hohokam peoples to sustain maize agriculture in arid desert environments.'],
            ['Pacific Northwest', 'Coastal region from northern California to Alaska whose rich marine, salmon, and timber resources supported permanent plank-house villages, artistic carving, and hierarchical social ranks.'],
            ['Mississippian culture', 'A major pre-contact mound-building civilization (c. 800–1600 CE) across the Midwest and Southeast characterized by chiefdoms, intensive maize agriculture, and shared ceremonial iconography.'],
            ['Atlantic seaboard', 'The eastern coastal zone where Algonquian- and Iroquoian-speaking societies blended Three Sisters agriculture, hunting, and coastal fishing in semi-permanent palisaded towns.'],
            ['Great Basin mobile lifestyles', 'Adaptive seasonal migration across the arid interior between the Rockies and Sierra Nevada, where small family bands followed scarce water, pine nuts, and small game.'],
            ['social diversification', 'The emergence of specialized labor roles, ranked lineages, priestly or chiefly leadership, and distinct regional cultures as populations adapted to diverse ecological niches.'],
            ['Powhatan Confederacy', 'A paramount chiefdom of roughly thirty Algonquian-speaking tribes in the Chesapeake (Tsenacommacah) consolidated under Wahunsenacawh (Powhatan) by the early seventeenth century.'],
            ['matrilineal kinship', 'A social system—common among the Haudenosaunee, Puebloans, and many Southeastern nations—in which descent, clan membership, and property or political influence pass through the mother’s line.'],
            ['potlatch feasts', 'Ceremonial gift-giving gatherings among Pacific Northwest Indigenous elites that redistributed wealth, validated social status, and cemented diplomatic ties between lineages.']
          ],
          ['hist-g11-u1-native-regions-map'],
          [
            P(
              'The Iroquois Great Law of Peace (Oral Governance Tradition)',
              'Constitutional Oral Tradition',
              'Passed down through wampum belts and ceremonial recitation, the Great Law of Peace established checks and balances, consensus decision-making, and clan-mother oversight among the Haudenosaunee. Consider how this Indigenous federal framework challenges Eurocentric assumptions about pre-contact political institutions.'
            ),
            P(
              'Archaeological Overview of Cahokia’s Urban Trade Network',
              'Archaeological Synthesis',
              'Excavations at Monks Mound and surrounding plazas reveal copper from Lake Superior, mica from the Appalachians, and marine shells from the Gulf Coast. Examine what this material record demonstrates about urban planning, craft specialization, and continental exchange before 1491.'
            )
          ]
        ),
        S(
          'The Columbian Exchange & Spanish Colonization',
          [
            'Beginning with Christopher Columbus’s 1492 voyages, the Columbian Exchange triggered an unprecedented biological and ecological transformation: Old World pathogens drove smallpox demographic collapse among Indigenous populations lacking immunity, while American crops such as potatoes, maize, and cassava fueled global population growth.',
            'To prevent conflict between Iberian rivals, the Treaty of Tordesillas (1494) drew a papal line of demarcation granting Spain claims to most of the Americas and Portugal claims to Brazil and Afro-Eurasian maritime routes.',
            'Spain built a vast New World empire funded by silver extraction and coerced labor, initially granting conquistadors Indigenous tribute and labor under the encomienda system before shifting toward large landed estates under the hacienda system.',
            'Spanish colonial society developed a rigid, racialized casta system—classifying peninsulares, criollos, mestizos, Indigenous peoples, and enslaved Africans—while establishing strategic outposts such as St. Augustine (1565) to protect Atlantic treasure fleets.',
            'Spanish imperial ideology faced internal moral scrutiny during the Valladolid Debate (1550–1551) between Bartolomé de las Casas and Juan Ginés de Sepúlveda, external geopolitical critique via the Black Legend, and direct Indigenous resistance culminating in the Pueblo Revolt (1680).'
          ],
          [
            ['Columbian Exchange', 'The post-1492 transatlantic transfer of plants, animals, microbes, technologies, and human populations between the Americas, Europe, and Africa, reshaping global ecology and demography.'],
            ['Christopher Columbus', 'Genoese navigator sailing for the Spanish crown whose 1492 landing in the Caribbean initiated sustained European colonization and catastrophic disruption for Indigenous peoples.'],
            ['Treaty of Tordesillas', '1494 agreement brokered by Pope Alexander VI dividing newly encountered lands outside Europe between Spain (west of the line) and Portugal (east of the line, including Brazil).'],
            ['encomienda system', 'A Spanish royal grant awarding colonists the right to extract labor and tribute from designated Indigenous communities in exchange for nominal protection and Catholic instruction.'],
            ['St. Augustine', 'Spanish presidio and settlement founded in Florida in 1565 by Pedro Menéndez de Avilés, the oldest continuously occupied European-established city in the continental United States.'],
            ['casta system', 'A hierarchical racial and social classification system in Spanish America that ranked individuals by European, Indigenous, and African ancestry to allocate legal privileges and tax burdens.'],
            ['smallpox demographic collapse', 'The devastating 50–90% population decline among Indigenous Americans after 1492 caused by virgin-soil epidemics (smallpox, measles, influenza) compounded by warfare and forced labor.'],
            ['Bartolomé de las Casas', 'Dominican friar and former encomendero who became a fierce critic of Spanish colonial brutality, advocating for Indigenous humanity and the abolition of the encomienda system.'],
            ['Juan Ginés de Sepúlveda', 'Spanish humanist scholar who argued at Valladolid that Indigenous peoples were “natural slaves” under Aristotelian philosophy, justifying conquest and forced conversion.'],
            ['Valladolid Debate', 'Landmark 1550–1551 theological and legal debate convened by Emperor Charles V in Spain between Las Casas and Sepúlveda over the morality and legality of conquering Indigenous peoples.'],
            ['hacienda system', 'Large, privately owned Spanish colonial agricultural and ranching estates that gradually replaced the encomienda, binding Indigenous and mestizo workers through debt peonage.'],
            ['Pueblo Revolt (1680)', 'Coordinated uprising led by the Tewa religious leader Popé across New Mexico that killed over 400 Spaniards, expelled colonial authorities for twelve years, and forced lasting Spanish concessions.'],
            ['Black Legend', 'Propaganda narrative promoted by Protestant rivals (especially England and the Dutch Republic) exaggerating Spanish cruelty as uniquely barbaric to justify their own imperial expansion.']
          ],
          ['hist-g11-u1-colonial-comparison-matrix'],
          [
            P(
              'Bartolomé de las Casas, *A Short Account of the Destruction of the Indies* (1542/1552)',
              'Moral Critique & Reform Petition',
              'Writing to Prince Philip II, Las Casas catalogues the violence of the encomienda system and argues that Indigenous peoples possess rational souls and legitimate sovereignty. Notice how he appeals to Christian conscience while still assuming the legitimacy of peaceful Catholic conversion.'
            ),
            P(
              'Juan Ginés de Sepúlveda, *Democrates Alter* / Arguments at the Valladolid Debate (1550–1551)',
              'Imperial Legal Defense',
              'Drawing on Aristotle’s concept of natural hierarchy, Sepúlveda contends that Spanish conquest is a moral duty to suppress human sacrifice and civilize Indigenous societies. Compare his rhetoric of cultural superiority with Las Casas’s universalist defense of Indigenous rights.'
            )
          ]
        )
      ]
    ),
    C(
      'The Thirteen Colonies, Atlantic Slavery & Colonial Culture (1607 – 1754)',
      'Why did distinct colonial regions develop across British North America, and how did mercantilism, chattel slavery, and religious revivals shape colonial identity by 1754?',
      R({
        vocabCheck: [
          'Explain how a joint-stock company financed Jamestown, and how John Smith’s discipline and John Rolfe (tobacco) stabilized the colony while accelerating land conflict with the Powhatan Confederacy.',
          'Compare the political and religious foundations of Plymouth (Mayflower Compact) and Massachusetts Bay (Puritans, City upon a Hill) with the dissent of Anne Hutchinson and Roger Williams.',
          'Contrast the economic, demographic, and religious profiles of New England, the Middle Colonies (including Quakers and the Maryland Toleration Act in the Chesapeake), and the Southern Colonies.',
          'Analyze how the headright system and indentured servitude initially powered Chesapeake plantations, and why Bacon’s Rebellion (1676) accelerated the transition to racialized chattel slavery.',
          'Compare Indigenous-colonial conflicts—specifically the Pequot War (1634–1638), King Philip’s War (1675), and the Beaver Wars (1609–1701)—and explain how New France differed from British settler expansion.',
          'Explain how mercantilism, the Navigation Acts, and salutary neglect structured imperial trade and fostered colonial self-government such as the House of Burgesses.',
          'Trace the economic and human geography of Triangular Trade, the Middle Passage, cash crops, and the contrast between the task vs. gang system under Atlantic slave codes.',
          'Compare overt slave resistance (NYC Slave Revolt (1712) and Stono Rebellion (1739)) with covert resistance (work slowdowns & cultural preservation) and kinship ties.',
          'Contrast the emotional revivalism of the Great Awakening (Jonathan Edwards, George Whitefield) with the rationalism of the Enlightenment (John Locke (natural rights)), and explain how the Salem Witch Trials reflected earlier social anxieties.',
          'Explain how the Peter Zenger Trial (press freedom) and Benjamin Franklin’s Albany Plan of Union (1754) signaled emerging colonial political consciousness on the eve of the Seven Years’ War.'
        ],
        timelineOrder: [
          '1492: European-Indigenous contact initiates the Columbian Exchange and imperial competition across the Americas.',
          '1607: English investors found Jamestown via a joint-stock company; the colony survives through Powhatan diplomacy, John Smith’s leadership, and John Rolfe’s tobacco cultivation, later establishing the House of Burgesses (1619).',
          '1620: Pilgrims aboard the Mayflower sign the Mayflower Compact at Plymouth, establishing a model of self-governing covenant politics in New England.',
          '1676: Bacon’s Rebellion (1676) erupts in Virginia over frontier land and elite rule, prompting Chesapeake planters to reduce reliance on indentured servitude and codify hereditary chattel slavery.',
          '1680: The Pueblo Revolt (1680) expels Spanish forces from New Mexico, demonstrating the enduring power of coordinated Indigenous resistance across North America.',
          '1739: Enslaved Africans in South Carolina launch the Stono Rebellion (1739), prompting harsher Atlantic slave codes even as enslaved communities sustain covert resistance and kinship ties.',
          '1754: Delegates at the Albany Congress debate Benjamin Franklin’s Albany Plan of Union (1754) to coordinate colonial defense, testing intercolonial unity at the outbreak of the French and Indian War (causal chain: imperial rivalry & regional labor → frontier/racial crises → tightened slave codes & emerging intercolonial politics).'
        ],
        visualAnalysis: [
          'Examine the British colonial regions and Triangular Trade map (hist-g11-u1-colonies-triangle-map): Trace how climate and geography shaped regional specializations—timber, shipbuilding, and maritime commerce in New England; grain exports in the Middle Colonies; and staple cash crops in the Southern Colonies—and how those regional economies plugged into Atlantic Triangular Trade.',
          'Analyze Benjamin Franklin’s “Join, or Die” woodcut (hist-g11-u1-join-or-die-cartoon) alongside the Unit 1 chronology (hist-g11-u1-timeline): Why did Franklin depict the British colonies as a severed snake in 1754, and why did colonial assemblies reject the Albany Plan of Union despite shared frontier threats?'
        ],
        sourceAnalysis: [
          'Compare John Winthrop’s “City upon a Hill” (1630) with Roger Williams’s plea for religious liberty and Indigenous land rights: How did Winthrop’s vision of communal moral hierarchy clash with Williams’s insistence on separating church and state and respecting Indigenous title to land?',
          'Compare Olaudah Equiano’s narrative of the Middle Passage with colonial Atlantic slave codes: How does Equiano’s firsthand testimony expose the human devastation and cultural resilience behind the legal abstractions of property, surveillance, and racial control written into colonial statutes?'
        ],
        checkUnderstanding: [
          'Analyze why New France maintained a smaller settler population and relied more heavily on fur-trade alliances with Algonquian and Huron nations—fueling the Beaver Wars (1609–1701)—whereas British colonies pursued dense agricultural settlement that triggered the Pequot War (1634–1638) and King Philip’s War (1675).',
          'Explain the structural shift in Chesapeake labor after Bacon’s Rebellion (1676): how did elite planters use race-based legal privileges and Atlantic slave codes to divide poor white Virginians from enslaved Africans?',
          'Compare the lived experience of enslaved people under the task vs. gang system in British North America, and evaluate how kinship ties and covert resistance preserved African-derived cultural traditions.',
          'Assess the combined impact of the Great Awakening and the Enlightenment on colonial society: how did both movements challenge established clerical and imperial authority while laying intellectual groundwork for later revolutionary ideas?'
        ],
        discussion: [
          'Structured Debate 1 — Salutary Neglect and Colonial Identity: Did British salutary neglect before 1754 strengthen imperial loyalty through mutual commercial prosperity, or did it quietly nurture autonomous institutions (like the House of Burgesses and colonial juries in the Peter Zenger Trial) that made future imperial conflict inevitable?',
          'Structured Debate 2 — Resistance Within Chattel Slavery: Why is it essential for historians to examine both overt rebellions (such as the NYC Slave Revolt of 1712 and Stono Rebellion of 1739) and everyday covert resistance (work slowdowns, tool-breaking, and cultural preservation) when assessing the agency of enslaved people?'
        ],
        writingPrompt:
          'MINI-DBQ / LEQ SHORT ESSAY (1491 – 1754): Analyze how geographic conditions and evolving labor systems shaped the development of distinct colonial societies in North America from 1491 to 1754. In your response, develop a clear thesis comparing at least two colonial regions or imperial models, and support your argument with specific evidence regarding coerced labor (such as encomienda, indentured servitude, and chattel slavery), resistance, and primary source perspectives (such as Winthrop, Williams, or Equiano).'
      }),
      [
        S(
          'Competing Empires & Regional British Colonies',
          [
            'While New France built a fur-trading empire anchored by Indigenous alliances and Catholic missions—intensifying geopolitical competition during the Beaver Wars (1609–1701)—English colonization relied on joint-stock companies and proprietary charters that encouraged large-scale family and settler migration.',
            'In the Chesapeake, Jamestown (1607) survived early crises through John Smith’s military discipline and John Rolfe’s introduction of sweet tobacco, which drove expansion via the headright system, indentured servitude, and representative governance in the House of Burgesses (1619).',
            'In New England, Plymouth (1620) pioneered covenant self-rule through the Mayflower Compact, while Puritans in Massachusetts Bay pursued John Winthrop’s “City upon a Hill” ideal—yet internal dissent from Anne Hutchinson and Roger Williams exposed tensions over religious conformity and Indigenous land rights.',
            'Rapid English agricultural expansion sparked devastating conflicts with Indigenous nations, notably the Pequot War (1634–1638) and King Philip’s War (1675), which shattered Indigenous power in southern New England and hardened racial boundaries.',
            'Between these poles, the Middle Colonies (including Quaker Pennsylvania) developed ethnically and religiously diverse commercial hubs, while the Southern Colonies entrenched plantation agriculture—and after Bacon’s Rebellion (1676) exposed class volatility among former indentured servants, Chesapeake elites increasingly replaced European servitude with hereditary African chattel slavery.'
          ],
          [
            ['Jamestown', 'First permanent English settlement in North America, founded in Virginia in 1607 by the Virginia Company of London in search of gold and a Northwest Passage.'],
            ['joint-stock company', 'A business organization in which multiple investors pool capital by purchasing shares, spreading the financial risk of expensive overseas colonization.'],
            ['John Smith', 'English soldier and leader at Jamestown who enforced strict work discipline (“he that will not work shall not eat”) and negotiated early survival trade with the Powhatan Confederacy.'],
            ['John Rolfe (tobacco)', 'Jamestown colonist who introduced marketable West Indian tobacco cultivation to Virginia around 1612, transforming the Chesapeake into a profitable cash-crop economy.'],
            ['headright system', 'A Virginia Company land-grant policy awarding 50 acres of land to anyone who paid for their own or another person’s passage, enriching wealthy planters who imported indentured servants.'],
            ['Plymouth', 'Separatist Pilgrim settlement founded in 1620 in Massachusetts, notable for early cooperation with the Wampanoag and compact-based self-government.'],
            ['Mayflower Compact', 'A 1620 social contract signed by 41 men aboard the Mayflower pledging to form a “civil body politic” and obey just laws for the general good of Plymouth Colony.'],
            ['Puritans', 'English Reformed Protestants who sought to “purify” the Church of England of Catholic remnants and established tightly ordered religious commonwealths in New England.'],
            ['New England', 'Northern British colonial region (Massachusetts, Connecticut, Rhode Island, New Hampshire) characterized by cold climates, rocky soil, family farms, town meetings, fishing, and shipbuilding.'],
            ['Middle Colonies', 'Mid-Atlantic region (New York, New Jersey, Pennsylvania, Delaware) known for fertile grain-producing farms (“breadbasket colonies”), bustling ports, and high ethnic and religious diversity.'],
            ['Southern Colonies', 'Chesapeake and Lower South colonies (Maryland, Virginia, North and South Carolina, Georgia) dominated by staple cash crops (tobacco, rice, indigo) and coerced plantation labor.'],
            ['Quakers', 'Members of the Society of Friends, led in Pennsylvania by William Penn, who practiced egalitarian worship, pacifism, and fair-dealing land purchases with Indigenous neighbors.'],
            ['New France', 'French colonial empire in North America centered along the St. Lawrence River, Great Lakes, and Mississippi Valley, prioritizing the fur trade and military-kinship alliances over mass settlement.'],
            ['indentured servitude', 'A labor contract binding mostly young European migrants to work four to seven years in the colonies in exchange for transatlantic passage, food, shelter, and occasional “freedom dues.”'],
            ["Bacon's Rebellion (1676)", 'Armed uprising of impoverished frontier settlers and former servants led by Nathaniel Bacon against Virginia Governor William Berkeley, accelerating the elite pivot from indentured labor to racial slavery.'],
            ['House of Burgesses', 'Established in Virginia in 1619, the first elected representative legislative assembly in British North America, dominated by wealthy tobacco planters.'],
            ['Maryland Toleration Act', '1649 colonial statute guaranteeing religious freedom to all Christians who believed in the Trinity, protecting Maryland’s Catholic minority while prescribing death for non-Christians.'],
            ['City upon a Hill', 'Phrase from John Winthrop’s 1630 sermon “A Model of Christian Charity,” envisioning Massachusetts Bay as a morally exemplary Puritan community watched by the entire world.'],
            ['Anne Hutchinson', 'Puritan theologian banished from Massachusetts Bay in 1638 after challenging clerical authority and asserting that individuals could experience direct divine grace (Antinomian controversy).'],
            ['Roger Williams', 'Puritan minister banished from Massachusetts Bay who founded Rhode Island (1636), advocating complete separation of church and state, soul liberty, and fair payment for Indigenous lands.'],
            ["King Philip's War (1675)", 'Brutal 1675–1676 conflict between a Wampanoag-led coalition under Metacom (King Philip) and New England colonists that inflicted massive casualties and ended major Indigenous resistance in southern New England.'],
            ['Pequot War (1634–1638)', 'Early New England war in which English colonists and Narragansett/Mohegan allies destroyed the Pequot nation’s power, culminating in the 1637 Mystic massacre.'],
            ['Beaver Wars (1609–1701)', 'Series of devastating conflicts in which the Haudenosaunee (Iroquois), armed by Dutch and English traders, fought French-allied Algonquian and Huron nations for control of Great Lakes fur-hunting territories.']
          ],
          ['hist-g11-u1-colonies-triangle-map'],
          [
            P(
              'John Winthrop, “A Model of Christian Charity” (“City upon a Hill,” 1630)',
              'Puritan Lay Sermon',
              'Delivered aboard the Arbella, Winthrop urges settlers to accept social hierarchy while binding themselves in communal charity so their colony becomes a beacon of godly order. Notice how he links collective survival to strict moral conformity.'
            ),
            P(
              'Roger Williams, *The Bloudy Tenent of Persecution* & Plea for Indigenous Land Rights (1644)',
              'Dissenting Political-Theological Treatise',
              'Williams argues that civil magistrates have no authority over human conscience and that English royal charters cannot legitimately grant Indigenous lands without purchase and consent. Contrast his pluralism with Winthrop’s covenantal hierarchy.'
            )
          ]
        ),
        S(
          'Mercantilism, Chattel Slavery & the Great Awakening',
          [
            'British imperial policy rested on mercantilism, enforced through the Navigation Acts to channel colonial raw materials and enumerated goods through English ports, though decades of salutary neglect allowed colonial merchants and assemblies substantial autonomy.',
            'Within the Atlantic Triangular Trade, colonial cash crops (tobacco, rice, indigo, and sugar) depended on the forced migration of millions of Africans across the Middle Passage into hereditary chattel slavery codified by increasingly strict Atlantic slave codes.',
            'Enslaved labor regimes varied regionally—from the gang system on Chesapeake tobacco estates to the task system in Carolina rice lowcountry—yet enslaved people consistently resisted bondage through kinship ties, covert resistance (work slowdowns & cultural preservation), and overt uprisings such as the NYC Slave Revolt (1712) and Stono Rebellion (1739).',
            'During the 1730s–1740s, the Great Awakening—led by preachers like Jonathan Edwards and George Whitefield—swept the colonies with emotional revivalism that crossed denominational lines and challenged traditional clerical hierarchies, standing in tension with earlier anxieties exemplified by the Salem Witch Trials (1692).',
            'Simultaneously, Enlightenment ideas—especially John Locke’s theory of natural rights—and the Peter Zenger Trial (1735) strengthened colonial commitments to press freedom and representative consent, while Benjamin Franklin’s Albany Plan of Union (1754) offered an early, though rejected, blueprint for intercolonial federation.'
          ],
          [
            ['mercantilism', 'Economic doctrine holding that colonies exist to enrich the mother country by supplying raw materials, purchasing finished goods, and maintaining a favorable balance of trade.'],
            ['Navigation Acts', 'Series of English parliamentary laws (beginning in 1651) requiring colonial trade to travel on English or colonial ships and routing key enumerated commodities exclusively through England.'],
            ['salutary neglect', 'Unofficial British policy during the early eighteenth century of laxly enforcing trade regulations in the American colonies as long as colonies remained loyal and economically profitable.'],
            ['Triangular Trade', 'Interconnected Atlantic trade routes linking New England rum and provisions, West African captives, and Caribbean/Southern sugar, molasses, and cash crops.'],
            ['Middle Passage', 'The harrowing, often lethal ocean voyage across the Atlantic in which millions of enslaved Africans were packed aboard slave ships bound for the Americas.'],
            ['chattel slavery', 'A legal system treating enslaved human beings as personal, inheritable property (chattel) in perpetuity, passing enslaved status from mother to child.'],
            ['cash crops', 'Agricultural commodities—such as tobacco, rice, and indigo in British North America—grown primarily for export and market profit rather than local subsistence.'],
            ['Great Awakening', 'Transatlantic Protestant religious revival (1730s–1740s) emphasizing personal conversion, emotional preaching, and spiritual equality, which fragmented established churches and democratized religious life.'],
            ['Enlightenment', 'Eighteenth-century intellectual movement championing reason, scientific inquiry, natural law, and representative government over inherited superstition and arbitrary authority.'],
            ['Salem Witch Trials', '1692–1693 crisis in Massachusetts Bay resulting in 20 executions for witchcraft, reflecting anxieties over frontier warfare, social stratification, and eroding Puritan cohesion.'],
            ['Albany Plan of Union (1754)', 'Proposal drafted by Benjamin Franklin at the Albany Congress to create an intercolonial council for defense and Indigenous diplomacy; rejected by both colonial assemblies and the Crown.'],
            ['Stono Rebellion (1739)', 'Major armed slave uprising near the Stono River in South Carolina in which enslaved Africans marched toward freedom in Spanish Florida before being suppressed, prompting the harsh Negro Act of 1740.'],
            ['NYC Slave Revolt (1712)', 'Coordinated uprising in New York City by enslaved Africans and Indigenous people who set fire to a building and fought colonial militia, resulting in brutal executions and tighter municipal slave codes.'],
            ['covert resistance (work slowdowns & cultural preservation)', 'Everyday nonviolent strategies used by enslaved people—such as feigning illness, breaking tools, slowing work pace, and preserving African music, language, and spirituality—to limit exploitation and assert humanity.'],
            ['kinship ties', 'Biological and fictive family networks forged by enslaved people across plantations to share resources, protect children, and transmit cultural memory despite forced separations.'],
            ['task vs. gang system', 'Two contrasting plantation labor regimes: the task system (common in Carolina rice fields) assigned daily quotas allowing limited autonomous time once finished, whereas the gang system (common in Chesapeake tobacco) forced continuous dawn-to-dusk labor under an overseer.'],
            ['Atlantic slave codes', 'Colonial laws (beginning with Barbados in 1661 and Virginia in 1705) that stripped enslaved people of legal personhood, criminalized movement and literacy, and institutionalized white supremacy.'],
            ['Jonathan Edwards', 'Congregationalist theologian whose 1741 sermon “Sinners in the Hands of an Angry God” exemplified the intense emotional urgency of the Great Awakening.'],
            ['George Whitefield', 'Charismatic Anglican itinerant preacher whose open-air revivals drew massive, intercolonial crowds across British North America, helping forge a shared colonial religious culture.'],
            ['John Locke (natural rights)', 'English Enlightenment philosopher whose *Two Treatises of Government* argued that all individuals possess natural rights to life, liberty, and property, and may alter governments that violate that social contract.'],
            ['Peter Zenger Trial (press freedom)', '1735 New York libel trial in which a jury acquitted printer John Peter Zenger for criticizing the royal governor, establishing truth as a defense and setting a precedent for freedom of the press.']
          ],
          ['hist-g11-u1-join-or-die-cartoon', 'hist-g11-u1-timeline'],
          [
            P(
              'Olaudah Equiano, *The Interesting Narrative of the Life of Olaudah Equiano* (1789)',
              'Autobiographical Abolitionist Narrative',
              'Equiano recounts the terror, suffocating shipboard conditions, and grief of separation experienced during the Middle Passage. Examine how his eyewitness voice counters the dehumanizing logic of Atlantic slave codes and commercial ledgers.'
            ),
            P(
              'Benjamin Franklin, “Join, or Die” Political Cartoon (*Pennsylvania Gazette*, 1754)',
              'Political Woodcut & Editorial',
              'Published to rally support for the Albany Plan of Union at the start of the French and Indian War, Franklin’s segmented snake warns that disunited colonies face imperial defeat. Consider why this image later became a symbol of colonial solidarity.'
            )
          ]
        )
      ]
    )
  ]
};
