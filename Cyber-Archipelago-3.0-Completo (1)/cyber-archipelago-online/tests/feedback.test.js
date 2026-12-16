import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
test('Cada nova pergunta começa sem mensagem de erro da anterior',async()=>{
 const source=readFileSync(new URL('../public/app.js',import.meta.url),'utf8');
 const start=source.indexOf('async function nextQuestion(id)');
 const end=source.indexOf('function renderQuestion()',start);
 const dialog={open:true},body={innerHTML:''};
 const sandbox={feedback:'Resposta incorreta. Analisa as opções e tenta novamente.',activeIsland:1,lastQuestion:{id:'1-1'},$:s=>s==='#challenge'?dialog:body,api:async()=>({id:'1-2',number:2,total:3}),renderQuestion(){assert.equal(sandbox.feedback,'');assert.equal(sandbox.lastQuestion.id,'1-2');}};
 vm.createContext(sandbox);
 vm.runInContext(source.slice(start,end),sandbox);
 await sandbox.nextQuestion(1);
 assert.equal(sandbox.feedback,'');
});
