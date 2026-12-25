import {listChallenges} from './ledger.js';

const dates = new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Shanghai',dateStyle:'medium',timeStyle:'short'});
const dollars = new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0});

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

function renderCard(item) {
  const card=element('article');
  const top=element('div',null,'topline');
  top.append(element('p',`${dollars.format(item.cash)} verified cash pool`,'prize'),element('p',item.deadlineOpen?'Deadline open':'Deadline passed','status'));
  card.append(top,element('h3',item.title),element('p',`${dates.format(new Date(item.deadline))} Beijing time (UTC+8)`,'sub'));
  const meta=element('div','','badges');
  meta.append(element('span',`First prize ${dollars.format(item.first)} cash`,'badge'));
  if(!item.cashMatchesHeadline) meta.append(element('span',`Advertised ${dollars.format(item.headline)}`,'badge warn'));
  if(item.gate==='start-now') meta.append(element('span','Prototype without sponsor account','badge ok'));
  card.append(meta,element('p',item.prep));
  const details=element('details');
  details.append(element('summary','Eligibility, prize rules and official sources'));
  details.append(element('p',`Eligibility: ${item.eligibility}`,'meta'),element('p',item.rule),element('p',item.nonCashNote,'meta'));
  details.append(link('Organizer page',item.url),link('Official evidence',item.evidence));
  card.append(details);
  return card;
}

const scope=document.getElementById('scope');
const onlyOpen=document.getElementById('only-open');
const cashOnly=document.getElementById('cash-only');
function render() {
  const {challenges}=listChallenges({scope:scope.value,openOnly:onlyOpen.checked,cashOnly:cashOnly.checked});
  document.getElementById('result-count').textContent = `${challenges.length} ${challenges.length===1?'challenge':'challenges'} · rules checked 25 Dec 2026`;
  document.getElementById('cards').replaceChildren(...challenges.map(renderCard));
}
document.getElementById('filters').addEventListener('change',render);
render();
