'use strict';
function drawHUD(){
const a=G.f[0],b=G.f[1];
if(G.tag){
for(let q=0;q<2;q++){
const bn=G.bench[q];
if(!bn)continue;
const right=q===1,bw=PORT?110:170,bx=PORT?(right?W-10-bw:10):(right?890-bw:70),fr=bn.hp/bn.max;
ctx.fillStyle='rgba(74,42,30,0.85)';ctx.fillRect(bx,93,bw,7);
if(bn.rc>bn.hp){const f2=bn.rc/bn.max;ctx.fillStyle='rgba(92,200,255,0.3)';if(right)ctx.fillRect(bx+bw-bw*f2,93,bw*f2,7);else ctx.fillRect(bx,93,bw*f2,7);}
ctx.fillStyle=bn.hp>0?'#5cc8ff':'#555';
if(right)ctx.fillRect(bx+bw-bw*fr,93,bw*fr,7);else ctx.fillRect(bx,93,bw*fr,7);
ctx.strokeStyle='#e9e6ff';ctx.lineWidth=1.5;ctx.strokeRect(bx,93,bw,7);
if(right)txt(bn.ch.en,bx-6,97,11,'#bde6ff','right',3,'#000');else txt(bn.ch.en,bx+bw+6,97,11,'#bde6ff','left',3,'#000');
}
}
const hl=VS&&G.two?(vsMe?'나는 오른쪽':'나는 왼쪽'):mode==='story'?(ST.i===5?'최종전: 엄마':(ST.i+1)+'번째 방 / 6'):mode==='survival'?(SU.n+1)+'번째 도전자'+(SU.n>0&&SU.n%5===4?'  엄마':''):G.tag?'TAG  2 vs 2':'';
if(hl)txt(hl,W/2,PORT?108:84,13,'#ffd54a',null,3,'#000');
if(PORT){
hpBar(a,10,200,false);hpBar(b,W-210,200,true);
spBar(a,10,150,false);spBar(b,W-160,150,true);
txt(a.ch.en,14,64,15,'#fff','left',3,'#000');
txt(b.ch.en,W-14,64,15,'#fff','right',3,'#000');
}else{
hpBar(a,70,370,false);hpBar(b,520,370,true);
spBar(a,70,240,false);spBar(b,650,240,true);
portrait(a.ch,38,40,28,false);portrait(b.ch,922,40,28,true);
txt(a.ch.en,76,64,16,'#fff','left',3,'#000');
txt(b.ch.en,884,64,16,'#fff','right',3,'#000');
}
for(let i=0;i<2;i++){
for(let k=0;k<G.need;k++){
const px=PORT?(i===0?W/2-16-k*20:W/2+16+k*20):(i===0?420-k*22:540+k*22),py=PORT?88:66,on=G.wins[i]>k;
ctx.save();poly([px,py-6,px+7,py,px,py+6,px-7,py]);ctx.fillStyle=on?'#ffd54a':'rgba(255,255,255,0.15)';ctx.fill();ctx.lineWidth=2;ctx.strokeStyle='#fff';ctx.stroke();ctx.restore();
}
}
const kt=PORT?0.9:1;
ctx.save();
ctx.translate(W/2,40);ctx.scale(kt,kt);ctx.translate(-480,-40);
poly([440,12,520,12,540,40,520,68,440,68,420,40]);
ctx.fillStyle='#5a3426';ctx.fill();ctx.lineWidth=3;ctx.strokeStyle='#ffe14a';ctx.stroke();
txt(G.train?'∞':String(Math.max(0,G.timer)),480,42,G.train?44:36,(G.timer<=10&&!G.train)?((tick>>3)&1?'#ff4040':'#fff'):'#fff',null,3,'#000');
ctx.restore();
if(G.combo.t>0&&G.combo.n>=2){
const left=G.combo.side===0,al=Math.min(1,G.combo.t/20),sc=1+Math.max(0,G.combo.t-80)*0.03;
ctx.save();ctx.globalAlpha=al;
ctx.translate(left?(PORT?100:130):(PORT?W-100:830),175);ctx.scale(sc,sc);
txt(String(G.combo.n),left?-30:30,0,64,'#ffd54a',null,6,'#7a1a00');
txt('연타',left?60:-60,8,28,'#fff',null,5,'#7a1a00');
ctx.restore();
}
}
function bigMsg(){
const p=G.pt,my=PORT?Math.round(GY*0.45):230,ks=PORT?0.78:1;
if(G.phase==='intro'){
if(p<75&&mode==='story'&&ST&&ST.i===5&&G.round===1){
ctx.fillStyle='rgba(255,30,60,'+(0.18+0.1*Math.sin(p*0.5))+')';ctx.fillRect(0,my-70,W,140);
const al=p>62?Math.max(0,(75-p)/13):1,off=(p*7)%48;
ctx.save();ctx.globalAlpha=al;
for(let r=0;r<2;r++){
const y0=r?my+70:my-84;
ctx.fillStyle='#12060a';ctx.fillRect(0,y0,W,14);
ctx.fillStyle='#ffd54a';
for(let x=-48+off;x<W+48;x+=48){ctx.beginPath();ctx.moveTo(x,y0);ctx.lineTo(x+20,y0);ctx.lineTo(x+8,y0+14);ctx.lineTo(x-12,y0+14);ctx.closePath();ctx.fill();}
}
const bh=G.f[1].ch,e2=Math.min(1,p/16);
ctx.translate(W*(PORT?0.8:0.86)+(1-e2)*200,my+26);ctx.scale(-(PORT?2.6:3.6),PORT?2.6:3.6);
drawHead(bh,0,0,tick,0,true);
ctx.restore();
ctx.save();ctx.globalAlpha=al;txt('엄마 떴다',PORT?W*0.2:W*0.14,my-50,PORT?20:26,'#ff4a5a',null,5,'#000');txt(bh.en,PORT?W*0.22:W*0.16,my+58,PORT?26:34,'#fff',null,6,'#7a1226');ctx.restore();
}
if(p<75){
const e=Math.min(1,p/12),fin=G.wins[0]===1&&G.wins[1]===1&&G.need===2;
ctx.save();ctx.globalAlpha=p>62?Math.max(0,(75-p)/13):1;
ctx.translate(W/2,my);ctx.scale(ks*(1+(1-e)*1.5),ks*(1+(1-e)*1.5));
txt(mode==='survival'?(SU.n+1)+'번째 도전자':(mode==='story'&&ST.i===5&&G.round===1?'엄마 등장':(fin?'마지막 판':G.round+'라운드')),0,0,72,'#fff',null,10,'#2b1d1a');
ctx.restore();
}else if(p<115){
const e=Math.min(1,(p-75)/8);
ctx.save();ctx.translate(W/2,my);ctx.scale(ks*(0.6+e*0.6),ks*(0.6+e*0.6));ctx.globalAlpha=p>105?Math.max(0,(115-p)/10):1;
txt('뺏어!',0,0,96,'#ffd54a',null,12,'#8a1b00');
ctx.restore();
}
}else if(G.phase==='ko'&&p<110){
const e=Math.min(1,p/10);
ctx.save();ctx.translate(W/2,my);ctx.scale(ks*(1+(1-e)*1.2),ks*(1+(1-e)*1.2));
txt(G.msg,0,0,G.msg==='K.O.'?120:84,'#ff4a3a',null,12,'#2a0000');
ctx.restore();
if(p>50&&G.win>=0){txt(G.f[G.win].ch.en+' 채널권 획득',W/2,my+90,40,'#fff',null,7,'#2b1d1a');}
}
}
const lerpI=(a,b)=>(a===undefined||Math.abs(b-a)>250)?b:a+(b-a)*alp;
