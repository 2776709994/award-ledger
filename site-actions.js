import {getChallenge,listChallenges,summarizeLedger} from './ledger.js';

const filterSchema = {
  type:'object',
  properties:{
    scope:{type:'string',enum:['all','start-now','account-needed']},
    openOnly:{type:'boolean'},
    cashOnly:{type:'boolean'},
    trapsOnly:{type:'boolean'},
    chinaEligibleOnly:{type:'boolean'},
  },
  additionalProperties:false,
};

export function registerActions(actions) {
  actions.register({
    name:'list_challenges',
    description:'Read organizer-verified challenge facts: verified cash versus advertised headline, currency (USD or CNY), non-cash credit notes, deadlines, mainland China eligibility status and account gates. Use before comparing opportunities or when an ID is unknown.',
    effect:'read',
    inputSchema:filterSchema,
    execute:input=>listChallenges(input),
  });
  actions.register({
    name:'get_challenge',
    description:'Read one verified challenge by an exact ID previously returned by list_challenges. Do not guess IDs; if unsure, call list_challenges first.',
    effect:'read',
    inputSchema:{type:'object',properties:{id:{type:'string'}},required:['id'],additionalProperties:false},
    execute:({id})=>getChallenge(id),
  });
  actions.register({
    name:'summarize_ledger',
    description:'Compute exact currency-separated totals for verified cash, advertised headlines, headline inflation gaps, credit-only traps and confirmed mainland-China-eligible cash under the given filters. Use this instead of summing entries manually.',
    effect:'read',
    inputSchema:filterSchema,
    execute:input=>summarizeLedger(input),
  });
}
