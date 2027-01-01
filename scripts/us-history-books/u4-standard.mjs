// u4-standard.mjs — Grade 11 U.S. History [Standard], Unit 4
// Unit 4: Sectional Crisis & the Civil War (1861 – 1865)
// 3 chapters (Ch. 11–13; Standard skips Ch. 10 and opens at 1861 with a Road to 1861 Recap), 5 sections.
import { S, C, R, P } from './authoring.mjs';

export default {
  title: 'Unit 4: Sectional Crisis & the Civil War',
  summary:
    'Picking up in 1861 after decades of sectional conflict over westward expansion and slavery, this unit traces how the Union and Confederacy mobilized armies, industries, and home fronts across four years of devastating war—transforming a struggle to preserve the United States into a revolution that abolished slavery and reshaped the nation.',
  chapters: [
    C(
      'Outbreak, Strategy & the Eastern/Western Theaters (1861 – 1863)',
      'How did the Union and Confederacy mobilize different resources and strategies—and why did early battles prove the war would be long and devastating?',
      R({
        vocabCheck: [
          'Contrast the main advantages and war goals in the conflict between the Union vs. Confederacy in 1861.',
          'Compare the leadership challenges faced by President Abraham Lincoln and Confederate President Jefferson Davis at the start of the war.',
          'Explain why the Confederate attack on Fort Sumter (1861) triggered full-scale war and why keeping the border states in the Union was vital to Lincoln.',
          'Describe the three main parts of the Union’s Anaconda Plan and why the Battle of Bull Run shattered hopes for a quick victory.',
          'Contrast the military roles of Robert E. Lee in the Eastern Theater and Ulysses S. Grant in the Western Theater between 1861 and 1863.',
          'Explain how the Battle of Antietam (1862), the Battle of Gettysburg (1863), and the Battle of Vicksburg (1863) together turned the tide of the Civil War.'
        ],
        checkUnderstanding: [
          'Before Fort Sumter, how did disputes over slavery in western territories and Abraham Lincoln’s 1860 election lead Southern states to secede and form the Confederacy?',
          'Why was the Confederacy able to win major early battles in Virginia despite the Union’s huge advantages in population, factories, and railroads?',
          'How did Lincoln’s Gettysburg Address connect the sacrifices of Union soldiers to a broader vision of equality and democratic government?'
        ],
        discussion: [
          'Which theater of war—the Eastern campaigns culminating at Gettysburg or the Western river campaigns culminating at Vicksburg—played the larger strategic role in weakening the Confederacy by July 1863? Defend your claim with specific evidence.'
        ]
      }),
      [
        S(
          'Resources, Strategies & Early Battles',
          [
            'ROAD TO 1861 RECAP: Decades of bitter conflict over whether slavery would expand into new western territories—intensified by failed compromises, violence in Kansas, the Supreme Court’s pro-slavery Dred Scott ruling, and Republican Abraham Lincoln’s election in November 1860 on a platform halting slavery’s expansion—prompted seven Deep South states to secede and form the Confederate States of America under Jefferson Davis before Lincoln even took office.',
            'When Confederate artillery bombarded federal troops at Fort Sumter (1861) in Charleston Harbor on April 12, 1861, Lincoln called for 75,000 volunteers to put down the rebellion; four Upper South states then joined the Confederacy, while Lincoln used careful diplomacy and strategic military force to keep the slaveholding border states (Delaware, Maryland, Kentucky, and Missouri) inside the Union.',
            'In the clash of Union vs. Confederacy, the North held massive advantages in population (22 million to 9 million, of whom nearly 4 million were enslaved), factories, railroads, farmland, and naval power, adopting Winfield Scott’s Anaconda Plan to blockade Southern ports and split the Confederacy along the Mississippi River, whereas the South fought a mostly defensive war on familiar terrain hoping to outlast Northern willpower and win British or French recognition through cotton diplomacy.',
            'Confederate victory at the first Battle of Bull Run (July 1861) shattered illusions of a short, bloodless war; over the next year, General Robert E. Lee thwarted Union drives toward Richmond in the East, while Union General Ulysses S. Grant captured key forts and riverways in Tennessee along the path toward controlling the Mississippi Valley.'
          ],
          [
            [
              'Union vs. Confederacy',
              'The two warring sides of the American Civil War (1861–1865): the United States (the Union) fighting to preserve national unity, and the eleven seceded Southern slave states that formed the Confederate States of America (the Confederacy).'
            ],
            [
              'Abraham Lincoln',
              'The sixteenth President of the United States (1861–1865), whose 1860 election triggered Southern secession and who led the Union through the Civil War while transforming the conflict into a fight to end slavery.'
            ],
            [
              'Jefferson Davis',
              'Former U.S. senator and secretary of war from Mississippi who served as the only president of the Confederate States of America from 1861 to 1865, struggling to centralize war efforts among states’ rights governors.'
            ],
            [
              'Fort Sumter (1861)',
              'A federal island fortress in Charleston Harbor, South Carolina, whose bombardment and capture by Confederate forces on April 12–14, 1861, marked the opening shots of the Civil War.'
            ],
            [
              'border states',
              'The four slaveholding states—Delaware, Maryland, Kentucky, and Missouri—that remained loyal to the Union, giving the North vital rivers, rail lines, manpower, and protection around Washington, D.C.'
            ],
            [
              'Anaconda Plan',
              'Union General Winfield Scott’s long-term grand strategy to suffocate the Confederate economy through a naval blockade of Southern ports and a military drive down the Mississippi River to cut the South in two.'
            ],
            [
              'Battle of Bull Run',
              'The first major land battle of the Civil War (July 21, 1861, also called First Manassas) in Virginia, where a Confederate counterattack routed Union troops and proved the war would be long and costly.'
            ],
            [
              'Robert E. Lee',
              'Commander of the Confederate Army of Northern Virginia from 1862 to 1865, renowned for bold battlefield tactics that repeatedly defeated larger Union armies in the Eastern Theater before setbacks at Antietam and Gettysburg.'
            ],
            [
              'Ulysses S. Grant',
              'Hard-fighting Union general who won decisive Western victories along the Tennessee, Cumberland, and Mississippi rivers before becoming commander of all Union armies in 1864 and accepting Lee’s surrender.'
            ]
          ],
          ['hist-g11-u4-resources-chart'],
          [
            P(
              'Abraham Lincoln, First Inaugural Address (March 4, 1861)',
              'Presidential Address · Comparing Viewpoints',
              'Speaking weeks before Fort Sumter, Lincoln pledges not to interfere with slavery where it already exists while insisting that the Union is perpetual and secession is legally impossible. How does Lincoln try to reassure the South without surrendering federal authority?'
            ),
            P(
              'Alexander H. Stephens, "Cornerstone Speech" (March 21, 1861)',
              'Political Speech · Comparing Viewpoints',
              'Confederate Vice President Alexander Stephens declares that the Confederacy’s "cornerstone" rests upon racial inequality and African slavery. How does Stephens’s explanation of secession contrast with later claims that the war was unrelated to slavery?'
            )
          ]
        ),
        S(
          'Antietam, Vicksburg & Gettysburg',
          [
            'Hoping a victory on Northern soil would convince Britain and France to recognize the Confederacy, Robert E. Lee invaded Maryland in September 1862, where cautious Union General George McClellan intercepted him at the Battle of Antietam (1862)—the single bloodiest day in U.S. history, with nearly 23,000 casualties—halting Lee’s advance and giving Lincoln the military momentum to announce the preliminary Emancipation Proclamation.',
            'In the summer of 1863, Lee marched north into Pennsylvania seeking supplies and a decisive blow against Northern morale, but Union forces under General George Meade held the high ground during the three-day Battle of Gettysburg (1863) (July 1–3) and shattered Pickett’s Charge, inflicting losses from which Lee’s army never fully recovered.',
            'Just one day after Gettysburg ended, on July 4, 1863, Ulysses S. Grant completed a six-week siege to win the Battle of Vicksburg (1863) in Mississippi, giving the Union total control of the Mississippi River, splitting Texas, Arkansas, and Louisiana off from the rest of the Confederacy, and fulfilling a key goal of the Anaconda Plan.',
            'Four months later, dedicating a national cemetery on the Pennsylvania battlefield, Lincoln delivered his two-minute Gettysburg Address (November 1863), framing the war not merely as a legal struggle to save the prewar Union, but as "a new birth of freedom" testing whether democratic government anchored in human equality could endure.'
          ],
          [
            [
              'Battle of Antietam (1862)',
              'Fought in Maryland on September 17, 1862, the bloodiest single day in American military history; Union forces turned back Lee’s first Northern invasion, discouraging European intervention and enabling Lincoln to issue the preliminary Emancipation Proclamation.'
            ],
            [
              'Battle of Vicksburg (1863)',
              'Ulysses S. Grant’s May–July 1863 campaign and siege of a Confederate fortress city overlooking the Mississippi River, whose surrender on July 4, 1863, gave the Union full control of the river and cut the Confederacy in half.'
            ],
            [
              'Battle of Gettysburg (1863)',
              'A pivotal three-day battle in Pennsylvania (July 1–3, 1863) in which Union troops turned back Lee’s second invasion of the North, marking the deadliest battle of the Civil War and ending major Confederate offensives.'
            ],
            [
              'Gettysburg Address',
              'President Lincoln’s brief, landmark speech on November 19, 1863, dedicating the Soldiers’ National Cemetery at Gettysburg and redefining the Civil War as a test of democracy and "a new birth of freedom."'
            ],
            [
              'George McClellan',
              'Union commander who skillfully trained the Army of the Potomac and checked Lee at Antietam in 1862, but whose repeated hesitation to pursue retreating Confederates led Lincoln to remove him and later face him in the 1864 election.'
            ],
            [
              'George Meade',
              'Union general appointed to lead the Army of the Potomac just days before the Battle of Gettysburg, where his strong defensive positioning along Cemetery Ridge defeated Lee’s offensive.'
            ]
          ],
          ['hist-g11-u4-civil-war-east-west-map'],
          [
            P(
              'Abraham Lincoln, The Gettysburg Address (November 19, 1863)',
              'Presidential Oration · Battlefield & Memory',
              'In 272 words, Lincoln links the Civil War back to the 1776 Declaration of Independence’s promise that "all men are created equal." Why did Lincoln reach back to 1776 rather than 1787 to explain what Union soldiers were dying for?'
            ),
            P(
              'Soldiers’ Letters from Antietam and Gettysburg (1862–1863)',
              'Personal Correspondence · Battlefield & Memory',
              'Rank-and-file Union and Confederate soldiers write home describing rifled musket fire, artillery barrages, and fields covered with wounded comrades. How do soldiers’ firsthand descriptions of combat compare with idealized home-front images of military glory?'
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
          'Explain how enslaved people escaping to Union lines as contrabands pressured the federal government to confront slavery early in the war.',
          'Identify exactly which areas were covered by the Emancipation Proclamation (1863) and why the 13th Amendment (1865) was still required to abolish slavery nationwide.',
          'Describe the contributions and sacrifices of Black soldiers in the U.S. Colored Troops (USCT), including the 54th Massachusetts Regiment.',
          'Explain why both sides enacted conscription (draft) laws and what grievances sparked the violent NYC Draft Riots (1863).',
          'Compare how Union greenbacks and wartime taxes funded the Northern war effort with the inflation and shortages that triggered Southern bread riots.',
          'Describe how Clara Barton (Red Cross) transformed battlefield nursing while Northern copperheads challenged Lincoln’s wartime policies.'
        ],
        checkUnderstanding: [
          'Why did President Lincoln frame the Emancipation Proclamation as a military necessity, and how did it change both foreign diplomacy and Union war aims?',
          'In what ways did Black soldiers in the U.S. Colored Troops help win the war while fighting unequal pay and prejudice inside the Union military?',
          'How did wartime mobilization, inflation, and military drafts test civilian unity and women’s roles on both the Northern and Southern home fronts?'
        ],
        discussion: [
          'Was emancipation driven more from the top down by President Lincoln and Congress, or from the bottom up by enslaved people who escaped to Union lines and Black soldiers who fought in uniform? Support your position with evidence from the chapter.'
        ]
      }),
      [
        S(
          'The Emancipation Proclamation & Black Soldiers',
          [
            'From the war’s opening months, thousands of enslaved men, women, and children forced the issue of freedom by escaping to Union army camps, where commanders and Congress classified them as contrabands of war so they would not be returned to Confederate enslavers.',
            'Taking effect on January 1, 1863, Lincoln’s Emancipation Proclamation (1863) declared enslaved people free ONLY in states and regions still in rebellion against the United States—exempting the loyal slaveholding border states and areas already under Union occupation—yet it transformed every Union advance into a march of liberation and dashed Confederate hopes of anti-slavery Britain or France intervening on the South’s behalf.',
            'The proclamation also authorized the recruitment of African American men into the armed forces; roughly 180,000 Black soldiers and 20,000 sailors served in the U.S. Colored Troops (USCT)—nearly ten percent of the Union Army—proving their valor in assaults such as the 54th Massachusetts Regiment’s heroic attack on Fort Wagner while protesting unequal pay and facing execution or re-enslavement if captured.',
            'Because the Emancipation Proclamation rested on the president’s wartime powers and left slavery legal in border states, permanent nationwide abolition required a constitutional change: Congress passed and the states ratified the 13th Amendment (1865), abolishing slavery and involuntary servitude throughout the entire United States.'
          ],
          [
            [
              'Emancipation Proclamation (1863)',
              'President Lincoln’s executive war order, effective January 1, 1863, declaring enslaved people free in Confederate-held territory still in rebellion and authorizing the enlistment of Black men into the Union armed forces.'
            ],
            [
              '54th Massachusetts Regiment',
              'One of the first official African American volunteer infantry regiments in the North, famous for its courageous July 1863 assault on Confederate-held Fort Wagner in South Carolina and its protest against unequal military pay.'
            ],
            [
              'contrabands',
              'Enslaved people who escaped to Union military lines during the Civil War and were declared "contraband of war" by Union commanders and Congress, refusing to return them to Confederate slaveholders.'
            ],
            [
              'U.S. Colored Troops (USCT)',
              'Federal Army regiments composed of African American soldiers—both free Black Northerners and formerly enslaved Southerners—whose roughly 180,000 troops provided decisive manpower for Union victory.'
            ],
            [
              '13th Amendment (1865)',
              'The constitutional amendment ratified in December 1865 that permanently abolished slavery and involuntary servitude everywhere in the United States, completing what the Emancipation Proclamation began.'
            ]
          ],
          [],
          [
            P(
              'Abraham Lincoln, The Emancipation Proclamation (January 1, 1863)',
              'Executive War Order · Freedom & Service',
              'Lincoln invokes his authority as Commander-in-Chief to free enslaved people in rebelling areas as "a fit and necessary war measure" and invites freed people into armed service. Why was carefully grounding this order in military authority essential under the Constitution?'
            ),
            P(
              'Frederick Douglass, "Men of Color, to Arms!" Broadside (March 1863)',
              'Recruitment Appeal · Freedom & Service',
              'Abolitionist Frederick Douglass urges Black men to enlist in the Union Army, arguing that wearing the federal uniform and fighting for liberation will build an undeniable claim to full equal citizenship. What arguments does Douglass use to rally recruits?'
            )
          ]
        ),
        S(
          'Home Fronts, Draft Riots & Wartime Politics',
          [
            'As casualties mounted and volunteer enlistments slowed, both governments resorted to conscription (draft) laws—first the Confederacy in 1862 and then the Union in 1863—sparking bitter resentment over rules that let wealthy men hire substitutes, pay $300 commutation fees in the North, or claim exemption for owning twenty or more enslaved people in the South ("a rich man’s war and a poor man’s fight").',
            'Anger over the draft, wartime inflation, and racial competition for jobs exploded in the four-day NYC Draft Riots (1863) in July 1863, when predominantly working-class mobs burned draft offices, attacked Black residents, and torched the Colored Orphan Asylum before Union regiments fresh from Gettysburg restored order.',
            'To pay for the war, Congress raised tariffs, created an income tax, sold bonds, and printed paper currency known as greenbacks, keeping Northern inflation manageable while industrial output boomed; by contrast, the Union naval blockade, unbacked Confederate paper money, and disrupted rail lines caused runaway Southern inflation and severe food shortages, driving desperate women to stage Southern bread riots in Richmond and other cities in 1863.',
            'Women on both home fronts ran farms, plantations, offices, and supply drives while thousands served as nurses—most famously Clara Barton (Red Cross), the "Angel of the Battlefield," who tended wounded troops under fire and later founded the American Red Cross—even as Lincoln faced fierce political opposition from Peace Democrats known as copperheads and controversy over suspending habeas corpus to arrest suspected Confederate sympathizers.'
          ],
          [
            [
              'conscription (draft)',
              'Mandatory military service enacted by the Confederacy in 1862 and the Union in 1863 to replenish armies, provoking class resentment because wealthy citizens could buy exemptions or hire substitutes.'
            ],
            [
              'NYC Draft Riots (1863)',
              'Four days of violent uprising in New York City in July 1863 sparked by federal draft drawings, in which mobs attacked draft officials, wealthy Republicans, and African American neighborhoods and institutions, killing over 100 people.'
            ],
            [
              'Clara Barton (Red Cross)',
              'Pioneering Union battlefield nurse and relief organizer who delivered medical supplies and cared for wounded soldiers at Antietam and Fredericksburg before later founding the American Red Cross in 1881.'
            ],
            [
              'greenbacks',
              'Paper currency issued by the U.S. government starting in 1862—printed with green ink and backed by public credit rather than gold—to help finance the Union war effort.'
            ],
            [
              'copperheads',
              'Northern Peace Democrats who opposed Lincoln’s war policies, emancipation, and the draft, demanding an immediate negotiated truce with the Confederacy.'
            ],
            [
              'Southern bread riots',
              'Food protests led largely by working-class Confederate women in spring 1863—most notably in Richmond, Virginia—driven by the Union blockade, hoarding, and hyperinflation that made basic groceries unaffordable.'
            ]
          ],
          [],
          [
            P(
              'Eyewitness Account of the Richmond Bread Riot (April 2, 1863)',
              'Home-Front Chronicle · Comparing Home Fronts',
              'Hundreds of armed wives and mothers march on merchants’ shops in the Confederate capital demanding bread at affordable prices until Jefferson Davis confronts the crowd. What does this protest reveal about class strain inside the Confederacy?'
            ),
            P(
              'Northern Home-Front Woman’s Wartime Diary (1863–1864)',
              'Personal Diary · Comparing Home Fronts',
              'A Northern woman records managing family finances with greenbacks, rolling bandages for the U.S. Sanitary Commission, and waiting anxiously for casualty lists after each battle. How did the war expand Northern women’s civic and economic responsibilities?'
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
          'Define total war and explain why Union commanders adopted it in 1864–1865 to hasten the end of the conflict.',
          'Describe how Sherman’s March to the Sea crippled Confederate supplies, transportation, and civilian morale across Georgia.',
          'Explain how Ulysses S. Grant’s grinding Siege of Petersburg pinned down and wore out Robert E. Lee’s army.',
          'Summarize the terms of surrender at Appomattox Court House (1865) and why Grant offered generous conditions to Lee’s troops.',
          'Describe how John Wilkes Booth assassinated President Lincoln just days after Appomattox and why the timing shocked the nation.',
          'Explain the human and national impact of the Civil War’s staggering casualty toll.'
        ],
        checkUnderstanding: [
          'How did William Tecumseh Sherman’s capture of Atlanta and March to the Sea help secure Abraham Lincoln’s reelection in November 1864?',
          'Why did Grant allow Confederate soldiers at Appomattox Court House to return home unhindered with their horses and sidearms rather than imprisoning them for treason?',
          'What major political, economic, and civil rights questions remained unresolved when the shooting stopped in April 1865?'
        ],
        discussion: [
          'In his Second Inaugural Address, Lincoln urged Americans to rebuild "with malice toward none; with charity for all." How did Lincoln’s assassination five weeks later complicate the challenge of reuniting the nation while protecting the rights of four million newly freed African Americans?'
        ]
      }),
      [
        S(
          "Sherman's March, Appomattox & Lincoln's Assassination",
          [
            'Promoted to command all Union armies in 1864, Ulysses S. Grant coordinated a relentless two-front campaign of total war aimed at destroying both Confederate armies and the economic infrastructure supporting them: while Grant locked Robert E. Lee’s outnumbered forces into the nine-month trench-warfare Siege of Petersburg in Virginia, General William Tecumseh Sherman captured Atlanta—boosting Lincoln to reelection in November 1864.',
            'Leading 60,000 troops on Sherman’s March to the Sea from Atlanta to Savannah (November–December 1864) and then north into the Carolinas, Sherman tore up railroads, burned military depots and plantations, and liberated tens of thousands of enslaved people, shattering the Confederacy’s remaining ability and will to wage war.',
            'After Union troops broke through Petersburg and captured the Confederate capital of Richmond in early April 1865, Grant cut off Lee’s retreating, starving army and accepted Lee’s surrender at Appomattox Court House (1865) on April 9, 1865, offering generous terms that paroled Confederate soldiers and let them keep horses for spring planting so reconciliation could begin.',
            'Just five days after Appomattox, on April 14, 1865, pro-Confederate actor John Wilkes Booth fatally shot President Lincoln at Ford’s Theatre in Washington, D.C.; the war ended having preserved the Union, affirmed federal supremacy, and freed four million enslaved people, but at a devastating casualty toll of roughly 620,000 to 750,000 dead—leaving deep divisions over how to rebuild the South and secure equal citizenship during Reconstruction.'
          ],
          [
            [
              'total war',
              'A military strategy targeting not only an enemy’s armed forces on the battlefield, but also the railroads, factories, crops, and economic resources that sustain its capacity and civilian will to keep fighting.'
            ],
            [
              "Sherman's March to the Sea",
              'Union General William Tecumseh Sherman’s late-1864 campaign across a 60-mile-wide path from Atlanta to Savannah, Georgia, destroying Confederate rail lines, supplies, and plantation property to break Southern resistance.'
            ],
            [
              'Siege of Petersburg',
              'A grueling nine-month campaign of trench warfare (June 1864 – April 1865) south of Richmond, Virginia, where Grant cut Confederate supply lines until Lee’s exhausted army was forced to abandon the Confederate capital.'
            ],
            [
              'Appomattox Court House (1865)',
              'The Virginia village where Confederate General Robert E. Lee surrendered the Army of Northern Virginia to Union General Ulysses S. Grant on April 9, 1865, effectively bringing the Civil War to a close.'
            ],
            [
              'John Wilkes Booth',
              'A prominent stage actor and Confederate sympathizer who assassinated President Abraham Lincoln at Ford’s Theatre on April 14, 1865, as part of a conspiracy to decapitate the Union leadership.'
            ],
            [
              'casualty toll',
              'The immense human cost of the Civil War—estimated at 620,000 to 750,000 Union and Confederate soldiers dead from combat and disease, alongside hundreds of thousands wounded and vast destruction across the South.'
            ]
          ],
          ['hist-g11-u4-casualties-chart'],
          [
            P(
              'Abraham Lincoln, Second Inaugural Address (March 4, 1865)',
              'Presidential Address · Reckoning & Peace',
              'With Union victory in sight, Lincoln reflects on slavery as the shared offense that brought a terrible war upon both North and South, closing with "with malice toward none; with charity for all." How does Lincoln balance moral judgment against slavery with a call for healing?'
            ),
            P(
              'Ulysses S. Grant, Personal Memoirs Account of Appomattox (1865 / pub. 1885)',
              'Military Memoir · Reckoning & Peace',
              'Grant recalls feeling "sad and depressed" rather than triumphant upon meeting Lee at Appomattox and silencing Union celebratory cannon salutes after the surrender. Why did Grant believe dignified, magnanimous terms were crucial at that moment?'
            )
          ]
        )
      ]
    )
  ]
};
