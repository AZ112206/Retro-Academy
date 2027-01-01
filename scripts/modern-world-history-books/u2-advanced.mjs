// u2-advanced.mjs — Grade 10 Modern World History [Advanced], Unit 2
// Unit 2: Enlightenment & Atlantic Revolutions (~1650 – 1815)
// 3 chapters (Ch. 2–4), 6 sections. Rigorous comparative analysis, historiography, and document-based writing.
import { S, C, R, P } from './authoring.mjs';

export default {
  title: 'Unit 2: Enlightenment & Atlantic Revolutions',
  summary:
    'A comparative seminar on the Atlantic Age of Revolutions (~1650–1815): how Enlightenment political and economic theory challenged absolutism and mercantilism while leaving racial and gender hierarchies contested, how the American and French Revolutions diverged in social depth and state violence, and how Napoleon reshaped Europe even as enslaved people in Saint-Domingue forged the first Black republic in Haiti.',
  chapters: [
    C(
      'The Enlightenment & New Political Ideas (~1650 – ~1790)',
      'How did Enlightenment thinkers apply reason to government, economics, and human rights—and where did their ideas fall short?',
      R({
        vocabCheck: [
          'Trace how Scientific Revolution roots encouraged philosophes to apply empirical reason to human institutions rather than relying on divine right or tradition.',
          'Contrast Thomas Hobbes’s pessimistic view of the social contract in a chaotic state of nature with John Locke’s defense of natural rights and the right of revolution.',
          'Explain how Locke’s concept of tabula rasa challenged hereditary hierarchy by arguing that human knowledge and character are shaped by experience and education.',
          'Compare Montesquieu’s separation of powers and checks and balances with Jean-Jacques Rousseau’s theory of popular sovereignty and the general will.',
          'Analyze how Voltaire linked deism, religious tolerance, and freedom of speech as interconnected defenses against ecclesiastical censorship and state persecution.',
          'Explain how Denis Diderot (Encyclopédie), salons, and coffeehouses & print culture transformed elite and urban public spheres into engines of political critique.',
          'Use Adam Smith’s critique of mercantilism, division of labor, and the invisible hand in The Wealth of Nations to explain the intellectual case for laissez-faire and a free market.',
          'Evaluate Mary Wollstonecraft’s argument in A Vindication of the Rights of Woman alongside Beccaria (criminal justice), Condorcet (progress), and early abolitionism to identify contradictions of universal rights.',
          'Assess why enlightened despots such as Frederick the Great and Catherine the Great adopted selective legal or educational reforms while preserving autocracy and serfdom.'
        ],
        timelineOrder: [
          '1651: Thomas Hobbes publishes Leviathan during the English Civil War, arguing that an absolute sovereign is necessary to escape a violent state of nature (causal link: political turmoil spurs secular social contract theory).',
          '1689: John Locke publishes Two Treatises of Government after the Glorious Revolution, grounding legitimate rule in natural rights and the right of revolution (causal link: constitutional settlement shifts sovereignty toward consent).',
          '1748–1751: Montesquieu publishes The Spirit of the Laws (separation of powers) and Denis Diderot launches the Encyclopédie, systematizing Enlightenment critique across salons and print culture.',
          '1762–1764: Jean-Jacques Rousseau’s The Social Contract advances popular sovereignty and the general will, while Cesare Beccaria’s On Crimes and Punishments catalyzes Enlightenment reform of criminal justice.',
          '1776: Adam Smith publishes The Wealth of Nations, articulating a systematic critique of mercantilism through division of labor, the invisible hand, and laissez-faire free market theory.',
          '1792: Mary Wollstonecraft publishes A Vindication of the Rights of Woman, exposing the contradictions of universal rights when revolutionary constitutions excluded women from full citizenship.'
        ],
        visualAnalysis: [
          'Examine the Enlightenment Thinkers Comparison Matrix (hist-g10-u2-enlightenment-matrix): Compare Hobbes, Locke, Montesquieu, Rousseau, Voltaire, and Wollstonecraft across three axes—source of political legitimacy, institutional design, and scope of rights. Where do Locke and Rousseau agree on consent yet diverge on individual rights versus the general will?',
          'Analyze the Enlightenment & Atlantic Ideas Timeline (hist-g10-u2-timeline): Trace how theoretical texts from 1651 to 1792 clustered around periods of political or fiscal crisis. How does the chronological gap between Locke (1689) and Wollstonecraft (1792) illuminate both the expansion and the persistent blind spots of universal rights discourse?'
        ],
        sourceAnalysis: [
          'Compare Thomas Hobbes’s Leviathan (1651) with John Locke’s Two Treatises of Government (1689): How do both authors use the social contract to reject divine right, yet arrive at irreconcilable conclusions about whether subjects retain a right of revolution against an abusive ruler?',
          'Compare Adam Smith’s The Wealth of Nations (1776) with Mary Wollstonecraft’s A Vindication of the Rights of Woman (1792): How does each writer deploy Enlightenment reason to challenge entrenched privilege—mercantilist monopoly on one hand and patriarchal subordination on the other—and where might Smith’s market optimism collide with Wollstonecraft’s demand for civic equality?'
        ],
        checkUnderstanding: [
          'Explain why the Enlightenment is best understood not as a single unified doctrine, but as a spectrum of competing arguments over reason, authority, and social order.',
          'Analyze the tension between enlightened despots (Frederick the Great, Catherine the Great) and radical Enlightenment ideals: why did monarchs patronize Voltaire and Diderot while refusing to surrender autocratic power or abolish serfdom?',
          'Evaluate how salons, coffeehouses & print culture, and Diderot’s Encyclopédie democratized political debate while still remaining bounded by literacy, class, and gender.',
          'Identify and explain two major contradictions of universal rights during the Enlightenment—specifically regarding women’s legal status and the coexistence of liberty rhetoric with transatlantic chattel slavery.'
        ],
        discussion: [
          'Structured Debate 1 — Stability vs. Liberty in the Social Contract: Was Thomas Hobbes’s fear of anarchy more realistic than John Locke’s trust in popular consent, or did Hobbes simply rationalize authoritarianism? Defend your position using seventeenth- and eighteenth-century European crises.',
          'Structured Debate 2 — Enlightenment Universalism or Selective Privilege?: To what extent did Enlightenment philosophes genuinely lay the foundation for universal human rights versus constructing a rhetoric of liberty tailored primarily for propertied European men?'
        ],
        writingPrompt:
          'CCOT / MINI-DBQ SHORT ESSAY: Using the paired primary sources from Section 2.1 (Hobbes’s Leviathan vs. Locke’s Two Treatises of Government) or Section 2.2 (Smith’s The Wealth of Nations vs. Wollstonecraft’s A Vindication of the Rights of Woman), evaluate how Enlightenment thinkers redefined legitimate authority and human potential between 1650 and 1792. Formulate a defensible thesis addressing both the transformative breakthroughs of Enlightenment reason (in governance, economics, or rights) and the structural exclusions or contradictions that persisted, supporting your argument with specific textual concepts and historical context.'
      }),
      [
        S(
          'Origins of the Enlightenment & Political Thinkers',
          [
            'Growing directly out of Scientific Revolution roots, eighteenth-century philosophes applied empirical observation and human reason to dismantle appeals to divine right, inherited dogma, and arbitrary censorship.',
            'Thomas Hobbes and John Locke both grounded government in a secular social contract rather than divine mandate, yet diverged sharply: Hobbes’s Leviathan (1651) demanded an undivided sovereign to prevent chaos, whereas Locke’s Two Treatises of Government (1689) defended natural rights, tabula rasa human malleability, and a right of revolution against tyranny.',
            'French political theorists institutionalized limits on state power in contrasting ways: Montesquieu championed separation of powers and checks and balances across executive, legislative, and judicial branches, while Jean-Jacques Rousseau rooted popular sovereignty in the collective general will.',
            'Voltaire attacked religious intolerance and state censorship by advocating deism, religious tolerance, and freedom of speech, while Denis Diderot (Encyclopédie) compiled critical knowledge across disciplines to challenge clerical and royal authority.',
            'Intellectual sociability in salons—frequently hosted by elite women—and wider urban print networks enabled philosophes to circulate subversive political ideas across Europe and the Atlantic world.'
          ],
          [
            ['Enlightenment', 'Eighteenth-century European and Atlantic intellectual movement that championed reason, empirical inquiry, individual liberty, and secular critique of traditional political and religious authority.'],
            ['reason', 'The Enlightenment’s primary epistemological tool: critical, evidence-based human judgment used to evaluate laws, religion, and society independently of revealed dogma or custom.'],
            ['Thomas Hobbes', 'English political philosopher (1588–1679) who argued in Leviathan (1651) that human beings are naturally self-interested and must surrender liberties to an absolute sovereign for security.'],
            ['John Locke', 'English philosopher (1632–1704) whose empiricism and Two Treatises of Government (1689) argued that legitimate governments exist solely to protect life, liberty, and property.'],
            ['natural rights', 'Inherent, universal rights—especially life, liberty, and property—possessed by all individuals by virtue of being human, prior to and independent of state grants.'],
            ['social contract', 'A theoretical agreement in which individuals consent to form a political community and obey laws in exchange for protection of order or natural rights.'],
            ['Montesquieu', 'French political thinker (1689–1755) whose The Spirit of the Laws (1748) analyzed comparative governments and warned against concentrating authority in a single ruler.'],
            ['separation of powers', 'Constitutional principle dividing governmental authority among distinct legislative, executive, and judicial branches to prevent tyranny.'],
            ['tabula rasa', 'Locke’s concept of the human mind at birth as a “blank slate” shaped by sensory experience and education rather than innate ideas or hereditary rank.'],
            ['Jean-Jacques Rousseau', 'Genevan philosopher (1712–1778) who argued in The Social Contract (1762) that legitimate authority belongs to the collective citizenry rather than monarchs or elites.'],
            ['general will', 'Rousseau’s concept of the collective common good of a political community, distinct from the mere sum of private, self-interested desires.'],
            ['popular sovereignty', 'Political principle that ultimate governing authority rests with the people, who grant and may withdraw consent from rulers.'],
            ['Voltaire', 'French writer and satirist (1694–1778) famous for piercing critiques of religious fanaticism, judicial torture, and royal censorship.'],
            ['religious tolerance', 'Enlightenment principle that the state should permit diverse religious beliefs and practices without civil persecution or forced conformity.'],
            ['deism', 'Rationalist religious outlook holding that a creator God designed a law-governed universe like a clockmaker and does not intervene through miracles or sectarian dogma.'],
            ['freedom of speech', 'The right to express political, religious, and philosophical ideas publicly without prior state or clerical censorship.'],
            ['Scientific Revolution roots', 'The sixteenth- and seventeenth-century shift toward observation, mathematics, and natural law (Copernicus, Galileo, Newton) that inspired thinkers to seek rational laws for human society.'],
            ['checks and balances', 'Institutional mechanisms allowing separate branches of government to limit and restrain one another’s authority.'],
            ['right of revolution', 'Lockean doctrine that citizens are morally justified in overthrowing a government that persistently violates their natural rights and breaks the social contract.'],
            ['Denis Diderot (Encyclopédie)', 'French editor and philosopher (1713–1784) who co-directed the 28-volume Encyclopédie (1751–1772) to catalog human knowledge and challenge church and state orthodoxy.'],
            ['philosophes', 'Public intellectuals, essayists, and social critics of the French Enlightenment who applied reason to practical reform rather than abstract metaphysics alone.'],
            ['salons', 'Regular intellectual gatherings—often hosted and moderated by educated women in Paris—where philosophes, nobles, and foreign guests debated politics, science, and literature.']
          ],
          ['hist-g10-u2-enlightenment-matrix'],
          [
            P(
              "Hobbes's Leviathan (1651)",
              'Political Treatise (Comparing Viewpoints)',
              'Writing amid the devastation of the English Civil War, Hobbes depicts the state of nature as a war of all against all and insists that subjects must transfer power to an indivisible sovereign. Compare his demand for unquestioned order with Locke’s defense of limited, revocable consent.'
            ),
            P(
              "Locke's Two Treatises of Government (1689)",
              'Political Treatise (Comparing Viewpoints)',
              'Composed around England’s Glorious Revolution, Locke argues that individuals retain inalienable natural rights and possess a right of revolution when rulers become arbitrary. Contrast Locke’s trust in legislative consent with Hobbes’s fear of popular resistance.'
            )
          ]
        ),
        S(
          "Economics, Women's Rights & Spread of Ideas",
          [
            'In The Wealth of Nations (1776), Adam Smith mounted a systematic critique of mercantilism, arguing that national prosperity grows through division of labor, free market competition, laissez-faire non-interference, and the self-regulating invisible hand.',
            'Enlightenment reform extended to law and social progress: Cesare Beccaria (criminal justice) opposed torture and capital punishment in favor of proportional, public law, while Condorcet (progress) envisioned cumulative human improvement through education and science.',
            'Print culture—fueled by expanding literacy, newspapers, pamphlets, salons, and coffeehouses & print culture—created a transatlantic public sphere, while enlightened despots such as Frederick the Great and Catherine the Great adopted selective legal and administrative reforms without surrendering autocracy.',
            'Yet Enlightenment universalism harbored sharp contradictions of universal rights: most male philosophes excluded women from civic equality and tolerated racialized slavery, even as early abolitionism began challenging the transatlantic slave trade.',
            'In A Vindication of the Rights of Woman (1792), Mary Wollstonecraft exposed this hypocrisy by arguing that women’s apparent inferiority stemmed from denied education rather than nature, demanding equal rational cultivation and civic standing.'
          ],
          [
            ['Adam Smith', 'Scottish moral philosopher and economist (1723–1790) whose analysis of markets and productivity founded classical economics.'],
            ['laissez-faire', 'Economic doctrine advocating minimal state intervention in commerce, pricing, and production so private enterprise operates freely.'],
            ['free market', 'An economic system in which prices, wages, and resource allocation are determined by voluntary exchange and supply and demand rather than state monopolies.'],
            ['Mary Wollstonecraft', 'British writer and philosopher (1759–1797) who pioneered modern feminist political theory by applying Enlightenment reason to women’s education and legal rights.'],
            ['salons', 'Urban drawing-room forums led largely by salonnières that bridged aristocratic patronage and Enlightenment debate across Europe.'],
            ['enlightened despots', 'Eighteenth-century absolute monarchs who adopted selective Enlightenment reforms—such as legal codification, religious toleration, or bureaucratic efficiency—to strengthen state power without sharing sovereignty.'],
            ['The Wealth of Nations', 'Adam Smith’s landmark 1776 treatise arguing that productive labor and free trade, rather than hoarded bullion, generate national wealth.'],
            ['invisible hand', 'Smith’s metaphor for how individuals pursuing their own economic self-interest in competitive markets unintentionally promote broader social prosperity.'],
            ['division of labor', 'Specialization of production into distinct, repetitive tasks—illustrated by Smith’s pin factory—that dramatically increases output and efficiency.'],
            ['A Vindication of the Rights of Woman', 'Mary Wollstonecraft’s 1792 treatise demanding equal education and rational autonomy for women, challenging Rousseau and revolutionary constitutions alike.'],
            ['Frederick the Great', 'King of Prussia (r. 1740–1786) who corresponded with Voltaire, promoted religious tolerance and legal reform, yet preserved noble privilege and military absolutism.'],
            ['Catherine the Great', 'Empress of Russia (r. 1762–1796) who patronized Diderot and drafted Enlightenment-inspired legal proposals while ultimately expanding serfdom and autocratic rule.'],
            ['critique of mercantilism', 'Smith’s attack on tariffs, chartered monopolies, and bullion hoarding as inefficient distortions that enriched favored merchants at the expense of consumers and growth.'],
            ['contradictions of universal rights', 'The stark gap between Enlightenment claims of universal natural equality and the continued exclusion of women, non-propertied men, and enslaved Africans from political rights.'],
            ['early abolitionism', 'Eighteenth-century moral, religious, and Enlightenment-inspired campaigns—including Quakers and Black Atlantic writers—challenging the legitimacy of the slave trade and chattel slavery.'],
            ['Beccaria (criminal justice)', 'Italian jurist Cesare Beccaria (1738–1794), whose On Crimes and Punishments (1764) condemned torture and arbitrary executions, arguing that punishment must be proportionate and deterrent.'],
            ['Condorcet (progress)', 'French mathematician and philosophe (1743–1794) who argued that reason, science, and education would produce continuous moral, political, and material progress, including women’s equality.'],
            ['coffeehouses & print culture', 'Affordable urban gathering spaces and expanding networks of newspapers, pamphlets, and lending libraries that circulated Enlightenment debate beyond aristocratic courts.']
          ],
          ['hist-g10-u2-timeline'],
          [
            P(
              "Wollstonecraft's A Vindication of the Rights of Woman (1792)",
              'Philosophical Treatise (Comparing Viewpoints)',
              'Responding directly to French revolutionary exclusions and Rousseau’s narrow view of female education, Wollstonecraft insists that reason has no sex. Examine how she turns Enlightenment arguments against arbitrary monarchy against domestic and civic patriarchy.'
            ),
            P(
              "Smith's The Wealth of Nations (1776)",
              'Economic Treatise (Comparing Viewpoints)',
              'Published the same year as the American Declaration of Independence, Smith’s work argues that dismantling mercantilist monopolies unleashes human productivity. Compare Smith’s faith in self-regulating commercial liberty with Wollstonecraft’s demand for state-backed educational reform.'
            )
          ]
        )
      ]
    ),
    C(
      'The American & French Revolutions (1775 – 1799)',
      'How did Enlightenment ideas fuel both the American and French Revolutions, and why did the two revolutions take such different paths?',
      R({
        vocabCheck: [
          'Explain how Seven Years’ War debt reshaped British imperial policy through the Stamp Act and provoked colonial resistance around no taxation without representation and the Boston Tea Party.',
          'Trace how Thomas Paine (Common Sense) and Thomas Jefferson’s Declaration of Independence (1776) translated Lockean natural rights into a call for imperial separation.',
          'Contrast the Articles of Confederation with the U.S. Constitution, explaining how federalism, checks and balances, and the Bill of Rights balanced central authority against liberty.',
          'Evaluate the Franco-American alliance, the limits of equality (slavery & voting rights), and the American Revolution’s global inspiration for Atlantic reformers.',
          'Analyze how the bread crisis & fiscal collapse forced Louis XVI & Marie Antoinette to summon the Estates-General, exposing the structural inequities of the Three Estates.',
          'Trace the rapid escalation from the Tennis Court Oath, National Assembly, and Storming of the Bastille (1789) to the Declaration of the Rights of Man and the emigration of nobles.',
          'Explain how Olympe de Gouges’s Declaration of the Rights of Woman (1791) challenged the gendered boundaries of French revolutionary citizenship.',
          'Compare the grassroots pressure of the sans-culottes with the centralized emergency rule of the Jacobins, Maximilien Robespierre, and the Committee of Public Safety during the Reign of Terror.',
          'Analyze how de-Christianization, the guillotine, and the eventual Thermidorian Reaction reflected the tension between revolutionary virtue and political terror.'
        ],
        timelineOrder: [
          '1765–1773: Seven Years’ War debt prompts Britain’s Stamp Act and tea duties, sparking colonial boycotts, the Boston Tea Party, and the convening of the Continental Congress.',
          '1776–1778: Thomas Paine’s Common Sense and Jefferson’s Declaration of Independence (1776) formalize separation, and the 1778 Franco-American alliance internationalizes the war while straining French royal finances.',
          '1787–1789 (U.S.): Failure of the Articles of Confederation leads to the U.S. Constitution (federalism and checks and balances) and the Bill of Rights, institutionalizing a propertied republic with limits of equality.',
          'May–August 1789 (France): Fiscal collapse and bread crisis force the Estates-General; the Third Estate forms the National Assembly (Tennis Court Oath), crowds launch the Storming of the Bastille (1789), and the Declaration of the Rights of Man is proclaimed.',
          '1791–1794: Olympe de Gouges issues the Declaration of the Rights of Woman (1791); war, sans-culottes pressure, and Jacobin dominance under Maximilien Robespierre and the Committee of Public Safety unleash the Reign of Terror and de-Christianization.',
          'July 1794–1799: The Thermidorian Reaction ends the Reign of Terror with Robespierre’s execution on the guillotine, ushering in the unstable Directory until Napoleon’s rise.'
        ],
        visualAnalysis: [
          'Examine the Three Estates Pre-Revolutionary Structure Chart (hist-g10-u2-three-estates-chart): Compare population share, landownership, and tax burden across the First, Second, and Third Estates. Why did voting by order rather than by head in the Estates-General make institutional deadlock nearly inevitable?',
          'Analyze the French Revolution Political Cartoon (hist-g10-u2-political-cartoon): Identify the visual symbolism depicting the Third Estate carrying the clergy and nobility. How does revolutionary visual propaganda simplify complex fiscal and legal grievances into a moral call for social transformation?'
        ],
        sourceAnalysis: [
          'Compare the Declaration of the Rights of Man and of the Citizen (1789) with Olympe de Gouges’s Declaration of the Rights of Woman (1791): How does de Gouges mirror the exact structure of the 1789 Declaration to expose its gender exclusions, and what does her execution reveal about the limits of Jacobin universalism?',
          'Compare Thomas Paine’s Common Sense (1776) with the Declaration of Independence (1776): How do both texts deploy Enlightenment social contract theory against hereditary monarchy, yet differ in rhetorical audience—Paine’s populist pamphlet versus Jefferson’s formal diplomatic indictment?'
        ],
        checkUnderstanding: [
          'Explain why the American Revolution produced a relatively stable constitutional republic (U.S. Constitution, federalism, Bill of Rights) without a Reign of Terror, whereas the French Revolution dismantled an entrenched feudal-absolutist order and spiraled into radicalization.',
          'Analyze the international feedback loop between the two revolutions: how did the Franco-American alliance help secure American independence while accelerating the fiscal collapse of the French monarchy?',
          'Evaluate the social boundaries of both revolutions: how did the limits of equality (slavery & voting rights) in the United States compare with the struggles of sans-culottes and women such as Olympe de Gouges in France?',
          'Assess the paradox of the Committee of Public Safety during the Reign of Terror: how did Robespierre and the Jacobins justify suspending civil liberties and using the guillotine in the name of defending the republic and revolutionary virtue?'
        ],
        discussion: [
          'Structured Debate 1 — Conservative vs. Social Revolution: Was the American Revolution truly revolutionary if it left slavery, patriarchy, and property hierarchies largely intact, or did its constitutional framework represent a more durable model of liberty than France’s radical upheaval?',
          'Structured Debate 2 — Necessity vs. Excess in the Reign of Terror: To what extent was the Reign of Terror a desperate response to foreign invasion, civil war, and bread crisis versus the logical outcome of Rousseauian claims to embody an infallible general will?'
        ],
        writingPrompt:
          'CCOT / MINI-DBQ SHORT ESSAY: Using the paired primary sources from Section 3.1 (Declaration of Independence and Common Sense) or Section 3.2 (Declaration of the Rights of Man vs. Declaration of the Rights of Woman), compare how Enlightenment principles were translated into revolutionary action in North America and France between 1775 and 1799. Construct a thesis that explains both shared ideological origins (popular sovereignty, natural rights) and why the two revolutions diverged in social upheaval, political violence, and inclusion.'
      }),
      [
        S(
          'The American Revolution (Global Context)',
          [
            'Britain’s victory in the Seven Years’ War left massive Seven Years’ War debt, prompting Parliament to impose direct imperial taxes such as the Stamp Act and tea duties that colonists rejected as no taxation without representation.',
            'Colonial mobilization—from the Boston Tea Party to the Continental Congress—shifted from constitutional protest to full separation after Thomas Paine (Common Sense) attacked hereditary monarchy and Thomas Jefferson drafted the Declaration of Independence (1776) on Lockean principles.',
            'Because the war was decided within a global imperial rivalry, the Franco-American alliance (1778) proved decisive militarily while deepening the French crown’s own fiscal crisis.',
            'After the weak Articles of Confederation proved unable to manage debt or interstate disputes, the 1787 U.S. Constitution established federalism, checks and balances, and a subsequent Bill of Rights.',
            'While the American Revolution served as a powerful global inspiration for anti-colonial and constitutional movements, its domestic settlement preserved stark limits of equality (slavery & voting rights) for enslaved Africans, Indigenous peoples, women, and unpropertied men.'
          ],
          [
            ['American Revolution', 'Political upheaval (1775–1783) in which thirteen British North American colonies broke away from imperial rule and established an independent constitutional republic.'],
            ['no taxation without representation', 'Colonial constitutional slogan asserting that Parliament could not legitimately levy internal taxes on subjects who elected no representatives to it.'],
            ['Thomas Jefferson', 'Virginia planter, statesman, and principal author of the Declaration of Independence (1743–1826), whose writings epitomized both Enlightenment liberty and slaveholding contradictions.'],
            ['Declaration of Independence (1776)', 'Founding document asserting universal natural rights and the right of revolution to justify American separation from the British Empire before an international audience.'],
            ['U.S. Constitution', 'Supreme legal framework drafted in 1787 that replaced the Articles of Confederation with a stronger federal republic governed by separated powers.'],
            ['Bill of Rights', 'The first ten amendments to the U.S. Constitution (1791), guaranteeing individual civil liberties such as speech, religion, and due process against federal overreach.'],
            ["Seven Years' War debt", 'Massive British public debt accumulated during the global Seven Years’ War (1756–1763), which drove London to tighten colonial taxation and enforcement.'],
            ['Stamp Act', '1765 British tax on colonial printed materials that sparked coordinated intercolonial boycotts, riots, and constitutional resistance.'],
            ['Thomas Paine (Common Sense)', 'English-born radical pamphleteer whose widely read January 1776 tract Common Sense used plain language to denounce monarchy and urge immediate independence.'],
            ['Articles of Confederation', 'First governing charter of the United States (1781–1789), creating a loose league of sovereign states without an executive or independent taxing power.'],
            ['federalism', 'Constitutional system dividing sovereign authority between a central national government and constituent state governments.'],
            ['checks and balances', 'Constitutional design granting executive, legislative, and judicial branches mutual vetoes and oversight to prevent any single faction from dominating.'],
            ['Boston Tea Party', '1773 direct-action protest in which Bostonians destroyed East India Company tea to oppose imperial monopoly and taxation, triggering harsh British reprisals.'],
            ['Continental Congress', 'Intercolonial assembly of delegates (1774–1789) that coordinated resistance, managed the war effort, and negotiated foreign alliances.'],
            ['Franco-American alliance', '1778 military and diplomatic treaty in which France recognized U.S. independence and supplied troops, naval power, and loans to weaken Britain.'],
            ['limits of equality (slavery & voting rights)', 'Enduring exclusions in the new U.S. republic, which protected chattel slavery constitutionally and restricted suffrage largely to propertied white men.'],
            ['global inspiration', 'The international ripple effect of the American Revolution, demonstrating to European, Caribbean, and Latin American reformers that an overseas empire could be defeated and replaced by a written constitution.']
          ],
          ['hist-g10-u2-atlantic-revs-map'],
          [
            P(
              'Declaration of Independence (1776)',
              'Founding Proclamation (Comparing Viewpoints)',
              'Addressed to “a candid world” to win foreign allies and justify secession, Jefferson’s text recasts Lockean natural rights as self-evident truths while listing grievances against George III. Compare its formal diplomatic register with Paine’s populist appeal.'
            ),
            P(
              "Thomas Paine's Common Sense (1776)",
              'Political Pamphlet (Comparing Viewpoints)',
              'Written for ordinary colonists in taverns and workshops, Paine mocks hereditary succession as absurd and frames American independence as the cause of all humanity. Contrast Paine’s egalitarian urgency with the cautious constitutional compromises that followed in 1787.'
            )
          ]
        ),
        S(
          'The French Revolution & Reign of Terror',
          [
            'Structural inequality among the Three Estates—where clergy and nobility held tax exemptions while commoners shouldered fiscal burdens—collided with a severe bread crisis & fiscal collapse, forcing Louis XVI & Marie Antoinette to summon the Estates-General in 1789.',
            'Third Estate delegates broke away as the National Assembly via the Tennis Court Oath, while popular insurrection in the Storming of the Bastille (1789) and rural uprisings shattered feudal dues, prompted the emigration of nobles, and produced the Declaration of the Rights of Man.',
            'Revolutionary universalism immediately faced internal critique: Olympe de Gouges’s Declaration of the Rights of Woman (1791) demanded full legal and political equality for women, while working-class Parisian sans-culottes pushed the revolution leftward against moderate reformers.',
            'Amid foreign war, counterrevolution, and economic emergency, the radical Jacobins led by Maximilien Robespierre and the Committee of Public Safety launched the Reign of Terror (1793–1794), deploying the guillotine, price controls, mass conscription, and aggressive de-Christianization.',
            'Exhaustion with state terror culminated in the Thermidorian Reaction (July 1794), which executed Robespierre and dismantled the radical republic, leaving a fragile regime vulnerable to military takeover.'
          ],
          [
            ['Three Estates', 'Rigid pre-revolutionary French social hierarchy dividing society into the First Estate (clergy), Second Estate (nobility), and Third Estate (everyone else, roughly 98% of the population).'],
            ['Estates-General', 'Consultative assembly of representatives from all three estates, uncalled since 1614 until Louis XVI summoned it in 1789 to resolve royal bankruptcy.'],
            ['National Assembly', 'Revolutionary legislature formed by Third Estate delegates and sympathetic clergy and nobles in June 1789, claiming to represent the French nation.'],
            ['Storming of the Bastille (1789)', 'July 14, 1789 Parisian crowd assault on a royal fortress-prison, symbolizing the collapse of absolutist authority and the entry of popular violence into the revolution.'],
            ['Declaration of the Rights of Man', 'August 1789 foundational charter proclaiming natural equality before the law, popular sovereignty, and civil liberties for male citizens.'],
            ['Reign of Terror', 'Radical phase of the French Revolution (1793–1794) during which the state executed tens of thousands of suspected internal enemies to defend the republic.'],
            ['guillotine', 'Mechanical beheading device adopted as an egalitarian, standardized method of execution that became the emblem of the Reign of Terror.'],
            ['Louis XVI & Marie Antoinette', 'Last absolutist monarchs of France before the revolution, whose fiscal paralysis, resistance to reform, and attempted flight led to their execution for treason in 1793.'],
            ['Tennis Court Oath', 'June 1789 pledge by National Assembly deputies not to disband until they had written a constitution for France.'],
            ['Jacobins', 'Radical political club (led by figures such as Robespierre) that championed a centralized republic, universal male suffrage, and uncompromising defense of the revolution.'],
            ['Maximilien Robespierre', 'Jacobin lawyer and leading voice of the Committee of Public Safety (1758–1794) who argued that “virtue without terror is fatal” before being guillotined himself.'],
            ['Committee of Public Safety', 'Twelve-man executive body granted sweeping emergency powers in 1793 to direct the war effort, regulate food prices, and suppress counterrevolution.'],
            ['Olympe de Gouges', 'French playwright and activist (1748–1793) who challenged revolutionary patriarchy and abolitionist delays before being executed during the Terror.'],
            ['bread crisis & fiscal collapse', 'Converging 1780s emergency of hailstorms, soaring grain prices, and royal debt (worsened by the American war) that mobilized both urban crowds and reformist elites.'],
            ['sans-culottes', 'Militant urban artisans, shopkeepers, and wage laborers (“without knee-breeches”) who demanded price controls, direct democracy, and radical egalitarianism.'],
            ['Thermidorian Reaction', 'Conservative backlash in July 1794 (month of Thermidor) that overthrew Robespierre, curbed Jacobin clubs, and restored propertied moderation.'],
            ['de-Christianization', 'Radical revolutionary campaign to strip the Catholic Church of influence by closing churches, replacing the Christian calendar, and promoting civic cults of Reason.'],
            ['Declaration of the Rights of Woman (1791)', 'Olympe de Gouges’s parallel charter asserting that women are born free and equal to men in law, property, and political representation.'],
            ['emigration of nobles', 'Flight of thousands of French aristocrats (émigrés) abroad after 1789, fueling fears of foreign invasion and domestic treason.']
          ],
          ['hist-g10-u2-three-estates-chart', 'hist-g10-u2-political-cartoon'],
          [
            P(
              'Declaration of the Rights of Man and of the Citizen (1789)',
              'Constitutional Charter (Comparing Viewpoints)',
              'Proclaiming that men are born free and equal in rights, the National Assembly dismantled noble tax exemptions and royal absolutism—yet restricted active citizenship to propertied men. Compare its universalist language with the gendered critique issued two years later.'
            ),
            P(
              "Olympe de Gouges's Declaration of the Rights of Woman (1791)",
              'Counter-Declaration (Comparing Viewpoints)',
              'Mirroring the 1789 document article by article, de Gouges demands equal access to public office, property, and legal accountability for women. Examine how her text exposes the contradiction between revolutionary liberty and male monopoly over citizenship.'
            )
          ]
        )
      ]
    ),
    C(
      'Napoleon & the Haitian Revolution (1791 – 1815)',
      "How did Napoleon's empire reshape Europe while enslaved people in Haiti carried Enlightenment rights further than France itself?",
      R({
        vocabCheck: [
          'Trace how Napoleon Bonaparte used the coup d’état (1799) to end the Directory, consolidating revolutionary gains through meritocracy in bureaucracy and the Napoleonic Code while curbing political liberty.',
          'Explain how Napoleon’s Continental System, Peninsular War, and the dissolution of the Holy Roman Empire redrew Europe’s map and unintentionally fueled anti-French nationalism.',
          'Analyze how the disastrous Russian campaign (1812) and final defeat at Waterloo (1815) ended French hegemony.',
          'Explain how Klemens von Metternich and the Congress of Vienna used balance of power and the Concert of Europe to manage the conflict between legitimacy vs. liberalism.',
          'Describe the racial and economic structure of Saint-Domingue, contrasting the sugar plantation economy with tensions between white planters and gens de couleur libres (free people of color).',
          'Trace the outbreak of the Haitian Revolution from Boukman & Bois Caïman (1791) through Toussaint Louverture’s leadership and the Constitution of 1801.',
          'Explain how yellow fever & guerrilla warfare under Jean-Jacques Dessalines defeated Napoleon’s expedition, achieving the abolition of slavery and 1804 Independence as the first Black republic.',
          'Analyze the global repercussions of Haiti’s triumph, linking the Louisiana Purchase connection with the global fear of slave revolts across the Americas.'
        ],
        timelineOrder: [
          '1791: Amid the French Revolution, Boukman & Bois Caïman ignite a massive slave uprising in Saint-Domingue’s sugar plantation economy, launching the Haitian Revolution.',
          '1794–1801: Revolutionary France ratifies the abolition of slavery across its colonies; Toussaint Louverture consolidates power in Saint-Domingue and issues the autonomous Constitution of 1801.',
          '1799–1804 (Europe): Napoleon Bonaparte seizes power in the coup d’état (1799), promulgates the Napoleonic Code, crowns himself emperor, and triggers the dissolution of the Holy Roman Empire.',
          '1802–1804 (Haiti & Americas): Napoleon’s effort to restore slavery fails against yellow fever & guerrilla warfare; Jean-Jacques Dessalines proclaims 1804 Independence and the first Black republic, prompting France’s Louisiana Purchase connection.',
          '1806–1812: Napoleon’s Continental System and Peninsular War provoke widespread European nationalism, culminating in the catastrophic 1812 Russian campaign.',
          '1815: Following Napoleon’s final defeat at Waterloo (1815), Klemens von Metternich leads the Congress of Vienna to restore balance of power and launch the Concert of Europe against liberalism.'
        ],
        visualAnalysis: [
          'Examine the Map of Napoleon’s Empire & Congress of Vienna Europe (hist-g10-u2-napoleon-europe-map): Compare French imperial annexations and satellite states in 1812 with the buffer kingdoms and borders redrawn in 1815. How did Metternich’s territorial settlement seek to contain future French expansion while ignoring emerging nationalist aspirations?',
          'Analyze the Saint-Domingue Sugar Economy & Atlantic Trade Chart (hist-g10-u2-haiti-sugar-stats): Evaluate Saint-Domingue’s share of European sugar and coffee imports alongside its enslaved-to-free population ratio in 1789. Why did the colony’s immense profitability make both French revolutionary governments and Napoleon reluctant to accept permanent Black self-rule?'
        ],
        sourceAnalysis: [
          'Compare the Napoleonic Code excerpts (1804) with the Congress of Vienna Diplomatic Goals (1815): How did Napoleon’s legal code preserve civil equality for men and meritocracy while reinforcing patriarchal authority, whereas Metternich’s diplomats prioritized dynastic legitimacy and balance of power over popular sovereignty?',
          'Compare Toussaint Louverture’s Letters / 1801 Constitution with Jean-Jacques Dessalines’s Haitian Declaration of Independence (1804): How did Louverture attempt to balance universal emancipation with continued plantation commerce and loyalty to France, whereas Dessalines’s 1804 declaration framed total rupture from France as the only guarantee against re-enslavement?'
        ],
        checkUnderstanding: [
          'Evaluate the paradox of Napoleon Bonaparte as both “preserver” and “destroyer” of the French Revolution: which revolutionary principles did the Napoleonic Code and meritocracy in bureaucracy spread across Europe, and which political freedoms did they suppress?',
          'Explain why the Congress of Vienna succeeded in preventing another continent-wide war for decades through the Concert of Europe, yet failed to extinguish the forces of nationalism and liberalism.',
          'Demonstrate how enslaved people in Saint-Domingue pushed Enlightenment natural rights further than either the American or French Revolutions by making universal abolition of slavery and racial equality non-negotiable.',
          'Trace the Atlantic geopolitical chain connecting the Haitian Revolution to the United States: how did Haitian resistance defeat Napoleon’s Caribbean ambitions and directly produce the Louisiana Purchase connection?'
        ],
        discussion: [
          'Structured Debate 1 — Napoleon: Heir or Betrayer of the Revolution?: Did Napoleon’s empire spread the core achievements of 1789 (legal equality, meritocracy, end of feudalism) across Europe, or did his autocracy, Continental System, and attempt to restore slavery in Saint-Domingue mark a betrayal of revolutionary ideals?',
          'Structured Debate 2 — Which Atlantic Revolution Was Most Radical?: Compare the American, French, and Haitian Revolutions. Why did Haiti’s 1804 Independence represent the most thoroughgoing realization of Enlightenment universal rights, and why was it met with diplomatic isolation and global fear of slave revolts?'
        ],
        writingPrompt:
          'CCOT / MINI-DBQ SHORT ESSAY: Synthesizing the primary sources from Chapter 4—either comparing the Napoleonic Code with Congress of Vienna diplomatic goals, or Louverture’s 1801 Constitution with the 1804 Haitian Declaration of Independence (or connecting Europe and Haiti directly)—evaluate how the Atlantic world contested the meaning of Enlightenment rights and political order between 1791 and 1815. Develop a thesis addressing both continuity (conservative efforts to restore hierarchy, slavery, or dynastic legitimacy) and change (codified civil law, European nationalism, and permanent abolition in the first Black republic), supported by specific source evidence.'
      }),
      [
        S(
          'Napoleon Bonaparte & the Congress of Vienna',
          [
            'Seizing power in the coup d’état (1799), Napoleon Bonaparte stabilized post-Terror France by pairing authoritarian control with meritocracy in bureaucracy and the Napoleonic Code (1804), which enshrined male civil equality, property rights, and secular law across conquered territories.',
            'Napoleon’s military expansion triggered the dissolution of the Holy Roman Empire and imposed the Continental System against Britain, yet French occupation, conscription, and the brutal Peninsular War inadvertently awakened anti-French nationalism across Europe.',
            'Overreach in the catastrophic Russian campaign (1812) shattered the Grande Armée, leading to Napoleon’s abdication and final defeat at Waterloo (1815).',
            'At the Congress of Vienna (1814–1815), Austrian statesman Klemens von Metternich orchestrated a conservative settlement built on restoring legitimate monarchs and maintaining a European balance of power.',
            'Through the Concert of Europe, conservative powers cooperated to suppress liberal constitutions and nationalist uprisings, sharpening the nineteenth-century clash between legitimacy vs. liberalism.'
          ],
          [
            ['Napoleon Bonaparte', 'French military commander and emperor (1769–1821) who ended the French Revolution’s instability, conquered most of continental Europe, and exported French legal reforms.'],
            ['Napoleonic Code', 'Comprehensive 1804 French civil code establishing legal equality for men, property rights, and religious toleration while rolling back women’s legal rights.'],
            ['nationalism', 'Political ideology holding that a people sharing a common language, culture, or history should govern itself in a sovereign nation-state.'],
            ['Waterloo (1815)', 'Final decisive battle in Belgium where a British-Prussian coalition defeated Napoleon, ending the Hundred Days and his rule permanently.'],
            ['Congress of Vienna', 'International diplomatic conference (1814–1815) of European great powers convened after Napoleon’s defeat to redraw borders and prevent future continental wars.'],
            ["coup d'état (1799)", 'Napoleon’s sudden overthrow of the Directory (18 Brumaire), replacing parliamentary factionalism with a centralized Consulate under his command.'],
            ['Continental System', 'Napoleon’s economic blockade (1806–1812) barring continental Europe from trading with Britain, which strained European economies and provoked smuggling and resistance.'],
            ['Russian campaign (1812)', 'Disastrous French invasion of Russia in which scorched-earth tactics, logistics failure, and winter decimated Napoleon’s Grande Armée.'],
            ['Klemens von Metternich', 'Austrian foreign minister (1773–1859) and chief architect of the Congress of Vienna’s conservative order.'],
            ['balance of power', 'Diplomatic principle ensuring no single European state could grow strong enough to dominate the continent as Napoleonic France had done.'],
            ['meritocracy in bureaucracy', 'Administrative recruitment and promotion based on talent, exams, and service rather than aristocratic birth, institutionalized under Napoleon.'],
            ['Peninsular War', 'Protracted, brutal conflict (1808–1814) in Spain and Portugal where guerrilla resistance and British intervention drained French forces.'],
            ['dissolution of Holy Roman Empire', 'Napoleon’s 1806 reorganization of Central Europe that ended the thousand-year Holy Roman Empire and consolidated German states into the Confederation of the Rhine.'],
            ['Concert of Europe', 'Periodic diplomatic consultations among Britain, Austria, Prussia, Russia, and restored France to enforce the 1815 settlement and suppress revolutions.'],
            ['legitimacy vs. liberalism', 'Core post-1815 ideological divide between restoring hereditary royal dynasties (legitimacy) and expanding constitutional government, civil liberties, and national self-determination (liberalism).']
          ],
          ['hist-g10-u2-napoleon-europe-map'],
          [
            P(
              'Napoleonic Code Excerpts (1804)',
              'Civil Law Code (Comparing Viewpoints)',
              'Guaranteeing equality of all male citizens before the law, secular marriage, and secure property, the Code nonetheless subordinates wives to husbands’ legal authority. Compare Napoleon’s top-down legal rationalization with Metternich’s defense of dynastic order.'
            ),
            P(
              'Congress of Vienna Diplomatic Goals (1815)',
              'Diplomatic Protocol / Memorandum (Comparing Viewpoints)',
              'Metternich and allied plenipotentiaries framed dynastic restoration and territorial equilibrium as the only antidote to revolutionary chaos and Napoleonic conquest. Contrast their fear of popular sovereignty with the legal reforms Napoleon had already embedded across Europe.'
            )
          ]
        ),
        S(
          'The Haitian Revolution (1791 – 1804)',
          [
            'France’s wealthiest colony, Saint-Domingue, rested on a brutal sugar plantation economy worked by roughly half a million enslaved Africans alongside tense divisions among white planters and gens de couleur libres (free people of color).',
            'Inspired by Enlightenment rhetoric and French revolutionary turmoil, enslaved people launched the Haitian Revolution at Boukman & Bois Caïman (1791), turning a colonial crisis into the only permanently successful slave revolt in world history.',
            'Rising from slavery to generalship, Toussaint Louverture outmaneuvered rival European powers, secured French ratification of the abolition of slavery (1794), and promulgated the autonomous Constitution of 1801.',
            'When Napoleon sent an expedition to reimpose French control and slavery, yellow fever & guerrilla warfare devastated French troops, enabling Jean-Jacques Dessalines to proclaim 1804 Independence and establish Haiti as the first Black republic.',
            'Haiti’s victory had immediate Atlantic consequences: Napoleon’s loss of Saint-Domingue produced the Louisiana Purchase connection (1803), while slaveholding powers responded with diplomatic ostracism and global fear of slave revolts.'
          ],
          [
            ['Saint-Domingue', 'Wealthy French Caribbean colony on western Hispaniola that produced roughly 40% of Europe’s sugar and over half its coffee before 1791.'],
            ['Haitian Revolution', 'Anti-slavery and anti-colonial revolution (1791–1804) in Saint-Domingue that abolished slavery and created the independent nation of Haiti.'],
            ['Toussaint Louverture', 'Former enslaved man and brilliant military-political leader (1743–1803) who forged a disciplined army, defeated Spanish and British interventions, and authored the 1801 Constitution.'],
            ['abolition of slavery', 'Permanent legal termination of chattel slavery—first achieved in Saint-Domingue in 1793–1794 and secured irreversibly by Haitian independence in 1804.'],
            ['first Black republic', 'Haiti’s historic status upon independence in 1804 as the world’s first sovereign republic founded by formerly enslaved people of African descent.'],
            ['gens de couleur libres (free people of color)', 'Mixed-race and free Black population in Saint-Domingue—many educated and property-owning—who demanded civic equality from white colonists in 1789–1791.'],
            ['sugar plantation economy', 'Intensive, high-mortality monoculture system in Saint-Domingue that generated immense French maritime wealth through extreme forced labor.'],
            ['Jean-Jacques Dessalines', 'Haitian revolutionary general and first head of state (1758–1806) who led the final war against Napoleon’s forces and declared independence in 1804.'],
            ['1804 Independence', 'January 1, 1804 proclamation severing all ties with France and renaming Saint-Domingue “Haiti” (an Indigenous Taíno name).'],
            ['Boukman & Bois Caïman', 'August 1791 spiritual and political gathering led by Dutty Boukman that catalyzed the massive northern plain slave insurrection.'],
            ['yellow fever & guerrilla warfare', 'Twin factors—endemic tropical disease and scorched-earth insurgent tactics—that destroyed General Leclerc’s 1802–1803 French expeditionary army.'],
            ['Constitution of 1801', 'Charter issued by Toussaint Louverture abolishing slavery permanently in Saint-Domingue, naming him governor for life, and asserting autonomy within the French Empire.'],
            ['global fear of slave revolts', 'Panic among planters and governments across the U.S. South, Cuba, and Brazil that Haiti’s example would inspire enslaved populations everywhere.'],
            ['Louisiana Purchase connection', 'Strategic consequence of Haiti’s resistance: unable to reconquer Saint-Domingue as a Caribbean base, Napoleon sold the vast Louisiana Territory to the United States in 1803.']
          ],
          ['hist-g10-u2-rev-comparison', 'hist-g10-u2-haiti-sugar-stats'],
          [
            P(
              "Toussaint Louverture's Letters / 1801 Constitution",
              'Constitutional Charter & Correspondence (Comparing Viewpoints)',
              'Louverture insists that slavery can never return to Saint-Domingue while still appealing to French republican ideals and maintaining plantation exports to fund defense. Compare his cautious autonomy with Dessalines’s uncompromising break in 1804.'
            ),
            P(
              'Haitian Declaration of Independence (1804)',
              'Independence Proclamation (Comparing Viewpoints)',
              'Issued after defeating Napoleon’s invasion, Dessalines’s proclamation condemns French atrocities and vows to die rather than live under foreign domination again. Contrast its fierce anti-colonial rupture with both Louverture’s 1801 diplomacy and the U.S. Declaration’s silence on slavery.'
            )
          ]
        )
      ]
    )
  ]
};
