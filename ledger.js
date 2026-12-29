export const SNAPSHOT = '2026-12-29';

const records = [
  {
    id:'open-agentic-web',
    title:'Open Agentic Web Challenge',
    currency:'USD',
    headline:10000,
    cash:10000,
    first:5000,
    credits:2750,
    deadline:'2027-01-11T16:00:00Z',
    gate:'start-now',
    chinaAccess:'verify',
    verified:'2026-12-25',
    eligibility:'Age of majority; individuals, teams or organizations; standard country exclusions.',
    prep:'Static browser runtime can be built and run locally with no platform account. Live model calls use BYOK (e.g. Otari key) in the visitor\'s browser.',
    rule:'Free entry. Publish a conforming agent-manifest.json, resolved network JSON, links.json and browser runtime with an interactive interface, plus screenshots and a public YouTube video under 2 minutes.',
    nonCashNote:'Non-employee winners also receive $2,750 total in Otari credits ($1,500 / $750 / $500), separate from the $10,000 cash pool. Employee awards are separate.',
    url:'https://cognizant-agenticweb.devpost.com/',
    evidence:'https://cognizant-agenticweb.devpost.com/rules',
  },
  {
    id:'cloud9-jetbrains',
    title:"Cloud9 x JetBrains: Sky's The Limit 2026",
    currency:'USD',
    headline:25000,
    cash:25000,
    first:6000,
    credits:null,
    deadline:'2027-01-12T19:00:00Z',
    gate:'start-now',
    chinaAccess:'eligible',
    verified:'2026-12-25',
    eligibility:'Adults (age of majority), not student-only. Open worldwide except standard exclusions; mainland China is not excluded.',
    prep:'A mini game can be built and tested locally in PyCharm before registering on Devpost. Public open-source license required for submission.',
    rule:'Category 3 Event Mini Game pays $6,000 and $2,000 cash (Best AI-Powered Workflow bonus $1,000). Requires public code repository with open-source license, working demo link and a public YouTube video under 3 minutes, using at least one JetBrains tool.',
    nonCashNote:'Non-cash extras (JetBrains All Products Pack year, Cloud9 gift cards, GDC ticket/travel) are additional to cash and not counted as cash.',
    url:'https://cloud9.devpost.com/',
    evidence:'https://cloud9.devpost.com/rules',
  },
  {
    id:'ple-agent-harness',
    title:"Google — Agent Harness on Physical-Engineering's Last Exam",
    currency:'USD',
    headline:400000,
    cash:400000,
    first:250000,
    credits:null,
    deadline:'2027-01-05T23:59:00Z',
    gate:'account-needed',
    chinaAccess:'eligible',
    verified:'2026-12-29',
    eligibility:'Age 18+ worldwide except US-sanctioned territories (Crimea/DNR/LNR, Cuba, Iran, North Korea). Mainland China is not listed as excluded; solo or teams up to 5.',
    prep:'Needs Kaggle account plus Hugging Face token after accepting gated dev-dataset terms. Local dev works with open-weight or personal API models; Stage 2 finalists are evaluated on Google-sponsored Vertex AI models at no cost.',
    rule:'Stage 1 writeup (up to 2,000 words, 100-point rubric) plus public Apache-2.0 GitHub repo with committed dev-set artifacts from 29 public tasks advances top 100 entries. Stage 2 ranks on the performance-cost Pareto frontier ($250k / $100k / $50k).',
    nonCashNote:'All $400,000 are cash prizes; no local GCP billing account is required during development.',
    url:'https://www.kaggle.com/competitions/physical-engineerings-last-exam',
    evidence:'https://www.kaggle.com/competitions/physical-engineerings-last-exam/rules',
  },
  {
    id:'bytex-trading-engine',
    title:'Bytex Open-Source Trading Engine Hackathon',
    currency:'USD',
    headline:1500,
    cash:1500,
    first:100,
    credits:null,
    deadline:'2027-01-06T15:59:00Z',
    gate:'account-needed',
    chinaAccess:'verify',
    verified:'2026-12-29',
    eligibility:'Global .NET/C# open-source contributors with human oversight and verification; payout/KYC compliance checked at award time.',
    prep:'Requires GitHub PRs to BYTEX-TRADE/bytex, .NET toolchain and mandatory Discord membership to claim rewards.',
    rule:'Per-PR bounty structure across tracks (e.g. $50 per accepted technical indicator PR, community strategy PRs) plus Top 5 volume bonus ($100 / $60 / $40 / $15 / $15). All submissions must pass manual testing and validation.',
    nonCashNote:'First-prize field shows the $100 top volume bonus; per-PR track awards stack separately inside the $1,500 total pool.',
    url:'https://dorahacks.io/hackathon/bytex-trading-engine/detail',
    evidence:'https://github.com/BYTEX-TRADE/bytex',
  },
  {
    id:'agnt-jam-01',
    title:'Agnt Jam 01',
    currency:'USD',
    headline:500,
    cash:500,
    first:250,
    credits:null,
    deadline:'2027-01-06T07:59:00Z',
    gate:'account-needed',
    chinaAccess:'verify',
    verified:'2026-12-28',
    eligibility:'itch.io account required. Verify PayPal, Venmo or Zelle availability in your country before assuming cash payout.',
    prep:'Browser or downloadable game submitted on itch.io. Peer rating window runs Jan 6–11 PT; entrants must personally play and leave helpful comments on at least 10 entries.',
    rule:'Total cash pool $500 ($250 / $150 / $50 / $50). Submission closes Jan 5, 2027 23:59 PT (Jan 6 15:59 Beijing time).',
    nonCashNote:'Gift card payout options are not counted as cash; cash requires PayPal/Venmo/Zelle.',
    url:'https://itch.io/jam/agnt-jam-01',
    evidence:'https://itch.io/jam/agnt-jam-01',
  },
  {
    id:'mozilla-speaking-2026',
    title:'Mozilla — Speaking Fast and Slow',
    currency:'USD',
    headline:10000,
    cash:10000,
    first:5000,
    credits:null,
    deadline:'2027-01-19T23:59:00Z',
    gate:'account-needed',
    chinaAccess:'verify',
    verified:'2026-12-29',
    eligibility:'Requires Mozilla Data Collective login and rights agreement; verify payout eligibility before finalizing.',
    prep:'Must download official audio locally. Local open-weight models are permitted, but sending competition audio or non-public derivatives to hosted AI APIs is strictly prohibited.',
    rule:'Slow 1,934 mono 48 kHz 16-bit PCM WAV files to 1.7x duration without padding silence or repeated words. Top 3 pay $5,000 / $3,000 / $2,000 cash. Winning solutions require MPL open-source release.',
    nonCashNote:'No service-credit inflation reported; $10,000 total cash across top 3 places.',
    url:'https://competitions.mozilladatacollective.com/competitions/6/speaking-fast-and-slow/',
    evidence:'https://competitions.mozilladatacollective.com/competitions/6/speaking-fast-and-slow/rules/',
  },
  {
    id:'twilio-voice',
    title:'Twilio Voice AI Hackathon',
    currency:'USD',
    headline:30000,
    cash:30000,
    first:7500,
    credits:null,
    deadline:'2027-01-26T01:00:00Z',
    gate:'account-needed',
    chinaAccess:'eligible',
    verified:'2026-12-25',
    eligibility:'Age of majority worldwide except standard exclusions (mainland China not excluded by standard list).',
    prep:'Twilio account required. Free trial needs no credit card but excludes Conversation Relay. The $25 promo-code upgrade credit is not fulfilled Dec 23 to Jan 4 and has a separate request deadline.',
    rule:'Must build a real-time Voice AI agent using Twilio Conversation Relay, Agent Connect, Media Streams or Elastic SIP Trunking, and supply a callable phone number or a trigger for an outbound call to a judge\'s number. Public repo with license, public YouTube video under 3 minutes.',
    nonCashNote:'Development promo codes and trial minutes are usage credit, not cash awards.',
    url:'https://twilio.devpost.com/',
    evidence:'https://twilio.devpost.com/rules',
  },
  {
    id:'kaggle-santa-2026',
    title:'Kaggle Santa 2026',
    currency:'USD',
    headline:50000,
    cash:50000,
    first:null,
    credits:null,
    deadline:'2027-01-28T23:59:00Z',
    gate:'account-needed',
    chinaAccess:'verify',
    verified:'2026-12-29',
    eligibility:'Kaggle account required; verify exact country payout terms on the official rules tab.',
    prep:'Local solver iteration works offline using downloaded CSV puzzle instances; submissions are scored on Kaggle leaderboard.',
    rule:'Total cash prize pool is $50,000 (exact per-place breakdown not recorded in this snapshot — see official overview/rules). Final submission deadline Jan 29, 2027 07:59 Beijing time.',
    nonCashNote:'Optimization leaderboard challenge; competitive frontier requires strong combinatorial search beyond simple baseline encodings.',
    url:'https://www.kaggle.com/competitions/santa-2026/overview',
    evidence:'https://www.kaggle.com/competitions/santa-2026/overview',
  },
  {
    id:'pico-space',
    title:'Build with AI - PICO Space Program',
    currency:'USD',
    headline:66000,
    cash:66000,
    first:10000,
    credits:null,
    deadline:'2027-02-01T20:00:00Z',
    gate:'account-needed',
    chinaAccess:'excluded',
    verified:'2026-12-25',
    eligibility:'Official rules section 3 whitelist: US, Canada (excl Quebec), EU/EEA, UK, Switzerland, Turkiye and listed European states. Mainland China is NOT listed. Note: Devpost header badge generically says "all countries/territories, excluding standard exceptions".',
    prep:'Discord, Devpost and PICO Developer accounts required. Most prizes do not need a headset: build and test in the PICO emulator with Kotlin/PICO Spatial SDK or Unity.',
    rule:'Official rules section 3 restricts legal residency to named countries, which overrides the generic directory badge. Emulator-track and headset-track prizes have different deployment requirements.',
    nonCashNote:'A separate $100,000 perks pool (AI credits, Mac Mini, travel stipends) is advertised alongside the $66,000 cash prizes.',
    url:'https://pico-space-program.devpost.com/',
    evidence:'https://pico-space-program.devpost.com/rules',
  },
  {
    id:'amd-physical-ai-zindi',
    title:'AMD Global Physical AI Behavioral Safety Challenge',
    currency:'USD',
    headline:10000,
    cash:10000,
    first:5000,
    credits:null,
    deadline:'2027-02-14T23:59:00Z',
    deadlineNote:'Phase 1 date verified as 2027-02-14; exact UTC cutoff hour not yet confirmed.',
    gate:'account-needed',
    chinaAccess:'verify',
    verified:'2026-12-29',
    eligibility:'Open globally to adults 18+ subject to standard platform restrictions; verify regional payout and AMD program eligibility.',
    prep:'Zindi account required for Phase 1 risk prediction. Advancing to Phase 2 (top 40 teams) requires AMD AI Developer Program membership and ROCm Associate certification.',
    rule:'Phase 1 runs through Feb 14, 2027 (predict 1/2/3 s safety risks under 3 robot commands); Phase 2 closed-loop code runs through Mar 14, 2027. Prizes: $5,000 / $3,000 / $2,000 USD.',
    nonCashNote:'ROCm training and eligible cloud compute support are separate perks, not counted in the $10,000 cash pool.',
    url:'https://zindi.world/competitions',
    evidence:'https://zindi.world/competitions',
  },
  {
    id:'tianchi-png2svg',
    title:'Tianchi Engineering Intelligence — PNG2SVG',
    currency:'CNY',
    headline:50000,
    cash:50000,
    first:25000,
    credits:null,
    deadline:'2027-02-15T15:59:00Z',
    deadlineNote:'Date verified as 2027-02-15; exact UTC cutoff hour not yet confirmed.',
    gate:'account-needed',
    chinaAccess:'eligible',
    verified:'2026-12-29',
    eligibility:'Open globally to individuals, universities, institutes and companies (teams 1–5). Tianchi real-name verification required; pre-tax RMB payout.',
    prep:'Preliminary inference runs locally with your own compute/environment and uploads ZIP predictions (no paid API required in preliminary).',
    rule:'Convert engineering drawing PNGs to editable, semantically annotated SVG vectors. Track pool ¥50,000 pre-tax (¥25,000 / ¥15,000 / ¥10,000). Top preliminary teams undergo isolated intranet code evaluation.',
    nonCashNote:'Part of the ¥100,000 CAD+ track split evenly with the independent CAD2BIM sub-challenge (¥50,000 each).',
    url:'https://tianchi.aliyun.com/competition/entrance/532537/introduction',
    evidence:'https://tianchi.aliyun.com/competition/entrance/532537/introduction',
  },
  {
    id:'tianchi-cad2bim',
    title:'Tianchi Engineering Intelligence — CAD2BIM',
    currency:'CNY',
    headline:50000,
    cash:50000,
    first:25000,
    credits:null,
    deadline:'2027-02-15T15:59:00Z',
    deadlineNote:'Date verified as 2027-02-15; exact UTC cutoff hour not yet confirmed.',
    gate:'account-needed',
    chinaAccess:'eligible',
    verified:'2026-12-29',
    eligibility:'Open globally to individuals, universities, institutes and companies (teams 1–5). Tianchi real-name verification required; pre-tax RMB payout.',
    prep:'Preliminary inference runs locally on DXF architectural/structural sets; final-stage agents run in an isolated intranet sandbox.',
    rule:'Reconstruct IFC2X3/IFC4 BIM models covering 8 component classes from multi-sheet DXF construction drawings. Track pool ¥50,000 pre-tax (¥25,000 / ¥15,000 / ¥10,000). Manual tracing/hard-coding is disqualified.',
    nonCashNote:'Part of the ¥100,000 CAD+ track split evenly with the independent PNG2SVG sub-challenge (¥50,000 each).',
    url:'https://tianchi.aliyun.com/competition/entrance/532538/introduction',
    evidence:'https://tianchi.aliyun.com/competition/entrance/532538/introduction',
  },
  {
    id:'nebius-builder',
    title:'Nebius AI Builder Hackathon',
    currency:'USD',
    headline:50000,
    cash:50000,
    first:20000,
    credits:null,
    deadline:'2027-03-11T20:00:00Z',
    gate:'account-needed',
    chinaAccess:'excluded',
    verified:'2026-12-25',
    eligibility:'Age of majority and resident of listed eligible countries (includes Taiwan, Japan, South Korea, Singapore, US, most of EU; mainland China is NOT on the list).',
    prep:'Needs a Nebius account and runtime integration with Nebius AI Cloud or Nebius Token Factory. Builder Program credits ($25+$25) are subject to review (up to 2 business days).',
    rule:'Cash awards are $20,000 grand, $15,000 second, $10,000 third and $5,000 Best Use of NVIDIA. Best Use of Tavily ($5,000 Tavily credits) and Best Use of Composio (subscription and credits) are non-cash partner awards and are excluded from the $50,000 cash total.',
    nonCashNote:'Partner category awards of Tavily/Composio credits have no cash value and are not counted in the $50,000 cash pool.',
    url:'https://nebiusaibuilderhackathon.devpost.com/',
    evidence:'https://nebiusaibuilderhackathon.devpost.com/rules',
  },
  {
    id:'qwenpaw-dev',
    title:'QwenPaw Development Contest',
    currency:'CNY',
    headline:20000,
    cash:0,
    first:0,
    credits:20000,
    deadline:'2027-01-12T15:59:00Z',
    gate:'account-needed',
    chinaAccess:'eligible',
    verified:'2026-12-25',
    eligibility:'ModelScope account; solo quick entry allowed (up to 6 submissions per person).',
    prep:'Build QwenPaw plugins or Agent Cards using AgentScope Platform conventions.',
    rule:'Advertised ¥20,000 pool consists of AgentScope Platform Token credits rather than withdrawable cash payouts.',
    nonCashNote:'Excluded from verified cash totals: ¥20,000 is API/Token grant value, not RMB cash.',
    url:'https://modelscope.cn/active/AIHT2027',
    evidence:'https://modelscope.cn/active/AIHT2027',
  },
  {
    id:'forgehacks-dec',
    title:'ForgeHacks December 2026',
    currency:'USD',
    headline:33001,
    cash:93,
    first:93,
    credits:null,
    deadline:'2026-12-27T17:00:00Z',
    gate:'account-needed',
    chinaAccess:'verify',
    verified:'2026-12-25',
    eligibility:'Current students only (high school, undergraduate, graduate), age 13+, teams of 1 to 4.',
    prep:'Prototype can be built locally, but entrants must meet student status and list all team members. Prizes mostly depend on sponsor credit bundles.',
    rule:'Official overview prize footnotes state 1st Place cash portion is $93 and 2nd Place cash portion is $0. Rules page states most prizes are sponsor credits, memberships and licenses, not cash.',
    nonCashNote:'Roughly $32,900 of the advertised $33,001 headline is Momen/CodeCrafters and other credits or subscriptions valued assuming a 4-person team.',
    url:'https://forgehacks-december-2026.devpost.com/',
    evidence:'https://forgehacks-december-2026.devpost.com/rules',
  },
  {
    id:'zyrelyx-ai',
    title:'Zyrelyx Global AI Hackathon',
    currency:'USD',
    headline:15000,
    cash:0,
    first:0,
    credits:15000,
    deadline:'2026-12-31T15:15:00Z',
    gate:'account-needed',
    chinaAccess:'verify',
    verified:'2026-12-25',
    eligibility:'Students only, above age of majority in country of residence; companies/professional organizations excluded.',
    prep:'Individual or team up to 4. Rules state core application code, agent logic and prompts must be built during the Dec 1-31 submission window.',
    rule:'Although Devpost badge says "$15,000 in cash", overview prize footnotes state awards are allocated as enterprise infrastructure keys, API credits and active licenses, and the dollar figure is the procurement cost of those credits.',
    nonCashNote:'Prizes are Adaption Labs platform/API credits, not direct cash payouts to winners.',
    url:'https://zyrelyx-global-ai-hackathon.devpost.com/',
    evidence:'https://zyrelyx-global-ai-hackathon.devpost.com/',
  },
];

