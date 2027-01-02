// u12-advanced.mjs — Grade 11 U.S. History [Advanced], Unit 12
// Unit 12: The 1960s, Civil Rights & Vietnam (1960 – 1975)
// 4 chapters (Ch. 34–37), 8 sections. Constitutional, diplomatic, and social-movement depth with 7-part reviews.
import { S, C, R, P } from './authoring.mjs';

export default {
  title: 'Unit 12: The 1960s, Civil Rights & Vietnam',
  summary:
    'An analytical study of 1960–1975: how JFK\'s New Frontier and Cuban Missile Crisis backchannels gave way to LBJ\'s Great Society, "guns vs. butter" strains, and the Warren Court; how Civil Rights activism moved from nonviolent integration to Black Power amid COINTELPRO surveillance; how Vietnam escalation eroded public trust through Tet, Kent State, and New York Times v. U.S.; and how feminist, Chicano, Indigenous, Asian American, LGBTQ+, environmental, and youth movements reshaped American politics.',
  chapters: [
    C(
      'JFK, LBJ & the Cold War Brink (1960 – 1968)',
      'How did the Kennedy and Johnson administrations pursue both ambitious domestic reform and high-stakes Cold War containment?',
      R({
        vocabCheck: [
          'Election of 1960 (TV debates), New Frontier & camelot myth vs. legislative gridlock',
          'flexible response, Peace Corps, Alliance for Progress & Space Race (moon goal)',
          'Bay of Pigs (1961), Berlin Wall (1961) & JFK\'s Vietnam advisor buildup (~900 to 16,000+)',
          'Cuban Missile Crisis (1962), naval quarantine & Turkey missiles backchannel & Limited Test Ban Treaty',
          'JFK assassination (1963), Lee Harvey Oswald & Warren Commission',
          'Great Society vs. New Deal comparison & War on Poverty (EOA, Head Start, ESEA)',
          'Medicare, Medicaid & Immigration Act of 1965',
          'Warren Court (Gideon, Mapp, Engel, Miranda v. Arizona)',
          'Barry Goldwater (1964) & conservative backlash & Southern Strategy roots',
          'guns vs. butter (Vietnam funding squeeze)'
        ],
        timelineOrder: [
          '1960–1961: Election of 1960 (TV debates) elects JFK; Bay of Pigs (1961) and Berlin Wall (1961) unfold amid camelot myth vs. legislative gridlock.',
          '1962: Cuban Missile Crisis (1962) ends via U.S.–Soviet naval quarantine & backchannel deal (Turkey missiles).',
          '1963: Limited Test Ban Treaty (1963) passes; Gideon v. Wainwright (1963) expands counsel; JFK\'s Vietnam advisor buildup (~900 to 16,000+) precedes the JFK assassination (1963).',
          '1964: LBJ launches the War on Poverty and defeats Barry Goldwater (1964), whose campaign seeds conservative backlash & Southern Strategy roots.',
          '1965–1966: Great Society passes Medicare, Medicaid, ESEA, and Immigration Act of 1965; Miranda v. Arizona (1966) expands due process.',
          '1967–1968: Guns vs. butter (Vietnam funding squeeze) starves Great Society programs as polarization deepens (causal chain: Cold War brinkmanship → peak liberal state → fiscal & conservative strain).'
        ],
        visualAnalysis: [
          'Examine the Cuban Missile Crisis Map (hist-g11-u12-cuban-missile-map): Analyze how the U.S. naval quarantine and secret Turkey-missile backchannel balanced deterrence with diplomatic off-ramps.',
          'Analyze the Great Society Matrix (hist-g11-u12-great-society-matrix): Compare the Great Society\'s structural reach with the New Deal, and evaluate how guns vs. butter (Vietnam funding squeeze) constrained its long-term implementation.'
        ],
        sourceAnalysis: [
          'Compare JFK\'s 1961 Inaugural Address with 1962 Cuban Missile Crisis ExComm / Khrushchev correspondence: How does public Cold War rhetoric differ from private crisis-management restraint?',
          'Compare LBJ\'s 1964 Great Society speech with Barry Goldwater\'s Conscience of a Conservative critique: How do both articulate competing philosophies of federal power, welfare, and constitutionalism?'
        ],
        checkUnderstanding: [
          'Contrast the camelot myth vs. legislative gridlock during JFK\'s presidency, and trace JFK\'s Vietnam advisor buildup (~900 to 16,000+) alongside the Bay of Pigs and Berlin Wall.',
          'How did the U.S.–Soviet naval quarantine & backchannel deal (Turkey missiles) resolve the Cuban Missile Crisis (1962) and lead to the Limited Test Ban Treaty (1963)?',
          'In a Great Society vs. New Deal comparison, how did LBJ expand federal authority into healthcare (Medicare/Medicaid), K–12 education, and immigration (1965) while facing guns vs. butter (Vietnam funding squeeze)?',
          'How did Warren Court rulings (Gideon, Mapp, Engel, Miranda) and Barry Goldwater (1964) plant conservative backlash & Southern Strategy roots?'
        ],
        discussion: [
          'Structured Debate 1 — Crisis Management vs. Escalation: Did JFK\'s handling of the Cuban Missile Crisis prove the wisdom of flexible response, or did Bay of Pigs and his Vietnam advisor buildup trap the U.S. in deeper Cold War commitments?',
          'Structured Debate 2 — Peak Liberalism & Backlash: Did the Great Society fail because of inherent flaws in federal antipoverty programs, or because guns vs. butter Vietnam spending and conservative backlash cut it short?'
        ],
        writingPrompt:
          'MINI-DBQ / LEQ SHORT ESSAY (1960 – 1975): Evaluate the extent to which the Civil Rights Movement, Great Society, and Vietnam War reshaped American democracy, federal power, and public trust in government between 1960 and 1975. Synthesize JFK/LBJ policies, Warren Court rulings, nonviolent versus Black Power strategies, Vietnam escalation and credibility gap, and expanding rights movements.'
      }),
      [
        S(
          'JFK\'s New Frontier & the Cuban Missile Crisis',
          [
            'Winning the Election of 1960 (TV debates), John F. Kennedy (JFK) inspired youth with the New Frontier, Peace Corps, Alliance for Progress, and Space Race (moon goal)—though the camelot myth vs. legislative gridlock saw Congress stall many domestic bills.',
            'Adopting flexible response, Kennedy suffered the 1961 Bay of Pigs (1961) fiasco against Fidel Castro, faced the Berlin Wall (1961), and quietly oversaw JFK\'s Vietnam advisor buildup (~900 to 16,000+).',
            'During the October 1962 Cuban Missile Crisis (1962), Kennedy and Nikita Khrushchev averted nuclear war through a U.S.–Soviet naval quarantine & backchannel deal (Turkey missiles), followed by the Limited Test Ban Treaty (1963).',
            'After the November 1963 JFK assassination (1963) by Lee Harvey Oswald—reviewed by the Warren Commission—LBJ inherited both Kennedy\'s stalled agenda and a deepening commitment in Vietnam.'
          ],
          [
            ['John F. Kennedy (JFK)', '35th U.S. President (1961–1963) navigating Cold War brinkmanship and domestic legislative gridlock.'],
            ['Election of 1960 (TV debates)', 'Narrow 1960 election shaped by televised debates and JFK\'s outreach to Black voters.'],
            ['New Frontier', 'JFK\'s legislative and space-exploration program.'],
            ['Peace Corps', '1961 international volunteer corps projecting soft-power idealism.'],
            ['Space Race (moon goal)', '1961 pledge to land astronauts on the Moon within the decade.'],
            ['Bay of Pigs (1961)', 'Failed 1961 CIA-backed exile landing in Cuba.'],
            ['Berlin Wall (1961)', '1961 East German barrier sealing off West Berlin.'],
            ['Cuban Missile Crisis (1962)', '13-day October 1962 superpower nuclear standoff over Soviet missiles in Cuba.'],
            ['JFK assassination (1963)', 'November 22, 1963 assassination of President Kennedy in Dallas.'],
            ['flexible response', 'Defense doctrine expanding conventional and counterinsurgency forces alongside nuclear weapons.'],
            ['Alliance for Progress', '1961 Latin American economic aid program designed to counter communist appeal.'],
            ['Limited Test Ban Treaty (1963)', '1963 treaty banning atmospheric, underwater, and space nuclear tests.'],
            ['Fidel Castro', 'Cuban revolutionary leader allied with the USSR.'],
            ['Nikita Khrushchev', 'Soviet premier during Berlin and Cuban crises.'],
            ['Lee Harvey Oswald', 'Suspected JFK assassin shot by Jack Ruby before trial.'],
            ['Warren Commission', '1964 presidential commission concluding Oswald acted alone.'],
            ['U.S.–Soviet naval quarantine & backchannel deal (Turkey missiles)', 'JFK\'s blockade ("quarantine") paired with a secret pledge to remove obsolete U.S. Jupiter missiles from Turkey if Moscow withdrew Cuban missiles.'],
            ['JFK\'s Vietnam advisor buildup (~900 to 16,000+)', 'Steady expansion of U.S. military "advisors," helicopters, and counterinsurgency aid in South Vietnam from 1961 to 1963.'],
            ['camelot myth vs. legislative gridlock', 'Contrast between JFK\'s glamorous postwar reputation ("Camelot") and a conservative Congress that blocked his healthcare, education, and civil rights bills.']
          ],
          ['hist-g11-u12-cuban-missile-map'],
          [
            P(
              'JFK\'s Inaugural Address (*"Ask Not..."*, 1961) & Cuban Missile Crisis Correspondence (1962)',
              'Inaugural Speech & Diplomatic Letters',
              'Analyze the gap between JFK\'s public Cold War rhetoric and the cautious backchannel diplomacy of October 1962.'
            )
          ]
        ),
        S(
          'LBJ\'s Great Society & the Warren Court',
          [
            'After crushing Barry Goldwater (1964), Lyndon B. Johnson (LBJ) enacted the Great Society—passing the Economic Opportunity Act, War on Poverty, Head Start, Elementary and Secondary Education Act, Medicare, Medicaid, and the Immigration Act of 1965.',
            'In a Great Society vs. New Deal comparison, LBJ legislated during an economic boom rather than a depression and targeted healthcare, education, and racial civil rights—yet guns vs. butter (Vietnam funding squeeze) soon drained antipoverty budgets.',
            'Simultaneously, the Warren Court expanded civil liberties in Gideon v. Wainwright (1963), Mapp v. Ohio, Engel v. Vitale, and Miranda v. Arizona (1966).',
            'Together, Great Society spending, civil rights laws, and Warren Court rulings fueled conservative backlash & Southern Strategy roots first visible in Goldwater\'s 1964 Sunbelt and Deep South appeal.'
          ],
          [
            ['Lyndon B. Johnson (LBJ)', '36th President whose Great Society transformed federal social policy before Vietnam derailed his presidency.'],
            ['Great Society', 'LBJ\'s 1964–1966 program expanding federal healthcare, education, and civil rights.'],
            ['War on Poverty', 'Federal antipoverty initiative creating Head Start, Job Corps, and community action programs.'],
            ['Medicare', '1965 federal health insurance for Americans aged 65+.'],
            ['Medicaid', '1965 federal-state healthcare program for low-income citizens.'],
            ['Head Start', 'Federal early-childhood education program for low-income families.'],
            ['Immigration Act of 1965', '1965 law abolishing national-origin quotas and reshaping U.S. immigration from Asia and Latin America.'],
            ['Warren Court', '1953–1969 Supreme Court era expanding individual rights and judicial review.'],
            ['Miranda v. Arizona (1966)', '1966 ruling requiring police warnings of suspects\' Fifth and Sixth Amendment rights.'],
            ['Economic Opportunity Act', '1964 statute launching Job Corps, VISTA, and community action agencies.'],
            ['Elementary and Secondary Education Act', '1965 law channeling federal funds to public schools serving low-income districts.'],
            ['Gideon v. Wainwright (1963)', '1963 ruling guaranteeing court-appointed counsel to indigent felony defendants.'],
            ['Mapp v. Ohio', '1961 ruling barring illegally obtained evidence from state criminal trials.'],
            ['Engel v. Vitale', '1962 ruling prohibiting state-authored prayer in public schools.'],
            ['Barry Goldwater (1964)', '1964 GOP nominee whose Sunbelt conservatism foreshadowed the Reagan revolution.'],
            ['conservative backlash & Southern Strategy roots', 'White conservative reaction against Great Society spending, school prayer bans, and civil rights that drew Southern white voters toward the GOP.'],
            ['Great Society vs. New Deal comparison', 'FDR built emergency relief and social insurance during economic collapse; LBJ expanded healthcare, education, and racial equality during 1960s prosperity.'],
            ['guns vs. butter (Vietnam funding squeeze)', 'Fiscal dilemma in which escalating Vietnam War costs fueled inflation and forced Congress to cut War on Poverty funding.']
          ],
          ['hist-g11-u12-great-society-matrix'],
          [
            P(
              'LBJ\'s Great Society Speech (1964) vs. Barry Goldwater\'s Conservative Critique',
              'University Address & Political Book',
              'Analyze the ideological clash between LBJ\'s activist federal liberalism and Goldwater\'s constitutional conservatism.'
            )
          ]
        )
      ]
    ),
    C(
      'The Peak Civil Rights Movement & Black Power (1960 – 1968)',
      'How did grassroots activists force the federal government to dismantle legal segregation—and why did the movement split over strategy after 1965?',
      R({
        vocabCheck: [
          'multiple tactics (NAACP litigation vs. SCLC/SNCC direct action)',
          'sit-ins (Greensboro), CORE & Freedom Rides',
          'Birmingham Campaign (Letter from Birmingham Jail) & March on Washington (1963)',
          'Civil Rights Act of 1964, Freedom Summer (1964) & MFDP (Fannie Lou Hamer)',
          'Selma (Bloody Sunday), 24th Amendment & Voting Rights Act of 1965',
          'de jure vs. de facto segregation & Fair Housing Act (1968)',
          'Malcolm X (Nation of Islam), Stokely Carmichael & Black Power',
          'Black Panther Party (self-determination & community programs)',
          'nonviolent integration vs. Black Power debate & urban poverty & northern segregation',
          'Watts Rebellion (1965), Kerner Commission, COINTELPRO surveillance & 1968 assassinations'
        ],
        timelineOrder: [
          '1960–1961: Sit-ins (Greensboro) form SNCC; CORE\'s Freedom Rides test interstate desegregation.',
          '1963: Birmingham Campaign (Letter from Birmingham Jail) and March on Washington (1963) build momentum.',
          '1964: 24th Amendment and Civil Rights Act of 1964 pass; Freedom Summer (1964) and MFDP (Fannie Lou Hamer) challenge Mississippi Jim Crow.',
          '1965: Selma (Bloody Sunday) wins the Voting Rights Act of 1965; Watts Rebellion (1965) exposes urban poverty & northern segregation.',
          '1966–1967: Nonviolent integration vs. Black Power debate sharpens as Stokely Carmichael and the Black Panther Party confront COINTELPRO surveillance.',
          '1968: Kerner Commission warns of two societies; MLK and RFK assassinations and 1968 Chicago DNC precede the Fair Housing Act (1968) (causal chain: dismantling de jure Jim Crow → confronting de facto urban racism → movement diversification & backlash).'
        ],
        visualAnalysis: [
          'Examine the 1960s Civil Rights Flashpoints Map (hist-g11-u12-civil-rights-timeline-map): Contrast Southern de jure targets (Greensboro, Birmingham, Selma) with urban de facto flashpoints (Watts) to explain why multiple tactics evolved after 1965.',
          'Connect the map to the 1968 Fair Housing Act (1968) and Kerner Commission: Why did voting-rights laws alone fail to resolve Northern and Western segregation?'
        ],
        sourceAnalysis: [
          'Compare MLK\'s "Letter from Birmingham Jail" (1963) with Fannie Lou Hamer\'s 1964 DNC testimony: How do King\'s theological appeal and Hamer\'s grassroots testimony together expose the moral and political urgency of the Southern movement?',
          'Compare MLK\'s integrationist vision with Malcolm X\'s 1964 "The Ballot or the Bullet": How do both leaders diagnose systemic racism while differing on nonviolence, nationalism, and political leverage?'
        ],
        checkUnderstanding: [
          'Explain how multiple tactics (NAACP litigation vs. SCLC/SNCC direct action) worked together from Greensboro and Freedom Rides to Birmingham, Freedom Summer, and Selma.',
          'Distinguish de jure vs. de facto segregation, and explain why the Civil Rights Act of 1964 and Voting Rights Act of 1965 could not alone resolve urban poverty & northern segregation before the Fair Housing Act (1968).',
          'Analyze the nonviolent integration vs. Black Power debate through Malcolm X, Stokely Carmichael, and the Black Panther Party\'s self-determination & community programs.',
          'How did the Kerner Commission, "long hot summers," and FBI COINTELPRO surveillance shape Black activism between 1965 and 1968?'
        ],
        discussion: [
          'Structured Debate 1 — Integration vs. Self-Determination: In the nonviolent integration vs. Black Power debate, did Black Power alienate white liberal allies, or offer essential empowerment where integrationist laws fell short?',
          'Structured Debate 2 — Federal Role & Surveillance: How do we reconcile the federal government\'s passage of the 1964, 1965, and 1968 Civil Rights laws with the FBI\'s simultaneous COINTELPRO surveillance of MLK, SNCC, and the Black Panthers?'
        ],
        writingPrompt:
          'MINI-DBQ / LEQ SHORT ESSAY (1960 – 1968): Evaluate the extent to which the Civil Rights Movement achieved its goals between 1960 and 1968 while shifting from Southern legal desegregation to urban economic and Black Power struggles. Synthesize multiple tactics (NAACP, SCLC, SNCC, CORE), landmark legislation (1964 CRA, 1965 VRA, 1968 Fair Housing), de jure vs. de facto segregation, Malcolm X and the Black Panthers, and COINTELPRO.'
      }),
      [
        S(
          'Nonviolent Direct Action & Landmark Laws',
          [
            'Using multiple tactics (NAACP litigation vs. SCLC/SNCC direct action), sit-ins (Greensboro) launched SNCC, CORE led the 1961 Freedom Rides, and MLK Jr.\'s 1963 Birmingham Campaign (and Letter from Birmingham Jail) built pressure for the March on Washington (1963) ("I Have a Dream").',
            'Congress responded with the 24th Amendment (poll tax) and Civil Rights Act of 1964—the same summer Freedom Summer (1964) and the Mississippi Freedom Democratic Party (Fannie Lou Hamer) exposed violent disenfranchisement.',
            'Televised brutality on Bloody Sunday during the Selma to Montgomery march forced passage of the Voting Rights Act of 1965.',
            'While these laws dismantled Southern de jure vs. de facto segregation, Northern housing bias remained entrenched until the Fair Housing Act (1968) passed days after MLK\'s murder.'
          ],
          [
            ['sit-ins (Greensboro)', '1960 student lunch-counter protests sparking youth-led direct action.'],
            ['SNCC', 'Student Nonviolent Coordinating Committee leading grassroots voter drives and sit-ins.'],
            ['CORE', 'Congress of Racial Equality pioneering the Freedom Rides.'],
            ['Freedom Rides', '1961 integrated bus rides challenging segregated interstate travel.'],
            ['Birmingham Campaign', '1963 SCLC protests exposing violent police repression on national television.'],
            ['March on Washington (1963)', 'August 1963 demonstration of 250,000 Americans at the Lincoln Memorial.'],
            ['"I Have a Dream"', 'MLK Jr.\'s March on Washington address calling for racial justice.'],
            ['Civil Rights Act of 1964', 'Landmark federal law banning public segregation and employment discrimination.'],
            ['Selma to Montgomery', '1965 Alabama voting-rights marches forcing federal voting legislation.'],
            ['Voting Rights Act of 1965', '1965 statute suspending literacy tests and authorizing federal voting registrars.'],
            ['Letter from Birmingham Jail', 'MLK Jr.\'s 1963 essay justifying nonviolent civil disobedience against unjust laws.'],
            ['Freedom Summer (1964)', '1964 Mississippi voter-registration and Freedom Schools campaign.'],
            ['Mississippi Freedom Democratic Party (Fannie Lou Hamer)', 'Integrated 1964 party challenging Mississippi\'s all-white Democratic delegation.'],
            ['Bloody Sunday', 'March 7, 1965 police attack on voting-rights marchers in Selma.'],
            ['24th Amendment (poll tax)', '1964 amendment banning poll taxes in federal elections.'],
            ['multiple tactics (NAACP litigation vs. SCLC/SNCC direct action)', 'Complementary strategy pairing NAACP courtroom lawsuits with SCLC mass marches and SNCC grassroots voter organizing.'],
            ['de jure vs. de facto segregation', 'Segregation enforced by law (Southern Jim Crow, overturned by 1964–65 laws) versus segregation maintained by housing covenants, redlining, and school districts in the North and West.'],
            ['Fair Housing Act (1968)', '1968 federal law banning racial discrimination in the sale, rental, and financing of housing.']
          ],
          ['hist-g11-u12-civil-rights-timeline-map'],
          [
            P(
              'MLK\'s *"Letter from Birmingham Jail"* (1963) & Fannie Lou Hamer\'s 1964 DNC Testimony',
              'Prison Letter & Convention Testimony',
              'Analyze King\'s moral philosophy of civil disobedience alongside Hamer\'s firsthand testimony of Mississippi voter suppression.'
            )
          ]
        ),
        S(
          'Malcolm X, Black Power & 1968',
          [
            'As the movement confronted urban poverty & northern segregation during "long hot summers" like the 1965 Watts Rebellion (1965)—diagnosed by the Kerner Commission—the nonviolent integration vs. Black Power debate intensified.',
            'Formerly of the Nation of Islam, Malcolm X advocated self-defense and Black pride before his 1965 assassination; Stokely Carmichael then championed Black Power, while the Black Panther Party built self-determination & community programs alongside armed patrols.',
            'Meanwhile, FBI Director J. Edgar Hoover expanded secret COINTELPRO surveillance to infiltrate, disrupt, and discredit Black Panther, SNCC, and SCLC leaders.',
            'In 1968, the MLK assassination (1968), RFK assassination (1968), and police violence at the 1968 Chicago DNC shattered liberal momentum.'
          ],
          [
            ['Malcolm X', 'Black nationalist leader advocating racial pride, self-defense, and human rights.'],
            ['Black Power', 'Movement emphasizing Black political self-determination and cultural autonomy.'],
            ['Stokely Carmichael', 'SNCC chairman who popularized "Black Power" in 1966.'],
            ['Black Panther Party', 'Oakland-founded organization combining community survival programs with armed self-defense.'],
            ['Watts Rebellion (1965)', '1965 Los Angeles urban uprising protesting police brutality and poverty.'],
            ['MLK assassination (1968)', 'April 4, 1968 murder of MLK Jr. in Memphis.'],
            ['RFK assassination (1968)', 'June 1968 assassination of Democratic candidate Robert F. Kennedy.'],
            ['Nation of Islam', 'Black religious-nationalist organization preaching self-reliance and racial separation.'],
            ['self-determination & community programs', 'Black Panther free breakfast clinics, health centers, and community schools.'],
            ['Kerner Commission', '1968 federal report warning white racism and urban poverty were splitting America into "two societies."'],
            ['long hot summers', 'Wave of 1964–1968 urban uprisings in Watts, Newark, and Detroit.'],
            ['1968 Chicago DNC', 'Turbulent 1968 Democratic convention marked by televised police clashes with protesters.'],
            ['nonviolent integration vs. Black Power debate', 'Ideological divide between interracial nonviolent integration (MLK) and Black-led self-determination and armed self-defense (Malcolm X, Carmichael, Panthers).'],
            ['urban poverty & northern segregation', 'Concentrated joblessness, de facto school segregation, and redlined ghettos that persisted outside the South.'],
            ['COINTELPRO surveillance', 'Secret FBI counterintelligence program using wiretaps, informants, and harassment against civil rights, Black Power, and antiwar groups.']
          ],
          [],
          [
            P(
              'MLK\'s Integrationist Vision vs. Malcolm X\'s *"The Ballot or the Bullet"* (1964)',
              'Speeches',
              'Analyze competing visions of racial justice, self-defense, and American citizenship.'
            )
          ]
        )
      ]
    ),
    C(
      'The Vietnam War & Domestic Turmoil (1964 – 1975)',
      'Why did U.S. containment escalate into a protracted war in Vietnam, and how did the war fracture American politics and public trust?',
      R({
        vocabCheck: [
          'domino theory & limits of containment against nationalist insurgency',
          'Gulf of Tonkin Resolution (1964) & expansion of executive war powers',
          'Ho Chi Minh Trail, search and destroy, Agent Orange & napalm',
          'credibility gap & draft deferments (class divide)',
          'Tet Offensive (1968) (psychological vs. military turning point) & My Lai Massacre (1968)',
          'antiwar movement (hawks vs. doves) & draft resistance',
          'Cambodia invasion, Kent State (1970) & 26th Amendment',
          'Pentagon Papers (1971) & New York Times v. U.S. (1971)',
          'Vietnamization, Silent Majority & Nixon\'s "peace with honor"',
          'Paris Peace Accords (1973), Fall of Saigon (1975), War Powers Act (1973), erosion of public trust & Vietnam Syndrome'
        ],
        timelineOrder: [
          '1964: Gulf of Tonkin Resolution (1964) marks an expansion of executive war powers based on the domino theory.',
          '1965–1967: Escalation exposes limits of containment against nationalist insurgency; draft deferments (class divide) and credibility gap fuel antiwar protests.',
          '1968: Tet Offensive (1968) (psychological vs. military turning point), My Lai Massacre (1968), and Walter Cronkite\'s broadcast precede Richard Nixon (1968)\'s win.',
          '1970–1971: Cambodia invasion and Kent State (1970) spark 26th Amendment; Pentagon Papers (1971) and New York Times v. U.S. (1971) uphold press freedom.',
          '1973: Paris Peace Accords (1973) achieve Nixon\'s "peace with honor" as Congress passes the War Powers Act (1973).',
          '1975: Fall of Saigon (1975) deepens the erosion of public trust in government and the Vietnam Syndrome (causal chain: executive escalation → credibility collapse → constitutional & foreign-policy restraint).'
        ],
        visualAnalysis: [
          'Examine the Vietnam War Map (hist-g11-u12-vietnam-war-map): Explain why geography—the 17th parallel DMZ and the Ho Chi Minh Trail through Laos and Cambodia—highlighted the limits of containment against nationalist insurgency.',
          'Analyze the Vietnam Troops vs. Public Opposition Chart (hist-g11-u12-vietnam-opinion-chart): Connect the 1968 crossover in polling to Tet as psychological vs. military turning point and the erosion of public trust in government.'
        ],
        sourceAnalysis: [
          'Compare LBJ\'s 1964 Gulf of Tonkin defense with MLK Jr.\'s 1967 "Beyond Vietnam" speech: How does King connect U.S. military escalation abroad to domestic racial and economic injustice?',
          'Compare Nixon\'s 1969 "Silent Majority" speech with John Kerry\'s 1971 Senate testimony: How did both frame patriotism, credibility, and responsibility to U.S. soldiers?'
        ],
        checkUnderstanding: [
          'Why did the Gulf of Tonkin Resolution (1964) represent an expansion of executive war powers, and how did the Vietnam War expose the limits of containment against nationalist insurgency?',
          'Explain Tet as psychological vs. military turning point in 1968 alongside Walter Cronkite, the credibility gap, and the My Lai Massacre (1968).',
          'How did the Pentagon Papers (1971) and New York Times v. U.S. (1971) protect press freedom while accelerating the erosion of public trust in government?',
          'How did Nixon\'s "peace with honor," the Paris Peace Accords (1973), the War Powers Act (1973), and the Fall of Saigon (1975) produce the long-term Vietnam Syndrome?'
        ],
        discussion: [
          'Structured Debate 1 — Press Freedom vs. National Security: In New York Times v. U.S. (1971), was the Supreme Court right to reject prior restraint on the Pentagon Papers even during an active war?',
          'Structured Debate 2 — Constitutional War Powers: Has the War Powers Act (1973) effectively restored congressional checks on military intervention since 1973, or do presidents still dominate foreign war-making?'
        ],
        writingPrompt:
          'MINI-DBQ / LEQ SHORT ESSAY (1964 – 1975): Evaluate the causes of U.S. escalation in Vietnam and the political, constitutional, and social consequences of the war at home between 1964 and 1975. Synthesize containment/domino theory, Gulf of Tonkin and War Powers Act, Tet and the credibility gap, draft deferments and Kent State, Pentagon Papers (New York Times v. U.S.), and the Vietnam Syndrome.'
      }),
      [
        S(
          'Escalation, the Draft & the Tet Offensive',
          [
            'Driven by the domino theory, the 1964 Gulf of Tonkin Resolution (1964) produced an unprecedented expansion of executive war powers, yet U.S. firepower soon revealed the limits of containment against nationalist insurgency led by Ho Chi Minh and the Viet Cong.',
            'Using search and destroy tactics, Agent Orange, and napalm against the Ho Chi Minh Trail, U.S. forces swelled past 500,000 while college draft deferments (class divide) shifted combat burdens onto working-class and minority youth.',
            'The widening credibility gap exploded during the Tet Offensive (1968)—remembered for Tet as psychological vs. military turning point because U.S. forces repelled the attacks militarily yet Walter Cronkite\'s broadcast and later news of the My Lai Massacre (1968) broke public support.',
            'Promising to end the war, Richard Nixon (1968) captured the White House in November 1968.'
          ],
          [
            ['Vietnam War', '1955–1975 conflict over Vietnamese independence and unification.'],
            ['domino theory', 'Cold War belief that communist victory in one nation would topple neighbors.'],
            ['Ho Chi Minh', 'Vietnamese nationalist and communist leader of North Vietnam.'],
            ['Viet Cong', 'South Vietnamese communist-led insurgents.'],
            ['Gulf of Tonkin Resolution (1964)', '1964 measure authorizing broad presidential war power in Vietnam.'],
            ['Agent Orange', 'Toxic herbicide sprayed across Vietnamese jungles, causing lasting health harm.'],
            ['napalm', 'Incendiary weapon used in U.S. airstrikes.'],
            ['Tet Offensive (1968)', 'January 1968 coordinated offensive across South Vietnam that shattered U.S. official optimism.'],
            ['Walter Cronkite', 'CBS anchor whose 1968 stalemate broadcast helped turn public opinion.'],
            ['Ho Chi Minh Trail', 'Jungle supply corridor through Laos and Cambodia.'],
            ['search and destroy', 'Attrition tactic relying on patrols, airpower, and "body counts."'],
            ['credibility gap', 'Gulf between upbeat official briefings and grim battlefield reporting.'],
            ['draft deferments (class divide)', 'Educational and occupational exemptions placing combat burdens on working-class and minority draftees.'],
            ['My Lai Massacre (1968)', '1968 killing of hundreds of unarmed Vietnamese civilians by U.S. troops.'],
            ['Richard Nixon (1968)', '1968 GOP presidential winner promising "law and order" and an end to the war.'],
            ['limits of containment against nationalist insurgency', 'Failure of conventional industrial firepower to defeat a motivated nationalist-communist guerrilla movement rooted in anticolonialism.'],
            ['expansion of executive war powers', 'Use of congressional resolutions like Gulf of Tonkin to wage full-scale war without a formal declaration of war.'],
            ['Tet as psychological vs. military turning point', 'Paradox in which U.S. and ARVN forces inflicted heavy losses on Viet Cong fighters during Tet while suffering a decisive political defeat at home.']
          ],
          ['hist-g11-u12-vietnam-war-map'],
          [
            P(
              'LBJ\'s Gulf of Tonkin Defense (1964) vs. MLK Jr.\'s *"Beyond Vietnam"* Speech (1967)',
              'Presidential Address & Antiwar Sermon',
              'Analyze LBJ\'s Cold War rationale alongside King\'s moral indictment of Vietnam escalation.'
            )
          ]
        ),
        S(
          'Antiwar Protests, Vietnamization & Legacy',
          [
            'As the antiwar movement divided hawks vs. doves and draft resistance grew, Nixon courted his Silent Majority while pursuing Vietnamization and Nixon\'s "peace with honor."',
            'The 1970 Cambodia invasion ignited protests ending in Kent State (1970) and spurred the 26th Amendment (voting age 18); in 1971, the leaked Pentagon Papers (1971) led the Supreme Court in New York Times v. U.S. (1971) to reject government prior restraint.',
            'After the 1973 Paris Peace Accords (1973) and War Powers Act (1973), the 1975 Fall of Saigon (1975) completed U.S. defeat.',
            'Together with Watergate, Vietnam left a lasting erosion of public trust in government and the cautious Vietnam Syndrome—even as the nation later honored veterans at the Vietnam Veterans Memorial.'
          ],
          [
            ['antiwar movement', 'Broad 1960s–1970s movement opposing U.S. involvement in Vietnam.'],
            ['hawks vs. doves', 'Supporters of military victory versus advocates of withdrawal.'],
            ['Kent State (1970)', 'May 1970 killing of four Ohio students by National Guardsmen during antiwar protests.'],
            ['Pentagon Papers (1971)', 'Leaked 1971 Defense Department history exposing years of official deception.'],
            ['Vietnamization', 'Nixon\'s phased withdrawal transferring combat to South Vietnamese troops.'],
            ['Paris Peace Accords (1973)', '1973 ceasefire ending direct U.S. military involvement.'],
            ['Fall of Saigon (1975)', 'April 1975 North Vietnamese capture of Saigon, reunifying Vietnam.'],
            ['War Powers Act (1973)', '1973 law requiring congressional notification and 60-day approval for troop deployments.'],
            ['26th Amendment (voting age 18)', '1971 amendment lowering the voting age to 18.'],
            ['Cambodia invasion', '1970 U.S. incursion into Cambodia targeting supply sanctuaries.'],
            ['draft resistance', 'Opposition to conscription via draft-card burnings, conscientious objection, and exile.'],
            ['Silent Majority', 'Nixon\'s term for non-protesting Americans he claimed supported his Vietnam policy.'],
            ['Vietnam Veterans Memorial', '1982 Washington memorial honoring 58,000+ Americans killed or missing in Vietnam.'],
            ['New York Times v. U.S. (1971)', '1971 Supreme Court ruling allowing publication of the Pentagon Papers and affirming strict protection against prior restraint.'],
            ['Nixon\'s "peace with honor"', 'Nixon\'s goal of withdrawing U.S. forces without appearing to abandon South Vietnam, pursued via heavy bombing and détente diplomacy.'],
            ['erosion of public trust in government', 'Sharp, lasting drop in Americans\' confidence in federal officials following the credibility gap, Pentagon Papers, and Watergate.'],
            ['Vietnam Syndrome', 'Post-1975 reluctance among U.S. policymakers and voters to commit American ground troops to protracted foreign conflicts.']
          ],
          ['hist-g11-u12-vietnam-opinion-chart'],
          [
            P(
              'Nixon\'s *"Silent Majority"* Speech (1969) vs. John Kerry\'s Senate Testimony (1971)',
              'Presidential Address & Veteran Testimony',
              'Analyze how Nixon and Vietnam veteran John Kerry offered competing definitions of honor and national responsibility.'
            )
          ]
        )
      ]
    ),
    C(
      'Expanding Rights Movements & Counterculture (1960 – 1975)',
      'How did the African American Civil Rights Movement inspire parallel struggles for gender, Latino, Indigenous, environmental, and LGBTQ+ rights?',
      R({
        vocabCheck: [
          'connections across rights movements (Betty Friedan, NOW & Title IX)',
          'Equal Rights Amendment (ERA), Phyllis Schlafly & Roe v. Wade (1973)',
          'Cesar Chavez, UFW (grape boycott) & Chicano Moratorium & bilingual education',
          'American Indian Movement (AIM), Wounded Knee (1973) & Asian American Pan-Ethnic activism',
          'Stonewall Uprising (1969)',
          'Rachel Carson (Silent Spring), Earth Day (1970), EPA & Clean Air & Clean Water Acts',
          'SDS (Port Huron Statement), Berkeley Free Speech Movement & New Left',
          'counterculture (hippies, Woodstock 1969) & music & antiwar protest culture',
          'cultural polarization & backlash from traditionalists',
          'realignment of the Democratic coalition & bridge to 1970s conservatism'
        ],
        timelineOrder: [
          '1962–1963: Rachel Carson (Silent Spring), Port Huron Statement, and Betty Friedan (The Feminine Mystique) launch modern rights critiques.',
          '1964–1966: Berkeley Free Speech Movement, UFW (grape boycott), and NOW demonstrate connections across rights movements.',
          '1969: Stonewall Uprising (1969) and Woodstock (1969) unfold alongside Asian American Pan-Ethnic activism.',
          '1970–1972: Earth Day (1970), EPA, Clean Air & Clean Water Acts, Chicano Moratorium & bilingual education, and Title IX (1972) expand protections.',
          '1973: Roe v. Wade (1973) and AIM\'s Wounded Knee (1973) coincide with Phyllis Schlafly\'s STOP ERA campaign and cultural polarization.',
          '1975: Backlash from traditionalists and realignment of the Democratic coalition form a bridge to 1970s conservatism (causal chain: Civil Rights inspiration → pluralistic rights revolution → conservative realignment).'
        ],
        visualAnalysis: [
          'Examine the Great Society Matrix (hist-g11-u12-great-society-matrix) and Unit 12 Horizontal Timeline (hist-g11-u12-timeline): Trace how grassroots rights movements (NOW, UFW, AIM, Stonewall, Earth Day) intersected with federal legislation between 1964 and 1973.',
          'Cross-reference the timeline with Section 37.2: How did 1968–1973 cultural clashes accelerate the realignment of the Democratic coalition and build a bridge to 1970s conservatism?'
        ],
        sourceAnalysis: [
          'Compare Cesar Chavez\'s "Wrath of Grapes" address with Betty Friedan vs. Phyllis Schlafly on the ERA: How did farmworkers, feminists, and conservative women invoke rights, family, and fairness in contrasting ways?',
          'Compare the 1962 Port Huron Statement with a mainstream 1960s editorial critique of campus protests: How do both reflect the generation gap and cultural polarization?'
        ],
        checkUnderstanding: [
          'Trace the connections across rights movements linking Black Civil Rights to NOW, Title IX (1972), Roe v. Wade (1973), Chicano Moratorium & bilingual education, AIM, Asian American Pan-Ethnic activism, and the Stonewall Uprising (1969).',
          'How did Rachel Carson (Silent Spring), Earth Day (1970), the EPA, and the Clean Air & Clean Water Acts transform environmental regulation?',
          'Why did backlash from traditionalists—led by figures like Phyllis Schlafly—fracture the New Deal–Great Society coalition into a realignment of the Democratic coalition?',
          'How did cultural polarization over Woodstock (1969), SDS, and social change create a bridge to 1970s conservatism?'
        ],
        discussion: [
          'Structured Debate 1 — The Rights Revolution & Backlash: Did the rapid expansion of feminist, Chicano, Indigenous, LGBTQ+, and environmental movements strengthen American democracy, or inevitably provoke backlash from traditionalists?',
          'Structured Debate 2 — Counterculture Legacy: Did the 1960s counterculture and New Left achieve lasting cultural liberation, or mainly reshape consumerism while alienating working-class voters?'
        ],
        writingPrompt:
          'MINI-DBQ / LEQ SHORT ESSAY (1960 – 1975): Evaluate how the African American Civil Rights Movement inspired parallel struggles for gender, Latino, Indigenous, Asian American, LGBTQ+, and environmental rights between 1960 and 1975—and analyze how cultural polarization realigned the Democratic coalition and built a bridge to 1970s conservatism.'
      }),
      [
        S(
          'Feminism, Chicano, Indigenous & Environmental Movements',
          [
            'Showing deep connections across rights movements, Betty Friedan (The Feminine Mystique) and NOW won Title IX (1972) and Roe v. Wade (1973), though Phyllis Schlafly led conservative opposition blocking the Equal Rights Amendment (ERA).',
            'Cesar Chavez led the UFW (grape boycott) while the Chicano Moratorium & bilingual education fought war casualties and school inequality; Asian American Pan-Ethnic activism united diverse communities against war and racism; the Stonewall Uprising (1969) launched gay liberation; and the American Indian Movement (AIM) protested at Wounded Knee (1973).',
            'Sparked by Rachel Carson (Silent Spring), Earth Day (1970) led to the EPA and landmark Clean Air & Clean Water Acts.',
            'Together, these parallel movements broadened federal civil rights and environmental law across American life.'
          ],
          [
            ['Betty Friedan (The Feminine Mystique)', '1963 feminist book challenging suburban domesticity norms.'],
            ['NOW', 'National Organization for Women founded in 1966.'],
            ['Title IX (1972)', '1972 law barring sex discrimination in federally funded education and athletics.'],
            ['Cesar Chavez', 'UFW co-founder championing nonviolent farmworker organizing.'],
            ['UFW (grape boycott)', '1965–1970 boycott winning union contracts for California farmworkers.'],
            ['American Indian Movement (AIM)', '1968 Indigenous rights movement defending sovereignty and treaty rights.'],
            ['Earth Day (1970)', '1970 nationwide teach-in launching modern environmentalism.'],
            ['EPA', 'Environmental Protection Agency created in 1970.'],
            ['Equal Rights Amendment (ERA)', 'Proposed constitutional gender-equality amendment stalled three states short of ratification.'],
            ['Phyllis Schlafly', 'Conservative leader whose STOP ERA campaign mobilized traditionalist women.'],
            ['Roe v. Wade (1973)', '1973 Supreme Court decision protecting abortion rights under constitutional privacy.'],
            ['Stonewall Uprising (1969)', '1969 Greenwich Village resistance catalyzing the modern LGBTQ+ rights movement.'],
            ['Wounded Knee (1973)', '1973 AIM standoff on the Pine Ridge Reservation spotlighting treaty violations.'],
            ['Rachel Carson (Silent Spring)', '1962 book exposing pesticide hazards and founding modern environmentalism.'],
            ['Chicano Moratorium & bilingual education', '1970 antiwar protest in East Los Angeles over high Latino Vietnam casualties paired with Supreme Court–backed bilingual schooling (Lau v. Nichols).'],
            ['Asian American Pan-Ethnic activism', '1968–1970s student and community coalition uniting Chinese, Japanese, Filipino, and Korean Americans for Ethnic Studies and against anti-Asian racism.'],
            ['Clean Air & Clean Water Acts', 'Landmark 1970 and 1972 federal laws setting strict national limits on industrial air and water pollution.'],
            ['connections across rights movements', 'Shared tactics—boycotts, sit-ins, litigation, and consciousness-raising—linking Black Civil Rights to feminist, Chicano, Indigenous, Asian American, and LGBTQ+ activism.']
          ],
          [],
          [
            P(
              'Cesar Chavez\'s *"Wrath of Grapes"* Address & Betty Friedan vs. Phyllis Schlafly on the ERA',
              'Labor Speech & Constitutional Debate',
              'Analyze farmworker organizing alongside the constitutional and cultural debate over the Equal Rights Amendment.'
            )
          ]
        ),
        S(
          'Youth Culture & the 1960s Counterculture',
          [
            'Driven by the generation gap, the New Left emerged through the 1964 Berkeley Free Speech Movement and SDS (Students for a Democratic Society), whose Port Huron Statement called for participatory democracy.',
            'Meanwhile, counterculture hippies embraced music & antiwar protest culture culminating at Woodstock (1969).',
            'Sharp backlash from traditionalists over campus unrest, urban riots, and shifting sexual/religious norms accelerated cultural polarization and a realignment of the Democratic coalition.',
            'As working-class white voters drifted away from liberal Democrats, 1960s turmoil built a direct bridge to 1970s conservatism.'
          ],
          [
            ['counterculture', '1960s youth rebellion rejecting mainstream consumerism and traditional authority.'],
            ['hippies', 'Counterculture participants embracing peace symbols, communal living, and rock music.'],
            ['Woodstock (1969)', '1969 festival symbolizing counterculture ideals and youth solidarity.'],
            ['generation gap', '1960s divide between Baby Boomer youth and older generations.'],
            ['SDS (Students for a Democratic Society)', 'Leading New Left campus organization.'],
            ['Port Huron Statement', '1962 SDS manifesto advocating participatory democracy.'],
            ['Berkeley Free Speech Movement', '1964 UC Berkeley campaign winning campus political speech rights.'],
            ['New Left', '1960s student-led progressive movement focused on civil rights, poverty, and ending Vietnam.'],
            ['music & antiwar protest culture', 'Rock and folk protest music unifying youth culture against war and injustice.'],
            ['cultural polarization', 'Deepening divide between social liberals and cultural traditionalists.'],
            ['backlash from traditionalists', 'Political mobilization of religious, suburban, and working-class voters alarmed by campus protests, busing, and changing social norms.'],
            ['realignment of the Democratic coalition', 'Fragmentation of the New Deal alliance as white Southern and working-class voters drifted toward Republicans.'],
            ['bridge to 1970s conservatism', 'Transition from 1960s turmoil to the law-and-order, tax-revolt, and New Right politics of the 1970s and 1980s.']
          ],
          ['hist-g11-u12-timeline'],
          [
            P(
              'Port Huron Statement Excerpt (1962) vs. 1960s Mainstream Editorial Critique',
              'Student Manifesto & Newspaper Editorial',
              'Analyze student idealism alongside traditionalist critiques of campus disruption.'
            )
          ]
        )
      ]
    )
  ]
};
