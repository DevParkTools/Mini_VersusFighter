'use strict';
const OL='#2b1d1a';
function seg(x1,y1,x2,y2,w,col){ctx.strokeStyle=col;ctx.lineWidth=w;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();}
function circ(x,y,r,col){ctx.fillStyle=col;ctx.beginPath();ctx.arc(x,y,r,0,TAU);ctx.fill();}
function ocirc(x,y,r,col){circ(x,y,r+2,OL);circ(x,y,r,col);}
function tri(a,b,c,d,e,g,col){ctx.beginPath();ctx.moveTo(a,b);ctx.lineTo(c,d);ctx.lineTo(e,g);ctx.closePath();ctx.lineWidth=3;ctx.strokeStyle=OL;ctx.stroke();ctx.fillStyle=col;ctx.fill();}
function arcS(x1,y1,cx,cy,x2,y2,o){ctx.beginPath();ctx.moveTo(x1,y1+o);ctx.quadraticCurveTo(cx,cy+o,x2,y2+o);ctx.stroke();}
function curve(x1,y1,cx,cy,x2,y2,w,col){ctx.lineCap='round';ctx.strokeStyle=OL;ctx.lineWidth=w+4;arcS(x1,y1,cx,cy,x2,y2,0);ctx.strokeStyle=col;ctx.lineWidth=w;ctx.stroke();ctx.strokeStyle='rgba(30,8,60,0.34)';ctx.lineWidth=w*0.42;arcS(x1,y1,cx,cy,x2,y2,w*0.24);ctx.strokeStyle='rgba(255,250,235,0.34)';ctx.lineWidth=w*0.24;arcS(x1,y1,cx,cy,x2,y2,-w*0.22);}
function tailD(col,wd,len,t,tip,ang,ph){
const sw=Math.sin(t*0.12+ph)*9,ex=-len*Math.cos(ang),ey=-len*Math.sin(ang)+sw;
curve(-6,-4,ex*0.5,-8+sw*0.4,ex,ey,wd,col);
if(tip){circ(ex,ey,wd*0.6,tip);circ(ex-wd*0.14,ey-wd*0.18,wd*0.2,'rgba(255,255,255,0.45)');}
}
function drawTail(){}
