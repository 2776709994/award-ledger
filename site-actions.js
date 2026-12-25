import {getChallenge,listChallenges} from './ledger.js';

export function registerActions(actions) {
  actions.register({
    name:'list_challenges',
    description:'Read organizer-verified challenge facts: verified cash versus advertised headline, non-cash credit notes, deadlines and eligibility/account gates. Use before comparing opportunities.',
    effect:'read',
    inputSchema:{type:'object',properties:{scope:{type:'string',enum:['all','start-now','account-needed']},openOnly:{type:'boolean'},cashOnly:{type:'boolean'}},additionalProperties:false},
    execute:input=>listChallenges(input),
  });
  actions.register({
    name:'get_challenge',
    description:'Read one verified challenge and its organizer rule evidence URL by ID.',
    effect:'read',
    inputSchema:{type:'object',properties:{id:{type:'string'}},required:['id'],additionalProperties:false},
    execute:({id})=>getChallenge(id),
  });
}
