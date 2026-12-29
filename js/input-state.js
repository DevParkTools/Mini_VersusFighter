'use strict';
const NCH=8;
const CSC=[1,0.9,0.8,0.7,0.6,0.5];
const DIFFS=[
{n:'쉬움',react:26,block:0.25,aa:0.35,chain:0.2,aggr:0.45},
{n:'보통',react:16,block:0.5,aa:0.55,chain:0.4,aggr:0.65},
{n:'어려움',react:8,block:0.78,aa:0.8,chain:0.65,aggr:0.85}
];

const keys={},tch={l:false,r:false,u:false,d:false},buf={p:0,k:0,s1:0,s2:0,t:0,u:0,d:0,w:0},buf2={p:0,k:0,s1:0,s2:0,t:0,u:0,d:0};
const KM1={KeyF:'p',KeyG:'k',KeyR:'s1',KeyT:'s2',KeyV:'t',KeyB:'u'},KM2={KeyJ:'p',KeyK:'k',KeyU:'s1',KeyI:'s2',KeyL:'t',KeyO:'u'};
const KMAP={KeyJ:'p',KeyZ:'p',KeyK:'k',KeyX:'k',KeyU:'s1',KeyC:'s1',KeyI:'s2',KeyV:'s2',KeyL:'t',KeyB:'t',KeyO:'u',KeyN:'u',KeyQ:'w',KeyE:'w'};
const press=n=>{if(VS)vsPress(n);else buf[n]=7;};
const NEUTRAL=Object.freeze({l:false,r:false,u:false,d:false,p:false,k:false,s1:false,s2:false,t:false,sup:false,dash:false,bstep:false});
const pit={l:false,r:false,u:false,d:false,p:false,k:false,s1:false,s2:false,t:false,sup:false,dash:false,bstep:false};
function playerIntent(){
const ar=!G.two;
pit.l=!!((ar&&keys.ArrowLeft)||keys.KeyA||tch.l);
pit.r=!!((ar&&keys.ArrowRight)||keys.KeyD||tch.r);
pit.u=!!((ar&&keys.ArrowUp)||keys.KeyW||tch.u);
pit.d=!!((ar&&keys.ArrowDown)||keys.KeyS||tch.d);
pit.p=buf.p>0;pit.k=buf.k>0;pit.s1=buf.s1>0;pit.s2=buf.s2>0;
pit.t=buf.t>0||(buf.p>=5&&buf.k>=5);
pit.sup=buf.u>0||(buf.s1>=5&&buf.s2>=5);
pit.dash=buf.d>0;
return pit;
}
const pit2={l:false,r:false,u:false,d:false,p:false,k:false,s1:false,s2:false,t:false,sup:false,dash:false,bstep:false};
function player2Intent(){
pit2.l=!!keys.ArrowLeft;pit2.r=!!keys.ArrowRight;pit2.u=!!keys.ArrowUp;pit2.d=!!keys.ArrowDown;
pit2.p=buf2.p>0;pit2.k=buf2.k>0;pit2.s1=buf2.s1>0;pit2.s2=buf2.s2>0;
pit2.t=buf2.t>0||(buf2.p>=5&&buf2.k>=5);
pit2.sup=buf2.u>0||(buf2.s1>=5&&buf2.s2>=5);
return pit2;
}
