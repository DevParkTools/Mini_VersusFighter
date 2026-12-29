'use strict';
const DUMMY=['컴퓨터','서기','앉기','서서 방어','앉아 방어','점프'];
const tit={l:false,r:false,u:false,d:false,p:false,k:false,s1:false,s2:false,t:false,sup:false,dash:false,bstep:false};
function dummyIntent(f,o){
if(G.tut)return tutDummy(f,o);
if(dummyMode===0)return aiIntent(f,o);
const it=tit;
it.l=it.r=it.u=it.d=it.p=it.k=it.s1=it.s2=it.t=it.sup=it.dash=it.bstep=false;
if(dummyMode===2||dummyMode===4)it.d=true;
if(dummyMode===3||dummyMode===4){if(o.x>f.x)it.l=true;else it.r=true;}
if(dummyMode===5&&ACT[f.state]&&G.pt%80===0)it.u=true;
return it;
}
function aiIntent(f,o){
const D=DIFFS[aiLv],ai=f.ai,it=ai.it,c=f.ch.moves;
it.l=it.r=it.u=it.d=it.p=it.k=it.s1=it.s2=it.t=it.sup=it.dash=it.bstep=false;
const dx=o.x-f.x,d=Math.abs(dx),sg=dx>=0?1:-1;
if(ai.cd>0)ai.cd--;
if(f.rage&&ai.cd>0&&(tick&1))ai.cd--;
if(f.state==='grabbed'){if(f.t<=7&&Math.random()<0.05+aiLv*0.06)it.t=true;return it;}
if(o.state==='atk'&&o.move){
if(!ai.seen){ai.seen=true;ai.rt=D.react+((Math.random()*6)|0);ai.will=Math.random()<D.block;ai.low=o.move.type==='low';}
if(ai.rt>0){
ai.rt--;
if(ai.rt===0&&ai.will){
const reach=o.move.box?o.move.box[0]+o.move.box[2]+(o.move.mvx?160:0)+40:0;
if(d<reach){ai.block=24;ai.crouch=ai.low;}
}
}
}else ai.seen=false;
for(let i=0;i<G.projs.length;i++){
const p=G.projs[i];
if(p.owner===o&&Math.abs(p.x-f.x)<280&&ai.block<=0&&Math.random()<D.block*0.07){ai.block=30;ai.crouch=p.m.type==='low';}
}
if(f.state!=='atk')ai.canceled=false;
if(ai.block>0){
ai.block--;
if(sg>0)it.l=true;else it.r=true;
it.d=ai.crouch;
return it;
}
if(f.state==='atk'){
if(f.move&&f.hitConfirm&&!ai.canceled&&f.h>0&&f.move.launch&&Math.random()<D.chain*0.4){ai.canceled=true;if(Math.random()<0.5)it.k=true;else it.p=true;return it;}
if(f.move&&f.hitConfirm&&!ai.canceled&&!f.move.air&&!f.move.launch&&o.state==='knock'&&o.h>0&&Math.random()<D.chain*0.3){ai.canceled=true;it.u=true;return it;}
if(f.hitConfirm&&!ai.canceled&&Math.random()<D.chain*0.15){
ai.canceled=true;
const q=Math.random();
if(q<0.3)it.k=true;
else if(c.s2.launch||c.s2.close){if(d<150)it.s2=true;else it.s1=true;}
else{if(d<220)it.s1=true;else it.s2=true;}
}
return it;
}
if(f.state==='jump'){
if(!f.airUsed&&Math.random()<(o.state==='knock'&&o.h>0?0.4:0.1)){if(Math.random()<0.5)it.k=true;else it.p=true;}
return it;
}
if(!ACT[f.state])return it;
if(ai.mvT>0){
ai.mvT--;
const w=ai.mv>0?sg:-sg;
if(w>0)it.r=true;else if(w<0)it.l=true;
}
if(ai.cd<=0){
const r=Math.random(),pa=ownProj(f);
if(f.sp>=100&&Math.random()<0.4*D.aggr&&(c.sup.proj?(d>140&&d<650):d<320)){
it.sup=true;ai.cd=60;
}else if(o.h>30&&d<220&&Math.random()<D.aa){
if(c.s2.launch)it.s2=true;else it.k=true;
ai.cd=30;
}else if(d>500){
if(!pa&&c.s1.proj&&r<0.4){it.s1=true;ai.cd=45;}
else if(!pa&&c.s2.proj&&r<0.4){it.s2=true;ai.cd=45;}
else if(r<0.2){it.u=true;ai.mv=1;ai.mvT=25;ai.cd=40;if(sg>0)it.r=true;else it.l=true;}
else if(r<0.45){it.dash=true;ai.cd=30;}
else{ai.mv=1;ai.mvT=20+((Math.random()*15)|0);ai.cd=10;}
}else if(d>240){
if(r<0.25&&ai.dm&&d<340){it[ai.dm]=true;ai.cd=40;}
else if(r<0.2&&!pa&&c.s1.proj){it.s1=true;ai.cd=45;}
else if(r<0.3&&!pa&&c.s2.proj){it.s2=true;ai.cd=45;}
else if(r<0.38){it.u=true;ai.mv=1;ai.mvT=20;ai.cd=45;if(sg>0)it.r=true;else it.l=true;}
else if(r<0.5){ai.mv=-1;ai.mvT=10;ai.cd=14;}
else{ai.mv=1;ai.mvT=16;ai.cd=8;}
}else if(d>130){
if(r<D.aggr*0.4){it.k=true;it.d=Math.random()<0.3;ai.cd=24;}
else if(r<0.6){ai.mv=1;ai.mvT=10;ai.cd=6;}
else if(r<0.72){ai.mv=-1;ai.mvT=14;ai.cd=16;}
else ai.cd=10;
}else{
if(d<80&&(o.state==='block'||(ACT[o.state]&&o.holdBack))&&Math.random()<0.35*D.aggr){it.t=true;ai.cd=30;}
else if(r<D.aggr){
const q=Math.random();
if(q<0.3){it.p=true;}
else if(q<0.5){it.p=true;it.d=true;}
else if(q<0.7){it.k=true;}
else if(q<0.84){it.k=true;it.d=true;}
else if(c.s2.launch||c.s2.close)it.s2=true;
else it.s1=true;
ai.cd=14+((Math.random()*14)|0);
}else if(r<0.72){ai.mv=-1;ai.mvT=14;ai.cd=14;}
else if(r<0.82){it.bstep=true;ai.cd=34;}
else{ai.block=18;ai.crouch=Math.random()<0.5;ai.cd=10;}
}
}
return it;
}

function rndCh(ex){let c;do{c=(Math.random()*NCH)|0;}while(ex.indexOf(c)>=0);return c;}
function cpuPick(){
if(mode==='train')return dummyCi;
if(mode==='tut')return sel===0?1:0;
return rndCh([sel]);
}
