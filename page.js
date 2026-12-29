import {SNAPSHOT,listChallenges,summarizeLedger} from './ledger.js';

const dates = new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Shanghai',dateStyle:'medium',timeStyle:'short'});
const formatters = {
  USD: new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0}),
  CNY: new Intl.NumberFormat('en-US',{style:'currency',currency:'CNY',maximumFractionDigits:0}),
};

function money(amount, currency='USD') {
  const fmt = formatters[currency] || formatters.USD;
  return fmt.format(amount).replace('CN¥','¥');
}

function element(tag,text,cls) {
  const node=document.createElement(tag);
  if(text) node.textContent=text;
  if(cls) node.className=cls;
  return node;
}

function link(text,href) {
  const node=element('a',text);
  node.href=href;
  node.rel='noopener';
  return node;
}

function currencySummary(totalsByCurrency, field) {
  const parts = Object.entries(totalsByCurrency)
    .filter(([,b])=>b.count>0)
    .map(([cur,b])=>money(b[field], cur));
  return parts.length ? parts.join(' + ') : '$0';
}

function renderSummary(summary) {
  const grid = document.getElementById('summary');
  if (!grid) return;
  const kpis = [
    ['Verified cash pool', currencySummary(summary.totalsByCurrency,'cashTotal'), 'Strictly separated by currency'],
    ['Headline inflation caught', currencySummary(summary.totalsByCurrency,'inflationGap'), `${summary.counts.trapCount} inflated · ${summary.counts.creditOnlyCount} credit-only`],
    ['Confirmed China-eligible', currencySummary(summary.totalsByCurrency,'chinaEligibleCashTotal'), `${summary.counts.chinaExcludedCount} excluded by rule whitelist`],
    ['Visible challenges', String(summary.counts.total), `${summary.counts.open} open · latest check ${SNAPSHOT}`],
  ];
  grid.replaceChildren(...kpis.map(([label,value,note])=>{
    const box = element('div',null,'kpi');
    box.append(element('p',label,'kpi-label'),element('p',value,'kpi-value'),element('p',note,'kpi-note'));
    return box;
  }));
}

function renderCard(item) {
  const card=element('article');
  const top=element('div',null,'topline');
  top.append(element('p',`${money(item.cash,item.currency)} verified cash pool`,'prize'),element('p',item.deadlineOpen?'Deadline open':'Deadline passed',item.deadlineOpen?'status':'status closed'));
  card.append(top,element('h3',item.title),element('p',`${dates.format(new Date(item.deadline))} Beijing time (UTC+8)${item.deadlineNote?' · hour est.':''}`,'sub'));
  const meta=element('div','','badges');
  meta.append(element('span',item.first===null?'First prize: see rules':`First prize ${money(item.first,item.currency)} cash`,'badge'));
  if(!item.cashMatchesHeadline) {
    const trapText = item.cash===0 ? `Credit-only trap: ${money(item.headline,item.currency)} badge` : `Headline trap: −${money(item.headlineGap,item.currency)} gap`;
    meta.append(element('span',trapText,'badge warn'));
  }
  if(item.chinaAccess==='excluded') meta.append(element('span','Excludes mainland China','badge danger'));
  if(item.chinaAccess==='eligible') meta.append(element('span','China-eligible verified','badge ok'));
  if(item.gate==='start-now') meta.append(element('span','Prototype without sponsor account','badge ok'));
  card.append(meta,element('p',item.prep));
  const details=element('details');
  details.append(element('summary','Eligibility, prize rules and official sources'));
  if(item.deadlineNote) details.append(element('p',item.deadlineNote,'meta'));
  details.append(element('p',`Eligibility (${item.chinaAccess}): ${item.eligibility}`,'meta'),element('p',item.rule),element('p',item.nonCashNote,'meta'),element('p',`Snapshot checked: ${item.verified}`,'meta'));
  details.append(link('Organizer page',item.url),link('Official evidence',item.evidence));
  card.append(details);
  return card;
}

const scope=document.getElementById('scope');
const onlyOpen=document.getElementById('only-open');
const cashOnly=document.getElementById('cash-only');
const trapsOnly=document.getElementById('traps-only');
const chinaOnly=document.getElementById('china-only');
function render() {
  const filter={scope:scope.value,openOnly:onlyOpen.checked,cashOnly:cashOnly.checked,trapsOnly:trapsOnly.checked,chinaEligibleOnly:chinaOnly.checked};
  const {challenges}=listChallenges(filter);
  const summary=summarizeLedger(filter);
  renderSummary(summary);
  document.getElementById('result-count').textContent = `${challenges.length} ${challenges.length===1?'challenge':'challenges'} shown · per-card check dates inside details`;
  document.getElementById('cards').replaceChildren(...challenges.map(renderCard));
}
document.getElementById('filters').addEventListener('change',render);
render();
