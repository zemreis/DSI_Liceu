import test from 'node:test';
import assert from 'node:assert/strict';
import {buildHarbor,buildFortress,paintFortress} from '../public/island-models.js';
function el(tag,attrs={},children=[]){return {tag,attrs,children,setAttribute(k,v,w){this.attrs[w===undefined?k:k+':'+v]=w===undefined?v:w;}};}
const node=(p,t,a)=>{const n=el(t,a);p.children.push(n);return n;};
const shape=(p,t,pos,color,a)=>node(p,t,{position:pos,color,...a});
test('Fortaleza 3D tem onze sinais, portão e núcleo dinâmicos',()=>{
 const root=el('a-entity'),model=buildFortress(root,shape,node);
 assert.equal(model.beacons.length,11);assert.ok(model.g.children.length>60);
 paintFortress(model,{12:{unlocked:false},1:{completedAt:1}});
 assert.equal(model.gate.attrs.position,'0 .32 .64');assert.equal(model.beacons[0].attrs.color,'#70f7c5');assert.equal(model.beacons[1].attrs.color,'#657585');
 paintFortress(model,{12:{unlocked:true}});assert.equal(model.gate.attrs.position,'0 .84 .64');
});
test('Porto inicial tem geometria original com estruturas navegáveis',()=>{
 const root=el('a-entity'),model=buildHarbor(root,shape,node);assert.ok(model.children.length>20);
 assert.ok(model.children.some(c=>c.tag==='a-text'&&c.attrs.value==='START'));
});
