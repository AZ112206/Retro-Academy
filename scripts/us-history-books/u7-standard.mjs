// u7-standard.mjs — Grade 11 U.S. History [Standard], Unit 7
// Unit 7: The Progressive Era & U.S. Imperialism (1890 – 1920)
// 3 chapters (Ch. 19–21), 6 sections. Clear narrative, full Standard vocab, and 3-part reviews.
import { S, C, R, P } from './authoring.mjs';

export default {
  title: 'Unit 7: The Progressive Era & U.S. Imperialism',
  summary:
    'How grassroots reformers, muckrakers, and Progressive presidents expanded federal regulation, conservation, and voting rights—alongside areas where reforms excluded Black Americans and immigrants—and how the United States built an overseas empire in the Pacific and Caribbean between 1890 and 1920.',
  chapters: [
    C(
      'Progressive Reformers, Suffrage & Civil Rights (1890 – 1920)',
      'How did grassroots reformers and muckrakers pressure local, state, and federal governments to address industrial problems—and who was left out of Progressive reform?',
      R({
        vocabCheck: [
          'Progressive Era',
          'muckrakers',
          'Upton Sinclair (The Jungle)',
          'Triangle Shirtwaist Fire (1911)',
          '17th Amendment',
          '19th Amendment (1920)',
          'NAACP (1909)'
        ],
        checkUnderstanding: [
          'How did the Progressive Era build on earlier Gilded Age efforts by workers, farmers, and settlement-house reformers?',
          'How did muckrakers like Upton Sinclair and Ida Tarbell and tragedies like the Triangle Shirtwaist Fire (1911) push governments to pass new safety and political reforms?',
          'How did women win the 19th Amendment (1920), and why did Black Americans form the NAACP (1909) when many Progressive reforms excluded them?'
        ],
        discussion: [
          'Why did the 19th Amendment (1920) represent a major democratic victory while still leaving millions of Black, Indigenous, and Asian women barred from voting in practice?'
        ]
      }),
      [
        S(
          'Muckrakers, Labor Safety & Political Reform',
          [
            'The Progressive Era (1890–1920) did not appear out of nowhere—Progressivism built directly on Gilded Age efforts by labor unions, Populist farmers, and settlement-house reformers to curb corporate abuse and urban poverty.',
            'Investigative journalists called muckrakers exposed industrial wrongdoing: Ida Tarbell uncovered Standard Oil\'s ruthless monopoly tactics, while Upton Sinclair (The Jungle) shocked readers with filthy meatpacking conditions, leading Congress to pass the Meat Inspection Act (1906).',
            'After the deadly Triangle Shirtwaist Fire (1911) killed 146 mostly young immigrant garment workers behind locked factory doors, states enacted stricter fire codes and workplace safety laws.',
            'To give citizens more control over corrupt legislatures, reformers won the initiative, referendum & recall in many states and ratified the 17th Amendment (1913) for direct popular election of U.S. senators.'
          ],
          [
            ['Progressive Era', 'Reform period from roughly 1890 to 1920 when citizens and officials used government action to regulate industry, expand democracy, and improve urban life.'],
            ['muckrakers', 'Investigative journalists who exposed corporate corruption, unsafe food, and urban poverty to inspire public reform.'],
            ['Upton Sinclair (The Jungle)', '1906 novel exposing brutal labor and unsanitary conditions in Chicago meatpacking plants, prompting federal food safety laws.'],
            ['Ida Tarbell', 'Pioneering investigative reporter whose 1904 history exposed John D. Rockefeller\'s Standard Oil monopoly practices.'],
            ['Triangle Shirtwaist Fire (1911)', 'Deadly New York City garment factory fire that killed 146 workers and spurred state workplace safety and fire-code laws.'],
            ['Meat Inspection Act', '1906 federal law requiring sanitary standards and government inspection of meat sold across state lines.'],
            ['initiative, referendum & recall', 'State-level democratic reforms allowing voters to propose laws (initiative), vote directly on laws (referendum), and remove officials (recall).'],
            ['17th Amendment', '1913 constitutional amendment requiring U.S. senators to be elected directly by voters rather than state legislatures.']
          ],
          ['hist-g11-u7-progressive-amendments-matrix'],
          [
            P(
              'Upton Sinclair\'s *The Jungle* (1906) & Rose Schneiderman\'s Triangle Fire Speech (1911)',
              'Novel Excerpt & Labor Address',
              'Sinclair describes spoiled meat and injured workers in Chicago packinghouses, while garment organizer Rose Schneiderman challenges citizens to demand real workplace safety rather than empty sympathy.'
            )
          ]
        ),
        S(
          'Women\'s Suffrage, Temperance & Civil Rights',
          [
            'Women\'s suffrage leaders combined state-by-state persuasion under Carrie Chapman Catt and NAWSA with bold White House pickets and hunger strikes led by Alice Paul, winning ratification of the 19th Amendment (1920).',
            'Alongside suffrage, temperance advocates won the 18th Amendment (Prohibition) banning alcohol nationwide—though enforcement proved difficult and divisive.',
            'Because many white Progressive reformers ignored racial violence or excluded Black Americans and immigrants, Black leaders including W.E.B. Du Bois and Ida B. Wells founded the NAACP (1909) to fight segregation, lynching, and disenfranchisement through the courts and press.'
          ],
          [
            ['19th Amendment (1920)', 'Constitutional amendment prohibiting federal or state governments from denying the right to vote on account of sex.'],
            ['Alice Paul', 'Militant suffragist leader who organized White House pickets and pushed for a federal constitutional amendment.'],
            ['Carrie Chapman Catt', 'President of NAWSA whose "Winning Plan" combined state suffrage campaigns with lobbying Congress.'],
            ['NAWSA', 'National American Woman Suffrage Association, the largest mainstream organization campaigning for women\'s voting rights.'],
            ['18th Amendment (Prohibition)', 'Constitutional amendment ratified in 1919 banning the manufacture, sale, and transportation of intoxicating liquors.'],
            ['NAACP (1909)', 'National Association for the Advancement of Colored People, interracial civil rights organization founded in 1909 to challenge racial discrimination.'],
            ['W.E.B. Du Bois', 'Co-founder of the NAACP and editor of The Crisis who campaigned relentlessly against lynching and Jim Crow.']
          ],
          [],
          [
            P(
              'Alice Paul / National Woman\'s Party Picket Slogans vs. Anti-Suffrage Pamphlet',
              'Protest Banners & Political Pamphlet',
              'NWP pickets ask President Wilson how the U.S. can fight for democracy abroad while denying women the vote at home, while anti-suffrage writers warn voting will disrupt family life.'
            )
          ]
        )
      ]
    ),
    C(
      'Progressive Presidents: Roosevelt, Taft & Wilson (1901 – 1917)',
      'How did Presidents Theodore Roosevelt, William Howard Taft, and Woodrow Wilson expand the role of the federal government to regulate big business and protect natural resources?',
      R({
        vocabCheck: [
          'Theodore Roosevelt',
          'Square Deal',
          '"trust-buster"',
          'conservation',
          'William Howard Taft',
          'Woodrow Wilson',
          'Federal Reserve Act (1913)',
          'Clayton Antitrust Act (1914)'
        ],
        checkUnderstanding: [
          'How did Theodore Roosevelt\'s Square Deal use antitrust lawsuits and arbitration in the Anthracite Coal Strike (1902) to balance business and public interests?',
          'Why did conservation and the National Park System become major priorities under Roosevelt and William Howard Taft?',
          'How did Woodrow Wilson\'s New Freedom reshape banking, tariffs, and antitrust law—and where did Wilson exclude Black Americans from Progressive reform?'
        ],
        discussion: [
          'Compare Theodore Roosevelt\'s Square Deal with Woodrow Wilson\'s New Freedom: Which president made the biggest lasting change in how the federal government regulates the economy?'
        ]
      }),
      [
        S(
          'Theodore Roosevelt, Conservation & Taft',
          [
            'President Theodore Roosevelt promised Americans a Square Deal—protecting consumers, regulating railroads, and acting as a "trust-buster" by breaking up monopolies like the Northern Securities Co.',
            'During the 1902 Anthracite Coal Strike, Roosevelt broke with Gilded Age precedent by threatening federal intervention unless mine owners negotiated fairly with workers.',
            'Roosevelt championed conservation, setting aside millions of acres of public forests and expanding the National Park System, while his successor William Howard Taft busted even more trusts before policy clashes split the Republican Party.'
          ],
          [
            ['Theodore Roosevelt', '26th U.S. President (1901–1909) who energized the Progressive movement with active federal regulation and conservation.'],
            ['Square Deal', 'Roosevelt\'s domestic program promising fair treatment for consumers, workers, and honest businesses through regulation and conservation.'],
            ['"trust-buster"', 'Nickname for Roosevelt (and Taft) for filing federal antitrust lawsuits to break up harmful corporate monopolies.'],
            ['Northern Securities Co.', 'Giant railroad holding company broken up by the Supreme Court in 1904 after a Roosevelt administration antitrust suit.'],
            ['Anthracite Coal Strike (1902)', 'Pennsylvania coal strike where Roosevelt pressured owners into arbitration, marking a shift away from automatic support for employers.'],
            ['conservation', 'Planned, scientific management and sustainable use of forests, water, and mineral resources.'],
            ['National Park System', 'Protected federal parks and monuments preserving scenic wonders and wildlife for the public.'],
            ['William Howard Taft', '27th U.S. President (1909–1913) who prosecuted ~90 trusts but alienated Progressive Republicans over tariffs and conservation disputes.']
          ],
          [],
          [
            P(
              'John Muir\'s Plea for Hetch Hetchy Preservation vs. Gifford Pinchot\'s Conservation Defense',
              'Nature Essay & Policy Testimony',
              'Muir argues Yosemite\'s Hetch Hetchy Valley is sacred wilderness that must stay untouched, while Pinchot argues building a dam serves the greatest good for San Francisco\'s citizens.'
            )
          ]
        ),
        S(
          'Woodrow Wilson\'s New Freedom',
          [
            'Winning the 1912 election, Democrat Woodrow Wilson launched his New Freedom agenda to lower tariffs, overhaul banking, and attack monopolies.',
            'In 1913, the 16th Amendment enabled a graduated federal income tax, and the Federal Reserve Act (1913) created a central banking system to stabilize currency and credit.',
            'Congress followed with the Clayton Antitrust Act (1914)—protecting labor unions from antitrust lawsuits—and the Federal Trade Commission (FTC) to police unfair business practices, even as Wilson disappointed civil rights leaders by segregating federal government offices.'
          ],
          [
            ['Woodrow Wilson', '28th U.S. President (1913–1921) whose New Freedom program reshaped banking, taxation, and antitrust enforcement.'],
            ['New Freedom', 'Wilson\'s Progressive platform calling for lower tariffs, banking reform, and dismantling monopolies to restore small-business competition.'],
            ['16th Amendment (income tax)', '1913 constitutional amendment authorizing Congress to collect a federal tax on individual and corporate incomes.'],
            ['Federal Reserve Act (1913)', 'Law establishing twelve regional Federal Reserve banks to regulate the nation\'s money supply and prevent banking panics.'],
            ['Clayton Antitrust Act (1914)', 'Stronger antitrust law banning price discrimination and explicitly exempting labor unions from being treated as illegal trusts.'],
            ['Federal Trade Commission (FTC)', 'Federal agency created in 1914 to investigate corporations and stop unfair business competition.']
          ],
          [],
          [
            P(
              'Theodore Roosevelt\'s *New Nationalism* (1910) vs. Woodrow Wilson\'s *New Freedom* (1912)',
              'Campaign Speeches',
              'Roosevelt argues big corporations are permanent and must be strongly regulated by Washington, while Wilson argues monopolies should be broken up to restore open competition.'
            )
          ]
        )
      ]
    ),
    C(
      'U.S. Imperialism & Global Expansion (1890 – 1920)',
      'Why did the United States abandon isolationism to acquire overseas territories—and how did Americans and colonized peoples debate imperialism?',
      R({
        vocabCheck: [
          'imperialism',
          'yellow journalism',
          'Spanish–American War',
          'Philippines',
          'Hawaii annexation (1898)',
          'Open Door Policy (China)',
          'Panama Canal',
          'Big Stick Diplomacy'
        ],
        checkUnderstanding: [
          'How did yellow journalism, the explosion of the USS Maine (1898), and economic/strategic goals lead to the Spanish–American War and Hawaii annexation (1898)?',
          'What arguments divided imperialists and anti-imperialists over acquiring Puerto Rico, Guam, and the Philippines?',
          'How did the Open Door Policy (China), the Panama Canal, Big Stick Diplomacy, Dollar Diplomacy, and Moral Diplomacy expand U.S. influence abroad?'
        ],
        discussion: [
          'Should the United States have granted immediate independence to the Philippines in 1898 instead of governing it as an overseas territory? Why or why not?'
        ]
      }),
      [
        S(
          'The Spanish–American War & Overseas Empire',
          [
            'By the 1890s, business leaders, naval strategists, and politicians embraced imperialism—seeking overseas markets, coaling stations, and global prestige—which led to the overthrow of Queen Liliʻuokalani and Hawaii annexation (1898).',
            'Sensationalist yellow journalism over Cuba and the sinking of the USS Maine (1898) ignited the Spanish–American War, where Theodore Roosevelt\'s Rough Riders and Black regular regiments helped defeat Spain in months.',
            'The treaty gave the United States Puerto Rico, Guam, and the Philippines, sparking fierce national debate: both imperialists and some anti-imperialists used racial theories alongside economic, strategic, and self-determination arguments.'
          ],
          [
            ['imperialism', 'Policy of extending a nation\'s power and influence over other lands through diplomacy, economic control, or military force.'],
            ['yellow journalism', 'Sensationalized, exaggerated newspaper reporting used by publishers like Hearst and Pulitzer to boost sales and stir war fever in 1898.'],
            ['USS Maine (1898)', 'U.S. battleship that exploded in Havana Harbor in February 1898, killing 266 sailors and rallying Americans for war with Spain.'],
            ['Spanish–American War', 'Brief 1898 conflict in which the United States defeated Spain and acquired an overseas empire in the Caribbean and Pacific.'],
            ['Rough Riders', 'Volunteer cavalry regiment led by Theodore Roosevelt famous for charging San Juan Hill in Cuba.'],
            ['Puerto Rico', 'Caribbean island ceded by Spain to the United States in 1898; remains a U.S. territory today.'],
            ['Guam', 'Western Pacific island ceded by Spain in 1898 that became a key U.S. naval station.'],
            ['Philippines', 'Pacific archipelago ceded by Spain for $20 million in 1898, triggering a bloody three-year war with Filipino independence fighters.'],
            ['Hawaii annexation (1898)', '1898 U.S. takeover of the Hawaiian Islands following the 1893 overthrow of the Hawaiian monarchy by American sugar planters.'],
            ['Queen Liliʻuokalani', 'Last reigning monarch of the Kingdom of Hawaii, deposed in 1893 after defending Hawaiian sovereignty against foreign planters.']
          ],
          ['hist-g11-u7-imperialism-map'],
          [
            P(
              'Senator Albert Beveridge\'s Pro-Imperialist Speech (1900) vs. Anti-Imperialist League & Queen Liliʻuokalani',
              'Senate Speech, Platform & Royal Protest',
              'Beveridge argues American trade and power demand holding the Philippines, while the Anti-Imperialist League and Queen Liliʻuokalani condemn colonial rule as a betrayal of self-government.'
            )
          ]
        ),
        S(
          'Latin America, China & Big Stick Diplomacy',
          [
            'To protect U.S. access to Asian markets without colonizing China, Secretary of State John Hay issued the Open Door Policy (China) and U.S. troops joined an international force suppressing the Boxer Rebellion.',
            'In Latin America, Roosevelt backed Panamanian rebels to build the Panama Canal and issued the Roosevelt Corollary, using Big Stick Diplomacy ("speak softly and carry a big stick") to police Caribbean nations.',
            'Later presidents adapted U.S. intervention: Taft promoted Dollar Diplomacy using bank loans and investments, while Wilson\'s Moral Diplomacy still sent U.S. troops into Haiti, the Dominican Republic, and Mexico.'
          ],
          [
            ['Open Door Policy (China)', '1899 U.S. diplomatic policy calling for equal trading rights for all foreign nations in China while preserving Chinese territorial integrity.'],
            ['Boxer Rebellion', '1900 uprising by Chinese nationalists opposing foreign spheres of influence and Christian missionaries, crushed by a multinational army.'],
            ['Panama Canal', 'Massive 50-mile waterway across Panama opened in 1914, linking the Atlantic and Pacific oceans for U.S. trade and warships.'],
            ['Roosevelt Corollary', '1904 addition to the Monroe Doctrine declaring the United States would act as an "international police power" in the Western Hemisphere.'],
            ['Big Stick Diplomacy', 'Theodore Roosevelt\'s foreign policy of backing calm diplomacy with the visible threat of U.S. military power.'],
            ['Dollar Diplomacy (Taft)', 'President Taft\'s policy of substituting U.S. bank loans and business investments for military force in Latin America and Asia.'],
            ['Moral Diplomacy (Wilson)', 'President Wilson\'s pledge to support democratic governments abroad—though he still ordered military interventions in Latin America.']
          ],
          ['hist-g11-u7-big-stick-cartoon'],
          [
            P(
              'The Roosevelt Corollary (1904) vs. Latin American Sovereignty Critique',
              'Presidential Message & Diplomatic Critique',
              'Roosevelt claims U.S. intervention prevents European debt-collection invasions, while Latin American critics condemn Washington\'s unilateral policing as a violation of national sovereignty.'
            )
          ]
        )
      ]
    )
  ]
};
