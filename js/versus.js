let vsQuitAt=0;
function vsQuit(){
 const n=Date.now();
 if(n-vsQuitAt<2500){mp.leave();return;}
 vsQuitAt=n;
 mp.toast('한 번 더 누르면 대전을 그만둡니다');
}

let VS=null,vsMe=0,vsStage=0,vsRun=false,vsMode='net',vsSel=0,vsHit=0,vsTheir=-1,vsPick=[0,1];
const VSB=['p','k','s1','s2','t','u','d'],vsHeld=[0,0];
function vsPress(n){const i=VSB.indexOf(n);if(i>=0)vsHit|=16<<i;}
function vsSample(){
const v=vsHit|((keys.ArrowLeft||keys.KeyA||tch.l)?1:0)|((keys.ArrowRight||keys.KeyD||tch.r)?2:0)|((keys.ArrowUp||keys.KeyW||tch.u)?4:0)|((keys.ArrowDown||keys.KeyS||tch.d)?8:0);
vsHit=0;
return v;
}
function vsIntent(q,b,it){
const h=vsHeld[q];
it.l=(h&1)>0;it.r=(h&2)>0;it.u=(h&4)>0;it.d=(h&8)>0;
it.p=b.p>0;it.k=b.k>0;it.s1=b.s1>0;it.s2=b.s2>0;
it.t=b.t>0||(b.p>=5&&b.k>=5);
it.sup=b.u>0||(b.s1>=5&&b.s2>=5);
it.dash=b.d>0;
return it;
}
function vsApply(q,v,b){
vsHeld[q]=v;
for(let i=0;i<7;i++)if(v&(16<<i))b[VSB[i]]=7;
}
function vsStep(a,b){
vsApply(0,a,buf);vsApply(1,b,buf2);
step();
}
function vsHash(){
const a=G.f[0],b=G.f[1];
return [a.x,a.h,a.hp,a.sp,a.state,a.t,b.x,b.h,b.hp,b.sp,b.state,b.t,G.phase,G.pt,G.timer,G.projs.length].map(v=>typeof v==='number'?Math.round(v*100):v).join();
}
const vsMoveKey=f=>{if(!f.move)return null;const m=f.ch.moves;for(const k in m)if(m[k]===f.move)return k;return null;};
function vsPack(f){
const o={mv:vsMoveKey(f),gr:!!f.grabber,gd:!!f.grabbed};
for(const k in f){const v=f[k];if(typeof v==='number'||typeof v==='boolean'||k==='state'||k==='used')o[k]=v;}
return o;
}
function vsUnpack(f,o,e){
for(const k in o)if(k in f)f[k]=o[k];
f.move=o.mv?f.ch.moves[o.mv]:null;f.grabber=o.gr?e:null;f.grabbed=o.gd?e:null;
}
function vsSaveState(){
const p=G.projs.map(q=>({x:q.x,y:q.y,vx:q.vx,dir:q.dir,o:q.owner===G.f[0]?0:1,m:Object.keys(q.owner.ch.moves).find(k=>q.owner.ch.moves[k]===q.m),life:q.life,t:q.t}));
return {f:[vsPack(G.f[0]),vsPack(G.f[1])],p,b:[Object.assign({},buf),Object.assign({},buf2)],w:G.wins.slice(),g:[G.round,G.timer,G.tf,G.phase,G.pt,G.hitstop,G.slow,G.win,G.msg]};
}
function vsLoadState(s){
vsUnpack(G.f[0],s.f[0],G.f[1]);vsUnpack(G.f[1],s.f[1],G.f[0]);
G.projs.length=0;
for(const q of s.p){const w=G.f[q.o];G.projs.push({x:q.x,y:q.y,vx:q.vx,dir:q.dir,owner:w,m:w.ch.moves[q.m],life:q.life,t:q.t});}
Object.assign(buf,s.b[0]);Object.assign(buf2,s.b[1]);
G.wins[0]=s.w[0];G.wins[1]=s.w[1];
[G.round,G.timer,G.tf,G.phase,G.pt,G.hitstop,G.slow,G.win,G.msg]=s.g;
}
function vsFrame(dt){
if(!vsRun)return true;
if(!G.two)return false;
Lock.pump(dt/1000);
alp=Lock.alpha;
return true;
}
function vsBegin(){
const s=sel,s2=sel2;
sel=vsPick[0];sel2=vsPick[1];
startMatch();
sel=s;sel2=s2;
}
function vsFinish(){
if(!vsRun)return;
const w=G.wins[0]>G.wins[1];
if(VS.mode==='ai'){vsRun=false;VS.result(w);return;}
if(VS.host){vsRun=false;VS.result(w);}
}
const mp=DPMulti.setup({
game:'Mini_VersusFighter',version:1,title:'친구와 쟁탈전',desc:'두 판을 먼저 이기면 리모컨은 내 것. 고른 가족으로 바로 맞붙습니다.',
rule:'custom',time:0,
theme:{accent:'#ffe14a',accentInk:'#2b1d1a',bg:'#fff3dc',ink:'#2b1d1a',line:'#2b1d1a'},
onPrepare(m){
VS=m;vsRun=false;mode='net';vsMe=m.mode==='ai'?0:m.me;vsHit=0;vsHeld[0]=vsHeld[1]=0;
vsStage=Math.floor(m.rand()*STG.length);
vsPick[vsMe]=sel;
if(m.mode==='ai')vsPick[1]=rndCh([sel]);
else{
vsPick[1-vsMe]=vsTheir<0?(vsMe?0:1):vsTheir;
m.send({c:sel});
Lock.prep(m,{empty:0,sample:vsSample,step:vsStep,hash:vsHash,save:vsSaveState,load:vsLoadState,stall:()=>mp.toast('상대 신호를 기다리는 중')});
}
vsBegin();
},
onData(d){
if(d.c!==undefined){vsTheir=vsPick[1-vsMe]=Math.max(0,Math.min(NCH-1,d.c|0));if(VS&&!vsRun&&!VS.over)vsBegin();return;}
Lock.recv(d);
},
onStart(m){vsRun=true;tick=0;if(m.mode!=='ai')Lock.start();},
onEnd(){vsRun=false;Lock.stop();for(const k in keys)keys[k]=false;},
onExit(){VS=null;vsTheir=-1;Lock.stop();setScene('title');}
});
DPRotate.button({css:'left:10px;top:10px',when:()=>scene==='title'&&!showSet&&!mp.busy});
