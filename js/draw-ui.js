'use strict';
function txt(s,x,y,size,col,align,sw,sc,style){
ctx.font=(style||'400')+' '+size+'px '+FONT;
ctx.textAlign=align||'center';ctx.textBaseline='middle';ctx.lineJoin='round';
if(sw){ctx.lineWidth=sw;ctx.strokeStyle=sc||'#000';ctx.strokeText(s,x,y);}
ctx.fillStyle=col;ctx.fillText(s,x,y);
}
function poly(pts){ctx.beginPath();ctx.moveTo(pts[0],pts[1]);for(let i=2;i<pts.length;i+=2)ctx.lineTo(pts[i],pts[i+1]);ctx.closePath();}
function drawBtn(x,y,w,h,label,a,o){
o=o||{};
const nav=!o.nonav;
const idx=nav?navN++:-1;
btns.push({x,y,w,h,a,nav,lr:o.lr});
const on=nav&&idx===foc,sk=12;
ctx.save();
poly([x+sk,y,x+w,y,x+w-sk,y+h,x,y+h]);
const g=ctx.createLinearGradient(x,y,x+w,y);
if(on){g.addColorStop(0,'#ffe14a');g.addColorStop(1,'#ffc21e');}else{g.addColorStop(0,'#e8583a');g.addColorStop(1,'#d9432f');}
ctx.fillStyle=g;ctx.fill();
ctx.lineWidth=4;ctx.strokeStyle='#2b1d1a';ctx.stroke();
if(o.sub){
txt(label,x+w/2,y+h*0.37,Math.min(o.size||24,22),on?'#2b1d1a':'#fff',null,0,null,'900');
txt(o.sub,x+w/2,y+h*0.74,11,on?'#6b3a1a':'#ffe3c9',null,0,null,'700');
}else txt(label,x+w/2,y+h/2+1,o.size||24,on?'#2b1d1a':'#fff',null,0,null,'900');
ctx.restore();
}
function addHit(x,y,w,h,a){btns.push({x,y,w,h,a,nav:false});}
function dimmer(a){ctx.fillStyle='rgba(60,32,22,'+a+')';ctx.fillRect(0,0,W,H);}

function mkDemo(ci,x,face){return {ch:CHARS[ci],x,face,h:0,vh:0,vx:0,state:'idle',t:0,move:null,next:rnd(40,90),hp:1,crouchHit:false,crouchBlock:false,lrec:4,idx:0};}
const DEMOS=[mkDemo(0,600,1),mkDemo(1,1000,-1)],SELD=CHARS.map((c,i)=>mkDemo(i,0,1));
const DEMO_ORDER=['p','k','cp','s1','ck','s2'];
function demoStep(f,cycle){
f.t++;
if(f.state==='atk'){
const m=f.move;
if(m.launch&&f.t>m.su){const tt=f.t-m.su;f.h=Math.max(0,m.launch.vh*tt-0.425*tt*tt);}
if(f.t>=m.su+m.ac+m.rec+(m.launch?18:0)){f.state='idle';f.t=0;f.h=0;f.move=null;}
}else if(f.t>f.next){
const k=cycle?DEMO_ORDER[f.idx++%DEMO_ORDER.length]:DEMO_ORDER[(Math.random()*DEMO_ORDER.length)|0];
f.move=f.ch.moves[k];f.state='atk';f.t=0;f.next=rnd(30,70);
}
}

