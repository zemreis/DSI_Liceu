// Modelos originais de geometria A-Frame; unidades locais em metros virtuais.
export function buildHarbor(parent,shape,node){
 const g=node(parent,'a-entity',{class:'harbor-model'});
 const part=(tag,pos,color,attrs={})=>shape(g,tag,pos,color,{...attrs,class:'selectable'});
 part('a-cylinder','0 -.22 0','#395765',{radius:.73,height:.42,'segments-radial':9});
 part('a-cylinder','0 .02 0','#639d8e',{radius:.76,height:.11,'segments-radial':9});
 // Pontão, boias, armazém, farol e torre de orientação.
 part('a-box','0 .04 .78','#b68d5e',{width:.55,height:.13,depth:.73});
 for(const x of [-.22,.22])for(const z of [.47,.82,1.08])part('a-cylinder',x+' .03 '+z,'#684d36',{radius:.035,height:.26});
 part('a-box','-.24 .25 -.12','#d4e5d7',{width:.47,height:.37,depth:.48});
 part('a-cone','-.24 .52 -.12','#2d7891',{radiusBottom:.37,radiusTop:0,height:.24,'segments-radial':4,rotation:'0 45 0'});
 part('a-cylinder','.35 .36 -.25','#d6e4e6',{radius:.14,height:.68});
 for(const y of [.23,.48])part('a-cylinder','.35 '+y+' -.25','#e97367',{radius:.145,height:.12});
 part('a-cylinder','.35 .74 -.25','#284f69',{radius:.19,height:.12});
 part('a-cylinder','.35 .85 -.25','#a4f8e3',{radius:.12,height:.14,material:'emissive: #4be6d6; emissiveIntensity: .65'});
 part('a-cone','.35 1 -.25','#2d5264',{radiusBottom:.19,radiusTop:0,height:.19});
 part('a-box','.24 .3 .31','#102e43',{width:.38,height:.23,depth:.05});
 node(g,'a-text',{value:'START',align:'center',color:'#afffe8',width:1.2,position:'.24 .3 .342'});
 part('a-cylinder','-.53 .16 .28','#705843',{radius:.035,height:.24});
 part('a-cone','-.53 .38 .28','#3a8169',{radiusBottom:.15,radiusTop:0,height:.33,'segments-radial':5});
 for(const x of [-.64,.64])part('a-sphere',x+' -.03 .65','#ffb76a',{radius:.08});
 return g;
}

export function buildFortress(parent,shape,node,{detail=false}={}){
 const g=node(parent,'a-entity',{class:'fortress-model'});
 const part=(tag,pos,color,attrs={})=>shape(g,tag,pos,color,{...attrs,class:'selectable'});
 // Camadas rochosas e plataforma octogonal.
 part('a-cylinder','0 -.28 0','#34435b',{radius:1.06,height:.46,'segments-radial':8});
 part('a-cone','0 -.52 0','#263246',{radiusBottom:.58,radiusTop:.98,height:.28,'segments-radial':8});
 part('a-cylinder','0 -.015 0','#526e6b',{radius:1.12,height:.16,'segments-radial':8});
 part('a-cylinder','0 .09 0','#233c50',{radius:.82,height:.1,'segments-radial':8});
 part('a-torus','0 .16 0','#5cb6b4',{radius:.79,radiusTubular:.018,rotation:'90 0 0',material:'emissive: #3ab4a8; emissiveIntensity: .3'});
 // Quatro torres, muralhas e ponte levadiça.
 for(const x of [-.62,.62])for(const z of [-.62,.62]){
  part('a-cylinder',x+' .36 '+z,'#344e64',{radius:.18,height:.65,'segments-radial':8});
  part('a-cylinder',x+' .72 '+z,'#b49052',{radius:.23,height:.12,'segments-radial':8});
  part('a-cylinder',x+' .82 '+z,'#30495e',{radius:.19,height:.13,'segments-radial':8});
  for(let n=0;n<4;n++){const a=n*Math.PI/2;part('a-box',(x+.16*Math.cos(a))+' .93 '+(z+.16*Math.sin(a)),'#d7bd75',{width:.09,height:.13,depth:.09});}
 }
 for(const x of [-.62,.62])part('a-box',x+' .33 0','#597085',{width:.13,height:.38,depth:1.17});
 part('a-box','0 .33 -.62','#597085',{width:1.1,height:.38,depth:.13});
 for(const x of [-.43,.43])part('a-box',x+' .33 .62','#597085',{width:.32,height:.38,depth:.13});
 for(const z of [-.62,.62])for(const x of [-.43,-.23,.23,.43])part('a-box',x+' .57 '+z,'#b9b783',{width:.1,height:.14,depth:.14});
 part('a-box','0 .04 1.07','#8d7447',{width:.37,height:.14,depth:.7});
 for(const x of [-.21,.21])part('a-box',x+' .13 1.07','#e2b965',{width:.045,height:.12,depth:.7});
 // Portão: muda de cor e abre consoante o progresso real da equipa.
 const gate=part('a-box','0 .32 .64','#795f4c',{width:.38,height:.49,depth:.1,id:detail?'detail-gate':'fortress-gate'});
 for(const x of [-.19,.19])part('a-cylinder',x+' .34 .66','#c5a15b',{radius:.035,height:.55});
 part('a-box','0 .59 .64','#d3b86f',{width:.45,height:.11,depth:.14});
 // Bastilha central com núcleo holográfico, sem representar software real.
 part('a-cylinder','0 .38 0','#1b334d',{radius:.35,height:.65,'segments-radial':8});
 part('a-cylinder','0 .73 0','#c19c4f',{radius:.43,height:.1,'segments-radial':8});
 part('a-cylinder','0 .94 0','#304c62',{radius:.27,height:.36,'segments-radial':8});
 part('a-cone','0 1.22 0','#c4a263',{radiusBottom:.34,radiusTop:.13,height:.21,'segments-radial':8});
 part('a-octahedron','0 1.58 0','#ffc960',{radius:.22,id:detail?'detail-core':'fortress-core',material:'emissive: #d29d39; emissiveIntensity: .4',animation:'property: rotation; to: 0 360 0; dur: 8500; loop: true; easing: linear'});
 part('a-torus','0 1.57 0','#ffd57e',{radius:.33,radiusTubular:.018,rotation:'90 0 0',material:'emissive: #d79e31; emissiveIntensity: .45'});
 // Onze sinais periféricos correspondem aos onze badges temáticos.
 const beacons=[];
 for(let n=0;n<11;n++){const a=n*Math.PI*2/11,x=.96*Math.cos(a),z=.96*Math.sin(a);
  part('a-cylinder',x+' .11 '+z,'#253b4c',{radius:.048,height:.20});
  beacons.push(part('a-sphere',x+' .24 '+z,'#657585',{radius:.057,id:(detail?'detail':'fortress')+'-beacon-'+(n+1)}));
 }
 return {g,gate,beacons};
}

export function paintFortress(model,progress){
 if(!model)return;
 const unlocked=!!progress?.[12]?.unlocked;
 model.gate.setAttribute('position',unlocked?'0 .84 .64':'0 .32 .64');
 model.gate.setAttribute('color',unlocked?'#8de6bd':'#795f4c');
 model.beacons.forEach((b,n)=>{const lit=!!progress?.[n+1]?.completedAt;b.setAttribute('color',lit?'#70f7c5':'#657585');b.setAttribute('material','emissive',lit?'#38dc9e':'#101926');b.setAttribute('material','emissiveIntensity',lit?.8:.1);});
}
