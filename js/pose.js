'use strict';
const POSE_T=new Array(9);
const cpy=(o,a)=>{for(let i=0;i<9;i++)o[i]=a[i];};
const lrp=(o,a,b,e)=>{for(let i=0;i<9;i++)o[i]=a[i]+(b[i]-a[i])*e;};
function smoothPose(f,p){
if(!f.ps){f.ps=p.slice();f.pst=tick;}
else if(f.pst!==tick){
const st=f.state;
let k=0.5;
if(st==='atk')k=0.85;
else if(st==='hit'||st==='knock'||st==='block'||st==='grabbed'||st==='down')k=0.9;
else if(st==='win'||st==='lose')k=0.2;
for(let i=0;i<9;i++)f.ps[i]+=(p[i]-f.ps[i])*k;
f.pst=tick;
}
for(let i=0;i<9;i++)p[i]=f.ps[i];
}
function knockE(f){
const rem=(f.vh+Math.sqrt(Math.max(0,f.vh*f.vh+1.56*Math.max(0,f.h))))/0.78,pr=clamp(f.t/(f.t+Math.max(0,rem)),0,1);
return pr*pr*(3-2*pr);
}
function styleAnim(f,o){
const id=f.ch.id,st=f.state,t=f.t;
if(st==='idle'){
switch(id){
case 'haran':{const s=Math.sin(t*0.16);o[0]+=5+s*2;o[1]+=s*6;o[3]-=s*5;o[5]+=6;o[7]-=4;break;}
case 'kai':{const s=Math.sin(t*0.24);o[0]+=4;o[5]+=s*7;o[7]-=s*7;o[1]+=s*4;break;}
case 'gaon':{o[0]+=Math.sin(t*0.05)*4;o[1]=20+Math.sin(t*0.06)*5;o[3]=12-Math.sin(t*0.06)*4;o[5]+=8;o[7]-=8;break;}
case 'soyul':{const s=Math.sin(t*0.2);o[5]+=s*10;o[7]-=s*10;o[6]-=Math.max(0,s)*14;o[0]+=s*2;break;}
case 'hangyeol':{o[0]-=2;o[1]=32+Math.sin(t*0.04)*2;o[2]=70;o[3]=26;o[4]=80;break;}
case 'ray':{const s=Math.sin(t*0.3);o[1]+=s*12;o[3]-=Math.sin(t*0.3+1)*12;break;}
case 'mir':{const s=Math.sin(t*0.09);o[5]=10+s*22;o[6]=Math.sin(t*0.09+1.2)*18;o[7]=10+Math.sin(t*0.09+0.8)*22;o[8]=Math.sin(t*0.09+2)*18;o[0]+=s*3;break;}
case 'hyeok':{const s=Math.sin(t*0.11);o[0]+=6;o[5]=8+s*10;o[6]=-10;o[7]=-8-s*10;o[8]=10;break;}
case 'zero':{o[1]=42;o[2]=110;o[3]=36;o[4]=105;o[0]-=2;break;}
}
return;
}
if(st==='walk'){
const ph=f.x*f.face*0.085,s=Math.sin(ph),c=Math.cos(ph);
switch(id){
case 'haran':o[0]+=7;break;
case 'kai':o[0]+=10;o[1]+=s*10;o[3]-=s*10;break;
case 'gaon':o[0]+=s*4;o[1]+=s*18;o[3]-=s*18;break;
case 'soyul':o[0]+=3*s;o[1]-=14;o[3]-=10;break;
case 'hangyeol':o[5]=18+15*s;o[7]=-22-15*s;break;
case 'ray':o[1]=55+Math.sin(t*0.4)*28;o[3]=40-Math.sin(t*0.4)*28;break;
case 'mir':o[5]=10+26*s;o[6]=16*c;o[7]=10+26*Math.sin(ph+0.9);o[8]=16*Math.cos(ph+0.9);o[0]+=s*3;break;
case 'hyeok':o[0]+=9;o[5]=10+9*s;o[6]=-10;o[7]=-10-9*s;o[8]=10;break;
case 'zero':o[5]=18+24*s;o[7]=-22-24*s;o[1]=40;o[3]=34;break;
}
return;
}
if(st==='jump'){
switch(id){
case 'haran':o[1]=95;o[2]=15;o[3]=80;o[0]+=6;break;
case 'gaon':o[5]=40;o[6]=-30;o[7]=-20;o[1]=40;break;
case 'ray':{const w=Math.sin(t*0.5)*25;o[1]=110+w;o[3]=110-w;o[2]=10;o[4]=10;break;}
case 'mir':o[5]=-25;o[6]=10;o[7]=-35;o[8]=10;break;
case 'hyeok':o[5]=-30;o[6]=0;o[7]=-45;o[8]=5;break;
case 'hangyeol':o[5]=95;o[6]=-95;o[7]=85;o[8]=-85;o[1]=45;o[3]=45;break;
}
return;
}
if(st==='atk'){
const m=f.move;
if(m.air)return;
switch(id){
case 'haran':o[0]+=4;break;
case 'kai':o[0]+=3;break;
case 'gaon':o[0]+=6;break;
case 'soyul':o[0]-=4;break;
case 'ray':o[2]+=Math.sin(t*0.8)*18;break;
case 'mir':if(!m.crouch){o[5]+=Math.sin(t*0.5)*14;o[7]-=Math.sin(t*0.5)*14;}break;
}
}
}
function poseFor(f,o){
const P=POSES;
switch(f.state){
case 'walk':{
cpy(o,P.idle);
const ph=f.x*f.face*0.085,s=Math.sin(ph),c=Math.cos(ph);
o[5]=18+30*s;o[6]=-12-20*Math.max(0,c);o[7]=-22-30*s;o[8]=12+20*Math.max(0,-c);o[1]+=Math.sin(ph*2)*4;
break;}
case 'crouch':cpy(o,P.crouch);break;
case 'dash':{
cpy(o,P.idle);
const s=Math.sin(f.t*0.9),c=Math.cos(f.t*0.9);
o[0]=16;o[1]=60;o[2]=90;o[3]=-30;o[4]=90;o[5]=35+35*s;o[6]=-30-25*Math.max(0,c);o[7]=-35-35*s;o[8]=30+25*Math.max(0,-c);
break;}
case 'bstep':cpy(o,P.jump);o[0]=-10;break;
case 'throw':cpy(o,P.fireball);o[0]=14;break;
case 'grabbed':cpy(o,P.hit);break;
case 'land':lrp(o,P.crouch,P.idle,Math.min(1,f.t/(f.lrec||4)));break;
case 'jump':cpy(o,P.jump);if(f.vh<0){o[1]=55;o[3]=40;}break;
case 'atk':{
const m=f.move;
const base=m.crouch?P.crouch:((f.h>0||m.air)?P.jump:P.idle);
let e;
if(m.air)e=Math.min(1,f.t/Math.max(1,m.su));
else if(m.launch)e=f.t<m.su?f.t/m.su*0.5:1;
else if(f.t<m.su)e=f.t/m.su;
else if(f.t<m.su+m.ac+3)e=1;
else e=Math.max(0,1-(f.t-m.su-m.ac-3)/Math.max(1,m.rec-3));
lrp(o,base,(f.ch.pz&&f.ch.pz[m.pose])||P[m.pose],e);
break;}
case 'hit':cpy(o,f.crouchHit?P.hitC:P.hit);break;
case 'block':cpy(o,f.crouchBlock?P.crouchGuard:P.guard);break;
case 'knock':{cpy(o,P.hit);const e=knockE(f),fl=Math.sin(f.t*0.45)*(1-e);o[1]+=fl*20;o[3]-=fl*20;o[5]+=fl*15;o[7]-=fl*15;lrp(o,o,P.lie,e);break;}
case 'down':cpy(o,P.lie);break;
case 'getup':{const t=f.t;if(t<8){const e=t/8;lrp(o,P.lie,P.sit,e*e*(3-2*e));}else if(t<15)lrp(o,P.sit,P.crouch,(t-8)/7);else lrp(o,P.crouch,P.idle,Math.min(1,(t-15)/7));break;}
case 'win':cpy(o,P.win);o[1]=175+Math.sin(f.t*0.3)*10;break;
case 'lose':cpy(o,f.hp<=0?P.lie:P.lose);break;
default:{cpy(o,P.idle);const s=Math.sin(f.t*0.1);o[0]+=s*1.5;o[1]+=s*3;o[3]+=s*2;}
}
styleAnim(f,o);
}
const J={lf:[0,0,0,0,0,0],lb:[0,0,0,0,0,0],af:[0,0,0,0,0,0],ab:[0,0,0,0,0,0],sh:[0,0],hd:[0,0]};
function solve(p){
const d=Math.PI/180;
const lf=J.lf,lb=J.lb,af=J.af,ab=J.ab;
lf[2]=44*Math.sin(p[5]*d);lf[3]=44*Math.cos(p[5]*d);lf[4]=lf[2]+44*Math.sin((p[5]+p[6])*d);lf[5]=lf[3]+44*Math.cos((p[5]+p[6])*d);
lb[2]=44*Math.sin(p[7]*d);lb[3]=44*Math.cos(p[7]*d);lb[4]=lb[2]+44*Math.sin((p[7]+p[8])*d);lb[5]=lb[3]+44*Math.cos((p[7]+p[8])*d);
const lean=p[0]*d,sx=Math.sin(lean)*56,sy=-Math.cos(lean)*56;
J.sh[0]=sx;J.sh[1]=sy;
J.hd[0]=sx+Math.sin(lean)*18;J.hd[1]=sy-Math.cos(lean)*18;
af[0]=sx;af[1]=sy;af[2]=sx+34*Math.sin(p[1]*d);af[3]=sy+34*Math.cos(p[1]*d);af[4]=af[2]+32*Math.sin((p[1]+p[2])*d);af[5]=af[3]+32*Math.cos((p[1]+p[2])*d);
ab[0]=sx;ab[1]=sy;ab[2]=sx+34*Math.sin(p[3]*d);ab[3]=sy+34*Math.cos(p[3]*d);ab[4]=ab[2]+32*Math.sin((p[3]+p[4])*d);ab[5]=ab[3]+32*Math.cos((p[3]+p[4])*d);
return Math.max(lf[5],lb[5]);
}
