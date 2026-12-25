const SNAPSHOT = '2026-12-25';

const records = [
  {id:'open-agentic-web', title:'Open Agentic Web Challenge', currency:'USD', headline:10000, cash:10000, first:5000, credits:2750, deadline:'2027-01-11T16:00:00Z', gate:'start-now', verified:SNAPSHOT, eligibility:'Age of majority; individuals, teams or organizations; standard country exclusions.', prep:'Static browser runtime can be built and run locally with no platform account. Live model calls use BYOK (e.g. Otari key) in the visitor\'s browser.', rule:'Free entry. Publish a conforming agent-manifest.json, resolved network JSON, links.json and browser runtime with an interactive interface, plus screenshots and a public YouTube video under 2 minutes.', nonCashNote:'Non-employee winners also receive $2,750 total in Otari credits ($1,500 / $750 / $500), separate from the $10,000 cash pool. Employee awards are separate.', url:'https://cognizant-agenticweb.devpost.com/', evidence:'https://cognizant-agenticweb.devpost.com/rules'},
  {id:'cloud9-jetbrains', title:"Cloud9 x JetBrains: Sky's The Limit 2026", currency:'USD', headline:25000, cash:25000, first:6000, credits:null, deadline:'2027-01-12T19:00:00Z', gate:'start-now', verified:SNAPSHOT, eligibility:'Adults (age of majority), not student-only. Open worldwide except standard exclusions.', prep:'A mini game can be built and tested locally in PyCharm before registering on Devpost. Public open-source license required for submission.', rule:'Category 3 Event Mini Game pays $6,000 and $2,000 cash (Best AI-Powered Workflow bonus $1,000). Requires public code repository with open-source license, working demo link and a public YouTube video under 3 minutes, using at least one JetBrains tool.', nonCashNote:'Non-cash extras (JetBrains All Products Pack year, Cloud9 gift cards, GDC ticket/travel) are additional to cash and not counted as cash.', url:'https://cloud9.devpost.com/', evidence:'https://cloud9.devpost.com/rules'},
  {id:'twilio-voice', title:'Twilio Voice AI Hackathon', currency:'USD', headline:30000, cash:30000, first:7500, credits:null, deadline:'2027-01-26T01:00:00Z', gate:'account-needed', verified:SNAPSHOT, eligibility:'Age of majority worldwide except standard exclusions (mainland China not excluded by standard list).', prep:'Twilio account required. Free trial needs no credit card but excludes Conversation Relay. The $25 promo-code upgrade credit is not fulfilled Dec 23 to Jan 4 and has a separate request deadline.', rule:'Must build a real-time Voice AI agent using Twilio Conversation Relay, Agent Connect, Media Streams or Elastic SIP Trunking, and supply a callable phone number or a trigger for an outbound call to a judge\'s number. Public repo with license, public YouTube video under 3 minutes.', nonCashNote:'Development promo codes and trial minutes are usage credit, not cash awards.', url:'https://twilio.devpost.com/', evidence:'https://twilio.devpost.com/rules'},
  {id:'pico-space', title:'Build with AI - PICO Space Program', currency:'USD', headline:66000, cash:66000, first:10000, credits:null, deadline:'2027-02-01T20:00:00Z', gate:'account-needed', verified:SNAPSHOT, eligibility:'Official rules section 3 whitelist: US, Canada (excl Quebec), EU/EEA, UK, Switzerland, Turkiye and listed European states. Mainland China is NOT listed. Note: Devpost header badge generically says "all countries/territories, excluding standard exceptions".', prep:'Discord, Devpost and PICO Developer accounts required. Most prizes do not need a headset: build and test in the PICO emulator with Kotlin/PICO Spatial SDK or Unity.', rule:'Official rules section 3 restricts legal residency to named countries, which overrides the generic directory badge. Emulator-track and headset-track prizes have different deployment requirements.', nonCashNote:'A separate $100,000 perks pool (AI credits, Mac Mini, travel stipends) is advertised alongside the $66,000 cash prizes.', url:'https://pico-space-program.devpost.com/', evidence:'https://pico-space-program.devpost.com/rules'},
  {id:'nebius-builder', title:'Nebius AI Builder Hackathon', currency:'USD', headline:50000, cash:50000, first:20000, credits:null, deadline:'2027-03-11T20:00:00Z', gate:'account-needed', verified:SNAPSHOT, eligibility:'Age of majority and resident of listed eligible countries (includes Taiwan, Japan, South Korea, Singapore, US, most of EU; mainland China is NOT on the list).', prep:'Needs a Nebius account and runtime integration with Nebius AI Cloud or Nebius Token Factory. Builder Program credits ($25+$25) are subject to review (up to 2 business days).', rule:'Cash awards are $20,000 grand, $15,000 second, $10,000 third and $5,000 Best Use of NVIDIA. Best Use of Tavily ($5,000 Tavily credits) and Best Use of Composio (subscription and credits) are non-cash partner awards and are excluded from the $50,000 cash total.', nonCashNote:'Partner category awards of Tavily/Composio credits have no cash value and are not counted in the $50,000 cash pool.', url:'https://nebiusaibuilderhackathon.devpost.com/', evidence:'https://nebiusaibuilderhackathon.devpost.com/rules'},
  {id:'forgehacks-dec', title:'ForgeHacks December 2026', currency:'USD', headline:33001, cash:93, first:93, credits:null, deadline:'2026-12-27T17:00:00Z', gate:'account-needed', verified:SNAPSHOT, eligibility:'Current students only (high school, undergraduate, graduate), age 13+, teams of 1 to 4.', prep:'Prototype can be built locally, but entrants must meet student status and list all team members. Prizes mostly depend on sponsor credit bundles.', rule:'Official overview prize footnotes state 1st Place cash portion is $93 and 2nd Place cash portion is $0. Rules page states most prizes are sponsor credits, memberships and licenses, not cash.', nonCashNote:'Roughly $32,900 of the advertised $33,001 headline is Momen/CodeCrafters and other credits or subscriptions valued assuming a 4-person team.', url:'https://forgehacks-december-2026.devpost.com/', evidence:'https://forgehacks-december-2026.devpost.com/rules'},
  {id:'zyrelyx-ai', title:'Zyrelyx Global AI Hackathon', currency:'USD', headline:15000, cash:0, first:0, credits:15000, deadline:'2026-12-31T15:15:00Z', gate:'account-needed', verified:SNAPSHOT, eligibility:'Students only, above age of majority in country of residence; companies/professional organizations excluded.', prep:'Individual or team up to 4. Rules state core application code, agent logic and prompts must be built during the Dec 1-31 submission window.', rule:'Although Devpost badge says "$15,000 in cash", overview prize footnotes state awards are allocated as enterprise infrastructure keys, API credits and active licenses, and the dollar figure is the procurement cost of those credits.', nonCashNote:'Prizes are Adaption Labs platform/API credits, not direct cash payouts to winners.', url:'https://zyrelyx-global-ai-hackathon.devpost.com/', evidence:'https://zyrelyx-global-ai-hackathon.devpost.com/'},
];

