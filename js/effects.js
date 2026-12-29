'use strict';
function addPart(x,y,vx,vy,life,sz,col,g){
if(G.parts.length>280)G.parts.shift();
G.parts.push({x,y,vx,vy,life,max:life,sz,col,g});
}
const PCOL={haran:['#ffb347','#ff6a1a','#fff3a8'],kai:['#46f0ff','#e8ffff','#2f6bff'],gaon:['#c08a5a','#ffc13d','#6a4a30'],soyul:['#ff9ad0','#ffe3f2','#ff5fb0'],hangyeol:['#7dffb0','#eafff2','#ffd54a'],ray:['#ffe14a','#3dffc8','#ffffff'],mir:['#7de0c0','#35b896','#ffd54a'],hyeok:['#b84dff','#e9b0ff','#4a2466'],zero:['#ff2a4a','#ffd54a','#7a1226']};
const PGRAV={gaon:0.38,hyeok:0.02,kai:0.1};
function sparks(x,y,kind,ch){
const id=ch?ch.id:'',pc=PCOL[id],n=kind===1?18:kind===2?9:11,cols=kind===2?['#bfe8ff','#ffffff']:(pc||['#fff3a8','#ff9a3c','#ffffff']),gv=PGRAV[id]!==undefined?PGRAV[id]:0.2;
for(let i=0;i<n;i++){const an=Math.random()*TAU,sp=rnd(2,kind===1?11:7);addPart(x,y,Math.cos(an)*sp,Math.sin(an)*sp,rnd(10,22),id==='gaon'?rnd(3,7):rnd(2,5),cols[(Math.random()*cols.length)|0],gv);}
G.fx.push({type:'star',x,y,t:0,max:10,col:kind===2?'#9fd8ff':(pc?pc[0]:'#fff1a0'),sz:kind===1?74:48,id:kind===2?'':id});
}
function dust(x,y){for(let i=0;i<7;i++)addPart(x+rnd(-14,14),y-2,rnd(-2,2),rnd(-2,-0.5),rnd(14,26),rnd(4,8),'rgba(200,190,230,0.6)',0.02);}
function addText(x,y,s,col){G.fx.push({type:'text',x,y,t:0,max:40,col,txt:s});}
function stepFx(){
for(let i=G.parts.length-1;i>=0;i--){
const p=G.parts[i];p.x+=p.vx;p.y+=p.vy;p.vy+=p.g;p.life--;
if(p.life<=0){G.parts[i]=G.parts[G.parts.length-1];G.parts.pop();}
}
for(let i=G.fx.length-1;i>=0;i--){
const e=G.fx[i];e.t++;
if(e.t>=e.max){G.fx[i]=G.fx[G.fx.length-1];G.fx.pop();}
}
}
