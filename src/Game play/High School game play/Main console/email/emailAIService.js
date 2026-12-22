// emailAIService.js — powers two-way in-character colleague email conversations.
// Mirrors the Gemini call pattern from src/components/aiService.js, with strict
// JSON validation and offline fallbacks so the game works without an API key.
// LOCAL AI MODE: Ollama is tried first when the player toggles `AI: LOCAL` on
// the HUD — prompts carry the teacher's whiteboard + classroom meters so the
// local model can react to exactly what happened in the room.

import { getAIMode, generateText } from '../../../../services/localLLM.js';

const API_KEY = import.meta.env?.VITE_GEMINI_API_KEY;
const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${API_KEY}`;

const TONES = ['Supportive', 'Strict / By the Book', 'Defer to Later', 'Push Back'];

// ---------------------------------------------------------------------------
// helpers
// ---------------------------------------------------------------------------

function stripCodeFences(text) {
  return String(text ?? '')
    .replace(/```json/gi, '')
    .replace(/```/g, '')
    .trim();
}

function safeParseJson(rawText) {
  try {
    return JSON.parse(stripCodeFences(rawText));
  } catch {
    return null;
  }
}

function clampInt(value, min, max, fallback) {
  const n = Math.round(Number(value));
  if (!Number.isFinite(n)) return fallback;
  return Math.max(min, Math.min(max, n));
}

async function callGemini(prompt) {
  // LOCAL (Ollama) first when the player flipped AI: LOCAL — dead server = null
  // (the caller's offline templates apply).
  if (getAIMode() === 'local') {
    return (await generateText({
      system: 'You write short, mildly dry, classroom-safe in-character emails for a retro high-school teacher simulator. Follow the user prompt exactly.',
      prompt,
      temperature: 0.7,
      fallback: null
    })) ?? null;
  }
  if (!API_KEY) return null;
  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
    });
    const data = await response.json();
    return data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || null;
  } catch {
    return null;
  }
}

const courseOf = (staff) => staff?.courseSpecialty || staff?.profile?.occupation || 'a class';
const firstOf = (staff) => staff?.firstName || (staff?.name || 'Colleague').split(' ')[0];
const personalityOf = (staff) => staff?.profile?.personality
  ? `strictness ${staff.profile.personality.strictness}/100, kindness ${staff.profile.personality.kindness}/100, humor ${staff.profile.personality.humor}/100`
  : 'balanced';

const CONTEXT_LINE = (context) =>
  `Day ${context?.day ?? 1} of the quarter, currently period ${context?.period ?? 1}, ${context?.department || 'Math'} department.`
  + (context?.boardText ? ` The whiteboard says: "${String(context.boardText).slice(0, 120)}"` : '')
  + (context?.classroomMeters ? ` Classroom meters: focus ${context.classroomMeters.focus}, noise ${context.classroomMeters.noise}, morale ${context.classroomMeters.morale}.` : '');

// ---------------------------------------------------------------------------
// incoming email generation
// ---------------------------------------------------------------------------

export async function generateColleagueEmail(staffMember, schoolContext) {
  const prompt = `
    You are writing an in-character email from a fictional high school colleague for a retro teacher simulator game.
    Colleague: ${staffMember.name}, role: "${staffMember.role}", teaches: ${courseOf(staffMember)}.
    Personality: ${personalityOf(staffMember)}.
    School context: ${CONTEXT_LINE(schoolContext)} The player is a fellow teacher.
    Pick exactly ONE realistic situation from this list:
    - covering a class during prep (Admin)
    - a principal/assistant-principal memo (Admin)
    - a committee invite (Admin)
    - borrowing supplies or equipment (Department)
    - a grading policy disagreement (Department)
    - curriculum alignment planning (Department)
    - a student concern referral (Counselor)
    - a parent escalation that reached the counselor (Counselor)
    - a union notice about contract/duties (Union)
    - department gossip about staffing changes (Union)
    Category MUST be exactly one of: Admin, Department, Counselor, Union.
    Suggested tones MUST be this exact array: ["Supportive", "Strict / By the Book", "Defer to Later", "Push Back"].
    The body should be 2-5 sentences, first-person, in-character, referencing the situation concretely.
    Respond ONLY with raw JSON, no markdown or commentary:
    {"subject":"...","body":"...","urgency":"high"|"normal","category":"Admin|Department|Counselor|Union","suggestedTones":["Supportive","Strict / By the Book","Defer to Later","Push Back"]}
  `;

  const raw = await callGemini(prompt);
  const parsed = raw ? safeParseJson(raw) : null;
  if (parsed && typeof parsed.body === 'string' && parsed.body.trim()) {
    return {
      subject: String(parsed.subject || '(no subject)').slice(0, 120),
      body: String(parsed.body).trim(),
      urgency: parsed.urgency === 'high' ? 'high' : 'normal',
      category: ['Admin', 'Department', 'Counselor', 'Union'].includes(parsed.category)
        ? parsed.category
        : deriveCategory(staffMember),
      suggestedTones: TONES
    };
  }
  return buildFallbackEmail(staffMember, schoolContext);
}

// Synchronous fallback — also used by the console shell to seed the inbox instantly.
export function buildFallbackEmail(staffMember, schoolContext = {}) {
  const first = firstOf(staffMember);
  const course = courseOf(staffMember);
  const roleKey = roleKeyOf(staffMember);
  const day = schoolContext?.day ?? 1;
  const period = schoolContext?.period ?? 1;
  const pool = FALLBACK_EMAILS[roleKey] || FALLBACK_EMAILS.teacher;
  const template = pool[Math.floor(Math.random() * pool.length)];

  return {
    subject: template.subject,
    body: template.body({ first, name: staffMember.name, role: staffMember.role, course, day, period }),
    urgency: template.urgency,
    category: template.category,
    suggestedTones: TONES
  };
}

function deriveCategory(staffMember) {
  return categoryForRoleKey(roleKeyOf(staffMember));
}

function categoryForRoleKey(roleKey) {
  if (roleKey === 'admin') return 'Admin';
  if (roleKey === 'counselor' || roleKey === 'nurse') return 'Counselor';
  return 'Department';
}

// Which offline template pool fits this staff member's actual role.
function roleKeyOf(staffMember) {
  const role = String(staffMember?.role || '').toLowerCase();
  if (/principal|dean/.test(role)) return 'admin';
  if (/counselor/.test(role)) return 'counselor';
  if (/cafeteria|meal|food/.test(role)) return 'cafeteria';
  if (/custodian|facilit|maintenance|building/.test(role)) return 'custodian';
  if (/nurse|clinic|health/.test(role)) return 'nurse';
  if (/librar|media/.test(role)) return 'librarian';
  return 'teacher';
}

// Offline email templates grouped by the sender's actual role. Each entry's
// `category` is one of the four UI filter tags (Admin / Department / Counselor / Union).
const FALLBACK_EMAILS = {
  teacher: [
    {
      category: 'Department', urgency: 'normal', subject: 'Swapping unit 3 materials?',
      body: ({ course }) => `I'm rebuilding my ${course} unit 3 from scratch and I remember you had a great project rubric last semester. Any chance I could borrow your mastery-checks? I'll trade you my exam bank, full answer keys included.`
    },
    {
      category: 'Department', urgency: 'high', subject: 'Grading policy meeting — I disagree',
      body: () => `Before Thursday's department meeting: your late-work acceptance window is directly pulling down our shared exam averages, and my students have noticed the inconsistency. I'd like us to align on one policy before conferences. I'm not trying to start something — I just can't defend two different standards to parents.`
    },
    {
      category: 'Department', urgency: 'normal', subject: 'Curriculum alignment for next quarter',
      body: ({ course }) => `Let's sync our ${course} pacing before Day ${Math.floor(Math.random() * 5) + 5}. If we both hit chapter 7 by the same week we can finally run the cross-class review. 20 minutes after school sometime this week?`
    },
    {
      category: 'Union', urgency: 'normal', subject: 'Reminder: duty-free lunch is contract language',
      body: () => `Faculty reps are collecting notes about lunch duties being reassigned on the fly. If admin asks you to cover during your duty-free lunch, document the date and time. We're not filing anything — just building the record.`
    },
    {
      category: 'Union', urgency: 'normal', subject: 'Heard about possible schedule shake-up',
      body: () => `Word around the lounge is the master schedule may change who pulls core duty rotations. Nothing confirmed, and keep it between us, but if it lands in writing forward it to me. As someone with a load like yours you'll want an early copy.`
    }
  ],
  admin: [
    {
      category: 'Admin', urgency: 'high', subject: 'Need you to cover a period tomorrow',
      body: ({ day }) => `We're short a warm body on Day ${day + 1} — one of the math teachers is out and the sub pool came up empty. Could you take their period 5 group during your prep? It's a worksheet day, and I'll owe you a duty-free Friday. Say yes and I'll file the coverage form.`
    },
    {
      category: 'Admin', urgency: 'normal', subject: 'Informal observation on your schedule',
      body: () => `Heads-up: I'm penciling a walkthrough of one of your periods this week, nothing formal. I'll be looking for checks-for-understanding and the new attendance posting routine. Your last observation notes were strong — this is routine, not a rescue mission.`
    },
    {
      category: 'Admin', urgency: 'normal', subject: 'Staff memo: phone pouch policy',
      body: ({ day }) => `Reminder from the admin team: starting Day ${day + 1}, phones go in the wall pouches at the door. Students without compliance go straight to the dean. Please reinforce it in your first five minutes of class — referrals spike when we go soft on this.`
    }
  ],
  counselor: [
    {
      category: 'Counselor', urgency: 'high', subject: 'Student concern — please check in',
      body: ({ day }) => `Quick heads-up: one of your period 2 students, Marcus, has missed two of my sessions this week and his classmates say he's been sleeping through your class. Can you observe and send me notes before Day ${day + 2}? I may need to call home, and your observations matter for the file.`
    },
    {
      category: 'Counselor', urgency: 'normal', subject: 'IEP meeting moved to Wednesday',
      body: () => `The IEP team asked to move Wednesday's meeting to 8:15 AM in the conference room so your prep isn't touched. Parent is confirmed. Bring any work samples from the last two weeks — the case manager wants current data points documented.`
    },
    {
      category: 'Counselor', urgency: 'normal', subject: 'Parent escalation reached my office',
      body: () => `A parent called about the grade on their student's unit essay — it reached me before it reached you, which happens. I told them you're fair and approachable. Would you email them directly today so I can close the loop on my end?`
    }
  ],
  cafeteria: [
    {
      category: 'Department', urgency: 'high', subject: 'Lunch counts needed by 9 AM',
      body: () => `Kitchen side: my tally of your period 5 roster is off by two somewhere. Can you email me your headcount for today's lunch service and whether anybody ordered the field trip bagged lunches? State deadlines on catering are strict and I'd rather over-order than leave a kid without a tray.`
    },
    {
      category: 'Department', urgency: 'normal', subject: 'Catering your classroom pizza day',
      body: () => `For your class celebration on Friday: my delivery can reach the second-floor wing between 11:20 and 11:35, not later — the serving line opens right after. Confirm the headcount and any allergy notes, and I'll have boxes warming in your hallway cart.`
    }
  ],
  custodian: [
    {
      category: 'Department', urgency: 'high', subject: "Your room's HVAC — access needed",
      body: () => `Building side: the complaint log says your classroom is running hot every afternoon and the zone valve is behind your supply cabinet. Could you unlock it before your 8 AM arrival tomorrow so the tech can swap the actuator? Thirty minutes, tops, and you'll finally get cold air.`
    },
    {
      category: 'Department', urgency: 'normal', subject: 'Projector lamp + your room key request',
      body: ({ day }) => `The projector lamp came in from stores, so I can swap it during your planning block. Also saw your key request for the AV closet — approved, I'll have the fob ready at my shop; just give me a head's up so I'm at the desk when you come by on Day ${day + 1}.`
    },
    {
      category: 'Department', urgency: 'normal', subject: 'Room setup for testing day',
      body: () => `Testing coordinator wants desks in rows with a four-foot gap for your room on testing day. I can come in 15 minutes before your floor's start time to help shove furniture — just leave a note taped to the door with which layout you want for the afternoon sections.`
    }
  ],
  nurse: [
    {
      category: 'Counselor', urgency: 'normal', subject: 'Clinic heads-up: student medication schedule',
      body: ({ day }) => `From the clinic: two of your students carry rescue inhalers and are due at my window at period 4 going forward, not period 6 — their new 504 plan kicked in this quarter. Flag them if they don't show up by Day ${day + 1}. Their grades shouldn't suffer for clinic time.`
    },
    {
      category: 'Counselor', urgency: 'high', subject: 'Send the kids who looked "off" my way',
      body: () => `You mentioned a few students acting foggy this week in your note on the form — three teachers in that wing reported the same. If it's viral, we'd rather catch it before first lunch. Send them down with a pass and I'll triage, and I'll let them walk with documentation so attendance isn't punished.`
    }
  ],
  librarian: [
    {
      category: 'Department', urgency: 'normal', subject: 'Laptop cart reservation conflict',
      body: ({ course }) => `Media center side: your ${course} section has cart B on Thursday, but the biology team booked a lab that same block and we only have two working carts. Want me to route cart A to your hallway instead? It charges slower, so plan for last period before you swap.`
    },
    {
      category: 'Department', urgency: 'normal', subject: 'Your reserved project materials are ready',
      body: () => `The cart of primary-source sets and the documentary DVD you reserved for the unit project are on the pickup shelf under your name. They're due back the day after presentations — and the laminator is free this week if you need nameplates before then.`
    }
  ]
};

