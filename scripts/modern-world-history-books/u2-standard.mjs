// u2-standard.mjs — Grade 10 Modern World History [Standard], Unit 2
// Enlightenment & Atlantic Revolutions (~1650 – 1815)
// 3 chapters (Ch. 2, Ch. 3, Ch. 4), 6 sections.
import { S, C, R, P } from './authoring.mjs';

export default {
  title: 'Unit 2: Enlightenment & Atlantic Revolutions',
  summary:
    'How Enlightenment thinkers used reason to challenge absolute monarchy and mercantilism, and how their ideas—along with their contradictions—fueled the American, French, and Haitian Revolutions and reshaped Europe through Napoleon and the Congress of Vienna (~1650 – 1815).',
  chapters: [
    C(
      'The Enlightenment & New Political Ideas (~1650 – ~1790)',
      'How did Enlightenment thinkers apply reason to government, economics, and human rights—and where did their ideas fall short?',
      R({
        vocabCheck: [
          'Explain how Enlightenment thinkers used reason to challenge traditional claims of absolute monarchy.',
          'Contrast how Thomas Hobbes and John Locke each defined the social contract and the purpose of government.',
          'Give an example of how separation of powers, as proposed by Montesquieu, protects natural rights.',
          'Describe how Adam Smith’s idea of laissez-faire and a free market differed from European mercantilism.',
          'Explain how salons helped spread new ideas and why Mary Wollstonecraft argued that Enlightenment rights should include women.',
          'Evaluate the limits of enlightened despots who adopted select reforms while keeping absolute political control.'
        ],
        checkUnderstanding: [
          'Why did John Locke argue that citizens have the right to replace a government, whereas Thomas Hobbes favored a strong, undivided ruler?',
          'How did Adam Smith’s view of national wealth challenge the mercantilist policies of 18th-century European states?',
          'Where did Enlightenment ideals of universal reason and equality fall short in practice regarding women and colonized or enslaved people?'
        ],
        discussion: [
          'Which Enlightenment idea—Locke’s natural rights, Montesquieu’s separation of powers, Smith’s free market, or Wollstonecraft’s call for women’s education—had the greatest long-term impact on modern society? Defend your choice with historical reasoning.'
        ]
      }),
      [
        S(
          'Origins of the Enlightenment & Political Thinkers',
          [
            'Growing out of the Scientific Revolution, the 17th- and 18th-century Enlightenment encouraged thinkers to use reason and observation to question inherited traditions, church authority, and absolute monarchy.',
            'Thomas Hobbes argued in Leviathan (1651) that humans are naturally self-interested and need a powerful ruler under a social contract to prevent chaos and civil war.',
            'John Locke countered in Two Treatises of Government (1689) that people possess natural rights to life, liberty, and property, and that a legitimate government rules only by consent of the governed.',
            'Baron de Montesquieu argued in The Spirit of the Laws (1748) that dividing government into legislative, executive, and judicial branches through a separation of powers prevents tyranny.'
          ],
          [
            [
              'Enlightenment',
              'An 18th-century European intellectual movement that emphasized reason, individual liberty, and scientific thinking to reform government and society.'
            ],
            [
              'reason',
              'The use of logic, evidence, and critical thinking—rather than custom or unquestioned authority—to understand the world and solve human problems.'
            ],
            [
              'Thomas Hobbes',
              'An English philosopher (1588–1679) who argued in Leviathan that people must surrender freedom to a strong sovereign ruler to escape a violent state of nature.'
            ],
            [
              'John Locke',
              'An English philosopher (1632–1704) who argued that all people are born with natural rights and may overthrow a government that fails to protect them.'
            ],
            [
              'natural rights',
              'Fundamental rights—such as life, liberty, and property—that belong to every human being by birth and cannot be legitimately taken away by a ruler.'
            ],
            [
              'social contract',
              'An agreement, real or implied, between a society and its government defining the rights and duties of both rulers and citizens.'
            ],
            [
              'Montesquieu',
              'A French political thinker (1689–1755) who advocated dividing political authority among separate branches so no single ruler or group could dominate.'
            ],
            [
              'separation of powers',
              'A system of government in which legislative, executive, and judicial powers are divided among distinct branches that check and balance one another.'
            ]
          ],
          ['hist-g10-u2-enlightenment-matrix'],
          [
            P(
              'Thomas Hobbes, Leviathan (1651)',
              'Political Treatise · Comparing Viewpoints',
              'Writing after the English Civil War, Hobbes compares life without strong authority to a state of constant war and urges subjects to obey a single sovereign. How does his fear of disorder shape his view of the social contract?'
            ),
            P(
              'John Locke, Two Treatises of Government (1689)',
              'Political Treatise · Comparing Viewpoints',
              'Locke argues that people form governments solely to safeguard their life, liberty, and property—and retain the right to alter or replace rulers who abuse that trust. How does Locke’s social contract directly challenge Hobbes?'
            )
          ]
        ),
        S(
          "Economics, Women's Rights & Spread of Ideas",
          [
            'In The Wealth of Nations (1776), Scottish thinker Adam Smith criticized mercantilist monopolies and argued that a free market guided by supply, demand, and laissez-faire policies generates greater prosperity.',
            'Enlightenment ideas spread rapidly through print culture—books, pamphlets, and Diderot’s Encyclopedia—as well as urban coffeehouses and salons hosted by educated women in Paris and other European cities.',
            'Although many male philosophers excluded women from public life, Mary Wollstonecraft argued in A Vindication of the Rights of Woman (1792) that women share the same capacity for reason as men and deserve equal education and legal rights.',
            'Several European monarchs—known as enlightened despots, such as Frederick the Great of Prussia and Catherine the Great of Russia—supported religious toleration or legal reforms while refusing to give up absolute power.'
          ],
          [
            [
              'Adam Smith',
              'A Scottish economist (1723–1790) whose book The Wealth of Nations laid the foundation for modern capitalism by arguing for competition and limited state interference.'
            ],
            [
              'laissez-faire',
              'An economic principle (French for “let do”) holding that governments should minimize regulations and allow businesses and trade to operate freely.'
            ],
            [
              'free market',
              'An economic system in which prices, wages, and production are determined by voluntary exchange and competition rather than royal monopolies or state control.'
            ],
            [
              'Mary Wollstonecraft',
              'An English writer and early feminist philosopher (1759–1797) who argued that women must receive the same education and rational rights as men.'
            ],
            [
              'salons',
              'Informal social gatherings, often hosted by aristocratic women in 18th-century France, where writers, scientists, and philosophers debated Enlightenment ideas.'
            ],
            [
              'enlightened despots',
              'Absolute monarchs in 18th-century Europe who adopted select Enlightenment reforms in education, law, or toleration without sharing political power.'
            ]
          ],
          [],
          [
            P(
              'Mary Wollstonecraft, A Vindication of the Rights of Woman (1792)',
              'Philosophical Essay · Pairing Sources',
              'Wollstonecraft argues that denying women education trains them for dependence rather than citizenship, weakening all of society. How does she turn Enlightenment arguments about reason against male philosophers who excluded women?'
            ),
            P(
              'Adam Smith, The Wealth of Nations (1776)',
              'Economic Treatise · Pairing Sources',
              'Smith contends that individuals pursuing their own economic interest in open competition create national wealth more effectively than government-regulated monopolies. How do Smith and Wollstonecraft both challenge entrenched privilege in different spheres?'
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
          'Explain how the slogan “no taxation without representation” reflected Enlightenment ideas about consent of the governed during the American Revolution.',
          'Describe how Thomas Jefferson used Lockean natural rights in the Declaration of Independence (1776), and how the U.S. Constitution and Bill of Rights put Enlightenment political theory into practice.',
          'Show how inequality among France’s Three Estates led to conflict at the Estates-General and the formation of the National Assembly.',
          'Explain the symbolic and political significance of the Storming of the Bastille (1789) and the Declaration of the Rights of Man.',
          'Analyze how foreign wars and internal fear pushed the French Revolution into the Reign of Terror and widespread use of the guillotine.'
        ],
        checkUnderstanding: [
          'Why did the American Revolution result in a stable constitutional republic while the French Revolution descended into radical upheaval and the Reign of Terror?',
          'In what ways did both the Declaration of Independence (1776) and the Declaration of the Rights of Man (1789) leave major groups excluded from full citizenship?',
          'How did events in the American Revolution—including French military and financial support—help trigger France’s own revolutionary crisis?'
        ],
        discussion: [
          'Compare the American and French Revolutions as tests of Enlightenment ideals: which revolution made more sweeping changes to society, and what were the costs of those changes?'
        ]
      }),
      [
        S(
          'The American Revolution (Global Context)',
          [
            'After the Seven Years’ War (1756–1763), Britain taxed its North American colonies to pay war debts, sparking the American Revolution as colonists protested “no taxation without representation” and imperial trade limits.',
            'Drafted by Thomas Jefferson, the Declaration of Independence (1776) framed colonial separation in Enlightenment terms, asserting that all people hold unalienable rights and may alter an unjust government.',
            'Aided by France and Spain, the newly independent United States adopted the U.S. Constitution (1787) and Bill of Rights (1791), applying separation of powers and protected liberties—yet leaving slavery intact and limiting voting rights mainly to propertied white men.',
            'Worldwide, the American Revolution inspired reformers across Europe and the Americas by proving that a colonial population could overthrow a monarchy and establish a written constitutional republic.'
          ],
          [
            [
              'American Revolution',
              'The 1775–1783 war and political upheaval in which thirteen British colonies in North America won independence and formed the United States.'
            ],
            [
              'no taxation without representation',
              'A colonial protest slogan arguing that Parliament had no right to tax British subjects who had no elected representatives in Parliament.'
            ],
            [
              'Thomas Jefferson',
              'An American statesman and Enlightenment thinker (1743–1826) who served as the principal author of the Declaration of Independence.'
            ],
            [
              'Declaration of Independence (1776)',
              'The founding American document, adopted July 4, 1776, that justified independence from Britain using Enlightenment principles of natural rights and popular sovereignty.'
            ],
            [
              'U.S. Constitution',
              'The 1787 supreme law of the United States that established a federal republic with checks and balances and a separation of powers.'
            ],
            [
              'Bill of Rights',
              'The first ten amendments to the U.S. Constitution, ratified in 1791 to guarantee individual freedoms such as speech, religion, and due process.'
            ]
          ],
          ['hist-g10-u2-atlantic-revs-map'],
          [
            P(
              'Declaration of Independence (1776)',
              'Founding Charter · Pairing Sources',
              'Jefferson declares that governments derive “their just powers from the consent of the governed” while listing grievances against King George III. How does this document translate John Locke’s philosophy into a global political argument?'
            ),
            P(
              'Thomas Paine, Common Sense (1776)',
              'Revolutionary Pamphlet · Pairing Sources',
              'Written in plain, urgent language for ordinary readers, Paine mocks hereditary monarchy and urges immediate independence. How does Paine’s tone and audience complement the formal legal reasoning of the Declaration of Independence?'
            )
          ]
        ),
        S(
          'The French Revolution & Reign of Terror',
          [
            'By 1789, France faced severe debt, rising bread prices, and deep resentment over the Three Estates system, in which the clergy and nobility enjoyed tax exemptions while the Third Estate—over 95 percent of the population—paid most taxes.',
            'When King Louis XVI summoned the Estates-General in 1789, Third Estate delegates broke away to form the National Assembly, and Parisian crowds launched popular uprisings with the Storming of the Bastille (1789).',
            'The National Assembly abolished feudal privileges and issued the Declaration of the Rights of Man (1789), proclaiming equal legal rights for male citizens, though women and enslaved people in French colonies remained excluded.',
            'As neighboring monarchies invaded France and internal divisions sharpened, Maximilien Robespierre and the Jacobins led the Reign of Terror (1793–1794), executing tens of thousands of suspected enemies by guillotine before moderate leaders restored conservative order.'
          ],
          [
            [
              'Three Estates',
              'The rigid social orders of pre-revolutionary France: the First Estate (clergy), Second Estate (nobility), and Third Estate (commoners, from peasants to urban workers and professionals).'
            ],
            [
              'Estates-General',
              'A traditional French representative assembly of all Three Estates, summoned by Louis XVI in 1789 for the first time in 175 years to address France’s financial crisis.'
            ],
            [
              'National Assembly',
              'The revolutionary legislature formed by Third Estate delegates in June 1789 that pledged to write a constitution for France.'
            ],
            [
              'Storming of the Bastille (1789)',
              'The July 14, 1789 attack by Parisian crowds on a royal fortress and prison, symbolizing the collapse of absolute monarchy and the start of the French Revolution.'
            ],
            [
              'Declaration of the Rights of Man',
              'The 1789 French revolutionary charter declaring that all men are born free and equal in rights, including liberty, property, and freedom of speech.'
            ],
            [
              'Reign of Terror',
              'The radical phase of the French Revolution (1793–1794) led by Robespierre’s Committee of Public Safety, marked by mass arrests and executions of perceived counterrevolutionaries.'
            ],
            [
              'guillotine',
              'A mechanical beheading device adopted during the French Revolution as a supposedly equal and efficient method of execution, becoming the emblem of the Reign of Terror.'
            ]
          ],
          ['hist-g10-u2-three-estates-chart'],
          [
            P(
              'Declaration of the Rights of Man and of the Citizen (1789)',
              'Revolutionary Charter · Comparing Viewpoints',
              'The National Assembly declares that law is the expression of the general will and that all male citizens are equal before the law. What revolutionary promises does it make, and who is left out of its definition of “citizen”?'
            ),
            P(
              'Olympe de Gouges, Declaration of the Rights of Woman (1791)',
              'Feminist Manifesto · Comparing Viewpoints',
              'Point by point, playwright Olympe de Gouges rewrites the 1789 Declaration to demand equal legal, property, and political rights for women. How does her critique expose the gap between revolutionary slogans and French law?'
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
          'Explain how Napoleon Bonaparte consolidated power in France and spread legal equality through the Napoleonic Code.',
          'Analyze how French conquests sparked nationalism across Europe and led to Napoleon’s final defeat at Waterloo (1815) and the Congress of Vienna.',
          'Describe how enslaved people in Saint-Domingue launched the Haitian Revolution under leaders like Toussaint Louverture.',
          'Explain why Haiti’s achievement of the abolition of slavery and its founding as the first Black republic went beyond the American and French Revolutions.'
        ],
        checkUnderstanding: [
          'How did the Napoleonic Code preserve some gains of the French Revolution while restricting women’s rights and restoring authoritarian rule?',
          'Why did European monarchs at the Congress of Vienna (1815) aim to restore a balance of power rather than allow new revolutions?',
          'How did Toussaint Louverture and Haitian revolutionaries use Enlightenment and French Revolutionary ideals to defeat European empires?'
        ],
        discussion: [
          'Why is the Haitian Revolution often called the most radical of the Atlantic Revolutions, and how did Napoleon’s response to Haiti reveal the limits of French revolutionary ideals?'
        ]
      }),
      [
        S(
          'Napoleon Bonaparte & the Congress of Vienna',
          [
            'General Napoleon Bonaparte seized power in 1799, crowned himself Emperor in 1804, and issued the Napoleonic Code, which established legal equality for men and religious toleration while curtailing women’s rights and press freedom.',
            'As Napoleon’s armies conquered much of continental Europe, they dismantled feudalism and spread French legal reforms, unintentionally awakening nationalism among peoples who resisted French rule.',
            'After a disastrous invasion of Russia and final defeat at Waterloo (1815), European powers met at the Congress of Vienna to restore monarchies, redraw borders, and maintain a conservative balance of power.'
          ],
          [
            [
              'Napoleon Bonaparte',
              'A French military commander (1769–1821) who ended revolutionary instability, ruled France as Emperor, and built a vast European empire before his final defeat in 1815.'
            ],
            [
              'Napoleonic Code',
              'France’s 1804 unified civil law code that guaranteed legal equality for men, property rights, and merit-based advancement while restricting women’s legal independence.'
            ],
            [
              'nationalism',
              'A strong sense of shared identity, culture, and loyalty to a nation—rather than a monarch or empire—that grew rapidly across Europe during and after Napoleon’s wars.'
            ],
            [
              'Waterloo (1815)',
              'The decisive June 1815 battle in present-day Belgium where British, Prussian, and allied forces permanently ended Napoleon’s rule.'
            ],
            [
              'Congress of Vienna',
              'An 1814–1815 diplomatic conference of European powers that redrew Europe’s map, restored royal dynasties, and sought to prevent future continent-wide wars or revolutions.'
            ]
          ],
          ['hist-g10-u2-napoleon-europe-map'],
          [
            P(
              'Excerpts from the Napoleonic Code (1804)',
              'Civil Law Code · Pairing Sources',
              'The code abolishes feudal birth privileges and protects private property for male citizens, yet places wives under their husbands’ legal authority. How does it blend revolutionary equality with conservative hierarchy?'
            ),
            P(
              'Congress of Vienna Diplomatic Goals (1815)',
              'Diplomatic Treaty / Memoir · Pairing Sources',
              'Austrian statesman Metternich and allied monarchs seek to contain France and suppress liberal or nationalist uprisings through a balance of power. Why did they view both Napoleon and revolutionary ideals as threats to European stability?'
            )
          ]
        ),
        S(
          'The Haitian Revolution (1791 – 1804)',
          [
            'In the wealthy French sugar colony of Saint-Domingue, enslaved Africans outnumbered white planters ten to one and launched the Haitian Revolution in 1791, inspired by resistance traditions and news of the French Revolution.',
            'Led by Toussaint Louverture, formerly enslaved forces defeated French royalists, Spanish, and British armies, helping compel France to declare the abolition of slavery in its colonies in 1794.',
            'When Napoleon sent an expedition to reimpose slavery and captured Louverture, Haitian commanders defeated the French army and declared independence in 1804—creating Haiti, the world’s first Black republic and the first nation founded by a successful slave revolt.'
          ],
          [
            [
              'Saint-Domingue',
              'France’s richest Caribbean colony in the 18th century, producing vast quantities of sugar and coffee through brutal enslaved labor before becoming independent Haiti.'
            ],
            [
              'Haitian Revolution',
              'The 1791–1804 antislavery and anticolonial uprising in Saint-Domingue that overthrew French rule and permanently abolished slavery.'
            ],
            [
              'Toussaint Louverture',
              'A formerly enslaved strategist and leader (1743–1803) who organized Haitian forces, defeated European rivals, and laid the groundwork for Haitian independence.'
            ],
            [
              'abolition of slavery',
              'The legal ending of the ownership and forced labor of enslaved people—achieved permanently in Haiti in 1804 long before Britain, France, or the United States.'
            ],
            [
              'first Black republic',
              'Haiti’s historic status upon declaring independence in 1804 as the first modern nation governed by formerly enslaved people of African descent.'
            ]
          ],
          [],
          [
            P(
              "Toussaint Louverture's Letters & 1801 Constitution",
              'Political Correspondence & Constitution · Pairing Sources',
              'Louverture insists that Saint-Domingue’s people will never return to bondage while claiming loyalty to French revolutionary principles of liberty. How does he hold France accountable to its own Enlightenment promises?'
            ),
            P(
              'Haitian Declaration of Independence (1804)',
              'Founding Proclamation · Pairing Sources',
              'Issued by Jean-Jacques Dessalines after defeating Napoleon’s forces, the proclamation vows “to live free and independent” rather than submit again to European rule. How does 1804 mark a turning point beyond the American and French Revolutions?'
            )
          ]
        )
      ]
    )
  ]
};
