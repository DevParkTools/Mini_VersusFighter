'use strict';
DPQuality.onChange(resize);
const optRow=(tab,type,label,k,o)=>Object.assign({tab,type,label,get:()=>type==='toggle'?!!opt[k]:opt[k],set:v=>{opt[k]=+v;}},o);
const optTouch={when:()=>isTouch};
DPSettings.setup({
theme:{bg:'#fff3dc',text:'#2b1d1a',accent:'#ffe14a',accentText:'#2b1d1a',line:'#2b1d1a',off:'#d8c3a5'},
onChange(){applyOpt();save();resize();},
onOpen(){if(scene==='fight'&&!VS&&!paused)togglePause();},
rows:[
optRow('sound','range','배경음','bgm'),
optRow('sound','range','효과음','sfx',{done:()=>SFX.hitL()}),
optRow('sound','toggle','소리 끄기','mute'),
optRow('screen','toggle','화면 흔들림','shake'),
DPGfx.row,
optRow('control','choice','버튼 크기','ps',{options:[[0,'아주 작게'],[1,'작게'],[2,'보통'],[3,'크게']],when:optTouch.when}),
optRow('control','choice','버튼 진하기','pa',{options:[[2,'옅게'],[1,'보통'],[0,'진하게']],when:optTouch.when}),
optRow('control','toggle','왼손 모드','left',optTouch),
optRow('control','toggle','진동','vib',optTouch),
{tab:'game',type:'choice',label:'난이도',options:()=>DIFFS.map((d,i)=>[i,d.n]),get:()=>diffIdx,set:v=>{diffIdx=+v;},when:()=>!VS&&scene!=='fight'},
{tab:'game',type:'button',label:'조작법',text:'보기',close:true,when:()=>scene==='title',run:()=>{showHelp=true;}},
{tab:'game',type:'button',label:'대전 그만두기',text:'나가기',danger:true,close:true,when:()=>!!VS,run:()=>mp.leave()}
]
});
