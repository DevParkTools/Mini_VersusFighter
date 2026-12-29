'use strict';
const SQ=[
{i:'오늘은 바둑 결승이다. 리모컨 이리 내.',q:'이 집 가장이 누군지 보여 주마.',w:'…안 보고 있었다. 눈만 감고 있었어.',b:'여보, 딱 10분만 보고 끌게.',e:['아빠는 20년 만에 리모컨을 정정당당하게 쟁취했다.','그리고 3분 만에 소파에서 코를 골기 시작했다.','“안 잔다. 보고 있다.”']},
{i:'공부하다가 잠깐 쉬는 거야. 잠깐이 네 시간일 뿐이지.',q:'수능엔 안 나와도 이건 꼭 봐야 해.',w:'아, 나 이제 진짜 공부하러 간다.',b:'엄마, 이거 교육방송이야!',e:['고3은 리모컨을 손에 넣고 교육방송을 틀었다.','5초 뒤 채널은 게임 대회로 돌아갔다.','“내일부터 진짜 한다.”']},
{i:'나 소파에서 일어난 거 3일 만이다. 각오해라.',q:'움직이게 만들지 마라. 배고프다.',w:'어휴… 다시 누워야겠다.',b:'누나, 나 면접 봤어. 텔레비전으로.',e:['삼촌은 리모컨을 배 위에 올려 두었다.','아무도 그 배 위의 리모컨을 꺼내 가지 못했다.','“면접은 다음 주에 볼게.”']},
{i:'본방 5분 전이야. 다들 비켜.',q:'팩 떨어지기 전에 끝낼게.',w:'스포일러만은 하지 마…',b:'엄마도 이 드라마 보잖아. 휴전하자.',e:['누나는 마침내 최종회를 본방으로 봤다.','결말은 “다음 시즌에 계속”이었다.','“작가님 어디 사세요?”']},
{i:'이 할미는 노래자랑만 보면 된다.',q:'밥은 먹고 덤비는 거냐?',w:'아이고 허리야. 용돈 줄 테니 그만하자.',b:'얘야, 너도 내 며느리 아니냐.',e:['할머니의 거실에 하루 종일 트로트가 울려 퍼졌다.','온 가족은 어느새 2절까지 외우고 있었다.','“한 곡 더 듣자.”']},
{i:'지금 안 사면 후회한다니까? 리모컨 줘 봐.',q:'매진까지 3분! 상담원 연결 중이야.',w:'이거 반품되지?',b:'언니 것도 하나 시켰어. 화내지 마.',e:['고모는 홈쇼핑 12개 채널을 전부 제패했다.','다음 날 현관문이 택배 때문에 열리지 않았다.','“이건 진짜 필요한 거야.”']},
{i:'만화 볼 거야! 비켜!',q:'나 이불에서 안 나갈 거야!',w:'으아앙, 엄마한테 이를 거야!',b:'엄마, 숙제 다 했어. 아마도.',e:['막내는 이불 속에서 만화 50편을 정주행했다.','숙제 공책은 여전히 새것처럼 깨끗했다.','“한 편만 더 보고 잘게.”']},
{i:'제사상 옆에 저 네모난 것이 무엇이냐.',q:'내가 네 고조할아버지다. 리모컨을 내놓아라.',w:'허허, 요즘 후손들은 손이 맵구나.',b:'증손주며느리야, 사극 한 편만 보자꾸나.',e:['조상님은 사극을 틀고 고증이 틀렸다며 화를 냈다.','제사는 끝났지만 조상님은 돌아가지 않았다.','“다음 회는 언제 하느냐.”']}
];
const BQ={q:'이 집 전기세 누가 내는지 알아? 다 꺼.',w:'그래… 딱 한 편만 보고 자.'};
const RP=['손에서 놓으면 끝이야.','시끄럽고, 리모컨 내놔.','먼저 잡은 사람이 임자지.','건전지는 내가 갈았어.'];
const RKL=['S','A','B','C'];
const SU={n:0,hp:0};
function wrapLines(t,mw,size){
ctx.font='700 '+size+'px '+FONT;
const out=[];let cur='';
for(const chh of t){const q=cur+chh;if(ctx.measureText(q).width>mw&&cur){out.push(cur);cur=chh===' '?'':chh;}else cur=q;}
if(cur)out.push(cur);
return out;
}
function startStory(ci){
ST={ci,i:0,seq:[],stg:[],lines:[],li:0,kind:'pre',used:0,cont:3,unl:-1,rank:0,wk:'',wl:null};
for(let k=1;ST.seq.length<5;k++)ST.seq.push((ci+k)%NCH);
ST.seq.push(8);
for(let i=0;i<5;i++)ST.stg.push((ci+i*3+1)%STG.length);
ST.stg.push(6);
buildPre();
setScene('story');
}
function buildPre(){
const oc=ST.seq[ST.i],ci=ST.ci;
ST.kind='pre';ST.li=0;
if(ST.i===5)ST.lines=[{s:8,t:BQ.q},{s:ci,t:SQ[ci].b}];
else if(ST.i===0)ST.lines=[{s:ci,t:SQ[ci].i},{s:oc,t:SQ[oc].q}];
else ST.lines=[{s:oc,t:SQ[oc].q},{s:ci,t:RP[(ST.i+ci)%RP.length]}];
}
function storyAdv(){
if(!ST)return;
ST.li++;
if(ST.li<ST.lines.length)return;
if(ST.kind==='pre'){mode='story';startMatch();}
else if(ST.kind==='post'){
ST.i++;
if(ST.i>=6){ST.kind='end';ST.li=0;ST.lines=SQ[ST.ci].e.map(t=>({s:-1,t}));}
else buildPre();
}else if(ST.kind==='end')storyClear();
}
function storyAfter(win){
if(win){
const oc=ST.seq[ST.i];
ST.kind='post';ST.li=0;ST.lines=[{s:oc,t:oc===8?BQ.w:SQ[oc].w}];
}else{
ST.kind='over';ST.li=0;ST.lines=[];
}
setScene('story');
}
function storyClear(){
const before=unlN();
SV.st[ST.ci]++;
const rk=Math.min(3,ST.used);
if(rk<SV.rk[ST.ci])SV.rk[ST.ci]=rk;
saveSV();
ST.kind='fin';ST.li=0;ST.rank=rk;ST.unl=unlN()>before?4+before:-1;
}
function survNext(){G.survNext=true;startMatch();G.survNext=false;}
function finishMatch(){
if(VS){vsFinish();return;}
const win=G.wins[0]>G.wins[1];
if(isStat()){
SV.pl++;
if(win)SV.w++;else SV.l++;
if(mode==='tag'){if(win)SV.tw++;else SV.tl++;}
const ids=G.tag?[G.tm[0][0].ci,G.tm[0][1].ci]:[G.f[0].ci];
for(let i=0;i<ids.length;i++){if(win)SV.cw[ids[i]]++;else SV.cl[ids[i]]++;}
}
if(mode==='survival'&&win){
SU.n++;SU.hp=Math.min(G.f[0].max,G.f[0].hp+G.f[0].max*0.3);
if(SU.n>SV.sb)SV.sb=SU.n;
saveSV();survNext();return;
}
saveSV();
if(mode==='story'){storyAfter(win);return;}
setScene('result');
}
