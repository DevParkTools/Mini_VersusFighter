'use strict';
function render(){
ctx.setTransform(S,0,0,S,0,0);
ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
btns.length=0;navN=0;
if(scene==='title')drawTitle();
else if(scene==='select')drawSelect();
else if(scene==='story')drawStory();
else{
drawFight();
if(scene==='fight'){
bigMsg();
if(paused)drawPauseUI();
else if(G.tut&&TS.done)drawTutDone();
else{
poly([W-52,100,W-14,100,W-14,136,W-52,136]);ctx.fillStyle='rgba(20,14,50,0.8)';ctx.fill();ctx.lineWidth=2;ctx.strokeStyle='#fff';ctx.stroke();
ctx.fillStyle='#fff';ctx.fillRect(W-40,108,6,20);ctx.fillRect(W-28,108,6,20);
addHit(W-52,100,38,36,togglePause);
}
}else drawResult();
}
if(toastT>0){
toastT--;
const tw=Math.min(W-40,420),tx=(W-tw)/2,ty=PORT?H-120:H-70;
ctx.save();ctx.globalAlpha=Math.min(1,toastT/20);
poly([tx,ty,tx+tw,ty,tx+tw-8,ty+40,tx+8,ty+40]);ctx.fillStyle='rgba(16,12,44,0.95)';ctx.fill();ctx.lineWidth=2;ctx.strokeStyle='#ffd54a';ctx.stroke();
txt(toastS,W/2,ty+21,16,'#fff',null,0,null,'700');
ctx.restore();
}
}
let last=0,acc=0;
function step(){
tick++;
if(rstArm>0)rstArm--;
if(scene==='title'){for(let i=0;i<2;i++)demoStep(DEMOS[i],false);if(tick%1200===0)rotDemo();}
else if(scene==='select'){for(let i=0;i<SELD.length;i++)demoStep(SELD[i],true);}
else if(scene==='fight'){stepFight();updHints();if(!paused&&G.phase==='play'&&isStat())SV.tf++;padEl.u.classList.toggle('rdy',G.f[VS?vsMe:0].sp>=100);}
else stepFx();
}
function frame(ts){
if(!last)last=ts;
let dt=ts-last;last=ts;
if(dt>100)dt=100;
acc+=dt;
if(VS&&vsFrame(dt)){acc=0;}
else{while(acc>=16.667){step();acc-=16.667;}
alp=acc/16.667;}
bgmTick();
render();
requestAnimationFrame(frame);
}
if(typeof ResizeObserver!=='undefined')new ResizeObserver(resize).observe(screenEl);
addEventListener('resize',resize);
applyOpt();
addEventListener('orientationchange',()=>setTimeout(resize,150));
resize();
requestAnimationFrame(frame);
