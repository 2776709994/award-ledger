import {getChallenge,listChallenges,summarizeLedger} from '../ledger.js';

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
    description:'Read verified cash versus advertised headline prizes, currency (USD or CNY), credits, mainland China eligibility and account gates from public competition facts.',
    effect:'read',
    availability:'bridge',
    callerOrigins:['*'],
    inputSchema:filterSchema,
    execute:input=>listChallenges(input),
  });
  actions.register({
    name:'get_challenge',
    description:'Read one verified public competition record and its official rule evidence URL by ID.',
    effect:'read',
    availability:'bridge',
    callerOrigins:['*'],
    inputSchema:{type:'object',properties:{id:{type:'string'}},required:['id'],additionalProperties:false},
    execute:({id})=>getChallenge(id),
  });
  actions.register({
    name:'summarize_ledger',
    description:'Compute exact currency-separated totals for verified cash, advertised headlines, inflation gaps, credit-only traps and confirmed mainland-China-eligible cash.',
    effect:'read',
    availability:'bridge',
    callerOrigins:['*'],
    inputSchema:filterSchema,
    execute:input=>summarizeLedger(input),
  });
}
