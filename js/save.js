'use strict';
const G={round:1,timer:60,tf:0,phase:'intro',pt:0,hitstop:0,shake:0,slow:0,sflash:0,sname:'',sch:null,sside:1,train:false,two:false,tut:false,tag:false,need:2,tm:[null,null],bench:[null,null],swapCd:[0,0],survNext:false,stage:0,showBox:false,trainSp:false,noHit:0,tDmg:0,tHits:0,tShow:0,f:[null,null],projs:[],parts:[],fx:[],combo:{n:0,side:0,t:0},wins:[0,0],win:-1,msg:'',cam:{x:800,z:1.1}};
let alp=0,titleStg=(Math.random()*8)|0,aiLv=1,showVs=false,showRec=false,rstArm=0,ST=null,scene='title',mode='vs',dummyMode=0,dummyCi=1,paused=false,showHelp=false,showSet=false,sel2=1,selStep=0,curStage=0,foc=0,diffIdx=1,sel=0,btns=[],navN=0,tick=0;
try{const d=localStorage.getItem('nb_diff'),s=localStorage.getItem('nb_sel');if(d!==null)diffIdx=clamp(+d|0,0,2);if(s!==null)sel=clamp(+s|0,0,NCH-1);}catch(e){}
const save=()=>{try{localStorage.setItem('nb_diff',diffIdx);localStorage.setItem('nb_sel',sel);localStorage.setItem('nb_opt',JSON.stringify(opt));}catch(e){}};
const SV0=()=>({w:0,l:0,pl:0,tf:0,mc:0,pf:0,sb:0,tw:0,tl:0,cw:new Array(NCH).fill(0),cl:new Array(NCH).fill(0),st:new Array(NCH).fill(0),rk:new Array(NCH).fill(9)});
let SV=SV0();
const nm=(v,d)=>(typeof v==='number'&&isFinite(v)&&v>=0)?Math.floor(v):d;
function mergeSV(o){
const n=SV0();
if(!o||typeof o!=='object')return n;
for(const k of ['w','l','pl','tf','mc','pf','sb','tw','tl'])n[k]=nm(o[k],0);
for(const k of ['cw','cl','st']){if(Array.isArray(o[k]))for(let i=0;i<NCH;i++)n[k][i]=nm(o[k][i],0);}
if(Array.isArray(o.rk))for(let i=0;i<NCH;i++)n.rk[i]=Math.min(9,nm(o.rk[i],9));
return n;
}
try{SV=mergeSV(JSON.parse(localStorage.getItem('nb_save')||'null'));}catch(e){SV=SV0();}
const saveSV=()=>{try{localStorage.setItem('nb_save',JSON.stringify(SV));}catch(e){}};
const unlN=()=>{let n=0;for(let i=0;i<NCH;i++)if(SV.st[i]>0)n++;return Math.min(4,n);};
const isUn=i=>i<4||mode==='2p'||mode==='net'||mode==='train'||mode==='tut'||i-4<unlN();
let toastS='',toastT=0;
const toast=t=>{toastS=t;toastT=170;};
function exportSV(){
try{
const b=new Blob([JSON.stringify({game:'REMOTE BRAWL',ver:1,save:SV,opt:opt,at:Date.now()})],{type:'application/json'});
const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='neonbrawl-save.json';
document.body.appendChild(a);a.click();document.body.removeChild(a);
setTimeout(()=>URL.revokeObjectURL(a.href),4000);
toast('세이브 파일을 내보냈습니다');
}catch(e){toast('내보내기에 실패했습니다');}
}
const fin=document.createElement('input'); fin.type='file'; fin.accept='.json,application/json';
fin.addEventListener('change',()=>{
const f=fin.files&&fin.files[0];
if(!f)return;
const r=new FileReader();
r.onload=()=>{
try{
const o=JSON.parse(String(r.result));
if(!o||o.game!=='REMOTE BRAWL'||!o.save)throw new Error('bad');
SV=mergeSV(o.save);
if(o.opt)for(const k in opt)if(typeof o.opt[k]==='number')opt[k]=o.opt[k];
saveSV();save();applyOpt();toast('세이브를 불러왔습니다');
}catch(e){toast('올바르지 않은 세이브 파일입니다');}
};
r.onerror=()=>toast('파일을 읽을 수 없습니다');
r.readAsText(f);
fin.value='';
});
const importSV=()=>{fin.click();};
