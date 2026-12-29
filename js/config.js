'use strict';
let W=960,H=540,GY=450,HOR=330,PORT=false;
const BL=70,BR=1530,WW=1600,MAXD=860;
const FONT='"Jua","Arial Black","Apple SD Gothic Neo","Malgun Gothic","Noto Sans KR",sans-serif';
const app=document.getElementById('app'),screenEl=document.getElementById('screen'),cv=document.getElementById('cv'),ctx=cv.getContext('2d');
const clamp=(v,a,b)=>v<a?a:v>b?b:v;
const rnd=(a,b)=>a+Math.random()*(b-a);
const TAU=Math.PI*2;
let S=1;
function resize(){
const r=cv.getBoundingClientRect();
const dpr=DPQuality.ratio;
if(!(r.width>1&&r.height>1))return;
PORT=r.width<r.height*1.6;
if(PORT){W=540;H=Math.round(540*r.height/r.width);GY=scene==='fight'?H-90:Math.round(H*0.58);HOR=GY-120;}
else{W=960;H=540;GY=450;HOR=330;}
const w=Math.max(2,Math.round(r.width*dpr)),h=Math.round(w*H/W);
if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;}
S=cv.width/W;
}
let isTouch=false;
if('ontouchstart' in window||(navigator.maxTouchPoints||0)>0){document.documentElement.classList.add('touch');isTouch=true;}

const PSC=[0.7,0.85,1,1.2],PAL=[1,0.8,0.55];
const opt={bgm:1,sfx:1,mute:0,vib:1,ps:1,pa:1,left:0,shake:1,stg:0,tut:0};
try{const o=JSON.parse(localStorage.getItem('nb_opt')||'null');if(o)for(const k in opt)if(typeof o[k]==='number')opt[k]=o[k];}catch(e){}
function applyOpt(){
const st=document.documentElement.style;
st.setProperty('--ps',PSC[opt.ps]||1);st.setProperty('--pa',PAL[opt.pa]||1);
document.documentElement.classList.toggle('left',opt.left>0);
}
function vib(ms){if(opt.vib&&typeof navigator.vibrate==='function')navigator.vibrate(ms);}
