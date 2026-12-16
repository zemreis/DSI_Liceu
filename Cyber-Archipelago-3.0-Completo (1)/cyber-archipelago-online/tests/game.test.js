import test from 'node:test';
import assert from 'node:assert/strict';
import {randomUUID} from 'node:crypto';
import {createGame} from '../server/game.js';
import {islands,thematicIslands,finalIsland,questionBank,questionSetForSession} from '../server/content.js';
function setup(){const g=createGame(),h=g.create('Aula'),a=g.join(h.code,'Equipa A','Ana'),b=g.join(h.code,'Equipa A','Bruno'),c=g.join(h.code,'Equipa B','Carla');g.change(h.token,'start');for(const p of [a,c]){g.introduce(p.token);for(const code of Object.values(g.state(h.token).islandCodes))g.unlock(p.token,code);}return {g,h,a,b,c};}
test('catálogo: 11 ilhas, 33 perguntas e insígnias únicas',()=>{assert.equal(thematicIslands.length,11);assert.equal(islands.flatMap(i=>i.questions).length,43);assert.equal(finalIsland.questions.length,10);assert.equal(new Set(islands.map(i=>i.badge)).size,12);});
test('equipa sincronizada, resposta errada, idempotência e conquista única',()=>{const {g,h,a,b,c}=setup(),i={...islands[0],questions:questionSetForSession(g.auth(h.token).s,1)},q=i.questions[0];const fail=g.answer(a.token,{questionId:q.id,option:(q.correct+1)%3,attemptId:randomUUID()});assert.equal(fail.correct,false);const req={questionId:q.id,option:q.correct,attemptId:randomUUID()};assert.equal(g.answer(a.token,req).correct,true);assert.equal(g.answer(a.token,req).duplicate,true);assert.equal(g.question(b.token,i.id).id,i.questions[1].id);assert.equal(g.state(c.token).team.completed,0);for(const q of i.questions.slice(1))g.answer(b.token,{questionId:q.id,option:q.correct,attemptId:randomUUID()});const t=g.state(a.token).team;assert.equal(t.completed,1);assert.equal(t.points,100);assert.equal(t.attempts,4);assert.equal(t.accuracy,75);assert.equal(g.state(h.token).teams[0].completed,1);assert.equal(g.answer(a.token,{...req,attemptId:randomUUID()}).stale,true);});
test('autorização, estado da sala e ausência de respostas na API',()=>{const g=createGame(),h=g.create('Aula'),a=g.join(h.code,'A','Ana');assert.throws(()=>g.question(a.token,1),/ativa/);assert.throws(()=>g.change(a.token,'start'),/reservada/);g.change(h.token,'start');assert.throws(()=>g.question(a.token,1),/Porto/);assert.throws(()=>g.unlock(a.token,g.state(h.token).islandCodes[1]),/Porto/);g.introduce(a.token);assert.throws(()=>g.question(a.token,1),/bloqueada/);g.unlock(a.token,g.state(h.token).islandCodes[1]);const q=g.question(a.token,1);assert.equal('correct' in q,false);assert.equal(JSON.stringify(g.state(a.token)).includes('hostToken'),false);assert.throws(()=>g.join(h.code,'Nova','Bruno'),/existente/);assert.throws(()=>g.answer(h.token,{questionId:q.id}),/jogadores/);g.change(h.token,'finish');assert.throws(()=>g.question(a.token,1),/ativa/);});
test('final de jogo, tempo final e ranking',()=>{const {g,h,a}=setup();for(const i of islands)for(const q of questionSetForSession(g.auth(h.token).s,i.id))g.answer(a.token,{questionId:q.id,option:q.correct,attemptId:randomUUID()});const t=g.state(a.token).team;assert.equal(t.completed,11);assert.equal(t.points,1600);assert.equal(t.correct,43);assert.equal(t.finalBadge,true);assert.ok(t.finishedAt);assert.equal(g.state(h.token).teams[0].id,t.id);});
test('demo e reconstrução de estado persistido',()=>{const g=createGame(),d=g.demo(),copy=createGame(JSON.parse(JSON.stringify(g.db)));assert.equal(copy.state(d.token).session.status,'active');assert.equal(d.hostToken,undefined);});

test('Fortaleza bloqueada até às 11 ilhas',()=>{const {g,h,a}=setup();assert.throws(()=>g.question(a.token,12),/bloqueada/);for(const i of thematicIslands)for(const q of questionSetForSession(g.auth(h.token).s,i.id))g.answer(a.token,{questionId:q.id,option:q.correct,attemptId:randomUUID()});assert.equal(g.state(a.token).team.finishedAt,null);assert.equal(g.state(a.token).team.progress[12].unlocked,true);assert.equal(g.question(a.token,12).total,10);});

test('Banco privado: 152 questões, níveis, IDs únicos, explicações e opções válidas',()=>{
 assert.equal(questionBank.length,152);assert.equal(new Set(questionBank.map(q=>q.id)).size,152);
 for(let id=1;id<=12;id++){const list=questionBank.filter(q=>q.islandId===id);assert.equal(list.length,id===12?20:12);assert.ok(list.every(q=>q.text&&q.explanation&&q.options.length>=2&&q.correct>=0&&q.correct<q.options.length));}
});
test('Seleção por sessão, justa entre equipas e estável após reconstrução',()=>{
 const {g,h,a,b,c}=setup(),session=g.auth(h.token).s;
 for(let id=1;id<=12;id++){const q=questionSetForSession(session,id);assert.equal(q.length,id===12?10:3);assert.equal(new Set(q.map(x=>x.id)).size,q.length);}
 assert.equal(g.question(a.token,1).id,g.question(c.token,1).id);
 const restored=createGame(JSON.parse(JSON.stringify(g.db)));assert.equal(restored.question(b.token,1).id,g.question(a.token,1).id);
 assert.equal(JSON.stringify(g.state(h.token)).includes('questionSets'),false);
});
test('Sessões anteriores continuam com perguntas originais',()=>{const {g,h,a}=setup();delete g.auth(h.token).s.questionSets;assert.equal(g.question(a.token,1).id,'1-1');});
