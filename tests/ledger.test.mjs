import assert from 'node:assert/strict';
import {test} from 'node:test';
import {getChallenge,listChallenges} from '../ledger.js';
import {registerActions} from '../site-actions.js';

const onDec25=Date.parse('2026-12-25T12:00:00Z');

test('lists open challenges by UTC cutoff and keeps start gates separate',()=>{
  assert.deepEqual(listChallenges({},onDec25).challenges.map(item=>item.id),['forgehacks-dec','zyrelyx-ai','open-agentic-web','cloud9-jetbrains','twilio-voice','pico-space','nebius-builder']);
  assert.deepEqual(listChallenges({scope:'start-now'},onDec25).challenges.map(item=>item.id),['open-agentic-web','cloud9-jetbrains']);
  assert.equal(listChallenges({cashOnly:true},onDec25).challenges.some(item=>item.id==='zyrelyx-ai'),false);
});

test('documented UTC cutoff closes at the exact instant',()=>{
  const cutoff=Date.parse('2026-12-27T17:00:00Z');
  assert.equal(getChallenge('forgehacks-dec',cutoff-1).challenge.deadlineOpen,true);
  assert.equal(getChallenge('forgehacks-dec',cutoff).challenge.deadlineOpen,false);
  assert.equal(listChallenges({},cutoff).challenges.some(item=>item.id==='forgehacks-dec'),false);
  assert.equal(listChallenges({openOnly:false},cutoff).challenges.some(item=>item.id==='forgehacks-dec'),true);
});

test('distinguishes verified cash from inflated credit-based headlines',()=>{
  const forge=getChallenge('forgehacks-dec',onDec25).challenge;
  assert.equal(forge.headline,33001);
  assert.equal(forge.cash,93);
  assert.equal(forge.first,93);
  assert.equal(forge.cashMatchesHeadline,false);
  const zy=getChallenge('zyrelyx-ai',onDec25).challenge;
  assert.equal(zy.cash,0);
  assert.equal(zy.credits,15000);
  const cog=getChallenge('open-agentic-web',onDec25).challenge;
  assert.equal(cog.cash,10000);
  assert.equal(cog.first,5000);
  assert.equal(cog.credits,2750);
});

test('published site actions expose reads and reject invalid input',()=>{
  const registered=[];
  registerActions({register:action=>registered.push(action)});
  assert.deepEqual(registered.map(action=>action.effect),['read','read']);
  assert.equal(registered[0].execute({scope:'outside'}).ok,false);
  assert.equal(registered[0].execute({openOnly:false,cashOnly:'yes'}).ok,false);
  assert.equal(registered[0].execute({openOnly:false}).challenges.length,7);
  assert.equal(registered[1].execute({id:'unknown'}).ok,false);
  assert.equal(registered[1].execute({id:'pico-space'}).challenge.cash,66000);
  assert.equal(registered[1].execute({id:'forgehacks-december-2026'}).challenge.id,'forgehacks-dec');
});
