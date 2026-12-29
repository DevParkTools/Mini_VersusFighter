'use strict';
function setScene(s){
scene=s;foc=0;showHelp=false;showSet=false;showVs=false;showRec=false;rstArm=0;
if(s==='title'){titleStg=(Math.random()*STG.length)|0;rotDemo();}
if(s==='select'){selStep=0;if(!isUn(sel))sel=0;if(!isUn(sel2))sel2=1;}
if(s!=='fight')paused=false;
app.classList.toggle('fight',s==='fight');
app.classList.toggle('menu',s!=='fight');
app.classList.toggle('tagm',s==='fight'&&G.tag);
saveSV();
resize();
}
function togglePause(){
if(scene!=='fight')return;
if(VS){vsQuit();return;}
paused=!paused;foc=0;showSet=false;
keys.ArrowLeft=keys.ArrowRight=keys.ArrowUp=keys.ArrowDown=false;
tch.l=tch.r=tch.u=tch.d=false;
}
const padEl={};
document.querySelectorAll('.b').forEach(e=>{padEl[e.dataset.k]=e;});
function setPadLabels(){
const ch=G.f[VS?vsMe:0].ch;
padEl.p.innerHTML='<b>펀치</b>';
padEl.k.innerHTML='<b>킥</b>';
padEl.s1.innerHTML='<b>기술1</b><i>'+ch.skills[0]+'</i>';
padEl.s2.innerHTML='<b>기술2</b><i>'+ch.skills[1]+'</i>';
padEl.t.innerHTML='<b>잡기</b>';
padEl.u.innerHTML='<b>필살</b>';
padEl.d.innerHTML='<b>대시</b>';
if(padEl.w)padEl.w.innerHTML='<b>교대</b>';
}
const btnsEl=document.getElementById('btns');
let pc=0;
Object.keys(padEl).forEach(k=>{
const e=padEl[k];
e.addEventListener('pointerdown',ev=>{ev.preventDefault();initAudio();e.setPointerCapture(ev.pointerId);e.classList.add('on');pc++;btnsEl.classList.add('act');if(scene==='fight'&&!paused)press(k);});
const up=ev=>{e.classList.remove('on');pc=Math.max(0,pc-1);if(!pc)btnsEl.classList.remove('act');};
e.addEventListener('pointerup',up);e.addEventListener('pointercancel',up);
});
const stick=document.getElementById('stick'),knob=document.getElementById('knob');
let sid=null;
function stickMove(ev){
const r=stick.getBoundingClientRect();
let dx=(ev.clientX-(r.left+r.width/2))/(r.width/2),dy=(ev.clientY-(r.top+r.height/2))/(r.height/2);
const m=Math.hypot(dx,dy);
if(m>1){dx/=m;dy/=m;}
knob.style.transform='translate('+(dx*60)+'%,'+(dy*60)+'%)';
tch.l=dx<-0.33;tch.r=dx>0.33;tch.u=dy<-0.55;tch.d=dy>0.45;
}
stick.addEventListener('pointerdown',ev=>{ev.preventDefault();initAudio();sid=ev.pointerId;stick.classList.add('act');stick.setPointerCapture(ev.pointerId);stickMove(ev);});
stick.addEventListener('pointermove',ev=>{if(ev.pointerId===sid)stickMove(ev);});
const stickEnd=ev=>{if(ev.pointerId===sid){sid=null;stick.classList.remove('act');tch.l=tch.r=tch.u=tch.d=false;knob.style.transform='';}};
stick.addEventListener('pointerup',stickEnd); stick.addEventListener('pointercancel',stickEnd);

const two2=()=>(mode==='2p'||mode==='tag')&&selStep===1;
const curSel=()=>two2()?sel2:sel;
const setCur=v=>{if(two2())sel2=v;else sel=v;};
const backSel=()=>{if(two2())selStep=0;else setScene('title');};
const nextUn=(i,d)=>{let k=i;for(let n=0;n<NCH;n++){k=(k+d+NCH)%NCH;if(isUn(k))return k;}return i;};
function menuKey(c){
if(mp.busy&&scene!=='fight')return;
const nb=btns.filter(b=>b.nav);
if((showSet||showVs||showRec)&&c==='Escape'){showSet=false;showVs=false;showRec=false;foc=0;SFX.ui();return;}
if(scene==='story'&&c==='Escape'){setScene('title');return;}
if(scene==='fight'&&!paused){if(c==='Escape'||c==='KeyP')togglePause();else if(c==='Enter'&&G.tut)tutSkip();return;}
if(scene==='fight'&&paused&&(c==='Escape'||c==='KeyP')){togglePause();return;}
if(showHelp){showHelp=false;return;}
if(scene==='select'){
if(c==='ArrowLeft'||c==='KeyA'){setCur(nextUn(curSel(),-1));SFX.ui();save();return;}
if(c==='ArrowRight'||c==='KeyD'){setCur(nextUn(curSel(),1));SFX.ui();save();return;}
if(c==='Escape'){backSel();return;}
}
if(!nb.length)return;
if(c==='ArrowUp'||c==='KeyW'){foc=(foc-1+nb.length)%nb.length;SFX.ui();}
else if(c==='ArrowDown'||c==='KeyS'){foc=(foc+1)%nb.length;SFX.ui();}
else if(c==='Enter'||c==='Space'||c==='KeyJ'||c==='KeyZ'){const b=nb[foc];if(b){SFX.ok();b.a();}}
else if(c==='ArrowLeft'||c==='ArrowRight'){const b=nb[foc];if(b&&b.lr){b.lr(c==='ArrowLeft'?-1:1);SFX.ui();}}
}
addEventListener('keydown',e=>{
if(e.code==='ArrowUp'||e.code==='ArrowDown'||e.code==='ArrowLeft'||e.code==='ArrowRight'||e.code==='Space')e.preventDefault();
initAudio();
if(e.repeat)return;
keys[e.code]=true;
if(scene==='fight'&&!paused){
if(G.two&&!VS){const m1=KM1[e.code],m2=KM2[e.code];if(m1)press(m1);if(m2)buf2[m2]=7;}
else{const m=KMAP[e.code];if(m)press(m);}
}
menuKey(e.code);
});
addEventListener('keyup',e=>{keys[e.code]=false;});
addEventListener('blur',()=>{for(const k in keys)keys[k]=false;if(scene==='fight'&&G.phase!=='ko'&&!VS)paused=true;});
document.addEventListener('visibilitychange',()=>{if(document.hidden){saveSV();if(scene==='fight'&&!VS)paused=true;}});
cv.addEventListener('pointerdown',e=>{
initAudio();
const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*W,y=(e.clientY-r.top)/r.height*H;
if(showHelp){showHelp=false;return;}
let ni=0;
for(let i=0;i<btns.length;i++){
const b=btns[i];
if(b.nav){
if(x>=b.x&&x<=b.x+b.w&&y>=b.y&&y<=b.y+b.h){foc=ni;SFX.ok();b.a();return;}
ni++;
}else if(x>=b.x&&x<=b.x+b.w&&y>=b.y&&y<=b.y+b.h){SFX.ui();b.a();return;}
}
});
addEventListener('contextmenu',e=>e.preventDefault());
