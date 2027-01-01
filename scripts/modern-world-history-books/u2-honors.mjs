// u2-honors.mjs — Grade 10 Modern World History [Honors], Unit 2
// Unit 2: Enlightenment & Atlantic Revolutions (~1650 – 1815)
// 3 chapters (Ch. 2, Ch. 3, Ch. 4), 6 sections.
import { S, C, R, P } from './authoring.mjs';

export default {
  title: 'Unit 2: Enlightenment & Atlantic Revolutions',
  summary: 'Between roughly 1650 and 1815, Enlightenment thinkers challenged divine-right absolutism and mercantilism with arguments for natural rights, popular sovereignty, and free markets, inspiring Atlantic revolutions in North America, France, and Haiti—whose outcomes ranged from constitutional federalism and Napoleonic empire to the world’s first Black republic.',
  chapters: [
    C(
      'The Enlightenment & New Political Ideas (~1650 – ~1790)',
      'How did Enlightenment thinkers apply reason to government, economics, and human rights—and where did their ideas fall short?',
      R({
        vocabCheck: [
          'Explain how Enlightenment thinkers used reason to challenge traditional authority in politics, religion, and society.',
          'Contrast Thomas Hobbes’s view of the social contract with John Locke’s defense of natural rights and consent of the governed.',
          'How did Locke’s concept of tabula rasa challenge hereditary privilege and support arguments for education and reform?',
          'Compare Montesquieu’s separation of powers with Jean-Jacques Rousseau’s emphasis on the general will and popular sovereignty.',
          'Explain how Voltaire’s advocacy for freedom of speech and religious tolerance reflected broader Enlightenment beliefs such as deism.',
          'How did Adam Smith’s The Wealth of Nations use the invisible hand and division of labor to argue for laissez-faire economics and a free market?',
          'Why did Mary Wollstonecraft argue in A Vindication of the Rights of Woman that Enlightenment ideals were incomplete without women’s education and civic equality?',
          'Evaluate how salons spread Enlightenment texts while enlightened despots such as Frederick the Great and Catherine the Great adopted selective reforms without surrendering autocratic power.'
        ],
        timelineOrder: [
          'Thomas Hobbes publishes Leviathan (1651), arguing from the turmoil of the English Civil War that a strong sovereign is required to prevent a chaotic state of nature.',
          'John Locke publishes Two Treatises of Government (1689), contending that governments exist to protect natural rights and may be replaced if they violate the social contract.',
          'Montesquieu publishes The Spirit of the Laws (1748), proposing a separation of powers across legislative, executive, and judicial branches to prevent tyranny.',
          'Adam Smith publishes The Wealth of Nations (1776), challenging mercantilism by arguing that free markets and the division of labor generate broader prosperity.',
          'Mary Wollstonecraft publishes A Vindication of the Rights of Woman (1792), confronting male Enlightenment writers who excluded women from rational citizenship.'
        ],
        visualAnalysis: [
          'Examine the Enlightenment thinkers comparison matrix (hist-g10-u2-enlightenment-matrix). Which two thinkers disagreed most sharply over whether citizens should have the right to overthrow an unjust ruler, and how did their views of human nature explain that disagreement?',
          'Inspect the Enlightenment and Atlantic Revolutions timeline (hist-g10-u2-timeline). How did political and economic treatises published between 1651 and 1776 lay the intellectual groundwork for late-18th-century constitutional and social upheavals?'
        ],
        checkUnderstanding: [
          'Why did the Scientific Revolution’s emphasis on observation and natural law encourage Enlightenment philosophers to search for rational laws governing human society?',
          'How did the rise of print culture, coffeehouses, and Parisian salons accelerate the spread of Enlightenment critiques of church and state?',
          'Why did Adam Smith’s laissez-faire model appeal to emerging commercial classes in 18th-century Europe, and how did it break from mercantilist state monopolies?',
          'What were the major blind spots of Enlightenment philosophy regarding women, enslaved people, and European colonial empires?'
        ],
        discussion: [
          'Were enlightened despots such as Frederick the Great and Catherine the Great genuinely committed to Enlightenment reform, or did they use philosophical patronage primarily to strengthen centralized state power?',
          'John Locke wrote powerfully about natural rights and liberty while also investing in colonial enterprises tied to the Atlantic slave trade. How should historians evaluate the gap between Enlightenment universalism and its real-world exclusions?'
        ],
        writingPrompt: 'Write a well-structured comparative paragraph contrasting how two Enlightenment thinkers—such as John Locke and Thomas Hobbes, or Adam Smith and Mary Wollstonecraft—applied reason to reform government, economics, or human rights, and explain where Enlightenment ideas fell short in practice. Use at least four vocabulary terms and specific historical evidence.'
      }),
      [
        S(
          'Origins of the Enlightenment & Political Thinkers',
          [
            'Emerging out of the Scientific Revolution and Europe’s 17th-century religious wars, the Enlightenment applied reason and empirical inquiry to human institutions, questioning divine-right monarchy and inherited social hierarchy.',
            'Thomas Hobbes argued in Leviathan (1651) that humans in a violent state of nature must surrender power to an absolute sovereign under a social contract, whereas John Locke countered in 1689 that governments are legitimate only when they protect natural rights to life, liberty, and property.',
            'Locke’s theory of tabula rasa—that the human mind begins as a blank slate shaped by experience—challenged claims of innate aristocratic superiority and fueled calls for broader education and legal equality.',
            'French philosophes expanded political theory in contrasting ways: Montesquieu advocated a separation of powers to prevent tyranny, while Jean-Jacques Rousseau grounded legitimacy in popular sovereignty and the general will of the community.',
            'Voltaire championed freedom of speech and religious tolerance against censorship and church persecution, reflecting deism—a belief in a rational creator who does not intervene in daily affairs.'
          ],
          [
            ['Enlightenment', 'An 18th-century European intellectual movement that emphasized reason, individualism, and skepticism toward traditional religious and political authority.'],
            ['reason', 'The capacity for logical, evidence-based thought, viewed by Enlightenment thinkers as the primary tool for understanding nature and reforming society.'],
            ['Thomas Hobbes', 'English philosopher (1588–1679) who argued in Leviathan that human selfishness requires an all-powerful sovereign to maintain order and security.'],
            ['John Locke', 'English philosopher (1632–1704) whose defense of natural rights, consent of the governed, and the right of revolution shaped modern constitutionalism.'],
            ['natural rights', 'Universal rights—such as life, liberty, and property—believed to belong to all human beings by nature rather than being granted by a monarch.'],
            ['social contract', 'An implicit or explicit agreement in which individuals consent to form a government in exchange for protection of their security or rights.'],
            ['Montesquieu', 'French political philosopher (1689–1755) who analyzed comparative governments and argued that dividing state authority prevents despotism.'],
            ['separation of powers', 'The constitutional division of government authority among distinct legislative, executive, and judicial branches so each checks the others.'],
            ['tabula rasa', 'John Locke’s concept of the mind as a "blank slate" at birth, implying that human character and knowledge are formed by experience and education.'],
            ['Jean-Jacques Rousseau', 'Geneva-born philosopher (1712–1778) who argued in The Social Contract that legitimate political authority rests with the people as a whole.'],
            ['general will', 'Rousseau’s concept of the collective interest of the entire citizenry, which he argued should guide lawmaking above private self-interest.'],
            ['popular sovereignty', 'The principle that political power belongs to the people, who grant and can withdraw authority from their rulers.'],
            ['Voltaire', 'Pen name of François-Marie Arouet (1694–1778), French writer and satirist famous for defending civil liberties, free expression, and religious tolerance.'],
            ['religious tolerance', 'The principle that individuals should be free to practice—or reject—religious beliefs without state coercion or legal discrimination.'],
            ['deism', 'An Enlightenment religious outlook holding that reason and observation confirm a creator God who set the universe in motion without performing miracles.'],
            ['freedom of speech', 'The right to express political, philosophical, and religious ideas publicly without government censorship or punishment.']
          ],
          ['hist-g10-u2-enlightenment-matrix'],
          [
            P(
              'Thomas Hobbes, Leviathan (1651)',
              'Political Treatise (Comparing Viewpoints)',
              'Examine how Hobbes used the chaos of the English Civil War to argue that only an undivided sovereign can prevent a "war of every man against every man."'
            ),
            P(
              'John Locke, Two Treatises of Government (1689)',
              'Political Treatise (Comparing Viewpoints)',
              'Contrast Locke’s claim that citizens retain the right to dissolve a government that threatens their natural rights with Hobbes’s demand for obedience.'
            )
          ]
        ),
        S(
          'Economics, Women\'s Rights & Spread of Ideas',
          [
            'In The Wealth of Nations (1776), Scottish economist Adam Smith challenged mercantilism by arguing that a free market guided by laissez-faire policies, competition, and the invisible hand generates greater wealth than state-regulated monopolies.',
            'Smith also demonstrated how the division of labor—breaking production into specialized tasks—dramatically increased output, laying intellectual foundations for modern industrial capitalism.',
            'Enlightenment ideas circulated rapidly across Europe through coffeehouses, printed pamphlets, and Parisian salons hosted by educated women, even as many male philosophes continued to exclude women from political citizenship.',
            'British writer Mary Wollstonecraft confronted this contradiction in A Vindication of the Rights of Woman (1792), arguing that women possess the same capacity for reason as men and deserve equal education and legal standing.',
            'Meanwhile, enlightened despots such as Frederick the Great of Prussia and Catherine the Great of Russia adopted selective reforms—such as legal codification and religious toleration—while preserving serfdom and autocratic rule.'
          ],
          [
            ['Adam Smith', 'Scottish moral philosopher and economist (1723–1790) widely regarded as the founder of classical free-market economics.'],
            ['laissez-faire', 'An economic doctrine advocating minimal government interference in trade, prices, and production.'],
            ['free market', 'An economic system in which prices, production, and distribution are determined by supply, demand, and voluntary exchange rather than state command.'],
            ['Mary Wollstonecraft', 'British philosopher and writer (1759–1797) who pioneered modern feminist argument by demanding equal education and rational rights for women.'],
            ['salons', 'Informal intellectual gatherings, often hosted by elite women in 18th-century Paris, where philosophers, scientists, and writers debated reformist ideas.'],
            ['enlightened despots', 'Absolute monarchs who adopted selected Enlightenment reforms—such as legal modernization or religious toleration—without limiting their own sovereignty.'],
            ['The Wealth of Nations', 'Adam Smith’s landmark 1776 treatise critiquing mercantilism and explaining how free trade and productivity drive national prosperity.'],
            ['invisible hand', 'Smith’s metaphor for how individuals pursuing their own economic self-interest in a competitive market unintentionally promote society’s broader good.'],
            ['division of labor', 'The specialization of workers into narrow, repetitive tasks within a production process to increase efficiency and output.'],
            ['A Vindication of the Rights of Woman', 'Mary Wollstonecraft’s 1792 manifesto arguing that women’s apparent inferiority stems from denied education rather than natural incapacity.'],
            ['Frederick the Great', 'King of Prussia (r. 1740–1786) who corresponded with Voltaire, promoted religious toleration and legal reform, yet maintained aristocratic serfdom.'],
            ['Catherine the Great', 'Empress of Russia (r. 1762–1796) who patronized French philosophes and expanded Russian territory while strengthening noble control over serfs.']
          ],
          ['hist-g10-u2-timeline'],
          [
            P(
              'Mary Wollstonecraft, A Vindication of the Rights of Woman (1792)',
              'Philosophical Manifesto (Comparing Viewpoints)',
              'Analyze how Wollstonecraft turned Enlightenment claims about universal reason against male theorists who confined women to domestic dependence.'
            ),
            P(
              'Adam Smith, The Wealth of Nations (1776)',
              'Economic Treatise (Comparing Viewpoints)',
              'Explore how Smith’s critique of state-chartered monopolies and defense of free exchange paralleled political arguments against arbitrary royal control.'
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
          'Explain how Britain’s Seven Years’ War debt led to the Stamp Act and colonial protests under the slogan "no taxation without representation."',
          'How did Thomas Paine (Common Sense) and Thomas Jefferson’s Declaration of Independence (1776) translate Lockean natural rights into an argument for breaking from Britain?',
          'Compare the weaknesses of the Articles of Confederation with how the U.S. Constitution used federalism, checks and balances, and the Bill of Rights to structure a durable republic.',
          'Describe how tax exemptions and voting inequalities among France’s Three Estates created deadlock when Louis XVI summoned the Estates-General.',
          'Trace the rapid escalation from the Tennis Court Oath and the National Assembly to the Storming of the Bastille (1789) and the Declaration of the Rights of Man.',
          'Explain how Olympe de Gouges challenged the limits of revolutionary universalism while the Jacobins, Maximilien Robespierre, and the Committee of Public Safety justified the Reign of Terror and the guillotine.',
          'Analyze the role of Louis XVI & Marie Antoinette’s resistance and foreign war in pushing the French Revolution from constitutional monarchy toward radical republicanism.'
        ],
        timelineOrder: [
          'Following the Seven Years’ War, Britain imposes the Stamp Act (1765) on its North American colonies, sparking coordinated resistance to imperial taxation without parliamentary representation.',
          'Thomas Paine’s Common Sense and the Declaration of Independence (1776) articulate Enlightenment arguments for popular sovereignty and colonial separation from Britain.',
          'French delegates of the Third Estate form the National Assembly, take the Tennis Court Oath, and Parisian crowds carry out the Storming of the Bastille (1789), followed by the Declaration of the Rights of Man.',
          'Radical Jacobins led by Maximilien Robespierre and the Committee of Public Safety execute Louis XVI and Marie Antoinette and launch the Reign of Terror (1793–1794).',
          'After Robespierre’s execution in 1794, France’s moderate Directory struggles with economic crisis and political instability, paving the way for military takeover in 1799.'
        ],
        visualAnalysis: [
          'Examine the Three Estates political cartoon (hist-g10-u2-political-cartoon). What visual details does the artist use to criticize the fiscal and social burden placed on the Third Estate, and how did such imagery mobilize revolutionary sentiment?',
          'Analyze the Three Estates data chart (hist-g10-u2-three-estates-chart). Comparing population share, land ownership, and tax obligations across the First, Second, and Third Estates, why was voting "by order" in the Estates-General structurally unacceptable to reformers?'
        ],
        checkUnderstanding: [
          'Why did the global Seven Years’ War trigger imperial fiscal crises in both Britain and France, yet produce a colonial war of independence in North America and an internal social upheaval in France?',
          'How did French military and financial support for the American Revolution deepen the Bourbon monarchy’s own bankruptcy?',
          'Why did the American Revolution preserve much of its existing colonial social hierarchy, whereas the French Revolution dismantled feudal privileges, church authority, and the monarchy itself?',
          'How did foreign invasion and internal counterrevolution convince Robespierre and the Committee of Public Safety that revolutionary survival required the Reign of Terror?'
        ],
        discussion: [
          'Both the Declaration of Independence (1776) and the Declaration of the Rights of Man (1789) proclaimed universal rights while excluding women and enslaved people. Which revolution faced sharper internal challenges to those exclusions, and why?',
          'Compare the constitutional outcome of the American Revolution (the 1787 U.S. Constitution and Bill of Rights) with the trajectory of the French Revolution through 1799. Which factors—geographic, social, or geopolitical—best explain why one stabilized early while the other turned radical?'
        ],
        writingPrompt: 'Write a well-structured comparative paragraph explaining why the American and French Revolutions, though inspired by similar Enlightenment principles, followed such different political paths between 1775 and 1799. Address social structure, fiscal crisis, and constitutional outcomes using at least four vocabulary terms.'
      }),
      [
        S(
          'The American Revolution (Global Context)',
          [
            'Britain’s victory in the global Seven Years’ War (1756–1763) left the crown with massive Seven Years’ War debt, prompting Parliament to levy direct colonial taxes such as the Stamp Act (1765) and provoking resistance under the rallying cry "no taxation without representation."',
            'Thomas Paine (Common Sense) and Thomas Jefferson’s Declaration of Independence (1776) translated Lockean social-contract theory and natural rights into a public case for colonial self-rule, inspiring reformers across the Atlantic world.',
            'The American Revolution quickly became a global imperial conflict as France, Spain, and the Dutch Republic intervened against Britain—draining French royal finances and exposing European soldiers, including future French revolutionaries, to republican politics.',
            'After the loose Articles of Confederation proved too weak to manage war debt or interstate commerce, delegates drafted the U.S. Constitution (1787), blending federalism with Montesquieu-inspired checks and balances.',
            'To secure ratification, the new republic added the Bill of Rights (1791), codifying protections for speech, religion, and due process while leaving slavery intact and restricting voting largely to propertied white men.'
          ],
          [
            ['American Revolution', 'The 1775–1783 anti-colonial war and political upheaval in which thirteen British North American colonies won independence and established a constitutional republic.'],
            ['no taxation without representation', 'Colonial slogan asserting that Parliament could not legitimately tax British subjects who lacked elected representatives in the legislature.'],
            ['Thomas Jefferson', 'American statesman and principal author of the Declaration of Independence (1776), who drew heavily on John Locke’s theory of natural rights.'],
            ['Declaration of Independence (1776)', 'The founding proclamation of the United States asserting that all men hold unalienable rights and may alter or abolish a government that violates them.'],
            ['U.S. Constitution', 'The 1787 supreme framework of American government establishing a federal republic with divided powers and an elected presidency.'],
            ['Bill of Rights', 'The first ten amendments to the U.S. Constitution (ratified 1791), guaranteeing individual civil liberties such as free speech, press, and trial by jury.'],
            ['Seven Years\' War debt', 'The enormous fiscal burden Britain accumulated fighting France globally from 1756 to 1763, driving new imperial taxes in North America.'],
            ['Stamp Act', 'The 1765 British tax requiring paid government stamps on colonial legal documents, newspapers, and pamphlets, uniting colonists in boycott and protest.'],
            ['Thomas Paine (Common Sense)', 'English-born radical whose January 1776 pamphlet Common Sense used plain language to attack hereditary monarchy and urge immediate American independence.'],
            ['Articles of Confederation', 'The first U.S. governing charter (1781–1789), which created a weak central government unable to levy taxes or regulate trade effectively.'],
            ['federalism', 'A constitutional system dividing sovereign authority between a national government and constituent state or regional governments.'],
            ['checks and balances', 'Constitutional mechanisms enabling each branch of government to limit the others’ power and prevent authoritarian concentration.']
          ],
          ['hist-g10-u2-atlantic-revs-map'],
          [
            P(
              'Declaration of Independence (1776)',
              'Founding Proclamation (Comparing Viewpoints)',
              'Trace how Jefferson fused Lockean natural rights with a formal indictment of King George III to justify colonial secession before an international audience.'
            ),
            P(
              'Thomas Paine, Common Sense (1776)',
              'Political Pamphlet (Comparing Viewpoints)',
              'Compare Paine’s blunt rejection of hereditary monarchy and appeal to ordinary readers with the formal diplomatic prose of the Declaration.'
            )
          ]
        ),
        S(
          'The French Revolution & Reign of Terror',
          [
            'Deepening royal debt—worsened by French aid to the American Revolution—and bad harvests forced Louis XVI & Marie Antoinette to summon the Estates-General in 1789, exposing rigid inequalities among France’s Three Estates.',
            'Locked out of traditional voting procedures, Third Estate deputies formed the National Assembly and swore the Tennis Court Oath, while urban crowds carried out the Storming of the Bastille (1789) and peasants revolted against feudal dues.',
            'In August 1789, the National Assembly issued the Declaration of the Rights of Man, proclaiming legal equality and popular sovereignty, yet Olympe de Gouges soon exposed its gender exclusions in her 1791 Declaration of the Rights of Woman.',
            'As foreign monarchies invaded France and royalist resistance grew, radical Jacobins led by Maximilien Robespierre and the Committee of Public Safety abolished the monarchy, executed the royal family, and unleashed the Reign of Terror (1793–1794), sending tens of thousands to the guillotine.',
            'Although the Terror mobilized a massive citizen army and stabilized the republic’s borders, its political purges alienated allies and ended with Robespierre’s own execution in 1794, leaving a fragile republic vulnerable to authoritarian takeover.'
          ],
          [
            ['Three Estates', 'Prerevolutionary France’s rigid legal order dividing society into the First Estate (clergy), Second Estate (nobility), and Third Estate (commoners, ~98% of the population).'],
            ['Estates-General', 'France’s traditional representative assembly of the Three Estates, summoned by Louis XVI in 1789 for the first time since 1614 to address royal bankruptcy.'],
            ['National Assembly', 'The breakaway legislature formed by Third Estate delegates in June 1789, claiming to represent the French nation and write a constitution.'],
            ['Storming of the Bastille (1789)', 'The July 14, 1789 seizure of a royal fortress-prison in Paris by armed citizens, symbolizing the collapse of royal absolutism.'],
            ['Declaration of the Rights of Man', 'The 1789 National Assembly charter declaring that all male citizens are born free and equal in rights and that sovereignty resides in the nation.'],
            ['Reign of Terror', 'The radical 1793–1794 phase of the French Revolution in which the Jacobin government suppressed suspected internal enemies through mass arrests and executions.'],
            ['guillotine', 'A mechanical beheading device adopted during the French Revolution as a standardized, supposedly egalitarian method of capital punishment.'],
            ['Louis XVI & Marie Antoinette', 'The Bourbon king and Austrian-born queen of France whose resistance to reform, flight attempt, and execution in 1793 marked the end of the Old Regime.'],
            ['Tennis Court Oath', 'The June 1789 pledge by National Assembly delegates not to disband until they had drafted a written constitution for France.'],
            ['Jacobins', 'The radical political club that dominated France’s National Convention during 1793–1794, advocating centralized republicanism and egalitarian mobilization.'],
            ['Maximilien Robespierre', 'Jacobin leader and chief architect of the Reign of Terror who argued that "virtue" required "terror" to defend the republic before being executed himself in 1794.'],
            ['Committee of Public Safety', 'The twelve-man executive body created in 1793 that directed France’s war effort, economic controls, and revolutionary tribunals during the Terror.'],
            ['Olympe de Gouges', 'French playwright and activist (1748–1793) executed during the Terror after publishing the Declaration of the Rights of Woman and of the Female Citizen.']
          ],
          ['hist-g10-u2-three-estates-chart', 'hist-g10-u2-political-cartoon'],
          [
            P(
              'Declaration of the Rights of Man and of the Citizen (1789)',
              'Constitutional Charter (Comparing Viewpoints)',
              'Identify how the National Assembly encoded Enlightenment ideals of legal equality, free expression, and popular sovereignty into French revolutionary law.'
            ),
            P(
              'Olympe de Gouges, Declaration of the Rights of Woman (1791)',
              'Feminist Manifesto (Comparing Viewpoints)',
              'Compare de Gouges’s point-by-point rewriting of the 1789 Declaration to demand full legal, property, and political equality for women.'
            )
          ]
        )
      ]
    ),
    C(
      'Napoleon & the Haitian Revolution (1791 – 1815)',
      'How did Napoleon\'s empire reshape Europe while enslaved people in Haiti carried Enlightenment rights further than France itself?',
      R({
        vocabCheck: [
          'Explain how Napoleon Bonaparte used the coup d\'état (1799) to end Directory instability and consolidate power as Emperor while preserving select revolutionary gains.',
          'How did the Napoleonic Code standardize legal equality for male citizens while restricting women’s legal rights and reinstating colonial slavery?',
          'Analyze how the Continental System and the disastrous Russian campaign (1812) undermined French hegemony before Napoleon’s final defeat at Waterloo (1815).',
          'Explain how French conquests inadvertently spread nationalism across Europe, and how Klemens von Metternich and the Congress of Vienna sought to restore a conservative balance of power.',
          'Describe how the sugar plantation economy of Saint-Domingue created sharp divisions among enslaved Africans, white planters, and gens de couleur libres (free people of color).',
          'Trace how Toussaint Louverture’s leadership and France’s 1794 abolition of slavery shaped the Haitian Revolution before Napoleon attempted to reimpose French control.',
          'Explain how Jean-Jacques Dessalines’s victory led to 1804 Independence and established Haiti as the world’s first Black republic.'
        ],
        timelineOrder: [
          'Enslaved people in northern Saint-Domingue launch an organized uprising (1791), initiating the Haitian Revolution amid political turmoil in metropolitan France.',
          'Facing British and Spanish intervention in the Caribbean, the French National Convention decrees the abolition of slavery across French colonies (1794), aligning with Toussaint Louverture’s forces.',
          'Napoleon Bonaparte seizes power in France through the coup d\'état (1799), later promulgating the Napoleonic Code (1804) and sending an expedition to reassert control over Saint-Domingue.',
          'After French forces are defeated by Haitian armies and yellow fever, Jean-Jacques Dessalines proclaims 1804 Independence, creating the first Black republic.',
          'Following Napoleon’s failed Russian campaign (1812) and defeat at Waterloo (1815), European diplomats at the Congress of Vienna redraw borders to restore monarchies and a balance of power.'
        ],
        visualAnalysis: [
          'Examine the map of Napoleon’s European empire and campaigns (hist-g10-u2-napoleon-europe-map). How did France’s geographic reach by 1812 both enforce the Continental System against Britain and overextend Napoleon’s supply lines during the Russian campaign?',
          'Using the same map (hist-g10-u2-napoleon-europe-map), explain how French occupation of German and Italian territories inadvertently stimulated local nationalism against foreign rule.'
        ],
        checkUnderstanding: [
          'Why did many French citizens initially welcome Napoleon’s 1799 coup d\'état after a decade of revolutionary upheaval, and which revolutionary reforms did he keep versus reverse?',
          'How did the Haitian Revolution expose the central hypocrisy of French revolutionary universalism—especially when Napoleon moved to restore slavery in French Caribbean colonies?',
          'Why did the Congress of Vienna’s conservative balance of power succeed in preventing a Europe-wide war for decades even as nationalism and liberalism continued to spread underground?',
          'How did Haiti’s 1804 independence reverberate across the Atlantic world, inspiring enslaved people while terrifying slaveholding powers in the United States, Britain, and Spain?'
        ],
        discussion: [
          'Historians debate whether Napoleon was the "preserver" or the "destroyer" of the French Revolution. Which interpretation is stronger when you weigh the Napoleonic Code against his imperial autocracy and Caribbean policy?',
          'Why is the Haitian Revolution often called the most radical of the Atlantic Revolutions, and how did its commitment to universal abolition surpass both the American and French Revolutions?'
        ],
        writingPrompt: 'Write a well-structured comparative paragraph contrasting Napoleon’s imperial order in France and Europe with the emancipation achieved by the Haitian Revolution between 1791 and 1815. Explain how each responded to Enlightenment ideals of liberty and legal equality, using at least four vocabulary terms.'
      }),
      [
        S(
          'Napoleon Bonaparte & the Congress of Vienna',
          [
            'Seizing power in the coup d\'état (1799), general Napoleon Bonaparte ended Directory chaos, crowned himself Emperor in 1804, and promulgated the Napoleonic Code—establishing uniform secular law and merit-based advancement for men while curtailing women’s property rights.',
            'Through rapid military campaigns, Napoleon redrew Europe’s map, abolishing feudalism in conquered German and Italian states while inadvertently sparking local nationalism against French taxation and conscription.',
            'Seeking to cripple Britain economically, Napoleon imposed the Continental System trade blockade, which strained European economies and drew France into a devastating, overextended Russian campaign (1812).',
            'Defeated by a European coalition and finally routed at Waterloo (1815), Napoleon was exiled to Saint Helena, ending twenty-five years of revolutionary and Napoleonic warfare.',
            'At the Congress of Vienna (1814–1815), Austrian statesman Klemens von Metternich and allied monarchs restored legitimate dynasties and engineered a conservative balance of power to contain France and suppress future revolutions.'
          ],
          [
            ['Napoleon Bonaparte', 'French military commander and emperor (1769–1821) who consolidated the French Revolution’s administrative reforms while building a vast European empire.'],
            ['Napoleonic Code', 'The 1804 French civil code establishing legal equality for adult men, religious toleration, and property rights while subordinating women to male heads of household.'],
            ['nationalism', 'A political ideology emphasizing shared language, history, and collective identity, often demanding national self-determination against dynastic or foreign rule.'],
            ['Waterloo (1815)', 'The June 1815 battle in modern-day Belgium where British and Prussian forces decisively defeated Napoleon after his brief return from exile.'],
            ['Congress of Vienna', 'The 1814–1815 diplomatic summit of European powers that redrew continental borders after Napoleon’s fall to restore monarchies and prevent future wars.'],
            ['coup d\'état (1799)', 'Napoleon’s sudden November 1799 seizure of power (the Coup of 18 Brumaire) that overthrew the French Directory and established the Consulate.'],
            ['Continental System', 'Napoleon’s 1806–1814 economic blockade forbidding European states under French influence from trading with Great Britain.'],
            ['Russian campaign (1812)', 'Napoleon’s catastrophic invasion of Russia, during which Russian scorched-earth tactics and winter destroyed most of the Grande Armée.'],
            ['Klemens von Metternich', 'Austrian foreign minister (1773–1859) and chief architect of the Congress of Vienna who championed conservatism and suppression of liberal revolutions.'],
            ['balance of power', 'A diplomatic strategy in which states distribute territory and alliances so no single nation can dominate the European continent.']
          ],
          ['hist-g10-u2-napoleon-europe-map'],
          [
            P(
              'Napoleonic Code (1804) Excerpts',
              'Civil Law Code (Comparing Viewpoints)',
              'Examine how the Code guaranteed civil equality and property security for Frenchmen while legally restricting wives and daughters under patriarchal authority.'
            ),
            P(
              'Congress of Vienna Diplomatic Goals (1815)',
              'Diplomatic Accord (Comparing Viewpoints)',
              'Compare Metternich’s emphasis on royal legitimacy and European equilibrium with the revolutionary principles Napoleon’s armies had carried across borders.'
            )
          ]
        ),
        S(
          'The Haitian Revolution (1791 – 1804)',
          [
            'France’s Caribbean colony of Saint-Domingue was the world’s richest sugar and coffee producer, built on a brutal sugar plantation economy where roughly half a million enslaved Africans vastly outnumbered white colonists and gens de couleur libres (free people of color).',
            'Inspired by Enlightenment rights debates and divided colonial loyalties during the French Revolution, enslaved people launched a massive 1791 uprising—the start of the Haitian Revolution—that forced France’s National Convention to decree the abolition of slavery in 1794.',
            'Formerly enslaved commander Toussaint Louverture outmaneuvered French, Spanish, and British forces, unified the island, and issued an 1801 constitution abolishing slavery permanently while keeping Saint-Domingue formally linked to France.',
            'Determined to restore colonial plantation profits, Napoleon sent a massive expedition in 1802 that captured Louverture and sought to reimpose slavery, sparking renewed anticolonial war.',
            'Under general Jean-Jacques Dessalines, Haitian forces defeated the disease-weakened French army and proclaimed 1804 Independence, establishing Haiti as the world’s first Black republic and the second independent nation in the Americas.'
          ],
          [
            ['Saint-Domingue', 'France’s lucrative Caribbean colony on western Hispaniola (modern Haiti), whose sugar and coffee exports made it the jewel of the 18th-century French empire.'],
            ['Haitian Revolution', 'The 1791–1804 anti-slavery and anticolonial revolution in Saint-Domingue—the only successful large-scale slave revolt to establish an independent nation-state.'],
            ['Toussaint Louverture', 'Formerly enslaved military strategist and statesman (1743–1803) who organized Haitian forces, defeated European armies, and abolished slavery across Hispaniola.'],
            ['abolition of slavery', 'The legal termination of chattel slavery, enacted by Saint-Domingue’s revolutionaries and ratified by France in 1794 before being permanently secured by Haitian independence.'],
            ['first Black republic', 'Haiti’s historic status upon independence in 1804 as the world’s first sovereign republic governed by formerly enslaved people and their descendants.'],
            ['gens de couleur libres (free people of color)', 'Free people of African and mixed ancestry in Saint-Domingue who owned property and demanded political equality with white colonists during the French Revolution.'],
            ['sugar plantation economy', 'Saint-Domingue’s intensive, export-oriented agricultural system that relied on deadly forced labor and constant Atlantic slave imports.'],
            ['Jean-Jacques Dessalines', 'Haitian military leader and former enslaved person who defeated Napoleon’s expeditionary army and declared Haitian independence on January 1, 1804.'],
            ['1804 Independence', 'The January 1, 1804 proclamation severing Haiti from French colonial rule, permanently outlawing slavery and renaming Saint-Domingue after its Indigenous Taíno name, Ayiti.']
          ],
          [],
          [
            P(
              'Toussaint Louverture, Letters & 1801 Constitution',
              'Revolutionary Correspondence / Constitution (Comparing Viewpoints)',
              'Analyze how Louverture used French republican language of liberty and citizenship to defend universal emancipation while negotiating autonomy within the French Empire.'
            ),
            P(
              'Haitian Declaration of Independence (1804)',
              'Founding Proclamation (Comparing Viewpoints)',
              'Contrast Dessalines’s uncompromising rejection of French colonial rule and pledge never to permit slavery again with Louverture’s earlier efforts to remain autonomous inside France.'
            )
          ]
        )
      ]
    )
  ]
};
