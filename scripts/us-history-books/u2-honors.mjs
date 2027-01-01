// u2-honors.mjs — Grade 11 U.S. History [Honors], Unit 2
// Unit 2: Revolution & the New Nation (1754 – 1800)
// 3 chapters, 6 sections. Honors-level synthesis examining imperial crisis, the Revolutionary War's multiple theaters and social impacts, constitutional compromises, and early republic party politics from diverse perspectives.
import { S, C, R, P } from './authoring.mjs';

export default {
  title: 'Unit 2: Revolution & the New Nation',
  summary: 'Between 1754 and 1800, Britain’s victory in the Seven Years’ War ended salutary neglect and triggered an imperial crisis over taxation, sovereignty, and western lands. Across multiple military theaters and a divided home front, Patriots, Loyalists, British forces, Indigenous nations, enslaved Black Americans, and women reshaped the meaning of liberty—culminating in the failure of the Articles of Confederation, the drafting and ratification of the U.S. Constitution, and the emergence of the first party system.',
  chapters: [
    C(
      'Imperial Crisis & the Road to Revolution (1754 – 1775)',
      "How did Britain's victory in the Seven Years' War transform its relationship with the colonies and push diverse colonists toward armed resistance?",
      R({
        vocabCheck: [
          'Explain how competing French, British, and Indigenous claims to the Ohio River Valley sparked the French and Indian War (1754–1763), and describe George Washington’s early role in the conflict.',
          'How did the Treaty of Paris (1763) redraw North American imperial boundaries, and why did it alarm Indigenous nations such as those allied in Pontiac’s Rebellion?',
          'Why did Britain issue the Proclamation of 1763, and how did British imperial officials, land-hungry colonists, and Native leaders view the boundary differently?',
          'Define salutary neglect (end) and explain how Britain’s massive wartime debt reshaped parliamentary policy toward colonial trade and taxation.',
          'Compare the constitutional and economic objections colonists raised against the Sugar Act, Stamp Act, Quartering Act, and Townshend Acts.',
          'Trace how the Boston Massacre and the Tea Act escalated tensions from street protests and boycotts to the Boston Tea Party.',
          'How did Parliament’s Intolerable (Coercive) Acts unintentionally unify the colonies and lead directly to the First Continental Congress?'
        ],
        timelineOrder: [
          '1754: Fighting erupts in the Ohio River Valley between Virginia militia under George Washington and French forces, igniting the French and Indian War (1754–1763).',
          '1763: The Treaty of Paris (1763) ends the Seven Years’ War; Pontiac’s Rebellion challenges British occupation in the Great Lakes, and the Crown issues the Proclamation of 1763.',
          '1765: Parliament passes the Stamp Act and Quartering Act, provoking coordinated colonial boycotts, the Stamp Act Congress, and resistance over "no taxation without representation."',
          '1770: British soldiers fire into a hostile Boston crowd during the Boston Massacre, killing five civilians and deepening anti-imperial sentiment.',
          '1773–1774: Following the Tea Act and the Boston Tea Party, Parliament enacts the Intolerable (Coercive) Acts, prompting twelve colonies to convene the First Continental Congress.'
        ],
        visualAnalysis: [
          'Examine the 1763 North American territorial map (hist-g11-u2-1763-border-map). How did the Proclamation Line along the Appalachian Mountains attempt to separate colonial settlement from Indigenous homelands, and why was that boundary difficult for Britain to enforce?',
          'Using hist-g11-u2-1763-border-map, explain how France’s loss of mainland North America altered the diplomatic leverage of Native nations who had previously played Britain and France against each other.'
        ],
        checkUnderstanding: [
          'From a British imperial perspective, why did parliamentary taxation and troop deployments in North America after 1763 seem both financially necessary and constitutionally legitimate?',
          'Why did colonial protests shift between 1764 and 1774 from petitions for the repeal of specific taxes to coordinated intercolonial boycotts and extralegal committees?',
          'How did Indigenous nations in the Great Lakes and Ohio River Valley respond to the transfer of French-claimed territory to Britain, and what did Pontiac’s Rebellion achieve?',
          'Why did Parliament’s response to the Boston Tea Party—the Intolerable (Coercive) Acts—convince many moderate colonists outside Massachusetts that their own liberties were at risk?'
        ],
        discussion: [
          'Was the American Revolution primarily a constitutional dispute over parliamentary sovereignty and taxation, or a struggle over western land, imperial trade, and local self-rule? Support your position with evidence from 1763–1775.',
          'How do Paul Revere’s 1770 engraving of the Boston Massacre and John Adams’s courtroom defense of the British soldiers demonstrate the tension between political propaganda and legal due process in pre-Revolutionary Boston?'
        ],
        writingPrompt: 'Write a well-structured comparative paragraph contrasting the British imperial perspective after 1763 with colonial Patriot and Indigenous perspectives. Address how each group interpreted war debt, western land policy, and parliamentary authority, using at least four vocabulary terms and specific historical evidence.'
      }),
      [
        S(
          'The French and Indian War & Aftermath',
          [
            'Competing British, French, and Indigenous claims to the fertile Ohio River Valley triggered the French and Indian War (1754–1763)—the North American theater of the global Seven Years’ War—beginning with skirmishes involving young Virginia officer George Washington.',
            'Under the Treaty of Paris (1763), France ceded Canada and its lands east of the Mississippi River to Britain (and Louisiana to Spain), leaving Britain dominant in eastern North America but saddled with a massive national debt and vast new territories to administer.',
            'With French diplomatic counterbalance gone, an intertribal coalition led by Odawa leader Pontiac launched Pontiac’s Rebellion (1763) against British forts in the Great Lakes and Ohio country, demonstrating that Native nations would actively defend their sovereignty against settler encroachment.',
            'To halt frontier warfare and avoid costly military commitments, King George III issued the Proclamation of 1763 forbidding colonial settlement west of the Appalachian Mountains—a decree welcomed by many Indigenous leaders as a formal boundary yet resented by land speculators, backcountry settlers, and veterans.',
            'Concurrently, Britain ended decades of salutary neglect (end), tightening customs enforcement and stationing permanent troops in North America to assert imperial authority and require colonists to share the cost of empire.'
          ],
          [
            ['French and Indian War (1754–1763)', 'The North American conflict of the Seven Years’ War pitting Britain, its colonies, and Haudenosaunee allies against France and allied Indigenous nations over control of the Ohio River Valley and continental dominance.'],
            ['Ohio River Valley', 'A strategic, fur-rich and fertile frontier basin west of the Appalachians contested by Native nations, French traders, and British colonial land companies in the 1750s.'],
            ['George Washington', 'A young Virginia militia officer whose 1754 clash at Jumonville Glen helped ignite the French and Indian War and who gained hard-won military experience serving alongside British regulars.'],
            ['Treaty of Paris (1763)', 'The peace settlement ending the Seven Years’ War, under which France surrendered Canada and all claims east of the Mississippi River to Great Britain.'],
            ['Proclamation of 1763', 'A royal decree prohibiting British colonists from settling west of the Appalachian Mountains in order to stabilize relations with Indigenous nations and curb frontier defense costs.'],
            ['Pontiac’s Rebellion', 'A 1763–1766 pan-Indigenous armed resistance across the Great Lakes and Ohio country led by Odawa chief Pontiac and inspired by prophet Neolin to expel British garrisons and settlers.'],
            ['salutary neglect (end)', 'Britain’s post-1763 shift away from lax enforcement of imperial trade laws toward strict customs policing, parliamentary taxation, and standing military oversight.']
          ],
          ['hist-g11-u2-1763-border-map'],
          [
            P(
              'King George III, The Royal Proclamation of 1763',
              'Imperial Decree (Boundary & Sovereignty)',
              'Examine how the British Crown framed the Appalachian boundary as a protective measure to prevent settler frauds and maintain peace with allied Native nations.'
            ),
            P(
              'Pontiac’s Speech to the Allied Nations (1763, recorded account)',
              'Indigenous Resistance Oratory (Boundary & Sovereignty)',
              'Analyze how Pontiac and the teachings of Neolin rallied diverse Great Lakes nations to reject British trade dependency and defend ancestral lands.'
            )
          ]
        ),
        S(
          'Taxation, Protest & the Continental Congresses',
          [
            'To pay down wartime debt, Parliament enacted the Sugar Act (1764) to curb smuggling through vice-admiralty courts without juries, followed by the Stamp Act (1765)—the first direct internal tax on colonial paper goods—and the Quartering Act (1765), requiring colonies to house and supply British troops.',
            'Patriot organizers, including the Sons of Liberty and Daughters of Liberty, argued that internal taxes violated English constitutional rights because colonists lacked representation in Parliament, pairing street protests and nonimportation boycotts with home-spun manufacturing.',
            'After repealing the Stamp Act while asserting full legislative authority, Parliament passed the Townshend Acts (1767) taxing imported glass, lead, paint, paper, and tea; renewed boycotts and British troop deployments in Boston culminated in the Boston Massacre (1770), where soldiers fired on a menacing crowd and killed five civilians.',
            'Although tensions briefly cooled, the Tea Act (1773) granted the British East India Company a tea-trade monopoly that undercut colonial merchants; Patriots responded with the Boston Tea Party, dumping 342 chests of tea into Boston Harbor.',
            'Parliament retaliated with the Intolerable (Coercive) Acts (1774)—closing Boston Harbor, curbing Massachusetts self-government, and expanding royal power—which prompted twelve colonies to send delegates to the First Continental Congress (1774) to coordinate a continental boycott and defend colonial rights.'
          ],
          [
            ['Sugar Act', 'A 1764 parliamentary law lowering the duty on foreign molasses while strictly enforcing collection and trying smugglers in juryless vice-admiralty courts.'],
            ['Stamp Act', 'A 1765 direct tax requiring colonists to purchase stamped paper for legal documents, newspapers, and pamphlets, sparking the Stamp Act Congress and widespread boycotts.'],
            ['Quartering Act', 'A 1765 law requiring colonial assemblies to provide barracks and supplies for British regular troops stationed in North America.'],
            ['Townshend Acts', '1767 parliamentary duties on imported glass, lead, paint, paper, and tea intended to pay royal governors and judges independently of colonial assemblies.'],
            ['Boston Massacre', 'The March 5, 1770 confrontation in which British sentries surrounded by an angry crowd fired into the street, killing five colonists including Crispus Attucks.'],
            ['Tea Act', 'A 1773 measure allowing the struggling British East India Company to sell tea directly to the colonies at a low price while retaining the Townshend tea tax.'],
            ['Boston Tea Party', 'The December 1773 protest in which Sons of Liberty members, some disguised as Mohawks, dumped East India Company tea into Boston Harbor to oppose parliamentary taxation.'],
            ['Intolerable (Coercive) Acts', 'Four 1774 punitive statutes closing Boston Harbor, altering Massachusetts’s charter, and strengthening royal authority to punish Boston after the Tea Party.'],
            ['First Continental Congress', 'A September 1774 assembly of delegates from twelve colonies in Philadelphia that condemned the Coercive Acts, organized the Continental Association boycott, and petitioned the king.']
          ],
          [],
          [
            P(
              'Paul Revere, "The Bloody Massacre Perpetrated in King Street" (1770)',
              'Patriot Engraving (Propaganda vs. Due Process)',
              'Analyze how Revere’s widely circulated print portrayed British troops firing in an organized volley on peaceful citizens—shaping colonial outrage while omitting crowd provocation.'
            ),
            P(
              'John Adams, Argument for the Defense in Rex v. Wemms (1770) & "The Bostonians in Distress" (British Cartoon, 1774)',
              'Courtroom Defense & British Satirical Print (Propaganda vs. Due Process)',
              'Contrast Adams’s insistence on fair legal representation for British soldiers ("facts are stubborn things") with British satirical cartoons mocking Boston’s blockade.'
            )
          ]
        )
      ]
    ),
    C(
      'The American Revolutionary War: Theaters, Diplomacy & Society (1775 – 1783)',
      'How did the Continental Army and its allies overcome British military superiority across multiple theaters—and how did the Revolution affect women, enslaved people, and Native nations?',
      R({
        vocabCheck: [
          'Explain the dual role of the Second Continental Congress in managing the war effort and moving toward formal independence.',
          'How did Thomas Paine’s Common Sense (Thomas Paine) shift public debate, and what core Enlightenment principles did the Declaration of Independence (1776) advance?',
          'Compare the strategic lessons of Bunker Hill and the Battle of Long Island (NY) during the war’s opening campaigns.',
          'Why were the victories at Trenton & Princeton and the endurance of Valley Forge critical to the survival of the Continental Army?',
          'How did the Battle of Saratoga (1777) transform the conflict from a colonial rebellion into an international war?',
          'Trace the shift in British strategy toward the South under Lord Cornwallis, and explain how Nathanael Greene wore down British forces at Battle of Kings Mountain, Cowpens, and Guilford Courthouse.',
          'How did French naval and land support—including Marquis de Lafayette—enable the decisive Franco-American victory at the Battle of Yorktown (1781) and the Treaty of Paris (1783)?'
        ],
        timelineOrder: [
          '1775–1776: Fighting at Bunker Hill demonstrates colonial resolve; the Second Continental Congress convenes, Thomas Paine publishes Common Sense, and Congress adopts the Declaration of Independence (1776).',
          '1776–1777: After defeat at the Battle of Long Island (NY), George Washington revives Patriot morale with surprise winter strikes at Trenton & Princeton.',
          '1777–1778: The American victory at the Battle of Saratoga (1777) secures a formal alliance with France as the Continental Army endures and trains through the winter at Valley Forge.',
          '1780–1781: Patriot forces turn the tide in the Southern backcountry at Battle of Kings Mountain, Cowpens, and Guilford Courthouse before trapping Lord Cornwallis at the Battle of Yorktown (1781).',
          '1783: The Treaty of Paris (1783) formally recognizes United States independence and sets national boundaries at the Mississippi River.'
        ],
        visualAnalysis: [
          'Compare the Northern/Mid-Atlantic campaign map (hist-g11-u2-rev-north-map) and the Southern/Western theaters map (hist-g11-u2-rev-south-west-map). How did geography—coastal ports, river corridors, and backcountry terrain—shape Washington’s Fabian strategy in the North versus Nathanael Greene’s war of attrition in the South?',
          'Using hist-g11-u2-rev-south-west-map, trace how French naval supremacy off the Chesapeake Bay sealed Lord Cornwallis’s fate at Yorktown while western campaigns affected Indigenous nations.'
        ],
        checkUnderstanding: [
          'Why did approximately one-fifth of colonial Americans remain Loyalists, and what political, economic, or religious arguments did they make against independence?',
          'How did the Franco-American alliance after Saratoga alter British military calculations across North America, the Caribbean, and Europe?',
          'In what ways did enslaved Black Americans—whether escaping to British lines under Lord Dunmore’s Proclamation or serving in Patriot units—pursue freedom during the Revolution?',
          'Why did most Native nations, including a majority of the Haudenosaunee Confederacy and the Cherokee, ally with Britain, and how did the Treaty of Paris (1783) affect their sovereignty?'
        ],
        discussion: [
          'Evaluate the paradox of the Declaration of Independence (1776): how did its universal language of natural rights inspire abolitionist petitions and women’s advocacy even as the new nation preserved slavery and denied women political equality?',
          'Compare the roles of Patriot women on the home front—managing farms, boycotting goods, and serving as camp followers—with Abigail Adams’s plea to "Remember the Ladies." How revolutionary was the war for women’s legal status?'
        ],
        writingPrompt: 'Write a well-structured comparative paragraph comparing the Northern/Mid-Atlantic theater and the Southern theater of the American Revolutionary War. Address differences in British strategy, Patriot leadership, loyalist-patriot civil conflict, and decisive battles, using at least four vocabulary terms and specific historical evidence.'
      }),
      [
        S(
          'Independence & the Northern/Mid-Atlantic Campaigns',
          [
            'After fighting erupted in Massachusetts in 1775 and Patriot militia inflicted heavy British casualties at Bunker Hill, the Second Continental Congress appointed George Washington to command the Continental Army while still seeking reconciliation.',
            'Public opinion shifted decisively in January 1776 when Common Sense (Thomas Paine) attacked monarchy in plain language, paving the way for the Declaration of Independence (1776)—drafted primarily by Thomas Jefferson—which grounded American sovereignty in natural rights and the consent of the governed, even as roughly 20 percent of colonists remained Loyalists.',
            'Britain’s superior army and navy routed Washington at the Battle of Long Island (NY) in August 1776, forcing a perilous retreat across New Jersey; Washington salvaged the cause with bold winter counterattacks at Trenton & Princeton.',
            'In October 1777, American forces surrounded and captured a British army at the Battle of Saratoga (1777), providing the diplomatic breakthrough Benjamin Franklin needed to secure a formal military and financial alliance with France.',
            'During the harsh winter of 1777–1778 at Valley Forge, disease and supply shortages tested the army, yet Baron von Steuben’s Prussian drill transformed surviving regiments into a disciplined fighting force.'
          ],
          [
            ['Second Continental Congress', 'The intercolonial assembly convening in May 1775 that organized the Continental Army, issued paper currency, negotiated foreign alliances, and adopted the Declaration of Independence.'],
            ['Common Sense (Thomas Paine)', 'A bestselling January 1776 pamphlet by Thomas Paine arguing in accessible prose that hereditary monarchy was absurd and urging immediate American independence.'],
            ['Declaration of Independence (1776)', 'The July 4, 1776 manifesto drafted by Thomas Jefferson asserting that all people possess unalienable rights and that the thirteen colonies were free and independent states.'],
            ['Bunker Hill', 'A June 1775 battle outside Boston in which British troops eventually took Breed’s Hill but suffered over 1,000 casualties, proving colonial militia could stand against regulars.'],
            ['Battle of Long Island (NY)', 'An August 1776 British amphibious victory in New York that forced Washington’s outnumbered army to evacuate Manhattan and retreat across New Jersey.'],
            ['Trenton & Princeton', 'Daring December 1776 and January 1777 surprise victories by Washington’s army across the Delaware River that revived Patriot morale and reenlistments.'],
            ['Valley Forge', 'The 1777–1778 winter encampment in Pennsylvania where hunger, cold, and disease killed thousands, but Baron von Steuben’s training forged a professional Continental Army.'],
            ['Battle of Saratoga (1777)', 'The October 1777 Patriot victory in upstate New York that halted Britain’s northern invasion and convinced France to sign an open alliance with the United States.']
          ],
          ['hist-g11-u2-rev-north-map'],
          [
            P(
              'Thomas Paine, Common Sense (January 1776)',
              'Revolutionary Pamphlet (Independence vs. Loyalism)',
              'Examine how Paine rejected reconciliation with Britain, attacked hereditary kingship, and framed American independence as a global asylum for liberty.'
            ),
            P(
              'Charles Inglis, The True Interest of America Impartially Stated (1776)',
              'Loyalist Rebuttal (Independence vs. Loyalism)',
              'Contrast Loyalist arguments warning that separation from the British Empire would bring economic ruin, civil war, and loss of constitutional protections.'
            )
          ]
        ),
        S(
          'The Southern & Western Theaters, Yorktown & Home Front',
          [
            'Stalemated in the North, Britain shifted to a Southern strategy hoping to rally Loyalists and capture port cities, but bitter civil war in the backcountry and Patriot victories at Battle of Kings Mountain (1780) and Cowpens (1781) disrupted British control.',
            'Continental commander Nathanael Greene used mobile, hit-and-run tactics to exhaust Lord Cornwallis’s army, inflicting pyrrhic British casualties at Guilford Courthouse (1781) before Cornwallis marched north to Virginia.',
            'At the Battle of Yorktown (1781), Washington, French General Rochambeau, and French volunteer Marquis de Lafayette coordinated a siege backed by Admiral de Grasse’s French fleet, forcing Cornwallis’s surrender and ending major combat.',
            'In the Treaty of Paris (1783), Britain recognized U.S. independence and ceded territory east of the Mississippi River—ignoring Native nations who had largely allied with Britain to defend their homelands against settler expansion.',
            'On the home front, women sustained farms, businesses, and boycotts while questioning male-only political power; meanwhile, tens of thousands of enslaved Black Americans seized wartime chaos to flee toward British emancipation offers or petition state legislatures for freedom using Revolutionary rhetoric.'
          ],
          [
            ['Battle of Kings Mountain', 'An October 1780 victory in South Carolina where Patriot frontier militia defeated a Loyalist force, halting British momentum in the Carolina backcountry.'],
            ['Cowpens', 'A January 1781 South Carolina battle in which Daniel Morgan used a double-envelopment tactic with militia and regulars to crush Banastre Tarleton’s British legion.'],
            ['Guilford Courthouse', 'A March 1781 North Carolina clash where Lord Cornwallis held the field against Nathanael Greene but lost a quarter of his troops, forcing his withdrawal to the coast.'],
            ['Battle of Yorktown (1781)', 'The decisive October 1781 siege in Virginia where combined American and French land and naval forces trapped Cornwallis and compelled British surrender.'],
            ['Treaty of Paris (1783)', 'The 1783 peace treaty in which Great Britain recognized American independence and established U.S. borders from the Atlantic to the Mississippi River.'],
            ['Lord Cornwallis', 'The senior British general whose Southern campaign ended in entrapment and surrender at Yorktown in October 1781.'],
            ['Nathanael Greene', 'The Rhode Island Quaker-born general who rebuilt the Southern Continental Army and wore down Cornwallis through strategic retreats and attrition.'],
            ['Marquis de Lafayette', 'A young French aristocrat and major general in the Continental Army who helped secure French aid and commanded troops in the Virginia and Yorktown campaigns.']
          ],
          ['hist-g11-u2-rev-south-west-map'],
          [
            P(
              'Abigail Adams, "Remember the Ladies" Letter to John Adams (March 31, 1776)',
              'Private Correspondence (Home Front & Revolutionary Ideals)',
              'Analyze how Abigail Adams urged the Continental Congress to reform coverture laws and limit male legal tyranny while John Adams dismissed her plea as playful.'
            ),
            P(
              'Prince Hall & Enslaved Petitioners, Freedom Petition to the Massachusetts General Court (1777)',
              'Abolitionist Petition (Home Front & Revolutionary Ideals)',
              'Examine how enslaved Black Americans invoked the Declaration’s natural-rights language to demand immediate emancipation in the midst of the Revolutionary War.'
            )
          ]
        )
      ]
    ),
    C(
      'The Constitution & the Early Republic (1781 – 1800)',
      "Why did the Articles of Confederation fail, how did compromises shape the U.S. Constitution, and how did the first political parties define America's early domestic and foreign policy?",
      R({
        vocabCheck: [
          'Explain why the Articles of Confederation deliberately created a weak central government, and evaluate its major achievements under the Land Ordinance (1785) and Northwest Ordinance (1787).',
          'How did Shays’ Rebellion expose structural weaknesses in the Articles and motivate calls for the Constitutional Convention (1787)?',
          'Compare how the Great Compromise and the Three-Fifths Compromise resolved disputes over representation and slavery at the Philadelphia convention.',
          'Contrast the core arguments of Federalists and Anti-Federalists during ratification, and explain why the Bill of Rights proved essential to securing approval.',
          'Trace how Alexander Hamilton (financial plan) and Thomas Jefferson clashed over national debt, the Bank of the United States, and constitutional interpretation.',
          'How did George Washington’s response to the Whiskey Rebellion and his Farewell Address define executive authority and early foreign policy?',
          'Explain how the rise of Democratic-Republicans, the XYZ Affair, and the Alien and Sedition Acts intensified partisan conflict under John Adams.'
        ],
        timelineOrder: [
          '1781–1785: The Articles of Confederation take effect (1781), and Congress passes the Land Ordinance (1785) to survey and sell western public lands.',
          '1786–1787: Shays’ Rebellion in western Massachusetts alarms national elites; Congress passes the Northwest Ordinance (1787) while delegates draft a new frame of government at the Constitutional Convention (1787).',
          '1788–1791: Following fierce debate between Federalists and Anti-Federalists, the Constitution is ratified (1788) and the Bill of Rights is adopted (1791).',
          '1794–1796: President George Washington suppresses the Whiskey Rebellion (1794) and warns against permanent foreign alliances and political factions in his Farewell Address (1796).',
          '1797–1798: Under President John Adams, the XYZ Affair sparks an undeclared naval Quasi-War with France, and Federalists pass the Alien and Sedition Acts (1798).'
        ],
        visualAnalysis: [
          'Examine the Constitutional compromises matrix (hist-g11-u2-const-compromise-matrix). How did the Great Compromise and Three-Fifths Compromise balance power between large and small states and between Northern and Southern slaveholding interests?',
          'Inspect the Federalist vs. Democratic-Republican party matrix (hist-g11-u2-party-matrix). How did the two parties’ differing visions of federal power, economic development, and foreign alignment (Britain vs. France) reflect regional and class divisions?'
        ],
        checkUnderstanding: [
          'How did the Northwest Ordinance (1787) establish an orderly path to statehood and ban slavery in the Northwest Territory while simultaneously accelerating conflict with Indigenous nations?',
          'Why did Anti-Federalists fear that a distant national government without a Bill of Rights would reproduce British-style tyranny?',
          'How did Alexander Hamilton’s financial program—assuming state debts, chartering a national bank, and taxing whiskey—promote commercial growth while alienating agrarian Democratic-Republicans?',
          'Why did the Alien and Sedition Acts provoke the Virginia and Kentucky Resolutions, and what constitutional principle did those resolutions assert?'
        ],
        discussion: [
          'In Federalist No. 10, James Madison argued that an "extended republic" would control the dangers of faction, whereas Brutus No. 1 warned that a large republic would become remote and despotic. Whose prediction appears more persuasive in light of the 1790s?',
          'Evaluate the Alien and Sedition Acts (1798) in the context of the XYZ Affair: how should a constitutional republic balance national security fears during a foreign crisis against First Amendment protections for political dissent?'
        ],
        writingPrompt: 'Write a well-structured comparative paragraph contrasting the Federalists and the Democratic-Republicans in the 1790s. Address their differing views on constitutional interpretation, economic policy, federal versus state power, and foreign affairs, using at least four vocabulary terms and specific historical evidence.'
      }),
      [
        S(
          'From the Articles of Confederation to the Constitution',
          [
            'Ratified in 1781, the Articles of Confederation created a loose league of sovereign states with a unicameral Congress lacking the power to tax, regulate interstate commerce, or raise a standing army.',
            'Despite fiscal weakness, Confederation Congress passed the Land Ordinance (1785)—establishing a rectangular survey grid and funding public schools—and the Northwest Ordinance (1787), which outlined equal statehood north of the Ohio River and prohibited slavery there while ignoring Native land claims.',
            'When indebted Massachusetts farmers closed courts during Shays’ Rebellion (1786–1787), national leaders feared social disorder and convened the Constitutional Convention (1787) in Philadelphia, moving beyond revising the Articles to draft a stronger federal system.',
            'Delegates bridged bitter divisions through the Great Compromise (creating a bicameral Congress with proportional House representation and equal state representation in the Senate) and the Three-Fifths Compromise, which counted three-fifths of enslaved people for both representation and taxation while deferring any federal ban on the Atlantic slave trade until 1808.',
            'During ratification, Federalists defended checks and balances and a strong union, while Anti-Federalists warned against centralized power and a distant executive—leading Federalists to promise a Bill of Rights (ratified 1791) protecting individual and state liberties.'
          ],
          [
            ['Articles of Confederation', 'The first U.S. national constitution (1781–1789), establishing a weak central Congress with no power to levy taxes, regulate commerce, or enforce laws directly.'],
            ['Land Ordinance (1785)', 'A Confederation law organizing western lands into six-mile-square townships for orderly sale, reserving one section per township to support public education.'],
            ['Northwest Ordinance (1787)', 'A landmark statute establishing rules for territories north of the Ohio River to achieve equal statehood, guaranteeing civil liberties and banning slavery in the region.'],
            ['Shays’ Rebellion', 'A 1786–1787 armed uprising of indebted western Massachusetts farmers led by Daniel Shays against foreclosures and taxes, highlighting the Articles’ inability to maintain order.'],
            ['Constitutional Convention (1787)', 'The May–September 1787 Philadelphia gathering of state delegates that drafted the U.S. Constitution, establishing federalism and three branches of government.'],
            ['Great Compromise', 'The Philadelphia convention agreement blending the Virginia and New Jersey Plans into a bicameral Congress: population-based House and equal-representation Senate.'],
            ['Three-Fifths Compromise', 'A constitutional bargain counting three-fifths of a state’s enslaved population toward House apportionment and direct taxes, inflating Southern political power.'],
            ['Federalists', 'Supporters of ratifying the U.S. Constitution—including Hamilton, Madison, and Jay—who favored a strong national government capable of regulating commerce and defense.'],
            ['Anti-Federalists', 'Critics of the 1787 Constitution—such as Patrick Henry and George Mason—who feared centralized tyranny and demanded an explicit Bill of Rights.'],
            ['Bill of Rights', 'The first ten amendments to the U.S. Constitution (ratified 1791), safeguarding freedoms of speech, press, religion, due process, and powers reserved to states and the people.']
          ],
          ['hist-g11-u2-const-compromise-matrix'],
          [
            P(
              'James Madison, Federalist No. 10 (1787)',
              'Ratification Essay (Federalist vs. Anti-Federalist Debate)',
              'Analyze Madison’s argument that a large republic with competing interests prevents any single majority faction from tyrannizing minorities.'
            ),
            P(
              'Brutus No. 1 (Attributed to Robert Yates, 1787)',
              'Anti-Federalist Essay (Federalist vs. Anti-Federalist Debate)',
              'Examine Brutus’s warning that the Necessary and Proper Clause and Supremacy Clause would erode state autonomy and concentrate unchecked power in a distant capital.'
            )
          ]
        ),
        S(
          'The Early Republic & Rise of Political Parties',
          [
            'As the nation’s first president, George Washington set enduring precedents—forming a cabinet, asserting executive authority, and using federalized militia to disperse Pennsylvania grain farmers protesting an excise tax during the Whiskey Rebellion (1794).',
            'Treasury Secretary Alexander Hamilton (financial plan) proposed federal assumption of state debts, a protective tariff, and a national bank under a "loose" reading of the Constitution, sparking fierce opposition from Secretary of State Thomas Jefferson and James Madison, who favored a "strict" reading and an agrarian republic.',
            'These disputes over finance, federal power, and the French Revolution crystallized the first party system: Hamilton’s Federalists versus Jefferson and Madison’s Democratic-Republicans.',
            'Before retiring, Washington issued his Farewell Address (1796), warning Americans against entangling permanent foreign alliances and the corrosive spirit of political party faction.',
            'Under Federalist President John Adams, French demands for bribes in the XYZ Affair sparked an undeclared naval Quasi-War, prompting Federalists to pass the Alien and Sedition Acts (1798) to curb immigrants and silence Republican critics—measures denounced as unconstitutional by Jefferson and Madison in the Virginia and Kentucky Resolutions.'
          ],
          [
            ['George Washington', 'The first U.S. president (1789–1797), whose two-term precedent, cabinet system, and neutrality policy shaped executive power in the early republic.'],
            ['Alexander Hamilton (financial plan)', 'The first Treasury Secretary’s program to fund national debt at par, assume state debts, levy an excise tax, and charter a Bank of the United States to build national credit.'],
            ['Thomas Jefferson', 'Washington’s Secretary of State and leader of the Democratic-Republicans, who championed strict constitutional construction, agrarian democracy, and sympathy for the French Revolution.'],
            ['Democratic-Republicans', 'The political party led by Thomas Jefferson and James Madison opposing Hamilton’s financial centralization and favoring states’ rights and small-farmer interests.'],
            ['Whiskey Rebellion', 'A 1794 tax protest by western Pennsylvania farmers against Hamilton’s whiskey excise; Washington’s show of federal force demonstrated the new government’s authority.'],
            ['Farewell Address', 'George Washington’s 1796 public letter advising the nation to avoid permanent foreign alliances and warning against sectionalism and partisan division.'],
            ['John Adams', 'The second U.S. president (1797–1801) and Federalist leader who navigated the Quasi-War with France and signed the controversial Alien and Sedition Acts.'],
            ['XYZ Affair', 'A 1797–1798 diplomatic scandal in which French agents demanded bribes from American envoys, inflaming anti-French sentiment and triggering the naval Quasi-War.'],
            ['Alien and Sedition Acts', 'Four 1798 Federalist laws extending naturalization residency, authorizing deportation of noncitizens, and criminalizing "false, scandalous, and malicious" criticism of the federal government.']
          ],
          ['hist-g11-u2-party-matrix'],
          [
            P(
              'George Washington, Farewell Address (1796)',
              'Presidential Valedictory (National Unity & Constitutional Dissent)',
              'Examine Washington’s counsel on commercial neutrality, avoiding permanent alliances, and preserving national union against partisan and sectional loyalties.'
            ),
            P(
              'Thomas Jefferson & James Madison, Virginia and Kentucky Resolutions (1798)',
              'State Legislative Resolutions (National Unity & Constitutional Dissent)',
              'Analyze how Republican leaders challenged the Alien and Sedition Acts as First Amendment violations and asserted states’ authority to judge federal constitutionality.'
            )
          ]
        )
      ]
    )
  ]
};
