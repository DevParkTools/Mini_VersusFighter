'use strict';
function mkF(ci,human){
const ch=CHARS[ci];
return {ch,ci,human,x:0,h:0,vh:0,vx:0,kbv:0,face:1,hp:ch.hp,max:ch.hp,disp:1,state:'idle',t:0,move:null,hitDone:false,hitConfirm:false,stun:0,inv:0,crouchBlock:false,crouchHit:false,holdBack:false,holdDown:false,comboIn:0,airUsed:false,lrec:4,used:null,pb:null,sp:0,tapF:0,tapB:0,pF:false,pB:false,dashReq:false,backReq:false,grabber:null,grabbed:null,
ai:{dm:dmKey(ch),it:{l:false,r:false,u:false,d:false,p:false,k:false,s1:false,s2:false,t:false,sup:false,dash:false,bstep:false},cd:20,block:0,crouch:false,mv:0,mvT:0,seen:false,rt:0,will:false,low:false,canceled:false}};
}
function resetF(f,x,face){
f.px=x;f.ph=0;f.x=x;f.face=face;f.h=0;f.vh=0;f.vx=0;f.kbv=0;f.hp=f.max;f.disp=1;f.state='idle';f.t=0;f.move=null;f.hitDone=false;f.hitConfirm=false;f.inv=0;f.comboIn=0;f.airUsed=false;f.crouchHit=false;f.crouchBlock=false;f.grabber=null;f.grabbed=null;f.tapF=0;f.tapB=0;
f.rage=false;f.jug=0;f.burn=0;f.ai.cd=30;f.ai.block=0;f.ai.mvT=0;f.ai.seen=false;
}
const setState=(f,s)=>{f.state=s;f.t=0;};
function recover(f){f.comboIn=0;setState(f,'idle');}
const ACT={idle:1,walk:1,crouch:1};
const NOHIT={knock:1,down:1,getup:1,win:1,lose:1,grabbed:1};