function hpBar(f,x,w,right){
const y=24,h=24,sk=12,fr=f.hp/f.max;
ctx.save();
if(!right)poly([x+sk,y,x+w,y,x+w-sk,y+h,x,y+h]);else poly([x,y,x+w-sk,y,x+w,y+h,x+sk,y+h]);
ctx.fillStyle='#5a3426';ctx.fill();
ctx.clip();
const tw=w*f.disp,rw=w*fr;
ctx.fillStyle='#fff';
if(right)ctx.fillRect(x+w-tw,y,tw,h);else ctx.fillRect(x,y,tw,h);
const col=fr>0.5?'#8be04a':fr>0.25?'#f5c42e':((tick>>3)&1?'#ff3b3b':'#ff7a5a');
ctx.fillStyle=col;
if(right)ctx.fillRect(x+w-rw,y,rw,h);else ctx.fillRect(x,y,rw,h);
ctx.fillStyle='rgba(255,255,255,0.28)';
if(right)ctx.fillRect(x+w-rw,y,rw,h*0.45);else ctx.fillRect(x,y,rw,h*0.45);
ctx.restore();
ctx.save();
if(!right)poly([x+sk,y,x+w,y,x+w-sk,y+h,x,y+h]);else poly([x,y,x+w-sk,y,x+w,y+h,x+sk,y+h]);
ctx.lineWidth=3;ctx.strokeStyle='#e9e6ff';ctx.stroke();
ctx.restore();
}
function spBar(f,x,w,right){
const y=80,h=8,fr=f.sp/100,rdy=f.sp>=100;
ctx.fillStyle='rgba(74,42,30,0.85)';ctx.fillRect(x,y,w,h);
ctx.fillStyle=rdy?((tick>>2)&1?'#fff1a0':'#ffd54a'):'#35c8ff';
if(right)ctx.fillRect(x+w-w*fr,y,w*fr,h);else ctx.fillRect(x,y,w*fr,h);
ctx.strokeStyle='#e9e6ff';ctx.lineWidth=1.5;ctx.strokeRect(x,y,w,h);
if(rdy){if(right)txt('MAX',x-8,y+4,12,'#ffd54a','right',3,'#000');else txt('MAX',x+w+8,y+4,12,'#ffd54a','left',3,'#000');}
}
function drawBoxes(a,b){
ctx.save();ctx.lineWidth=2;
const fs=[a,b];
for(let i=0;i<2;i++){
const f=fs[i];
if(!NOHIT[f.state]){hurtRect(f,HR);ctx.strokeStyle='#39ff7a';ctx.strokeRect(HR.x1,HR.y1,HR.x2-HR.x1,HR.y2-HR.y1);}
if(f.state==='atk'&&f.move&&f.move.box){
hitRect(f,f.move,HR);
ctx.strokeStyle=(f.t>=f.move.su&&f.t<f.move.su+f.move.ac)?'#ff3b3b':'rgba(255,200,60,0.5)';
ctx.strokeRect(HR.x1,HR.y1,HR.x2-HR.x1,HR.y2-HR.y1);
}
}
ctx.strokeStyle='#ff8c3b';
for(let i=0;i<G.projs.length;i++){const p=G.projs[i];ctx.strokeRect(p.x-p.m.w/2,-p.y-p.m.h/2,p.m.w,p.m.h);}
ctx.restore();
}
function drawTrainHUD(){
const ty=PORT?112:82,ky=PORT?132:104,kx=PORT?(W-280)/2:24,dy=PORT?176:146;
txt('TRAINING',W/2,ty,16,'#7fe9ff',null,3,'#000');
const ks=[['←',pit.l],['→',pit.r],['↑',pit.u],['↓',pit.d],['P',pit.p],['K',pit.k],['1',pit.s1],['2',pit.s2],['T',pit.t],['S',pit.sup]];
for(let i=0;i<ks.length;i++){
const x=kx+i*28,y=ky;
ctx.fillStyle=ks[i][1]?'#ffd54a':'rgba(10,8,30,0.7)';ctx.fillRect(x,y,24,22);
ctx.strokeStyle='#e9e6ff';ctx.lineWidth=1.5;ctx.strokeRect(x,y,24,22);
txt(ks[i][0],x+12,y+12,12,ks[i][1]?'#000':'#fff',null,0,null,'700');
}
txt('더미: '+DUMMY[dummyMode],PORT?W/2:24,dy,14,'#ffe9c9',PORT?null:'left',3,'#000');
if(G.tShow>0)txt(G.tHits+' HIT   '+G.tDmg+' DMG',W/2,PORT?GY+40:486,PORT?26:32,'#ffd54a',null,6,'#000');
txt('일시정지(ESC)에서 더미 · 히트박스 · 게이지 설정',W/2,PORT?H-16:524,PORT?12:13,'#ffe9c9',null,3,'#000');
}
function drawSuper(){
const k=G.sflash/34,cy=PORT?GY-150:240,ch=G.sch,gl=ch?ch.col.glow:'#ffd54a',R=G.sside>0;
ctx.save();
ctx.globalCompositeOperation='lighter';
ctx.strokeStyle='rgba(255,255,255,0.35)';ctx.lineWidth=3;ctx.beginPath();
for(let i=0;i<22;i++){const an=i*TAU/22+tick*0.02,r1=140+(i%3)*30,r2=r1+300+(i%4)*60;ctx.moveTo(W/2+Math.cos(an)*r1,cy+10+Math.sin(an)*r1*0.6);ctx.lineTo(W/2+Math.cos(an)*r2,cy+10+Math.sin(an)*r2*0.6);}
ctx.stroke();
ctx.restore();
const g=ctx.createLinearGradient(0,0,W,0);
g.addColorStop(0,gl+'00');g.addColorStop(0.5,gl+'d9');g.addColorStop(1,gl+'00');
ctx.fillStyle=g;ctx.fillRect(0,cy-44,W,86);
const ent=Math.min(1,(1-k)*4),ext=Math.max(0,(k-0.8)/0.2);
if(ch){
const hs=PORT?3:4.6,hx=(R?W*0.84:W*0.16)+(R?1:-1)*((1-ent)*320+ext*320);
ctx.save();ctx.translate(hx,cy+14);ctx.scale(R?-hs:hs,hs);
ctx.globalAlpha=Math.min(1,ent*1.5);
drawHead(ch,0,0,tick,2,false);
ctx.restore();
}
const sx=W/2+(R?-1:1)*(PORT?30:70)-ext*(R?-500:500);
txt(G.sname,sx,cy,PORT?44:56,'#fff',null,8,'#000');
}
function portrait(ch,cx,cy,r,flip){
ctx.save();
ctx.translate(cx,cy);
ctx.beginPath();ctx.arc(0,0,r,0,TAU);ctx.closePath();
const g=ctx.createLinearGradient(0,-r,0,r);g.addColorStop(0,ch.col.glow);g.addColorStop(1,'#fff3dc');
ctx.fillStyle=g;ctx.fill();
ctx.save();ctx.clip();
ctx.scale(flip?-1:1,1);
const s=r/26;
ctx.scale(s*1.1,s*1.1);
drawHead(ch,-2,8,tick);
ctx.restore();
ctx.lineWidth=3;ctx.strokeStyle='#fff';ctx.beginPath();ctx.arc(0,0,r,0,TAU);ctx.stroke();
ctx.restore();
}
