'use strict';
const HR={x1:0,y1:0,x2:0,y2:0},HA={x1:0,y1:0,x2:0,y2:0,px:0,py:0},HB={x1:0,y1:0,x2:0,y2:0,px:0,py:0},PR={x1:0,y1:0,x2:0,y2:0};
function isCrouched(f){return f.state==='crouch'||(f.state==='atk'&&f.move&&f.move.crouch)||(f.state==='block'&&f.crouchBlock)||(f.state==='hit'&&f.crouchHit);}
function canBeHit(b){return b.inv<=0&&(!NOHIT[b.state]||(b.state==='knock'&&b.h>0&&b.hp>0&&(b.jug||0)<3));}
function hurtRect(b,o){
const top=isCrouched(b)?-112:-178;
const hw=b.ch.hw||27;
o.x1=b.x-hw;o.x2=b.x+hw;o.y1=top-b.h;o.y2=-b.h;
return true;
}
function hitRect(a,m,o){
const b=m.box;
if(a.face>0){o.x1=a.x+b[0];o.x2=o.x1+b[2];}else{o.x2=a.x-b[0];o.x1=o.x2-b[2];}
o.y1=b[1]-a.h;o.y2=o.y1+b[3];
}
function ov(a,b){return a.x1<b.x2&&a.x2>b.x1&&a.y1<b.y2&&a.y2>b.y1;}
function testHit(a,b,o){
if(a.state!=='atk'||a.hitDone)return false;
const m=a.move;
if(!m.box||a.t<m.su||a.t>=m.su+m.ac)return false;
if(!canBeHit(b))return false;
hurtRect(b,HR);hitRect(a,m,o);
if(!ov(o,HR))return false;
o.px=(Math.max(o.x1,HR.x1)+Math.min(o.x2,HR.x2))/2;
o.py=(Math.max(o.y1,HR.y1)+Math.min(o.y2,HR.y2))/2;
return true;
}
function canBlock(b,m){
if(!(b.state==='idle'||b.state==='walk'||b.state==='crouch'||b.state==='block'))return false;
if(b.h>0||!b.holdBack)return false;
if(m.type==='low'&&!b.holdDown)return false;
return true;
}
function applyHit(a,b,m,px,py,dir,pr){
if(canBlock(b,m)){
b.crouchBlock=b.holdDown;b.state='block';b.t=0;b.stun=m.bs;b.kbv=dir*(m.kb*0.7+1.2);
if(m.sp)b.hp=Math.max(1,b.hp-Math.round(m.dmg*0.08));
if(!pr){a.hitConfirm=true;a.kbv=-dir*1.8;}
G.noHit=0;
if(!m.sup)a.sp=Math.min(100,a.sp+3);
b.sp=Math.min(100,b.sp+4);
if(b===G.f[0]){TS.blk++;if(b.crouchBlock)TS.cblk++;}
sparks(px,py,2);SFX.block();G.hitstop=4;vib(8);
return;
}
const crouched=isCrouched(b),ctr=b.state==='atk';
b.comboIn++;
if(a.human&&!G.two&&!G.train&&b.comboIn>SV.mc)SV.mc=b.comboIn;
const sc=CSC[Math.min(b.comboIn-1,CSC.length-1)];
const ac=a.ch;
let tb=1;
if(ac.ctrB&&ctr&&b.comboIn===1)tb+=ac.ctrB;
if(ac.airB&&b.h>0)tb+=ac.airB;
if(ac.execB&&b.hp<b.max*0.3)tb+=ac.execB;
const dmg=Math.max(1,Math.round(m.dmg*sc*tb*(ctr&&b.comboIn===1?1.25:1)*(a.rage?1.08:1)));
b.hp=Math.max(0,b.hp-dmg);
if(ac.leech)a.hp=Math.min(a.max,a.hp+dmg*ac.leech);
if(ac.pSp&&pr)a.sp=Math.min(100,a.sp+ac.pSp);
if(ac.chainSp&&b.comboIn>=2)a.sp=Math.min(100,a.sp+ac.chainSp);
if(ac.burnT&&m.kind==='fire')b.burn=ac.burnT;
G.noHit=0;
if(G.train&&b===G.f[1]){if(b.comboIn===1)G.tDmg=0;G.tDmg+=dmg;G.tHits=b.comboIn;G.tShow=180;}
if(!m.sup)a.sp=Math.min(100,a.sp+dmg*0.12+3);
b.sp=Math.min(100,b.sp+dmg*0.08);
if(!pr)a.hitConfirm=true;
if(a===G.f[0])TS.hit=m;
b.crouchHit=crouched;
const air=b.h>0;
b.jug=b.state==='knock'?(b.jug||0)+1:0;
if(air&&b.jug>0)addText(px,py-50,'JUGGLE','#7fe9ff');
if(b.hp<=0||m.kd||air){
b.state='knock';b.t=0;b.vh=air?((m.kd||m.launch)?9:6.5):(m.kd?10.5:8.5);b.vx=dir*(m.kb*0.6+3);b.h=Math.max(b.h,1);b.kbv=0;
}else{
b.state='hit';b.t=0;b.stun=Math.round(m.hs*(b.ch.armor||1));b.kbv=dir*(m.kb+1.5)*(b.ch.armor||1);
}
b.move=null;
if(ctr&&b.comboIn===1)addText(px,py-30,'COUNTER','#ffd54a');
const heavy=m.lvl>=2||m.dmg>=70;
sparks(px,py,heavy?1:0,a.ch);
if(heavy)SFX.hitH();else SFX.hitL();
vib(b.hp<=0?140:(heavy?40:18));
G.hitstop=b.hp<=0?18:m.hstop;
G.shake=Math.max(G.shake,Math.min(14,2+dmg/9));
G.combo.n=b.comboIn;G.combo.side=b===G.f[1]?0:1;G.combo.t=90;
}
const pushed=f=>f.kbv!==0||f.state==='hit'||f.state==='block'||f.state==='knock';
function separate(a,b){
const dx=b.x-a.x,ad=Math.abs(dx);
if(a.h<60&&b.h<60&&ad<54&&a.state!=='knock'&&b.state!=='knock'&&a.state!=='grabbed'&&b.state!=='grabbed'){
const push=(54-ad)/2,s=dx>0?1:dx<0?-1:(a.face||1);
a.x-=s*push;b.x+=s*push;
}
if(a.x<BL){if(pushed(a))b.x+=BL-a.x;a.x=BL;}
if(a.x>BR){if(pushed(a))b.x-=a.x-BR;a.x=BR;}
if(b.x<BL){if(pushed(b))a.x+=BL-b.x;b.x=BL;}
if(b.x>BR){if(pushed(b))a.x-=b.x-BR;b.x=BR;}
const d=b.x-a.x;
if(Math.abs(d)>MAXD){
const ex=(Math.abs(d)-MAXD)/2,s=d>0?1:-1;
a.x+=s*ex;b.x-=s*ex;
}
a.x=clamp(a.x,BL,BR);b.x=clamp(b.x,BL,BR);
}
