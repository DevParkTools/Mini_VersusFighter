'use strict';
function drawFight(){
curStage=G.stage;
const cam=G.cam,ccx=lerpI(cam.px,cam.x),ccz=lerpI(cam.pz,cam.z);
drawStageBG(ccx,ccz);
if(G.sflash>0)dimmer(0.6);
ctx.save();
const sh=opt.shake?G.shake:0,sx=sh>0?(sndRand()-0.5)*sh:0,sy=sh>0?(sndRand()-0.5)*sh:0;
ctx.translate(W/2+sx,GY+sy);ctx.scale(ccz,ccz);ctx.translate(-ccx,0);
const f0=G.f[0],f1=G.f[1],ox0=f0.x,oh0=f0.h,ox1=f1.x,oh1=f1.h;
f0.x=lerpI(f0.px,ox0);f0.h=lerpI(f0.ph,oh0);f1.x=lerpI(f1.px,ox1);f1.h=lerpI(f1.ph,oh1);
const pxs=[];
for(let i=0;i<G.projs.length;i++){const pp=G.projs[i];pxs.push(pp.x);pp.x=lerpI(pp.px,pp.x);}
drawWorld(f0,f1);
if(G.showBox)drawBoxes(f0,f1);
f0.x=ox0;f0.h=oh0;f1.x=ox1;f1.h=oh1;
for(let i=0;i<G.projs.length;i++)G.projs[i].x=pxs[i];
ctx.restore();
if(DPGfx.on){
const bk=G.sflash>0?Math.min(1,G.sflash/20):G.phase==='ko'&&G.pt<30?1-G.pt/30:0;
if(bk>0)DPGfx.radial(ctx,(W/2+((f0.x+f1.x)/2-ccx)*ccz)*S,(GY-90*ccz)*S,bk);
}
drawHUD();
if(G.sflash>0)drawSuper();
if(G.tut)drawTutHUD();else if(G.train)drawTrainHUD();
}
function drawWorld(a,b){
const fs=[a,b];
for(let i=0;i<2;i++){
const f=fs[i],sc=Math.max(0.4,1-f.h/420);
ctx.fillStyle='rgba(0,0,0,0.45)';ctx.beginPath();ctx.ellipse(f.x,2,40*sc,9*sc,0,0,TAU);ctx.fill();
}
const first=a.state==='atk'?b:a,second=first===a?b:a;
ctx.save();ctx.globalAlpha=0.16;ctx.scale(1,-1);drawFighter(first,true);drawFighter(second,true);ctx.restore();
ctx.save();ctx.globalCompositeOperation='lighter';drawAura(a);drawAura(b);ctx.restore();
drawFighter(first,false);drawFighter(second,false);
if(DPGfx.on)for(let i=0;i<2;i++){const f=fs[i],sp=f.move&&f.move.sp;RIBS[i].draw(ctx,sp?22:14,f.ch.col.glow,sp?0.8:0.6,'#ffffff');}
for(let i=0;i<2;i++){
const f=fs[i];
if(f.state==='atk'&&f.move&&f.move.box&&f.t>=f.move.su&&f.t<f.move.su+f.move.ac){
hitRect(f,f.move,HR);
const g=ctx.createLinearGradient(HR.x1,0,HR.x2,0);
const c1=f.face>0?0:1;
g.addColorStop(c1,'rgba(255,255,255,0)');g.addColorStop(1-c1,'rgba(255,255,255,0.45)');
ctx.fillStyle=g;ctx.beginPath();ctx.ellipse((HR.x1+HR.x2)/2,(HR.y1+HR.y2)/2,(HR.x2-HR.x1)/2,Math.max(8,(HR.y2-HR.y1)/2),0,0,TAU);ctx.fill();
}
}
for(let i=0;i<G.projs.length;i++)drawProj(G.projs[i]);
for(let i=0;i<G.parts.length;i++){
const p=G.parts[i],e=PT[p.col];
ctx.globalAlpha=Math.max(0,p.life/p.max);
if(e){const k=p.sz*0.13/3;ctx.drawImage(ATL,e[0],e[1],e[2],e[3],p.x-e[2]*k/2,p.y-e[3]*k/2,e[2]*k,e[3]*k);}
else{ctx.fillStyle=p.col;ctx.fillRect(p.x-p.sz/2,p.y-p.sz/2,p.sz,p.sz);}
}
ctx.globalAlpha=1;
for(let i=0;i<G.fx.length;i++){
const e=G.fx[i],k=e.t/e.max;
if(e.type==='star'&&e.id){
drawHitFx(e,k);
}else if(e.type==='star'){
ctx.save();ctx.translate(e.x,e.y);ctx.globalAlpha=1-k;ctx.strokeStyle=e.col;ctx.lineWidth=3;ctx.beginPath();
for(let j=0;j<8;j++){const an=j*TAU/8+0.3,r1=e.sz*0.15+e.sz*k*0.4,r2=e.sz*0.3+e.sz*k*0.7;ctx.moveTo(Math.cos(an)*r1,Math.sin(an)*r1);ctx.lineTo(Math.cos(an)*r2,Math.sin(an)*r2);}
ctx.stroke();ctx.beginPath();ctx.arc(0,0,e.sz*0.5*k+6,0,TAU);ctx.stroke();ctx.restore();
}else{
ctx.save();ctx.globalAlpha=1-k*k;txt(e.txt,e.x,e.y-k*30,26,e.col,null,5,'#000');ctx.restore();
}
}
}
function drawHitFx(e,k){
const id=e.id,z=e.sz,pc=PCOL[id];
ctx.save();ctx.translate(e.x,e.y);ctx.globalAlpha=1-k*k;ctx.lineCap='round';ctx.lineJoin='round';
if(id==='haran'){
const r=z*(0.5+k*0.5);
for(let i=-1;i<=1;i++){
ctx.strokeStyle=pc[1];ctx.lineWidth=8*(1-k);ctx.beginPath();ctx.moveTo(-r,-r+i*z*0.34);ctx.lineTo(r,r+i*z*0.34);ctx.stroke();
ctx.strokeStyle='#fff6d0';ctx.lineWidth=3*(1-k);ctx.stroke();
}
}else if(id==='kai'){
ctx.strokeStyle=pc[0];ctx.lineWidth=5*(1-k)+1;
for(let j=0;j<4;j++){
const an=j*TAU/4+0.6,r=z*(0.4+k*0.6);
ctx.beginPath();ctx.moveTo(0,0);
for(let q=1;q<=4;q++){const rr=r*q/4,o=(q&1?1:-1)*8;ctx.lineTo(Math.cos(an)*rr-Math.sin(an)*o,Math.sin(an)*rr+Math.cos(an)*o);}
ctx.stroke();
}
ctx.strokeStyle=pc[1];ctx.lineWidth=2;ctx.beginPath();ctx.arc(0,0,z*0.3*k+4,0,TAU);ctx.stroke();
}else if(id==='gaon'){
ctx.strokeStyle=pc[1];ctx.lineWidth=7*(1-k)+1;ctx.beginPath();ctx.ellipse(0,0,z*(0.3+k*0.9),z*(0.3+k*0.9)*0.45,0,0,TAU);ctx.stroke();
ctx.fillStyle=pc[0];
for(let j=0;j<6;j++){const an=j*TAU/6+0.4,r=z*(0.3+k*0.7);ctx.fillRect(Math.cos(an)*r-4,Math.sin(an)*r-4-k*14,8,8);}
}else if(id==='soyul'){
ctx.strokeStyle=pc[1];ctx.lineWidth=5*(1-k)+1;
for(let j=0;j<3;j++){const an=j*TAU/3+k*2,r=z*(0.35+k*0.55);ctx.beginPath();ctx.arc(0,0,r,an,an+1.3);ctx.stroke();}
ctx.fillStyle=pc[2];ctx.beginPath();ctx.arc(0,0,5*(1-k)+1,0,TAU);ctx.fill();
}else if(id==='hangyeol'){
ctx.strokeStyle=pc[0];
for(let q=0;q<2;q++){
const r=z*(0.25+k*0.6)*(1+q*0.5);ctx.lineWidth=4*(1-k)+1;ctx.beginPath();
for(let i=0;i<=6;i++){const a=i*TAU/6+0.5;const x=Math.cos(a)*r,y=Math.sin(a)*r;if(i===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);}
ctx.stroke();
}
}else if(id==='ray'){
const r=z*(0.3+k*0.6);
ctx.strokeStyle=pc[0];ctx.lineWidth=4*(1-k)+1;ctx.setLineDash([7,6]);ctx.beginPath();ctx.arc(0,0,r,k*3,k*3+TAU);ctx.stroke();ctx.setLineDash([]);
ctx.strokeStyle=pc[1];ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-r*1.2,0);ctx.lineTo(r*1.2,0);ctx.moveTo(0,-r*1.2);ctx.lineTo(0,r*1.2);ctx.stroke();
}else if(id==='mir'){
ctx.fillStyle=pc[0];
for(let j=0;j<7;j++){const an=j*TAU/7+0.3,r=z*(0.3+k*0.7),x=Math.cos(an)*r,y=Math.sin(an)*r;ctx.beginPath();ctx.moveTo(x,y-7*(1-k));ctx.lineTo(x+5*(1-k),y);ctx.lineTo(x,y+7*(1-k));ctx.lineTo(x-5*(1-k),y);ctx.closePath();ctx.fill();}
ctx.strokeStyle=pc[2];ctx.lineWidth=3*(1-k)+1;ctx.beginPath();ctx.arc(0,0,z*0.4*k+6,0,TAU);ctx.stroke();
}else if(id==='hyeok'){
const r=z*(0.4+k*0.5);
ctx.strokeStyle=pc[0];ctx.lineWidth=6*(1-k)+1;ctx.beginPath();ctx.moveTo(-r,-r);ctx.lineTo(r,r);ctx.moveTo(r,-r);ctx.lineTo(-r,r);ctx.stroke();
ctx.strokeStyle=pc[1];ctx.lineWidth=2;ctx.stroke();
ctx.fillStyle=pc[2];ctx.beginPath();ctx.arc(0,0,z*0.45*(1+k),0,TAU);ctx.globalAlpha=(1-k)*0.5;ctx.fill();
}else if(id==='zero'){
ctx.fillStyle=pc[0];
for(let j=0;j<8;j++){const an=j*TAU/8+0.2,r1=z*0.12,r2=z*(0.4+k*0.8),w=0.16;ctx.beginPath();ctx.moveTo(Math.cos(an-w)*r1,Math.sin(an-w)*r1);ctx.lineTo(Math.cos(an)*r2,Math.sin(an)*r2);ctx.lineTo(Math.cos(an+w)*r1,Math.sin(an+w)*r1);ctx.closePath();ctx.fill();}
ctx.strokeStyle=pc[1];ctx.lineWidth=3*(1-k)+1;ctx.beginPath();ctx.arc(0,0,z*0.4*k+6,0,TAU);ctx.stroke();
}
ctx.restore();
}