// ---------------------------------------------------------------------------
// reactive assignment emails — STUDIO pushes fire in-character staff emails on
// extreme thresholds (panic, grade inflation, copier chaos)
// ---------------------------------------------------------------------------

export function buildAssignmentEmail(staffMember, trigger, assignment = {}) {
  const title = String(assignment.title || 'Your new assignment').slice(0, 40);
  const pages = Number(assignment.pages) || 4;
  const avg = Number(assignment.expectedAvg) || 60;
  const role = roleKeyOf(staffMember);
  const roleLower = String(staffMember?.role || '').toLowerCase();
  const pool = (ASSIGNMENT_EMAILS[trigger] || []).filter((entry) => (
    entry.roles.length === 0 || entry.roles.some((r) => r === role || roleLower.includes(r))
  ));
  const usable = pool.length ? pool : (ASSIGNMENT_EMAILS[trigger] || []);
  if (!usable.length) return null;
  const template = usable[Math.floor(Math.random() * usable.length)];
  return {
    subject: template.subject,
    body: template.body({ first: firstOf(staffMember), title, pages, avg, ...assignment }),
    urgency: template.urgency,
    category: template.category
  };
}

const ASSIGNMENT_EMAILS = {
  panic: [
    {
      roles: ['counselor', 'nurse'], urgency: 'high', category: 'Counselor',
      subject: 'Students from your class are in my office. All of them.',
      body: ({ title, avg, pages }) => `I've had a steady stream of students since ${title} came back. They're describing it the way people describe weather events — "${pages} pages, guessing penalty, ${avg}% average" — and I can't triage fast enough. I'm not asking you to drop the rigor. I'm asking if we can at least put a review day on the calendar before round two. Please.`
    },
    {
      roles: ['admin'], urgency: 'high', category: 'Admin',
      subject: 'Phone calls are still coming in about your exam',
      body: ({ title, avg, guessingPenalty }) => `Front office update: we logged ${4 + Math.floor(Math.random() * 5)} parent calls today, and every one of them leads with ${title}. If the class average really is projected around ${avg}%${guessingPenalty ? ', plus that guessing penalty' : ''}, we both know how the dinner conversation goes. Come by tomorrow and bring the unit plan. Not a disciplinary — a strategy meeting. Bring coffee.`
    },
    {
      roles: ['teacher'], urgency: 'high', category: 'Department',
      subject: 'Department head — we need to talk about that test',
      body: ({ title, pages }) => `My students have adopted a siege mentality about ${title}. Three of them showed me the paper — ${pages} pages?? — and one asked, in all seriousness, if it counts for their GPA in real life. Your rigor is legendary, and I'm not telling you what to do. I'm telling you that at the next dept meeting, someone louder than me is going to tell you the same thing.`
    }
  ],
  inflation: [
    {
      roles: ['admin'], urgency: 'normal', category: 'Admin',
      subject: 'Rigor question — my door is open',
      body: ({ title, avg }) => `I skimmed ${title} in the print queue. I have concerns, and they're the kind that gets asked at the board meeting: if the class is averaging ${avg}% with essentially no friction, are we measuring anything? I trust you, so I'm asking you to show me your work on this one before conferences. Two sentences in an email would ease my mind considerably.`
    },
    {
      roles: ['teacher'], urgency: 'normal', category: 'Department',
      subject: 'So this popped up in the copier log',
      body: ({ title, avg }) => `Not to start anything: the copier log shows ${title} and the kids are talking about how light it was. If they're walking out at ${avg}% average with full points and no essay, my students are going to notice our two classes don't live in the same reality. Want to compare pacing? I'll trade you my rubric for your free evening.`
    }
  ],
  copier: [
    {
      roles: ['custodian'], urgency: 'high', category: 'Department',
      subject: 'Toner. Toner is gone. YOUR toner.',
      body: ({ title, pages }) => `I watched the copier try to digest ${title} for the third time this week. It's a ${pages}-page job, and it pulls double-sided every run, which means jams, which means Tuesday now belongs to the copier. Please print in two batches. I'm begging. I've already named the jammed sheet "Kevin" and I'd like Kevin to be the last one.`
    },
    {
      roles: ['admin'], urgency: 'normal', category: 'Admin',
      subject: 'Print budget flag — your department is trending hot',
      body: ({ title, pages }) => `Quick flag: the print accounting shows ${title} as a ${pages}-page run across full rosters, and this isn't the first one. I'm not telling you to stop making materials — good ones, anyway. I'm asking you to double-check double-sided and consider posting one of these digitally before the toner requisition lands on my desk.`
    }
  ],
  budget: [
    {
      roles: ['admin'], urgency: 'high', category: 'Admin',
      subject: 'The department budget just made a sound I did not like',
      body: ({ title, bustedBudget }) => `Accounting flagged the supply account after ${title}. ${bustedBudget ? 'It went NEGATIVE. Negative, as in we owe the paper company.' : 'It is very, very close to dust.'} Your materials are good — nobody is debating that — but next requisition gets a meeting, and those meetings involve the word "recycling." Please see me before the next print run.`
    },
    {
      roles: ['teacher'], urgency: 'normal', category: 'Department',
      subject: 'Supply closet: we are rationing now',
      body: ({ title }) => `Department head here. The supply order came back short — apparently one of your print runs, ${title}, is why. I put the colored paper under lock and the good toner behind the custodian's counter. This is not a punishment, it is just where we are now.`
    }
  ],
  inflated: [
    {
      roles: ['teacher'], urgency: 'high', category: 'Department',
      subject: 'Department head: your point totals are a Crysis sequel',
      body: ({ title, share, total }) => `I ran the numbers on ${title}. ${Number(total) >= 500 ? `${total} TOTAL POINTS? The state report card only goes to 100, my friend.` : 'One question is worth ' + Math.round((share || 0) * 100) + '% of the grade.'} Either this is a portfolio piece or a coin flip wearing a lanyard. Bring the weighting rationale to Tuesday's meeting — and the answer key, because frankly we'll all need it.`
    },
    {
      roles: ['counselor'], urgency: 'high', category: 'Counselor',
      subject: 'One kid cried. One laughed maniacally. Two asked if it was legal.',
      body: ({ title, total }) => `Word about ${title} spreads fast — apparently ${Number(total) >= 500 ? `some assignments are now worth ${total} points` : 'a single question can decide the whole grade'} and the student reactions have split into four distinct phases. I'm booking overflow appointments. All I'm asking: put ONE more question on there. Give them two coin flips instead of one.`
    },
    {
      roles: ['parent'], urgency: 'high', category: 'Counselor',
      subject: 'PTO question: is a 95-point multiple choice normal now?',
      body: ({ title }) => `Three parents forwarded me the portal post about ${title} with the subject line "IS THIS REAL?" — and honestly the answer may be above my pay grade. We would appreciate a note explaining the philosophy behind a question being worth more points than the final exam. Sincerely, a lanyard-wearing member of the Parent Board.`
    }
  ],
  cheating: [    {
      roles: ['admin'], urgency: 'high', category: 'Admin',
      subject: 'Academic integrity referral — let us handle it cleanly',
      body: ({ studentName, title }) => `Thanks for the referral on ${studentName || 'the student'} (${title || 'the flagged submission'}). I'll pull the file history and call the guardian before it becomes a hallway spectacle. Keep the original in the portal, don't confront during class, and document everything else in one sentence. The paperwork is annoying; the paperwork is also why you're safe.`
    },
    {
      roles: ['counselor'], urgency: 'normal', category: 'Counselor',
      subject: 'A heads-up before the integrity meeting',
      body: ({ studentName }) => `${studentName || 'This student'} is on my list this quarter for "performance collapse" — two late nights, one family thing they won't name. Your copy-paste flag might be laziness, or it might be drowning. I'd like to be in the meeting when you decide consequences, not after. They did the work SOMEHOW. That part matters to me.`
    }
  ],
  brokeLink: [
    {
      roles: ['admin'], urgency: 'normal', category: 'Admin',
      subject: 'Your portal item is generating complaints',
      body: ({ title }) => `The office got ${3 + Math.floor(Math.random() * 4)} more calls about ${title} — broken links, missing files, one very determined parent who printed the error page. We know the portal is held together with hope, but before the emails reach a school board member's cousin: could you re-post the attachment? Ten minutes, and the day gets quieter for everyone.`
    },
    {
      roles: ['counselor'], urgency: 'normal', category: 'Counselor',
      subject: 'Students are stressed about the portal, not the work',
      body: ({ title }) => `Half the check-ins at my window today circled back to ${title} and the portal being down. The anxiety is about TURNING IT IN, about the actual content. If it's easier: open a 24-hour grace window and say the portal ate it. That sentence has rescued more GPAs than my entire counseling credential.`
    }
  ]
};

