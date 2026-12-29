'use strict';
function startMatch(){
G.wins[0]=0;G.wins[1]=0;G.round=1;
G.train=mode==='train'||mode==='tut';G.two=mode==='2p'||(mode==='net'&&VS.mode!=='ai');G.tut=mode==='tut';G.tag=mode==='tag';
G.need=mode==='survival'?1:2;
if(mode==='survival'&&!G.survNext){SU.n=0;SU.hp=0;}
aiLv=VS?VS.level:diffIdx;
G.stage=VS?vsStage:opt.stg>0?opt.stg-1:((Math.random()*STG.length)|0);
if(mode==='tag'){
G.tm[0]=[mkF(sel,true),mkF(sel2,true)];
const c1=rndCh([sel,sel2]),c2=rndCh([sel,sel2,c1]);
G.tm[1]=[mkF(c1,false),mkF(c2,false)];
G.f[0]=G.tm[0][0];G.f[1]=G.tm[1][0];
}else if(mode==='story'){
G.f[0]=mkF(ST.ci,true);G.f[1]=mkF(ST.seq[ST.i],false);
G.stage=ST.stg[ST.i];
aiLv=ST.i===5?2:diffIdx;
}else if(mode==='survival'){
G.f[0]=mkF(sel,true);
G.f[1]=mkF((SU.n>0&&SU.n%5===4)?8:rndCh([sel]),false);
aiLv=clamp(diffIdx+((SU.n/3)|0),0,2);
}else{
G.f[0]=mkF(sel,true);G.f[1]=G.two?mkF(sel2,true):mkF(cpuPick(),false);
}
startRound();
if(mode==='survival'&&SU.hp>0){G.f[0].hp=SU.hp;G.f[0].disp=SU.hp/G.f[0].max;}
if(mode==='story'&&ST.i===5)G.f[1].sp=50;
if(G.tut){TS.i=0;TS.done=false;G.trainSp=false;G.showBox=false;tutInit();}
paused=false;
setScene('fight');
setPadLabels();
}
function startRound(){
if(G.tag){for(let q=0;q<2;q++){G.f[q]=G.tm[q][0];G.bench[q]=G.tm[q][1];}}
resetF(G.f[0],650,1);resetF(G.f[1],950,-1);
if(G.tag){for(let q=0;q<2;q++)resetF(G.bench[q],G.f[q].x,G.f[q].face);G.swapCd[0]=45;G.swapCd[1]=45;}
G.projs.length=0;G.parts.length=0;G.fx.length=0;
G.phase='intro';G.pt=0;G.timer=G.tag?90:60;G.tf=0;G.hitstop=0;G.slow=0;G.shake=0;G.sflash=0;G.combo.t=0;G.win=-1;G.msg='';
G.noHit=0;G.tDmg=0;G.tHits=0;G.tShow=0;
if(G.train){G.phase='play';G.timer=99;}
G.cam.x=800;G.cam.z=1.12;G.cam.px=800;G.cam.pz=1.12;
for(const k in buf)buf[k]=0;
for(const k in buf2)buf2[k]=0;
}
function teamOut(q){const f=G.f[q],bn=G.bench[q];return f.hp<=0&&(!bn||bn.hp<=0);}
const outOf=q=>G.tag?teamOut(q):G.f[q].hp<=0;
const hpOf=q=>G.f[q].hp+(G.tag&&G.bench[q]?G.bench[q].hp:0);
const isStat=()=>mode==='vs'||mode==='tag'||mode==='story'||mode==='survival';
function doSwap(q,auto){
const old=G.f[q],nw=G.bench[q];
if(!nw||nw.hp<=0)return false;
nw.x=old.x;nw.px=old.x;nw.ph=210;nw.face=old.face;nw.sp=old.sp;
nw.h=210;nw.vh=0;nw.vx=0;nw.kbv=0;nw.state='jump';nw.t=0;nw.move=null;nw.comboIn=0;nw.hitConfirm=false;nw.stun=0;nw.inv=34;nw.airUsed=true;nw.grabber=null;nw.grabbed=null;nw.crouchHit=false;nw.crouchBlock=false;
nw.disp=nw.hp/nw.max;
for(let i=G.projs.length-1;i>=0;i--)if(G.projs[i].owner===old)G.projs.splice(i,1);
old.state='idle';old.t=0;old.move=null;old.h=0;old.vh=0;
old.rc=old.hp>0?old.hp+(old.max-old.hp)*0.5:0;
G.f[q]=nw;G.bench[q]=old;
G.swapCd[q]=90;
sparks(nw.x,-120,2);addText(nw.x,-210,'TAG','#7fe9ff');SFX.ok();
if(q===0)for(const k in buf)buf[k]=0;
return true;
}
function tagStep(){
for(let q=0;q<2;q++){
if(G.swapCd[q]>0)G.swapCd[q]--;
const f=G.f[q],bn=G.bench[q];
if(bn){
if(bn.hp>0&&bn.rc>bn.hp)bn.hp=Math.min(bn.rc,bn.hp+0.12);
bn.disp=bn.hp/bn.max;
if(G.phase==='play'&&f.hp<=0&&f.state==='down'&&f.t>=36&&bn.hp>0)doSwap(q,true);
}
}
if(G.phase!=='play')return;
if(buf.w>0){
buf.w=0;
const f=G.f[0],bn=G.bench[0];
if(G.swapCd[0]<=0&&ACT[f.state]&&f.hp>0&&bn&&bn.hp>0)doSwap(0,false);
}
const c=G.f[1],bn=G.bench[1];
if(G.swapCd[1]<=0&&bn&&bn.hp>0&&c.hp>0&&ACT[c.state]&&((c.hp<c.max*0.3&&bn.hp>bn.max*0.5&&Math.random()<0.02)||Math.random()<0.0008))doSwap(1,false);
}
function endRound(){
const ka=outOf(0),kb=outOf(1);
const ko=ka||kb;
let w=-1;
if(ka&&kb)w=-1;
else if(ka)w=1;
else if(kb)w=0;
else{const ha=hpOf(0),hb=hpOf(1);if(ha>hb)w=0;else if(hb>ha)w=1;}
G.win=w;G.msg=ko?'K.O.':(w<0?'DRAW':'TIME UP');
if(w>=0)G.wins[w]++;
if(w===0&&ko&&isStat()&&G.f[0].hp>=G.f[0].max)SV.pf++;
G.phase='ko';G.pt=0;
if(ko){G.slow=70;SFX.ko();}
}
function stepFight(){
if(paused)return;
G.pt++;
for(let q=0;q<2;q++){const ff=G.f[q];ff.px=ff.x;ff.ph=ff.h;}
G.cam.px=G.cam.x;G.cam.pz=G.cam.z;
for(let i=0;i<G.projs.length;i++)G.projs[i].px=G.projs[i].x;
if(G.shake>0)G.shake=Math.max(0,G.shake-0.8);
if(G.combo.t>0)G.combo.t--;
if(G.sflash>0)G.sflash--;
if(G.hitstop>0){G.hitstop--;stepFx();return;}
if(G.slow>0){G.slow--;if(G.slow%3!==0){stepFx();return;}}
if(G.tag)tagStep();
const a=G.f[0],b=G.f[1];
let ia=NEUTRAL,ib=NEUTRAL;
if(G.phase==='intro'){
if(G.pt===2)SFX.round();
if(G.pt===75)SFX.fight();
if(G.pt>=115){G.phase='play';G.pt=0;}
}else if(G.phase==='play'){
if(VS&&G.two){ia=vsIntent(0,buf,pit);ib=vsIntent(1,buf2,pit2);}
else{ia=playerIntent();ib=G.two?player2Intent():(G.train?dummyIntent(b,a):aiIntent(b,a));}
if(!G.train){G.tf++;if(G.tf>=60){G.tf=0;G.timer--;}}
}
updF(a,b,ia);updF(b,a,ib);
if(b.ch.boss&&!b.rage&&b.hp>0&&b.hp<b.max*0.5&&G.phase==='play'){b.rage=true;b.sp=Math.max(b.sp,60);G.hitstop=40;G.sflash=34;G.sname='엄마 진짜 화났다';G.sch=b.ch;G.sside=b.face;G.shake=16;SFX.sup();vib(120);addText(b.x,-230,'진짜 화남','#ff3a5a');}
if(a.used){buf[a.used]=0;if(a.used==='t'){buf.p=0;buf.k=0;}else if(a.used==='u'){buf.s1=0;buf.s2=0;}}
if(G.two&&b.used){buf2[b.used]=0;if(b.used==='t'){buf2.p=0;buf2.k=0;}else if(b.used==='u'){buf2.s1=0;buf2.s2=0;}}
separate(a,b);
const ha=testHit(a,b,HA),hb=testHit(b,a,HB);
if(ha){a.hitDone=true;applyHit(a,b,a.move,HA.px,HA.py,a.face,false);}
if(hb&&b.move){b.hitDone=true;applyHit(b,a,b.move,HB.px,HB.py,b.face,false);}
for(let i=G.projs.length-1;i>=0;i--){
const p=G.projs[i];
p.x+=p.vx;p.t++;p.life--;
if(p.m.kind==='quake'&&(p.t&3)===0)dust(p.x,0);
let dead=p.life<=0||p.x<-80||p.x>WW+80;
const tg=p.owner===a?b:a;
if(!dead&&canBeHit(tg)){
hurtRect(tg,HR);
PR.x1=p.x-p.m.w/2;PR.x2=p.x+p.m.w/2;PR.y1=-p.y-p.m.h/2;PR.y2=-p.y+p.m.h/2;
if(ov(PR,HR)){
applyHit(p.owner,tg,p.m,(Math.max(PR.x1,HR.x1)+Math.min(PR.x2,HR.x2))/2,(PR.y1+PR.y2)/2,p.dir,true);
dead=true;
}
}
if(!dead){
for(let j=0;j<G.projs.length;j++){
const q=G.projs[j];
if(q!==p&&q.owner!==p.owner&&Math.abs(q.x-p.x)<(p.m.w+q.m.w)/2){
sparks((p.x+q.x)/2,-p.y,0);SFX.block();
if(p.m.w<=100)dead=true;
if(q.m.w<=100)q.life=0;
}
}
}
if(dead)G.projs.splice(i,1);
}
for(const k in buf)if(buf[k]>0)buf[k]--;
if(G.two)for(const k in buf2)if(buf2[k]>0)buf2[k]--;
for(let i=0;i<2;i++){
const f=G.f[i],fr=f.hp/f.max;
if(f.disp>fr)f.disp=Math.max(fr,f.disp-0.005);else f.disp=fr;
}
if(G.train){
G.noHit++;
if(G.tShow>0)G.tShow--;
if(G.trainSp){a.sp=100;b.sp=100;}
if(G.noHit>70){
for(let i=0;i<2;i++){const f=G.f[i];if(f.hp<f.max||f.state==='down'){f.hp=f.max;f.disp=1;}}
}
}
if(G.tut)tutStep();
const dist=Math.abs(a.x-b.x),tz=PORT?clamp(W/(dist+240),0.46,clamp((GY-120)/320,0.5,1.35)):clamp(W/(dist+420),0.85,1.3);
G.cam.z+=(tz-G.cam.z)*0.1;
const half=W/(2*G.cam.z);
G.cam.x+=(clamp((a.x+b.x)/2,half,WW-half)-G.cam.x)*0.15;
stepFx();
if(G.phase==='play'){
if(!G.train&&(outOf(0)||outOf(1)||G.timer<=0))endRound();
}else if(G.phase==='ko'){
if(G.pt===50){
if(G.win>=0){
const w=G.f[G.win];
if(w.h<=0&&w.state!=='knock'&&w.state!=='down'){w.state='win';w.t=0;w.kbv=0;w.move=null;}
const l=G.f[1-G.win];
if(l.hp>0&&l.h<=0&&ACT[l.state]){l.state='lose';l.t=0;}
}
}
if(G.pt>=170){
if(G.wins[0]>=G.need||G.wins[1]>=G.need){finishMatch();}
else{if(G.win>=0)G.round++;startRound();}
}
}
}
