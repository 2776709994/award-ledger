import {getChallenge,listChallenges} from '../ledger.js';

export function registerActions(actions) {
  actions.register({
    name:'list_challenges',
    description:'Read verified cash versus advertised headline prizes, credits and eligibility gates from public competition facts.',
    effect:'read',
    availability:'bridge',
    callerOrigins:['*'],
    inputSchema:{type:'object',properties:{scope:{type:'string',enum:['all','start-now','account-needed']},openOnly:{type:'boolean'},cashOnly:{type:'boolean'}},additionalProperties:false},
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
}