// ---------------------------------------------------------------------------
// reply generation
// ---------------------------------------------------------------------------

export async function generateColleagueReply(staffMember, threadHistory, playerReplyText, schoolContext, tone) {
  const historyText = threadHistory
    .map((m) => `${m.from === 'player' ? 'TEACHER (player)' : `${staffMember.name}`}: ${m.body}`)
    .join('\n');

  const prompt = `
    Continue an in-character email conversation for a retro teacher simulator game.
    Colleague: ${staffMember.name}, role: "${staffMember.role}", teaches: ${courseOf(staffMember)}.
    Personality: ${personalityOf(staffMember)}.
    ${CONTEXT_LINE(schoolContext)}
    Full thread so far:
    ${historyText}
    The player (a fellow teacher) just replied with tone "${tone}": "${String(playerReplyText).slice(0, 500)}"
    Write the colleague's next message (2-4 sentences, referencing what the player said).
    The reply can wrap up the topic (resolved: true) or escalate/continue (resolved: false).
    statEffects: small integer swings, each between -6 and 6, most being 0. Keys: sanity, energy, adminApproval, deptTrust, budget.
    A positive reply helps deptTrust/adminApproval; a hostile one costs the player sanity. Only mention budget in money situations.
    Respond ONLY with raw JSON, no markdown:
    {"replyBody":"...","sentiment":"positive"|"neutral"|"negative","resolved":true|false,"statEffects":{"sanity":0,"energy":0,"adminApproval":0,"deptTrust":0,"budget":0}}
  `;

  const raw = await callGemini(prompt);
  const parsed = raw ? safeParseJson(raw) : null;
  if (parsed && typeof parsed.replyBody === 'string' && parsed.replyBody.trim()) {
    return {
      replyBody: String(parsed.replyBody).trim(),
      sentiment: ['positive', 'neutral', 'negative'].includes(parsed.sentiment) ? parsed.sentiment : 'neutral',
      resolved: Boolean(parsed.resolved),
      statEffects: sanitizeStatEffects(parsed.statEffects)
    };
  }
  return buildFallbackReply(staffMember, threadHistory, playerReplyText, schoolContext, tone);
}

