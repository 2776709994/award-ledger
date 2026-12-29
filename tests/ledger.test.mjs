import assert from 'node:assert/strict';
import {test} from 'node:test';
import {SNAPSHOT,getChallenge,listChallenges,summarizeLedger} from '../ledger.js';
import {registerActions} from '../site-actions.js';
import {registerActions as registerBridgeActions} from '../bridge/bridge-actions.js';

const onDec25=Date.parse('2026-12-25T12:00:00Z');
const onDec29=Date.parse('2026-12-29T04:30:00Z');

test('all records follow strict schema and currency honesty',()=>{
  assert.equal(SNAPSHOT,'2026-12-29');
  const {challenges}=listChallenges({openOnly:false},onDec29);
  assert.equal(challenges.length,16);
  const ids=new Set();
  for(const item of challenges){
    assert.equal(ids.has(item.id),false,`duplicate id: ${item.id}`);
    ids.add(item.id);
    assert.ok(['USD','CNY'].includes(item.currency));
    assert.ok(['eligible','excluded','verify'].includes(item.chinaAccess));
    assert.ok(item.cash>=0 && item.headline>=item.cash);
    assert.equal(item.headlineGap,item.headline-item.cash);
    assert.ok(item.url.startsWith('https://') && item.evidence.startsWith('https://'));
    assert.ok(Number.isFinite(Date.parse(item.deadline)));
  }
});

test('lists open challenges by UTC cutoff and keeps start gates separate',()=>{
  assert.deepEqual(listChallenges({scope:'start-now'},onDec25).challenges.map(item=>item.id),['open-agentic-web','cloud9-jetbrains']);
  assert.equal(listChallenges({cashOnly:true},onDec29).challenges.some(item=>item.id==='zyrelyx-ai'),false);
  assert.equal(listChallenges({cashOnly:true},onDec29).challenges.some(item=>item.id==='qwenpaw-dev'),false);
  assert.equal(listChallenges({},onDec29).challenges.some(item=>item.id==='forgehacks-dec'),false);
  assert.equal(listChallenges({trapsOnly:true,openOnly:false},onDec29).challenges.map(item=>item.id).sort().join(','),'forgehacks-dec,qwenpaw-dev,zyrelyx-ai');
  assert.deepEqual(listChallenges({chinaEligibleOnly:true},onDec29).challenges.map(item=>item.id),['ple-agent-harness','qwenpaw-dev','cloud9-jetbrains','twilio-voice','tianchi-png2svg','tianchi-cad2bim']);
});

test('documented UTC cutoff closes at the exact instant',()=>{
  const cutoff=Date.parse('2026-12-27T17:00:00Z');
  assert.equal(getChallenge('forgehacks-dec',cutoff-1).challenge.deadlineOpen,true);
  assert.equal(getChallenge('forgehacks-dec',cutoff).challenge.deadlineOpen,false);
  assert.equal(listChallenges({},cutoff).challenges.some(item=>item.id==='forgehacks-dec'),false);
  assert.equal(listChallenges({openOnly:false},cutoff).challenges.some(item=>item.id==='forgehacks-dec'),true);
});

test('distinguishes verified cash from inflated credit-based headlines across USD and CNY',()=>{
  const forge=getChallenge('forgehacks-dec',onDec25).challenge;
  assert.equal(forge.headline,33001);
  assert.equal(forge.cash,93);
  assert.equal(forge.first,93);
  assert.equal(forge.headlineGap,32908);
  const zy=getChallenge('zyrelyx-ai',onDec25).challenge;
  assert.equal(zy.cash,0);
  assert.equal(zy.credits,15000);
  const qp=getChallenge('qwenpaw-dev',onDec29).challenge;
  assert.equal(qp.currency,'CNY');
  assert.equal(qp.cash,0);
  assert.equal(qp.credits,20000);
  const santa=getChallenge('kaggle-santa-2026',onDec29).challenge;
  assert.equal(santa.first,null);
  const ple=getChallenge('ple-agent-harness',onDec29).challenge;
  assert.equal(ple.cash,400000);
  assert.equal(ple.first,250000);
});

test('summarizeLedger separates USD and CNY totals accurately',()=>{
  const summary=summarizeLedger({openOnly:false},onDec29);
  assert.equal(summary.ok,true);
  assert.equal(summary.counts.total,16);
  assert.equal(summary.counts.trapCount,3);
  assert.equal(summary.counts.creditOnlyCount,2);
  assert.equal(summary.counts.chinaExcludedCount,2);
  assert.equal(summary.totalsByCurrency.USD.headlineTotal,701001);
  assert.equal(summary.totalsByCurrency.USD.cashTotal,653093);
  assert.equal(summary.totalsByCurrency.USD.inflationGap,47908);
  assert.equal(summary.totalsByCurrency.USD.chinaEligibleCashTotal,455000);
  assert.equal(summary.totalsByCurrency.CNY.headlineTotal,120000);
  assert.equal(summary.totalsByCurrency.CNY.cashTotal,100000);
  assert.equal(summary.totalsByCurrency.CNY.inflationGap,20000);
  assert.equal(summary.totalsByCurrency.CNY.chinaEligibleCashTotal,100000);
});

test('published site actions expose three read tools and reject invalid input',()=>{
  const registered=[];
  registerActions({register:action=>registered.push(action)});
  assert.deepEqual(registered.map(action=>action.name),['list_challenges','get_challenge','summarize_ledger']);
  assert.deepEqual(registered.map(action=>action.effect),['read','read','read']);
  assert.equal(registered[0].execute({scope:'outside'}).ok,false);
  assert.equal(registered[0].execute({openOnly:false,trapsOnly:'yes'}).ok,false);
  assert.equal(registered[0].execute({openOnly:false}).challenges.length,16);
  assert.equal(registered[1].execute({id:'unknown'}).ok,false);
  assert.equal(registered[1].execute({id:'pico-space'}).challenge.cash,66000);
  assert.equal(registered[1].execute({id:'forgehacks-december-2026'}).challenge.id,'forgehacks-dec');
  assert.equal(registered[2].execute({openOnly:false,chinaEligibleOnly:'yes'}).ok,false);
  assert.equal(registered[2].execute({openOnly:false}).totalsByCurrency.CNY.cashTotal,100000);
});

test('cross-site bridge exposes the same three read actions openly',()=>{
  const registered=[];
  registerBridgeActions({register:action=>registered.push(action)});
  assert.deepEqual(registered.map(action=>action.name),['list_challenges','get_challenge','summarize_ledger']);
  assert.deepEqual(registered.map(action=>action.effect),['read','read','read']);
  assert.deepEqual(registered.map(action=>action.availability),['bridge','bridge','bridge']);
  assert.equal(registered[2].execute({openOnly:false}).counts.total,16);
});
