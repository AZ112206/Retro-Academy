// u4-honors.mjs — Grade 11 U.S. History [Honors], Unit 4
// Unit 4: Sectional Crisis & the Civil War (1844 – 1865)
// 4 chapters (Ch. 10–13), 7 sections. Honors-level synthesis examining Manifest Destiny, the Mexican–American War, the collapse of sectional compromises and the Second Party System, Union and Confederate mobilization, battlefield turning points, emancipation and Black military service, wartime home fronts, total war, and the unfinished legacy of 1865.
import { S, C, R, P } from './authoring.mjs';

export default {
  title: 'Unit 4: Sectional Crisis & the Civil War',
  summary: 'Between 1844 and 1865, rapid territorial expansion under the banner of Manifest Destiny and the Mexican–American War reopened fierce battles over whether slavery would spread into the West, shattering the Second Party System and defeating every legislative and judicial attempt at compromise. Following Abraham Lincoln’s election in 1860 and Southern secession, four years of industrialized Civil War evolved from a struggle to preserve the Union into a revolutionary war of emancipation and total war that abolished chattel slavery nationwide, claimed roughly 620,000 to 750,000 lives, and left profound constitutional questions for Reconstruction.',
  chapters: [
    C(
      'Manifest Destiny & the Road to Disunion (1844 – 1860)',
      'Why did westward expansion turn slavery from a regional debate into a national political crisis that broke the two-party system?',
      R({
        vocabCheck: [
          'Define Manifest Destiny and explain how President James K. Polk pursued both Texas annexation (1845) and the Oregon Treaty (1846) differently with Mexico versus Great Britain.',
          'Trace the disputed border clash that ignited the Mexican–American War (1846–48) and summarize the territorial and human terms of the Treaty of Guadalupe Hidalgo.',
          'Why did the Wilmot Proviso—though never enacted by the Senate—realign congressional voting along sectional rather than party lines, and how did the California Gold Rush accelerate the crisis?',
          'List the major provisions of the Compromise of 1850 and explain why the strengthened Fugitive Slave Act outraged many Northerners while Uncle Tom’s Cabin mobilized antislavery sentiment.',
          'How did Stephen Douglas’s Kansas–Nebraska Act (1854) apply popular sovereignty to repeal the Missouri Compromise, and how did that policy erupt into Bleeding Kansas?',
          'Summarize Chief Justice Roger Taney’s two main rulings in Dred Scott v. Sandford (1857) and explain why the decision alarmed Free-Soilers and Republicans.',
          'Compare the Northern and Southern reactions to John Brown’s Raid (1859) and explain how a four-way split in the Election of 1860 triggered Deep South secession.'
        ],
        timelineOrder: [
          '1845–1848: Following Texas annexation (1845) and the Oregon Treaty (1846), the Mexican–American War (1846–48) ends with the Treaty of Guadalupe Hidalgo as the Wilmot Proviso sparks sectional conflict.',
          '1849–1852: The California Gold Rush propels California’s free-state bid, producing the Compromise of 1850 (including the harsh Fugitive Slave Act) and Harriet Beecher Stowe’s Uncle Tom’s Cabin (1852).',
          '1854–1856: The Kansas–Nebraska Act (1854) introduces popular sovereignty north of 36°30′, destroying the Whig Party, birthing the Republican Party, and igniting Bleeding Kansas.',
          '1857–1859: The Supreme Court’s Dred Scott v. Sandford (1857) ruling denies Black citizenship and invalidates federal territorial bans on slavery, followed by John Brown’s Raid (1859) on Harpers Ferry.',
          '1860–1861: Republican Abraham Lincoln wins the four-way Election of 1860 without a single Southern electoral vote, prompting South Carolina to lead Deep South secession.'
        ],
        visualAnalysis: [
          'Examine the territorial expansion and sectional crisis map (hist-g11-u4-1848-1860-map). How did adding the Mexican Cession and Gadsden Purchase challenge the 1820 Missouri Compromise line (36°30′) and create competing designs for free-labor homesteads versus slaveholding expansion?',
          'Using hist-g11-u4-1848-1860-map, trace how the Compromise of 1850 and the Kansas–Nebraska Act (1854) progressively opened western territories to popular sovereignty—and explain why Kansas became a violent battleground between proslavery and free-state settlers.'
        ],
        checkUnderstanding: [
          'Why did Northern Whigs like young Congressman Abraham Lincoln and writers like Henry David Thoreau criticize the Mexican–American War even as popular newspapers celebrated U.S. military victories?',
          'How did Free Soil ideology—which opposed slavery’s westward spread primarily to preserve land and opportunity for white yeoman farmers and wage earners—differ from moral abolitionism, which demanded immediate emancipation and Black civil equality?',
          'Why did the Fugitive Slave Act of 1850 backfire politically for Southern slaveholders by compelling Northern citizens and local officials to witness and assist in the capture of freedom seekers?',
          'In what ways did the Kansas–Nebraska Act (1854) and Dred Scott v. Sandford (1857) together convince millions of Northerners that a "Slave Power" conspiracy intended to nationalize slavery everywhere?'
        ],
        discussion: [
          'Could any constitutional compromise after 1854 have prevented disunion, or had the economic and moral systems of the free-labor North and slaveholding South become fundamentally irreconcilable?',
          'Evaluate John Brown’s actions at Harpers Ferry (1859): why did many enslaved people and abolitionists view him as a righteous martyr while white Southerners saw him as proof that the North backed violent insurrection?'
        ],
        writingPrompt: 'Write a well-structured comparative paragraph either (a) comparing the goals, provisions, and political consequences of the Compromise of 1850 and the Kansas–Nebraska Act (1854), OR (b) contrasting Free Soil ideology with moral abolitionist arguments against slavery in the 1840s and 1850s. Support your comparison with at least four vocabulary terms and specific historical evidence.'
      }),
      [
        S(
          'Manifest Destiny & the Mexican–American War',
          [
            'Coined by journalist John L. O’Sullivan in 1845, Manifest Destiny expressed the widespread belief that divine providence destined the United States to expand democratic institutions across the North American continent—an ideology that inspired mass overland migration while justifying the dispossession of Indigenous nations and Mexican residents.',
            'Elected in 1844 on an ardent expansionist platform after Congress completed Texas annexation (1845), President James K. Polk avoided a two-front war by negotiating the Oregon Treaty (1846) with Great Britain, dividing the Oregon Country peacefully at the 49th parallel.',
            'Toward Mexico, however, Polk dispatched U.S. troops into contested territory between the Nueces River and the Rio Grande; after Mexican cavalry clashed with U.S. patrols in April 1846, Congress declared the Mexican–American War (1846–48), overriding Northern Whig critics who questioned where American blood had been shed.',
            'Following U.S. campaigns into northern Mexico, California, and Mexico City, the Treaty of Guadalupe Hidalgo (1848) confirmed the Rio Grande border and transferred over 525,000 square miles—the Mexican Cession—to the United States for $15 million, pledging citizenship and property protections that Mexican Americans and Native peoples frequently saw violated.',
            'Even before peace was signed, Pennsylvania Congressman David Wilmot introduced the Wilmot Proviso to ban slavery in any territory acquired from Mexico, fracturing Congress along sectional lines just as the 1848–1849 California Gold Rush drew hundreds of thousands of "Forty-Niners" around the globe, devastated California Native populations, and forced an immediate showdown over California statehood.'
          ],
          [
            ['Manifest Destiny', 'The mid-nineteenth-century belief that the United States had a divinely ordained mission and natural right to expand its territory and institutions from the Atlantic to the Pacific Ocean.'],
            ['James K. Polk', 'Eleventh U.S. president (1845–1849) and Jacksonian Democrat whose single-term expansionist agenda secured the Oregon boundary settlement, fought the Mexican–American War, and acquired California and the Southwest.'],
            ['Texas annexation (1845)', 'The 1845 admission of the slaveholding Republic of Texas into the Union by joint congressional resolution, sharply escalating diplomatic and border tensions with Mexico.'],
            ['Oregon Treaty (1846)', 'The 1846 diplomatic agreement between the United States and Great Britain extending the 49th-parallel border to Puget Sound, averting war despite expansionist slogans of "Fifty-Four Forty or Fight!"'],
            ['Mexican–American War (1846–48)', 'The armed conflict between the United States and Mexico sparked by the Texas border dispute along the Rio Grande, ending in U.S. occupation of Mexico City and vast Mexican territorial losses.'],
            ['Treaty of Guadalupe Hidalgo', 'The February 1848 peace treaty ending the Mexican–American War, in which Mexico recognized Texas’s Rio Grande border and ceded California and the Southwest (the Mexican Cession) to the United States for $15 million.'],
            ['Wilmot Proviso', 'An 1846 congressional amendment proposed by David Wilmot to prohibit slavery in any land won from Mexico; repeatedly passed by the House and blocked in the Senate, it galvanized sectional polarization.'],
            ['California Gold Rush', 'The massive 1848–1849 migration of American, Latin American, European, and Chinese prospectors to California following gold discoveries at Sutter’s Mill, enabling California to seek rapid admission as a free state.']
          ],
          ['hist-g11-u4-1848-1860-map'],
          [
            P(
              'John L. O’Sullivan, "Annexation," United States Magazine and Democratic Review (July–August 1845)',
              'Expansionist Editorial (Providence vs. Antiwar Conscience)',
              'Analyze how O’Sullivan invoked "manifest destiny to overspread the continent allotted by Providence" to portray territorial annexation as the peaceful spread of republican liberty.'
            ),
            P(
              'Abraham Lincoln, "Spot Resolutions" in the U.S. House (1847) & Henry David Thoreau, Civil Disobedience (1849)',
              'Congressional Resolution & Political Essay (Providence vs. Antiwar Conscience)',
              'Contrast Lincoln’s demand that Polk prove the exact "spot" on U.S. soil where war began and Thoreau’s refusal to pay poll taxes supporting an aggressive war that expanded slave territory.'
            )
          ]
        ),
        S(
          'Failure of Compromise & the Election of 1860',
          [
            'Brokered by Henry Clay and shepherded through Congress by Stephen A. Douglas, the Compromise of 1850 admitted California as a free state, banned the slave trade (though not slavery) in Washington, D.C., organized Utah and New Mexico under territorial votes, and enacted a draconian Fugitive Slave Act—denying accused runaways jury trials and compelling Northern citizens to join slave-catching posses.',
            'Northern resistance to federal slave catchers and Harriet Beecher Stowe’s bestselling novel Uncle Tom’s Cabin (1852) heightened sectional hostility, yet most white Northerners were NOT moral abolitionists championing racial equality; instead, a far broader coalition embraced Free Soil ideology, opposing slavery’s westward expansion to protect white independent farmers and wage workers from competing against slaveholding planters.',
            'Seeking Southern backing for a Chicago-linked transcontinental railroad, Senator Douglas pushed through the Kansas–Nebraska Act (1854), repealing the 1820 Missouri Compromise ban north of 36°30′ in favor of popular sovereignty; the backlash shattered the Whig Party, gave rise to the strictly Northern Republican Party on a Free Soil platform, and turned Kansas Territory into a guerrilla warzone known as Bleeding Kansas.',
            'Sectional polarization deepened when Chief Justice Roger B. Taney ruled in Dred Scott v. Sandford (1857) that African Americans—enslaved or free—could never be U.S. citizens and that Congress lacked constitutional power to ban slavery in any federal territory, followed two years later by radical abolitionist John Brown’s Raid (1859) on the federal arsenal at Harpers Ferry, Virginia, which terrified white Southerners into arming state militias.',
            'When the Democratic Party split into Northern and Southern wings in the four-candidate Election of 1860, Republican Abraham Lincoln won an Electoral College majority exclusively in the free states—pledging not to touch slavery where it existed but to halt its expansion—prompting South Carolina in December 1860 and six other Deep South cotton states to declare secession and form the Confederate States of America.'
          ],
          [
            ['Compromise of 1850', 'A five-bill legislative package that admitted California as a free state, ended the D.C. slave trade, opened Utah and New Mexico to popular sovereignty, settled Texas’s boundary/debt, and passed a harsher Fugitive Slave Act.'],
            ['Fugitive Slave Act', 'The controversial 1850 federal law requiring Northern officials and private citizens to assist in capturing alleged freedom seekers, denying accused individuals a jury trial or the right to testify while paying federal commissioners higher fees to return detainees to bondage.'],
            ["Uncle Tom's Cabin", 'Harriet Beecher Stowe’s 1852 antislavery novel depicting the cruelty and family separations of chattel slavery, selling hundreds of thousands of copies in the North while banned and denounced as slander across the South.'],
            ['Kansas–Nebraska Act (1854)', 'Senator Stephen A. Douglas’s 1854 statute organizing Kansas and Nebraska Territories under popular sovereignty and explicitly repealing the Missouri Compromise’s 36°30′ prohibition on slavery.'],
            ['popular sovereignty', 'The political doctrine that white male settlers living in a federal territory—rather than Congress—should vote to decide whether to permit or prohibit slavery within their borders.'],
            ['Bleeding Kansas', 'The violent 1854–1858 conflict in Kansas Territory featuring ballot fraud, rival territorial governments, the sack of Lawrence, John Brown’s Pottawatomie killings, and armed clashes between proslavery "Border Ruffians" and Free-State settlers.'],
            ['Dred Scott v. Sandford (1857)', 'The sweeping 1857 Supreme Court ruling declaring that Black Americans had no rights of U.S. citizenship and that the Fifth Amendment barred Congress from prohibiting slavery in any federal territory.'],
            ["John Brown's Raid (1859)", 'Abolitionist John Brown’s October 1859 armed seizure of the U.S. arsenal at Harpers Ferry, Virginia, intended to spark a mass uprising of enslaved people; Brown’s execution polarized Northern admirers and terrified Southern slaveholders.'],
            ['Election of 1860', 'The four-way 1860 presidential race among Abraham Lincoln (Republican), Stephen Douglas (Northern Democrat), John C. Breckinridge (Southern Democrat), and John Bell (Constitutional Union), won by Lincoln strictly through free-state electoral votes.'],
            ['secession', 'The formal withdrawal of eleven slaveholding Southern states from the United States in 1860–1861, beginning with South Carolina on December 20, 1860, to establish the Confederate States of America in defense of slavery and state sovereignty.']
          ],
          [],
          [
            P(
              'Frederick Douglass, "What to the Slave Is the Fourth of July?" Address at Rochester, New York (July 5, 1852)',
              'Abolitionist Oratory (Constitutional Exclusion vs. Founding Ideals)',
              'Examine how Douglass contrasted white Americans’ celebration of 1776 liberty with the hypocrisy of the Fugitive Slave Act while arguing that the Constitution, properly read, need not remain a proslavery document.'
            ),
            P(
              'Chief Justice Roger B. Taney, Majority Opinion in Dred Scott v. Sandford (March 6, 1857)',
              'Supreme Court Opinion (Constitutional Exclusion vs. Founding Ideals)',
              'Contrast Taney’s claim that at the Founding African Americans had "no rights which the white man was bound to respect" and that enslaved people were constitutionally protected property across all federal territories.'
            )
          ]
        )
      ]
    ),
    C(
      'Outbreak, Strategy & the Eastern/Western Theaters (1861 – 1863)',
      'How did the Union and Confederacy mobilize different resources and strategies—and why did early battles prove the war would be long and devastating?',
      R({
        vocabCheck: [
          'Compare the population, industrial capacity, railroad mileage, and political leadership of Union vs. Confederacy under Abraham Lincoln and Jefferson Davis.',
          'Explain how the crisis at Fort Sumter (1861) triggered Upper South secession and why keeping the border states loyal was vital to Lincoln’s early war policy.',
          'Describe the three strategic pillars of Winfield Scott’s Anaconda Plan and explain why Confederate hopes for King Cotton diplomacy failed to win British or French recognition.',
          'What lessons did the Battle of Bull Run and the naval duel of ironclads (Monitor vs. Merrimack) teach commanders about nineteenth-century warfare?',
          'Contrast Union setbacks against Robert E. Lee and Stonewall Jackson during the Seven Days’ Battles in Virginia with Ulysses S. Grant’s costly Western victory at Shiloh.',
          'Why was the Battle of Antietam (1862) a pivotal military and diplomatic moment despite George McClellan’s refusal to pursue Lee’s retreating army?',
          'Explain how simultaneous July 1863 Union triumphs at the Battle of Gettysburg (1863)—led by George Meade halting Pickett’s Charge—and the Battle of Vicksburg (1863)—securing Mississippi River control—served as wartime turning points, and summarize how Lincoln’s Gettysburg Address redefined the Union cause.'
        ],
        timelineOrder: [
          'April–July 1861: Confederate artillery bombards Fort Sumter (1861), Abraham Lincoln calls for volunteers while securing the border states, and Confederate troops rout Union forces at the First Battle of Bull Run.',
          'March–July 1862: Union and Confederate ironclads (Monitor vs. Merrimack) clash at Hampton Roads, Ulysses S. Grant prevails at Shiloh in Tennessee, and Robert E. Lee repels McClellan in the Seven Days’ Battles.',
          'September 17, 1862: George McClellan checks Lee’s Maryland invasion at the Battle of Antietam (1862)—the bloodiest single day in U.S. history—halting British diplomatic intervention and enabling Lincoln’s preliminary emancipation step.',
          'July 1–4, 1863: Twin turning points reshape the war as George Meade defeats Lee and Pickett’s Charge at the Battle of Gettysburg (1863) while Grant captures the Battle of Vicksburg (1863) to achieve full Mississippi River control.',
          'November 19, 1863: dedicating a national soldiers’ cemetery in Pennsylvania, Lincoln delivers the Gettysburg Address, framing the war as "a new birth of freedom."'
        ],
        visualAnalysis: [
          'Analyze the Union vs. Confederate comparative resources chart (hist-g11-u4-resources-chart). Why didn’t the Union’s overwhelming superiority in population, factory output, firearms, railroads, and naval tonnage produce a quick victory in 1861–1862?',
          'Examine the Eastern and Western Theaters campaign map (hist-g11-u4-civil-war-east-west-map). Compare the geographic deadlock between Washington and Richmond in the East with Union riverine and rail advances under Grant that split the Confederacy along the Mississippi River at Vicksburg.'
        ],
        checkUnderstanding: [
          'Why did Confederates believe fighting a defensive war on familiar terrain with experienced commanders like Robert E. Lee and Stonewall Jackson could offset the North’s matériel advantage?',
          'Why did Great Britain and France reject King Cotton diplomacy—turning instead to Egyptian and Indian cotton, valuing Northern grain imports, and hesitating to back a slaveholding republic after Antietam?',
          'How did rifled muskets, Minié balls, entrenched defenses, railroads, and telegraphs make frontal assaults like Pickett’s Charge devastatingly lethal compared with earlier Napoleonic tactics?',
          'How did the dual Union victories at Gettysburg and Vicksburg in July 1863 mark both military turning points and a strategic transition toward total war (early shift)?'
        ],
        discussion: [
          'Compare Abraham Lincoln’s First Inaugural Address with Confederate Vice President Alexander Stephens’s "Cornerstone Speech": how does reading both primary sources together clarify the central cause of secession and war?',
          'In just 272 words, why did Lincoln’s Gettysburg Address invoke the year 1776 ("four score and seven years ago") and the Declaration of Independence rather than the 1787 Constitution to explain what Union soldiers died defending?'
        ],
        writingPrompt: 'Write a well-structured comparative paragraph comparing Union and Confederate advantages, leadership, and military strategies between 1861 and 1863. Contrast the Union’s industrial resources and Anaconda Plan with the Confederacy’s defensive-offensive strategy and King Cotton diplomacy, using at least four vocabulary terms and specific historical evidence.'
      }),
      [
        S(
          'Resources, Strategies & Early Battles',
          [
            'When Confederates fired on the federal garrison at Fort Sumter (1861) in Charleston Harbor on April 12, 1861, President Abraham Lincoln called for 75,000 militia volunteers to suppress the insurrection, prompting four Upper South states (Virginia, Arkansas, Tennessee, and North Carolina) to join the Confederacy under President Jefferson Davis.',
            'Comparing Union vs. Confederacy revealed stark material asymmetry: the twenty-three loyal states held roughly 22 million people against the Confederacy’s 9 million (nearly 4 million of whom were enslaved), alongside roughly 90 percent of U.S. industrial manufacturing, double the railroad mileage, and a dominant navy—yet the Confederacy needed only to defend its vast territory until Northern voters tired of war.',
            'To protect Washington, D.C., and deny the South vital rivers, railroads, and manpower, Lincoln used cautious persuasion and martial law to retain the four slaveholding border states (Delaware, Maryland, Kentucky, and Missouri), while General Winfield Scott devised the Anaconda Plan to blockade Southern ports and seize the Mississippi River.',
            'Hopes for a brief, bloodless war vanished at the First Battle of Bull Run (Manassas, July 1861), where Confederates rallied behind Thomas "Stonewall" Jackson to rout green Union troops; meanwhile, Confederate expectations that King Cotton diplomacy would starve British textile mills into intervening collapsed because Britain held surplus cotton stocks, imported Northern wheat, and saw its working class oppose slavery.',
            'By 1862, industrialized warfare produced unprecedented slaughter and stalemate in the East while opening cracks in the West: the clash of ironclads (Monitor vs. Merrimack) revolutionized naval combat, Ulysses S. Grant captured Forts Henry and Donelson before surviving a ferocious two-day bloodbath at Shiloh, and Robert E. Lee drove Union forces away from Richmond during the Seven Days’ Battles.'
          ],
          [
            ['Union vs. Confederacy', 'The wartime alignment pitting twenty-three Northern, Western, and border states loyal to the United States (the Union, capital Washington, D.C.) against eleven seceded slaveholding states (the Confederacy, capital Richmond, Virginia).'],
            ['Abraham Lincoln', 'Sixteenth U.S. president (1861–1865) whose steadfast leadership, constitutional and wartime measures, eloquent speeches, and embrace of emancipation guided the Union to victory and the abolition of slavery.'],
            ['Jefferson Davis', 'Mississippi senator, former U.S. Secretary of War, and president of the Confederate States of America (1861–1865), who struggled to centralize war mobilization across states committed to state sovereignty.'],
            ['Fort Sumter (1861)', 'The federal island fortress in Charleston Harbor, South Carolina, bombarded by Confederate artillery on April 12, 1861, after Lincoln sent unarmed supply ships, marking the military outbreak of the Civil War.'],
            ['border states', 'The four slaveholding states—Delaware, Maryland, Kentucky, and Missouri (later joined by breakaway West Virginia)—that remained inside the Union, supplying crucial strategic rivers, rail lines, and manpower.'],
            ['Anaconda Plan', 'Union General Winfield Scott’s grand strategy to strangle the Confederacy economically and geographically through a naval blockade of Southern coasts combined with taking control of the Mississippi River.'],
            ['Battle of Bull Run', 'Also called First Manassas (July 21, 1861), the first major land battle of the Civil War in northern Virginia, where Confederate reinforcements routed Union troops and shattered Northern illusions of a quick victory.'],
            ['Robert E. Lee', 'Commander of the Confederate Army of Northern Virginia (1862–1865), renowned for audacious tactical maneuvers and defensive victories in the Eastern Theater despite inferior troop numbers and supplies.'],
            ['Ulysses S. Grant', 'Relentless Union commander whose Western campaigns captured Tennessee rivers and Vicksburg before Lincoln appointed him general-in-chief in 1864 to coordinate total defeat of Confederate armies.'],
            ['ironclads (Monitor vs. Merrimack)', 'Steam-powered, armor-plated warships whose March 1862 duel at Hampton Roads—between the USS Monitor and CSS Virginia (rebuilt from the Merrimack)—rendered wooden navies obsolete worldwide.'],
            ['Shiloh', 'A brutal April 1862 Western Theater battle in southwestern Tennessee where Grant’s Union army withstood a surprise Confederate assault and counterattacked, producing over 23,000 casualties in two days.'],
            ["Seven Days' Battles", 'A late-June 1862 series of aggressive Confederate attacks led by newly appointed General Robert E. Lee that forced George McClellan’s cautious Army of the Potomac to abandon its Peninsula drive on Richmond.'],
            ['Stonewall Jackson', 'Confederate general Thomas J. Jackson,Lee’s bold corps commander famed for his stand at First Bull Run, the Shenandoah Valley Campaign, and flanking strike at Chancellorsville before his death by friendly fire in May 1863.'],
            ['King Cotton diplomacy', 'The failed Confederate foreign-policy gamble that withholding raw cotton exports would force Great Britain and France to grant diplomatic recognition and break the Union naval blockade.']
          ],
          ['hist-g11-u4-resources-chart'],
          [
            P(
              'Abraham Lincoln, First Inaugural Address (March 4, 1861)',
              'Presidential Inaugural Address (Perpetual Union vs. Racial Cornerstone)',
              'Examine how Lincoln argued that the Union was constitutionally perpetual, pledged not to interfere with slavery where it already existed, and placed responsibility for civil war on secessionists: "We are not enemies, but friends."'
            ),
            P(
              'Alexander H. Stephens, "Cornerstone Speech" at Savannah, Georgia (March 21, 1861)',
              'Confederate Vice-Presidential Address (Perpetual Union vs. Racial Cornerstone)',
              'Contrast Stephens’s explicit declaration that the Confederate government’s "corner-stone rests, upon the great truth that the negro is not equal to the white man; that slavery subordination to the superior race is his natural and normal condition."'
            )
          ]
        ),
        S(
          'Antietam, Vicksburg & Gettysburg',
          [
            'Seeking foreign recognition and border-state support, Lee invaded Maryland in September 1862; after Union soldiers found a lost copy of Lee’s marching orders, General George McClellan confronted him at the Battle of Antietam (1862), resulting in over 22,700 casualties in a single day, forcing Lee back into Virginia, deterring British mediation, and giving Lincoln the victory needed to announce preliminary emancipation.',
            'Frustrated by McClellan’s chronic hesitation to pursue and destroy Lee’s army, Lincoln cycled through Eastern commanders who suffered heavy defeats at Fredericksburg and Chancellorsville, prompting Lee to invade Pennsylvania in June 1863 hoping to shatter Northern morale and supply his troops off rich Northern farmland.',
            'At the three-day Battle of Gettysburg (1863) (July 1–3, 1863), Union forces under General George Meade held high ground along Cemetery Ridge; on the final afternoon, Lee ordered Pickett’s Charge across a mile of open fields into massed Union rifle and artillery fire, costing Lee over a third of his army and ending major Confederate offensives into the North.',
            'Just one day later on July 4, 1863, Grant completed a brilliant amphibious and siege campaign at the Battle of Vicksburg (1863), securing full Union Mississippi River control, severing Texas, Louisiana, and Arkansas from the eastern Confederacy, and cementing Gettysburg and Vicksburg as decisive wartime turning points.',
            'As the Union increasingly harnessed its overwhelming matériel advantage in factories, rail logistics, and manpower—foreshadowing a shift toward total war (early shift) against Southern infrastructure—Lincoln traveled to Pennsylvania in November 1863 to deliver the Gettysburg Address, rededicating the nation to the proposition that all people are created equal and calling for "a new birth of freedom."'
          ],
          [
            ['Battle of Antietam (1862)', 'Fought near Sharpsburg, Maryland, on September 17, 1862, the bloodiest single day in American military history (~22,700 casualties), halting Lee’s first Northern invasion and enabling Lincoln to issue the preliminary Emancipation Proclamation.'],
            ['Battle of Vicksburg (1863)', 'Ulysses S. Grant’s forty-seven-day siege culminating in the July 4, 1863 surrender of the Confederate fortress city overlooking the Mississippi River, splitting the Confederacy in two.'],
            ['Battle of Gettysburg (1863)', 'The massive July 1–3, 1863 engagement in southern Pennsylvania—the deadliest battle of the Civil War (~51,000 combined casualties)—where George Meade’s Union army repelled Robert E. Lee’s second Northern invasion.'],
            ['Gettysburg Address', 'Abraham Lincoln’s iconic 272-word November 19, 1863 cemetery dedication speech linking Union sacrifice to the 1776 Declaration of Independence, human equality, and the survival of government "of the people, by the people, for the people."'],
            ['George McClellan', 'Talented organizer and commander of the Union Army of the Potomac who built a disciplined force and checked Lee at Antietam, but whose excessive caution led Lincoln to relieve him of command—and later run against him in 1864.'],
            ['George Meade', 'Union general appointed commander of the Army of the Potomac just days before Gettysburg, where his skillful defensive positioning on high ground defeated Lee’s offensive.'],
            ['turning points', 'Decisive moments—above all Antietam (September 1862) and the simultaneous Union victories at Gettysburg and Vicksburg (July 1863)—that permanently shifted strategic momentum, diplomacy, and war aims toward Union victory.'],
            ['Mississippi River control', 'A core objective of the Union Anaconda Plan achieved in July 1863 after Vicksburg and Port Hudson fell, reopening Midwestern river commerce to the Gulf while cutting off Western Confederate supplies.'],
            ["Pickett's Charge", 'The disastrous July 3, 1863 Confederate infantry assault of roughly 12,500 soldiers across open ground against the Union center on Cemetery Ridge at Gettysburg, suffering over 50 percent casualties.'],
            ['matériel advantage', 'The Union’s decisive superiority in industrial weapons, ammunition, uniforms, railroads, telegraph networks, steamships, and financial credit that increasingly overwhelmed Confederate armies after 1863.'],
            ['total war (early shift)', 'The strategic evolution beginning in 1863 under Lincoln, Grant, and Sherman away from strictly targeting enemy armies toward dismantling Confederate railroads, plantations, slave labor, and civilian war capacity.']
          ],
          ['hist-g11-u4-civil-war-east-west-map'],
          [
            P(
              'Abraham Lincoln, The Gettysburg Address (November 19, 1863)',
              'Presidential Dedication Address (National Meaning vs. Battlefield Reality)',
              'Analyze how Lincoln transformed a military cemetery dedication into a civic creed uniting preservation of democratic self-government with the unfinished promise of human equality.'
            ),
            P(
              'Union & Confederate Soldiers’ Letters from Antietam and Gettysburg (1862–1863)',
              'Wartime Personal Correspondence (National Meaning vs. Battlefield Reality)',
              'Contrast frontline soldiers’ visceral descriptions of artillery barrages, rifled-musket carnage, battlefield hospitals, and comrades’ deaths with the political ideals debated on the home front.'
            )
          ]
        )
      ]
    ),
    C(
      'Emancipation & the Wartime Home Front (1861 – 1865)',
      'How did the Civil War transform from a fight to preserve the Union into a revolutionary struggle for emancipation—and how did civilians reshape the home front?',
      R({
        vocabCheck: [
          'Explain how enslaved people’s wartime flight to Union lines—engaging in self-emancipation and being classified as contrabands—pushed Congress and Lincoln toward federal abolition policies.',
          'Specify exactly where the Emancipation Proclamation (1863) freed enslaved people, why it included border state exemptions, and why the 13th Amendment (1865) and events like Juneteenth (1865) were required to end slavery nationwide.',
          'Describe the service and sacrifices of the U.S. Colored Troops (USCT), including the 54th Massachusetts Regiment under Colonel Robert Gould Shaw at Fort Wagner.',
          'Compare how Union and Confederate conscription (draft) laws operated, and explain what social, economic, and racial grievances ignited the NYC Draft Riots (1863).',
          'Contrast Union wartime finance—using greenbacks, taxes, and war bonds—with severe inflation (Confederacy) and shortages that sparked Southern bread riots.',
          'Why did Peace Democrats known as copperheads denounce Lincoln’s suspension of habeas corpus, and what enabled Lincoln to win the crucial Election of 1864?',
          'Summarize how wartime Republican legislation—such as the Homestead Act (1862) and Morrill Land-Grant Act—and the labor of Clara Barton (Red Cross) and women nurses & factory workers permanently reshaped American society.'
        ],
        timelineOrder: [
          'May 1861–July 1862: Freedom seekers cross into Union camps through self-emancipation and are designated contrabands, while the Republican Congress passes the Homestead Act (1862) and Morrill Land-Grant Act.',
          'January 1, 1863: Lincoln signs the final Emancipation Proclamation (1863)—applying to states in rebellion with border state exemptions—and authorizes recruitment of U.S. Colored Troops (USCT).',
          'April–July 1863: Food shortages and inflation (Confederacy) trigger the Richmond and other Southern bread riots; in July, the 54th Massachusetts Regiment storms Fort Wagner while conscription (draft) anger explodes into the NYC Draft Riots (1863).',
          'November 1864: Buoyed by late-summer Union battlefield victories and absentee soldier ballots, Lincoln defeats Democratic challenger George McClellan and copperheads’ peace demands in the Election of 1864.',
          'January–December 1865: Union troops read emancipation orders in Galveston on June 19—celebrated as Juneteenth (1865)—and states ratify the 13th Amendment (1865), permanently abolishing chattel slavery throughout the United States.'
        ],
        visualAnalysis: [
          'Examine the Civil War political cartoon analysis (hist-g11-u4-political-cartoon). What visual symbols and captions illustrate the clash between Lincoln’s wartime Union-and-emancipation policies and Northern Copperhead demands for a negotiated peace with the Confederacy?',
          'Using hist-g11-u4-political-cartoon, explain why the Election of 1864 became a direct referendum on whether the war would end with unconditional Union restoration and abolition or a compromise leaving slavery intact.'
        ],
        checkUnderstanding: [
          'Why is it historically essential to understand that the Emancipation Proclamation (1863) applied only to Confederate areas still in rebellion—exempting loyal border states and Union-occupied zones—making the 13th Amendment (1865) necessary to abolish slavery across the entire nation?',
          'How did the enlistment of nearly 180,000 Black men in the U.S. Colored Troops (USCT) and 19,000 in the Navy simultaneously weaken Confederate labor, replenish Union manpower, and strengthen Black claims to full U.S. citizenship?',
          'Why did class exemptions—such as the Union’s $300 commutation fee and the Confederacy’s "Twenty-Negro Law"—fuel bitter resentment that the Civil War was "a rich man’s war and a poor man’s fight"?',
          'Evaluate Lincoln’s wartime suspension of habeas corpus and military arrests of suspected Confederate sympathizers: were these measures constitutional emergency actions to save democratic government or dangerous infringements on civil liberties?'
        ],
        discussion: [
          'Who drove emancipation most decisively between 1861 and 1865: enslaved African Americans practicing self-emancipation on the ground, Black and white abolitionists pressuring Washington, radical Republicans in Congress, or President Abraham Lincoln?',
          'How did the wartime service of Clara Barton (Red Cross), Dorothea Dix’s nursing corps, Southern plantation managers, and Northern women nurses & factory workers challenge prewar ideals of "separate spheres"?'
        ],
        writingPrompt: 'Write a well-structured comparative paragraph contrasting the wartime home-front challenges faced by the Union and the Confederacy between 1861 and 1865. Compare economic mobilization, financing and inflation, conscription protests, women’s wartime roles, and political dissent, using at least four vocabulary terms and specific historical evidence.'
      }),
      [
        S(
          'The Emancipation Proclamation & Black Soldiers',
          [
            'From the war’s opening weeks, enslaved African Americans seized the initiative through self-emancipation, fleeing plantations for Union army lines; at Fort Monroe, Virginia, General Benjamin Butler refused to return fugitives, declaring them "contraband of war" (contrabands), prompting Congress to pass the Confiscation Acts of 1861 and 1862.',
            'Acting under his constitutional authority as commander-in-chief after Antietam, Lincoln issued the Emancipation Proclamation (1863) on January 1, 1863, declaring enslaved people free ONLY in Confederate states and districts still in rebellion while retaining border state exemptions (for Delaware, Maryland, Kentucky, Missouri, and certain Union-held Southern parishes) so as not to exceed executive war powers or push loyal border states into secession.',
            'Because the Proclamation rested on wartime military authority and left slavery legally untouched in exempted regions, complete nationwide abolition required a permanent constitutional change—achieved when Congress passed and the states ratified the 13th Amendment (1865) in December 1865, while Union troops advancing into Texas enforced freedom in Galveston on June 19, 1865, commemorated as Juneteenth (1865).',
            'Crucially, the Emancipation Proclamation transformed the Union army into an army of liberation, dashed remaining Confederate hopes of British intervention, and authorized Black military enlistment; roughly 180,000 African American soldiers—both free Northern Black men and formerly enslaved Southerners—served in the U.S. Colored Troops (USCT) alongside 19,000 Black sailors.',
            'Despite initially receiving lower pay than white soldiers, enduring segregated units under white officers, and facing execution or re-enslavement if captured by Confederates, Black regiments proved extraordinary valor—most famously when the 54th Massachusetts Regiment, led by Colonel Robert Gould Shaw, spearheaded a heroic July 1863 night assault against Confederate-held Fort Wagner outside Charleston.'
          ],
          [
            ['Emancipation Proclamation (1863)', 'President Lincoln’s January 1, 1863 executive war order declaring all enslaved people in Confederate states and territories still in rebellion "forever free" and authorizing Black service in Union armed forces.'],
            ['54th Massachusetts Regiment', 'One of the first official African American volunteer infantry regiments raised in the North during the Civil War, celebrated internationally for its courageous July 1863 assault on Fort Wagner, South Carolina.'],
            ['contrabands', 'The legal and military classification initiated at Fort Monroe in May 1861 treating enslaved people who escaped to Union lines as confiscated enemy property eligible to work for wages rather than be returned to enslavers.'],
            ['U.S. Colored Troops (USCT)', 'Federal Army regiments composed of nearly 180,000 African American soldiers—constituting roughly 10 percent of Union army manpower by war’s end—whose service proved decisive to Union victory and claims to equal citizenship.'],
            ['13th Amendment (1865)', 'Ratified in December 1865, the constitutional amendment permanently abolishing slavery and involuntary servitude (except as punishment for a crime) everywhere throughout the United States.'],
            ['border state exemptions', 'The geographic limitations of the Emancipation Proclamation leaving slavery temporarily intact in the four loyal slaveholding border states and specific Union-occupied areas of Tennessee, Virginia, and Louisiana.'],
            ['self-emancipation', 'The courageous wartime actions of hundreds of thousands of enslaved men, women, and children who abandoned Southern farms and plantations for Union camps, undermining the Confederate economy and forcing emancipation onto the federal agenda.'],
            ['Robert Gould Shaw', 'Young white Boston abolitionist officer who commanded the 54th Massachusetts Regiment, protested unequal pay alongside his men, and died leading the frontline charge at Fort Wagner in July 1863.'],
            ['Fort Wagner', 'A heavily fortified Confederate coastal battery guarding Charleston Harbor where the 54th Massachusetts Regiment suffered nearly 40 percent casualties in a fierce assault that dispelled white skepticism about Black combat courage.'],
            ['Juneteenth (1865)', 'June 19, 1865—the day Union Major General Gordon Granger arrived in Galveston, Texas, issuing General Order No. 3 to enforce the Emancipation Proclamation in the remotest western corner of the Confederacy.']
          ],
          [],
          [
            P(
              'Abraham Lincoln, The Emancipation Proclamation (January 1, 1863)',
              'Presidential War Order (Military Necessity & Black Citizenship)',
              'Examine how Lincoln carefully grounded emancipation in commander-in-chief "military necessity," designated specific rebellious regions, urged freedpeople to abstain from violence except in self-defense, and opened Union military service.'
            ),
            P(
              'Frederick Douglass, "Men of Color, to Arms!" Broadside at Rochester, New York (March 1863)',
              'Recruitment Manifesto (Military Necessity & Black Citizenship)',
              'Compare Douglass’s electrifying call urging Black men to enlist in the 54th Massachusetts and USCT—"Who would be free themselves must strike the blow"—linking military service directly to postwar civil and voting rights.'
            )
          ]
        ),
        S(
          'Home Fronts, Draft Riots & Wartime Politics',
          [
            'Mounting casualties forced both governments to abandon all-volunteer armies for mandatory conscription (draft)—the Confederacy first in April 1862 and the Union in March 1863—provoking working-class outrage over loopholes such as the Confederacy’s "Twenty-Negro Law" (exempting one white man per twenty enslaved workers) and the Union’s rule allowing wealthy draftees to hire a substitute or pay a $300 commutation fee.',
            'In July 1863, class resentment, Democratic partisan rhetoric, and white fears of competing with freed Black workers exploded into the four-day NYC Draft Riots (1863), where mostly working-class and Irish immigrant mobs burned draft offices, lynched Black residents, and torched the Colored Orphan Asylum until Union troops arriving from Gettysburg restored order.',
            'Financially and economically, the two home fronts diverged sharply: while the Union funded the war through income and excise taxes, war bonds, a national banking system, and paper currency called greenbacks—and passed transformational Western and educational laws like the Homestead Act (1862) and Morrill Land-Grant Act while Southern Democrats were absent—the cash-poor Confederacy printed unbacked paper money that caused 9,000 percent inflation (Confederacy), blockade shortages, and armed Southern bread riots led by desperate women in Richmond and other cities in 1863.',
            'Across both sections, millions of women nurses & factory workers took over farms, munitions plants, government clerkships, and military hospitals; working through the U.S. Sanitary Commission or independently on blood-soaked battlefields, pioneers like Clara Barton (Red Cross)—"the Angel of the Battlefield"—professionalized nursing and later founded the American Red Cross.',
            'Politically, Lincoln faced fierce opposition from Northern Peace Democrats derided as copperheads, who condemned emancipation, the draft, and Lincoln’s wartime suspension of habeas corpus to detain suspected saboteurs without immediate trial; Lincoln’s reelection looked doubtful until late-summer 1864 Union triumphs at Mobile Bay, Atlanta, and the Shenandoah Valley swept him to a decisive victory over George McClellan in the Election of 1864.'
          ],
          [
            ['conscription (draft)', 'Compulsory military service enacted by the Confederacy (1862) and the Union (1863) to replenish depleted armies, sparking class protests over substitution and wealth-based exemptions.'],
            ['NYC Draft Riots (1863)', 'Four days of deadly July 1863 violence in New York City—the worst civil insurrection in U.S. urban history outside the war itself—in which anti-draft mobs attacked conscription offices, wealthy homes, and African American neighborhoods, killing over 100 people.'],
            ['Clara Barton (Red Cross)', 'Independent Union battlefield nurse and relief organizer who delivered medical supplies under fire at Antietam and Fredericksburg and went on in 1881 to establish the American Red Cross.'],
            ['greenbacks', 'Federally issued U.S. paper currency (authorized by the Legal Tender Act of 1862) backed by public credit rather than gold or silver, providing stable wartime liquidity with relatively moderate Northern inflation.'],
            ['copperheads', 'Antiwar Northern Democrats (such as Clement Vallandigham) who opposed emancipation, conscription, and Lincoln’s executive war powers, demanding an immediate armistice and negotiated reunion with the Confederacy.'],
            ['Southern bread riots', 'Food protests across Confederate cities in the spring of 1863—culminating in the April 2, 1863 Richmond Bread Riot—where hundreds of hungry soldiers’ wives raided shops protesting hoarding, hyperinflation, and food scarcity.'],
            ['suspension of habeas corpus', 'Lincoln’s controversial wartime exercise of emergency power (first along Maryland rail lines in 1861, later nationwide with congressional approval) allowing military authorities to arrest and detain suspected secessionists without an immediate court hearing.'],
            ['Election of 1864', 'The critical wartime presidential contest in which Lincoln (running on the National Union ticket with Andrew Johnson) defeated Democrat George McClellan after Sherman’s capture of Atlanta ensured the war would continue to Union victory and abolition.'],
            ['Homestead Act (1862)', 'A landmark 1862 Republican law granting 160 acres of western public land nearly free to any citizen or intended citizen—including unmarried women and freedpeople—who lived on and improved the claim for five years, accelerating Western settlement and Native land loss.'],
            ['Morrill Land-Grant Act', 'An 1862 federal statute donating public lands to states to finance colleges dedicated to agriculture, engineering, and the mechanic arts, democratizing American higher education.'],
            ['inflation (Confederacy)', 'Runaway Confederate price increases—exceeding 9,000 percent by 1865—caused by heavy reliance on unbacked paper currency, weak central taxation, disrupted rail transport, and the tightening Union naval blockade.'],
            ['women nurses & factory workers', 'Hundreds of thousands of Northern and Southern women who stepped into industrial workshops, federal offices, U.S. Sanitary Commission relief, plantation management, and frontline military nursing, permanently expanding women’s public and professional roles.']
          ],
          ['hist-g11-u4-political-cartoon'],
          [
            P(
              'Varina Davis & Eyewitness Accounts of the Richmond Bread Riot (April 2, 1863)',
              'Confederate Home-Front Testimony (Southern Scarcity vs. Northern Mobilization)',
              'Analyze how runaway Confederate inflation, speculator hoarding, and impressment of farm crops drove armed soldiers’ wives into Richmond’s streets shouting "Bread or blood!" until Jefferson Davis threatened militia fire.'
            ),
            P(
              'Northern Home-Front Woman’s Diary & U.S. Sanitary Commission Nursing Report (1863–1864)',
              'Union Home-Front Diary (Southern Scarcity vs. Northern Mobilization)',
              'Contrast a Northern woman’s account of managing family farms or sewing workshops, raising Sanitary Fair funds, and nursing wounded soldiers amid mourning lists and booming wartime industry.'
            )
          ]
        )
      ]
    ),
    C(
      'Total War, Surrender & Legacy (1864 – 1865)',
      "How did Grant and Sherman's strategy of total war break Confederate resistance, and what unanswered questions did the war leave for Reconstruction?",
      R({
        vocabCheck: [
          'Define total war and scorched earth as practiced in 1864–1865, and explain why Grant and Sherman concluded that defeating Confederate armies required destroying the South’s economic and psychological capacity to fight.',
          'Explain why William Tecumseh Sherman’s victory at the Battle of Atlanta (1864) proved politically decisive for Abraham Lincoln before Sherman launched Sherman’s March to the Sea.',
          'Trace how Ulysses S. Grant pinned down Robert E. Lee’s army during the nine-month Siege of Petersburg, leading directly to Richmond’s fall.',
          'Describe the meeting at Appomattox Court House (1865) and explain why Grant offered generous Surrender terms to Lee’s paroled soldiers.',
          'Analyze the central themes of Lincoln’s Second Inaugural ("with malice toward none"), including how Lincoln interpreted the war’s staggering human cost.',
          'Recount the events at Ford’s Theatre on April 14, 1865, when Confederate sympathizer John Wilkes Booth assassinated Lincoln, and explain how the assassination shocked the nation days after Appomattox.',
          'Summarize the Civil War’s massive casualty toll and identify the core constitutional, racial, and economic questions left unresolved in the spring of 1865.'
        ],
        timelineOrder: [
          'May–September 1864: Appointed Union general-in-chief, Grant engages Lee in relentless Virginia attrition culminating in the Siege of Petersburg, while Sherman captures the vital rail hub at the Battle of Atlanta (1864).',
          'November–December 1864: Employing total war and scorched earth tactics against military and economic infrastructure, Sherman conducts Sherman’s March to the Sea from Atlanta to Savannah.',
          'March 4, 1865: Weeks before final victory, Lincoln delivers Lincoln’s Second Inaugural ("with malice toward none"), framing the war as collective judgment for 250 years of slavery while urging reconciliation.',
          'April 2–9, 1865: Union troops break Confederate trenches at the Siege of Petersburg and enter Richmond; cornered in western Virginia, Lee accepts Grant’s Surrender terms at Appomattox Court House (1865).',
          'April 14–15, 1865: Just five days after Appomattox, John Wilkes Booth shoots President Lincoln at Ford’s Theatre in Washington, D.C., thrusting Vice President Andrew Johnson into the presidency amid a devastating national casualty toll.'
        ],
        visualAnalysis: [
          'Examine the Civil War casualties comparison chart (hist-g11-u4-casualties-chart). How does the Civil War’s casualty toll (~620,000 to 750,000 dead) compare with American military deaths in earlier and twentieth-century U.S. conflicts combined?',
          'Using hist-g11-u4-casualties-chart, compare combat deaths with deaths from camp diseases (such as dysentery, typhoid, and pneumonia), and explain how losing roughly one in four white Southern men of military age devastated the postwar Southern economy and social fabric.'
        ],
        checkUnderstanding: [
          'How did Grant’s coordinated 1864–1865 campaign—pinning Lee in the trenches of the Siege of Petersburg while sending Sheridan into the Shenandoah Valley and Sherman through Georgia and the Carolinas—prevent the Confederacy from shifting reinforcements along interior lines?',
          'In what ways did Sherman’s March to the Sea destroy Confederate logistical and psychological morale while simultaneously enabling tens of thousands of enslaved families to walk off plantations to freedom?',
          'Why did Lincoln instruct Grant to offer lenient Surrender terms at Appomattox Court House (1865)—allowing Confederate officers to keep sidearms and soldiers to take horses home for spring planting rather than facing treason trials?',
          'How did Lincoln’s assassination by John Wilkes Booth at Ford’s Theatre complicate postwar reunification and leave four million newly emancipated freedpeople facing an uncertain struggle over land, citizenship, and voting rights?'
        ],
        discussion: [
          'Evaluate the ethics and military effectiveness of Sherman’s total war and scorched earth campaign across Georgia and South Carolina: did targeting railroads, warehouses, crops, and civilian morale shorten the war and save lives, or leave bitter resentment that poisoned Reconstruction?',
          'Read Lincoln’s Second Inaugural Address ("with malice toward none; with charity for all"): how did Lincoln balance deep moral accountability for the sin of slavery with a call for national healing without vengeance?'
        ],
        writingPrompt: 'Write a well-structured comparative paragraph contrasting the limited-war aims and battlefield strategies of the early Civil War (1861–1862) with the Union strategy of total war in 1864–1865. Analyze how Union goals regarding slavery, civilian infrastructure, and Confederate surrender evolved over four years, using at least four vocabulary terms and specific historical evidence.'
      }),
      [
        S(
          "Sherman's March, Appomattox & Lincoln's Assassination",
          [
            'Named commander of all Union armies in March 1864, Ulysses S. Grant replaced piecemeal campaigns with coordinated total war: while Grant’s Army of the Potomac locked Robert E. Lee in grueling trench warfare during the nine-month Siege of Petersburg (June 1864–April 1865) protecting Richmond, General William Tecumseh Sherman pushed deep into Georgia and captured the Confederacy’s premier manufacturing and rail hub at the Battle of Atlanta (1864) in September, clinching Lincoln’s reelection.',
            'In November and December 1864, Sherman cut loose from his supply lines to lead 60,000 veterans on Sherman’s March to the Sea, carving a sixty-mile-wide path 285 miles from Atlanta to Savannah (and subsequently northward into South Carolina); practicing calculated scorched earth destruction of military targets, his troops twisted railroad iron into "Sherman’s neckties," burned cotton gins, depots, and plantation storehouses, liberated thousands of enslaved people, and shattered Confederate civilian morale.',
            'With Union triumph in sight on March 4, 1865, Abraham Lincoln delivered Lincoln’s Second Inaugural ("with malice toward none"), rejecting triumphalist gloating to reflect that both North and South bore moral responsibility for two and a half centuries of unrequited enslaved toil—yet urging Americans "with malice toward none; with charity for all... to bind up the nation’s wounds."',
            'After Union breakthroughs finally snapped Lee’s starving trench lines at Petersburg on April 2, 1865, forcing the evacuation of Richmond, Grant’s cavalry cut off Lee’s westward retreat; on April 9 at Appomattox Court House (1865), Lee surrendered the Army of Northern Virginia under Grant’s magnanimous Surrender terms, which paroled Confederate soldiers on their pledge not to take up arms again and let cavalrymen and artillerymen keep their horses and mules for spring planting.',
            'Northern celebration turned to grief just five days later on April 14, 1865, when Confederate extremist and actor John Wilkes Booth shot Lincoln at Ford’s Theatre in Washington, D.C. (Lincoln died the next morning); the war closed with federal supremacy affirmed and four million people emancipated, yet at a staggering casualty toll of roughly 620,000 to 750,000 dead—more than all other U.S. wars prior to Vietnam combined—leaving Reconstruction to decide the terms of Southern readmission and the reality of Black citizenship.'
          ],
          [
            ['total war', 'A comprehensive military strategy adopted by Union commanders in 1864–1865 targeting not only Confederate armies in the field but also the railroads, factories, agricultural supplies, enslaved labor system, and civilian will sustaining the Confederate war effort.'],
            ["Sherman's March to the Sea", 'Union General William Tecumseh Sherman’s November–December 1864 campaign across Georgia from Atlanta to Savannah, destroying military and economic infrastructure over a sixty-mile-wide corridor to break Confederate morale.'],
            ['Siege of Petersburg', 'The grueling nine-month (June 1864–April 1865) trench-warfare campaign south of Richmond in which Grant’s forces severed Lee’s last rail supply lines, culminating in the fall of the Confederate capital.'],
            ['Appomattox Court House (1865)', 'The Virginia village where Confederate General Robert E. Lee surrendered the Army of Northern Virginia to Union General Ulysses S. Grant on April 9, 1865, effectively ending major Civil War combat.'],
            ['John Wilkes Booth', 'Famous Maryland stage actor and ardent white-supremacist Confederate sympathizer who assassinated President Abraham Lincoln on April 14, 1865, as part of a conspiracy to decapitate the Union leadership.'],
            ['casualty toll', 'The catastrophic human cost of the Civil War—historically estimated at ~620,000 and revised by modern demographic historians toward ~750,000 soldier deaths (roughly two-thirds from disease), alongside tens of thousands of maimed veterans and uncounted civilian and freedpeople deaths.'],
            ['Battle of Atlanta (1864)', 'Sherman’s hard-fought summer campaign culminating in the September 2, 1864 capture of Atlanta, Georgia—a vital Confederate rail and industrial center—reviving Northern morale and ensuring Lincoln’s 1864 reelection.'],
            ['scorched earth', 'The operational tactic of systematically dismantling or burning crops, livestock, rail lines, bridges, and industrial warehouses useful to enemy forces, used by Sheridan in the Shenandoah Valley and Sherman in Georgia and the Carolinas.'],
            ['Surrender terms', 'Grant’s generous April 9, 1865 agreement at Appomattox—reflecting Lincoln’s desire for swift national reconciliation—granting Confederate soldiers rations, immunity from treason prosecution so long as they obeyed the law, and permission to take private horses home.'],
            ['Lincoln\'s Second Inaugural ("with malice toward none")', 'Lincoln’s profound March 4, 1865 inaugural address interpreting the Civil War’s bloodshed as divine reckoning for American slavery while calling for humble, charitable national healing without vengeance.'],
            ["Ford's Theatre", 'The Washington, D.C., playhouse where President Abraham Lincoln was fatally shot by John Wilkes Booth while attending a performance of Our American Cousin on Good Friday, April 14, 1865.']
          ],
          ['hist-g11-u4-casualties-chart'],
          [
            P(
              'Abraham Lincoln, Second Inaugural Address (March 4, 1865)',
              'Presidential Inaugural Address (Moral Reckoning & Magnanimous Peace)',
              'Examine how Lincoln identified slavery as the undeniable cause of the war, reflected on God’s judgment upon the whole nation, and closed with his immortal plea: "With malice toward none; with charity for all."'
            ),
            P(
              'Ulysses S. Grant, Personal Memoirs Account of Lee’s Surrender at Appomattox Court House (April 9, 1865 / pub. 1885)',
              'Military Memoir (Moral Reckoning & Magnanimous Peace)',
              'Compare Grant’s recollection of feeling "sad and depressed" rather than jubilant at the downfall of a brave foe and ordering Union artillery salutes silenced: "The rebels are our countrymen again."'
            )
          ]
        )
      ]
    )
  ]
};
