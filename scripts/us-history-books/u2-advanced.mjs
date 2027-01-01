// u2-advanced.mjs — Grade 11 U.S. History [Advanced], Unit 2
// Unit 2: Revolution & the New Nation (1754 – 1800)
// 3 chapters, 6 sections. Rigorous comparative analysis, historiography, and document-based writing.
import { S, C, R, P } from './authoring.mjs';

export default {
  title: 'Unit 2: Revolution & the New Nation',
  summary:
    'An analytical examination of North America from 1754 to 1800: how the Seven Years’ War ended salutary neglect and triggered an imperial crisis; how military campaigns, global diplomacy, and Revolutionary ideals reshaped the lives of Patriots, Loyalists, women, enslaved Black Americans, and Indigenous nations; and how constitutional compromises and partisan conflict defined the early American republic.',
  chapters: [
    C(
      'Imperial Crisis & the Road to Revolution (1754 – 1775)',
      "How did Britain's victory in the Seven Years' War transform its relationship with the colonies and push diverse colonists toward armed resistance?",
      R({
        vocabCheck: [
          'Explain how competition over the Ohio River Valley sparked the French and Indian War (1754–1763) and connected North American frontier skirmishes at Fort Necessity & Fort Duquesne to the global Seven Years’ War (global theater).',
          'Analyze why Benjamin Franklin’s Albany Plan of Union failed in 1754, and how the Treaty of Paris (1763) altered the balance of imperial and Indigenous power east of the Mississippi.',
          'Evaluate how British war debt forced imperial reorganization and the end of salutary neglect (end), shifting British policy from commercial regulation to direct colonial taxation.',
          'Compare the goals of the Proclamation of 1763 with Indigenous resistance in Pontiac’s Rebellion and frontier vigilante violence by the Paxton Boys.',
          'Distinguish between external trade duties under the Sugar Act and internal direct taxation under the Stamp Act, alongside the enforcement mechanisms of the Quartering Act and Townshend Acts.',
          'Explain how the Declaratory Act (1766) and debates over virtual vs. direct representation exposed incompatible British and colonial understandings of parliamentary sovereignty.',
          'Analyze the political arguments in Letters from a Farmer in Pennsylvania (John Dickinson) alongside the constitutional rhetoric of Patrick Henry.',
          'Trace how grassroots mobilization—through Sons & Daughters of Liberty, boycotts/nonimportation, and Committees of Correspondence—transformed elite legal objections into mass resistance.',
          'Assess how the Boston Massacre (1770), the Tea Act, and the Boston Tea Party escalated tensions into the Intolerable (Coercive) Acts.',
          'Explain how the First Continental Congress coordinated an intercolonial response to British coercion prior to the outbreak of armed conflict at Lexington & Concord (1775).'
        ],
        timelineOrder: [
          '1754: Skirmishes involving George Washington at Fort Necessity & Fort Duquesne ignite the French and Indian War (1754–1763) in the Ohio River Valley, while colonial delegates reject the Albany Plan of Union.',
          '1763: The Treaty of Paris (1763) expels France from mainland North America, leaving Britain with massive British war debt; Pontiac’s Rebellion erupts across the Great Lakes, prompting the Crown to issue the Proclamation of 1763.',
          '1764–1766: Ending salutary neglect (end), Parliament enacts the Sugar Act, Stamp Act, and Quartering Act, sparking boycotts/nonimportation and the Stamp Act Congress before repealing the Stamp Act alongside the Declaratory Act (1766).',
          '1767–1770: Parliament passes the Townshend Acts, prompting John Dickinson’s Letters from a Farmer in Pennsylvania and heightened friction in occupied Boston culminating in the Boston Massacre (1770).',
          '1773–1774: After the Tea Act and Boston Tea Party, Parliament imposes the Intolerable (Coercive) Acts, leading twelve colonies to convene the First Continental Congress.',
          'April 1775: British troops marching to seize colonial munitions clash with Massachusetts minutemen at Lexington & Concord (1775), turning political protest into open warfare (causal chain: imperial war debt → direct taxation & coercion → intercolonial organization → armed conflict).'
        ],
        visualAnalysis: [
          'Examine the 1763 North American territorial map (hist-g11-u2-1763-border-map): Trace how the Treaty of Paris (1763) transferred French territories to Britain and Spain, and analyze why the Proclamation of 1763 line along the Appalachian crest alienated land-hungry settlers and speculators while attempting to stabilize relations with Indigenous nations.',
          'Analyze the Unit 2 chronology (hist-g11-u2-timeline) from 1754 to 1775: Identify the pattern of imperial action and colonial reaction from the Stamp Act to the Intolerable (Coercive) Acts, and explain why each cycle of repeal and reassertion narrowed the space for constitutional compromise.'
        ],
        sourceAnalysis: [
          'Compare the royal Proclamation of 1763 boundary decree with Indigenous resistance speeches attributed to Pontiac’s coalition: How did British officials frame the Appalachian boundary as an instrument of imperial order, whereas Native leaders viewed British expansion and trade policies as an existential threat to Indigenous sovereignty?',
          'Compare Paul Revere’s 1770 engraving of the Boston Massacre with John Adams’s courtroom defense of the British soldiers (and the 1774 British political cartoon “The Bostonians in Distress”): How do visual propaganda, legal testimony, and imperial satire construct competing narratives of colonial victimhood versus mob disorder?'
        ],
        checkUnderstanding: [
          'Explain why the Seven Years’ War (global theater) left Britain simultaneously more dominant territorially and more vulnerable financially and diplomatically in North America.',
          'Analyze the ideological divide over virtual vs. direct representation: why did British ministers insist colonists were represented like unfranchised English cities, while colonial assemblies insisted only locally elected legislatures could levy taxes?',
          'Evaluate the role of women and ordinary artisans in the resistance movement through the Sons & Daughters of Liberty and boycotts/nonimportation agreements.',
          'Assess how the Intolerable (Coercive) Acts unintentionally unified colonies outside New England behind Massachusetts through Committees of Correspondence and the First Continental Congress.'
        ],
        discussion: [
          'Structured Debate 1 — Imperial Reform vs. Colonial Autonomy: From the perspective of British taxpayers and ministers burdened by British war debt, was imperial reorganization after 1763 a reasonable demand that colonies help pay for their own defense, or an unconstitutional violation of colonial charters?',
          'Structured Debate 2 — Propaganda, Law, and Crowd Action: Compare the persuasive power of Paul Revere’s Boston Massacre engraving, John Adams’s defense of the rule of law, and the violent tactics of the Paxton Boys and Sons of Liberty. When does political resistance cross from constitutional protest into coercion?'
        ],
        writingPrompt:
          'MINI-DBQ / LEQ SHORT ESSAY (1754 – 1775): Evaluate the extent to which Britain’s victory in the Seven Years’ War ended salutary neglect and reshaped imperial-colonial relations between 1754 and 1775. Develop a historically defensible thesis that accounts for imperial fiscal pressures, colonial constitutional arguments, and Indigenous and frontier dynamics, supporting your argument with specific historical evidence and primary source perspectives (such as the Proclamation of 1763, Pontiac’s speeches, Revere’s engraving, or John Adams’s defense).'
      }),
      [
        S(
          'The French and Indian War & Aftermath',
          [
            'Competing British, French, and Haudenosaunee claims to the strategic Ohio River Valley erupted into violence in 1754 when Virginia militia under George Washington clashed with French forces around Fort Necessity & Fort Duquesne, igniting the French and Indian War (1754–1763).',
            'While colonial delegates rejected Benjamin Franklin’s Albany Plan of Union in 1754 out of jealousy over local legislative authority, the conflict widened into the Seven Years’ War (global theater), pitting Britain and Prussia against France, Spain, and Austria across North America, Europe, the Caribbean, and India.',
            'Under the Treaty of Paris (1763), France ceded Canada and all claims east of the Mississippi River to Britain (and Louisiana to Spain), eliminating the French counterweight that Indigenous nations had long used to preserve diplomatic leverage.',
            'Seeking to restore trade autonomy and halt settler encroachment, an intertribal coalition launched Pontiac’s Rebellion (1763), prompting London to issue the Proclamation of 1763 forbidding colonial settlement west of the Appalachians—a policy defied by land speculators and frontier vigilantes like the Paxton Boys.',
            'Victory left Britain with staggering British war debt and vast new territories to garrison, leading ministers to end salutary neglect (end) and pursue imperial reorganization through stricter customs enforcement, permanent troops, and direct colonial revenue.'
          ],
          [
            ['French and Indian War (1754–1763)', 'The North American conflict between Great Britain and France (each allied with various Indigenous nations) over control of the Ohio River Valley and continental supremacy.'],
            ['Ohio River Valley', 'Fertile, strategically vital watershed west of the Appalachians contested by French fur traders, British land speculators, and Indigenous nations including the Shawnee, Delaware, and Haudenosaunee.'],
            ['George Washington', 'Young Virginia militia officer whose 1754 expedition to the Ohio country helped trigger the French and Indian War and who later commanded the Continental Army and served as the first U.S. president.'],
            ['Treaty of Paris (1763)', 'Peace settlement ending the Seven Years’ War in which France ceded mainland North America east of the Mississippi to Britain and New Orleans/Louisiana to Spain.'],
            ['Proclamation of 1763', 'Royal decree prohibiting Anglo-American colonists from settling west of the Appalachian Mountains in an effort to prevent costly frontier wars with Indigenous nations.'],
            ["Pontiac's Rebellion", '1763–1766 pan-Indigenous armed uprising led by Odawa leader Pontiac and inspired by Neolin’s spiritual revival, capturing multiple British forts across the Great Lakes and Ohio Valley.'],
            ['salutary neglect (end)', 'The decisive post-1763 shift in British imperial policy from lax enforcement of trade laws to active parliamentary taxation, customs policing, and administrative oversight.'],
            ['Fort Necessity & Fort Duquesne', 'Adjacent 1754 fortifications at the forks of the Ohio (modern Pittsburgh) where George Washington’s defeat at Fort Necessity by French forces from Fort Duquesne opened the war.'],
            ['Albany Plan of Union', '1754 proposal drafted by Benjamin Franklin to create an intercolonial council for defense and Indigenous diplomacy; rejected by colonial assemblies and the Crown.'],
            ["Seven Years' War (global theater)", 'The wider global war (1756–1763) fought across North America, Europe, the West Indies, West Africa, and South Asia that strained British finances to the breaking point.'],
            ['British war debt', 'The roughly £130 million national debt accumulated by Great Britain during the Seven Years’ War, which Parliament sought to offset by taxing the American colonies.'],
            ['Paxton Boys', 'Armed frontier vigilantes in western Pennsylvania who massacred peaceful Conestoga Indigenous people in 1763 and marched on Philadelphia demanding greater frontier protection.'],
            ['imperial reorganization', 'Post-1763 British administrative, military, and fiscal reforms designed to centralize control over North American territories, regulate western trade, and raise colonial revenue.']
          ],
          ['hist-g11-u2-1763-border-map'],
          [
            P(
              'King George III, The Royal Proclamation of 1763 (October 7, 1763)',
              'Imperial Boundary Decree',
              'Issued after Pontiac’s Rebellion, the decree reserves lands west of the Appalachians as Indigenous hunting grounds under Crown protection. Consider how this measure aimed to stabilize the frontier for Britain while frustrating both colonial settlers and land-speculating elites.'
            ),
            P(
              'Pontiac & Neolin’s Resistance Speeches (1763, recorded in colonial accounts)',
              'Indigenous Diplomatic & Spiritual Address',
              'Drawing on the Delaware prophet Neolin’s call to reject European dependency, Pontiac urges Great Lakes nations to unite against British occupation and restore Indigenous land and trade autonomy. Compare his view of sovereignty with British assumptions in the Proclamation of 1763.'
            )
          ]
        ),
        S(
          'Taxation, Protest & the Continental Congresses',
          [
            'To service war debt, Parliament passed the Sugar Act (1764), Stamp Act (1765), and Quartering Act (1765), provoking fierce colonial opposition because internal taxes levied without local consent violated colonial assemblies’ traditional power of the purse.',
            'While British ministers defended parliamentary authority through virtual vs. direct representation and reaffirmed total legislative supremacy in the Declaratory Act (1766), colonial thinkers such as Patrick Henry and John Dickinson—in Letters from a Farmer in Pennsylvania (John Dickinson)—articulated constitutional limits on Parliament’s taxing power.',
            'Resistance moved from petitions to coordinated economic and street pressure: Sons & Daughters of Liberty organized boycotts/nonimportation, homespun textile production, and intimidation of stamp collectors, while Committees of Correspondence linked towns across colonies.',
            'Following renewed duties under the Townshend Acts (1767) and the deployment of British regulars to Boston, escalating street confrontations culminated in the Boston Massacre (1770), where five colonists died and John Adams defended the soldiers in court to uphold legal impartiality.',
            'After Parliament’s Tea Act (1773) sparked the Boston Tea Party, Britain retaliated with the Intolerable (Coercive) Acts (1774) closing Boston Harbor and suspending Massachusetts self-rule—prompting twelve colonies to convene the First Continental Congress before fighting broke out at Lexington & Concord (1775).'
          ],
          [
            ['Sugar Act', '1764 British law lowering the duty on foreign molasses while strictly enforcing customs collection and trying smugglers in juryless vice-admiralty courts.'],
            ['Stamp Act', '1765 direct internal tax requiring stamped paper for newspapers, legal documents, and playing cards, triggering unified colonial protests and the Stamp Act Congress.'],
            ['Quartering Act', '1765 parliamentary measure requiring colonial assemblies to house and supply British troops stationed in North America.'],
            ['Townshend Acts', '1767 series of external import duties on glass, lead, paint, paper, and tea, whose revenue paid royal governors and judges independent of colonial assemblies.'],
            ['Boston Massacre', 'March 5, 1770 confrontation in which British soldiers fired into a taunting Boston crowd, killing five colonists including Crispus Attucks, and becoming a potent Patriot propaganda symbol.'],
            ['Tea Act', '1773 law granting the struggling British East India Company a monopoly on direct colonial tea sales, lowering prices while retaining the Townshend tea tax.'],
            ['Boston Tea Party', 'December 16, 1773 protest in which Sons of Liberty disguised as Mohawks dumped 342 chests of East India Company tea into Boston Harbor.'],
            ['Intolerable (Coercive) Acts', '1774 punitive British laws closing Boston Harbor, altering the Massachusetts charter, expanding quartering, and moving royal trials—called “Intolerable” by colonists.'],
            ['First Continental Congress', '1774 assembly of delegates from twelve colonies in Philadelphia that adopted the Declaration of Rights, organized a continental boycott (the Association), and prepared militias.'],
            ['Declaratory Act (1766)', 'Parliamentary statute accompanying the repeal of the Stamp Act that asserted Britain’s absolute authority to legislate for the colonies “in all cases whatsoever.”'],
            ['Letters from a Farmer in Pennsylvania (John Dickinson)', '1767–1768 widely read essays arguing that while Parliament could regulate imperial trade, taxes levied solely to raise revenue without colonial consent were unconstitutional.'],
            ['virtual vs. direct representation', 'Competing constitutional doctrines: British officials claimed Parliament represented all subjects “virtually,” whereas colonists insisted valid taxation required directly elected local representatives.'],
            ['Sons & Daughters of Liberty', 'Patriot grassroots networks that enforced boycotts, organized public demonstrations, intimidated royal officials, and produced homespun goods to replace British imports.'],
            ['Committees of Correspondence', 'Intercolonial communication networks initiated by Samuel Adams in 1772 to share intelligence, coordinate resistance, and build unified political action.'],
            ['boycotts/nonimportation', 'Coordinated colonial refusals to purchase or import British manufactured goods, leveraging colonial consumer power to pressure British merchants and Parliament.'],
            ['Patrick Henry', 'Virginia orator and legislator whose 1765 Virginia Resolves and 1775 “Give me liberty, or give me death!” speech galvanized resistance to British rule.'],
            ['Lexington & Concord (1775)', 'April 19, 1775 opening military engagements of the Revolutionary War in Massachusetts, as British troops clashed with colonial minutemen while marching to seize munitions.']
          ],
          [],
          [
            P(
              'Paul Revere, “The Bloody Massacre Perpetrated in King Street” (1770) vs. “The Bostonians in Distress” (British Cartoon, 1774)',
              'Visual Propaganda & Political Satire',
              'Revere’s engraving portrays disciplined British redcoats firing on unarmed civilians, omitting the crowd’s snowballs and clubs; conversely, the 1774 British cartoon depicts Bostonians caged in a tree after the Coercive Acts. Compare how Patriot and British artists used selective imagery to sway transatlantic public opinion.'
            ),
            P(
              'John Adams, Courtroom Defense of Captain Preston and the British Soldiers (1770)',
              'Legal Argument & Trial Transcript',
              'Though a committed Patriot, Adams risked his reputation to defend the soldiers charged in the Boston Massacre, arguing that “facts are stubborn things” and that British troops faced a threatening mob. Examine how his defense balanced colonial liberty with the rule of law.'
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
          'Trace the shift at the Second Continental Congress from the conciliatory Olive Branch Petition to the philosophical justification of natural rights in the Declaration of Independence (1776).',
          'Explain how Thomas Paine’s Common Sense (Thomas Paine) and The Crisis (Thomas Paine) mobilized ordinary colonists and sustained Continental morale during early defeats.',
          'Contrast the strategic motivations and social divisions between Loyalists vs. Patriots across regions and classes.',
          'Analyze how early Northern campaigns—Fort Ticonderoga, Bunker Hill, and the Invasion of Quebec—tested Continental logistics before the setbacks at the Battle of Long Island (NY) and Brandywine & Germantown.',
          'Evaluate why Washington’s counteroffensives at Trenton & Princeton and endurance at Valley Forge preserved the Continental Army until the decisive turning point at the Battle of Saratoga (1777) secured the Franco-American Alliance (1778).',
          'Explain how Nathanael Greene’s war of attrition against Lord Cornwallis at Battle of Kings Mountain, Cowpens, and Guilford Courthouse wore down British forces in the South.',
          'Analyze how French naval supremacy at the Battle of the Capes (naval blockade), combined with Marquis de Lafayette and American land forces, trapped Cornwallis at the Battle of Yorktown (1781) and led to the Treaty of Paris (1783).',
          'Assess the western and Gulf theaters, including George Rogers Clark (Western frontier), Spanish campaigns (Mobile/Pensacola), and the devastating Iroquois split & frontier war.',
          'Compare how Lord Dunmore’s Proclamation and Revolutionary natural-rights rhetoric created competing paths to freedom for enslaved Black Americans.',
          'Evaluate the impact of the Revolution on women’s legal and civic status through the ideology of republican motherhood and the advocacy of Judith Sargent Murray.'
        ],
        timelineOrder: [
          '1775: The Second Continental Congress assumes war leadership after Bunker Hill and Fort Ticonderoga, sending the Olive Branch Petition to George III while launching the Invasion of Quebec.',
          '1776: Thomas Paine publishes Common Sense (Thomas Paine) and The Crisis (Thomas Paine); Congress adopts the Declaration of Independence (1776), even as British forces inflict heavy losses at the Battle of Long Island (NY) before Washington strikes back at Trenton & Princeton.',
          '1777–1778: Despite defeats at Brandywine & Germantown and a brutal winter at Valley Forge, the American victory at the Battle of Saratoga (1777) convinces France to sign the Franco-American Alliance (1778).',
          '1778–1780: Fighting widens across the West and South—from George Rogers Clark (Western frontier) and the Iroquois split & frontier war to Spanish campaigns (Mobile/Pensacola) and Patriot victories at Battle of Kings Mountain.',
          'January–March 1781: Nathanael Greene and Daniel Morgan exhaust Lord Cornwallis’s army at Cowpens and Guilford Courthouse, forcing Cornwallis toward Virginia.',
          'October 1781 – 1783: French warships win the Battle of the Capes (naval blockade), enabling Washington and Marquis de Lafayette to force Cornwallis’s surrender at the Battle of Yorktown (1781), culminating in American independence under the Treaty of Paris (1783) (causal chain: ideological mobilization → Saratoga & French alliance → southern attrition & naval blockade → independence).'
        ],
        visualAnalysis: [
          'Examine the Northern and Mid-Atlantic campaign map (hist-g11-u2-rev-north-map): Trace Washington’s retreats after the Battle of Long Island (NY) and Brandywine & Germantown alongside the strategic Hudson River corridor that led to Burgoyne’s defeat at the Battle of Saratoga (1777). Why was controlling the Hudson Valley central to British strategy?',
          'Analyze the Southern and Western theaters map (hist-g11-u2-rev-south-west-map): Identify how Nathanael Greene’s mobile campaign across Cowpens and Guilford Courthouse, Spanish campaigns (Mobile/Pensacola), and George Rogers Clark’s western expeditions stretched British logistics thin before converging at the Battle of Yorktown (1781).'
        ],
        sourceAnalysis: [
          'Compare Thomas Paine’s Common Sense (1776) with a Loyalist rebuttal (such as Charles Inglis’s defense of the British Empire): How did Paine dismantle hereditary monarchy and urge immediate independence, while Loyalists warned that severing imperial ties would unleash anarchy, economic ruin, and civil war?',
          'Pair Abigail Adams’s “Remember the Ladies” letter (1776) with 1777–1779 petitions from enslaved Black Americans to New England legislatures: How did both women and enslaved people invoke the Revolution’s own language of natural rights and resistance to tyranny to expose the limits of male Patriot liberty?'
        ],
        checkUnderstanding: [
          'Why was the Battle of Saratoga (1777) more decisive diplomatically than militarily, and how did the Franco-American Alliance (1778) and Spanish campaigns (Mobile/Pensacola) transform a colonial rebellion into a global war?',
          'Analyze how the Iroquois split & frontier war shattered the centuries-old Haudenosaunee Confederacy and why the Treaty of Paris (1783) betrayed Indigenous allies by ceding their homelands without Indigenous representation.',
          'Compare the experiences of enslaved people who sought freedom through British lines (following Lord Dunmore’s Proclamation) with those who served in Patriot militias or petitioned state courts for emancipation.',
          'Evaluate whether republican motherhood expanded women’s civic influence or reinforced domestic boundaries, using Judith Sargent Murray’s arguments for female intellectual equality.'
        ],
        discussion: [
          'Structured Debate 1 — Whose Revolution?: Weigh the outcomes of 1783 for Patriots, Loyalists, enslaved Black Americans, women, and Native nations. For which groups did the Treaty of Paris (1783) represent liberation, and for which did it mean displacement or continued subordination?',
          'Structured Debate 2 — Strategy of Attrition vs. Decisive Battle: Why did Washington and Nathanael Greene’s willingness to retreat, preserve an army in being (as at Valley Forge and Guilford Courthouse), and rely on French naval power at the Battle of the Capes ultimately defeat Britain’s superior professional army?'
        ],
        writingPrompt:
          'MINI-DBQ / LEQ SHORT ESSAY (1775 – 1783): Evaluate the extent to which diplomacy, multi-theater warfare, and Revolutionary ideals reshaped American independence and social hierarchies between 1775 and 1783. Develop a thesis addressing military/diplomatic turning points (such as Saratoga, the Franco-American Alliance, and Yorktown) alongside the varied experiences of Patriots, Loyalists, women, enslaved people, and Native nations, citing primary source evidence (such as Common Sense, Loyalist critiques, Abigail Adams, or enslaved petitioners).'
      }),
      [
        S(
          'Independence & the Northern/Mid-Atlantic Campaigns',
          [
            'Following the clash at Lexington and Concord, the Second Continental Congress assumed wartime governance—seizing artillery at Fort Ticonderoga, fighting the bloody Battle of Bunker Hill, and sending the Olive Branch Petition to King George III even as a failed Invasion of Quebec sought to secure the northern flank.',
            'Public opinion shifted decisively toward independence in 1776 after Thomas Paine’s Common Sense (Thomas Paine) attacked monarchy in plain language, culminating in Thomas Jefferson’s Declaration of Independence (1776) grounded in Lockean natural rights and popular sovereignty.',
            'Colonial society fractured into Patriots, neutralists, and Loyalists—with Loyalists vs. Patriots divided along regional, religious, and economic lines, leading to property confiscations, civil strife, and the post-war exile of tens of thousands of Loyalists.',
            'Militarily, 1776–1777 tested Continental survival: British forces routed Washington at the Battle of Long Island (NY) and captured Philadelphia after Brandywine & Germantown, forcing Washington to rally morale with The Crisis (Thomas Paine), daring winter strikes at Trenton & Princeton, and disciplined endurance at Valley Forge.',
            'The strategic turning point arrived at the Battle of Saratoga (1777), where the surrender of General John Burgoyne’s army convinced France to sign the Franco-American Alliance (1778), supplying the troops, loans, and naval power essential to American victory.'
          ],
          [
            ['Second Continental Congress', 'Intercolonial governing body (1775–1781) that organized the Continental Army under George Washington, issued paper currency, and adopted the Declaration of Independence.'],
            ['Common Sense (Thomas Paine)', 'Best-selling January 1776 pamphlet by Thomas Paine that denounced King George III, ridiculed hereditary monarchy, and urged immediate colonial independence.'],
            ['Declaration of Independence (1776)', 'July 4, 1776 manifesto drafted primarily by Thomas Jefferson asserting that all men possess unalienable rights and that governments derive legitimacy from the consent of the governed.'],
            ['Bunker Hill', 'June 1775 battle near Boston in which British forces dislodged entrenched Patriot militia only after suffering over 1,000 casualties, proving colonists could stand against regulars.'],
            ['Battle of Long Island (NY)', 'August 1776 British amphibious victory by General William Howe that forced Washington’s army into a desperate retreat across New Jersey.'],
            ['Trenton & Princeton', 'December 1776 – January 1777 surprise Continental victories won by Washington after crossing the icy Delaware River, reviving Patriot morale and enlistments.'],
            ['Valley Forge', '1777–1778 Pennsylvania winter encampment where disease and supply shortages killed thousands, yet Baron von Steuben drilled the Continental Army into a disciplined fighting force.'],
            ['Battle of Saratoga (1777)', 'October 1777 Patriot victory in upstate New York forcing General Burgoyne’s surrender and persuading France to enter the war as an American ally.'],
            ['The Crisis (Thomas Paine)', 'Series of wartime pamphlets beginning in December 1776 (“These are the times that try men’s souls”) read to Washington’s troops to sustain resolve during bleak retreats.'],
            ['Olive Branch Petition', 'July 1775 final appeal by the Second Continental Congress professing loyalty to King George III and seeking reconciliation; rejected by the Crown.'],
            ['natural rights', 'Enlightenment principle articulated in the Declaration of Independence that individuals possess inherent rights to life, liberty, and the pursuit of happiness independent of government grants.'],
            ['Loyalists vs. Patriots', 'Wartime political divide between Patriots (who backed independence) and Loyalists/Tories (roughly one-fifth of colonists who remained loyal to the Crown out of principle, economic interest, or fear of disorder).'],
            ['Fort Ticonderoga', 'Strategic Lake Champlain fortress captured in May 1775 by Ethan Allen and Benedict Arnold, whose cannons were hauled to Boston to force British evacuation.'],
            ['Invasion of Quebec', 'Late 1775 American expedition led by Richard Montgomery and Benedict Arnold attempting to bring French-speaking Canada into the rebellion; ended in defeat.'],
            ['Brandywine & Germantown', 'Autumn 1777 battles in Pennsylvania in which British General Howe defeated Washington and occupied the Patriot capital of Philadelphia.'],
            ['Franco-American Alliance (1778)', 'Formal 1778 military and commercial treaty negotiated by Benjamin Franklin in which France recognized U.S. independence and pledged troops, funds, and naval fleets.']
          ],
          ['hist-g11-u2-rev-north-map'],
          [
            P(
              'Thomas Paine, *Common Sense* (January 1776)',
              'Revolutionary Pamphlet',
              'Paine argues that an island cannot perpetually govern a continent and condemns monarchy as an unnatural usurpation. Notice how his accessible, biblical-inflected prose aimed to persuade ordinary farmers and artisans, not just legal elites.'
            ),
            P(
              'Charles Inglis, *The True Interest of America Impartially Stated* (1776, Loyalist Critique)',
              'Loyalist Counter-Pamphlet',
              'An Anglican clergyman in New York, Inglis warns that independence will destroy colonial trade, invite European wars, and replace constitutional order with mob rule. Compare his Loyalist defense of imperial stability with Paine’s radical break.'
            )
          ]
        ),
        S(
          'The Southern & Western Theaters, Yorktown & Home Front',
          [
            'After stalling in the North, Britain shifted to a Southern strategy under Lord Cornwallis, initially capturing Savannah and Charleston—yet Patriot militia and Continental forces under Nathanael Greene bled Cornwallis through partisan warfare and key battles at Battle of Kings Mountain, Cowpens, and Guilford Courthouse.',
            'Globalized allied pressure proved decisive: Spain’s entry drove British garrisons from the Gulf Coast through Spanish campaigns (Mobile/Pensacola), while French Admiral de Grasse’s victory at the Battle of the Capes (naval blockade) cut off Cornwallis’s sea escape, enabling Washington and Marquis de Lafayette to force surrender at the Battle of Yorktown (1781).',
            'On the western frontier, George Rogers Clark (Western frontier) captured British outposts in the Illinois country, while the Iroquois split & frontier war pitted British-allied Mohawk, Seneca, Cayuga, and Onondaga warriors against Patriot-allied Oneida and Tuscarora—ending with the Treaty of Paris (1783) ceding Indigenous lands west to the Mississippi without Native consent.',
            'For enslaved Black Americans, the war offered perilous openings: thousands fled to British lines after Lord Dunmore’s Proclamation (1775) promised freedom to rebels’ enslaved workers, while others fought for the Patriot cause or filed freedom suits that catalyzed gradual emancipation in Northern states.',
            'Women sustained farms, boycotts, and army camps—and while coverture laws persisted, thinkers like Abigail Adams and Judith Sargent Murray championed female education and equality under the emerging ideal of republican motherhood.'
          ],
          [
            ['Battle of Kings Mountain', 'October 1780 victory in South Carolina by Patriot frontier riflemen over a Loyalist force, halting Cornwallis’s advance into North Carolina.'],
            ['Cowpens', 'January 1781 tactical masterpiece in South Carolina in which General Daniel Morgan used a double envelopment to shatter Banastre Tarleton’s British legion.'],
            ['Guilford Courthouse', 'March 1781 Pyrrhic British victory in North Carolina where Nathanael Greene’s forces inflicted crippling casualties on Cornwallis, forcing him to retreat toward Virginia.'],
            ['Battle of Yorktown (1781)', 'October 1781 decisive siege in Virginia in which Washington, Rochambeau, Marquis de Lafayette, and the French fleet trapped Lord Cornwallis, ending major British combat operations.'],
            ['Treaty of Paris (1783)', '1783 peace treaty recognizing United States independence, setting borders from the Atlantic to the Mississippi River, and promising Loyalist restitution while ignoring Indigenous land rights.'],
            ['Lord Cornwallis', 'British commander of Southern forces whose aggressive pursuit of Nathanael Greene ended in his trapped surrender at Yorktown in 1781.'],
            ['Nathanael Greene', 'Quaker-born Continental general whose disciplined strategy of retreat, supply disruption, and attrition wore down British control across the Carolinas.'],
            ['Marquis de Lafayette', 'French aristocrat and Continental major general who fought at Brandywine and Yorktown and helped secure critical French military and financial support.'],
            ['Battle of the Capes (naval blockade)', 'September 1781 naval engagement off Chesapeake Bay in which the French fleet repelled the British navy, sealing Cornwallis’s isolation at Yorktown.'],
            ['George Rogers Clark (Western frontier)', 'Virginia militia commander whose 1778–1779 raids captured Kaskaskia and Vincennes, strengthening U.S. claims to the Northwest Territory.'],
            ['Iroquois split & frontier war', 'The shattering of the Six Nations’ consensus as Mohawk, Seneca, Cayuga, and Onondaga backed Britain while Oneida and Tuscarora backed the U.S., triggering devastating frontier raids and the 1779 Sullivan Expedition.'],
            ['Spanish campaigns (Mobile/Pensacola)', '1780–1781 military offensives led by Louisiana Governor Bernardo de Gálvez that captured British West Florida, diverting British troops and ships from the American coast.'],
            ["Lord Dunmore's Proclamation", '1775 decree by Virginia’s royal governor offering freedom to enslaved people (and indentured servants) of Patriot masters who joined the British army.'],
            ['republican motherhood', 'Post-Revolutionary ideal holding that women served the republic primarily by educating virtuous, civic-minded sons, justifying expanded female schooling without granting political suffrage.'],
            ['Judith Sargent Murray', 'Early American essayist (“On the Equality of the Sexes,” 1790) who argued that women possessed equal intellectual capacity to men and deserved equal educational opportunities.']
          ],
          ['hist-g11-u2-rev-south-west-map'],
          [
            P(
              'Abigail Adams, “Remember the Ladies” Letter to John Adams (March 31, 1776)',
              'Private Political Correspondence',
              'Writing as the Continental Congress debates independence, Abigail Adams urges her husband to limit husbands’ unlimited legal power under coverture, warning that women will not obey laws in which they have no voice. Note how she adapts Patriot anti-tyranny rhetoric to gender hierarchy.'
            ),
            P(
              'Prince Hall & Enslaved Black Petitioners, Freedom Petition to the Massachusetts General Court (1777)',
              'Abolitionist Legislative Petition',
              'Invoking the exact natural-rights principles used by white Patriots against Britain, enslaved Black petitioners ask lawmakers to abolish slavery in Massachusetts so they too may enjoy “a natural and unalienable right to that freedom” promised by the Revolution.'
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
          'Diagnose the structural weaknesses of the Articles of Confederation alongside its western policy achievements in the Land Ordinance (1785) and Northwest Ordinance (1787).',
          'Explain how economic depression and agrarian debt sparked Shays’ Rebellion, convincing nationalists to convene the Constitutional Convention (1787).',
          'Compare the Virginia vs. New Jersey Plans and explain how the Great Compromise and Electoral College balanced large-state, small-state, and elite interests.',
          'Analyze how the Three-Fifths Compromise and the fugitive slave clause embedded protections for chattel slavery within the constitutional framework.',
          'Explain how separation of powers and checks and balances—defended in Federalist No. 10 & No. 51—aimed to prevent both majority tyranny and executive despotism.',
          'Contrast the ratification arguments of Federalists and Anti-Federalists (notably Brutus No. 1), and explain how the promise of a Bill of Rights secured ratification.',
          'Compare Alexander Hamilton (financial plan)—including the Assumption Plan and National Bank (loose vs. strict construction)—with Thomas Jefferson’s agrarian constitutionalism.',
          'Analyze how the Whiskey Rebellion tested federal enforcement authority while the Treaty of Greenville (1795) reshaped Indigenous-U.S. relations in the Northwest.',
          'Evaluate Washington’s Neutrality Proclamation, the French Revolution debate, Jay’s & Pinckney’s Treaties, and the Farewell Address as foundations of early U.S. foreign policy.',
          'Trace how the XYZ Affair, Alien and Sedition Acts, and Virginia & Kentucky Resolutions culminated in the Election of 1800 (“Revolution of 1800”), while Gabriel’s Rebellion (1800) exposed the contradiction of slavery in a republic.'
        ],
        timelineOrder: [
          '1754–1776: The Seven Years’ War ends salutary neglect, sparking an imperial crisis that culminates in the Declaration of Independence (1776).',
          '1781–1787: Under the Articles of Confederation, Congress passes the Land Ordinance (1785) and Northwest Ordinance (1787), but Shays’ Rebellion exposes federal fiscal and military weakness, prompting the Constitutional Convention (1787).',
          '1787–1791: Delegates forge the Great Compromise, Three-Fifths Compromise, and fugitive slave clause; after intense debate between Federalist No. 10 & No. 51 and Brutus No. 1, states ratify the Constitution and add the Bill of Rights (1791).',
          '1790–1794: Treasury Secretary Alexander Hamilton (financial plan) enacts the Assumption Plan and National Bank (loose vs. strict construction), sparking partisan opposition from Thomas Jefferson’s Democratic-Republicans while Washington crushes the Whiskey Rebellion (1794).',
          '1793–1796: Amid the French Revolution debate, Washington issues the Neutrality Proclamation, signs Jay’s & Pinckney’s Treaties alongside the Treaty of Greenville (1795), and warns against parties and permanent alliances in his Farewell Address (1796).',
          '1798: Under John Adams, the XYZ Affair leads Federalists to pass the Alien and Sedition Acts, prompting Jefferson and Madison to draft the Virginia & Kentucky Resolutions.',
          '1800: Thomas Jefferson defeats Adams in the peaceful transfer of power known as the Election of 1800 (“Revolution of 1800”), the same year Gabriel’s Rebellion (1800) in Virginia challenges the survival of slavery in the new republic (causal chain: Articles’ weakness → constitutional compromises → Hamiltonian finance & foreign crises → partisan realignment).'
        ],
        visualAnalysis: [
          'Examine the Constitutional Compromises matrix (hist-g11-u2-const-compromise-matrix): Compare the Virginia vs. New Jersey Plans, the Great Compromise, the Three-Fifths Compromise, the fugitive slave clause, and the Electoral College. How did each compromise distribute power among populous states, small states, and slaveholding elites?',
          'Analyze the First Party System matrix (hist-g11-u2-party-matrix) alongside the Unit 2 chronology (hist-g11-u2-timeline): Contrast Federalists and Democratic-Republicans across constitutional interpretation, economic vision, foreign alignment (Britain vs. France), and regional voter bases from 1790 to 1800.'
        ],
        sourceAnalysis: [
          'Compare James Madison’s Federalist No. 10 with the Anti-Federalist essay Brutus No. 1: Why did Madison argue that an “extended republic” would control the tyranny of factions, whereas Brutus warned that a vast centralized republic with broad taxing and “necessary and proper” powers would destroy local self-government and individual liberty?',
          'Compare George Washington’s Farewell Address (1796) with the Virginia & Kentucky Resolutions (1798): How did Washington warn against partisan polarization and entangling foreign alliances, whereas Jefferson and Madison argued that states must interpose or nullify unconstitutional federal laws like the Alien and Sedition Acts?'
        ],
        checkUnderstanding: [
          'Why did the Northwest Ordinance (1787) simultaneously establish an egalitarian path to statehood, ban slavery north of the Ohio River, and accelerate Indigenous dispossession leading to the Treaty of Greenville (1795)?',
          'Analyze the constitutional debate over the National Bank (loose vs. strict construction): how did Hamilton’s reliance on the Necessary and Proper Clause conflict with Jefferson’s Tenth Amendment interpretation?',
          'Evaluate how the French Revolution debate, Neutrality Proclamation, and Jay’s & Pinckney’s Treaties deepened partisan divisions between Federalists and Democratic-Republicans.',
          'Assess the significance of both the Election of 1800 (“Revolution of 1800”) and Gabriel’s Rebellion (1800): why is 1800 celebrated as a triumph of peaceful democratic transition yet haunted by the suppression of enslaved Virginians seeking liberty?'
        ],
        discussion: [
          'Structured Debate 1 — A Pro-Slavery or Anti-Slavery Constitution?: Did the compromises at Philadelphia—specifically the Three-Fifths Compromise, the fugitive slave clause, and the 20-year slave trade protection—create a “covenant with death” protecting slavery, or a pragmatic framework containing mechanisms for eventual abolition?',
          'Structured Debate 2 — Security vs. Dissent in 1798: Were the Alien and Sedition Acts a legitimate wartime measure during the Quasi-War after the XYZ Affair, or an unconstitutional assault on the First Amendment that justified the state-rights arguments of the Virginia & Kentucky Resolutions?'
        ],
        writingPrompt:
          'MINI-DBQ / LEQ SHORT ESSAY (1754 – 1800): Evaluate how war debt, international diplomacy, and competing visions of liberty shaped the political and social development of the United States from 1754 to 1800. Develop a historically defensible thesis tracing continuity and change across the imperial crisis, the Revolutionary War, the Constitutional Convention, and the First Party System, supporting your argument with specific historical evidence and primary sources (such as Federalist No. 10, Brutus No. 1, Washington’s Farewell Address, or the Virginia & Kentucky Resolutions).'
      }),
      [
        S(
          'From the Articles of Confederation to the Constitution',
          [
            'Ratified in 1781, the Articles of Confederation created a decentralized confederation lacking an independent executive, national judiciary, or power to tax—yet it successfully organized western lands through the Land Ordinance (1785) and the Northwest Ordinance (1787), which banned slavery in the Northwest Territory and outlined equal statehood.',
            'Postwar debt, British trade restrictions, and armed agrarian protest in Massachusetts during Shays’ Rebellion (1786–1787) convinced nationalist leaders that the Articles could not preserve domestic order or national credit, prompting the Constitutional Convention (1787) in Philadelphia.',
            'Delegates reconciled competing Virginia vs. New Jersey Plans through the Great Compromise (creating a bicameral Congress) and designed the Electoral College, separation of powers, and checks and balances to prevent concentrated authority.',
            'To secure Southern support, the convention embedded slavery into the federal charter via the Three-Fifths Compromise (inflating Southern congressional and electoral power), a twenty-year bar on banning the Atlantic slave trade, and the fugitive slave clause.',
            'Ratification sparked a fierce national debate: Federalists defended the extended republic and institutional safeguards in Federalist No. 10 & No. 51, while Anti-Federalists in Brutus No. 1 warned of consolidated tyranny until Federalists pledged to add a Bill of Rights.'
          ],
          [
            ['Articles of Confederation', 'First U.S. constitution (ratified 1781) establishing a weak unicameral Congress without power to tax or regulate interstate commerce, preserving state sovereignty.'],
            ['Land Ordinance (1785)', 'Confederation law establishing a rectangular grid survey system for western lands and reserving one section per township to fund public education.'],
            ['Northwest Ordinance (1787)', 'Landmark Confederation statute creating a three-stage process for admitting new equal states north of the Ohio River, guaranteeing civil liberties, and prohibiting slavery in the territory.'],
            ["Shays' Rebellion", '1786–1787 uprising of indebted western Massachusetts farmers led by Daniel Shays against foreclosures and taxes, exposing the Confederation’s inability to suppress domestic unrest.'],
            ['Constitutional Convention (1787)', 'Summer 1787 gathering of 55 state delegates in Philadelphia (presided over by George Washington) that replaced the Articles of Confederation with the U.S. Constitution.'],
            ['Great Compromise', 'Connecticut Compromise proposed by Roger Sherman establishing a bicameral legislature with proportional representation in the House and equal state representation in the Senate.'],
            ['Three-Fifths Compromise', 'Constitutional formula counting three-fifths of a state’s enslaved population for both congressional apportionment and direct taxation, boosting Southern political power.'],
            ['Federalists', 'Supporters of ratifying the U.S. Constitution (such as Hamilton, Madison, and Jay) who favored a stronger national government, commercial growth, and institutional checks on factions.'],
            ['Anti-Federalists', 'Opponents of ratification (such as Patrick Henry, George Mason, and the author of Brutus) who feared a centralized government would erode state autonomy and individual rights.'],
            ['Bill of Rights', 'First ten amendments to the U.S. Constitution (ratified 1791), drafted by James Madison to guarantee freedoms of speech, religion, press, jury trial, and reserved state powers.'],
            ['Virginia vs. New Jersey Plans', 'Competing convention proposals: Madison’s Virginia Plan favored a strong national government with population-based representation, while Paterson’s New Jersey Plan preserved equal state votes.'],
            ['Electoral College', 'Indirect constitutional mechanism for electing the president and vice president through state-appointed electors, shielding executive selection from direct popular vote.'],
            ['separation of powers', 'Constitutional division of federal authority among three distinct branches—legislative, executive, and judicial—to prevent any single body from monopolizing power.'],
            ['checks and balances', 'System of overlapping constitutional powers (such as presidential vetoes, congressional overrides, and judicial review) allowing each branch to restrain the others.'],
            ['Federalist No. 10 & No. 51', 'Influential essays by James Madison arguing that a large republic dilutes dangerous factions (No. 10) and that “ambition must be made to counteract ambition” (No. 51).'],
            ['Brutus No. 1', '1787 Anti-Federalist essay arguing that the Necessary and Proper and Supremacy Clauses would annihilate state governments and that a free republic cannot survive across a vast continent.'],
            ['fugitive slave clause', 'Article IV, Section 2 provision requiring states to return individuals escaping “service or labor” back to their enslavers, nationalizing the enforcement of slavery.']
          ],
          ['hist-g11-u2-const-compromise-matrix'],
          [
            P(
              'James Madison, *Federalist No. 10* (November 22, 1787)',
              'Constitutional Ratification Essay',
              'Madison defines “faction” as inevitable in a free society and argues that an extended republic with diverse competing interests prevents any single majority from oppressing minorities. Notice how he turns the large size of the United States from a liability into a structural safeguard.'
            ),
            P(
              '“Brutus,” *Brutus No. 1* (October 18, 1787)',
              'Anti-Federalist Critique',
              'Warning that the Constitution’s broad taxing power and standing army will crush local democracy, Brutus argues that republics succeed only in small, homogeneous communities where citizens know their rulers. Compare his fear of consolidated power with Madison’s confidence in institutional scale.'
            )
          ]
        ),
        S(
          'The Early Republic & Rise of Political Parties',
          [
            'As the first president, George Washington established cabinet governance and federal supremacy—suppressing frontier tax resistance during the Whiskey Rebellion (1794) while Treasury Secretary Alexander Hamilton (financial plan) proposed funding national debt at par, the Assumption Plan, protective tariffs, and a National Bank (loose vs. strict construction).',
            'Hamilton’s program divided the nation into competing factions: Federalists backed commercial credit, loose construction, and stability, whereas Thomas Jefferson and James Madison organized the Democratic-Republicans around strict construction, agrarianism, and states’ rights.',
            'Foreign crises deepened partisan polarization: during the French Revolution debate, Washington issued the Neutrality Proclamation (1793) and backed Jay’s & Pinckney’s Treaties, while General Anthony Wayne’s victory forced Native nations to cede Ohio lands in the Treaty of Greenville (1795) before Washington’s Farewell Address warned against permanent alliances and party spirit.',
            'Under President John Adams, French demands for bribes in the XYZ Affair sparked an undeclared Quasi-War and led Federalists to pass the Alien and Sedition Acts (1798) criminalizing political dissent—prompting Jefferson and Madison to assert state-level constitutional challenges in the Virginia & Kentucky Resolutions.',
            'In the Election of 1800 (“Revolution of 1800”), Jefferson defeated Adams in the first peaceful transfer of power between rival parties, even as the same year’s suppressed Gabriel’s Rebellion (1800) in Virginia underscored the explosive tension between Revolutionary liberty and entrenched chattel slavery.'
          ],
          [
            ['George Washington', 'First U.S. president (1789–1797) who set enduring precedents including the cabinet system, the two-term tradition, federal law enforcement, and diplomatic neutrality.'],
            ['Alexander Hamilton (financial plan)', 'Economic blueprint by the first Treasury Secretary combining federal debt funding, state debt assumption, a national bank, excise taxes, and support for domestic manufacturing.'],
            ['Thomas Jefferson', 'Principal author of the Declaration of Independence, Washington’s Secretary of State, leader of the Democratic-Republicans, and third U.S. president.'],
            ['Democratic-Republicans', 'First opposition political party, led by Jefferson and Madison, advocating strict constitutional construction, agrarian democracy, states’ rights, and sympathy toward revolutionary France.'],
            ['Whiskey Rebellion', '1794 tax protest by western Pennsylvania grain farmers against Hamilton’s whiskey excise tax; dispersed by a 13,000-man federalized militia led by Washington.'],
            ['Farewell Address', 'Washington’s 1796 valedictory letter urging Americans to preserve national unity, avoid bitter partisan factions, and steer clear of permanent foreign alliances.'],
            ['John Adams', 'Federalist vice president and second U.S. president (1797–1801) who avoided full-scale war with France but lost support after signing the Alien and Sedition Acts.'],
            ['XYZ Affair', '1797–1798 diplomatic scandal in which French agents demanded bribes from U.S. envoys, triggering anti-French outrage and the naval Quasi-War.'],
            ['Alien and Sedition Acts', '1798 Federalist laws extending naturalization residency, authorizing deportation of noncitizens, and criminalizing “false, scandalous, and malicious” criticism of the federal government.'],
            ['National Bank (loose vs. strict construction)', '1791 constitutional clash over the First Bank of the United States: Hamilton invoked implied powers (loose construction), while Jefferson argued powers not explicitly listed belonged to states (strict construction).'],
            ['Assumption Plan', 'Hamilton’s 1790 proposal for the federal government to assume remaining state Revolutionary War debts, binding wealthy creditors to the new nation’s survival.'],
            ["Jay's & Pinckney's Treaties", '1794–1795 diplomatic agreements: Jay’s Treaty averted war with Britain (winning Northwest fort evacuation but conceding trade limits), while Pinckney’s Treaty secured Spanish recognition of U.S. Mississippi River navigation.'],
            ['Treaty of Greenville (1795)', 'Agreement following the Battle of Fallen Timbers in which a defeated Indigenous confederacy ceded most of modern Ohio to the United States in exchange for annuities.'],
            ['Neutrality Proclamation', 'Washington’s 1793 executive declaration keeping the United States impartial in the war between revolutionary France and Great Britain despite the 1778 French alliance.'],
            ['French Revolution debate', 'Fierce 1790s ideological split in which Democratic-Republicans hailed the French Revolution as a sister republic while Federalists condemned its radical violence and sought ties with Britain.'],
            ['Virginia & Kentucky Resolutions', '1798 statements secretly authored by Madison and Jefferson arguing that states had the right to judge federal constitutionality and nullify laws like the Alien and Sedition Acts.'],
            ['Election of 1800 ("Revolution of 1800")', 'Contested presidential election in which Thomas Jefferson defeated John Adams and survived a House tiebreaker, marking a peaceful transfer of power between rival parties.'],
            ["Gabriel's Rebellion (1800)", 'Foiled 1800 conspiracy led by enslaved blacksmith Gabriel Prosser in Richmond, Virginia, demanding liberty and equality under Revolutionary slogans; led to executions and harsher slave laws.']
          ],
          ['hist-g11-u2-party-matrix', 'hist-g11-u2-timeline'],
          [
            P(
              'George Washington, Farewell Address (September 19, 1796)',
              'Presidential Valedictory Address',
              'Washington warns that regionalism, partisan spirit, and permanent foreign entanglements threaten the fragile union. Consider how his vision of nonpartisan national interest clashed with the already-forming First Party System.'
            ),
            P(
              'Thomas Jefferson & James Madison, Virginia and Kentucky Resolutions (1798)',
              'State Constitutional Protest',
              'Drafted in response to the Alien and Sedition Acts, these resolutions frame the Constitution as a “compact” among states and assert state authority to declare unconstitutional federal acts “void and of no force.” Examine how this defense of First Amendment dissent also introduced nullification doctrine.'
            )
          ]
        )
      ]
    )
  ]
};