const scopes = new Set(['all','start-now','account-needed']);

function qualify(item, now) {
  return {
    ...item,
    deadlineOpen: now < Date.parse(item.deadline),
    cashMatchesHeadline: item.cash === item.headline,
    headlineGap: Math.max(0, item.headline - item.cash),
  };
}

function validateFilter({scope='all', openOnly=true, cashOnly=false, trapsOnly=false, chinaEligibleOnly=false}={}) {
  if (!scopes.has(scope) || typeof openOnly !== 'boolean' || typeof cashOnly !== 'boolean' || typeof trapsOnly !== 'boolean' || typeof chinaEligibleOnly !== 'boolean') {
    return {ok:false, reason:'Use scope all, start-now or account-needed and Boolean values for openOnly, cashOnly, trapsOnly and chinaEligibleOnly.'};
  }
  return {ok:true, filter:{scope, openOnly, cashOnly, trapsOnly, chinaEligibleOnly}};
}

export function listChallenges(input={}, now=Date.now()) {
  const checked = validateFilter(input);
  if (!checked.ok) return checked;
  const {scope, openOnly, cashOnly, trapsOnly, chinaEligibleOnly} = checked.filter;
  const matches = records
    .map(item=>qualify(item,now))
    .filter(item=>(
      (scope==='all'||scope===item.gate)
      && (!openOnly||item.deadlineOpen)
      && (!cashOnly||item.cash>0)
      && (!trapsOnly||!item.cashMatchesHeadline)
      && (!chinaEligibleOnly||item.chinaAccess==='eligible')
    ));
  matches.sort((a,b)=>Date.parse(a.deadline)-Date.parse(b.deadline));
  return {ok:true, snapshot:SNAPSHOT, challenges:matches};
}

