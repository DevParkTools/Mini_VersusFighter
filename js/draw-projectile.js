'use strict';
function drawProjSkin(p,oid,kind){
const fl=Math.sin(tick*0.4);
if(oid==='haran'&&kind==='fire'){
const g=ctx.createRadialGradient(0,0,4,0,0,44);g.addColorStop(0,'rgba(255,230,120,0.9)');g.addColorStop(1,'rgba(255,90,20,0)');
ctx.globalCompositeOperation='lighter';ctx.fillStyle=g;ctx.fillRect(-60,-60,120,120);
for(let i=1;i<5;i++){ctx.fillStyle='rgba(255,140,40,'+(0.3-i*0.05)+')';ctx.beginPath();ctx.arc(-i*14,Math.sin(tick*0.4+i)*3,20-i*3,0,TAU);ctx.fill();}
ctx.globalCompositeOperation='source-over';
spr(AT.pj_tiger,0,0);
return true;
}
if(oid==='zero'&&kind==='fire'){
const g=ctx.createRadialGradient(0,0,4,0,0,46);g.addColorStop(0,'rgba(255,90,110,0.9)');g.addColorStop(1,'rgba(160,0,40,0)');
ctx.globalCompositeOperation='lighter';ctx.fillStyle=g;ctx.fillRect(-60,-60,120,120);
for(let i=1;i<5;i++){ctx.fillStyle='rgba(255,40,70,'+(0.3-i*0.05)+')';ctx.beginPath();ctx.arc(-i*14,Math.sin(tick*0.4+i)*3,20-i*3,0,TAU);ctx.fill();}
ctx.globalCompositeOperation='source-over';
spr(AT.pj_zfire,0,0);
return true;
}
if(oid==='kai'&&kind==='bolt'){
ctx.globalCompositeOperation='lighter';ctx.lineCap='round';
ctx.strokeStyle='rgba(70,240,255,0.35)';ctx.lineWidth=10;
for(let i=-1;i<=1;i++)for(let k=1;k<3;k++){ctx.beginPath();ctx.moveTo(-14-k*16,i*15-17);ctx.quadraticCurveTo(10-k*16,i*15-2,-2-k*16,i*15+19);ctx.stroke();}
ctx.globalCompositeOperation='source-over';
spr(AT.pj_claw,0,0);
return true;
}
if(oid==='gaon'&&kind==='quake'){
const qw=p.m.w,qh=p.m.h;
for(let i=0;i<5;i++)sprR(AT.pj_rock,-qw/2+i*qw/4,qh/2-30*qh*(i%2?0.6:0.98)/58,0,1,qh*(i%2?0.6:0.98)/58);
ctx.fillStyle='rgba(255,193,61,0.8)';ctx.fillRect(-qw/2,qh/2-5,qw,5);
return true;
}
if(oid==='soyul'&&kind==='knife'){
ctx.rotate(tick*0.5);
ctx.globalCompositeOperation='lighter';
const g=ctx.createRadialGradient(0,0,2,0,0,26);g.addColorStop(0,'rgba(255,150,210,0.7)');g.addColorStop(1,'rgba(255,100,190,0)');ctx.fillStyle=g;ctx.fillRect(-28,-28,56,56);
ctx.globalCompositeOperation='source-over';
spr(AT.pj_moon,0,0);
return true;
}
if(oid==='hyeok'&&kind==='knife'){
sprR(AT.pj_bat,0,0,0,1,0.85+Math.sin(tick*0.7)*0.25);
return true;
}
if(oid==='hangyeol'&&kind==='wave'){
ctx.globalCompositeOperation='lighter';
ctx.strokeStyle='rgba(125,255,176,0.55)';ctx.lineWidth=10;
for(let k=0;k<2;k++){
const r=26-k*8,rot=tick*0.05+k;
ctx.beginPath();
for(let i=0;i<=6;i++){const a=i*TAU/6+rot;const x=Math.cos(a)*r-k*12,y=Math.sin(a)*r;if(i===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);}
ctx.stroke();
}
ctx.globalCompositeOperation='source-over';
sprR(AT.pj_hex,0,0,tick*0.05,1,1);
return true;
}
if(oid==='ray'&&kind==='orb'){
const rr=p.m.w*0.5;
const g=ctx.createRadialGradient(0,0,rr*0.2,0,0,rr*1.3);g.addColorStop(0,'rgba(255,255,255,0.95)');g.addColorStop(0.45,'rgba(61,255,200,0.75)');g.addColorStop(1,'rgba(61,255,200,0)');
ctx.globalCompositeOperation='lighter';ctx.fillStyle=g;ctx.fillRect(-rr*1.4,-rr*1.4,rr*2.8,rr*2.8);
ctx.globalCompositeOperation='source-over';
sprR(AT.pj_gear,0,0,tick*0.12,rr*0.78/21,rr*0.78/21);
return true;
}
if(oid==='ray'&&kind==='bolt'){
for(let i=-1;i<=1;i++){
const y=i*10,x=-i*i*9;
spr(AT.pj_feather,x,y);
}
return true;
}
if(oid==='mir'){
ctx.globalCompositeOperation='lighter';
const g=ctx.createRadialGradient(10,0,2,10,0,40);g.addColorStop(0,'rgba(125,224,192,0.5)');g.addColorStop(1,'rgba(125,224,192,0)');ctx.fillStyle=g;ctx.fillRect(-40,-40,100,80);
ctx.globalCompositeOperation='source-over';
for(let i=0;i<8;i++){
const x=-44+i*9,y=Math.sin(tick*0.4+i*0.8)*9;
const k=(5+i*0.6)/8;
sprR(i%2?AT.pj_ball2:AT.pj_ball1,x,y,0,k,k);
}
spr(AT.pj_dhead,32,Math.sin(tick*0.4+6.4)*9);
return true;
}
if(oid==='zero'&&kind==='orb'){
const rr=p.m.w*0.5;
const g=ctx.createRadialGradient(0,0,rr*0.2,0,0,rr*1.3);g.addColorStop(0,'rgba(255,255,255,0.9)');g.addColorStop(0.45,'rgba(255,42,74,0.8)');g.addColorStop(1,'rgba(255,42,74,0)');
ctx.globalCompositeOperation='lighter';ctx.fillStyle=g;ctx.fillRect(-rr*1.4,-rr*1.4,rr*2.8,rr*2.8);
ctx.globalCompositeOperation='source-over';
sprR(AT.pj_zorb,0,0,tick*0.08,rr*1.35/33,rr*1.35/33);
return true;
}
if(oid==='zero'&&kind==='bolt'){
ctx.globalCompositeOperation='lighter';
ctx.strokeStyle='rgba(255,42,74,0.55)';ctx.lineWidth=14;ctx.beginPath();ctx.moveTo(-36,0);
for(let i=0;i<6;i++)ctx.lineTo(-36+i*14,((i+((tick>>1)&1))&1?-10:10));
ctx.stroke();ctx.strokeStyle='#ffe0e6';ctx.lineWidth=4;ctx.stroke();
ctx.globalCompositeOperation='source-over';
spr(AT.pj_ball3,34,0);
return true;
}
return false;
}
function drawProj(p){
const bs=(p.m.kind==='fire'&&p.m.w>100)?2.2:1;
ctx.save();ctx.translate(p.x,-p.y);ctx.scale(p.dir*bs,bs);
if(p.owner&&drawProjSkin(p,p.owner.ch.id,p.m.kind)){
}else if(p.m.kind==='fire'){
let g=ctx.createRadialGradient(0,0,4,0,0,44);g.addColorStop(0,'rgba(255,230,120,0.9)');g.addColorStop(1,'rgba(255,90,20,0)');
ctx.globalCompositeOperation='lighter';
ctx.fillStyle=g;ctx.fillRect(-60,-60,120,120);
for(let i=1;i<5;i++){ctx.fillStyle='rgba(255,140,40,'+(0.3-i*0.05)+')';ctx.beginPath();ctx.arc(-i*14,Math.sin(tick*0.4+i)*3,20-i*3,0,TAU);ctx.fill();}
ctx.globalCompositeOperation='source-over';
ctx.fillStyle='#ffb347';ctx.beginPath();ctx.arc(0,0,20,0,TAU);ctx.fill();
ctx.fillStyle='#fff6c8';ctx.beginPath();ctx.arc(2,0,11,0,TAU);ctx.fill();
}else if(p.m.kind==='knife'){
ctx.rotate(tick*0.6);
const kc=p.owner&&p.owner.ch.id==='hyeok';
ctx.fillStyle=kc?'#e6c8ff':'#ffd0ea';ctx.fillRect(-16,-3,32,6);
ctx.fillStyle=kc?'#b84dff':'#ff5fb0';ctx.fillRect(-16,-3,10,6);
}else if(p.m.kind==='wave'){
ctx.globalCompositeOperation='lighter';
ctx.strokeStyle='rgba(125,255,176,0.55)';ctx.lineWidth=12;ctx.beginPath();ctx.arc(-6,0,30,-1.2,1.2);ctx.stroke();
ctx.strokeStyle='#eafff2';ctx.lineWidth=4;ctx.beginPath();ctx.arc(-6,0,30,-1.2,1.2);ctx.stroke();
ctx.strokeStyle='rgba(125,255,176,0.35)';ctx.lineWidth=8;ctx.beginPath();ctx.arc(-26,0,30,-1,1);ctx.stroke();
ctx.globalCompositeOperation='source-over';
}else if(p.m.kind==='orb'){
const zr=p.owner&&p.owner.ch.id==='zero',oc=zr?'255,42,74':'61,255,200',rr=p.m.w*0.5;
let g2=ctx.createRadialGradient(0,0,rr*0.2,0,0,rr*1.3);g2.addColorStop(0,'rgba(255,255,255,0.95)');g2.addColorStop(0.45,'rgba('+oc+',0.75)');g2.addColorStop(1,'rgba('+oc+',0)');
ctx.globalCompositeOperation='lighter';
ctx.fillStyle=g2;ctx.fillRect(-rr*1.4,-rr*1.4,rr*2.8,rr*2.8);
ctx.strokeStyle='rgba('+oc+',0.8)';ctx.lineWidth=3;ctx.beginPath();ctx.arc(0,0,rr*0.8,tick*0.2,tick*0.2+4);ctx.stroke();
ctx.globalCompositeOperation='source-over';
}else if(p.m.kind==='quake'){
const qw=p.m.w,qh=p.m.h;
ctx.fillStyle='rgba(255,176,46,0.88)';ctx.beginPath();ctx.moveTo(-qw/2,qh/2);ctx.lineTo(-qw/4,-qh*0.1);ctx.lineTo(qw/6,-qh/2);ctx.lineTo(qw/2,qh/2);ctx.closePath();ctx.fill();
ctx.fillStyle='#fff3c0';ctx.beginPath();ctx.moveTo(-qw/4,qh/2);ctx.lineTo(0,-qh/4);ctx.lineTo(qw/4,qh/2);ctx.closePath();ctx.fill();
}else{
ctx.globalCompositeOperation='lighter';
ctx.strokeStyle='rgba(70,240,255,0.5)';ctx.lineWidth=14;ctx.beginPath();ctx.moveTo(-36,0);
for(let i=0;i<6;i++)ctx.lineTo(-36+i*14,((i+((tick>>1)&1))&1?-10:10));
ctx.stroke();
ctx.strokeStyle='#e8ffff';ctx.lineWidth=4;ctx.stroke();
ctx.globalCompositeOperation='source-over';
ctx.fillStyle='#bdfaff';ctx.beginPath();ctx.arc(34,0,9,0,TAU);ctx.fill();
}
ctx.restore();
}

function rotDemo(){
const ok=[];for(let i=0;i<NCH;i++)if(i<4||i-4<unlN())ok.push(i);
const a=ok[(Math.random()*ok.length)|0];let b2=a;while(b2===a&&ok.length>1)b2=ok[(Math.random()*ok.length)|0];
DEMOS[0].ch=CHARS[a];DEMOS[1].ch=CHARS[b2];
}
