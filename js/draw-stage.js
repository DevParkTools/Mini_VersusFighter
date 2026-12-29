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
const STARS=[];
(function(){
let s=12345;
const r=()=>{s=(s*16807)%2147483647;return s/2147483647;};
for(let i=0;i<50;i++)STARS.push([r()*W,r()*220,r()*1.6+0.4]);
})();
function drawStageBG(cx,z){
const so=HOR-330,ky=HOR/330,T=STG[curStage];
let g=ctx.createLinearGradient(0,0,0,HOR);
g.addColorStop(0,T.sky[0]);g.addColorStop(0.55,T.sky[1]);g.addColorStop(1,T.sky[2]);
ctx.fillStyle=g;ctx.fillRect(0,0,W,HOR+2);
ctx.fillStyle='#fff';
for(let i=0;i<STARS.length;i++){const s=STARS[i];ctx.globalAlpha=0;ctx.fillRect(s[0],s[1]*ky,s[2],s[2]);}
ctx.globalAlpha=1;
const sx=W/2-(cx-800)*0.05,B=BGI[curStage];
ctx.drawImage(B[0],sx-180,(T.pl?240:245)+so-120,360,240);
for(let li=0;li<2;li++)ctx.drawImage(B[li+1],-200-(cx-800)*(li?0.34:0.16),HOR+4-344,1400,344);
g=ctx.createLinearGradient(0,HOR,0,H);
g.addColorStop(0,T.fl[0]);g.addColorStop(0.35,T.fl[1]);g.addColorStop(1,T.fl[2]);
ctx.fillStyle=g;ctx.fillRect(0,HOR,W,H-HOR);
ctx.drawImage(B[3],-220-(cx-800)*0.35,HOR,1400,H-HOR);
g=ctx.createLinearGradient(0,HOR-6,0,HOR+14);g.addColorStop(0,T.g0);g.addColorStop(0.5,T.g1);g.addColorStop(1,T.g0);
ctx.fillStyle=g;ctx.fillRect(0,HOR-6,W,20);
ctx.strokeStyle=T.gv;ctx.lineWidth=1.5;ctx.beginPath();
for(let wx=-400;wx<=2000;wx+=100){ctx.moveTo(W/2+(wx-cx)*z*0.03,HOR);ctx.lineTo(W/2+(wx-cx)*z*1.75,H);}
ctx.stroke();
ctx.strokeStyle=T.gh;ctx.beginPath();
for(let j=1;j<=9;j++){const y=HOR+(H-HOR)*Math.pow(j/9,1.8);ctx.moveTo(0,y);ctx.lineTo(W,y);}
ctx.stroke();
g=ctx.createRadialGradient(W/2,GY,20,W/2,GY,360);
g.addColorStop(0,T.r0);g.addColorStop(1,T.r1);
ctx.fillStyle=g;ctx.fillRect(0,HOR,W,H-HOR);
drawWX(T);
}
