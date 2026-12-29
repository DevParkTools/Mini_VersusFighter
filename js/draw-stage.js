'use strict';
const STG=[];
(function(){
const A=(n,sky,sun,stripe,b0,b1,fl,gl,gv,gh,rg,kind,wx,pl)=>STG.push({n,sky,sun,stripe,b0,b1,fl,g0:gl+'0)',g1:gl+'0.9)',gv,gh,r0:rg+'0.22)',r1:rg+'0)',kind:kind||'bld',wx:wx||'',pl:!!pl});
A('거실',['#ffe9c4','#ffdba8','#ffc98a'],['#fff','#fff'],'#fff','#fff','#fff',['#d99a5c','#c98548','#b06f38'],'rgba(255,255,255,','rgba(60,30,20,0.16)','rgba(60,30,20,0.10)','rgba(255,250,220,','bld','');
A('욕실',['#dff4ff','#c4e9fb','#a6dcf5'],['#fff','#fff'],'#fff','#fff','#fff',['#9fd0e6','#86bfda','#6aa6c6'],'rgba(255,255,255,','rgba(60,30,20,0.16)','rgba(60,30,20,0.10)','rgba(255,250,220,','bld','bub');
A('부엌',['#fff2d2','#ffe6b0','#ffd58a'],['#fff','#fff'],'#fff','#fff','#fff',['#e0b07a','#cc965c','#b07a44'],'rgba(255,255,255,','rgba(60,30,20,0.16)','rgba(60,30,20,0.10)','rgba(255,250,220,','bld','');
A('베란다',['#9fd8ff','#c4e8ff','#eaf7ff'],['#fff','#fff'],'#fff','#fff','#fff',['#c8d2dc','#aab8c6','#8c9cac'],'rgba(255,255,255,','rgba(60,30,20,0.16)','rgba(60,30,20,0.10)','rgba(255,250,220,','bld','snow');
A('안방',['#f0dcff','#e4c8f8','#d6b2ee'],['#fff','#fff'],'#fff','#fff','#fff',['#c08a5a','#a97244','#8e5a32'],'rgba(255,255,255,','rgba(60,30,20,0.16)','rgba(60,30,20,0.10)','rgba(255,250,220,','bld','');
A('현관',['#ffe4d2','#ffd2b8','#ffbe9c'],['#fff','#fff'],'#fff','#fff','#fff',['#b8a89c','#a09086','#867870'],'rgba(255,255,255,','rgba(60,30,20,0.16)','rgba(60,30,20,0.10)','rgba(255,250,220,','bld','');
A('옥상',['#2b3a78','#4a5cae','#8f86d8'],['#fff','#fff'],'#fff','#fff','#fff',['#6fae7a','#569462','#3f7a4c'],'rgba(255,255,255,','rgba(60,30,20,0.16)','rgba(60,30,20,0.10)','rgba(255,250,220,','bld','');
A('형 방',['#d2f0ff','#b4e2f8','#94d0ee'],['#fff','#fff'],'#fff','#fff','#fff',['#8a7ac8','#7464b0','#5c4e94'],'rgba(255,255,255,','rgba(60,30,20,0.16)','rgba(60,30,20,0.10)','rgba(255,250,220,','bld','');
})();
STG[3].air=['#4fa8ee','#d8f0ff','#ffffff','#9ab8dc'];STG[3].airSun='#fff4c8';
STG[6].air=['#1c2a66','#8f86d8','#b8b4ee','#4a4a96'];STG[6].airSun='#d8e0ff';
const AIR=new Map();
function stageAir(T){
let a=AIR.get(T);
if(!a||a.r!==W/HOR){const q=a||[];q.r=W/HOR;q[0]=DPGfx.sky({top:T.air[0],low:T.air[1],sun:T.airSun,x:0.72,y:0.34,mie:0.5,aspect:q.r});if(a)return a;a=[q[0],DPGfx.cloud(5,T.air[2],T.air[3]),DPGfx.cloud(12,T.air[2],T.air[3])];a.r=q.r;AIR.set(T,a);}
return a;
}
const WXP=[];
(function(){let q=777;const r=()=>{q=(q*16807)%2147483647;return q/2147483647;};for(let i=0;i<64;i++)WXP.push([r(),r(),0.4+r()*0.9,1+r()*2.4,r()*6.28]);})();
function drawWX(T){
const k=T.wx;
if(!k)return;
ctx.save();
if(k==='snow'){
ctx.fillStyle='rgba(255,255,255,0.8)';
for(let i=0;i<WXP.length;i++){const p=WXP[i];const x=(((p[0]*W+Math.sin(tick*0.02+p[4])*22+tick*0.25*p[2])%W)+W)%W,y=(p[1]*H+tick*0.9*p[2])%H;ctx.fillRect(x,y,p[3],p[3]);}
}else if(k==='rain'){
ctx.strokeStyle='rgba(180,235,255,0.42)';ctx.lineWidth=1.2;ctx.beginPath();
for(let i=0;i<WXP.length;i++){const p=WXP[i];const x=((p[0]*W-tick*1.6*p[2])%W+W)%W,y=(p[1]*H+tick*15*p[2])%H;ctx.moveTo(x,y);ctx.lineTo(x-3,y+17);}
ctx.stroke();
}else if(k==='petal'){
ctx.fillStyle='rgba(255,175,210,0.85)';
for(let i=0;i<WXP.length;i++){const p=WXP[i];const x=(((p[0]*W+Math.sin(tick*0.03+p[4])*30+tick*0.7*p[2])%W)+W)%W,y=(p[1]*H+tick*1.1*p[2])%H;ctx.beginPath();ctx.ellipse(x,y,p[3]*1.8,p[3]*0.9,tick*0.05+p[4],0,TAU);ctx.fill();}
}else if(k==='ember'){
ctx.globalCompositeOperation='lighter';
ctx.fillStyle='rgba(255,150,50,0.8)';
for(let i=0;i<WXP.length;i++){const p=WXP[i];const x=(((p[0]*W+Math.sin(tick*0.04+p[4])*14)%W)+W)%W,y=H-((p[1]*H+tick*1.3*p[2])%H);ctx.fillRect(x,y,p[3],p[3]);}
}else if(k==='dust'){
ctx.fillStyle='rgba(255,205,140,0.32)';
for(let i=0;i<WXP.length;i++){const p=WXP[i];const x=((p[0]*W+tick*7*p[2])%W),y=HOR+p[1]*(H-HOR);ctx.fillRect(x,y,12+p[3]*8,1.4);}
}else if(k==='bub'){
ctx.strokeStyle='rgba(160,255,240,0.4)';ctx.lineWidth=1.2;
for(let i=0;i<WXP.length;i+=2){const p=WXP[i];const x=(((p[0]*W+Math.sin(tick*0.03+p[4])*10)%W)+W)%W,y=H-((p[1]*H+tick*0.8*p[2])%H);ctx.beginPath();ctx.arc(x,y,p[3]*1.6,0,TAU);ctx.stroke();}
}
ctx.restore();
}
const SGR={s:-1,h:0,r:0,g:0,sky:null,floor:null,line:null,spot:null};
function stageGrads(T){
if(SGR.s===curStage&&SGR.h===H&&SGR.r===HOR&&SGR.g===GY)return;
SGR.s=curStage;SGR.h=H;SGR.r=HOR;SGR.g=GY;
let g=SGR.sky=ctx.createLinearGradient(0,0,0,HOR);
g.addColorStop(0,T.sky[0]);g.addColorStop(0.55,T.sky[1]);g.addColorStop(1,T.sky[2]);
g=SGR.floor=ctx.createLinearGradient(0,HOR,0,H);
g.addColorStop(0,T.fl[0]);g.addColorStop(0.35,T.fl[1]);g.addColorStop(1,T.fl[2]);
g=SGR.line=ctx.createLinearGradient(0,HOR-6,0,HOR+14);g.addColorStop(0,T.g0);g.addColorStop(0.5,T.g1);g.addColorStop(1,T.g0);
g=SGR.spot=ctx.createRadialGradient(W/2,GY,20,W/2,GY,360);
g.addColorStop(0,T.r0);g.addColorStop(1,T.r1);
}
function drawStageBG(cx,z){
const so=HOR-330,T=STG[curStage];
stageGrads(T);
const air=T.air&&DPGfx.on?stageAir(T):null;
if(air)ctx.drawImage(air[0],0,0,W,HOR+2);
else{ctx.fillStyle=SGR.sky;ctx.fillRect(0,0,W,HOR+2);}
const sx=W/2-(cx-800)*0.05,B=stageImgs(curStage);
ctx.drawImage(B[0],sx-180,(T.pl?240:245)+so-120,360,240);
if(air)for(let i=0;i<3;i++){const cw=300+i*70;ctx.drawImage(air[1+i%2],(((i*330+tick*(0.12+i*0.05)-(cx-800)*0.08)%(W+cw))+W+cw)%(W+cw)-cw,HOR*(0.2+i*0.15),cw,cw*0.5);}
for(let li=0;li<2;li++)ctx.drawImage(B[li+1],-200-(cx-800)*(li?0.34:0.16),HOR+4-344,1400,344);
if(air)DPGfx.flare(ctx,W*0.72,HOR*0.34,W/2,HOR*0.62,60,0.55,T.airSun);
ctx.fillStyle=SGR.floor;ctx.fillRect(0,HOR,W,H-HOR);
ctx.drawImage(B[3],-220-(cx-800)*0.35,HOR,1400,H-HOR);
ctx.fillStyle=SGR.line;ctx.fillRect(0,HOR-6,W,20);
ctx.strokeStyle=T.gv;ctx.lineWidth=1.5;ctx.beginPath();
for(let wx=-400;wx<=2000;wx+=100){ctx.moveTo(W/2+(wx-cx)*z*0.03,HOR);ctx.lineTo(W/2+(wx-cx)*z*1.75,H);}
ctx.stroke();
ctx.strokeStyle=T.gh;ctx.beginPath();
for(let j=1;j<=9;j++){const y=HOR+(H-HOR)*Math.pow(j/9,1.8);ctx.moveTo(0,y);ctx.lineTo(W,y);}
ctx.stroke();
ctx.fillStyle=SGR.spot;ctx.fillRect(0,HOR,W,H-HOR);
drawWX(T);
}