// Synchronous fallback for replies when the API is unavailable or fails.
export function buildFallbackReply(staffMember, threadHistory, playerReplyText, schoolContext, tone) {
  const first = firstOf(staffMember);
  const variants = FALLBACK_REPLIES[tone] || FALLBACK_REPLIES.neutral;
  const variant = variants[Math.floor(Math.random() * variants.length)];

  return {
    replyBody: variant.body({ first, threadHistory, playerReplyText }),
    sentiment: variant.sentiment,
    resolved: Math.random() < variant.resolveChance,
    statEffects: variant.statEffects
  };
}

const statSet = (sanity, energy, adminApproval, deptTrust, budget) =>
  ({ sanity, energy, adminApproval, deptTrust, budget });

function sanitizeStatEffects(effects) {
  const src = effects && typeof effects === 'object' ? effects : {};
  return {
    sanity: clampInt(src.sanity, -6, 6, 0),
    energy: clampInt(src.energy, -6, 6, 0),
    adminApproval: clampInt(src.adminApproval, -6, 6, 0),
    deptTrust: clampInt(src.deptTrust, -6, 6, 0),
    budget: clampInt(src.budget, -100, 100, 0)
  };
}

const FALLBACK_REPLIES = {
  'Supportive': [
    {
      sentiment: 'positive', statSet: statSet(2, 0, 1, 4, 0), resolveChance: 0.8,
      body: ({ first }) => `${first}, that means a lot — genuinely. I'll square it with everyone on my end and mark this handled. If anything shifts I'll email before it becomes your problem.`
    },
    {
      sentiment: 'positive', statSet: statSet(1, 0, 2, 3, 0), resolveChance: 0.7,
      body: () => `Appreciate you being reasonable about this. Consider it settled — I'll follow up once the paperwork is through, no action needed from you today.`
    }
  ],
  'Strict / By the Book': [
    {
      sentiment: 'neutral', statSet: statSet(-1, 0, 2, 0, 0), resolveChance: 0.6,
      body: ({ first }) => `Fine — we'll do it exactly by the handbook, ${first}. I'll note this exchange and the policy section covers us both. Anything outside the rules goes to the department head, not to you or me.`
    },
    {
      sentiment: 'neutral', statSet: statSet(0, 0, 1, -1, 0), resolveChance: 0.7,
      body: () => `Understood. Per the staff handbook, section 4, my request stands as written. I've forwarded the relevant page to admin so we're all working from the same policy.`
    }
  ],
  'Defer to Later': [
    {
      sentiment: 'neutral', statSet: statSet(-1, 1, 0, -1, 0), resolveChance: 0.5,
      body: ({ first }) => `Alright, ${first}, we'll revisit after the week settles down — but I'm holding you to that. Put it on the agenda now so it doesn't evaporate, and I'll pencil the students around it meanwhile.`
    },
    {
      sentiment: 'neutral', statSet: statSet(0, 1, 0, 0, 0), resolveChance: 0.65,
      body: ({ first }) => `Next week works, ${first}. I'll email you Monday with times. Just make sure this doesn't slip — my students already asked twice.`
    }
  ],
  'Push Back': [
    {
      sentiment: 'negative', statSet: statSet(-3, -1, -2, -3, 0), resolveChance: 0.2,
      body: ({ first }) => `Wow, ${first}. Straight to the hard line, then. Fine — I'm looping in the department head on this and keeping copies of the thread. My students shouldn't pay for your scheduling, and neither should I.`
    },
    {
      sentiment: 'negative', statSet: statSet(-2, 0, -1, -2, 0), resolveChance: 0.35,
      body: ({ first }) => `That's not really an answer, ${first}. I asked for something concrete. I'll give you two days to reconsider — after that this goes up the chain with both of our names on it.`
    }
  ],
  neutral: [
    {
      sentiment: 'neutral', statSet: statSet(0, 0, 0, 1, 0), resolveChance: 0.5,
      body: ({ first }) => `Noted, ${first}. Let's leave it there for now and revisit once you've had a chance to look it over.`
    }
  ]
};
