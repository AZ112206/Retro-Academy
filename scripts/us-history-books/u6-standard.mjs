// u6-standard.mjs — Grade 11 U.S. History [Standard], Unit 6
// Unit 6: The Gilded Age & Industrial America (1865 – 1900)
// 3 chapters (Ch. 16–18), 6 sections. Balanced coverage of industrial growth, labor, immigration, the West, and Populism.
import { S, C, R, P } from './authoring.mjs';

export default {
  title: 'Unit 6: The Gilded Age & Industrial America',
  summary:
    'How the Second Industrial Revolution, railroads, and corporate trusts built a modern industrial economy alongside bitter labor strikes; how mass immigration, crowded tenements, and western settlement reshaped cities and displaced Indigenous nations; and how urban political machines, early federal regulation, and the Populist revolt contested corporate and currency power through 1900.',
  chapters: [
    C(
      'Industrial Capitalism & Labor Conflict (1865 – 1900)',
      'How did big business leaders build national monopolies during the Second Industrial Revolution, and why did industrial workers organize unions and strike?',
      R({
        vocabCheck: [
          'Second Industrial Revolution',
          'Bessemer process',
          'Andrew Carnegie',
          'John D. Rockefeller',
          'monopoly',
          'Knights of Labor',
          'American Federation of Labor (AFL)',
          'Haymarket Affair (1886)'
        ],
        checkUnderstanding: [
          'How did steel, oil, electricity, and the transcontinental railroad transform the U.S. economy during the Second Industrial Revolution?',
          'Why were industrialists like Andrew Carnegie and John D. Rockefeller praised by some as captains of industry and criticized by others as robber barons?',
          'What conditions pushed workers into labor unions, and how did the Knights of Labor differ from the American Federation of Labor (AFL)?'
        ],
        discussion: [
          'Were Gilded Age tycoons primarily "captains of industry" who modernized America or "robber barons" who exploited workers and crushed competition? Defend your view with examples.'
        ]
      }),
      [
        S(
          'Big Business, Monopolies & Laissez-Faire',
          [
            'After the Civil War, the Second Industrial Revolution transformed the United States into the world\'s leading manufacturing power through the Bessemer process for cheap steel, Thomas Edison\'s electrical systems, and the transcontinental railroad linking national markets.',
            'Business titans like Andrew Carnegie in steel and John D. Rockefeller in oil used trusts and corporate consolidation to build near-total monopoly control over entire industries, lowering prices for consumers while driving smaller rivals out of business.',
            'Americans debated whether these magnates were "robber barons vs. captains of industry"—admiring their philanthropy and efficiency while criticizing their ruthless tactics, low wages, and influence over lawmakers.'
          ],
          [
            ['Second Industrial Revolution', 'Late-19th-century surge in steel, oil, electricity, and rail networks that turned the U.S. into an industrial giant.'],
            ['Bessemer process', 'Cheap, fast method of blasting air through molten iron to mass-produce strong steel for rails, bridges, and skyscrapers.'],
            ['Thomas Edison', 'Inventor and laboratory entrepreneur whose Menlo Park workshop developed the practical incandescent light bulb and electrical power grid.'],
            ['transcontinental railroad', 'First coast-to-coast rail line completed in 1869 at Promontory Point, Utah, connecting Eastern factories with Western resources.'],
            ['Andrew Carnegie', 'Scottish-born steel magnate who built Carnegie Steel into a dominant empire and later funded thousands of public libraries.'],
            ['John D. Rockefeller', 'Founder of Standard Oil who controlled roughly 90 percent of U.S. oil refining through ruthless pricing and trust agreements.'],
            ['monopoly', 'Complete or near-complete control of an entire industry by a single company, eliminating competition.'],
            ['trusts', 'Legal arrangements allowing a small board of trustees to manage multiple competing corporations as one giant business.'],
            ['robber barons vs. captains of industry', 'Competing labels for Gilded Age tycoons—viewed either as ruthless exploiters of workers and consumers or as visionary builders of the modern economy.']
          ],
          ['hist-g11-u6-monopoly-cartoon'],
          [
            P(
              'Andrew Carnegie, "The Gospel of Wealth" (1889) vs. Joseph Keppler, "The Bosses of the Senate" (1889)',
              'Essay & Political Cartoon',
              'Carnegie argues that wealthy industrialists should administer surplus riches as trustees for public libraries and schools, while Keppler\'s cartoon warns that giant trusts control the U.S. Senate.'
            )
          ]
        ),
        S(
          'Industrial Labor, Unions & Major Strikes',
          [
            'Rapid factory growth relied on long hours, dangerous machinery, crowded sweatshops, and widespread child labor, with little safety regulation or job security.',
            'Workers formed labor unions to demand safer conditions and an eight-hour day: the Knights of Labor welcomed both skilled and unskilled workers, while Samuel Gompers\'s American Federation of Labor (AFL) focused on skilled craft workers and practical wage gains.',
            'Major walkouts—including the Great Railroad Strike (1877) and the Haymarket Affair (1886) in Chicago—often ended in violence and police or federal intervention that turned public opinion against radical labor.'
          ],
          [
            ['child labor', 'Employment of children in mines, textile mills, and factories for pennies a day, often costing them schooling and health.'],
            ['sweatshops', 'Crowded, poorly ventilated garment and manufacturing workshops where workers labored long hours for meager piece-rate pay.'],
            ['labor unions', 'Organizations of workers formed to bargain collectively with employers over wages, hours, and workplace safety.'],
            ['Knights of Labor', 'Inclusive national labor union founded in 1869 that welcomed skilled and unskilled workers, women, and Black laborers before declining after 1886.'],
            ['American Federation of Labor (AFL)', 'Federation of skilled craft unions founded in 1886 that focused on higher wages, shorter hours, and collective bargaining.'],
            ['Samuel Gompers', 'Cigar maker and longtime president of the AFL who championed practical "bread-and-butter" unionism.'],
            ['Great Railroad Strike (1877)', 'Nationwide rail walkout sparked by wage cuts; federal troops crushed the strike after deadly clashes in several cities.'],
            ['Haymarket Affair (1886)', 'Chicago labor rally for an eight-hour day where a bomb blast killed police officers, triggering a crackdown that crippled the Knights of Labor.']
          ],
          [],
          [
            P(
              'Factory Owner Defense of Free-Market Wages vs. Pullman Striker Testimony (1894)',
              'Business Statement & Worker Testimony',
              'Employers argue wages must follow market supply and demand, while striking workers describe slashed paychecks paired with unchanged company-town rents.'
            )
          ]
        )
      ]
    ),
    C(
      'Immigration, Urbanization & the Closing Frontier (1865 – 1900)',
      'How did mass immigration and westward expansion reshape American cities, regional identities, and the lives of Indigenous peoples?',
      R({
        vocabCheck: [
          '"Old" vs. "New" Immigrants',
          'Ellis Island',
          'tenements',
          'Jane Addams',
          'Chinese Exclusion Act (1882)',
          'Dawes Act (1887)',
          'Battle of Little Bighorn (1876)',
          'Wounded Knee Massacre (1890)'
        ],
        checkUnderstanding: [
          'How did "New" immigrants entering through Ellis Island and Angel Island differ from earlier "Old" immigrants, and why did Congress pass the Chinese Exclusion Act (1882)?',
          'How did Jane Addams and Hull House help immigrant families living in crowded urban tenements?',
          'How did the Homestead Act (1862), the reservation system, and the Dawes Act (1887) reshape life on the Great Plains for settlers and Indigenous nations?'
        ],
        discussion: [
          'Why did the United States welcome millions of European factory workers at Ellis Island while banning Chinese laborers in 1882?'
        ]
      }),
      [
        S(
          'New Immigrants, Tenements & Reform',
          [
            'Between 1870 and 1900, immigration shifted in the pattern of "Old" vs. "New" Immigrants: earlier arrivals came mostly from Northern and Western Europe, whereas newer waves came from Southern and Eastern Europe through Ellis Island and from Asia through Angel Island on the West Coast.',
            'Newcomers settled in urban ethnic enclaves and crowded, poorly lit tenements, facing anti-immigrant hostility that culminated in the Chinese Exclusion Act (1882)—the first major federal law banning a specific nationality from immigrating.',
            'Urban reformers like Jane Addams founded Hull House in Chicago, offering childcare, English classes, healthcare, and legal aid to working-class immigrant families.'
          ],
          [
            ['"Old" vs. "New" Immigrants', 'Shift from earlier Northern and Western European immigrants (Britain, Ireland, Germany) to 1880s–1900s arrivals from Southern and Eastern Europe and Asia.'],
            ['Ellis Island', 'Federal immigration inspection station in New York Harbor that processed millions of European arrivals starting in 1892.'],
            ['Angel Island', 'Immigration detention and processing station in San Francisco Bay where Asian—especially Chinese—arrivals faced strict interrogations.'],
            ['tenements', 'Multi-family urban apartment buildings, often cramped, dark, and lacking indoor plumbing or fire escapes.'],
            ['ethnic enclaves', 'City neighborhoods—such as Little Italy or Chinatown—where immigrants preserved familiar languages, foods, and mutual support.'],
            ['Jane Addams', 'Progressive social reformer who co-founded Hull House in 1889 and later won the Nobel Peace Prize.'],
            ['Hull House', 'Famous Chicago settlement house providing classes, childcare, healthcare, and advocacy for immigrant neighbors.'],
            ['Chinese Exclusion Act (1882)', 'Federal law suspending Chinese labor immigration for ten years (later extended) and barring Chinese immigrants from U.S. citizenship.']
          ],
          ['hist-g11-u6-immigration-chart'],
          [
            P(
              'Jacob Riis, *How the Other Half Lives* (1890) & Chinese American Protest Against Exclusion (1882)',
              'Photojournalism Exposé & Community Petition',
              'Riis documents airless tenement rooms to shock middle-class readers into reform, while Chinese American merchants protest that the Exclusion Act violates treaty promises and singles out Asian workers.'
            )
          ]
        ),
        S(
          'The American West, Railroads & Indigenous Resistance',
          [
            'Encouraged by the Homestead Act (1862) and expanding railroads, hundreds of thousands of farmers, ranchers, and miners settled the Great Plains, transforming western grasslands into wheat farms and cattle ranches.',
            'Federal policy forced Native nations onto the reservation system, sparking fierce resistance including the Lakota and Cheyenne victory at the Battle of Little Bighorn (1876) before U.S. Army campaigns and the 1890 Wounded Knee Massacre crushed armed Plains resistance.',
            'Congress then passed the Dawes Act (1887), breaking up communal tribal lands into individual family plots to pressure Indigenous people into assimilation while opening millions of remaining acres to white settlers.'
          ],
          [
            ['Homestead Act (1862)', 'Federal law granting 160 acres of public western land to settlers who lived on and farmed it for five years.'],
            ['Great Plains', 'Vast, semi-arid grassland stretching from Texas to Canada, home to Plains Indigenous nations and bison herds before rapid settlement.'],
            ['reservation system', 'Federal policy confining Native American nations to designated territories under government supervision.'],
            ['Dawes Act (1887)', 'Federal law dividing communal reservation land into individual 160-acre allotments to promote assimilation and sell "surplus" land to settlers.'],
            ['Battle of Little Bighorn (1876)', 'Decisive 1876 victory in Montana by Lakota, Northern Cheyenne, and Arapaho warriors over Lt. Col. George Custer\'s 7th Cavalry.'],
            ['Wounded Knee Massacre (1890)', 'December 1890 killing of more than 250 Lakota men, women, and children by U.S. soldiers at Wounded Knee Creek, South Dakota.']
          ],
          ['hist-g11-u6-west-reservations-map'],
          [
            P(
              'Dawes Act Supporter Argument (1887) vs. Chief Joseph\'s Surrender & Resistance Speech',
              'Legislative Argument & Indigenous Address',
              'Reformers claim private farm plots will make Native Americans "independent farmers," while Chief Joseph mourns the loss of homeland and broken federal promises.'
            )
          ]
        )
      ]
    ),
    C(
      'Gilded Age Politics & the Populist Revolt (1870 – 1900)',
      'Why did urban political machines thrive while farmers launched the Populist Party to challenge monopolies and currency policy?',
      R({
        vocabCheck: [
          'political machines',
          'Boss Tweed',
          'Pendleton Civil Service Act (1883)',
          'Sherman Antitrust Act (1890)',
          'Populist (People\'s) Party',
          'gold standard vs. free silver',
          'William Jennings Bryan'
        ],
        checkUnderstanding: [
          'How did urban political machines like Tammany Hall win immigrant loyalty while profiting from corruption?',
          'What did the Pendleton Civil Service Act (1883), Interstate Commerce Act (1887), and Sherman Antitrust Act (1890) try to reform?',
          'Why did struggling farmers join The Grange and the Populist Party to demand free silver in the Election of 1896?'
        ],
        discussion: [
          'Why did William Jennings Bryan\'s "Cross of Gold" speech inspire farmers in the South and West yet fail to win industrial workers in Northern cities?'
        ]
      }),
      [
        S(
          'Political Machines, Patronage & Early Regulation',
          [
            'In rapidly growing cities, political machines such as New York\'s Tammany Hall—led by Boss Tweed—traded jobs, coal, and legal help for immigrant votes while stealing millions in city construction contracts.',
            'At the national level, reformers attacked the spoils system (patronage) after President James Garfield\'s assassination, passing the Pendleton Civil Service Act (1883) to require merit exams for many federal jobs.',
            'Responding to public anger over railroad pricing and monopolies, Congress passed the Interstate Commerce Act (1887) and the Sherman Antitrust Act (1890), though weak enforcement initially limited their impact.'
          ],
          [
            ['political machines', 'Tightly organized party networks that controlled city governments by trading jobs and favors for votes.'],
            ['Tammany Hall', 'Powerful Democratic political machine in New York City that dominated municipal politics throughout the Gilded Age.'],
            ['Boss Tweed', 'William M. Tweed, leader of Tammany Hall convicted in the 1870s for embezzling tens of millions of taxpayer dollars.'],
            ['spoils system (patronage)', 'Practice of awarding government jobs to loyal party supporters rather than qualified applicants.'],
            ['Pendleton Civil Service Act (1883)', 'Federal law establishing competitive merit exams for a growing share of federal government jobs.'],
            ['Interstate Commerce Act (1887)', 'First federal law regulating railroads, requiring "reasonable and just" rates and creating the Interstate Commerce Commission.'],
            ['Sherman Antitrust Act (1890)', 'First federal law outlawing monopolies and trusts that restrained interstate trade, though rarely enforced against corporations in the 1890s.']
          ],
          [],
          [
            P(
              'Thomas Nast\'s Boss Tweed Cartoons vs. George Washington Plunkitt\'s Defense of "Honest Graft"',
              'Political Cartoons & Machine Memoir',
              'Nast\'s drawings expose Tweed\'s treasury theft to New York voters, while Tammany leader Plunkitt defends using inside political knowledge to buy and resell city land.'
            )
          ]
        ),
        S(
          'Farmers, the Populist Party & the Election of 1896',
          [
            'Falling crop prices, high railroad shipping fees, and mounting bank debts pushed farmers into The Grange and the Farmers\' Alliance before forming the Populist (People\'s) Party.',
            'In the Omaha Platform (1892), Populists demanded government ownership of railroads, an eight-hour workday, a graduated income tax, and a debate over the gold standard vs. free silver to put more money into circulation.',
            'In 1896, Democratic nominee William Jennings Bryan electrified the convention with his "Cross of Gold" speech backing free silver, but Republican William McKinley won the presidency with strong backing from Eastern banks and industrial cities.'
          ],
          [
            ['The Grange', 'Farmers\' organization founded in 1867 that pushed for state laws regulating railroad and grain-elevator rates.'],
            ['Farmers\' Alliance', 'Mass agrarian movement of the 1880s advocating cooperative crop storage, easier credit, and political reform.'],
            ['Populist (People\'s) Party', 'Third party formed in 1892 uniting Western and Southern farmers with labor allies against banks and railroads.'],
            ['Omaha Platform (1892)', 'Founding program of the Populist Party calling for free silver, a graduated income tax, direct election of senators, and public ownership of railroads.'],
            ['gold standard vs. free silver', 'Central 1890s monetary debate over backing U.S. currency strictly with gold (keeping prices low for lenders) or coining silver freely to ease farm debts.'],
            ['William Jennings Bryan', 'Nebraska congressman and 1896 Democratic-Populist presidential nominee famed for his populist oratory.'],
            ['"Cross of Gold" speech', 'Bryan\'s famous 1896 convention speech declaring farmers and workers would not be "crucified upon a cross of gold."'],
            ['William McKinley', 'Republican presidential winner in 1896 who campaigned on high tariffs, industrial growth, and the gold standard.']
          ],
          [],
          [
            P(
              'William Jennings Bryan\'s "Cross of Gold" Speech (1896) vs. William McKinley\'s Sound-Money Campaign',
              'Convention Oration & Campaign Address',
              'Bryan champions farms as the lifeblood of cities and demands silver coinage, while McKinley warns that abandoning gold will wreck credit and factory payrolls.'
            )
          ]
        )
      ]
    )
  ]
};