export function summarizeLedger(input={}, now=Date.now()) {
  const listed = listChallenges(input, now);
  if (!listed.ok) return listed;
  const totalsByCurrency = {};
  let trapCount = 0;
  let creditOnlyCount = 0;
  let chinaExcludedCount = 0;
  let openCount = 0;
  for (const item of listed.challenges) {
    if (!totalsByCurrency[item.currency]) {
      totalsByCurrency[item.currency] = {headlineTotal:0, cashTotal:0, inflationGap:0, knownCreditsTotal:0, chinaEligibleCashTotal:0, count:0};
    }
    const bucket = totalsByCurrency[item.currency];
    bucket.headlineTotal += item.headline;
    bucket.cashTotal += item.cash;
    bucket.inflationGap += item.headlineGap;
    bucket.knownCreditsTotal += item.credits || 0;
    if (item.chinaAccess === 'eligible') bucket.chinaEligibleCashTotal += item.cash;
    bucket.count += 1;
    if (!item.cashMatchesHeadline) trapCount += 1;
    if (item.cash === 0 && item.headline > 0) creditOnlyCount += 1;
    if (item.chinaAccess === 'excluded') chinaExcludedCount += 1;
    if (item.deadlineOpen) openCount += 1;
  }
  return {
    ok:true,
    snapshot:SNAPSHOT,
    note:'Totals are strictly separated by currency and exclude unverified residency statuses from chinaEligibleCashTotal.',
    counts:{total:listed.challenges.length, open:openCount, trapCount, creditOnlyCount, chinaExcludedCount},
    totalsByCurrency,
  };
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
