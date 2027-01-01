// u4-honors.mjs — Grade 10 Modern World History [Honors], Unit 4
// Unit 4: The Industrial Revolution & Social Change (~1750 – ~1900)
// 2 chapters (Ch. 7, Ch. 8), 4 sections.
import { S, C, R, P } from './authoring.mjs';

export default {
  title: 'Unit 4: The Industrial Revolution & Social Change',
  summary: 'Between roughly 1750 and 1900, mechanized production powered by coal, steam, steel, and electricity transformed Great Britain and spread unevenly across the globe—creating new industrial empires while triggering deindustrialization in colonized regions, reshaping urban class structures, and sparking fierce ideological debates among capitalists, labor reformers, and Marxists.',
  chapters: [
    C(
      'Origins, Steam & Global Spread (~1750 – ~1900)',
      'Why did industrialization begin in Great Britain, how did the First and Second Industrial Revolutions transform technology and global trade, and how did different nations respond to the shift?',
      R({
        vocabCheck: [
          'Explain how the Agricultural Revolution and the enclosure movement pushed rural families off common land and supplied wage workers for the emerging factory system.',
          'Analyze how Great Britain combined all three factors of production (land, labor, capital) alongside accessible coal & iron deposits and waterways & canals to launch the Industrial Revolution.',
          'Trace the shift from the cottage industry to mechanized textiles powered by the spinning jenny, James Watt’s improved steam engine, and the cotton gin.',
          'Compare the First Industrial Revolution’s reliance on steam, railroads, and interchangeable parts for mass production with the Second Industrial Revolution’s breakthroughs in steel (Bessemer process), electricity, and the internal combustion engine.',
          'Explain how steamships and the telegraph compressed global time and space while enabling limited-liability corporations and stock & investment networks to finance massive infrastructure.',
          'Compare state-led industrialization during the Meiji Restoration (Japan) and Russia’s Trans-Siberian Railroad with Muhammad Ali (Egypt)’s thwarted textile drive and the deindustrialization of British India textiles.',
          'Explain how industrial powers turned overseas territories into export economies supplying raw materials while concentrating corporate monopoly power at home.'
        ],
        timelineOrder: [
          'The Agricultural Revolution and parliamentary enclosure movement (1700s) boost crop yields and displace smallholders, creating a mobile labor force in Britain.',
          'Inventions such as the spinning jenny (1764), James Watt’s improved steam engine (1769–1776), and the cotton gin (1793) shift textile manufacturing from cottage industry to steam-powered factories.',
          'Railroads (1825–1830s), steamships, and the telegraph (1830s–1840s) accelerate domestic and transoceanic trade while colonial tariffs undermine British India textiles and Muhammad Ali’s state factories in Egypt.',
          'The Bessemer process (1856) launches the Second Industrial Revolution, pairing cheap steel with electricity and the internal combustion engine to drive heavy industry and mass production.',
          'Japan’s Meiji Restoration (1868) and Russia’s Trans-Siberian Railroad (1891–1904) demonstrate state-directed industrialization as limited-liability corporations and global export economies consolidate.'
        ],
        visualAnalysis: [
          'Examine the global industrialization map (hist-g10-u4-global-spread-map). How does the uneven geographic distribution of coal fields, rail corridors, and early industrial belts explain why Britain, Western Europe, the United States, and Meiji Japan industrialized while colonized regions became raw-material suppliers?',
          'Compare the First and Second Industrial Revolutions chart (hist-g10-u4-wave1-vs-wave2). How did the shift from iron, coal, and steam textiles to Bessemer steel, electricity, and the internal combustion engine change both the scale of factories and the capital required to build them?'
        ],
        checkUnderstanding: [
          'Why did industrialization emerge first in Great Britain rather than in wealthier or larger agrarian empires such as Qing China or Mughal India?',
          'How did Eli Whitney’s cotton gin and interchangeable parts connect enslaved plantation labor in the Americas to mechanized mass production in Atlantic factories?',
          'Why did the Second Industrial Revolution require limited-liability corporations, stock markets, and state-backed infrastructure more than the First Industrial Revolution had?',
          'Why did Japan succeed in state-led industrialization under the Meiji Restoration while Egypt under Muhammad Ali and India under British rule experienced industrial setbacks or deindustrialization?'
        ],
        discussion: [
          'Historians debate whether the Industrial Revolution was driven primarily by European coal and colonial markets or by scientific culture and property institutions. Which combination of factors best explains Britain’s early lead?',
          'How did the telegraph, steamships, and railroads reshape global inequality—creating unprecedented wealth in industrial cores while locking colonized territories into export economies?'
        ],
        writingPrompt: 'Write a well-structured comparative paragraph contrasting Great Britain’s market-led, coal-and-capital path to industrialization with Meiji Japan’s state-led modernization after 1868. Explain how each nation mobilized factors of production, infrastructure, and global trade to industrialize, using at least four vocabulary terms and specific historical evidence.'
      }),
      [
        S(
          'Origins in Britain & the Two Industrial Revolutions',
          [
            'The Industrial Revolution began in mid-18th-century Great Britain because the Agricultural Revolution and parliamentary enclosure movement raised food output while displacing small farmers, supplying urban factories with labor alongside abundant coal & iron, dense waterways & canals, and overseas commercial capital.',
            'Britain uniquely united the three factors of production (land, labor, capital) within a stable legal and banking system, allowing entrepreneurs to replace the decentralized cottage industry with the mechanized factory system.',
            'Early mechanization centered on textiles: inventions like the spinning jenny, James Watt’s condenser-equipped steam engine, and the American cotton gin dramatically multiplied yarn and cloth output, while interchangeable parts laid the groundwork for modern mass production.',
            'By the 1830s and 1840s, steam-powered railroads, ocean-going steamships, and the electric telegraph slashed transport and communication times, binding regional markets into an integrated global economy.',
            'Beginning in the 1850s–1870s, the Second Industrial Revolution shifted leadership toward Germany and the United States through cheap steel (Bessemer process), widespread electricity, chemical engineering, and the internal combustion engine.'
          ],
          [
            ['Industrial Revolution', 'The profound shift beginning in 18th-century Britain from hand tools and agrarian muscle power to fossil-fuel-driven machinery and factory production.'],
            ['Agricultural Revolution', 'Early modern farming innovations—such as crop rotation, selective breeding, and seed drills—that increased food surpluses and enabled rapid population growth.'],
            ['enclosure movement', 'British parliamentary laws that fenced off common village lands for private commercial farming, pushing landless rural workers toward industrial towns.'],
            ['cottage industry', 'A pre-factory "putting-out" system in which rural families spun yarn and wove cloth at home using materials supplied by merchant-capitalists.'],
            ['factory system', 'A method of manufacturing that concentrated wage workers, power-driven machinery, and strict time discipline under one roof.'],
            ['steam engine', 'A heat engine that burned coal to convert water into pressurized steam, freeing factories and transport from reliance on rivers and wind.'],
            ['James Watt', 'Scottish engineer whose separate-condenser improvements in the 1760s–1770s made the steam engine efficient enough to power mines, mills, and locomotives.'],
            ['coal & iron', 'The foundational mineral resources of the First Industrial Revolution, providing concentrated thermal energy and durable metal for engines, machines, and rails.'],
            ['spinning jenny', 'A multi-spindle spinning frame invented by James Hargreaves in 1764 that multiplied the amount of cotton yarn a single worker could produce.'],
            ['textiles', 'Woven and spun fabrics—especially cotton cloth—that served as the leading sector of early British mechanization and global factory trade.'],
            ['railroads', 'Steam-locomotive rail networks that lowered overland freight costs, stimulated coal and iron demand, and standardized national time zones.'],
            ['factors of production (land, labor, capital)', 'The core economic inputs required for industrialization: natural resources and land, available workers, and investable wealth or machinery.'],
            ['waterways & canals', 'Britain’s navigable rivers and man-made canal network that cheaply carried bulky coal, iron, and raw cotton before the railway boom.'],
            ['cotton gin', 'Eli Whitney’s 1793 machine that rapidly separated cotton fiber from seeds, feeding British and New England textile mills while expanding plantation slavery.'],
            ['interchangeable parts', 'Identical, precision-made components that could replace one another without custom fitting, enabling assembly-line manufacturing and easy repair.'],
            ['mass production', 'The large-scale, standardized manufacture of uniform goods using specialized machinery and division of labor to lower unit costs.'],
            ['steamships', 'Iron-hulled, steam-powered vessels that freed ocean shipping from seasonal winds and dramatically cut intercontinental travel times.'],
            ['telegraph', 'An electrical communication system transmitting coded messages over wires and undersea cables, allowing near-instant coordination of markets and empires.'],
            ['Second Industrial Revolution', 'The late-19th-century wave of industrialization (c. 1870–1914) centered on steel, electricity, chemicals, petroleum, and corporate research, led by Germany and the U.S.'],
            ['steel (Bessemer process)', 'An 1856 pneumatic refining method that blew air through molten pig iron to mass-produce strong, inexpensive steel for rails, bridges, and skyscrapers.'],
            ['electricity', 'A versatile secondary energy source harnessed via generators and power grids in the late 19th century to run motors, streetcars, and factory lighting.'],
            ['internal combustion engine', 'A compact engine burning refined petroleum inside cylinders, powering early automobiles, trucks, and mechanized agriculture.']
          ],
          ['hist-g10-u4-global-spread-map', 'hist-g10-u4-wave1-vs-wave2'],
          [
            P(
              'British Parliamentary Enclosure Act Petition & Merchant Account (18th Century)',
              'Legal Petition & Commercial Record (Comparing Viewpoints)',
              'Analyze how landowners and merchants justified enclosing common fields as a path to higher agricultural yields, capital accumulation, and national prosperity.'
            ),
            P(
              'Early Textile Mill Worker’s Testimony (c. 1815–1830)',
              'Worker Testimony (Comparing Viewpoints)',
              'Contrast landlord and merchant optimism with a displaced weaver’s account of losing cottage-industry independence to relentless steam-powered factory discipline.'
            )
          ]
        ),
        S(
          'Global Spread, State-Led Industry & Deindustrialization',
          [
            'As industrialization spread across Western Europe, North America, Russia, and East Asia, rapid urbanization concentrated millions of migrants in industrial cities while giant corporations and trusts sought vertical or horizontal monopoly control over steel, oil, and rail networks.',
            'To finance expensive Second Industrial Revolution infrastructure, businesses relied on limited-liability corporations and stock & investment exchanges that pooled capital from thousands of shareholders while capping personal financial risk.',
            'Late-industrializing states intervened directly to catch up: during the Meiji Restoration (Japan), the government abolished feudal domains, built model factories, and backed zaibatsu conglomerates, while Imperial Russia financed the Trans-Siberian Railroad to link European factories with Asian resources.',
            'By contrast, Muhammad Ali (Egypt) attempted state-led cotton industrialization in the 1820s–1830s, only to see European powers—especially Britain—force open Egyptian markets and dismantle his protective tariffs. In the Ottoman heartland, state-led Tanzimat modernization and a brief 1876 constitution sought to strengthen the empire, later revived by the Young Turks’ 1908 push for constitutional rule and industrial reform.',
            'Across colonized regions, European imperial policy triggered deindustrialization: cheap machine-made British India textiles flooded local markets under unequal tariffs, transforming once-dominant manufacturing hubs like Bengal into raw materials export economies.'
          ],
          [
            ['industrialization', 'The long-term transformation of a society from an agrarian economy to one dominated by mechanized manufacturing, wage labor, and urban industry.'],
            ['urbanization', 'The rapid growth of cities as rural laborers migrated in search of factory wages, reshaping demographics, housing, and politics.'],
            ['corporations', 'Legally chartered business enterprises owned by shareholders that could raise vast capital and outlast individual founders.'],
            ['monopoly', 'Market dominance by a single firm or trust that controls supply and pricing in an industry such as steel, oil, or railroads.'],
            ['Meiji Restoration (Japan)', 'The 1868 political revolution that ended shogunal rule and launched rapid, state-directed industrialization, modern banking, and military reform in Japan.'],
            ['deindustrialization', 'The decline or destruction of a region’s domestic manufacturing capacity—often under foreign commercial competition or colonial tariff policies.'],
            ['raw materials', 'Unprocessed commodities such as raw cotton, rubber, palm oil, copper, and tin extracted in colonized or peripheral regions for industrial factories.'],
            ['limited-liability corporations', 'Business structures in which investors risk only the money they put into shares, encouraging widespread capital investment in large enterprises.'],
            ['stock & investment', 'Financial markets and equity shares through which banks and individual savers funded railroads, mines, and industrial conglomerates.'],
            ['Trans-Siberian Railroad', 'A 5,700-mile state-built rail line (1891–1904) connecting Moscow to the Pacific, designed to integrate Russian industry and project power into East Asia.'],
            ['Muhammad Ali (Egypt)', 'Ottoman governor of Egypt (r. 1805–1848) who built state-owned textile mills and modern armies before British military and commercial pressure curbed Egyptian industry.'],
            ['Young Turks', 'A coalition of Ottoman reformers and military officers who led the 1908 revolution to restore the 1876 constitution, modernize state institutions, and curb European dominance.'],
            ['British India textiles', 'India’s centuries-old handloom cotton industry, which collapsed as British colonial tariffs favored Lancashire factory cloth and raw-cotton exports.'],
            ['export economies', 'Regional economies structured around shipping one or two raw commodities or cash crops abroad while importing finished industrial goods.'],
            ['infrastructure', 'Foundational physical systems—including railways, ports, telegraph lines, and power grids—essential for industrial production and long-distance trade.']
          ],
          [],
          [
            P(
              'Meiji Era Modernization Edict & Charter Oath (Japan, 1868)',
              'Imperial State Decree (Comparing Viewpoints)',
              'Examine how Meiji leaders framed Western technology, rail infrastructure, and state-backed industry as urgent tools to defend Japanese sovereignty against Western imperialism.'
            ),
            P(
              'Indian Nationalist Critique of Colonial Textile Tariffs (Late 19th Century)',
              'Economic Critique (Comparing Viewpoints)',
              'Contrast Japan’s autonomous industrial policy with Indian critics’ evidence that British free-trade tariffs deliberately dismantled Bengal’s textile workshops.'
            )
          ]
        )
      ]
    ),
    C(
      'Industrial Society, Labor & Economic Thought (~1750 – ~1900)',
      'How did industrial factories reshape cities, families, and social classes—and how did workers, reformers, and thinkers clash over the best way to fix industrial inequality?',
      R({
        vocabCheck: [
          'Explain how industrial wage labor sharpened class divisions between the property-owning middle class (bourgeoisie) and the factory working class (proletariat).',
          'Describe how rapid migration into overcrowded tenements worsened pollution and strained urban sanitation & public health before municipal reforms took hold.',
          'Analyze why factory owners relied heavily on child labor and women in factories—and how investigative reports helped spur Britain’s Factory Acts.',
          'Trace how workers used labor unions, collective bargaining, and the strike alongside campaigns for expanded suffrage to improve their standard of living and social mobility.',
          'Compare Adam Smith’s defense of capitalism, laissez-faire, and free enterprise in a market economy driven by supply & demand and competition & profit with mercantilist controls.',
          'Contrast the cooperative experiments of utopian socialism under Robert Owen with the revolutionary socialism and communism outlined by Karl Marx and Friedrich Engels.',
          'Explain how The Communist Manifesto framed history as a class struggle between bourgeoisie and proletariat rather than a story of gradual reform.'
        ],
        timelineOrder: [
          'Adam Smith publishes The Wealth of Nations (1776), arguing that laissez-faire capitalism and supply & demand generate wealth more efficiently than state mercantilism.',
          'Rapid factory growth draws rural migration into dense British industrial cities, crowding workers into tenements with hazardous child labor and severe pollution (c. 1800–1830).',
          'Robert Owen tests utopian socialism at New Lanark (1800–1825) while Parliament’s Sadler Report (1832) exposes child labor abuses and catalyzes the Factory Acts (1833 onward).',
          'Karl Marx and Friedrich Engels publish The Communist Manifesto (1848), calling on the proletariat to overthrow bourgeois capitalism through class struggle.',
          'Late-19th-century workers legalize labor unions, deploy collective bargaining and the strike, and win broader male suffrage and urban sanitation & public health reforms.'
        ],
        visualAnalysis: [
          'Examine the urbanization chart (hist-g10-u4-urbanization-chart). What do the steep population curves of cities like Manchester, London, and Chicago reveal about the speed of industrial migration—and why did housing and sanitation systems fall behind?',
          'Analyze the industrial political cartoon (hist-g10-u4-political-cartoon) alongside the economic ideologies matrix (hist-g10-u4-ideologies-matrix). How did critics depict the balance of power between factory owners and workers, and how did capitalism, utopian socialism, and Marxism propose to resolve that tension?'
        ],
        checkUnderstanding: [
          'Why did early industrialization simultaneously create unprecedented consumer wealth and deepen daily misery for working-class families in tenements?',
          'How did the Factory Acts, municipal sanitation & public health investments, and expanded suffrage transform the state’s role in industrial society?',
          'Why did Karl Marx and Friedrich Engels dismiss Robert Owen’s utopian socialism as unworkable, and what did they argue was the inevitable outcome of capitalist competition & profit?',
          'How did labor unions and collective bargaining allow workers in Western Europe and North America to raise their standard of living without triggering the proletarian revolution Marx predicted?'
        ],
        discussion: [
          'Did the Industrial Revolution ultimately raise the working-class standard of living, or did those gains come only because labor unions, reformers, and voters forced governments to regulate capitalism?',
          'Why did Marxist ideas appeal strongly to exploited industrial workers in the 19th century, yet fail to produce the immediate global revolution Marx and Engels anticipated?'
        ],
        writingPrompt: 'Write a well-structured comparative paragraph contrasting Adam Smith’s laissez-faire capitalism with Karl Marx and Friedrich Engels’s revolutionary Marxism. Explain how each side interpreted competition, profit, class relations, and the proper role of government in an industrial economy, using at least four vocabulary terms and specific historical evidence.'
      }),
      [
        S(
          'Factory Life, Cities & the Labor Movement',
          [
            'Industrialization replaced seasonal farm rhythms with rigid clock-bound wage labor, sharpening social divisions between the factory-owning bourgeoisie (and broader professional middle class) and the propertyless urban proletariat (working class).',
            'Massive rural-to-urban and transatlantic migration flooded industrial hubs faster than housing could be built, packing working-class families into poorly ventilated tenements plagued by coal smoke pollution, contaminated water, and epidemic disease.',
            'To cut costs, early mills relied extensively on women in factories and child labor—paying them fractions of adult male wages for twelve-to-fourteen-hour shifts around unguarded machinery.',
            'Parliamentary investigations such as the 1832 Sadler Report shocked the public and led to the Factory Acts, restricting child labor and work hours while cities slowly invested in sewers, clean water, and sanitation & public health.',
            'Workers themselves organized labor unions to win higher wages and safer conditions through collective bargaining and the strike, while also campaigning for expanded suffrage—gradually opening paths to improved standard of living and limited social mobility.',
            'Building on women’s widespread factory and garment labor, activists launched organized campaigns for women\'s suffrage and legal rights, from the Seneca Falls Convention (1848) in the United States to the militant tactics of Emmeline Pankhurst (Suffragettes) in Britain. Beyond the West, women reformers in societies such as Egypt, India, and China linked demands for female education and political voice to broader anti-colonial and nationalist movements.'
          ],
          [
            ['working class', 'Industrial wage earners who owned no factories or land and depended on selling their labor for hourly or daily pay.'],
            ['middle class', 'An expanding urban stratum of factory owners, merchants, managers, engineers, and professionals who gained wealth and political influence during industrialization.'],
            ['tenements', 'Overcrowded, poorly built multi-family apartment buildings in industrial slums that often lacked indoor plumbing, light, or ventilation.'],
            ['child labor', 'The widespread employment of young children in textile mills, coal mines, and workshops for long hours at minimal pay under dangerous conditions.'],
            ['pollution', 'Severe contamination of urban air and waterways by coal smoke, chemical dyes, and industrial waste, causing respiratory and waterborne illnesses.'],
            ['labor unions', 'Voluntary associations of workers formed to defend wages, shorten workdays, and demand safer conditions from employers and governments.'],
            ['strike', 'An organized work stoppage by employees designed to pressure employers into negotiating better pay, hours, or working conditions.'],
            ['standard of living', 'The material well-being of a population, measured by real wages, nutrition, housing quality, life expectancy, and access to goods.'],
            ['suffrage', 'The legal right to vote in political elections, which working-class movements fought to extend beyond property-owning elites.'],
            ['women\'s suffrage', 'The organized movement to win women the legal right to vote and full political citizenship, gaining momentum across industrializing nations in the 19th and early 20th centuries.'],
            ['Seneca Falls Convention (1848)', 'The first U.S. women’s rights convention, organized in New York by Elizabeth Cady Stanton and Lucretia Mott, whose Declaration of Sentiments demanded legal equality and women’s suffrage.'],
            ['Emmeline Pankhurst (Suffragettes)', 'British activist who founded the Women’s Social and Political Union (1903), leading Suffragettes in militant protests, hunger strikes, and civil disobedience for women’s voting rights.'],
            ['wage labor', 'An economic relationship in which workers are paid cash wages by an employer rather than owning their own tools, land, or finished products.'],
            ['bourgeoisie', 'In 19th-century social and Marxist analysis, the capitalist class that owns factories, banks, and the means of production.'],
            ['proletariat', 'The industrial working class that possesses no productive property and must sell its labor power to survive.'],
            ['social mobility', 'The ability of individuals or families to move upward or downward across socioeconomic classes over a lifetime or between generations.'],
            ['women in factories', 'Working-class women who formed a large share of early textile and garment workforces while earning lower wages than men and managing household labor.'],
            ['sanitation & public health', 'Municipal infrastructure reforms—such as underground sewers, clean water mains, and street cleaning—that curbed cholera and typhoid in industrial cities.'],
            ['Factory Acts', 'A series of 19th-century British laws limiting child labor, shortening workdays for women and youths, and introducing government factory inspections.'],
            ['collective bargaining', 'Negotiations between union representatives and employers to establish binding contracts on wages, hours, and workplace safety.'],
            ['migration', 'Large-scale movement of people from rural villages to industrial cities—and across oceans—driven by agricultural displacement and factory job demand.']
          ],
          ['hist-g10-u4-urbanization-chart', 'hist-g10-u4-political-cartoon'],
          [
            P(
              'British Parliament, The Sadler Report on Child Labor (1832)',
              'Parliamentary Testimony (Comparing Viewpoints)',
              'Examine sworn testimony from young textile mill workers detailing exhaustion, beatings, and physical injuries suffered during fourteen-hour factory shifts.'
            ),
            P(
              'Factory Owner’s Defense of Industrial Wages & Discipline (c. 1830s)',
              'Employer Pamphlet (Comparing Viewpoints)',
              'Contrast the Sadler Report with a mill owner’s claim that steady factory wages kept poor families from starvation and that strict rules were essential for global competitiveness.'
            )
          ]
        ),
        S(
          'Capitalism, Socialism & Marxism',
          [
            'In 1776, Scottish philosopher Adam Smith articulated the case for capitalism and laissez-faire economics, arguing that a self-regulating market economy guided by supply & demand, competition & profit, and free enterprise generated far greater prosperity than state mercantilism.',
            'As industrial inequality widened, early critics known as utopian socialism advocates—most notably Welsh industrialist Robert Owen—built cooperative model towns like New Lanark with shorter hours, decent housing, and schools for workers’ children.',
            'German thinkers Karl Marx and Friedrich Engels rejected voluntary philanthropy as naive, developing a theory of revolutionary socialism and communism grounded in economic materialism.',
            'In their 1848 pamphlet The Communist Manifesto, Marx and Engels argued that all history was driven by class struggle—now pitting the exploiting bourgeoisie against the oppressed proletariat—and predicted that capitalist crises would spark a workers’ revolution.',
            'By the late 19th century, industrial states split across competing responses: Western democracies blended regulated capitalism with labor protections and welfare laws, while revolutionary socialists organized mass parties seeking to abolish private capital altogether.'
          ],
          [
            ['capitalism', 'An economic system based on private ownership of productive property, wage labor, and the reinvestment of profits in competitive markets.'],
            ['laissez-faire', 'The doctrine that governments should refrain from regulating prices, wages, or trade, allowing markets to operate freely.'],
            ['free enterprise', 'An economic arrangement in which private individuals and firms are free to start businesses, set prices, and compete with minimal state interference.'],
            ['Adam Smith', 'Scottish Enlightenment economist whose 1776 book The Wealth of Nations laid the intellectual foundation for free-market capitalism and division of labor.'],
            ['socialism', 'A broad political and economic movement advocating public or collective ownership of key industries and fairer distribution of industrial wealth.'],
            ['communism', 'A revolutionary form of socialism envisioning a classless, stateless society in which private property in the means of production is completely abolished.'],
            ['Karl Marx', 'German philosopher and economist who co-wrote The Communist Manifesto (1848) and Das Kapital, analyzing capitalism’s internal contradictions and class conflict.'],
            ['market economy', 'An economic system in which production, investment, and prices are determined by decentralized buyer and seller decisions rather than state planners.'],
            ['supply & demand', 'The interaction between the availability of goods and consumer desire for them that sets market prices in a capitalist economy.'],
            ['competition & profit', 'The twin incentives driving capitalist firms to cut costs, adopt new technologies, and capture market share.'],
            ['utopian socialism', 'Early 19th-century reformist theories proposing peaceful, voluntary cooperative communities to replace competitive industrial capitalism.'],
            ['Robert Owen', 'British textile manufacturer and utopian socialist who transformed his New Lanark mills into a model community with fair wages, housing, and schools.'],
            ['The Communist Manifesto', 'The 1848 political pamphlet by Karl Marx and Friedrich Engels calling for the proletariat to unite and overthrow bourgeois capitalism.'],
            ['class struggle', 'Marx’s central historical concept that societies evolve through conflict between owning and laboring classes over control of production.'],
            ['Friedrich Engels', 'German social theorist and Manchester mill owner’s son who documented working-class misery and co-authored The Communist Manifesto with Karl Marx.']
          ],
          ['hist-g10-u4-ideologies-matrix'],
          [
            P(
              'Adam Smith, The Wealth of Nations (1776)',
              'Economic Treatise (Comparing Viewpoints)',
              'Analyze Smith’s argument that division of labor, self-interest, and competition in a free market naturally multiply national wealth without heavy-handed state control.'
            ),
            P(
              'Karl Marx & Friedrich Engels, The Communist Manifesto (1848)',
              'Revolutionary Manifesto (Comparing Viewpoints)',
              'Contrast Smith’s market harmony with Marx and Engels’s claim that industrial capitalism reduces workers to commodities and makes revolutionary class struggle inevitable.'
            )
          ]
        )
      ]
    )
  ]
};
