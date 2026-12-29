'use strict';
function drawVs(){
dimmer(0.78);
const bw=PORT?340:380,bh=PORT?54:48,st=PORT?64:58,bx=(W-bw)/2,y0=PORT?Math.round((H-6*st)/2)+24:112;
txt('대전 모드',W/2,y0-(PORT?44:40),PORT?34:36,'#fff',null,8,'#2b1d1a');
drawBtn(bx,y0,bw,bh,'VS CPU',()=>{mode='vs';setScene('select');},{size:22});
drawBtn(bx,y0+st,bw,bh,'태그 매치  2 vs 2 (교대)',()=>{mode='tag';setScene('select');},{size:20});
drawBtn(bx,y0+st*2,bw,bh,'서바이벌  (연승 도전)',()=>{mode='survival';setScene('select');},{size:20});
drawBtn(bx,y0+st*3,bw,bh,'2P 대전 (키보드)',()=>{mode='2p';setScene('select');},{size:20});
drawBtn(bx,y0+st*4,bw,bh,'닫기',()=>{showVs=false;foc=0;},{size:22});
}
function drawRec(){
dimmer(0.84);
const tot=SV.w+SV.l,wr=tot?Math.round(SV.w/tot*100):0;
const L=[['전적',SV.w+'승 '+SV.l+'패  ('+wr+'%)'],['태그 매치',SV.tw+'승 '+SV.tl+'패'],['서바이벌 최고',SV.sb+'연승'],['최대 콤보',SV.mc+' HIT'],['퍼펙트 KO',SV.pf+'회'],['플레이 시간',Math.floor(SV.tf/3600)+'분'],['해금 캐릭터',(4+unlN())+' / 8']];
const un=i=>i<4||i-4<unlN();
const cl=i=>un(i)?(CHARS[i].name+'  '+SV.cw[i]+'승 '+SV.cl[i]+'패'):'??? 잠김';
const cr=i=>SV.rk[i]<9?'스토리 '+RKL[SV.rk[i]]:(SV.st[i]?'스토리 클리어':'');
const dis=()=>{if(rstArm>0){SV=SV0();saveSV();rstArm=0;toast('기록을 초기화했습니다');}else{rstArm=240;}};
const rl=rstArm>0?'정말 초기화? 한번 더':'기록 초기화';
if(PORT){
const px=12,pw=W-24,py=14,ph=H-28;
ctx.save();poly([px,py,px+pw,py,px+pw,py+ph,px,py+ph]);ctx.fillStyle='rgba(22,16,60,0.97)';ctx.fill();ctx.lineWidth=3;ctx.strokeStyle='#ffe14a';ctx.stroke();ctx.restore();
txt('기록 · 저장',W/2,py+30,28,'#ffd54a',null,5,'#000');
const stp=clamp((H-250)/16,18,34),fz=stp>=30?17:(stp>=24?15:13);
let y=py+66;
for(let i=0;i<L.length;i++){txt(L[i][0],px+20,y,fz,'#2ef2ff','left',0,null,'900');txt(L[i][1],px+170,y,fz,'#fff','left',0,null,'700');y+=stp;}
y+=8;
for(let i=0;i<NCH;i++){txt(cl(i),px+20,y,fz,un(i)?'#fff':'#8a86b8','left',0,null,'700');txt(cr(i),px+pw-20,y,fz,'#ffd54a','right',0,null,'700');y+=stp;}
const bw2=(pw-40-10)/2,by=py+ph-20-92;
drawBtn(px+20,by,bw2,40,'세이브 내보내기',exportSV,{size:15});
drawBtn(px+30+bw2,by,bw2,40,'세이브 불러오기',importSV,{size:15});
drawBtn(px+20,by+48,bw2,40,rl,dis,{size:15});
drawBtn(px+30+bw2,by+48,bw2,40,'닫기',()=>{showRec=false;foc=0;},{size:18});
return;
}
ctx.save();poly([90,22,870,22,870,518,90,518]);ctx.fillStyle='rgba(22,16,60,0.97)';ctx.fill();ctx.lineWidth=3;ctx.strokeStyle='#ffe14a';ctx.stroke();ctx.restore();
txt('기록 · 저장',W/2,52,32,'#ffd54a',null,5,'#000');
for(let i=0;i<L.length;i++){txt(L[i][0],130,102+i*34,16,'#2ef2ff','left',0,null,'900');txt(L[i][1],270,102+i*34,16,'#fff','left',0,null,'700');}
for(let i=0;i<NCH;i++){txt(cl(i),500,102+i*30,16,un(i)?'#fff':'#8a86b8','left',0,null,'700');txt(cr(i),830,102+i*30,14,'#ffd54a','right',0,null,'700');}
const by=436,bw3=172,gp=12,bx0=Math.round((W-(4*bw3+3*gp))/2);
drawBtn(bx0,by,bw3,52,'세이브 내보내기',exportSV,{size:16});
drawBtn(bx0+(bw3+gp),by,bw3,52,'세이브 불러오기',importSV,{size:16});
drawBtn(bx0+(bw3+gp)*2,by,bw3,52,rl,dis,{size:15});
drawBtn(bx0+(bw3+gp)*3,by,bw3,52,'닫기',()=>{showRec=false;foc=0;},{size:20});
}
function drawSet(){
dimmer(0.75);
const bw=PORT?340:380,bh=PORT?52:46,st=PORT?62:56,bx=(W-bw)/2;
const rn=DPRotate.can?1:0;
const y0=PORT?Math.round((H-(6+rn)*st)/2)+24:106-rn*22;
txt('설정',W/2,y0-(PORT?44:40),PORT?34:36,'#fff',null,8,'#2b1d1a');
const tg=k=>{opt[k]=opt[k]?0:1;applyOpt();save();};
const cy=(k,d)=>{opt[k]=(opt[k]+d+(k==='ps'?4:3))%(k==='ps'?4:3);applyOpt();save();};
const vs=typeof navigator.vibrate==='function'?(opt.vib?'ON':'OFF'):'미지원';
drawBtn(bx,y0,bw,bh,'배경음악  '+(opt.bgm?'ON':'OFF'),()=>{tg('bgm');},{size:22,lr:()=>{tg('bgm');}});
drawBtn(bx,y0+st,bw,bh,'효과음  '+(opt.sfx?'ON':'OFF'),()=>{tg('sfx');},{size:22,lr:()=>{tg('sfx');}});
drawBtn(bx,y0+st*2,bw,bh,'진동  '+vs,()=>{tg('vib');},{size:22,lr:()=>{tg('vib');}});
drawBtn(bx,y0+st*3,bw,bh,'버튼 크기  ◀ '+PSN[opt.ps]+' ▶',()=>{cy('ps',1);},{size:22,lr:d=>{cy('ps',d);}});
drawBtn(bx,y0+st*4,bw,bh,'버튼 투명도  ◀ '+PAN[opt.pa]+' ▶',()=>{cy('pa',1);},{size:22,lr:d=>{cy('pa',d);}});
if(rn)drawBtn(bx,y0+st*5,bw,bh,'화면 회전  '+(DPRotate.on?'ON':'OFF'),DPRotate.toggle,{size:22,lr:DPRotate.toggle});
drawBtn(bx,y0+st*(5+rn),bw,bh,'닫기',()=>{showSet=false;foc=0;},{size:22});
}
function drawHelp(){
dimmer(0.8);
const L=[
['PC','이동·점프·앉기 방향키/WASD   펀치 J   킥 K'],
['','기술1 U   기술2 I   잡기 L(또는 J+K 동시)'],
['','초필살 O(또는 U+I 동시, 게이지 MAX)   정지 ESC'],
['2P','P1 WASD+F펀치 G킥 R·T기술 V잡기 B필살'],
['','P2 방향키+J펀치 K킥 U·I기술 L잡기 O필살'],
['모바일','왼쪽 스틱 · 오른쪽 4버튼 · 좌측 필살/잡기/대시'],
['대시','→ → 또는 대시 버튼 / ← ← 백스텝(잠깐 무적)'],
['잡기','가까이서 사용 · 방어 무시 · 잡힌 직후 잡기로 풀기'],
['방어','뒤쪽 방향 입력 (하단 공격은 앉아서 방어)'],
['연계','약공격 적중 후 → 강공격·기술·초필살 캔슬'],
['공중','적중 직후 ↑ 점프 취소 · 승천류 후 공중 펀치/킥 (최대 3회)'],
['연습','연습 모드: 일시정지(ESC)에서 더미·히트박스·게이지 설정'],
['목표','3판 2선승 · 60초 · 맞고 때리면 게이지 충전']
];
if(PORT){
const ph=Math.min(H-40,700),py=Math.round((H-ph)/2),px=16,pw=W-32;
ctx.save();poly([px,py,px+pw,py,px+pw,py+ph,px,py+ph]);ctx.fillStyle='rgba(22,16,60,0.96)';ctx.fill();ctx.lineWidth=3;ctx.strokeStyle='#ffe14a';ctx.stroke();ctx.restore();
txt('조작법',W/2,py+36,30,'#ffd54a',null,5,'#000');
let y=py+66;
for(let i=0;i<L.length;i++){
if(L[i][0]){y+=6;txt(L[i][0],px+16,y,15,'#2ef2ff','left',0,null,'900');y+=16;}
txt(L[i][1],px+16,y,14,'#fff','left',0,null,'700');y+=22;
}
txt('아무 곳이나 눌러 닫기',W/2,py+ph-22,15,'#ffe9c9',null,0,null,'700');
return;
}
ctx.save();poly([110,60,850,60,850,480,110,480]);ctx.fillStyle='rgba(22,16,60,0.96)';ctx.fill();ctx.lineWidth=3;ctx.strokeStyle='#ffe14a';ctx.stroke();ctx.restore();
txt('조작법',W/2,88,32,'#ffd54a',null,5,'#000');
for(let i=0;i<L.length;i++){
txt(L[i][0],150,118+i*27,15,'#2ef2ff','left',0,null,'900');
txt(L[i][1],250,118+i*27,15,'#fff','left',0,null,'700');
}
txt('아무 곳이나 눌러 닫기',W/2,462,15,'#ffe9c9',null,0,null,'700');
}
function lockIcon(cx,cy,r){
ctx.fillStyle='rgba(0,0,0,0.45)';ctx.beginPath();ctx.arc(cx,cy,r,0,TAU);ctx.fill();
ctx.fillStyle='#ffe9c9';ctx.fillRect(cx-r*0.36,cy-r*0.02,r*0.72,r*0.56);
ctx.strokeStyle='#ffe9c9';ctx.lineWidth=Math.max(2,r*0.14);ctx.beginPath();ctx.arc(cx,cy-r*0.02,r*0.24,Math.PI,TAU);ctx.stroke();
}
function drawSelect(){
curStage=opt.stg>0?opt.stg-1:0;
drawStageBG(800,1);
dimmer(0.55);
const labs=['파워','스피드','리치'];
const ttl=mode==='2p'?(selStep===0?'P1  ·  캐릭터 선택':'P2  ·  캐릭터 선택'):mode==='tag'?(selStep===0?'TAG  ·  리더 선택':'TAG  ·  파트너 선택'):mode==='train'?'몸풀기  ·  가족 선택':mode==='story'?'이야기  ·  가족 선택':mode==='survival'?'연속전  ·  가족 선택':'누가 리모컨을 잡을까';
const cs=curSel(),ch=CHARS[cs],f=SELD[cs];
const u=PORT?Math.min(1,H/860):1;
const oy=PORT?Math.max(0,Math.floor((H-746*u)/2)-10):0;
let tile,gap,gx,gy;
if(PORT){
tile=Math.round(112*u);gap=Math.round(10*u);gx=Math.round((W-(4*tile+3*gap))/2);gy=oy+Math.round(96*u);
txt(ttl,W/2,oy+Math.round(60*u),Math.round(28*u),'#fff',null,8,'#2b1d1a');
}else{
tile=92;gap=10;gx=540;gy=70;
txt(ttl,W/2,38,34,'#fff',null,8,'#2b1d1a');
}
const showStg=mode!=='story'&&mode!=='survival'&&mode!=='net';
for(let i=0;i<NCH;i++){
const x=gx+(i&3)*(tile+gap),y=gy+(i>>2)*(tile+gap),on=cs===i,un=isUn(i),c2=CHARS[i];
addHit(x,y,tile,tile,()=>{if(un){setCur(i);save();}else toast('스토리 모드를 클리어하면 해금됩니다');});
ctx.save();
poly([x+8,y,x+tile,y,x+tile-8,y+tile,x,y+tile]);
ctx.fillStyle=on?'#ffe14a':'#fff3dc';ctx.fill();
ctx.lineWidth=on?5:2;ctx.strokeStyle=on?c2.col.glow:'#2b1d1a';ctx.stroke();
const pr=tile*0.33,pcy=y+tile*0.42;
if(un)portrait(c2,x+tile/2,pcy,pr,false);else lockIcon(x+tile/2,pcy,pr);
txt(un?c2.name:'???',x+tile/2,y+tile-tile*0.13,Math.round(tile*0.18),un?'#fff':'#d8c8b0',null,4,'#2b1d1a');
if(mode==='2p'||mode==='tag'){
if(sel===i)txt(mode==='tag'?'①':'P1',x+tile*0.2,y+tile*0.13,Math.round(tile*0.17),'#7fe9ff',null,4,'#000');
if(selStep===1&&sel2===i)txt(mode==='tag'?'②':'P2',x+tile*0.8,y+tile*0.13,Math.round(tile*0.17),'#ff7fc8',null,4,'#000');
}
ctx.restore();
}
ctx.save();
let ix,iy,by;
if(PORT){
const ph=Math.round(250*u),top=gy+2*tile+gap+Math.round(14*u),gnd=top+ph-Math.round(10*u);
const sc=(ph-Math.round(30*u))/215;
ctx.beginPath();ctx.rect(14,top,W/2-18,ph);ctx.clip();
const sg=ctx.createRadialGradient(W/4,gnd-80*u,10,W/4,gnd-80*u,170*u);sg.addColorStop(0,ch.col.glow+'77');sg.addColorStop(1,ch.col.glow+'00');
ctx.fillStyle=sg;ctx.fillRect(0,top,W/2,ph);
ctx.translate(W/4,gnd);ctx.scale(sc,sc);
ctx.fillStyle='rgba(0,0,0,0.45)';ctx.beginPath();ctx.ellipse(0,2,40,9,0,0,TAU);ctx.fill();
f.x=0;drawFighter(f,false);
ctx.restore();
ix=W/2+10;iy=top+Math.round(10*u);by=top+ph+Math.round(16*u);
}else{
ctx.beginPath();ctx.rect(30,70,490,372);ctx.clip();
const sg=ctx.createRadialGradient(275,360,10,275,360,230);sg.addColorStop(0,ch.col.glow+'77');sg.addColorStop(1,ch.col.glow+'00');
ctx.fillStyle=sg;ctx.fillRect(30,70,490,372);
ctx.translate(275,424);ctx.scale(1.6,1.6);
ctx.fillStyle='rgba(0,0,0,0.45)';ctx.beginPath();ctx.ellipse(0,2,40,9,0,0,TAU);ctx.fill();
f.x=0;drawFighter(f,false);
ctx.restore();
ix=540;iy=268;by=470;
}
const k=PORT?u:1,lh=PORT?Math.round(19*u):20;
txt(ch.name,ix,iy+Math.round(14*k),Math.round(34*k),'#fff','left',6,'#000');
txt(ch.tag,ix,iy+Math.round(46*k),Math.round(13*k),ch.col.glow,'left',3,'#000');
txt('특성  '+ch.trait[0]+' · '+ch.trait[1],ix,iy+Math.round(64*k),Math.round(12*k),'#ffe9a8','left',0,null,'700');
for(let q=0;q<3;q++){
const yy=iy+Math.round(84*k)+q*lh;
txt(labs[q],ix,yy,Math.round(13*k),'#fff3dc','left',0,null,'700');
for(let z=0;z<5;z++){ctx.fillStyle=z<ch.stat[q]?ch.col.glow:'rgba(255,255,255,0.15)';ctx.fillRect(ix+Math.round(54*k)+z*Math.round(16*k),yy-4*k,Math.round(13*k),8*k);}
}
const sy=iy+Math.round(84*k)+3*lh+Math.round(8*k);
txt('기술1  '+ch.skills[0],ix,sy,Math.round(13*k),'#fff','left',0,null,'700');
txt('기술2  '+ch.skills[1],ix,sy+lh,Math.round(13*k),'#fff','left',0,null,'700');
txt('초필살  '+ch.moves.sup.name,ix,sy+lh*2,Math.round(13*k),'#ffd54a','left',0,null,'700');
const lbl=(mode==='2p'||mode==='tag')&&selStep===0?(mode==='tag'?'리더 확정 ▶':'P1 확정 ▶'):mode==='train'?'연습 시작':mode==='story'?'스토리 시작':mode==='survival'?'서바이벌 시작':mode==='net'?'상대 찾기':'대전 시작';
const go=()=>{
save();
if((mode==='2p'||mode==='tag')&&selStep===0){selStep=1;if(mode==='tag'&&sel2===sel)sel2=nextUn(sel,1);return;}
if(mode==='tag'&&sel2===sel){toast('서로 다른 캐릭터를 선택하세요');return;}
if(mode==='story'){startStory(sel);return;}
if(mode==='net'){mp.open();return;}
startMatch();
};
const cyc=d=>{opt.stg=(opt.stg+d+STG.length+1)%(STG.length+1);save();};
const sl='스테이지  '+(opt.stg>0?STG[opt.stg-1].n:'랜덤');
const showDif=mode!=='2p'&&mode!=='net';
const dl='난이도  ◀ '+DIFFS[diffIdx].n+' ▶';
const cd=d=>{diffIdx=(diffIdx+d+3)%3;save();};
const hint=mode==='story'?'◀ ▶ 캐릭터 선택  ·  보스전은 항상 최고 난이도':mode==='survival'?'◀ ▶ 캐릭터 선택  ·  연승할수록 난이도 상승':'◀ ▶ 캐릭터 선택   ENTER 확정';
if(PORT){
const bh=Math.round(56*u),sh=Math.round(46*u),y2=by+bh+8;
drawBtn(W/2-120,by,240,bh,lbl,go,{size:24});
if(showDif&&showStg){drawBtn(W/2-190,y2,185,sh,dl,()=>{cd(1);},{size:15,lr:cd});drawBtn(W/2+5,y2,185,sh,sl,()=>{cyc(1);},{size:15,lr:cyc});}
else if(showDif)drawBtn(W/2-130,y2,260,sh,dl,()=>{cd(1);},{size:19,lr:cd});
else if(showStg)drawBtn(W/2-130,y2,260,sh,sl,()=>{cyc(1);},{size:19,lr:cyc});
txt(hint,W/2,y2+sh+22,13,'#ffe9c9',null,0,null,'700');
}else{
drawBtn(540,by,400,52,lbl,go,{size:24});
if(showDif&&showStg){drawBtn(30,by,240,52,dl,()=>{cd(1);},{size:17,lr:cd});drawBtn(280,by,240,52,sl,()=>{cyc(1);},{size:17,lr:cyc});}
else if(showDif)drawBtn(30,by,300,52,dl,()=>{cd(1);},{size:19,lr:cd});
else if(showStg)drawBtn(30,by,300,52,sl,()=>{cyc(1);},{size:19,lr:cyc});
txt(hint,275,456,13,'#ffe9c9',null,0,null,'700');
}
drawBtn(24,24,110,40,'◀ 뒤로',backSel,{size:18});
}
function drawPauseUI(){
dimmer(0.6);
if(showSet){drawSet();return;}
if(G.train&&!G.tut){
const bw=PORT?340:300,bh=PORT?50:52,st=PORT?58:64;
const lx=PORT?(W-bw)/2:W/2-310,rx=PORT?lx:W/2+10;
const y0=PORT?Math.round((H-9*st)/2)+26:130,ry=PORT?y0+4*st:y0;
txt('PAUSE  ·  연습 모드',W/2,PORT?y0-40:70,PORT?30:40,'#fff',null,8,'#2b1d1a');
const cyc=d=>{dummyMode=(dummyMode+d+DUMMY.length)%DUMMY.length;};
drawBtn(lx,y0,bw,bh,'계속하기',()=>{togglePause();},{size:22});
drawBtn(lx,y0+st,bw,bh,'위치 초기화',()=>{resetF(G.f[0],650,1);resetF(G.f[1],950,-1);G.projs.length=0;G.noHit=0;},{size:22});
drawBtn(lx,y0+st*2,bw,bh,'더미  '+DUMMY[dummyMode],()=>{cyc(1);},{size:22,lr:cyc});
drawBtn(lx,y0+st*3,bw,bh,'더미 캐릭터  '+CHARS[dummyCi].name,()=>{dummyCi=(dummyCi+1)%NCH;G.f[1]=mkF(dummyCi,false);resetF(G.f[1],950,-1);G.projs.length=0;},{size:22});
drawBtn(rx,ry,bw,bh,'히트박스  '+(G.showBox?'ON':'OFF'),()=>{G.showBox=!G.showBox;},{size:22});
drawBtn(rx,ry+st,bw,bh,'게이지  '+(G.trainSp?'무한':'일반'),()=>{G.trainSp=!G.trainSp;},{size:22});
drawBtn(rx,ry+st*2,bw,bh,'설정',()=>{showSet=true;foc=0;},{size:22});
drawBtn(rx,ry+st*3,bw,bh,'캐릭터 선택',()=>{setScene('select');},{size:22});
drawBtn(rx,ry+st*4,bw,bh,'타이틀로',()=>{setScene('title');},{size:22});
return;
}
const by=PORT?Math.round(H*0.36):200;
txt('PAUSE',W/2,PORT?Math.round(H*0.28):130,PORT?60:70,'#fff',null,10,'#2b1d1a');
txt('난이도  '+DIFFS[aiLv].n,W/2,PORT?Math.round(H*0.28)+46:176,16,'#ffe9c9',null,3,'#000');
const bx=W/2-150;
drawBtn(bx,by,300,54,'계속하기',()=>{togglePause();},{size:24});
drawBtn(bx,by+66,300,54,'다시 시작',()=>{startMatch();},{size:24});
drawBtn(bx,by+132,300,54,'설정',()=>{showSet=true;foc=0;},{size:24});
drawBtn(bx,by+198,300,54,'타이틀로',()=>{setScene('title');},{size:24});
}
function drawStoryOver(){
const ry=PORT?Math.round(H*0.25):130;
txt('리모컨 뺏김',W/2,ry,PORT?66:84,'#ff5a4a',null,12,'#2a0000');
txt((ST.i+1)+'번째 방 / 6   ·   상대: '+CHARS[ST.seq[ST.i]].name,W/2,ry+62,22,'#fff',null,5,'#000');
const bx=W/2-160,by=ry+104;
if(ST.cont>0)drawBtn(bx,by,320,56,'이어서 도전  (남은 '+ST.cont+'회)',()=>{ST.cont--;ST.used++;mode='story';startMatch();},{size:21});
else txt('이어하기 횟수를 모두 사용했습니다',W/2,by+28,17,'#ffe9c9',null,3,'#000');
drawBtn(bx,by+68,320,56,'처음부터 다시',()=>{startStory(ST.ci);},{size:21});
drawBtn(bx,by+136,320,56,'타이틀로',()=>{setScene('title');},{size:21});
}
function drawStoryFin(){
const ry=PORT?Math.round(H*0.14):70,c=CHARS[ST.ci];
portrait(c,W/2,ry+(PORT?36:20),PORT?62:48,false);
const ty=ry+(PORT?118:96);
txt('채널권 완전 장악',W/2,ty,PORT?46:52,'#ffd54a',null,10,'#7a3a00');
txt('등급  '+RKL[ST.rank],W/2,ty+(PORT?58:54),PORT?40:42,'#fff',null,8,'#2b1d1a');
txt('이어하기 '+ST.used+'회 사용',W/2,ty+(PORT?100:94),16,'#ffe9c9',null,3,'#000');
let yy=ty+(PORT?136:128);
if(ST.unl>=0){
txt('새 가족 등장!',W/2,yy,PORT?28:26,(tick>>3)&1?'#7fe9ff':'#ffffff',null,6,'#0a2a55');
txt('해금: '+CHARS[ST.unl].name+'  ('+CHARS[ST.unl].tag+')',W/2,yy+32,18,'#fff',null,4,'#000');
yy+=PORT?64:62;
}
if(PORT){
drawBtn(W/2-150,yy+10,300,54,'타이틀로',()=>{setScene('title');},{size:22});
drawBtn(W/2-150,yy+76,300,54,'다시 도전',()=>{startStory(ST.ci);},{size:22});
}else{
drawBtn(W/2-310,Math.max(yy,440),300,52,'타이틀로',()=>{setScene('title');},{size:22});
drawBtn(W/2+10,Math.max(yy,440),300,52,'다시 도전',()=>{startStory(ST.ci);},{size:22});
}
}
function drawStory(){
curStage=ST.stg[Math.min(ST.i,5)];
drawStageBG(800,1);
dimmer(0.6);
const k=ST.kind;
if(k==='fin'){drawStoryFin();return;}
if(k==='over'){drawStoryOver();return;}
const oc=ST.seq[Math.min(ST.i,5)],ln=ST.lines[ST.li],sp=ln?ln.s:-1;
const r=PORT?72:100,py0=PORT?Math.round(H*0.22):222,lx=PORT?120:170,rx=PORT?W-120:W-170;
txt(k==='end'?'결말':(ST.i===5?'최종전: 엄마':(ST.i+1)+'번째 방 / 6'),W/2,36,PORT?24:28,'#ffd54a',null,6,'#2b1d1a');
if(k==='end'){portrait(CHARS[ST.ci],W/2,py0,r*1.25,false);}
else{
ctx.globalAlpha=(sp===ST.ci)?1:0.4;portrait(CHARS[ST.ci],lx,py0,r,false);
ctx.globalAlpha=(sp===oc)?1:0.4;portrait(CHARS[oc],rx,py0,r,true);
ctx.globalAlpha=1;
if(k==='pre')txt('VS',W/2,py0,PORT?40:56,'#fff',null,8,'#2b1d1a');
}
const pw=PORT?W-32:840,px=(W-pw)/2,ph=PORT?200:138,py=PORT?Math.round(H*(H<700?0.52:0.5)):372;
ctx.save();poly([px,py,px+pw,py,px+pw-10,py+ph,px+10,py+ph]);ctx.fillStyle='rgba(74,42,30,0.95)';ctx.fill();ctx.lineWidth=3;ctx.strokeStyle='#ffe14a';ctx.stroke();ctx.restore();
if(ln){
if(ln.s>=0){
const nmv=CHARS[ln.s].name;
ctx.save();poly([px+14,py-16,px+144,py-16,px+134,py+10,px+4,py+10]);ctx.fillStyle='#ffe14a';ctx.fill();ctx.restore();
txt(nmv,px+74,py-3,18,'#10102a',null,0,null,'900');
}
const mw=PORT?pw-44:pw-230,sz=PORT?19:22;
if(ST.wk!==ln.t+'|'+mw){ST.wk=ln.t+'|'+mw;ST.wl=wrapLines(ln.t,mw,sz);}
for(let i=0;i<ST.wl.length&&i<4;i++)txt(ST.wl[i],px+24,py+(PORT?36:36)+i*(PORT?27:30),sz,'#fff','left',0,null,'700');
}
if(PORT)drawBtn(W/2-80,py+ph-52,160,40,'다음 ▶',storyAdv,{size:18});
else drawBtn(px+pw-170,py+ph-52,150,38,'다음 ▶',storyAdv,{size:18});
drawBtn(W-134,20,110,34,'SKIP ▶▶',()=>{ST.li=ST.lines.length-1;storyAdv();},{size:14});
addHit(0,0,W,H,storyAdv);
}
function drawResult(){
if(mode==='survival'){
dimmer(0.6);
const ry=PORT?Math.round(H*0.24):120;
txt('온 가족 연속전',W/2,ry,PORT?56:70,'#ff5a4a',null,12,'#2a0000');
txt(SU.n+' 연승',W/2,ry+(PORT?74:80),PORT?58:64,'#ffd54a',null,10,'#7a3a00');
txt('최고 기록  '+SV.sb+'연승',W/2,ry+(PORT?130:140),22,'#fff',null,5,'#000');
const bx=W/2-150,by=ry+(PORT?170:180);
drawBtn(bx,by,300,54,'다시 도전',()=>{startMatch();},{size:24});
drawBtn(bx,by+66,300,54,'캐릭터 선택',()=>{setScene('select');},{size:24});
drawBtn(bx,by+132,300,54,'타이틀로',()=>{setScene('title');},{size:24});
return;
}

dimmer(0.55);
const win=G.wins[0]>G.wins[1],ry=PORT?Math.round(H*0.28):140;
ctx.save();ctx.translate(W/2,ry);
const gold=win||G.two;
txt(G.two?(win?'P1 WIN':'P2 WIN'):(win?'리모컨 획득':'뺏겼다'),0,0,PORT?84:96,gold?'#ffd54a':'#ff5a4a',null,12,gold?'#7a3a00':'#2a0000');
ctx.restore();
txt(G.tag?'TAG MATCH   '+G.wins[0]+' : '+G.wins[1]:G.f[0].ch.en+'  '+G.wins[0]+' : '+G.wins[1]+'  '+G.f[1].ch.en,W/2,ry+75,PORT?26:30,'#fff',null,6,'#000');
const bx=W/2-150,by=ry+120;
drawBtn(bx,by,300,54,'다시 대전',()=>{startMatch();},{size:24});
drawBtn(bx,by+66,300,54,'캐릭터 선택',()=>{setScene('select');},{size:24});
drawBtn(bx,by+132,300,54,'타이틀로',()=>{setScene('title');},{size:24});
}
