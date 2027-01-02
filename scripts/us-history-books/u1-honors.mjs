// u1-honors.mjs — Grade 11 U.S. History [Honors], Unit 1
// Unit 1: Indigenous North America & Colonial Foundations (Pre-1491 – 1754)
// 2 chapters, 4 sections. Honors-level synthesis comparing Indigenous civilizations, European colonization models, regional British colonies, chattel slavery, and colonial culture.
import { S, C, R, P } from './authoring.mjs';

export default {
  title: 'Unit 1: Indigenous North America & Colonial Foundations',
  summary: 'Before 1492, diverse Indigenous civilizations across North America built complex agricultural, urban, and political networks adapted to regional environments. Following European contact, the Columbian Exchange and competing Spanish, French, Dutch, and British colonization models reshaped the Atlantic World, giving rise to distinct British colonial regions, mercantilist trade, chattel slavery alongside African resistance, and new religious and political identities by 1754.',
  chapters: [
    C(
      'Diverse Indigenous Societies & European Encounters (Pre-1491 – 1607)',
      'How did geography shape distinct Indigenous societies across North America, and how did the Columbian Exchange and Spanish colonization transform the Atlantic World?',
      R({
        vocabCheck: [
          'Explain how the spread of maize cultivation and Three Sisters farming supported larger, more sedentary populations across parts of North America.',
          'Compare how Cahokia and the Iroquois Confederacy each organized political authority, trade, or diplomacy before European arrival.',
          'How did environmental conditions shape the distinct lifeways of societies in the Great Plains, Southwest irrigation communities, and the Pacific Northwest?',
          'Trace how the Columbian Exchange altered ecosystems, diets, and Indigenous populations on both sides of the Atlantic following the voyages of Christopher Columbus.',
          'Explain how the Treaty of Tordesillas attempted to divide overseas claims between Spain and Portugal and what assumptions it reflected about Indigenous sovereignty.',
          'How did the encomienda system and the casta system work together to extract labor and enforce racialized social hierarchies in Spanish America?',
          'Why did Spain establish St. Augustine in 1565, and how did its strategic purpose differ from Spanish mining and plantation centers in Mexico and the Andes?'
        ],
        timelineOrder: [
          'c. 1050–1250 CE: Cahokia flourishes near the confluence of the Mississippi and Missouri rivers as North America’s largest pre-Columbian urban center, linking continental trade networks.',
          '1492: Christopher Columbus reaches the Caribbean, initiating sustained transatlantic contact and the biological and demographic upheavals of the Columbian Exchange.',
          '1494: Spain and Portugal sign the Treaty of Tordesillas, drawing a papal-backed meridian across the globe to divide non-European lands and maritime trade routes.',
          '1550–1551: At the Valladolid Debate in Spain, Bartolomé de las Casas and Juan Ginés de Sepúlveda argue over the legal and moral status of Indigenous peoples under the encomienda system.',
          '1565: Spanish forces establish St. Augustine in Florida—the oldest continuously inhabited European-founded settlement in the continental United States—to defend treasure-fleet sea lanes against French rivals.'
        ],
        visualAnalysis: [
          'Examine the North American Indigenous regions map (hist-g11-u1-native-regions-map). How did regional climate and natural resources—such as arid river valleys, temperate forests, coastal fisheries, and interior grasslands—produce contrasting settlement patterns and economies?',
          'Inspect the colonial comparison matrix (hist-g11-u1-colonial-comparison-matrix). How did Spanish, French, Dutch, and English colonization models differ in their primary economic goals, settlement density, and relationships with Indigenous nations?'
        ],
        checkUnderstanding: [
          'Why is it inaccurate to describe pre-1492 North America as an untouched wilderness or a single homogeneous culture?',
          'What ecological and demographic factors caused the Columbian Exchange to benefit European states and populations while devastating Indigenous societies in the Americas?',
          'How did Spanish imperial priorities—extracting silver, converting souls, and controlling labor through the encomienda system—shape colonial society and the casta system?',
          'In what ways did Indigenous nations adapt, resist, or negotiate with European newcomers during the sixteenth century rather than simply disappearing?'
        ],
        discussion: [
          'How did the Iroquois Confederacy’s Great Law of Peace demonstrate sophisticated constitutional governance long before European Enlightenment political theory reached North America?',
          'At the Valladolid Debate, Bartolomé de las Casas condemned Spanish atrocities while still advocating Spanish Catholic conversion. What do the limits and significance of his critique reveal about early modern debates over empire and human rights?'
        ],
        writingPrompt: 'Write a well-structured comparative paragraph comparing Spanish and French colonization in North America between 1492 and the early seventeenth century. Address how each empire’s economic goals, settlement patterns, and approaches to trade, religion, and diplomacy with Indigenous peoples produced different colonial societies, using at least four vocabulary terms and specific historical evidence.'
      }),
      [
        S(
          'Native North America Before 1491',
          [
            'Before 1492, millions of Indigenous people lived across North America in hundreds of distinct nations speaking diverse languages and practicing varied forms of governance, diplomacy, and spiritual life.',
            'The northward spread of maize cultivation from Mesoamerica—often paired with beans and squash in Three Sisters farming—generated reliable agricultural surpluses that supported dense, sedentary towns in the Eastern Woodlands and the Southwest.',
            'Along the Mississippi River, Cahokia grew into a planned urban center of tens of thousands of residents, anchored by monumental earthen mounds, craft specialization, and long-distance trade networks.',
            'In the Northeast, the Haudenosaunee (Iroquois Confederacy) united five—later six—nations under a participatory constitutional framework known as the Great Law of Peace, balancing local autonomy with collective diplomacy.',
            'Across varied environments, societies adapted ingeniously: Southwest irrigation networks sustained Pueblo cliff and adobe towns, Pacific Northwest communities built wealthy cedar-plank settlements around salmon and potlatch ceremonies, and Great Plains peoples combined river-valley farming with seasonal bison hunting before horses arrived from Europe.'
          ],
          [
            ['maize cultivation', 'The domestication and spread of corn from Mesoamerica northward, providing high-yield caloric surpluses that enabled population growth, specialized labor, and permanent settlements.'],
            ['Three Sisters farming', 'An Indigenous intercropping technique planting maize, beans, and squash together so cornstalks support climbing beans, beans replenish soil nitrogen, and broad squash leaves retain moisture and suppress weeds.'],
            ['Cahokia', 'A major Mississippian urban center (peak c. 1050–1250 CE) near modern St. Louis, featuring Monks Mound, plazas, and continental trade links extending from the Great Lakes to the Gulf Coast.'],
            ['Iroquois Confederacy', 'A powerful Haudenosaunee alliance of the Mohawk, Oneida, Onondaga, Cayuga, and Seneca (later joined by the Tuscarora) governed by consensus councils under the Great Law of Peace.'],
            ['Great Plains', 'The vast central grassland of North America where Indigenous nations practiced riverine agriculture and cooperative bison hunting—lifeways later transformed by the reintroduction of horses.'],
            ['Southwest irrigation', 'Canals, check dams, and terracing engineered by Ancestral Puebloan and Hohokam societies to channel scarce desert water for maize agriculture in the arid American Southwest.'],
            ['Pacific Northwest', 'A resource-rich coastal region where nations such as the Chinook and Haida sustained permanent villages, intricate woodworking, and status-affirming potlatch feasts without relying on row-crop agriculture.']
          ],
          ['hist-g11-u1-native-regions-map'],
          [
            P(
              'The Great Law of Peace (Haudenosaunee Oral Tradition)',
              'Oral Constitutional Tradition (Comparing Civilizations)',
              'Analyze how the Iroquois Confederacy structured council consensus, checks on leaders, and clan-based representation—offering a vivid Indigenous model of federal governance.'
            ),
            P(
              'Archaeological Overview of Cahokia’s Urban Trade Network',
              'Material Culture & Archaeological Record (Comparing Civilizations)',
              'Examine how copper from Lake Superior, marine shells from the Gulf of Mexico, and monumental mound architecture reveal Cahokia’s reach and social organization.'
            )
          ]
        ),
        S(
          'The Columbian Exchange & Spanish Colonization',
          [
            'Beginning with Christopher Columbus’s 1492 voyage, sustained contact across the Atlantic triggered the Columbian Exchange—a massive transfer of crops, livestock, peoples, technologies, and pathogens between the Americas and Afro-Eurasia.',
            'While American crops such as potatoes, maize, and cassava fueled population growth across Europe, Africa, and Asia, Old World diseases—including smallpox, measles, and influenza—combined with warfare and forced labor to cause catastrophic demographic collapse among Indigenous populations.',
            'Seeking to prevent rivalry between Catholic maritime powers, the 1494 Treaty of Tordesillas divided overseas spheres between Spain and Portugal, ignoring existing Indigenous polities and legitimizing European claims to conquest.',
            'In New Spain and Peru, conquistadors and crown officials extracted wealth through the encomienda system—granting colonists Indigenous labor and tribute—and later relied on enslaved Africans, while regulating colonial hierarchy through the racialized casta system.',
            'To guard its silver fleets and counter French and English encroachment, Spain established St. Augustine in 1565 and expanded mission-presidio networks into Florida and the Southwest, even as French fur traders in Canada and Dutch merchants in the Hudson Valley later pursued commerce-focused alliances with Indigenous nations.'
          ],
          [
            ['Columbian Exchange', 'The post-1492 transatlantic transfer of plants, animals, microbes, people, and ideas that transformed global diets, ecosystems, and demographics.'],
            ['Christopher Columbus', 'The Genoese navigator sailing for Spain in 1492 whose Caribbean landfall initiated sustained European colonization of the Americas and devastating disruption for Indigenous peoples.'],
            ['Treaty of Tordesillas', 'A 1494 agreement between Spain and Portugal, brokered by the pope, that drew an Atlantic meridian dividing newly claimed non-European territories between the two crowns.'],
            ['encomienda system', 'A Spanish colonial labor institution granting conquistadors and settlers rights to demand tribute and forced labor from designated Indigenous communities in exchange for nominal protection and Catholic instruction.'],
            ['St. Augustine', 'Founded by Spain in 1565 on Florida’s Atlantic coast to protect silver convoys and expel French Huguenots, making it the oldest continuously occupied European-established city in the continental United States.'],
            ['casta system', 'A rigid Spanish colonial social hierarchy classifying people by European, Indigenous, and African ancestry to allocate legal privileges, taxes, and status.']
          ],
          ['hist-g11-u1-colonial-comparison-matrix'],
          [
            P(
              'Bartolomé de las Casas, Brief Account of the Devastation of the Indies (1542 / Valladolid Debate)',
              'Reformist Critique (Valladolid Debate, 1550–51)',
              'Evaluate how Dominican friar Bartolomé de las Casas documented encomienda abuses and argued for Indigenous humanity and legal rights before the Spanish crown.'
            ),
            P(
              'Juan Ginés de Sepúlveda, Democrates Alter (Valladolid Debate, 1550–51)',
              'Imperial Defense of Conquest (Valladolid Debate, 1550–51)',
              'Examine how Sepúlveda invoked Aristotelian hierarchy and religious conversion to justify Spanish military conquest and forced subjugation of Indigenous nations.'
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
          'Explain how a joint-stock company financed Jamestown, and why early survival depended on John Smith’s leadership and John Rolfe (tobacco).',
          'How did the headright system accelerate land acquisition, conflict with Powhatan peoples, and demand for bound labor in the Chesapeake?',
          'Compare the founding ideals of Plymouth and the Mayflower Compact with the broader religious mission of the Puritans in New England.',
          'Contrast the economies, labor systems, and social structures of New England, the Middle Colonies (including Quaker Pennsylvania), and the Southern Colonies.',
          'How did New France’s fur-trade diplomacy and sparse settler population differ from British settler expansion along the Atlantic seaboard?',
          'Explain the relationship between mercantilism, the Navigation Acts, and the informal British policy of salutary neglect.',
          'Trace how Triangular Trade, cash crops, and the Middle Passage entrenched racialized chattel slavery in British North America.',
          'How did the Great Awakening, the Enlightenment, the Salem Witch Trials, and the Albany Plan of Union (1754) reflect both tensions and emerging shared identities in colonial society?'
        ],
        timelineOrder: [
          '1607: The Virginia Company establishes Jamestown, the first permanent English settlement in North America, later stabilized economically by tobacco cultivation.',
          '1620: Pilgrims aboard the Mayflower sign the Mayflower Compact at Plymouth, establishing a self-governing civil body politic based on majority consent.',
          '1651: Parliament passes the first of the Navigation Acts to enforce mercantilism, channeling colonial cash crops and imports through English ports and ships.',
          '1692: Anxiety over religious conformity, gender roles, and frontier conflict erupts in the Salem Witch Trials in Massachusetts Bay, resulting in twenty executions.',
          '1754: Representatives from seven colonies meet at the Albany Congress and debate Benjamin Franklin’s Albany Plan of Union (1754) as imperial rivalry with New France intensifies.'
        ],
        visualAnalysis: [
          'Analyze the colonial regions and Atlantic trade map (hist-g11-u1-colonies-triangle-map). How did regional geography—rocky harbors, fertile river valleys, and long subtropical growing seasons—channel New England, the Middle Colonies, and the Southern Colonies into distinct roles within Triangular Trade?',
          'Examine Benjamin Franklin’s 1754 political cartoon "Join, or Die" (hist-g11-u1-join-or-die-cartoon). Why did Franklin depict the colonies as a severed snake, and what obstacles prevented the colonies from adopting the Albany Plan of Union at that moment?'
        ],
        checkUnderstanding: [
          'Why did the Chesapeake and Southern Colonies transition from relying primarily on European indentured servants to entrenching hereditary chattel slavery by the late seventeenth century?',
          'In what ways did enslaved Africans resist chattel slavery both overtly—such as the Stono Rebellion (1739)—and covertly through work slowdowns, escape, and cultural preservation?',
          'How did the Great Awakening challenge established church hierarchies while simultaneously fostering a shared, cross-colonial religious culture?',
          'Why did salutary neglect allow colonial assemblies to gain practical self-governing power even as the Navigation Acts formally tightened imperial trade rules?'
        ],
        discussion: [
          'John Winthrop envisioned Massachusetts Bay as a "City upon a Hill" bound by collective moral covenant, while Roger Williams argued for separation of church and state and fair land purchases from Indigenous nations. Which vision had the greater long-term impact on American political culture?',
          'How did both Enlightenment rationalism and Great Awakening evangelicalism—despite their differing views on reason and emotion—encourage colonists to question traditional authority before 1754?'
        ],
        writingPrompt: 'Write a well-structured comparative paragraph comparing the New England and Chesapeake colonies in the seventeenth century. Address how differing founding motives, environments, labor systems, and relationships with Indigenous peoples shaped their social structures and political institutions, using at least four vocabulary terms and specific historical evidence.'
      }),
      [
        S(
          'Competing Empires & Regional British Colonies',
          [
            'England’s first permanent North American settlement at Jamestown (1607) was financed by a joint-stock company—the Virginia Company—whose investors sought quick mineral wealth before John Smith imposed work discipline and John Rolfe (tobacco) introduced a profitable export crop.',
            'To attract settlers and expand tobacco estates, Virginia’s headright system awarded fifty acres per passage paid, fueling rapid encroachment on Powhatan Confederacy lands and growing demand for indentured and enslaved labor.',
            'In New England, separatists at Plymouth drafted the Mayflower Compact (1620) as a covenant of self-government, followed by thousands of Puritans in Massachusetts Bay who built town-centered, family-farm communities around strict congregational churches—though rapid settler expansion sparked devastating conflict with Indigenous nations, culminating in Metacom’s / King Philip’s War (1675).',
            'Across the Atlantic seaboard, geography and migration produced three distinct British regions: New England (mixed farming, timber, fishing, and shipbuilding), the diverse Middle Colonies (grain exports, port commerce, and Quaker religious toleration in Pennsylvania), and the Southern Colonies (plantation agriculture dependent on bound labor).',
            'Meanwhile, New France in the St. Lawrence and Great Lakes basins—alongside Dutch New Netherland until 1664—relied on smaller settler populations and fur-trade alliances with Indigenous nations, creating recurring imperial friction along colonial borderlands.'
          ],
          [
            ['Jamestown', 'Founded in Virginia in 1607 as the first permanent English settlement in North America, surviving early famine and conflict with the Powhatan Confederacy to become a tobacco-exporting colony.'],
            ['joint-stock company', 'A business organization in which multiple investors pool capital and share profits and risks, used by the Virginia Company to finance overseas colonization without exhausting crown funds.'],
            ['John Smith', 'An English soldier and early leader at Jamestown whose strict discipline ("he that will not work shall not eat") and diplomacy helped the colony survive its earliest crises.'],
            ['John Rolfe (tobacco)', 'The Jamestown colonist who cultivated a marketable strain of West Indian tobacco in Virginia, transforming the Chesapeake economy into a land-hungry plantation society.'],
            ['headright system', 'A land-grant policy in Virginia and Maryland awarding fifty acres to anyone who paid for their own or another person’s transatlantic passage, enriching wealthy planters who imported laborers.'],
            ['Plymouth', 'The 1620 settlement founded by English Separatists (Pilgrims) in Massachusetts, surviving its first winter with critical agricultural and diplomatic aid from Wampanoag neighbors such as Tisquantum (Squanto).'],
            ['Mayflower Compact', 'A 1620 agreement signed by adult male passengers aboard the Mayflower pledging to form a "civil body politic" and obey laws enacted for the general good of the colony.'],
            ['Puritans', 'English Calvinist reformers who sought to purify the Church of England and migrated in large family groups to New England in the 1630s to build disciplined religious commonwealths.'],
            ['New England', 'The northern British colonial region (Massachusetts, Connecticut, Rhode Island, New Hampshire) characterized by rocky soil, town meetings, maritime commerce, and family-based labor.'],
            ['Middle Colonies', 'The ethnically and religiously diverse region (New York, New Jersey, Pennsylvania, Delaware) known as the colonial "breadbasket" for its fertile grain farms and bustling ports.'],
            ['Southern Colonies', 'The region from Maryland to Georgia whose long growing seasons and coastal lowlands supported plantation cash crops—tobacco, rice, and indigo—and entrenched slave labor.'],
            ['Quakers', 'Members of the Society of Friends, led in Pennsylvania by William Penn, who practiced egalitarian worship, pacifism, and broad religious toleration.'],
            ['New France', 'France’s North American empire centered along the St. Lawrence River, Great Lakes, and Mississippi Valley, sustained by Catholic missions, the fur trade, and military alliances with Indigenous nations.'],
            ['Metacom’s / King Philip’s War (1675)', 'A devastating 1675–1676 conflict between a Wampanoag-led Indigenous coalition under Metacom (King Philip) and New England colonists over land encroachment, breaking Indigenous power in southern New England at enormous human cost.']
          ],
          ['hist-g11-u1-colonies-triangle-map'],
          [
            P(
              'John Winthrop, "A Model of Christian Charity" ("City upon a Hill," 1630)',
              'Puritan Sermon (Comparing Colonial Visions)',
              'Examine how Winthrop framed Massachusetts Bay as a communal moral covenant under divine scrutiny, balancing hierarchy with mutual obligation.'
            ),
            P(
              'Roger Williams, Plea for Religious Liberty & Indigenous Land Rights (1630s–1640s)',
              'Dissenting Treatise & Correspondence (Comparing Colonial Visions)',
              'Compare Williams’s argument for "soul liberty," separation of church and state, and paying Indigenous nations fairly for land against Winthrop’s orthodox commonwealth.'
            )
          ]
        ),
        S(
          'Mercantilism, Chattel Slavery & the Great Awakening',
          [
            'Under mercantilism, Britain sought to maximize national wealth and naval power by passing the Navigation Acts, which required key colonial cash crops to travel on British ships and pass through English ports—though periods of salutary neglect allowed colonial merchants and assemblies wide latitude.',
            'Through Triangular Trade, New England merchants, Caribbean sugar planters, and European shippers profited from an Atlantic economy anchored by the Middle Passage, which forcibly transported millions of Africans in brutal shipboard conditions.',
            'By the early 1700s, hereditary, race-based chattel slavery had largely replaced indentured servitude in the Chesapeake and Lowcountry—a shift accelerated after Bacon’s Rebellion (1676) alarmed Virginia’s planter elite about landless former servants; enslaved Africans resisted dehumanization both overtly—through armed uprisings like the 1739 Stono Rebellion—and covertly through work slowdowns, tool-breaking, self-emancipation, and preserving African cultural traditions.',
            'Colonial society also experienced sharp cultural and intellectual shifts: the 1692 Salem Witch Trials exposed anxieties over religious conformity and social change, while the 18th-century Enlightenment promoted natural rights and print culture, and the Great Awakening sparked emotional revivals that crossed denominational and colonial lines.',
            'As imperial rivalry with France deepened in 1754, Benjamin Franklin’s Albany Plan of Union (1754) proposed an intercolonial council for defense and Indigenous diplomacy—rejected by colonial assemblies and the crown alike, yet foreshadowing future debates over colonial unity.'
          ],
          [
            ['mercantilism', 'An economic doctrine holding that colonies exist to enrich the parent country by supplying raw materials, buying manufactured goods, and maintaining a favorable balance of trade.'],
            ['Navigation Acts', 'A series of English laws beginning in 1651 restricting colonial trade to English or colonial ships and requiring enumerated goods such as tobacco and sugar to pass through England.'],
            ['salutary neglect', 'Britain’s informal early-18th-century practice of loosely enforcing trade regulations so long as colonies remained loyal and economically profitable, fostering colonial self-government.'],
            ['Triangular Trade', 'The multi-legged Atlantic trading network linking European manufactured goods, enslaved Africans, and American plantation commodities such as sugar, rum, and tobacco.'],
            ['Middle Passage', 'The harrowing forced oceanic voyage across the Atlantic endured by millions of enslaved Africans packed into the holds of slave ships.'],
            ['chattel slavery', 'A legal system treating enslaved people and their descendants as permanent, inheritable property without civil rights, codified across British colonies by the late 1600s.'],
            ['Bacon’s Rebellion (1676)', 'A 1676 uprising of Virginia frontier settlers and former indentured servants led by Nathaniel Bacon against Governor William Berkeley, prompting planters to rely more heavily on enslaved African labor.'],
            ['cash crops', 'Agricultural commodities—such as tobacco in the Chesapeake and rice and indigo in South Carolina—grown primarily for export sale rather than local subsistence.'],
            ['Great Awakening', 'A wave of fervent Protestant revivals in the 1730s–1740s, led by preachers such as George Whitefield and Jonathan Edwards, that emphasized personal conversion and challenged established clergy.'],
            ['Enlightenment', 'An 18th-century transatlantic intellectual movement emphasizing reason, empirical science, and natural rights, influencing colonial thinkers like Benjamin Franklin.'],
            ['Salem Witch Trials', 'A 1692 moral and legal panic in Massachusetts Bay in which accusations of witchcraft led to over 150 arrests and twenty executions, reflecting social, gender, and frontier tensions.'],
            ['Albany Plan of Union (1754)', 'Benjamin Franklin’s proposal at the 1754 Albany Congress to create a unified intercolonial council for defense and diplomacy; rejected by both the colonies and Britain.']
          ],
          ['hist-g11-u1-join-or-die-cartoon'],
          [
            P(
              'Olaudah Equiano, The Interesting Narrative (Account of the Middle Passage, 1789)',
              'Autobiographical Narrative (Atlantic Voices & Political Print)',
              'Analyze Equiano’s firsthand testimony of capture, the Middle Passage, and survival—illuminating both the brutality of the slave trade and African agency.'
            ),
            P(
              'Benjamin Franklin, "Join, or Die" Political Cartoon (Pennsylvania Gazette, 1754)',
              'Political Print / Woodcut (Atlantic Voices & Political Print)',
              'Examine how Franklin used visual rhetoric in 1754 to urge intercolonial cooperation during the imperial crisis with France, laying groundwork for the Albany Plan of Union.'
            )
          ]
        )
      ]
    )
  ]
};