const scopes = new Set(['all','start-now','account-needed']);

function qualify(item, now) {
  return {...item, deadlineOpen: now < Date.parse(item.deadline), cashMatchesHeadline: item.cash === item.headline};
}

export function listChallenges({scope='all', openOnly=true, cashOnly=false}={}, now=Date.now()) {
  if (!scopes.has(scope) || typeof openOnly !== 'boolean' || typeof cashOnly !== 'boolean') {
    return {ok:false, reason:'Use scope all, start-now or account-needed and Boolean values for openOnly and cashOnly.'};
  }
  const matches = records
    .map(item=>qualify(item,now))
    .filter(item=>(scope==='all'||scope===item.gate) && (!openOnly||item.deadlineOpen) && (!cashOnly||item.cash>0));
  matches.sort((a,b)=>Date.parse(a.deadline)-Date.parse(b.deadline));
  return {ok:true, snapshot:SNAPSHOT, challenges:matches};
}

function slug(value) {
  return String(value||'').toLowerCase().replace(/[^a-z0-9]+/g,' ');
}

export function getChallenge(id, now=Date.now()) {
  let item=records.find(record=>record.id===id);
  if (!item) {
    const q=slug(id).trim();
    item=records.find(record=>slug(record.title)===q)
      || records.find(record=>q && (slug(record.id).includes(q)||q.includes(slug(record.id)) || (q.length>=8 && slug(record.title).includes(q))));
  }
  return item
    ? {ok:true, snapshot:SNAPSHOT, challenge:qualify(item,now)}
    : {ok:false, reason:'No challenge matched that ID. Call list_challenges with no arguments to get valid IDs and facts, then answer the user in the same turn.', availableIds:records.map(r=>r.id)};
}
