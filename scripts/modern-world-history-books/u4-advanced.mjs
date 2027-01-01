// u4-advanced.mjs — Grade 10 Modern World History [Advanced], Unit 4
// Unit 4: The Industrial Revolution & Social Change (~1750 – ~1900)
// 2 chapters (Ch. 7–8), 4 sections. Rigorous comparative analysis, historiography, and document-based writing.
import { S, C, R, P } from './authoring.mjs';

export default {
  title: 'Unit 4: The Industrial Revolution & Social Change',
  summary:
    'An advanced seminar on the global transformation of work, technology, and society (~1750–1900): how Britain’s convergence of agricultural surplus, fossil fuels, capital accumulation, and property institutions launched the First and Second Industrial Revolutions, how state-sponsored industrialization in Meiji Japan and Russia contrasted with colonial deindustrialization in India and Egypt, and how industrial cities and factories sparked labor movements, feminism, laissez-faire capitalism, and Marxist socialism.',
  chapters: [
    C(
      'Origins, Steam & Global Spread (~1750 – ~1900)',
      'Why did industrialization begin in Great Britain, how did the First and Second Industrial Revolutions transform technology and global trade, and how did different nations respond to the shift?',
      R({
        vocabCheck: [
          'Explain how the Agricultural Revolution and the enclosure movement reorganized rural landholding, displaced smallholders, and supplied both surplus food and wage-seeking labor for the Industrial Revolution.',
          'Contrast the decentralized cottage industry with the centralized factory system, emphasizing how the spinning jenny, James Watt’s steam engine, and waterways & canals transformed textiles production.',
          'Analyze why Britain’s endowment of coal & iron, private property rights, capital accumulation, and access to global markets gave it decisive advantages in the factors of production (land, labor, capital).',
          'Trace how the cotton gin, interchangeable parts, mass production, railroads, steamships, and the telegraph compressed time and distance across Atlantic and imperial trade networks.',
          'Distinguish the First Industrial Revolution from the Second Industrial Revolution by comparing coal-and-textile mechanization with steel (Bessemer process), electricity, oil & chemicals, precision machinery, and the internal combustion engine.',
          'Explain how the fossil fuels revolution, submarine cables, specialization, and the assembly line accelerated global integration and corporate scale by the late nineteenth century.',
          'Compare how limited-liability corporations, stock & investment, economy of scale, and monopoly reshaped industrial capitalism across Western Europe and North America.',
          'Contrast state-sponsored industrialization in Meiji Restoration (Japan) (backed by zaibatsu (Japan)) and Sergei Witte (Russia)’s Trans-Siberian Railroad with the constrained modernization of Muhammad Ali (Egypt) and the Tanzimat reforms (Ottoman).',
          'Analyze how British India textiles suffered deindustrialization under imperial protectionism / tariffs and free-trade asymmetries, illustrating uneven global change and the rise of raw materials export economies.'
        ],
        timelineOrder: [
          '1750s–1780s: Britain’s Agricultural Revolution and enclosure movement consolidate farmland and displace rural laborers into towns, while the spinning jenny and James Watt’s improved steam engine launch the fossil fuels revolution in textiles (causal link: Enclosure frees labor and capital for mechanized production).',
          '1793–1830s: Eli Whitney’s cotton gin deepens Atlantic raw-cotton demand, while British coal & iron, waterways & canals, and early railroads connect mines to ports and accelerate urbanization (causal link: Steam transport scales factory output beyond local rivers).',
          '1833–1847: Amid fierce factory discipline, Parliament passes early Factory Acts regulating child and women’s hours, demonstrating that steam-powered industrial capitalism required state intervention to curb extreme labor exploitation (causal link: Mechanized factory scale provokes legislative reform).',
          '1850s–1870s: The Second Industrial Revolution—driven by steel (Bessemer process), submarine cables, oil & chemicals, electricity, and precision machinery—expands industrial power to Germany and the United States while imperial tariffs undermine British India textiles (causal link: Industrial dominance enables global deindustrialization of rival producers).',
          '1868–1890s: Japan’s Meiji Restoration (Japan) builds state-backed railways and zaibatsu (Japan) conglomerates, while Sergei Witte (Russia) champions the Trans-Siberian Railroad and protective tariffs to catch up with Western industrial rivals.',
          '1890s–1900s: Internal combustion engine designs, assembly line specialization, and multinational corporations cement an uneven global division between industrialized cores and raw-material export economies.'
        ],
        visualAnalysis: [
          'Examine the Global Spread of Industrialization Map (hist-g10-u4-global-spread-map): Trace the diffusion of mechanized industry from Great Britain to Western Europe, the United States, Russia, and Meiji Japan alongside regions experiencing deindustrialization such as British India and Egypt. What geographic, imperial, and policy factors explain why some regions industrialized rapidly while others became raw-material export economies?',
          'Analyze the First vs. Second Industrial Revolution Comparison Chart (hist-g10-u4-wave1-vs-wave2): Compare energy sources, leading sectors, transportation/communications, and corporate organization between Wave 1 (c. 1760–1830) and Wave 2 (c. 1870–1914). Why did the Second Industrial Revolution require far greater capital accumulation, scientific research, and limited-liability corporations?'
        ],
        sourceAnalysis: [
          'Compare an 18th-century British Enclosure Act / merchant account with an early textile mill worker’s testimony: How do landowners and merchants frame enclosure and mechanization as rational improvement and national wealth, whereas displaced rural workers and mill hands experience lost common rights, strict clock discipline, and wage insecurity?',
          'Compare a Meiji Era modernization edict (Japan) with a critique of colonial textile tariffs in British India: How did Japanese state leaders deliberately harness Western technology, education, and protectionism to preserve sovereignty, whereas Indian observers diagnosed imperial tariff asymmetries as the engine of local deindustrialization?'
        ],
        checkUnderstanding: [
          'Evaluate why the Industrial Revolution began in Great Britain rather than Qing China or Mughal India, weighing coal & iron proximity, high wages, private property rights, capital accumulation from Atlantic commerce, and navigable waterways & canals.',
          'Explain how the Second Industrial Revolution transformed the relationship between science, finance, and manufacturing through steel (Bessemer process), electricity, oil & chemicals, submarine cables, and the assembly line.',
          'Compare the mechanics and outcomes of state-sponsored industrialization in Meiji Japan and Tsarist Russia with the thwarted or partial industrial projects of Muhammad Ali in Egypt and the Ottoman Tanzimat reforms.',
          'Analyze how industrial capitalism produced uneven global change—turning colonies and semi-colonial regions into raw-material export economies while concentrating high-value manufacturing and monopoly power in industrial cores.'
        ],
        discussion: [
          'Structured Debate 1 — Inevitability vs. Contingency in Britain’s Takeoff: Was Britain’s Industrial Revolution the inevitable result of superior institutions (private property rights and capital markets), or a contingent convergence of accessible coal seams, colonial raw materials, and high labor costs?',
          'Structured Debate 2 — State-Led Catch-Up vs. Free-Market Industrialization: Comparing Britain’s private-capital model with Meiji Japan and Sergei Witte’s Russia, why did late-nineteenth-century industrializers rely so heavily on state-sponsored industrialization, protectionism, and zaibatsu/corporate concentration?'
        ],
        writingPrompt:
          'CCOT / MINI-DBQ SHORT ESSAY: Compare how Great Britain’s private-capital industrialization differed from state-sponsored industrialization in Meiji Japan and deindustrialization in British India between 1750 and 1900. Using evidence from British enclosure/mill accounts, Meiji modernization edicts, and Indian critiques of colonial tariffs, evaluate how state sovereignty, protectionism / tariffs, and imperial power shaped winners and losers in the global industrial economy.'
      }),
      [
        S(
          'Origins in Britain & the Two Industrial Revolutions',
          [
            'Britain’s Industrial Revolution emerged from a unique convergence of factors of production (land, labor, capital): the Agricultural Revolution and enclosure movement boosted food output and displaced rural laborers, while Atlantic trade fueled capital accumulation under stable private property rights.',
            'Early mechanization shifted production from rural cottage industry to the centralized factory system in textiles, powered by the spinning jenny, accessible coal & iron, waterways & canals, and James Watt’s steam engine—launching a transformative fossil fuels revolution.',
            'In the Atlantic economy, Eli Whitney’s cotton gin multiplied raw-cotton supply for British mills, while interchangeable parts, specialization, mass production, railroads, steamships, and the telegraph integrated national and transoceanic markets.',
            'After 1870, the Second Industrial Revolution pivoted from coal and iron to steel (Bessemer process), electricity, oil & chemicals, precision machinery, submarine cables, the internal combustion engine, and the assembly line—shifting industrial leadership toward Germany and the United States.'
          ],
          [
            ['Industrial Revolution', 'Structural transformation beginning in late-eighteenth-century Britain that replaced agrarian and artisanal economies with mechanized, fossil-fuel-powered factory production.'],
            ['Agricultural Revolution', 'Wave of eighteenth-century farming innovations—crop rotation, selective breeding, and seed drills—that raised yields, lowered food prices, and freed labor for urban industry.'],
            ['enclosure movement', 'Parliamentary privatization and fencing of formerly shared village common lands in Britain, consolidating commercial farms while pushing smallholders into wage labor.'],
            ['cottage industry', 'Pre-factory “putting-out” system in which rural households spun thread and wove cloth at home using merchant-supplied raw materials.'],
            ['factory system', 'Centralized mode of production concentrating workers, water- or steam-powered machines, and strict time discipline under one roof.'],
            ['steam engine', 'Coal-fired heat engine converting thermal energy into mechanical work to pump mines, drive factory shafts, and power locomotives and ships.'],
            ['James Watt', 'Scottish engineer whose 1760s–1770s separate-condenser improvements made the steam engine vastly more fuel-efficient and adaptable across industries.'],
            ['coal & iron', 'Twin mineral foundations of early British industrialization, providing concentrated thermal energy and durable structural material for engines, rails, and machinery.'],
            ['spinning jenny', 'Multi-spindle hand-powered spinning frame invented by James Hargreaves (c. 1764) that dramatically multiplied yarn output and bottleneck-pressured weaving.'],
            ['textiles', 'Woven and spun cloth—especially cotton goods—that served as the leading sector of early British mechanization and global export trade.'],
            ['railroads', 'Steam-locomotive iron track networks that slashed overland freight costs, standardized national time, and stimulated demand for coal, steel, and engineering.'],
            ['factors of production (land, labor, capital)', 'Core economic inputs required for industrial output: natural resources and sites (land), workforce (labor), and investable wealth and machinery (capital).'],
            ['waterways & canals', 'Navigable rivers and human-built canal networks in Britain that cheaply hauled bulky coal, iron ore, and finished manufactures before railroads.'],
            ['cotton gin', 'Mechanical device invented by Eli Whitney (1793) that rapidly separated cotton fibers from seeds, entrenching plantation slavery in the U.S. South to feed British mills.'],
            ['interchangeable parts', 'Standardized, precision-made components designed to fit any unit of a product, enabling rapid repair, assembly, and industrial scaling.'],
            ['mass production', 'High-volume manufacturing of standardized goods using specialized machinery and continuous workflow to lower unit costs.'],
            ['steamships', 'Iron- and steel-hulled vessels driven by steam engines that freed oceanic shipping from wind patterns and cut intercontinental travel times.'],
            ['telegraph', 'Electrical communication system transmitting coded messages near-instantaneously over wire, coordinating railway schedules, commodity prices, and empires.'],
            ['Second Industrial Revolution', 'Late-nineteenth-century wave of industrialization (c. 1870–1914) centered on steel, electricity, chemicals, petroleum, and science-based corporate R&D.'],
            ['steel (Bessemer process)', 'Cost-effective 1850s method of blowing air through molten pig iron to burn off impurities, yielding strong, flexible steel for rails, bridges, and ships.'],
            ['electricity', 'Controllable power source generated by dynamos and distributed via grids, transforming factory layout, urban lighting, and streetcar transit.'],
            ['internal combustion engine', 'Engine burning refined petroleum fuels inside cylinders, enabling lighter, mobile power for automobiles, trucks, and early aviation.'],
            ['capital accumulation', 'Concentration of investable profits from commerce, agriculture, banking, and colonial trade used to finance expensive factories and infrastructure.'],
            ['fossil fuels revolution', 'Historic shift from renewable biomass, wind, and water energy to subterranean coal and petroleum, breaking pre-industrial ecological ceilings on growth.'],
            ['private property rights', 'Legal protections for land, patents, and business contracts that reduced investment risk and rewarded technological innovation in Britain.'],
            ['precision machinery', 'Machine tools (lathes, milling machines, gauges) capable of shaping metal parts to exact tolerances for complex engines and interchangeable manufacture.'],
            ['oil & chemicals', 'Signature Second Industrial Revolution industries producing synthetic dyes, fertilizers, pharmaceuticals, explosives, and refined fuels.'],
            ['submarine cables', 'Insulated undersea telegraph lines—such as the 1866 transatlantic cable—linking continents in real time for global finance and imperial governance.'],
            ['assembly line', 'Sequential production layout in which a product moves past stationary workers performing repetitive, specialized tasks to maximize throughput.'],
            ['specialization', 'Division of complex manufacturing into narrow, repeatable tasks or regional industrial niches to boost speed, skill, and output per worker.']
          ],
          ['hist-g10-u4-global-spread-map', 'hist-g10-u4-wave1-vs-wave2'],
          [
            P(
              '18th-Century British Enclosure Act & Merchant Account',
              'Parliamentary Statute & Commercial Record (Comparing Viewpoints)',
              'Landowners and merchants justify privatizing village commons and investing in mechanized mills as engines of agricultural efficiency and national prosperity. Compare their language of improvement with workers’ accounts of lost livelihoods.'
            ),
            P(
              'Early British Textile Mill Worker’s Testimony',
              'Labor Testimony (Comparing Viewpoints)',
              'Recounting displacement from rural common land and twelve-hour shifts beside unguarded steam-driven looms, a mill worker describes strict fines, dust-choked air, and eroded autonomy. Contrast this lived experience with merchant optimism.'
            )
          ]
        ),
        S(
          'Global Spread, State-Led Industry & Deindustrialization',
          [
            'As industrialization spread across Western Europe and North America, firms grew into limited-liability corporations backed by stock & investment, using economy of scale and monopoly consolidation to dominate global industrial capitalism.',
            'To avoid Western subjugation, several non-Western and Eurasian states launched state-sponsored industrialization: after 1868, the Meiji Restoration (Japan) built railways, modern schools, and state-nurtured zaibatsu (Japan), while Sergei Witte (Russia) directed foreign loans and the Trans-Siberian Railroad.',
            'Earlier or less-insulated efforts—such as Muhammad Ali (Egypt)’s state textile monopolies and the Ottoman Empire’s Tanzimat reforms—were constrained by European commercial treaties that blocked protective tariffs. Ottoman reformers nevertheless pursued constitutional governance (1876) and institutional renewal, culminating in the Young Turks’ 1908 constitutional revolution aimed at modernizing the empire.',
            'Meanwhile, imperial asymmetries drove uneven global change: cheap Lancashire cottons and discriminatory protectionism / tariffs caused severe deindustrialization in British India textiles, converting India and other colonized regions into raw materials export economies.'
          ],
          [
            ['industrialization', 'Transition of a society’s economy from predominantly agrarian and handcrafted production to mechanized manufacturing and wage labor.'],
            ['urbanization', 'Rapid growth in the share of a population living in cities as rural migrants sought factory, transport, and service jobs.'],
            ['corporations', 'Legally recognized business entities owned by shareholders that can raise large sums of capital and outlast individual founders.'],
            ['monopoly', 'Market dominance by a single firm or trust able to control supply, crush rivals, and set prices in an industry.'],
            ['Meiji Restoration (Japan)', '1868 political revolution that ended Tokugawa shogunate rule and launched rapid state-directed industrialization and military modernization to preserve Japanese sovereignty.'],
            ['deindustrialization', 'Decline or collapse of a region’s traditional manufacturing capacity—most notably handloom textiles in India—under competition from imported machine-made goods.'],
            ['raw materials', 'Unprocessed agricultural or mineral commodities (cotton, rubber, palm oil, copper, tin) extracted in export economies to feed industrial factories.'],
            ['limited-liability corporations', 'Corporate legal structure capping an investor’s financial risk to the amount of stock purchased, encouraging widespread capital mobilization.'],
            ['stock & investment', 'Shares of corporate ownership traded on exchanges, allowing banks and individual savers to pool capital for railways, mines, and factories.'],
            ['Trans-Siberian Railroad', 'Massive Russian state-built rail line (1891–1916) linking Moscow to the Pacific, designed to integrate Siberia’s resources and project imperial power.'],
            ['Muhammad Ali (Egypt)', 'Ottoman governor of Egypt (r. 1805–1848) who pursued state-monopoly cotton industrialization and military reform before British-enforced free-trade treaties dismantled his tariffs.'],
            ['British India textiles', 'Once-dominant Indian handwoven cotton industry that declined sharply in the nineteenth century as British tariffs blocked Indian cloth while flooding India with machine-made British textiles.'],
            ['export economies', 'Colonial or peripheral economies structured around exporting a narrow range of raw commodities and cash crops while importing finished industrial goods.'],
            ['infrastructure', 'Foundational physical systems—railways, ports, telegraphs, bridges, and power grids—essential for industrial transport and state integration.'],
            ['industrial capitalism', 'Economic system in which private owners of capital and factories hire wage labor and reinvest profits to expand mechanized production.'],
            ['economy of scale', 'Cost advantage gained when expanding production volume lowers the average cost per unit through bulk purchasing and specialized machinery.'],
            ['state-sponsored industrialization', 'Top-down economic modernization in which the government funds infrastructure, subsidizes strategic firms, and directs tariffs rather than relying solely on private capital.'],
            ['zaibatsu (Japan)', 'Powerful family-controlled industrial and banking conglomerates (such as Mitsubishi and Mitsui) that partnered closely with the Meiji state.'],
            ['Sergei Witte (Russia)', 'Tsarist finance minister (1892–1903) who promoted protective tariffs, the gold standard, foreign investment, and heavy railway construction to industrialize Russia.'],
            ['Tanzimat reforms (Ottoman)', 'Mid-nineteenth-century Ottoman modernization program (1839–1876) seeking legal, administrative, and military renewal amid European economic penetration.'],
            ['Young Turks', 'Reformist coalition of Ottoman intellectuals and military officers who led the 1908 revolution to restore the 1876 constitution, modernize state institutions, and resist European imperial encroachment.'],
            ['protectionism / tariffs', 'Government taxes on imports and trade barriers used by industrializing states like Germany, the U.S., and Japan to shield infant industries from British competition.'],
            ['uneven global change', 'Asymmetrical nineteenth-century divergence in which Western Europe, North America, and Japan amassed industrial power while colonized regions became dependent commodity suppliers.']
          ],
          ['hist-g10-u4-timeline'],
          [
            P(
              'Meiji Era Modernization Edict (Japan, late 19th Century)',
              'Imperial State Decree (Comparing Viewpoints)',
              'Framed around “rich country, strong army,” Meiji officials urge subjects to adopt Western science, railways, and disciplined industry to defend national independence. Compare this sovereign strategy with colonial India’s tariff constraints.'
            ),
            P(
              'Critique of Colonial Textile Tariffs in British India',
              'Economic Petition / Commentary (Comparing Viewpoints)',
              'Indian merchants and observers protest how imperial duties penalize Indian handwoven cloth while granting duty-free entry to Lancashire cottons, hollowing out artisan towns. Contrast India’s forced openness with Japan’s state-led protection.'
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
          'Explain how industrial urbanization reshaped class structure into a property-owning bourgeoisie (middle class) and a wage-earning proletariat (working class), while triggering artisan displacement and Luddites machine-breaking.',
          'Analyze how rapid migration into overcrowded tenements produced urban slums & disease, industrial pollution, and urgent demands for sanitation & public health infrastructure.',
          'Trace how women in factories and child labor lowered employer wage bills while sharpening tensions between working-class survival, separate spheres ideology, early feminism, and the continuity of patriarchy.',
          'Explain how workers organized labor unions, collective bargaining, and the strike alongside political campaigns like the Chartist Movement for universal male suffrage.',
          'Assess how the Factory Acts and reform laws (education/hours) gradually raised the standard of living and social mobility for some workers while leaving deep inequalities intact.',
          'Contrast Adam Smith’s capitalism, laissez-faire, free enterprise, market economy, supply & demand, and competition & profit with utilitarianism (John Stuart Mill).',
          'Compare Robert Owen’s cooperative utopian socialism with the revolutionary scientific socialism of Karl Marx and Friedrich Engels in The Communist Manifesto.',
          'Define dialectical materialism, class struggle, means of production, and the conflict of bourgeoisie vs. proletariat in Marxist theory.',
          'Distinguish reformist vs. revolutionary socialism and explain how social democracy emerged as workers gained voting rights and legislative leverage.'
        ],
        timelineOrder: [
          '1776: Adam Smith publishes The Wealth of Nations, articulating laissez-faire, supply & demand, and free enterprise as the theoretical blueprint for market capitalism.',
          '1811–1816: Displaced handloom weavers and skilled artisans—known as Luddites—smash mechanized frames in England to protest falling wages and artisan displacement.',
          '1832–1833: Parliament’s Sadler Report exposes brutal child labor conditions in textile mills, catalyzing the 1833 Factory Act and launching state inspection of working hours.',
          '1838–1848: The British Chartist Movement campaigns for working-class suffrage and secret ballots, while in 1848 Karl Marx and Friedrich Engels publish The Communist Manifesto.',
          '1850s–1880s: Cholera outbreaks in urban slums force cities to invest in sanitation & public health, while reform laws (education/hours) expand schooling and legalize labor unions and collective bargaining.',
          '1880s–1900s: Socialists split between reformist vs. revolutionary socialism; social democracy parties win parliamentary seats across Western Europe while early feminism challenges the continuity of patriarchy.'
        ],
        visualAnalysis: [
          'Examine the Industrial Urbanization & Public Health Chart (hist-g10-u4-urbanization-chart): Track the percentage of population living in industrial cities alongside mortality rates before and after mid-nineteenth-century sanitation & public health reforms. What does this data reveal about the lag between rapid industrial growth and municipal reform?',
          'Analyze the Industrial Ideologies Comparison Matrix (hist-g10-u4-ideologies-matrix): Compare laissez-faire capitalism, utilitarianism (John Stuart Mill), utopian socialism (Robert Owen), and Marxism (Karl Marx & Friedrich Engels) across property ownership, the role of the state, and mechanisms of social change. Which ideology most directly shaped late-nineteenth-century social democracy?'
        ],
        sourceAnalysis: [
          'Compare British Parliament’s Sadler Report on child labor (1832) with a factory owner’s defense of industrial wages: How do parliamentary investigators use graphic physical testimony to justify state intervention, whereas mill owners appeal to international competition, parental choice, and laissez-faire principles?',
          'Compare Adam Smith’s The Wealth of Nations (1776) with Karl Marx and Friedrich Engels’s The Communist Manifesto (1848): How does Smith argue that self-interest and competition harmonize society through the market, whereas Marx and Engels contend that private ownership of the means of production inevitably polarizes society into class struggle?'
        ],
        checkUnderstanding: [
          'Explain why rapid industrial migration overwhelmed nineteenth-century cities, creating tenements, pollution, and urban slums & disease before municipal sanitation & public health reforms took hold.',
          'Analyze how industrialization altered gender and family roles differently across classes—contrasting working-class women in factories and child labor with middle-class separate spheres ideology and the rise of early feminism.',
          'Evaluate how labor unions, strikes, the Chartist Movement, and Parliament’s Factory Acts transformed working-class politics from machine-breaking (Luddites) toward organized collective bargaining and suffrage campaigns.',
          'Compare how Adam Smith, John Stuart Mill, Robert Owen, and Karl Marx diagnosed industrial inequality and proposed competing remedies ranging from market competition to state-regulated reform and proletarian revolution.'
        ],
        discussion: [
          'Structured Debate 1 — Standard of Living in the Industrial City: Did nineteenth-century industrialization ultimately improve the working-class standard of living through cheaper goods and eventual reform laws, or did decades of tenements, child labor, and disease represent a net decline in human well-being until workers forced concessions?',
          'Structured Debate 2 — Reform vs. Revolution: Given the rise of labor unions, expanded suffrage, and social democracy by 1900, did late-nineteenth-century reforms validate reformist socialism and utilitarianism over Karl Marx’s prediction of inevitable revolutionary collapse?'
        ],
        writingPrompt:
          'CCOT / MINI-DBQ SHORT ESSAY: Synthesize continuities and changes in labor, social class, and global economic power between 1750 and 1900. Drawing on concepts from the Sadler Report (1832), The Wealth of Nations (1776), and The Communist Manifesto (1848), evaluate how industrial capitalism transformed work and gender roles while generating new labor movements, competing economic ideologies, and enduring hierarchies.'
      }),
      [
        S(
          'Factory Life, Cities & the Labor Movement',
          [
            'Industrialization restructured society around two dominant urban classes: a property- and capital-owning bourgeoisie (middle class) and a wage-dependent proletariat (working class), while mechanized mills triggered widespread artisan displacement and Luddite protests.',
            'Rapid migration from rural villages packed workers into poorly ventilated tenements plagued by coal-smoke pollution and urban slums & disease, prompting gradual municipal investments in sanitation & public health.',
            'Employers heavily recruited child labor and women in factories for lower wages; while middle-class households championed separate spheres ideology, working-class women bore dual burdens of factory shifts and unpaid domestic work—illustrating the continuity of patriarchy alongside emerging early feminism.',
            'Workers countered harsh conditions through labor unions, collective bargaining, the strike, and political mobilization such as the Chartist Movement for suffrage, eventually winning the Factory Acts and broader reform laws (education/hours) that slowly improved the standard of living and social mobility.',
            'Building on women’s entry into industrial wage labor and public reform, organized women\'s suffrage campaigns emerged from the Seneca Falls Convention (1848) in the United States to the militant protests of Emmeline Pankhurst (Suffragettes) in Britain. Globally, feminist activism intersected with anti-imperialism and nationalism—exemplified by Qiu Jin (China), who linked women’s education and unbinding of feet to anti-Qing revolution, and Huda Sha\'arawi (Egypt), who connected women’s emancipation to anti-colonial resistance against British rule.'
          ],
          [
            ['working class', 'Industrial wage earners who owned no productive property and relied on selling their labor in factories, mines, docks, and transport.'],
            ['middle class', 'Growing industrial-era stratum of factory owners, merchants, managers, engineers, and professionals positioned between aristocrats and manual laborers.'],
            ['tenements', 'Multi-story, overcrowded urban apartment buildings with minimal light, ventilation, or plumbing that housed industrial working families.'],
            ['child labor', 'Widespread employment of young children in textile mills, coal mines, and workshops for long hours at a fraction of adult wages.'],
            ['pollution', 'Severe contamination of industrial air and waterways by coal smoke, chemical runoff, and human waste in manufacturing centers.'],
            ['labor unions', 'Voluntary associations of workers formed to negotiate higher wages, shorter hours, and safer workplaces with employers.'],
            ['strike', 'Organized work stoppage by employees designed to pressure owners into granting wage or workplace concessions.'],
            ['standard of living', 'Measure of material well-being—including real wages, nutrition, housing quality, life expectancy, and leisure—debated across early and late industrialization.'],
            ['suffrage', 'The legal right to vote in political elections, gradually expanded beyond wealthy property owners through nineteenth-century reform movements.'],
            ['women\'s suffrage', 'Organized movement to secure women’s legal right to vote and full political citizenship, growing out of industrial-era labor activism and reform campaigns.'],
            ['Seneca Falls Convention (1848)', 'First U.S. women’s rights convention, organized in New York by Elizabeth Cady Stanton and Lucretia Mott, issuing the Declaration of Sentiments to demand legal equality and suffrage.'],
            ['Emmeline Pankhurst (Suffragettes)', 'British activist who founded the Women’s Social and Political Union (1903), leading Suffragettes in militant demonstrations, hunger strikes, and civil disobedience for voting rights.'],
            ['Qiu Jin (China)', 'Chinese feminist, poet, and revolutionary (1875–1907) who founded a women’s journal, opposed foot-binding, and advocated women’s education and anti-Qing liberation.'],
            ['Huda Sha\'arawi (Egypt)', 'Egyptian feminist and nationalist leader (1879–1947) who organized women’s participation in the 1919 anti-British revolution and founded the Egyptian Feminist Union.'],
            ['wage labor', 'Economic relationship in which workers sell their labor power to an employer for hourly, daily, or piece-rate pay rather than owning their own tools or output.'],
            ['bourgeoisie', 'Social class of capitalist owners, financiers, and industrialists who controlled factories, banks, and commercial enterprises.'],
            ['proletariat', 'Industrial working class that lacked ownership of productive machinery and depended entirely on wage employment.'],
            ['social mobility', 'Ability of individuals or families to move up or down the socioeconomic ladder across generations through education, capital, or skilled trades.'],
            ['women in factories', 'Large-scale employment of working-class women in textile mills and garment shops, earning lower wages than men while still managing household duties.'],
            ['sanitation & public health', 'Municipal infrastructure and medical reforms—sewers, clean water pipes, and smallpox vaccination—enacted to curb cholera and typhus in industrial cities.'],
            ['Factory Acts', 'Series of British parliamentary laws beginning in 1833 that restricted child labor, shortened textile shifts, and created government factory inspectors.'],
            ['collective bargaining', 'Negotiation between organized worker representatives (unions) and employers over wages, hours, and working conditions.'],
            ['migration', 'Large-scale movement of rural laborers into industrial cities—and across oceans—in search of wage work and economic survival.'],
            ['urban slums & disease', 'Dense, impoverished city districts where contaminated water and crowding fueled deadly outbreaks of cholera, tuberculosis, and typhoid.'],
            ['artisan displacement', 'Loss of livelihood and status among skilled handloom weavers, shoemakers, and craftspeople undercut by cheaper factory goods.'],
            ['Luddites', 'Early-nineteenth-century English textile artisans (1811–1816) who smashed power looms and shearing frames to protest wage cuts and mechanization.'],
            ['Chartist Movement', 'Mass British working-class movement (1838–1848) demanding the People’s Charter: universal male suffrage, secret ballots, and parliamentary reform.'],
            ['reform laws (education/hours)', 'Late-nineteenth-century statutes mandating elementary schooling, limiting maximum workdays, and extending basic workplace protections.'],
            ['separate spheres ideology', 'Middle-class gender ideal confining women to unpaid domestic morality and childrearing while reserving public business and politics for men.'],
            ['early feminism', 'Nineteenth-century movements advocating women’s legal property rights, access to higher education, workplace equality, and voting rights.'],
            ['continuity of patriarchy', 'Persistence of male legal, political, and wage dominance across both middle-class domesticity and working-class factory hierarchies despite industrial change.']
          ],
          ['hist-g10-u4-urbanization-chart', 'hist-g10-u4-political-cartoon'],
          [
            P(
              'British Parliament’s Sadler Report on Child Labor (1832)',
              'Parliamentary Inquiry (Comparing Viewpoints)',
              'Testimony from young mill workers documents sixteen-hour shifts, beatings, and lifelong physical deformities, building the moral case for state regulation. Compare these firsthand accounts with owners’ defense of industrial wages.'
            ),
            P(
              'Factory Owner’s Defense of Industrial Wages',
              'Employer Testimony / Pamphlet (Comparing Viewpoints)',
              'Mill proprietors argue that factory wages keep destitute families from starvation, that foreign rivals would capture markets if hours were cut, and that Parliament should not meddle in private contracts. Contrast this logic with the Sadler Report.'
            )
          ]
        ),
        S(
          'Capitalism, Socialism & Marxism',
          [
            'Classical capitalism drew on Adam Smith’s argument for laissez-faire and free enterprise, holding that a self-regulating market economy governed by supply & demand and competition & profit allocates resources more efficiently than mercantilist state control.',
            'As factory misery deepened, thinkers diverged: John Stuart Mill’s utilitarianism (John Stuart Mill) argued governments should intervene to maximize the greatest happiness for the greatest number, while Robert Owen tested cooperative communities under utopian socialism.',
            'In 1848, Karl Marx and Friedrich Engels published The Communist Manifesto, arguing through dialectical materialism that history is driven by class struggle between owners of the means of production and workers (bourgeoisie vs. proletariat), culminating in communism.',
            'By the late nineteenth century, socialist movements split between reformist vs. revolutionary socialism: while revolutionaries anticipated the violent overthrow of capitalism, social democracy parties pursued electoral gains, labor protections, and welfare legislation.'
          ],
          [
            ['capitalism', 'Economic system characterized by private ownership of capital and productive resources, wage labor, and profit-driven investment in competitive markets.'],
            ['laissez-faire', 'Doctrine advocating minimal government interference in commerce, wages, and prices, trusting market competition to regulate economic life.'],
            ['free enterprise', 'Economic principle allowing private individuals and firms to start businesses, own property, and compete for profit with limited state direction.'],
            ['Adam Smith', 'Scottish Enlightenment philosopher (1723–1790) whose The Wealth of Nations (1776) critiqued mercantilism and explained market coordination via the “invisible hand.”'],
            ['socialism', 'Broad economic and political philosophy advocating social or public ownership and democratic control of key resources and industries to reduce inequality.'],
            ['communism', 'Marxist vision of a classless, stateless society in which private property is abolished and goods are shared according to human need.'],
            ['Karl Marx', 'German philosopher and economist (1818–1883) who analyzed industrial capitalism as an exploitative system destined to be overthrown by the proletariat.'],
            ['market economy', 'System in which prices, production, and resource allocation are determined primarily by decentralized exchanges between buyers and sellers.'],
            ['supply & demand', 'Core market mechanism in which the availability of goods and consumer desire interact to set equilibrium prices and production levels.'],
            ['competition & profit', 'Twin incentives of capitalist markets driving firms to cut costs, innovate technologies, and capture market share.'],
            ['utopian socialism', 'Early-nineteenth-century movement proposing voluntary, cooperative model communities to replace industrial competition with harmony.'],
            ['Robert Owen', 'Welsh textile manufacturer and reformer (1771–1858) who built model schools and shorter-hour housing at New Lanark before backing cooperative communities.'],
            ['The Communist Manifesto', '1848 political pamphlet by Marx and Engels summarizing class struggle and calling on workers of the world to unite against capitalist rule.'],
            ['class struggle', 'Central Marxist concept holding that conflict between exploiting owners and exploited laborers drives historical transformation.'],
            ['Friedrich Engels', 'German industrialist-turned-socialist (1820–1895) who co-authored The Communist Manifesto and documented working-class misery in Manchester.'],
            ['means of production', 'Physical and financial assets—factories, land, mines, railways, and machinery—used to produce goods and generate wealth.'],
            ['bourgeoisie vs. proletariat', 'Marx’s fundamental class antagonism between capitalist owners who extract surplus value and propertyless wage workers who create it.'],
            ['dialectical materialism', 'Marxist framework interpreting historical change as the outcome of material economic contradictions rather than abstract ideas alone.'],
            ['utilitarianism (John Stuart Mill)', 'Moral and political philosophy judging laws by whether they produce the greatest good for the greatest number, justifying targeted state social reforms.'],
            ['reformist vs. revolutionary socialism', 'Late-nineteenth-century divide between socialists seeking gradual gains through parliaments and unions versus those demanding violent overthrow of the capitalist state.'],
            ['social democracy', 'Political movement combining democratic elections and civil liberties with state welfare, progressive taxation, and labor protections within or beyond capitalism.']
          ],
          ['hist-g10-u4-ideologies-matrix'],
          [
            P(
              'Adam Smith’s The Wealth of Nations (1776)',
              'Economic Treatise (Comparing Viewpoints)',
              'Smith argues that division of labor and competitive self-interest—guided by an “invisible hand”—expand national wealth far better than state monopolies. Compare his faith in market harmony with Marx and Engels’s diagnosis of class exploitation.'
            ),
            P(
              'Karl Marx & Friedrich Engels’s The Communist Manifesto (1848)',
              'Revolutionary Manifesto (Comparing Viewpoints)',
              'Marx and Engels contend that industrial capitalism has simplified class conflict into two hostile camps—bourgeoisie and proletariat—whose crisis can only end with public ownership of the means of production. Contrast their prognosis with Smith’s market optimism.'
            )
          ]
        )
      ]
    )
  ]
};
