'use strict';
function drawTitle(){
curStage=titleStg;DEMOS[0].x=PORT?620:490;DEMOS[1].x=PORT?980:1110;
const cam=800;
let tz=1.15,ty=0,y0=242,bw=250,bh=48,st=56,lx=W/2-262,rx=W/2+12;
if(PORT){
bh=56;st=66;lx=(W-2*bw-10)/2;rx=lx+bw+10;ty=Math.round(H*0.12);
y0=H-4*st-36;GY=y0-30;HOR=GY-120;
tz=clamp((GY-(ty+215))/190,0.45,0.8);
}
drawStageBG(cam,tz);
ctx.save();ctx.translate(W/2,GY);ctx.scale(tz,tz);ctx.translate(-cam,0);
for(let i=0;i<2;i++){const f=DEMOS[i];ctx.fillStyle='rgba(0,0,0,0.45)';ctx.beginPath();ctx.ellipse(f.x,2,40,9,0,0,TAU);ctx.fill();}
ctx.save();ctx.globalAlpha=0.16;ctx.scale(1,-1);drawFighter(DEMOS[0],true);drawFighter(DEMOS[1],true);ctx.restore();
drawFighter(DEMOS[0],false);drawFighter(DEMOS[1],false);
ctx.restore();
ctx.drawImage(TTL,PORT?W/2-W*0.47:W/2-218,(PORT?Math.max(10,ty-70):4)+Math.sin(tick*0.05)*3,PORT?W*0.94:436,PORT?W*0.94*0.47:205);
if(showSet||showVs||showRec)dimmer(0.45);
if(showSet){drawSet();return;}
if(showVs){drawVs();return;}
if(showRec){drawRec();return;}
{
const tot=SV.w+SV.l;
txt('전적 '+SV.w+'승 '+SV.l+'패   ·   해금 '+(4+unlN())+'/8',W-16,PORT?16:20,13,'#fff3dc','right',4,'#2b1d1a','700');
}
drawBtn(lx,y0,bw,bh,'리모컨 뺏으러 가기',()=>{mode='story';setScene('select');},{size:24,sub:'방마다 한 명씩 · 끝판왕은 엄마'});
drawBtn(rx,y0,bw,bh,'가족 대전  ▶',()=>{showVs=true;foc=0;},{size:22,sub:'한 판 · 2대2 · 연속전 · 둘이서'});
drawBtn(lx,y0+st,bw,bh,'연습 모드',()=>{mode='train';setScene('select');},{size:24,sub:'소파에서 몰래 연습'});
drawBtn(rx,y0+st,bw,bh,opt.tut?'튜토리얼':'튜토리얼 ★',()=>{mode='tut';startMatch();},{size:24,sub:'기본 조작 익히기'});
if(!opt.tut&&((tick>>4)&1)){ctx.save();poly([rx+12,y0+st,rx+bw,y0+st,rx+bw-12,y0+st+bh,rx,y0+st+bh]);ctx.lineWidth=4;ctx.strokeStyle='#ffd54a';ctx.stroke();ctx.restore();}
drawBtn(lx,y0+st*2,bw,bh,'조작법',()=>{showHelp=true;},{size:24});
drawBtn(rx,y0+st*2,bw,bh,'설정',()=>{showSet=true;foc=0;},{size:24});
drawBtn(lx,y0+st*3,bw,bh,'친구와 쟁탈전',()=>{mode='net';setScene('select');},{size:24,sub:'친구 코드 · 무작위 · AI'});
drawBtn(rx,y0+st*3,bw,bh,'기록 · 저장',()=>{showRec=true;foc=0;},{size:22,sub:'전적 · 세이브 파일'});
if((tick>>5)&1)txt('PRESS  ENTER  /  TOUCH',W/2,PORT?H-14:520,16,'#fff',null,4,'#2b1d1a');
if(showHelp)drawHelp();
}
function drawTutHUD(){
if(TS.done)return;
const s=TUT[TS.i],ok=TS.wait>0;
const px=PORT?16:W/2-250,py=PORT?112:98,pw=PORT?W-112:500,ph=PORT?84:70,cx=px+pw/2;
ctx.save();
poly([px,py,px+pw,py,px+pw-10,py+ph,px+10,py+ph]);
ctx.fillStyle=ok?'rgba(30,110,60,0.9)':'rgba(16,12,44,0.88)';ctx.fill();
ctx.lineWidth=2;ctx.strokeStyle=ok?'#8be04a':'#2ef2ff';ctx.stroke();
ctx.restore();
txt((TS.i+1)+'/'+TUT.length+'   '+s.n+(ok?'  ✓':''),cx,py+(PORT?18:16),PORT?17:19,ok?'#c8ffb0':'#ffd54a',null,0,null,'900');
txt(typeof s.d==='function'?s.d():s.d,cx,py+(PORT?42:38),PORT?13:14,'#fff',null,0,null,'700');
txt(isTouch?s.m:s.k,cx,py+(PORT?66:58),PORT?13:14,'#7fe9ff',null,0,null,'700');
const bx=PORT?W-88:W-134,by=PORT?142:100,bw=PORT?72:76,bh=34;
ctx.save();poly([bx,by,bx+bw,by,bx+bw,by+bh,bx,by+bh]);ctx.fillStyle='rgba(20,14,50,0.8)';ctx.fill();ctx.lineWidth=2;ctx.strokeStyle='#fff';ctx.stroke();ctx.restore();
txt('SKIP ▶',bx+bw/2,by+bh/2+1,14,'#fff',null,0,null,'900');
addHit(bx,by,bw,bh,tutSkip);
}
function drawTutDone(){
dimmer(0.6);
const ry=PORT?Math.round(H*0.28):130;
txt('튜토리얼 완료!',W/2,ry,PORT?44:54,'#ffd54a',null,10,'#7a3a00');
txt('이제 실전에 도전해 보세요',W/2,ry+54,22,'#fff',null,5,'#000');
const bx=W/2-150,by=ry+90;
drawBtn(bx,by,300,54,'대전 시작',()=>{mode='vs';startMatch();},{size:24});
drawBtn(bx,by+66,300,54,'연습 모드',()=>{mode='train';startMatch();},{size:24});
drawBtn(bx,by+132,300,54,'다시 보기',()=>{startMatch();},{size:24});
drawBtn(bx,by+198,300,54,'타이틀로',()=>{setScene('title');},{size:24});
}
