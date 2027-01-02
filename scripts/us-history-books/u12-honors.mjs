// u12-honors.mjs — Grade 11 U.S. History [Honors], Unit 12
// Unit 12: The 1960s, Civil Rights & Vietnam (1960 – 1975)
// 4 chapters (Ch. 34–37), 8 sections. Causation, multi-movement links, and 5-part reviews.
import { S, C, R, P } from './authoring.mjs';

export default {
  title: 'Unit 12: The 1960s, Civil Rights & Vietnam',
  summary:
    'An investigation of the 1960s and early 1970s: how JFK\'s flexible response and LBJ\'s Great Society collided with the Cuban Missile Crisis, Vietnam escalation, and conservative backlash; how Civil Rights breakthroughs from Greensboro to Selma coexisted with Malcolm X and Black Power; how Tet, Kent State, and the Pentagon Papers eroded public trust; and how feminist, Chicano, Indigenous, LGBTQ+, environmental, and countercultural movements reshaped America.',
  chapters: [
    C(
      'JFK, LBJ & the Cold War Brink (1960 – 1968)',
      'How did the Kennedy and Johnson administrations pursue both ambitious domestic reform and high-stakes Cold War containment?',
      R({
        vocabCheck: [
          'flexible response & New Frontier',
          'Bay of Pigs (1961) & Berlin Wall (1961)',
          'Cuban Missile Crisis (1962) & Limited Test Ban Treaty (1963)',
          'Warren Commission & JFK assassination (1963)',
          'Great Society & War on Poverty',
          'Medicare & Medicaid',
          'Immigration Act of 1965',
          'Warren Court & Gideon v. Wainwright (1963)',
          'Miranda v. Arizona (1966) & Engel v. Vitale',
          'Barry Goldwater (1964)'
        ],
        timelineOrder: [
          '1960–1961: Election of 1960 (TV debates) elects JFK; Bay of Pigs (1961) and Berlin Wall (1961) test flexible response.',
          '1962–1963 (Oct.–Aug.): Cuban Missile Crisis (1962) between JFK, Fidel Castro, and Nikita Khrushchev leads to the Limited Test Ban Treaty (1963); Warren Court decides Gideon v. Wainwright (1963).',
          '1963 (Nov.): JFK assassination (1963) (investigated by the Warren Commission) elevates Lyndon B. Johnson (LBJ).',
          '1964: LBJ launches the War on Poverty (Economic Opportunity Act) and defeats Barry Goldwater (1964).',
          '1965–1966: Great Society passes Medicare, Medicaid, Elementary and Secondary Education Act, and Immigration Act of 1965 as Miranda v. Arizona (1966) expands suspect rights.'
        ],
        visualAnalysis: [
          'Examine the Cuban Missile Crisis Map (hist-g11-u12-cuban-missile-map) and the Great Society Matrix (hist-g11-u12-great-society-matrix): How did JFK\'s Cold War brinkmanship and LBJ\'s domestic liberalism both expand executive leadership in the 1960s?'
        ],
        checkUnderstanding: [
          'How did flexible response, the Peace Corps, and the Alliance for Progress differ from Eisenhower\'s massive retaliation—and why did the Bay of Pigs (1961) and Berlin Wall (1961) raise Cold War tensions?',
          'How did Kennedy and Nikita Khrushchev resolve the Cuban Missile Crisis (1962) and follow with the Limited Test Ban Treaty (1963)?',
          'How did LBJ\'s Economic Opportunity Act, Elementary and Secondary Education Act, Medicare, Medicaid, and Immigration Act of 1965 build the Great Society?',
          'How did Warren Court rulings—Gideon v. Wainwright (1963), Mapp v. Ohio, Engel v. Vitale, and Miranda v. Arizona (1966)—ignite conservative backlash led by Barry Goldwater (1964)?'
        ],
        discussion: [
          'Why did Barry Goldwater (1964) lose in a landslide in 1964 yet lay the intellectual foundation for modern American conservatism?',
          'How did the Warren Court\'s decisions in Gideon, Mapp, Engel, and Miranda redefine individual rights against state power?'
        ],
        writingPrompt:
          'COMPARATIVE PARAGRAPH: Compare and contrast LBJ\'s Great Society (1964–1966) with FDR\'s New Deal (1933–1938) across healthcare, education, civil rights, and the economic conditions under which each was enacted.'
      }),
      [
        S(
          'JFK\'s New Frontier & the Cuban Missile Crisis',
          [
            'After winning the Election of 1960 (TV debates), John F. Kennedy (JFK) promoted his New Frontier, the Peace Corps, the Alliance for Progress in Latin America, and a Space Race (moon goal).',
            'Adopting flexible response to counter guerrilla wars without immediate nuclear escalation, Kennedy nonetheless approved the disastrous 1961 Bay of Pigs (1961) raid against Fidel Castro before Nikita Khrushchev backed the Berlin Wall (1961).',
            'In October 1962, U.S. intelligence discovered Soviet missiles in Cuba, sparking the Cuban Missile Crisis (1962)—resolved through a naval quarantine and secret diplomacy—leading to the 1963 Limited Test Ban Treaty (1963).',
            'On November 22, 1963, the JFK assassination (1963) by Lee Harvey Oswald (investigated by the Warren Commission) shocked the world and elevated Lyndon B. Johnson.'
          ],
          [
            ['John F. Kennedy (JFK)', '35th President whose New Frontier and Cold War crises defined 1961–1963.'],
            ['Election of 1960 (TV debates)', '1960 race in which televised debates boosted JFK\'s youthful image over Richard Nixon.'],
            ['New Frontier', 'JFK\'s domestic and foreign agenda emphasizing science, civil rights, and anti-poverty aid.'],
            ['Peace Corps', '1961 program sending U.S. volunteers to assist developing nations.'],
            ['Space Race (moon goal)', 'JFK\'s 1961 commitment to land astronauts on the Moon within the decade.'],
            ['Bay of Pigs (1961)', 'Botched 1961 CIA-backed invasion of Cuba by exiles that strengthened Castro\'s ties to Moscow.'],
            ['Berlin Wall (1961)', 'Fortified wall built in 1961 by East Germany to halt migration to West Berlin.'],
            ['Cuban Missile Crisis (1962)', '13-day October 1962 nuclear crisis resolved via naval quarantine and U.S.–Soviet compromise.'],
            ['JFK assassination (1963)', 'November 22, 1963 fatal shooting of President Kennedy in Dallas.'],
            ['flexible response', 'JFK\'s defense policy expanding conventional troops, Special Forces, and non-nuclear options alongside nuclear deterrence.'],
            ['Alliance for Progress', '1961 U.S. aid initiative for Latin America intended to foster development and deter Cuban-style revolutions.'],
            ['Limited Test Ban Treaty (1963)', '1963 U.S.–Soviet–British treaty banning nuclear weapon tests in the atmosphere, space, and underwater.'],
            ['Fidel Castro', 'Cuban revolutionary leader who took power in 1959 and allied with the Soviet Union.'],
            ['Nikita Khrushchev', 'Soviet premier during the Berlin Wall and Cuban Missile Crisis.'],
            ['Lee Harvey Oswald', 'Former Marine arrested for assassinating JFK and killed two days later by Jack Ruby.'],
            ['Warren Commission', 'Presidential panel led by Chief Justice Earl Warren concluding Oswald acted alone.']
          ],
          ['hist-g11-u12-cuban-missile-map'],
          [
            P(
              'JFK\'s Inaugural Address (*"Ask Not..."*, 1961) & Cuban Missile Crisis Correspondence (1962)',
              'Inaugural Speech & Diplomatic Letters',
              'Pair Kennedy\'s bold 1961 Cold War pledge with the urgent 1962 letters between Kennedy and Khrushchev averting nuclear war.'
            )
          ]
        ),
        S(
          'LBJ\'s Great Society & the Warren Court',
          [
            'Sweeping past conservative opponent Barry Goldwater (1964) in 1964, Lyndon B. Johnson (LBJ) enacted his Great Society through the Economic Opportunity Act, War on Poverty, Head Start, Medicare, Medicaid, and the Elementary and Secondary Education Act.',
            'LBJ also signed the Immigration Act of 1965, ending the 1924 national-origin quotas and reshaping U.S. demographics from Asia and Latin America.',
            'Simultaneously, the Warren Court transformed constitutional law—requiring free counsel in Gideon v. Wainwright (1963), barring illegally seized evidence in Mapp v. Ohio, ending mandatory school prayer in Engel v. Vitale, and mandating suspect warnings in Miranda v. Arizona (1966).',
            'Together, LBJ\'s programs and Warren Court rulings expanded federal protections while energizing conservative opposition.'
          ],
          [
            ['Lyndon B. Johnson (LBJ)', '36th President whose legislative mastery enacted Medicare, Civil Rights, and Great Society reforms.'],
            ['Great Society', 'LBJ\'s 1964–1966 agenda using federal power to combat poverty, illness, and inequality.'],
            ['War on Poverty', 'Federal campaign funding Head Start, Job Corps, and community-action programs.'],
            ['Medicare', '1965 federal health insurance program for seniors aged 65+.'],
            ['Medicaid', '1965 federal-state healthcare program for low-income Americans.'],
            ['Head Start', 'Early childhood education program for disadvantaged preschoolers.'],
            ['Immigration Act of 1965', 'Landmark reform replacing discriminatory 1924 quotas with hemisphere caps and family-reunification preferences.'],
            ['Warren Court', '1953–1969 Supreme Court era expanding civil liberties, voting rights, and criminal justice protections.'],
            ['Miranda v. Arizona (1966)', '1966 decision requiring police to advise suspects of their right to silence and legal counsel.'],
            ['Economic Opportunity Act', '1964 statute launching the War on Poverty, Job Corps, and VISTA.'],
            ['Elementary and Secondary Education Act', '1965 law providing the first major federal funding for K–12 public schools, tied to poverty levels.'],
            ['Gideon v. Wainwright (1963)', '1963 ruling guaranteeing state-funded defense attorneys for felony defendants who cannot afford one.'],
            ['Mapp v. Ohio', '1961 ruling applying the Fourth Amendment exclusionary rule to state courts, barring illegally seized evidence.'],
            ['Engel v. Vitale', '1962 ruling holding state-sponsored prayer in public schools violates the Establishment Clause.'],
            ['Barry Goldwater (1964)', 'Conservative Arizona senator and 1964 GOP nominee who opposed New Deal/Great Society welfare programs and federal civil rights enforcement.']
          ],
          ['hist-g11-u12-great-society-matrix'],
          [
            P(
              'LBJ\'s Great Society Speech (1964) vs. Barry Goldwater\'s Conservative Critique',
              'University Address & Political Book',
              'Contrast Johnson\'s vision of federal uplift with Goldwater\'s Conscience of a Conservative warning against centralized government.'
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
          'sit-ins (Greensboro) & SNCC',
          'CORE & Freedom Rides',
          'Birmingham Campaign & Letter from Birmingham Jail',
          'March on Washington (1963) & Civil Rights Act of 1964',
          'Freedom Summer (1964) & MFDP (Fannie Lou Hamer)',
          'Selma to Montgomery (Bloody Sunday) & Voting Rights Act of 1965',
          '24th Amendment (poll tax)',
          'Malcolm X (Nation of Islam) & Black Power (Stokely Carmichael)',
          'Black Panther Party & self-determination',
          'Watts Rebellion (1965), Kerner Commission & 1968 assassinations'
        ],
        timelineOrder: [
          '1960–1961: Sit-ins (Greensboro) launch SNCC; CORE leads the 1961 Freedom Rides.',
          '1963: Birmingham Campaign (MLK\'s Letter from Birmingham Jail) and March on Washington (1963) ("I Have a Dream") mobilize national pressure.',
          '1964: 24th Amendment (poll tax) and Civil Rights Act of 1964 pass as Freedom Summer (1964) and Fannie Lou Hamer\'s MFDP challenge segregated politics.',
          '1965: Bloody Sunday at Selma leads to the Voting Rights Act of 1965 just before the Watts Rebellion (1965).',
          '1966–1968: Black Power (Stokely Carmichael) and the Black Panther Party grow during "long hot summers" (Kerner Commission) before the 1968 MLK/RFK assassinations and Chicago DNC.'
        ],
        visualAnalysis: [
          'Examine the 1960s Civil Rights Flashpoints Map (hist-g11-u12-civil-rights-timeline-map): How did protests move from Southern sit-ins and marches (1960–1965) to urban uprisings like Watts (1965)?'
        ],
        checkUnderstanding: [
          'How did SNCC, CORE, Freedom Rides, the Birmingham Campaign (Letter from Birmingham Jail), and the March on Washington (1963) win the Civil Rights Act of 1964?',
          'How did Freedom Summer (1964), the Mississippi Freedom Democratic Party (Fannie Lou Hamer), the 24th Amendment (poll tax), and Bloody Sunday secure the Voting Rights Act of 1965?',
          'Why did Malcolm X (Nation of Islam), Stokely Carmichael (Black Power), and the Black Panther Party emphasize self-determination & community programs after 1965?',
          'What did the Kerner Commission conclude about the Watts Rebellion (1965) and "long hot summers," and why did 1968 (MLK/RFK assassinations, 1968 Chicago DNC) mark a turning point?'
        ],
        discussion: [
          'Compare MLK\'s nonviolent integrationist strategy with Malcolm X and the Black Panther Party\'s emphasis on self-defense and Black Power: How did both address different facets of American racism?',
          'Why did the Kerner Commission warn in 1968 that America was "moving toward two societies, one black, one white—separate and unequal"?'
        ],
        writingPrompt:
          'COMPARATIVE PARAGRAPH: Compare and contrast the goals, tactics, and geographic focus of the Southern nonviolent Civil Rights Movement (1960–1965) with the Black Power movement (1965–1968).'
      }),
      [
        S(
          'Nonviolent Direct Action & Landmark Laws',
          [
            'Student-led sit-ins (Greensboro) in 1960 birthed SNCC, while CORE launched the 1961 Freedom Rides; in 1963, MLK Jr.\'s Birmingham Campaign (and his Letter from Birmingham Jail) and the March on Washington (1963) ("I Have a Dream") pressed Congress to pass the Civil Rights Act of 1964.',
            'Alongside the 24th Amendment (poll tax), volunteers in 1964 Freedom Summer (1964) registered Black Mississippians, and Fannie Lou Hamer\'s Mississippi Freedom Democratic Party (Fannie Lou Hamer) challenged the all-white state delegation at the Democratic convention.',
            'In March 1965, televised police violence on "Bloody Sunday" during the Selma to Montgomery march sparked nationwide outrage, securing the Voting Rights Act of 1965.',
            'Within a decade, Black voter registration across the Deep South jumped dramatically, transforming Southern and national politics.'
          ],
          [
            ['sit-ins (Greensboro)', '1960 student lunch-counter protests sparking a wave of Southern youth activism.'],
            ['SNCC', 'Student Nonviolent Coordinating Committee leading grassroots sit-ins and voter registration.'],
            ['CORE', 'Congress of Racial Equality organizing Freedom Rides and Northern protests.'],
            ['Freedom Rides', '1961 integrated bus rides challenging segregated interstate travel.'],
            ['Birmingham Campaign', '1963 SCLC protests met by Bull Connor\'s police dogs and fire hoses.'],
            ['March on Washington (1963)', '250,000-person 1963 demonstration for jobs and civil rights.'],
            ['"I Have a Dream"', 'MLK Jr.\'s Lincoln Memorial address calling for racial justice and brotherhood.'],
            ['Civil Rights Act of 1964', 'Landmark statute banning segregation in public accommodations and workplace discrimination.'],
            ['Selma to Montgomery', '1965 voting-rights marches forcing federal voting-rights legislation.'],
            ['Voting Rights Act of 1965', '1965 law abolishing literacy tests and sending federal registrars to the South.'],
            ['Letter from Birmingham Jail', 'MLK Jr.\'s 1963 essay defending nonviolent civil disobedience against unjust laws.'],
            ['Freedom Summer (1964)', '1964 voter-registration and Freedom Schools campaign in Mississippi marked by the murder of three civil rights workers.'],
            ['Mississippi Freedom Democratic Party (Fannie Lou Hamer)', 'Integrated party founded in 1964 that challenged Mississippi\'s segregated delegates at the Democratic National Convention.'],
            ['Bloody Sunday', 'March 7, 1965 police beating of peaceful voting-rights marchers on Selma\'s Edmund Pettus Bridge.'],
            ['24th Amendment (poll tax)', '1964 constitutional amendment outlawing poll taxes in federal elections.']
          ],
          ['hist-g11-u12-civil-rights-timeline-map'],
          [
            P(
              'MLK\'s *"Letter from Birmingham Jail"* (1963) & Fannie Lou Hamer\'s 1964 DNC Testimony',
              'Prison Letter & Convention Testimony',
              'Pair King\'s philosophical defense of direct action with Hamer\'s raw account of police violence against Mississippi voters.'
            )
          ]
        ),
        S(
          'Malcolm X, Black Power & 1968',
          [
            'Outside the South, economic inequality, job discrimination, and police brutality sparked "long hot summers" of urban unrest beginning with the 1965 Watts Rebellion (1965)—analyzed by the federal Kerner Commission.',
            'Initially shaped by the Nation of Islam, Malcolm X urged Black self-defense and pride before broadening his international human-rights vision; after his 1965 murder, Stokely Carmichael championed Black Power.',
            'In Oakland, Huey Newton and Bobby Seale founded the Black Panther Party, pairing self-determination & community programs (free breakfasts, health clinics) with armed patrols.',
            'In 1968, the MLK assassination (1968), RFK assassination (1968), and violent police clashes at the 1968 Chicago DNC fractured the Democratic coalition.'
          ],
          [
            ['Malcolm X', 'Influential Black nationalist leader who challenged nonviolent integration before his 1965 assassination.'],
            ['Black Power', 'Movement emphasizing Black self-determination, political power, and cultural pride.'],
            ['Stokely Carmichael', 'SNCC leader who popularized "Black Power" in 1966.'],
            ['Black Panther Party', 'Revolutionary Black organization combining community breakfast/health programs with armed neighborhood patrols.'],
            ['Watts Rebellion (1965)', '1965 Los Angeles urban uprising protesting police brutality and poverty.'],
            ['MLK assassination (1968)', 'April 4, 1968 murder of MLK Jr. in Memphis.'],
            ['RFK assassination (1968)', 'June 1968 assassination of Senator Robert F. Kennedy after winning the California primary.'],
            ['Nation of Islam', 'Black religious and nationalist movement led by Elijah Muhammad emphasizing self-reliance and separation.'],
            ['self-determination & community programs', 'Black Panther initiatives—including free children\'s breakfasts, sickle-cell testing, and liberation schools—serving urban neighborhoods.'],
            ['Kerner Commission', '1968 presidential panel concluding white racism, poverty, and police practices caused urban riots.'],
            ['long hot summers', 'Term for recurring 1964–1968 urban rebellions in Newark, Detroit, Watts, and other cities.'],
            ['1968 Chicago DNC', 'Chaotic 1968 Democratic convention marked by televised police clashes with antiwar protesters outside.']
          ],
          [],
          [
            P(
              'MLK\'s Integrationist Vision vs. Malcolm X\'s *"The Ballot or the Bullet"* (1964)',
              'Speeches',
              'Contrast King\'s faith in redemptive nonviolence with Malcolm X\'s demand for Black political self-determination and self-defense.'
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
          'domino theory & Ho Chi Minh',
          'Gulf of Tonkin Resolution (1964)',
          'Ho Chi Minh Trail & search and destroy',
          'credibility gap & draft deferments (class divide)',
          'Tet Offensive (1968) & My Lai Massacre (1968)',
          'antiwar movement (hawks vs. doves)',
          'Cambodia invasion & Kent State (1970)',
          'Pentagon Papers (1971)',
          'Vietnamization & Silent Majority',
          'Paris Peace Accords (1973), Fall of Saigon (1975) & War Powers Act (1973)'
        ],
        timelineOrder: [
          '1964: Gulf of Tonkin Resolution (1964) lets LBJ escalate the Vietnam War based on the domino theory.',
          '1965–1967: U.S. uses search and destroy, Agent Orange, and napalm against the Ho Chi Minh Trail as the credibility gap and antiwar protests grow.',
          '1968: Tet Offensive (1968), My Lai Massacre (1968), and Walter Cronkite\'s broadcast lead Richard Nixon (1968) to win the White House.',
          '1970–1971: Cambodia invasion sparks Kent State (1970); 26th Amendment (voting age 18) passes as the Pentagon Papers (1971) leak.',
          '1973–1975: Paris Peace Accords (1973) and War Powers Act (1973) precede the Fall of Saigon (1975) and later Vietnam Veterans Memorial.'
        ],
        visualAnalysis: [
          'Examine the Vietnam War Map (hist-g11-u12-vietnam-war-map) and the Vietnam Troops vs. Public Opposition Chart (hist-g11-u12-vietnam-opinion-chart): Why did the 1968 Tet Offensive trigger a lasting crossover in public opinion despite U.S. tactical firepower?'
        ],
        checkUnderstanding: [
          'How did the Gulf of Tonkin Resolution (1964), Ho Chi Minh Trail, search and destroy, and draft deferments (class divide) shape the war and widen LBJ\'s credibility gap?',
          'Why did the Tet Offensive (1968), My Lai Massacre (1968), and Walter Cronkite\'s broadcast lead to Richard Nixon (1968)\'s election?',
          'How did Nixon\'s Silent Majority appeal, Cambodia invasion, Kent State (1970), and the Pentagon Papers (1971) deepen domestic polarization?',
          'How did the 26th Amendment (voting age 18), Paris Peace Accords (1973), War Powers Act (1973), Fall of Saigon (1975), and Vietnam Veterans Memorial reflect Vietnam\'s legacy?'
        ],
        discussion: [
          'Why did draft deferments (class divide) make the antiwar movement both a foreign-policy protest and a class-and-race issue?',
          'Compare Nixon\'s Silent Majority speech with John Kerry\'s 1971 Senate testimony: How did both claim to speak for American soldiers?'
        ],
        writingPrompt:
          'COMPARATIVE PARAGRAPH: Compare and contrast the U.S. government\'s official Vietnam War rationale (domino theory and Nixon\'s "Silent Majority") with critics\' arguments (MLK\'s "Beyond Vietnam" and John Kerry\'s 1971 testimony) on credibility and human cost.'
      }),
      [
        S(
          'Escalation, the Draft & the Tet Offensive',
          [
            'Invoking the domino theory, LBJ used the 1964 Gulf of Tonkin Resolution (1964) to escalate the Vietnam War against Ho Chi Minh and the Viet Cong—relying on search and destroy patrols, Agent Orange, and napalm against supplies moving down the Ho Chi Minh Trail.',
            'Because college draft deferments (class divide) shielded wealthier youth, working-class and minority draftees bore disproportionate combat casualties.',
            'As television showed body bags alongside optimistic official briefings, a wide credibility gap opened—shattered in 1968 by the Tet Offensive (1968), Walter Cronkite\'s pessimistic broadcast, and later revelations of the My Lai Massacre (1968).',
            'Promising to restore order and end the war, Republican Richard Nixon (1968) won the presidency in November 1968.'
          ],
          [
            ['Vietnam War', '1955–1975 conflict over Vietnamese unification that cost 58,000+ U.S. lives and ~2–3 million Vietnamese lives.'],
            ['domino theory', 'Cold War assumption that communist victory in Vietnam would trigger regional collapse across Southeast Asia.'],
            ['Ho Chi Minh', 'Vietnamese nationalist and communist leader of North Vietnam.'],
            ['Viet Cong', 'South Vietnamese communist-led guerrilla movement.'],
            ['Gulf of Tonkin Resolution (1964)', '1964 congressional authorization granting LBJ broad war-making power in Southeast Asia.'],
            ['Agent Orange', 'Toxic defoliant sprayed over Vietnamese forests, causing long-term illness and birth defects.'],
            ['napalm', 'Incendiary weapon used heavily in U.S. Vietnam airstrikes.'],
            ['Tet Offensive (1968)', 'January 1968 surprise offensive across South Vietnam that proved North Vietnam was far from defeated.'],
            ['Walter Cronkite', 'CBS anchor whose 1968 assessment that Vietnam was a stalemate shook official optimism.'],
            ['Ho Chi Minh Trail', 'Network of jungle supply routes through Laos and Cambodia feeding fighters in South Vietnam.'],
            ['search and destroy', 'U.S. military tactic of locating guerrilla units and calling in heavy air/artillery firepower, measuring progress by "body counts."'],
            ['credibility gap', 'Growing gulf between upbeat U.S. government statements on Vietnam and grim realities reported by journalists.'],
            ['draft deferments (class divide)', 'College and occupational exemptions that shifted the Vietnam draft disproportionately onto working-class, Black, and Latino youth.'],
            ['My Lai Massacre (1968)', 'March 1968 murder of hundreds of unarmed Vietnamese civilians by U.S. soldiers, covered up until 1969.'],
            ['Richard Nixon (1968)', 'Republican winner of 1968 who appealed to "law and order" and promised a plan to end the Vietnam War.']
          ],
          ['hist-g11-u12-vietnam-war-map'],
          [
            P(
              'LBJ\'s Gulf of Tonkin Defense (1964) vs. MLK Jr.\'s *"Beyond Vietnam"* Speech (1967)',
              'Presidential Address & Antiwar Sermon',
              'Contrast LBJ\'s defense of containment with King\'s moral critique linking Vietnam spending to domestic poverty.'
            )
          ]
        ),
        S(
          'Antiwar Protests, Vietnamization & Legacy',
          [
            'Dividing hawks vs. doves, the antiwar movement grew alongside draft resistance—while Nixon appealed to his Silent Majority and launched Vietnamization.',
            'When Nixon announced the 1970 Cambodia invasion, campus outrage culminated in the fatal shootings at Kent State (1970), followed by the 1971 26th Amendment (voting age 18) ("old enough to fight, old enough to vote").',
            'The leaked Pentagon Papers (1971) exposed decades of executive secrecy, prompting Congress—after the 1973 Paris Peace Accords (1973)—to pass the War Powers Act (1973).',
            'In April 1975, the Fall of Saigon (1975) reunited Vietnam, leaving deep national scars later honored at the Vietnam Veterans Memorial.'
          ],
          [
            ['antiwar movement', 'Broad coalition of students, veterans, civil rights leaders, and citizens protesting the Vietnam War.'],
            ['hawks vs. doves', 'Pro-war supporters of military victory versus antiwar advocates of peace and withdrawal.'],
            ['Kent State (1970)', 'May 1970 fatal shooting of four Ohio college students by National Guardsmen during Cambodia protests.'],
            ['Pentagon Papers (1971)', 'Top-secret Pentagon history leaked in 1971 showing administrations repeatedly misled Congress and the public.'],
            ['Vietnamization', 'Nixon\'s phased withdrawal of U.S. troops while transferring combat to South Vietnamese forces.'],
            ['Paris Peace Accords (1973)', 'January 1973 ceasefire ending direct U.S. combat and returning American POWs.'],
            ['Fall of Saigon (1975)', 'April 30, 1975 collapse of South Vietnam\'s government and U.S. embassy evacuation.'],
            ['War Powers Act (1973)', '1973 law curbing unilateral presidential war-making without congressional approval.'],
            ['26th Amendment (voting age 18)', '1971 constitutional amendment lowering the national voting age from 21 to 18.'],
            ['Cambodia invasion', '1970 U.S.–South Vietnamese incursion targeting Ho Chi Minh Trail sanctuaries that sparked massive U.S. campus strikes.'],
            ['draft resistance', 'Refusal of military induction through public draft-card burnings, conscientious objection, or exile to Canada.'],
            ['Silent Majority', 'Nixon\'s 1969 phrase for law-abiding, non-protesting Americans he claimed backed his Vietnam policy.'],
            ['Vietnam Veterans Memorial', 'Maya Lin\'s 1982 Washington monument inscribed with the names of 58,000+ Americans killed or missing in Vietnam.']
          ],
          ['hist-g11-u12-vietnam-opinion-chart'],
          [
            P(
              'Nixon\'s *"Silent Majority"* Speech (1969) vs. John Kerry\'s Senate Testimony (1971)',
              'Presidential Address & Veteran Testimony',
              'Contrast Nixon\'s call for patience with Vietnam veteran John Kerry\'s indictment of continued U.S. casualties.'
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
          'Betty Friedan (The Feminine Mystique) & NOW',
          'Equal Rights Amendment (ERA) & Phyllis Schlafly',
          'Title IX (1972) & Roe v. Wade (1973)',
          'Cesar Chavez & UFW (grape boycott)',
          'American Indian Movement (AIM) & Wounded Knee (1973)',
          'Stonewall Uprising (1969)',
          'Rachel Carson (Silent Spring), Earth Day (1970) & EPA',
          'SDS (Port Huron Statement) & Berkeley Free Speech Movement',
          'New Left & counterculture (Woodstock 1969)',
          'cultural polarization'
        ],
        timelineOrder: [
          '1962–1963: Rachel Carson (Silent Spring) warns of pesticide harm; SDS issues the Port Huron Statement; Betty Friedan (The Feminine Mystique) sparks second-wave feminism.',
          '1964–1966: Berkeley Free Speech Movement rallies students; Cesar Chavez launches the UFW (grape boycott); NOW forms.',
          '1969: Stonewall Uprising (1969) launches modern LGBTQ+ rights; Woodstock (1969) marks counterculture\'s peak.',
          '1970–1972: Earth Day (1970) and EPA begin; Title IX (1972) bans school sex discrimination as Phyllis Schlafly battles the ERA.',
          '1973: Roe v. Wade (1973) legalizes abortion nationwide while AIM leads the Wounded Knee (1973) standoff amid deepening cultural polarization.'
        ],
        visualAnalysis: [
          'Examine the Great Society Matrix (hist-g11-u12-great-society-matrix) alongside Section 37.1: How did federal laws like Title IX and the EPA grow out of grassroots activism by women, farmworkers, Indigenous peoples, and environmentalists?'
        ],
        checkUnderstanding: [
          'How did Betty Friedan, NOW, Title IX (1972), and Roe v. Wade (1973) reshape women\'s rights—and why did Phyllis Schlafly mobilize conservative women against the Equal Rights Amendment (ERA)?',
          'How did Cesar Chavez (UFW), the American Indian Movement (AIM) (Wounded Knee 1973), and the Stonewall Uprising (1969) adapt Civil Rights tactics to new communities?',
          'How did Rachel Carson (Silent Spring), Earth Day (1970), and the EPA institutionalize modern environmentalism?',
          'How did the Berkeley Free Speech Movement, New Left, SDS, Woodstock (1969), and music & antiwar protest culture create cultural polarization?'
        ],
        discussion: [
          'Compare Betty Friedan\'s support for the Equal Rights Amendment (ERA) with Phyllis Schlafly\'s opposition: Why did the ERA stall just three states shy of ratification?',
          'How did the Stonewall Uprising (1969) and AIM\'s Wounded Knee (1973) occupation transform visibility for LGBTQ+ Americans and Native nations?'
        ],
        writingPrompt:
          'COMPARATIVE PARAGRAPH: Compare and contrast two 1960s–1970s rights movements (such as second-wave feminism, the UFW Chicano labor movement, AIM, or LGBTQ+ activism after Stonewall) in their goals, protest tactics, and conservative opposition.'
      }),
      [
        S(
          'Feminism, Chicano, Indigenous & Environmental Movements',
          [
            'Sparked by Betty Friedan (The Feminine Mystique) and NOW, feminists won Title IX (1972) and abortion rights in Roe v. Wade (1973)—while conservative activist Phyllis Schlafly rallied opposition that blocked ratification of the Equal Rights Amendment (ERA).',
            'In the fields, Cesar Chavez and Dolores Huerta won contracts through the UFW (grape boycott); in 1969, patrons resisting a New York police raid ignited the Stonewall Uprising (1969) for LGBTQ+ rights; and the American Indian Movement (AIM) spotlighted treaty violations at the 1973 Wounded Knee (1973) occupation.',
            'Building on biologist Rachel Carson (Silent Spring) (1962), 20 million Americans joined Earth Day (1970), prompting creation of the EPA.',
            'Across all these movements, grassroots organizing forced lasting legal and cultural change.'
          ],
          [
            ['Betty Friedan (The Feminine Mystique)', '1963 feminist bestseller exposing dissatisfaction among college-educated suburban homemakers.'],
            ['NOW', 'National Organization for Women founded in 1966 for workplace and legal equality.'],
            ['Title IX (1972)', '1972 law barring sex discrimination in federally funded schools, colleges, and athletics.'],
            ['Cesar Chavez', 'UFW co-founder who used nonviolent strikes, fasts, and boycotts for farmworker justice.'],
            ['UFW (grape boycott)', 'National consumer boycott supporting California grape pickers from 1965 to 1970.'],
            ['American Indian Movement (AIM)', '1968 Indigenous rights organization demanding treaty enforcement and tribal sovereignty.'],
            ['Earth Day (1970)', '1970 nationwide environmental teach-in launching modern green politics.'],
            ['EPA', 'Environmental Protection Agency created in 1970 to regulate pollution.'],
            ['Equal Rights Amendment (ERA)', 'Proposed constitutional amendment guaranteeing equal rights regardless of sex; passed Congress in 1972 but fell three states short of ratification.'],
            ['Phyllis Schlafly', 'Conservative activist who led the "STOP ERA" campaign arguing the amendment threatened traditional family protections.'],
            ['Roe v. Wade (1973)', '1973 Supreme Court decision recognizing a constitutional right to privacy protecting abortion access.'],
            ['Stonewall Uprising (1969)', '1969 resistance by LGBTQ+ patrons to a New York police raid, catalyzing the modern gay liberation movement.'],
            ['Wounded Knee (1973)', '71-day AIM occupation on the Pine Ridge Reservation protesting federal neglect and corrupt tribal governance.'],
            ['Rachel Carson (Silent Spring)', '1962 book exposing how DDT pesticides poisoned ecosystems and food chains, catalyzing environmentalism.']
          ],
          [],
          [
            P(
              'Cesar Chavez\'s *"Wrath of Grapes"* Address & Betty Friedan vs. Phyllis Schlafly on the ERA',
              'Labor Speech & Constitutional Debate',
              'Pair Chavez\'s plea for farmworker health and union dignity with the Friedan–Schlafly clash over gender equality.'
            )
          ]
        ),
        S(
          'Youth Culture & the 1960s Counterculture',
          [
            'A widening generation gap fueled the New Left: starting with the 1964 Berkeley Free Speech Movement, SDS (Students for a Democratic Society) used the Port Huron Statement to demand participatory democracy on campuses.',
            'Meanwhile, counterculture hippies embraced communal living, experimental art, and music & antiwar protest culture—peaking at the 1969 Woodstock (1969) festival.',
            'Yet rapid social upheaval also alienated working-class and religious traditionalists, deepening cultural polarization across America.',
            'By the early 1970s, conservatives mobilized around "family values" and law-and-order politics in direct response to 1960s turmoil.'
          ],
          [
            ['counterculture', '1960s youth rebellion rejecting suburban conformity, corporate work, and Cold War norms.'],
            ['hippies', 'Counterculture youths embracing peace symbols, communal living, and rock festivals.'],
            ['Woodstock (1969)', '1969 New York music festival symbolizing counterculture unity and peace.'],
            ['generation gap', 'Sharp 1960s divide between Baby Boomer youth and older generations over war, race, and lifestyle.'],
            ['SDS (Students for a Democratic Society)', 'Leading New Left student group organizing campus civil rights and antiwar protests.'],
            ['Port Huron Statement', '1962 SDS manifesto calling for participatory democracy and nuclear disarmament.'],
            ['Berkeley Free Speech Movement', '1964 UC Berkeley student protest winning campus political speech rights.'],
            ['New Left', '1960s student-led political movement distinct from Old Left communism, focusing on civil rights, poverty, and Vietnam.'],
            ['music & antiwar protest culture', 'Folk and rock anthems (Bob Dylan, Jimi Hendrix, Marvin Gaye) uniting youth around civil rights and antiwar protest.'],
            ['cultural polarization', 'Deepening divide between progressive cultural reformers and traditionalists that reshaped U.S. politics into the 1970s–1980s.']
          ],
          [],
          [
            P(
              'Port Huron Statement Excerpt (1962) vs. 1960s Mainstream Editorial Critique',
              'Student Manifesto & Newspaper Editorial',
              'Contrast SDS\'s call for participatory democracy with conservative editorials warning of campus disorder.'
            )
          ]
        )
      ]
    )
  ]
};