function pickMove(f,it){
const c=f.ch.moves;
if(it.sup&&f.sp>=100&&f.h===0&&c.sup){f.pb='u';return c.sup;}
if(it.s2){f.pb='s2';return c.s2;}
if(it.s1){f.pb='s1';return c.s1;}
if(it.k){f.pb='k';return it.d?c.ck:c.k;}
if(it.p){f.pb='p';return it.d?c.cp:c.p;}
return null;
}
function startAtk(f,m,b){
f.state='atk';f.t=0;f.move=m;f.hitDone=false;f.hitConfirm=false;f.used=b;
if(m.air)f.airUsed=true;
if(!m.air&&!m.launch)f.vx=0;
f.kbv=0;
if(m.sup){f.sp=0;G.hitstop=34;G.sflash=34;G.sname=m.name;G.sch=f.ch;G.sside=f.face;SFX.sup();vib(70);}
if(m.proj)SFX.fire();else if(m.launch)SFX.rise();else SFX.swing();
}
function landFx(f){SFX.land();dust(f.x,0);}
function canThrow(f,o){
return Math.abs(o.x-f.x)<88&&f.h===0&&o.h===0&&o.inv<=0&&(ACT[o.state]||o.state==='block'||o.state==='land'||o.state==='dash');
}
function startThrow(f,o){
f.state='throw';f.t=0;f.grabbed=o;f.kbv=0;f.used='t';
o.state='grabbed';o.t=0;o.grabber=f;o.move=null;o.kbv=0;o.vx=0;
SFX.grab();
}
function ownProj(f){for(let i=0;i<G.projs.length;i++)if(G.projs[i].owner===f)return true;return false;}
function spawnProj(f,m){
if(ownProj(f))return;
const p=m.proj;
G.projs.push({x:f.x+f.face*55,y:p.y,vx:f.face*p.vx,dir:f.face,owner:f,m:p,life:p.life,t:0});
}
function updF(f,o,it){
f.t++;
if(f.inv>0)f.inv--;
if(f.burn>0){f.burn--;if(f.burn%30===0&&f.hp>1){f.hp-=7;G.fx.push({type:'text',x:f.x,y:-f.h-150,t:0,max:30,col:'#ff8a3a',txt:'화상'});}}
if(f.ch.regen&&f.hp>0&&f.hp<f.max&&(f.state==='idle'||f.state==='block'))f.hp=Math.min(f.max,f.hp+f.ch.regen);
f.holdBack=f.face>0?it.l:it.r;
f.holdDown=it.d;
f.used=null;
if(f.human){
const fw=f.face>0?it.r:it.l,bk=f.face>0?it.l:it.r;
if(f.tapF>0)f.tapF--;
if(f.tapB>0)f.tapB--;
f.dashReq=false;f.backReq=false;
if(fw&&!f.pF){if(f.tapF>0)f.dashReq=true;else f.tapF=14;}
if(bk&&!f.pB){if(f.tapB>0)f.backReq=true;else f.tapB=14;}
f.pF=fw;f.pB=bk;
if(it.dash){if(bk)f.backReq=true;else f.dashReq=true;}
}else{f.dashReq=it.dash;f.backReq=it.bstep;}
switch(f.state){
case 'idle':case 'walk':case 'crouch':{
f.face=o.x>=f.x?1:-1;
if(it.t&&canThrow(f,o)){
startThrow(f,o);
}else if(f.dashReq&&!it.d){
setState(f,'dash');dust(f.x,0);
}else if(f.backReq&&!it.d){
setState(f,'bstep');
}else if(it.u&&!it.d){
f.vh=f.ch.jumpV;f.vx=((it.r?1:0)-(it.l?1:0))*f.ch.jumpVx;f.h=1;f.airUsed=false;setState(f,'jump');SFX.jump();
}else{
const m=pickMove(f,it);
if(m)startAtk(f,m,f.pb);
else if(it.d){if(f.state!=='crouch')setState(f,'crouch');}
else if(it.l!==it.r){
const dir=it.r?1:-1,sp=(dir===f.face?f.ch.walkF:f.ch.walkB)*(f.rage?1.1:1);
f.x+=dir*sp;
if(f.state!=='walk')setState(f,'walk');
}else if(f.state!=='idle')setState(f,'idle');
}
break;}
case 'jump':{
f.x+=f.vx;f.h+=f.vh;f.vh-=f.ch.grav;
if(!f.airUsed&&(it.p||it.k)){startAtk(f,it.k?f.ch.moves.jk:f.ch.moves.jp,it.k?'k':'p');break;}
if(f.h<=0){f.h=0;f.vh=0;f.vx=0;setState(f,'idle');landFx(f);}
break;}
case 'atk':{
const m=f.move;
if(m.launch&&f.t===m.su){f.vh=m.launch.vh;f.vx=f.face*m.launch.vx;f.h=1;}
if(m.air||(m.launch&&f.t>m.su)){
f.x+=f.vx;f.h+=f.vh;f.vh-=f.ch.grav;
if(f.h<=0){f.h=0;f.vh=0;f.vx=0;f.state='land';f.t=0;f.lrec=m.launch?m.rec:4;landFx(f);break;}
}
if(m.inv&&f.t>=m.inv[0]&&f.t<=m.inv[1])f.inv=Math.max(f.inv,1);
if(m.mvx&&f.t>=m.su&&f.t<m.su+m.ac)f.x+=f.face*m.mvx;
if(m.proj&&f.t===m.su)spawnProj(f,m);
if(!m.air&&!m.launch&&f.t>=m.su+m.ac+m.rec){setState(f,'idle');break;}
if(f.hitConfirm&&!m.air&&!m.launch&&it.u&&o.state==='knock'&&o.h>0&&f.t>=m.su){
f.vh=f.ch.jumpV;f.vx=f.face*f.ch.jumpVx*0.8;f.h=1;f.airUsed=false;f.hitConfirm=false;setState(f,'jump');SFX.jump();break;
}
if(f.hitConfirm&&m.launch&&f.h>0&&f.t>m.su+2&&(it.p||it.k)){
startAtk(f,it.k?f.ch.moves.jk:f.ch.moves.jp,it.k?'k':'p');break;
}
if(f.hitConfirm&&!m.air&&!m.sp&&f.t>=m.su&&f.t<m.su+m.ac+m.rec-3){
const n=pickMove(f,it);
if(n&&(n.sp||n.lvl>m.lvl))startAtk(f,n,f.pb);
}
break;}
case 'dash':{
f.x+=f.face*8.5;
if(f.t%6===1)dust(f.x-f.face*20,0);
if(f.t>=4){const m=pickMove(f,it);if(m){startAtk(f,m,f.pb);break;}}
if(f.t>=14)setState(f,'idle');
break;}
case 'bstep':{
f.x-=f.face*(7-f.t*0.25);
f.h=Math.sin(Math.min(1,f.t/20)*Math.PI)*34;
if(f.t<=7)f.inv=Math.max(f.inv,1);
if(f.t>=20){f.h=0;setState(f,'idle');landFx(f);}
break;}
case 'throw':{
const d=f.grabbed;
if(f.t===10&&d&&d.state==='grabbed'){
d.comboIn=1;d.hp=Math.max(0,d.hp-120);d.state='knock';d.t=0;d.vh=9.5;d.vx=f.face*6;d.h=1;d.grabber=null;d.move=null;d.crouchHit=false;
f.sp=Math.min(100,f.sp+12);d.sp=Math.min(100,d.sp+10);
G.noHit=0;if(G.train&&d===G.f[1]){G.tDmg=120;G.tHits=1;G.tShow=180;}
sparks(d.x,-90,1);SFX.hitH();G.hitstop=10;G.shake=Math.max(G.shake,10);
f.grabbed=null;
}
if(f.t>=28){f.grabbed=null;setState(f,'idle');}
break;}
case 'grabbed':{
const g=f.grabber;
if(!g||g.state!=='throw'){f.grabber=null;recover(f);break;}
f.x=g.x+g.face*40;f.face=-g.face;
if(f.t<=8&&it.t){
const dir=g.face;
f.grabber=null;g.grabbed=null;
f.state='hit';f.t=0;f.stun=16;f.kbv=dir*7;f.crouchHit=false;
g.state='hit';g.t=0;g.stun=16;g.kbv=-dir*7;g.crouchHit=false;
addText((f.x+g.x)/2,-150,'TECH','#7fe9ff');sparks((f.x+g.x)/2,-90,2);SFX.block();G.hitstop=6;
}
break;}
case 'land':if(f.t>=f.lrec)setState(f,'idle');break;
case 'hit':if(f.t>=f.stun)recover(f);break;
case 'block':if(f.t>=f.stun)setState(f,'idle');break;
case 'knock':{
f.x+=f.vx;f.h+=f.vh;f.vh-=0.78;
if(f.h<=0){f.h=0;f.vh=0;f.vx=0;f.jug=0;setState(f,'down');landFx(f);G.shake=Math.max(G.shake,7);}
break;}
case 'down':if(f.hp>0&&f.t>=36){setState(f,'getup');f.inv=22;}break;
case 'getup':if(f.t>=22)recover(f);break;
default:break;
}
if(f.kbv!==0){f.x+=f.kbv;f.kbv*=0.8;if(Math.abs(f.kbv)<0.15)f.kbv=0;}
}
