'use strict';
const sndRand=Math.random;
let ac=null,bgmG=null,nbuf=null;
function initAudio(){
if(!ac){try{ac=new(window.AudioContext||window.webkitAudioContext)();bgmG=ac.createGain();bgmG.gain.value=0;bgmG.connect(ac.destination);}catch(e){ac=null;bgmG=null;}}
if(ac&&ac.state==='suspended')ac.resume();
}
function tone(f1,f2,dur,type,vol,at,dest){
if(!ac||(!dest&&(opt.mute||opt.sfx<=0)))return;
if(!dest)vol*=opt.sfx;
const t=at||ac.currentTime,o=ac.createOscillator(),g=ac.createGain();
o.type=type;o.frequency.setValueAtTime(f1,t);o.frequency.exponentialRampToValueAtTime(Math.max(1,f2),t+dur);
g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(0.001,t+dur);
o.connect(g);g.connect(dest||ac.destination);o.start(t);o.stop(t+dur);
}
function noise(dur,vol,fq){
if(!ac||opt.mute||opt.sfx<=0)return;
const n=Math.floor(ac.sampleRate*dur),b=ac.createBuffer(1,n,ac.sampleRate),d=b.getChannelData(0);
for(let i=0;i<n;i++)d[i]=(sndRand()*2-1)*(1-i/n);
const s=ac.createBufferSource(),fl=ac.createBiquadFilter(),g=ac.createGain();
s.buffer=b;fl.type='lowpass';fl.frequency.value=fq;g.gain.value=vol*opt.sfx;
s.connect(fl);fl.connect(g);g.connect(ac.destination);s.start();
}
function bnoise(at,dur,vol,fq,type){
if(!nbuf){nbuf=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const d=nbuf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=sndRand()*2-1;}
const s=ac.createBufferSource(),fl=ac.createBiquadFilter(),g=ac.createGain();
s.buffer=nbuf;fl.type=type;fl.frequency.value=fq;
g.gain.setValueAtTime(vol,at);g.gain.exponentialRampToValueAtTime(0.001,at+dur);
s.connect(fl);fl.connect(g);g.connect(bgmG);s.start(at,0,dur);
}
const SFX={
swing(){noise(0.12,0.22,3200);},
hitL(){noise(0.1,0.5,2600);tone(220,80,0.1,'square',0.12);},
hitH(){noise(0.2,0.7,1800);tone(160,40,0.2,'sawtooth',0.22);},
block(){noise(0.08,0.3,5000);tone(600,400,0.06,'triangle',0.14);},
fire(){tone(300,900,0.25,'sawtooth',0.1);noise(0.2,0.18,4000);},
rise(){tone(200,700,0.3,'square',0.1);},
jump(){tone(250,450,0.1,'triangle',0.09);},
land(){noise(0.06,0.2,800);},
ko(){tone(300,40,0.8,'sawtooth',0.25);noise(0.5,0.6,1500);},
ui(){tone(700,900,0.06,'square',0.07);},
ok(){tone(500,1000,0.15,'square',0.09);},
round(){tone(400,400,0.2,'square',0.1);},
fight(){tone(300,900,0.4,'sawtooth',0.16);},
sup(){tone(120,1200,0.6,'sawtooth',0.2);noise(0.4,0.4,2500);},
grab(){noise(0.1,0.3,1500);tone(180,120,0.1,'square',0.1);}
};
const MH=n=>440*Math.pow(2,(n-69)/12);
const BG={tr:'',st:0,nx:0,vol:-1};
const CHM=[[57,60,64],[53,57,60],[48,52,55],[55,59,62]];
const CHF=[[57,60,64],[53,57,60],[55,59,62],[52,56,59]];
const LDF=[0,-1,3,-1,7,-1,3,0,-1,5,-1,7,-1,12,-1,-1];
const ARP=[0,1,2,1,0,2,1,2];
function bgmStep(tr,st,t){
const bar=(st>>4)&3,i=st&15;
if(tr==='m'){
const c=CHM[bar];
if(i===0)for(let k=0;k<3;k++)tone(MH(c[k]),MH(c[k]),2.2,'sine',0.05,t,bgmG);
if((i&3)===0)tone(MH(c[0]-24),MH(c[0]-24),0.4,'triangle',0.2,t,bgmG);
const a=MH(c[ARP[i&7]]+12);
tone(a,a,0.2,'triangle',0.09,t,bgmG);
if(i===0||i===8)tone(140,45,0.15,'sine',0.22,t,bgmG);
if((i&3)===2)bnoise(t,0.04,0.07,7000,'highpass');
}else{
const c=CHF[bar];
if((i&1)===0){const r=MH(c[0]-24+((i&3)===2?12:0));tone(r,r,0.13,'sawtooth',0.13,t,bgmG);}
if((i&3)===0)tone(160,45,0.14,'sine',0.34,t,bgmG);
if(i===4||i===12){bnoise(t,0.12,0.22,1800,'bandpass');tone(220,120,0.08,'triangle',0.1,t,bgmG);}
if(i&1)bnoise(t,0.035,0.09,7000,'highpass');
const l=LDF[i];
if(l>=0){const f=MH(c[0]+12+l);tone(f,f,0.14,'square',0.055,t,bgmG);}
}
}
function bgmTick(){
if(!ac||!bgmG)return;
const now=ac.currentTime,want=scene==='fight'?'f':'m';
const vol=opt.mute?0:opt.bgm*(scene==='fight'&&paused?0.2:0.5);
if(BG.vol!==vol){BG.vol=vol;bgmG.gain.setTargetAtTime(vol,now,0.12);}
if(vol<=0)return;
if(BG.tr!==want||BG.nx<now-0.5){BG.tr=want;BG.st=0;BG.nx=now+0.06;}
const sd=want==='f'?0.1013:0.15625;
while(BG.nx<now+0.2){bgmStep(want,BG.st,BG.nx);BG.st=(BG.st+1)&63;BG.nx+=sd;}
}
