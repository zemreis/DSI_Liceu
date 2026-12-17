import test from 'node:test';
import assert from 'node:assert/strict';
import {handle} from '../server/web-api.js';
import {randomUUID} from 'node:crypto';
import {thematicIslands,finalIsland} from '../server/content.js';
import {selected} from '../server/bank.js';
test('API online: autenticação, persistência partilhada e concorrência otimista',async()=>{
 const original=globalThis.fetch,env={...process.env};
 process.env.SUPABASE_URL='https://mock-db.invalid';process.env.SUPABASE_SERVICE_ROLE_KEY='mock';process.env.TEACHER_CODE='test-only';
 let row={id:1,version:0,document:{sessions:{}}};
 globalThis.fetch=async (url,options={})=>{const parsed=new URL(url);assert.equal(options.headers.Authorization,'Bearer mock');
 if(options.method==='PATCH'){const expected=Number(parsed.searchParams.get('version').slice(3));if(expected!==row.version)return Response.json([]);row={...row,...JSON.parse(options.body)};return Response.json([row]);}
 return Response.json([structuredClone(row)]);};
 const req=async(path,body,token)=>{const r=await handle(new Request('https://game.example/api/'+path,{method:body===undefined?'GET':'POST',headers:{...(token?{Authorization:'Bearer '+token}:{}),'Content-Type':'application/json'},body:body===undefined?undefined:JSON.stringify(body)}));return {status:r.status,data:await r.json()};};
 try{
 assert.equal((await req('create',{name:'Sem acesso',teacherCode:'errado'})).status,403);
 const h=(await req('create',{name:'Online',teacherCode:'test-only'})).data;
 const [a,b]=await Promise.all([req('join',{code:h.code,team:'Equipa',nickname:'Ana'}),req('join',{code:h.code,team:'Equipa',nickname:'Bruno'})]);
 assert.equal(a.status,200);assert.equal(b.status,200);
 await req('control',{action:'start'},h.token);
 assert.equal((await req('question?island=1',undefined,a.data.token)).status,403);
 const host=(await req('state',undefined,h.token)).data;assert.equal(host.teams[0].players.length,2);
 assert.equal((await req('state',undefined,b.data.token)).data.islandCodes,undefined);
 await req('intro',{},a.data.token);
  const team=Object.values(row.document.sessions[h.code].teams)[0];
  await req('unlock',{code:host.islandCodes[1]},a.data.token);
  const first=selected(team,thematicIslands[0])[0];
  const race=await Promise.all([a,b].map(player=>req('answer',{
    questionId:first.id,option:(first.correct+1)%3,attemptId:randomUUID()
  },player.data.token)));
  assert.deepEqual(race.map(r=>r.status).sort(),[200,403]);
  let turn=race.findIndex(r=>r.status===200);
  const solve=async q=>{
    const player=[a,b][turn++%2];
    const result=await req('answer',{questionId:q.id,option:q.correct,attemptId:randomUUID()},player.data.token);
    assert.equal(result.data.correct,true);
  };
  for(const i of thematicIslands){
    await req('unlock',{code:host.islandCodes[i.id]},b.data.token);
    for(const q of selected(team,i))await solve(q);
  }
 assert.equal((await req('question?island=12',undefined,b.data.token)).data.total,10);
  for(const q of finalIsland.questions)await solve(q);
 const state=(await req('state',undefined,h.token)).data;assert.equal(state.teams[0].finalBadge,true);assert.equal(state.teams[0].points,1600);
 }finally{globalThis.fetch=original;for(const k of ['SUPABASE_URL','SUPABASE_SERVICE_ROLE_KEY','TEACHER_CODE']){if(env[k]===undefined)delete process.env[k];else process.env[k]=env[k];}}
});
