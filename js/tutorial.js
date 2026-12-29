'use strict';
const TS={i:0,acc:0,px:0,hit:null,blk:0,cblk:0,wait:0,dcd:0,stall:0,done:false};
const TUT=[
{n:'이동',d:'좌우로 움직여 보세요',k:'← → 또는 A D',m:'스틱을 좌우로',far:1,ok:()=>TS.acc>=220},
{n:'점프',d:'공중에서도 공격할 수 있어요',k:'↑ 또는 W',m:'스틱을 위로',far:1,ok:f=>f.state==='jump'},
{n:'앉기',d:'앉으면 낮은 공격을 막을 수 있어요',k:'↓ 또는 S',m:'스틱을 아래로',far:1,ok:f=>f.state==='crouch'},
{n:'대시',d:'빠르게 거리를 좁히는 이동기',k:'→ → 빠르게 두 번',m:'대시 버튼 (또는 스틱 → →)',far:1,ok:f=>f.state==='dash'},
{n:'백스텝',d:'뒤로 빠지는 회피 · 직후 잠깐 무적',k:'← ← 빠르게 두 번',m:'스틱 ← 누른 채 대시 버튼',far:1,ok:f=>f.state==='bstep'},
{n:'펀치',d:'더미에 다가가 펀치로 맞히세요',k:'J',m:'펀치 버튼',ok:f=>TS.hit===f.ch.moves.p||TS.hit===f.ch.moves.cp},
{n:'킥',d:'킥은 느리지만 더 강해요',k:'K',m:'킥 버튼',ok:f=>TS.hit===f.ch.moves.k},
{n:'하단 공격',d:'앉아서 킥 · 서서 막는 상대에게 유효',k:'↓ 누른 채 K',m:'스틱 아래 + 킥',ok:f=>TS.hit===f.ch.moves.ck},
{n:'방어',d:'공격이 오면 뒤쪽 방향을 누르세요',k:'← 누르고 버티기',m:'스틱을 뒤로',atk:'p',ok:()=>TS.blk>=2},
{n:'하단 방어',d:'낮은 공격은 앉아서 뒤로 막기',k:'← + ↓ 동시에',m:'스틱 좌하단',atk:'ck',ok:()=>TS.cblk>=2},
{n:'기술 1',d:()=>'「'+G.f[0].ch.skills[0]+'」을 사용해 보세요',k:'U',m:'기술1 버튼',ok:f=>f.state==='atk'&&f.move===f.ch.moves.s1},
{n:'기술 2',d:()=>'「'+G.f[0].ch.skills[1]+'」을 사용해 보세요',k:'I',m:'기술2 버튼',ok:f=>f.state==='atk'&&f.move===f.ch.moves.s2},
{n:'잡기',d:'가까이서 사용 · 방어를 무시해요',k:'L (또는 J+K 동시)',m:'잡기 버튼',ok:f=>f.state==='throw'},
{n:'연계',d:'약공격이 맞으면 바로 강공격으로',k:'J 적중 직후 K',m:'펀치 적중 직후 킥',ok:()=>G.tHits>=2},
{n:'필살기',d:'게이지 MAX일 때 최고 위력',k:'O (또는 U+I 동시)',m:'필살 버튼',sp:1,ok:f=>f.state==='atk'&&!!f.move&&!!f.move.sup}
];
function tutInit(){
const s=TUT[TS.i],a=G.f[0],d=G.f[1];
resetF(a,650,1);resetF(d,s.far?1020:770,-1);
G.projs.length=0;G.tHits=0;G.tDmg=0;G.tShow=0;G.noHit=0;
TS.acc=0;TS.px=a.x;TS.hit=null;TS.blk=0;TS.cblk=0;TS.wait=0;TS.dcd=40;TS.stall=0;
if(s.sp)a.sp=100;
for(const k in buf)buf[k]=0;
}
const THINT=[['st'],['st'],['st'],['d'],['st','d'],['p'],['k'],['st','k'],['st'],['st'],['s1'],['s2'],['t'],['p','k'],['u']];
let hintKey='';
function updHints(){
let k='';
if(scene==='fight'&&G.tut&&!TS.done&&!paused&&TS.wait<=0&&G.phase==='play')k=THINT[TS.i].join(',');
if(k===hintKey)return;
hintKey=k;
const on=k?k.split(','):[];
for(const n in padEl)padEl[n].classList.toggle('hint',on.indexOf(n)>=0);
stick.classList.toggle('hint',on.indexOf('st')>=0);
stick.classList.toggle('hl',on.indexOf('st')>=0);
btnsEl.classList.toggle('hl',on.some(n=>n!=='st'));
}
function tutNext(){
TS.i++;
if(TS.i>=TUT.length){TS.done=true;opt.tut=1;save();SFX.round();return;}
tutInit();
}
function tutSkip(){if(!TS.done){TS.wait=0;tutNext();}}
function tutStep(){
if(TS.done||G.phase!=='play')return;
const a=G.f[0];
TS.acc+=Math.abs(a.x-TS.px);TS.px=a.x;
if(TS.wait>0){TS.wait--;if(TS.wait===0)tutNext();return;}
if(TUT[TS.i].ok(a,G.f[1])){TS.wait=50;SFX.ok();addText(a.x,-230,'OK!','#8be04a');}
}
function tutDummy(f,o){
const it=tit;
it.l=it.r=it.u=it.d=it.p=it.k=it.s1=it.s2=it.t=it.sup=it.dash=it.bstep=false;
const s=TUT[TS.i];
if(!s||!s.atk||TS.done||TS.wait>0||f.state==='atk'||!ACT[f.state])return it;
let dd=Math.abs(o.x-f.x);
if(TS.dcd>0)TS.dcd--;
TS.stall++;
if(TS.stall>120&&dd>96){f.x=clamp(o.x+(f.x>o.x?1:-1)*90,BL,BR);dd=Math.abs(o.x-f.x);TS.stall=0;}
if(dd>96){if(o.x>f.x)it.r=true;else it.l=true;if(dd>120)it.dash=true;}
else if(TS.dcd<=0){TS.dcd=60;TS.stall=0;if(s.atk==='ck'){it.k=true;it.d=true;}else it.p=true;}
return it;
}
function dmKey(ch){const m=ch.moves;if(m.s1.mvx>=9||(m.s1.launch&&m.s1.launch.vx>=8))return 's1';if(m.s2.mvx>=9)return 's2';return null;}
