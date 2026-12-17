import test from 'node:test';
import assert from 'node:assert/strict';
import {randomUUID} from 'node:crypto';
import {createGame} from '../server/game.js';
import {islands,thematicIslands,finalIsland} from '../server/content.js';
import {bank,selected,levels} from '../server/bank.js';
function setup(){const g=createGame(),h=g.create('Aula'),a=g.join(h.code,'Equipa A','Ana'),b=g.join(h.code,'Equipa A','Bruno'),c=g.join(h.code,'Equipa B','Carla');g.change(h.token,'start');for(const p of [a,c]){g.introduce(p.token);for(const code of Object.values(g.state(h.token).islandCodes))g.unlock(p.token,code);}return {g,h,a,b,c};}
test('catálogo: 11 ilhas, 33 perguntas e insígnias únicas',()=>{assert.equal(thematicIslands.length,11);assert.equal(islands.flatMap(i=>i.questions).length,43);assert.equal(finalIsland.questions.length,10);assert.equal(new Set(islands.map(i=>i.badge)).size,12);});
const request=q=>({questionId:q.id,option:q.correct,attemptId:randomUUID()});
test('220 perguntas, três níveis, sorteio partilhado e persistente',()=>{
  const {g,a,b}=setup();
  const copy=createGame(JSON.parse(JSON.stringify(g.db)));
  assert.deepEqual(levels,['Fácil','Médio','Difícil']);
  const texts=new Set();
  for(const i of thematicIslands){
    assert.deepEqual(bank[i.id].map(pool=>pool.length),[7,7,6]);
    for(const q of bank[i.id].flat()){
      texts.add(q.text);
      assert.equal(q.options.length,3);
      assert.equal(new Set(q.options).size,3);
    }
    const questions=selected(g.auth(a.token).t,i);
    assert.deepEqual(questions.map(q=>q.difficulty),levels);
    assert.deepEqual(g.question(a.token,i.id),copy.question(b.token,i.id));
    const other=bank[i.id][0].find(q=>q.id!==questions[0].id);
    assert.throws(()=>g.answer(a.token,{...request(questions[0]),questionId:other.id}),/inválida/);
  }
  assert.equal(texts.size,220);
  assert.equal('draw' in g.state(a.token).team,false);
});
test('reserva após erro, repetição, idempotência e rotação entre ilhas',()=>{
  const {g,h,a,b,c}=setup();
  const [first,second,third]=selected(g.auth(a.token).t,islands[0]);
  const wrong={...request(first),option:(first.correct+1)%3};
  assert.equal(g.answer(a.token,wrong).correct,false);
  assert.deepEqual(g.state(b.token).team.progress[1].responders,['Ana']);
  assert.throws(()=>g.answer(b.token,request(first)),/atribuída/);
  const copy=createGame(structuredClone(g.db));
  assert.throws(()=>copy.answer(b.token,request(first)),/atribuída/);
  const req=request(first);
  assert.equal(g.answer(a.token,req).correct,true);
  assert.equal(g.answer(a.token,req).duplicate,true);
  assert.equal(g.question(b.token,1).difficulty,'Médio');
  assert.throws(()=>g.answer(a.token,request(second)),/Aguarda/);
  assert.throws(()=>g.answer(a.token,request(selected(g.auth(a.token).t,islands[1])[0])),/Aguarda/);
  assert.equal(g.state(c.token).team.completed,0);
  g.answer(b.token,request(second));
  assert.equal(g.question(a.token,1).difficulty,'Difícil');
  g.answer(a.token,request(third));
  const t=g.state(a.token).team;
  assert.deepEqual(t.progress[2].responders,['Bruno']);
  assert.equal(t.completed,1);assert.equal(t.points,100);assert.equal(t.attempts,4);
  assert.equal(t.accuracy,75);assert.equal(g.state(h.token).teams[0].completed,1);
  assert.equal(g.answer(a.token,request(first)).stale,true);
});
test('quatro jogadores: a ronda continua na ilha seguinte',()=>{
  const {g,h,a,b}=setup();
  const d=g.join(h.code,'Equipa A','Diana'),e=g.join(h.code,'Equipa A','Eva');
  const team=g.auth(a.token).t;
  selected(team,islands[0]).forEach((q,n)=>g.answer([a,b,d][n].token,request(q)));
  assert.deepEqual(g.state(a.token).team.progress[2].responders,['Eva']);
  g.answer(e.token,request(selected(team,islands[1])[0]));
  assert.equal(g.state(a.token).team.progress[2].responders.length,4);
});
test('autorização, estado da sala e ausência de respostas na API',()=>{const g=createGame(),h=g.create('Aula'),a=g.join(h.code,'A','Ana');assert.throws(()=>g.question(a.token,1),/ativa/);assert.throws(()=>g.change(a.token,'start'),/reservada/);g.change(h.token,'start');assert.throws(()=>g.question(a.token,1),/bloqueada/);assert.throws(()=>g.unlock(a.token,g.state(h.token).islandCodes[1]),/Porto/);g.introduce(a.token);g.unlock(a.token,g.state(h.token).islandCodes[1]);const q=g.question(a.token,1);assert.equal('correct' in q,false);assert.equal(JSON.stringify(g.state(a.token)).includes('hostToken'),false);assert.throws(()=>g.join(h.code,'Nova','Bruno'),/existente/);assert.throws(()=>g.answer(h.token,{questionId:q.id}),/jogadores/);g.change(h.token,'finish');assert.throws(()=>g.question(a.token,1),/ativa/);});
test('final de jogo, tempo final e ranking',()=>{const {g,h,a,b}=setup();let n=0;for(const i of islands)for(const q of selected(g.auth(a.token).t,i))g.answer([a,b][n++%2].token,request(q));const t=g.state(a.token).team;assert.equal(t.completed,11);assert.equal(t.points,1600);assert.equal(t.correct,43);assert.equal(t.finalBadge,true);assert.ok(t.finishedAt);assert.equal(g.state(h.token).teams[0].id,t.id);});
test('demo e reconstrução de estado persistido',()=>{const g=createGame(),d=g.demo(),copy=createGame(JSON.parse(JSON.stringify(g.db)));assert.equal(copy.state(d.token).session.status,'active');assert.equal(d.hostToken,undefined);});

test('jogador individual pode concluir as 11 ilhas e abrir a Fortaleza',()=>{const {g,c}=setup();assert.throws(()=>g.question(c.token,12),/bloqueada/);for(const i of thematicIslands)for(const q of selected(g.auth(c.token).t,i))g.answer(c.token,request(q));assert.equal(g.state(c.token).team.finishedAt,null);assert.equal(g.state(c.token).team.progress[12].unlocked,true);assert.equal(g.question(c.token,12).total,10);});
