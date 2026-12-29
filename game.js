{
const $=i=>document.getElementById(i),cv=$('cv'),c=cv.getContext('2d'),{S,E,L}=Art;
const still=matchMedia('(prefers-reduced-motion:reduce)').matches,FONT='"ZCOOL KuaiLe","PingFang SC","Microsoft YaHei",sans-serif';
const R=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),pick=a=>a[Math.random()*a.length|0];

const LAST=6;
const FOES={n:[0,[['bone',8]],[['bone',10],['bbow',3]],[['bone',10],['bbow',5],['brute',2]],[['brute',2],['bone',12],['wisp',3]],[['bking',1],['bone',12],['bbow',6]],[['bking',3],['bone',12],['bbow',4]]],
h:[0,0,[['brute',2],['bone',8],['bbow',3]],[['brute',3],['bone',11],['bbow',5]],[['bking',1],['bone',10],['wisp',4]],[['fking',4],['bone',10],['wisp',3]],[['fking',10],['dragon',1]]]};
// 每关打完后各档援军卡的概率
const ODDS=[0,[70,25,5,0,0],[55,32,11,2,0],[40,35,19,5,1],[28,34,27,9,2],[18,30,33,15,4]];
const BOTH=140,CAP=60,Tl=k=>Meta.T(k),rollPrice=()=>run.free>0?0:Math.round(30*(1-.04*Tl('m2b')));

/* ---------- 画面尺寸 ---------- */
let W,H,K,DPR,AW,TOP,BOT,CX,MID,bg;
function size(){DPR=Math.min(devicePixelRatio||1,2.5);const w=Math.max(innerWidth,240),h=Math.max(innerHeight,320);cv.width=w*DPR;cv.height=h*DPR;K=Math.min(w/400,h/700);W=w/K;H=h/K;CX=W/2;AW=Math.min(W,620);TOP=122;BOT=H-92;MID=(TOP+BOT)/2;bg=null;if(run)placeDoors()}
const TH=[{g:'#5a4855',d:'#4a3a47',l:'#6b5866',o:'#2f2733',w:'#8a8494',t:'#4b3a34'},{g:'#66563c',d:'#54462f',l:'#7a6849',o:'#322a20',w:'#94897a',t:'#6b4a2c'},{g:'#38555a',d:'#2c464b',l:'#47696e',o:'#1d2f35',w:'#7f979b',t:'#33403a'},{g:'#dcebf4',d:'#c3dae8',l:'#f6fcff',o:'#8bb9d6',w:'#e8f5fc',t:'#6d7f95',snow:1}];
const theme=()=>!run?0:run.stage>=LAST&&run.hard?3:CH_THEME[run.ch-1];
function backdrop(){const th=theme();if(bg&&bg.th==th)return bg;bg=document.createElement('canvas');bg.th=th;bg.width=cv.width;bg.height=cv.height;const g=bg.getContext('2d'),q=TH[th];g.scale(DPR*K,DPR*K);let s=7+th;const r=(a,b)=>{s=(s*16807)%2147483647;return a+s/2147483647*(b-a)};
 g.fillStyle=q.g;g.fillRect(0,0,W,H);
 for(let i=0;i<26;i++){g.fillStyle=i%2?q.d:q.l;g.globalAlpha=.35;g.beginPath();g.ellipse(r(0,W),r(TOP,BOT),r(20,70),r(8,22),0,0,7);g.fill()}g.globalAlpha=1;
 for(let i=0;i<70;i++){const x=r(0,W),y=r(TOP,BOT);if(i%5)E(g,x,y,r(1.5,4),r(1,2.4),i%2?q.d:q.l,0);else S(g,`M${x-8},${y}L${x-2},${y-4}L${x+3},${y+1}L${x+9},${y-2}`,0,0),L(g,`M${x-8},${y}L${x-2},${y-4}L${x+3},${y+1}L${x+9},${y-2}`,q.d,2)}
 const wall=(y,h)=>{g.fillStyle=INK;g.fillRect(0,y-3,W,h+6);for(let ro=0;ro<2;ro++)for(let x=-20-ro*18;x<W+20;){const w=r(28,44);g.fillStyle=ro?q.d:q.w;g.beginPath();g.roundRect(x,y+ro*h/2,w-3,h/2-2,5);g.fill();if(!ro){g.fillStyle='#ffffff40';g.fillRect(x+5,y+2,w-14,3)}x+=w}};
 g.fillStyle=q.o;g.fillRect(0,0,W,TOP-34);g.fillRect(0,BOT+26,W,H);
 const tree=(x,y,k)=>{g.save();g.translate(x,y);g.scale(k,k);S(g,'M-6,0L-4,-22L-20,-36L-17,-40L-4,-31L-3,-52L3,-52L4,-36L16,-49L20,-45L6,-26L7,0Z',q.t);if(q.snow)S(g,'M-22,-39C-18,-46 -10,-38 -6,-34ZM-6,-52C-4,-58 5,-58 6,-52Z','#fff',2);g.restore()};
 const spike=(x,y)=>S(g,`M${x-7},${y}L${x},${y-20}L${x+7},${y}Z`,q.w,2.6);
 for(let x=14;x<W;x+=r(44,70)){tree(x,TOP-36,r(.8,1.15));spike(x+26,TOP-34)}wall(TOP-36,28);wall(BOT+6,24);
 for(let x=20;x<W;x+=r(46,72)){r()<.5?0:0;tree(x,BOT+88,r(.7,1));spike(x+27,BOT+58)}
 g.fillStyle='#1d142030';g.fillRect(0,TOP-5,W,14);
 return bg}

/* ---------- 声音 ---------- */
let ac,mute=0,last={};try{mute=+localStorage.ch_mute||0}catch{}
function snd(k){if(!ac||mute||ac.state!='running')return;const t=ac.currentTime,gap={hit:.05,coin:.05}[k]||.12;if(t-(last[k]||-9)<gap)return;last[k]=t;
 const tone=(f,f2,d,v,ty='square',at=0)=>{const o=ac.createOscillator(),g=ac.createGain();o.type=ty;o.frequency.setValueAtTime(f,t+at);o.frequency.exponentialRampToValueAtTime(f2,t+at+d);g.gain.setValueAtTime(v,t+at);g.gain.exponentialRampToValueAtTime(.001,t+at+d);o.connect(g).connect(ac.destination);o.start(t+at);o.stop(t+at+d)};
 ({hit:()=>tone(R(160,230),60,.07,.05),boom:()=>tone(130,35,.3,.16,'sawtooth'),coin:()=>tone(R(900,1200),1700,.08,.035),pick:()=>[523,659,784].forEach((f,i)=>tone(f,f,.16,.07,'triangle',i*.07)),ice:()=>[1800,1300,2300].forEach((f,i)=>tone(f,f*.6,.35,.05,'sine',i*.04)),roar:()=>{tone(150,45,1,.2,'sawtooth');tone(97,38,1.1,.16)},win:()=>[523,659,784,1047].forEach((f,i)=>tone(f,f,.22,.08,'triangle',i*.11)),lose:()=>[392,330,262,196].forEach((f,i)=>tone(f,f*.97,.3,.08,'triangle',i*.17))})[k]()}

/* ---------- 状态 ---------- */
let run=null,phase='home',T=0,time=0,U=[],shots=[],parts=[],nums=[],coins=[],zones=[],rings=[],speed=1,shake=0,chosen=-1,foeMax=1,allyMax=1,fightT=0,dragon=null,cast=0,iris=1,irisX=200,irisY=300,banner='',shownGold=0;
const newRun=()=>{const army={axe:Tl('m4b')?12:8};return{v:3,team:[...Meta.m.team],ch:Meta.m.sel,cleared:0,hd:0,free:Tl('m5')*2,stage:1,army,gold:20+10*Tl('m1'),phase:'battle',hard:false,foes:FOES.n[1],offers:null,doors:null,adv:false}};
const save=()=>{if(run&&run.train)return;try{run?localStorage.ch_run=JSON.stringify(run):localStorage.removeItem('ch_run')}catch{}};
const pop=()=>Object.entries(run.army).reduce((a,[t,n])=>a+n*TIERS[D[t].tier].pop,0);
let ST={},war=0,quake=0,fx=[],areas=[],later=[],fallen=[],rich=0,bellUsed=0;
// lead 汇总上阵英雄的带队效果；满突破翻倍
let G={},LEADS=[];
function leads(){LEADS=run.team.map(id=>({...HERO[id].lead[1],m:Meta.m.own[id]&&Meta.m.own[id].con>=5?1.5:1}));for(const id of run.team)for(const e of Meta.own(id))if(e.k=='L')LEADS.push({f:e.f,...e.o,m:1});else if(e.k=='G')LEADS.push({f:'none',[e.g]:e.v,m:1});G={regen:0,low:0,first:0,cdr:0,ccr:0,dot:0,coin:0,boss:0,heal:0,eslow:0,eopen:0,turret:0,stone:0};for(const l of LEADS)for(const k in G)if(l[k])G[k]+=l[k]*l.m}
const fits=(f,d)=>!f||f=='all'||(f=='melee'?!d.rng:f=='rng'?!!d.rng:f=='t0'?d.tier===0:d.role==f);
function unit(t,side,x,y){const d=D[t],g=side?GROW**(run.ch-1):1;let q;if(side)q={hp:d.hp*g*(window.fh||FOE_HP),atk:d.atk*g*(window.fa||FOE_ATK),rate:1,ar:d.ar,mr:d.mr||0,crit:d.crit,heal:0};else{q={...(ST[t]=ST[t]||Meta.stats(t))};for(const l of LEADS)if(fits(l.f,d)){const e=k=>(l[k]||0)*l.m;q.hp*=1+e('hp');q.atk*=1+e('atk');q.rate*=1+e('rate');q.ar+=e('ar');q.mr+=e('mr');q.crit+=e('crit');q.cdmg+=e('cdmg');q.spd=(q.spd||0)+e('spd');q.rng=(q.rng||0)+e('rng');q.ls=(q.ls||0)+e('ls');q.dr=(q.dr||0)+e('dr')}}
 const hp=q.hp;return{pls:q.ls||0,pdr:q.dr||0,fx:!side&&d.hero?Meta.fx(t).filter(e=>e.t):null,did:new Set(),tm:new Map(),t,d,side,x,y,hp,max:hp,atk:q.atk,rate:q.rate,ar:q.ar,mr:q.mr||0,crit:q.crit,cdmg:q.cdmg||2,heal:q.heal,lspd:q.spd||0,lrng:d.rng?q.rng||0:0,n:0,sk:d.hero?HERO[t].sk[1]*.35:(d.every||0)*.35,casts:0,sh:0,shT:0,shO:{},bs:[],B:zero(),dots:[],slow:0,stun:0,fr:0,inv:0,hide:0,imm:0,warm:0,charm:0,refl:0,cd:R(0,.4),re:R(0,.3),face:side?-1:1,flash:0,sw:0,frz:0,kx:0,ky:0,ph:R(0,6),tgt:null,mv:0,drop:0,sc:1,sx:x,sy:y}}
const zero=()=>({atk:0,rate:0,spd:0,ar:0,mr:0,arm:0,rng:0,dr:0,crit:0,cdmg:0,ls:0,miss:0,dodge:0,vul:0,regen:0,whirl:0,lace:0,thru:0,claw:0});
function slots(list,base,dir){const L2=[...list].sort((a,b)=>a.d.row-b.d.row||a.d.r-b.d.r);let y=base,i=0;while(i<L2.length){let w=0,row=[],h=0;while(i<L2.length&&row.length<12){const u=L2[i],ww=u.d.r*2+11;if(w+ww>AW-30||(row.length&&Math.abs(u.d.row-row[0].d.row)>1))break;row.push(u);w+=ww;h=Math.max(h,u.d.r);i++}if(!row.length)row.push(L2[i++]);let x=CX-w/2;y+=dir*h;for(const u of row){u.sx=x+u.d.r+5.5;u.sy=clamp(y,TOP+24,BOT-2);x+=u.d.r*2+11}y+=dir*(h+7)}}
const allies=()=>U.filter(u=>!u.side),foes=()=>U.filter(u=>u.side);
function muster(){U=[];leads();for(const id of run.team)U.push(unit(id,0,CX,BOT));for(const[t,n]of Object.entries(run.army))for(let i=0;i<n;i++)U.push(unit(t,0,CX,BOT));}
function clear(){fx=[];areas=[];later=[];fallen=[];rich=0;bellUsed=0;shots=[];parts=[];nums=[];coins=[];zones=[];rings=[];dragon=null;cast=0}
function go(p){phase=p;T=0;$('sheet').hidden=p!='cards';$('doors').hidden=p!='doors';hud()}
function hud(){$('hud').hidden=!run||phase=='home';if(!run)return;$('stage').textContent=`${run.ch}-${run.stage} ${CHAPTERS[run.ch-1]}`;$('spd').textContent=speed+'倍';const tr=!!run.train;$('tre').hidden=$('tset').hidden=$('train').hidden=!tr;$('stage').hidden=$('goldP').hidden=tr;$('quit').setAttribute('aria-label',tr?'离开训练场':'退出出征')}

/* ---------- 流程 ---------- */
function startBattle(){ST={};war=0;run.phase='battle';save();clear();muster();allyMax=U.length;const es=[];for(const[t,n]of run.foes)for(let i=0;i<n;i++)es.push(unit(t,1,CX,TOP));
 dragon=es.find(u=>u.t=='dragon')||null;const grunts=es.filter(u=>u!=dragon);slots(U,MID+(dragon?95:48),1);slots(grunts,MID+(dragon?25:-48),-1);for(const u of U){u.x=u.sx;u.y=u.sy+230}for(const u of grunts){u.x=u.sx;u.y=u.sy-230}if(dragon){dragon.x=dragon.sx=CX;dragon.sy=TOP+128;dragon.y=TOP-160;dragon.cd=3;dragon.z=4.5}
 U.push(...es);foeMax=es.length;fightT=0;skills();banner=run.train?'训练场':run.stage>=LAST?(run.hard?'决战 霜翼巨龙':'决战 枯骨王'):`第${run.ch}章 第${run.stage}关`;$('live').textContent=banner;bg=null;irisX=CX;irisY=MID;go('intro');if(dragon)snd('roar')}
function rollCard(odds,used,min=0){let x=Math.random()*100,k=0;while(k<4&&x>=odds[k])x-=odds[k++];k=Math.max(k,min);const ok=t=>!used.includes(t)&&!(D[t].tier==4&&run.army[t]);for(let q=k;q>=0;q--){const L=UNITS.filter(t=>D[t].tier==q&&ok(t));if(L.length)return{t:pick(L),low:q<2}}const L=UNITS.filter(ok);return L.length?{t:pick(L),low:1}:null}
function makeOffers(lucky){const o=[],used=[],odds=ODDS[Math.min(run.stage,5)],n=2+Tl('m4a');for(let i=0;i<n;i++){const c=rollCard(odds,used,lucky?2:0);if(c){used.push(c.t);o.push({t:c.t,n:D[c.t].n1})}}
 if(run.adv){const e=5*Tl('m3'),c=rollCard([0,0,70-e,25+e,5],used);if(c)o.push({t:c.t,n:D[c.t].n1*(c.low?2:1),adv:1})}run.offers=o}
function startCards(){run.phase='cards';if(!run.offers)makeOffers();save();chosen=-1;slots(allies(),TOP+20,1);go('cards');drawCards()}
function drawCards(){const has=run.offers.some(o=>o.adv);$('sheetT').textContent=has?'选一队援军，最后一张是困难奖励':'选一队援军';$('pop').textContent=`人口 ${pop()}/${CAP}`;$('cards').innerHTML=run.offers.map((o,i)=>{const q=TIERS[D[o.t].tier];return`<button class="card ${o.adv?'adv':''}" id="k${i}" style="--card:${q.c};--lit:${q.l};animation-delay:${i*.09}s"><canvas></canvas><b class="out">×${o.n}</b><i class="out">${D[o.t].n}</i><small>${q.n}${ROLE[D[o.t].role].n}，${D[o.t].tip}</small></button>`}).join('');
 run.offers.forEach((o,i)=>{const e=$('k'+i);Art.icon(e.firstChild,o.t);e.onclick=()=>take([i])});$('rc').textContent=rollPrice()||'免费';$('bc').textContent=BOTH;money()}
function money(){$('reroll').disabled=run.gold<rollPrice()||chosen>=0;$('both').disabled=run.gold<BOTH||chosen>=0}
function take(ix){if(phase!='cards'||chosen>=0)return;chosen=ix.length?ix[0]:9;money();snd('pick');run.offers.forEach((o,i)=>$('k'+i).classList.add(ix.includes(i)?'sel':'no'));
 const add=ix.map(i=>run.offers[i]);for(const o of add){o.n=Math.max(0,Math.min(o.n,Math.floor((CAP-pop())/TIERS[D[o.t].tier].pop)));if(o.n)run.army[o.t]=(run.army[o.t]||0)+o.n}
 run.offers=null;run.adv=false;makeDoors();run.phase='doors';save();
 setTimeout(()=>{if(phase!='cards')return;go('join');for(const o of add)if(!o.n)nums.push({x:CX,y:MID-50,s:'人口已满',col:'#ff8b6b',t:0,big:26,txt:1});else{rings.push({x:CX,y:MID+20,t:0,r:80});for(let i=0;i<o.n;i++){const a=i/o.n*6.28,k=o.n>1?22+o.n*2:0,u=unit(o.t,0,CX+Math.cos(a)*k,MID+20+Math.sin(a)*k*.6);u.drop=1+i*.03;U.push(u)}nums.push({x:CX,y:MID-50,s:D[o.t].n+' ×'+o.n,col:'#ffe066',t:0,big:26,txt:1})}},420)}
function makeDoors(){const s=run.stage+1,d=[{hard:false,list:FOES.n[s]},{hard:true,list:FOES.h[s]}];run.doors=Math.random()<.5?d:d.reverse()}
function startDoors(){run.phase='doors';save();chosen=-1;slots(allies(),MID+62,1);go('doors');placeDoors();run.doors.forEach((d,i)=>$('d'+i).setAttribute('aria-label',(d.hard?'困难门，':'普通门，')+d.list.map(([t,n])=>t=='dragon'?'隐藏Boss':D[t].n+n+'个').join('，')))}
const doorX=i=>CX+(i?1:-1)*Math.min(98,AW*.245),doorY=()=>TOP+218;
function placeDoors(){for(const i of[0,1]){const s=$('d'+i).style;s.left=(doorX(i)-88)*K+'px';s.top=(doorY()-218)*K+'px';s.width=176*K+'px';s.height=230*K+'px'}}
function enter(i){if(phase!='doors'||T<.4)return;chosen=i;snd('pick');const d=run.doors[i];$('live').textContent=d.hard?'进入困难门':'进入普通门';go('enter');allies().sort((a,b)=>a.y-b.y).forEach((u,j,a)=>u.wait=.35+j*Math.min(.05,1.4/a.length))}
function nextStage(){const d=run.doors[chosen];run.back=JSON.stringify({...run,back:null});run.stage++;run.hard=d.hard;run.foes=d.list;run.doors=null;startBattle();iris=0}
function win(){snd('win');run.cleared++;if(run.hard)run.hd++;run.adv=run.hard&&run.stage<LAST;for(const u of foes())u.hp=0;zones=[];shots=[];go('win')}
function afterWin(){for(const k of coins)run.gold+=k.v;coins=[];if(run.stage>=LAST)return finish(true);U=U.filter(u=>!u.side&&!u.tmp);leads();// 阵亡的士兵下一关归队
 const have={};for(const u of U){have[u.t]=(have[u.t]||0)+1;u.hp=u.max;u.frz=u.stun=u.sh=u.inv=u.hide=0;u.bs=[];u.B=zero();u.dots=[];u.look=''}for(const[t,n]of[...run.team.map(t=>[t,1]),...Object.entries(run.army)])for(let i=have[t]||0;i<n;i++){const u=unit(t,0,R(CX-90,CX+90),BOT-10);u.drop=1+R(0,.3);U.push(u)}run.offers=null;startCards()}
function finish(w){go('over');const dr=run.hard&&w;run.phase='over';run.res={ch:run.ch,cleared:run.cleared,hd:run.hd,gold:run.gold,won:w,dragon:dr,stone:(leads(),G.stone)};const back=!w&&run.back;
 $('ot').textContent=w?(dr?'屠龙成功！':'通关！'):`倒在第${run.stage}关`;$('op').textContent=w?(run.ch>=Meta.m.ch&&run.ch<10?`第${run.ch+1}章「${CHAPTERS[run.ch]}」已解锁`:'材料已经带回营地'):'回营地升级英雄、强化装备，再来会轻松很多。';
 $('loot').innerHTML='';$('again').textContent=w?'回营地':'带着材料回营地';$('back').hidden=!back;$('over').hidden=false;if(w){snd('win');pay()}else snd('lose');save()}
function pay(){if(!run||!run.res)return;const L=Meta.settle(run.res);run.res=null;run.back=null;$('loot').innerHTML=Home.loot(L);save();return L}
function home(){const L=run&&run.res?pay():null,tr=run&&run.train;run=null;if(!tr)save();$('train').hidden=true;clear();U=[];phase='home';$('skills').hidden=true;T=0;iris=1;bg=null;$('over').hidden=$('sheet').hidden=$('doors').hidden=true;hud();Home.show(L)}

/* ---------- 战斗 ---------- */
function num(x,y,s,col,big){if(typeof s=='number'){if(nums.some(n=>n.vx!=null&&n.t<.16&&Math.abs(n.x-x)<20&&Math.abs(n.y-y)<11))return;if(s>=1e4)s=(s/1e4).toFixed(1)+'万'}if(nums.length<46)nums.push({x:x+R(-8,8),y,s:''+s,col,t:0,big:big||15,vx:R(-14,14)})}
function puff(x,y,col,n,v=60){if(parts.length<260)for(let i=0;i<n;i++){const a=R(0,6.28);parts.push({x,y,vx:Math.cos(a)*R(.3,1)*v,vy:Math.sin(a)*R(.3,1)*v-20,t:0,d:R(.3,.6),r:R(2,5.5),col})}}
function die(u,src,o={}){if(u.t=='dummy'){u.hp=u.max;u.dots=[];run.train.down++;num(u.x,u.y-78,'打倒','#ffcf3f',18);return}u.hp=0;puff(u.x,u.y-12,u.side?'#e9e2f2':'#b64a3a',9,80);
 for(const q of u.dots)if(q.kind=='poison'){if(q.boom)boomAt(q.src,u.x,u.y,55,q.boom,'#8fd63f');if(q.spread)for(const e of near(u,70,u.side))if(e!=u&&!e.dots.some(z=>z.kind=='poison'))e.dots.push({...q,acc:0})}
 if(u.end&&u.own)boomAt(u.own,u.x,u.y,70,u.end,'#e8c08a');
 if(!u.side&&!u.tmp&&!u.d.hero)fallen.push(u.t);
 if(u.side){let v=Math.round(u.d.coin*(run.hard?1.5:1)*(1+.04*Tl('m2a')+G.coin)*(rich>0?2:1)*(o.gold||1));if(run.train)v=0;while(v>0){const q=Math.min(v,v>12?4:v>5?2:1);coins.push({x:u.x,y:u.y,tx:clamp(u.x+R(-30,30),CX-AW/2+10,CX+AW/2-10),ty:clamp(u.y+R(-18,18),TOP+10,BOT-6),t:0,v:q,fly:0});v-=q}if(src&&src.ext>0){const b=src.bs.find(b=>b.k=='dance');if(b){b.t+=1;src.ext--}}if(src&&!src.side&&Tl('w4a'))src.fr=2}if(u.d.r>16){shake=.35;snd('boom')}}
// 法术伤害看魔抗，物理伤害看护甲：法师和辅助的伤害、火冰类弹道、灼烧和中毒算法术
const magic=(kind,src,o)=>kind=='dot'?o.dk!='bleed':kind=='thorn'?false:['fire','frost','leaf','wisp','ice'].includes(kind)||kind=='skill'&&!!src&&(src.d.role=='mag'||src.d.role=='sup');
function hurt(u,dmg,kind,src,o={}){if(u.hp<=0)return 0;const mine=src&&!src.side,plain=kind=='melee'||kind=='arrow'||kind=='fire'||kind=='frost'||kind=='leaf'||kind=='wisp'||kind=='ice';if(u.inv>0){if(u.refl&&src&&src.hp>0&&u.bell>0&&kind!='thorn')hurt(src,dmg*.3,'thorn',u);return 0}
 if(plain&&src&&Math.random()<src.B.miss||plain&&Math.random()<u.B.dodge){num(u.x,u.y-u.d.r*3,'闪','#dfe6ee',15);return 0}
 let first=mine&&src.t=='wolf'&&!src.bit;if(mine&&!src.hit1&&kind!='dot'){dmg*=1+G.first;src.hit1=1}if(first)src.bit=1;if(mine&&src.rush&&plain){dmg*=1+src.rush;src.rush=0}
 const cr=kind!='dot'&&kind!='thorn'&&(first||o.crit||Math.random()<(src?src.crit+src.B.crit:.05));if(!o.pierce)dmg*=100/(100+Math.max(0,magic(kind,src,o)?u.mr+u.B.mr:(u.ar+u.B.ar)*(1+u.B.arm))*(mine?1-.05*Tl('w3'):1));if(mine&&u.d.big)dmg*=(Tl('w4b')?1.15:1)*(1+G.boss);dmg*=(1+u.B.vul)*(1-Math.min(.8,u.B.dr));
 if(!u.side){if(u.t=='shield'&&fightT<6)dmg*=.75;if(u.hp<u.max*.3&&Tl('g4a'))dmg*=.8;if(kind=='melee'&&src&&src.hp>0){if(Tl('g4b'))hurt(src,dmg*.1,'thorn',u);if(u.own&&u.reflect)hurt(src,dmg*u.reflect,'thorn',u);if(u.hot>0)dot(u,src,.3,3,'burn')}if(u.took!=null)u.took+=dmg}
 dmg=Math.max(1,Math.round(dmg*R(.88,1.12)*(cr?(src?src.cdmg+src.B.cdmg:2):1)));if(run.train&&u.side&&src){const k=src.d.hero?src.t:src.own&&src.own.d.hero?src.own.t:'army',q=run.train.by;q[k]=(q[k]||0)+dmg}let real=dmg;if(u.sh>0){const a=Math.min(u.sh,dmg);u.sh-=a;real-=a;if(u.sh<=0)unshield(u)}
 if(!u.side&&real>=u.hp&&Tl('g5')&&!u.saved&&!u.tmp){u.saved=1;u.hp=1;u.inv=1;rings.push({x:u.x,y:u.y,t:0,r:22});return 0}u.hp-=real;u.flash=.09;if(mine&&src.B.ls&&src.hp>0)src.hp=Math.min(src.max,src.hp+dmg*src.B.ls);
 num(u.x,u.y-u.d.r*3.4,dmg,u.side?(cr?'#ff9d2e':kind=='dot'?'#b6f05a':kind=='skill'?'#ffcf3f':kind=='fire'?'#ffd84a':'#fff'):kind=='ice'?'#c9a2ff':'#ff5a45',cr?22:kind=='skill'?19:kind=='dot'?12:15);if(kind!='dot')snd('hit');
 if(src&&!u.d.boss&&!u.d.obj&&kind!='dot'){const a=Math.atan2(u.y-src.y,u.x-src.x),k=(cr?70:34)*(src.t=='ogre'&&u.d.r<15?3:1)*11/u.d.r;u.kx+=Math.cos(a)*k;u.ky+=Math.sin(a)*k}
 if(u.hp<=0){die(u,src,o);if(mine&&src.fx)fire(src,'k',u)}else if(u.fx){for(const e of u.fx)if(e.t=='l'&&u.hp<u.max*e.n/100&&!u.did.has(e)){u.did.add(e);act(u,e,src)}if(plain)fire(u,'g',src)}if(cr&&mine&&src.fx&&u.hp>0)fire(src,'x',u);return dmg}
// 天赋和命座的触发效果
let deep=0;
function fire(u,t,g){if(deep)return;for(const e of u.fx)if(e.t==t&&(t=='h'?u.n%e.n==0:t=='g'?Math.random()*100<e.n:true))act(u,e,g)}
function act(u,ef,g){if(deep||u.hp<=0&&ef.t!='k')return;deep=1;try{const vg=g&&g.side?g:cluster(1);for(const e of ef.a){const L=e.z=='!'?B.foes():!vg?[]:e.z=='*'?near(vg,70):vg.hp>0?[vg]:[],bf=(k,s=-1)=>{for(const q of L)B.buff(q,{[k]:s*e.v/100},e.s,e)};
 const who=()=>e.w=='T'?B.allies():e.w=='W'?B.allies().sort((a,b)=>a.hp/a.max-b.hp/b.max).slice(0,e.n):[u];
 switch(e.k){case'dmg':if(e.z&&vg)rings.push({x:vg.x,y:vg.y,t:0,r:e.z=='!'?150:70,col:GRADE[HERO[u.t].g].l});for(const q of L)B.hit(u,q,e.v);break;case'burn':case'poison':case'bleed':for(const q of L)dot(u,q,e.v,e.s,e.k);break;case'slow':bf('spd');break;case'vul':bf('vul',1);break;case'weak':bf('atk');break;case'arm':bf('arm');break;case'stun':for(const q of L)stun(q,e.v);break;case'frz':for(const q of L)B.frz(q,e.v);break;case'push':for(const q of L)B.push(q,u,190);break;case'pull':if(vg)B.pull(vg.x,vg.y,100,.7);break;case'gold':run.gold+=e.v;break;case'cd':u.sk-=e.v;break;case'inv':u.inv=Math.max(u.inv,e.v);u.bell=0;break;case'heal':for(const q of who())B.heal(q,q.max*e.v/100);break;case'sh':for(const q of who())B.shield(q,q.max*e.v/100,8,{});break;case'buf':for(const q of e.team?B.allies():[u])B.buff(q,{...e.o},e.s,e);break;case'sum':for(let i=0;i<e.v&&B.allies().filter(q=>q.tmp).length<14;i++)B.summon(e.u,u.x+(i-(e.v-1)/2)*26,u.y+14,u,e.u=='turret'?{hp:u.max*.4,atk:u.atk*.45,life:20}:{})}}}finally{deep=0}}
function morphFx(u,howl=u.howl){B.wave(u.x,u.y,70,'#dfeaff');puff(u.x,u.y-20,'#aab8d8',18,120);if(howl){B.key='howl';snd('roar');B.wave(u.x,u.y,200,'#fff');for(const q of near(u,150))stun(q,1);for(const q of B.allies())B.buff(q,{atk:.15},6,'howl')}}
function unshield(u){u.sh=0;if(u.shO.boom&&u.hp>0){rings.push({x:u.x,y:u.y,t:0,r:48,col:'#ffcf3f'});for(const q of near(u,48,1))stun(q,1)}u.shO={}}
const near=(p,r,side=1)=>U.filter(q=>q.side==side&&q.hp>0&&Math.hypot(q.x-p.x,q.y-p.y)<r+q.d.r);
function stun(q,s){if(q.imm>0||q.d.obj||q.inv>0)return;if(q.d.boss)s*=.5;if(!q.side)s*=1-Math.min(.6,G.ccr);q.stun=Math.max(q.stun,s)}
function dot(u,q,m,t,kind,o={}){const e=q.dots.find(z=>z.kind==kind);const n={kind,t,m,src:u,acc:0,...o};if(e)Object.assign(e,n);else q.dots.push(n)}
function boomAt(u,x,y,r,m,col){fx.push({t:0,d:.4,draw(c,p){c.globalAlpha=1-p;E(c,x,y,r*(.4+p*.7),r*(.3+p*.5),col+'90',0);E(c,x,y,r*.5*(1-p),r*.4*(1-p),'#fff6c0',0)}});puff(x,y,col,12,130);snd('boom');shake=Math.max(shake,.22);if(m)for(const q of near({x,y},r))hurt(q,u.atk*(1+u.B.atk)*m,'skill',u)}
// 英雄技能用到的战斗接口
const B={R,pick,snd,puff,CX:()=>CX,start:()=>allyMax,morph(u,look,o,t,howl){u.look=look;u.howl=howl;B.buff(u,o,t,'form');morphFx(u,howl);num(u.x,u.y-80,'变身！','#ffcf3f',24)},foes:()=>U.filter(u=>u.side&&u.hp>0),allies:()=>U.filter(u=>!u.side&&u.hp>0&&!u.d.obj),any:()=>{const L=B.foes();return L.length?pick(L):null},cluster:()=>cluster(1),strong:()=>B.foes().sort((a,b)=>b.hp-a.hp)[0],closest:u=>B.foes().sort((a,b)=>Math.hypot(a.x-u.x,a.y-u.y)-Math.hypot(b.x-u.x,b.y-u.y))[0],near:(p,r)=>near(p,r),hurtest:()=>B.allies().sort((a,b)=>a.hp/a.max-b.hp/b.max)[0],
front:()=>Math.min(...B.allies().map(u=>u.y),BOT),foeFront:()=>Math.max(...B.foes().map(u=>u.y),TOP),
hit:(u,q,m,o)=>hurt(q,u.atk*(1+u.B.atk)*m,'skill',u,o),raw:(u,q,d)=>hurt(q,d,'skill',u),kill(u,q){num(q.x,q.y-40,'吓破胆','#fff',16);die(q,u)},
heal(q,n,quiet){if(q.hp<=0||q.d.obj)return;n=Math.min(q.max-q.hp,n*(1+G.heal+.05*Tl('g2b')));if(n<1)return;q.hp+=n;if(!quiet||Math.random()<.3)num(q.x,q.y-36,'+'+Math.round(n),'#7ef06a',16)},
buff(q,o,t,k=B.key){const e=q.bs.find(b=>b.k==k);if(e){e.o=o;e.t=t}else q.bs.push({k,o,t})},key:'',cleanse(q){q.frz=q.stun=q.slow=0;q.bs=q.bs.filter(b=>!(b.o.spd<0||b.o.rate<0))},
shield(q,n,t,o){if(q.hp<=0)return;q.sh=Math.max(q.sh,n);q.shT=t;q.shO=o},stun,frz(q,s){if(q.d.boss)s*=.4;q.frz=Math.max(q.frz,s)},dot,
later(d,f){const k=B.key;later.push({t:fightT+d,f(){B.key=k;f()}})},area(a){areas.push({t:0,acc:.5,key:B.key,...a})},rich:t=>rich=t,pay(n){if(run.gold<n)return false;run.gold-=n;return true},
push(q,u,v){if(q.d.boss||q.d.obj)return;const a=Math.atan2(q.y-u.y,q.x-u.x),k=v*(q.d.r>16?.5:1);q.kx+=Math.cos(a)*k;q.ky+=Math.sin(a)*k},pull(x,y,r,p){for(const q of near({x,y},r))if(!q.d.boss){q.kx+=(x-q.x)*p*7;q.ky+=(y-q.y)*p*7}},
dash(u,p,exact){const x0=u.x,y0=u.y-14,a=Math.atan2(p.y-u.y,p.x-u.x),r=exact?0:(p.d?p.d.r:0)+u.d.r+4;u.x=clamp(p.x-Math.cos(a)*r,CX-AW/2+12,CX+AW/2-12);u.y=clamp(p.y-Math.sin(a)*r,TOP+22,BOT);const x1=u.x,y1=u.y-14;fx.push({t:0,d:.25,draw(c,p){c.globalAlpha=.6*(1-p);L(c,`M${x0},${y0}L${x1},${y1}`,'#fff',14*(1-p))}})},
past(u,p,n){const a=Math.atan2(p.y-u.y,p.x-u.x),d=Math.hypot(p.x-u.x,p.y-u.y)+n;return{x:u.x+Math.cos(a)*d,y:u.y+Math.sin(a)*d}},
line(x0,y0,x1,y1,w){const dx=x1-x0,dy=y1-y0,l=dx*dx+dy*dy||1;return B.foes().filter(q=>{const t=clamp(((q.x-x0)*dx+(q.y-y0)*dy)/l,0,1);return Math.hypot(q.x-x0-dx*t,q.y-y0-dy*t)<w+q.d.r})},
summon(t,x,y,src,o){const u=unit(t,0,clamp(x,CX-AW/2+14,CX+AW/2-14),clamp(y,TOP+40,BOT));u.tmp=1;u.own=src;if(o.hp)u.hp=u.max=o.hp;if(o.k){u.hp=u.max=u.max*o.k;u.atk*=o.ak}if(o.atk!=null)u.atk=o.atk;u.life=o.life||0;u.end=o.end;u.reflect=o.refl;u.drop=o.drop||.6;U.push(u)},
revive(n,u){for(let i=0;i<n&&fallen.length;i++){const t=fallen.pop(),q=unit(t,0,u.x+R(-40,40),u.y+R(-10,20));q.drop=1;q.hp=q.max*.5;U.push(q);rings.push({x:q.x,y:q.y,t:0,r:24,col:'#7ef06a'})}},
bomb(u,x,y,r,m,f,o={}){fx.push({t:0,d:.32,draw(c,p){c.globalAlpha=.35;E(c,x,y,r*p,r*p*.7,o.col||'#ff8a1f',0);c.globalAlpha=1;E(c,x-50*(1-p),y-230*(1-p),9,9,o.col||'#4a4458',2.6);E(c,x-50*(1-p)-3,y-230*(1-p)-3,3,3,'#fff',0)},end(){boomAt(u,x,y,r,0,o.col||'#ffb03a');for(const q of near({x,y},r))B.hit(u,q,m,o);if(f)f()}})},
boom:(x,y,r)=>boomAt(null,x,y,r,0,'#ffb03a'),burnArea(u,x,y,r,d,m){B.area({x,y,r,d,side:1,kind:'burn',f:q=>B.hit(u,q,m*.5)})},
fly(u,q,kind,wait,f){const x0=u.x,y0=u.y-26;fx.push({t:-wait,d:.34,draw(c,p){if(p<0)return;const x=x0+(q.x-x0)*p,y=y0+(q.y-14-y0)*p-Math.sin(p*3.14)*46;c.translate(x,y);if(kind=='crow'){const w=Math.sin(p*30)*7;S(c,`M-10,0C-6,-6 6,-6 12,-1L4,3C-2,5 -8,4 -10,0Z`,'#2f2b45',2);S(c,`M-2,-3L-8,${-10+w}L5,-3Z`,'#6a5a9e',2)}else if(kind=='vial'){E(c,0,0,7,7,'#ff8aa8',2.4);E(c,-2,-2,2,2,'#fff',0)}else if(kind=='tnt'){S(c,'M-10,-7L10,-7L10,7L-10,7Z','#e2432f',2.6);L(c,'M0,-7L4,-14','#ffcf3f',3)}else{const k=kind=='bigfire'?2.2:1.1;c.scale(k,k);E(c,0,0,8,8,'#ff8a1f',2.4);E(c,1,0,4,4,'#ffe066',0)}},end:f})},
beam(u,q,col){const x0=u.x,y0=u.y-18,x1=q.x,y1=q.y-12;fx.push({t:0,d:.32,draw(c,p){c.globalAlpha=1-p;L(c,`M${x0},${y0}L${x1},${y1}`,INK,13*(1-p)+2);L(c,`M${x0},${y0}L${x1},${y1}`,col,8*(1-p)+1)}})},
bolt(a,b){const n=5;let d=`M${a.x},${a.y-16}`;for(let i=1;i<n;i++)d+=`L${a.x+(b.x-a.x)*i/n+R(-9,9)},${a.y-16+(b.y-a.y)*i/n+R(-9,9)}`;d+=`L${b.x},${b.y-14}`;snd('ice');fx.push({t:0,d:.22,draw(c,p){c.globalAlpha=1-p*p;L(c,d,INK,8);L(c,d,'#fff06a',4);L(c,d,'#fff',1.6)}})},
wave(x,y,r,col){fx.push({t:0,d:.55,draw(c,p){c.globalAlpha=1-p;for(const k of[1,.78])E(c,x,y,r*p*k,r*p*.7*k,'',0),c.lineWidth=9*(1-p)+1,c.strokeStyle=col,c.beginPath(),c.ellipse(x,y,r*p*k,r*p*.7*k,0,0,7),c.stroke()}})},
tide(){snd('ice');fx.push({t:0,d:.85,draw(c,p){const y=BOT+30-(BOT-TOP+90)*p;c.globalAlpha=p>.8?(1-p)*5:1;let d=`M-10,${y+54}L-10,${y}`;for(let x=-10;x<W+20;x+=44)d+=`C${x+8},${y-24} ${x+28},${y-26} ${x+32},${y-7}C${x+35},${y-2} ${x+40},${y} ${x+44},${y}`;S(c,d+`L${W+34},${y+54}Z`,'#4fb8dcc0',3.4);L(c,`M0,${y+16}L${W},${y+16}`,'#e0fbff',5)}})},
slash(x,y){fx.push({t:0,d:.28,draw(c,p){c.globalAlpha=1-p;c.translate(x,y-12);c.rotate(-.7);S(c,`M${-60+p*30},0C-20,${-13*(1-p)} 20,${-13*(1-p)} ${60+p*10},0C20,4 -20,4 ${-60+p*30},0Z`,'#fff',2.6)}});snd('hit')},
net(x,y,r,d){fx.push({t:0,d,draw(c,p){const k=Math.min(1,p*d*6);c.globalAlpha=p>.85?(1-p)/.15:.9;c.translate(x,y);c.scale(k,k*.72);E(c,0,0,r,r,'#e8d8a840',4);for(let i=-2;i<=2;i++){const h=Math.sqrt(r*r-(i*r/2.6)**2);L(c,`M${i*r/2.6},${-h}L${i*r/2.6},${h}M${-h},${i*r/2.6}L${h},${i*r/2.6}`,'#f1e6c0',2.4)}}})},
dog(u,i,n,f){const x=CX+(i-(n-1)/2)*Math.min(46,(AW-50)/n),y0=BOT+20+i%2*24,hit=new Set();fx.push({t:0,d:1,draw(c,p){const y=y0-(BOT-TOP+70)*p;c.translate(x,y-Math.abs(Math.sin(p*26))*7);c.scale(i%2?-.72:.72,.72);Art.draw(c,'wolf')},tick(p){const y=y0-(BOT-TOP+70)*p;for(const q of near({x,y},24))if(!hit.has(q)){hit.add(q);f(q)}}})},
hook(q,x,y){const x0=q.x,y0=q.y;q.hooked=.5;fx.push({t:0,d:.48,draw(){},tick(p){q.x=x0+(x-x0)*p;q.y=y0+(y-y0)*p;q.drop=Math.sin(p*3.14)*.55},end(){q.drop=0}})},
breath(u,a,col){for(let i=0;i<26;i++){const v=R(260,520),b=a+R(-.55,.55);parts.push({x:u.x,y:u.y-18,vx:Math.cos(b)*v,vy:Math.sin(b)*v,t:-R(0,.15),d:R(.35,.55),r:R(6,14),col:i%3?col:'#fff6c0'})}snd('roar');shake=.3}};
// 放主动技能：u 英雄
function useSkill(u){if(phase!='fight'||u.hp<=0||u.sk>0||u.stun>0||u.frz>0||!B.foes().length)return false;const h=HERO[u.t],o=Meta.m.own[u.t]||{bt:0,tal:[0,0,0]},t=k=>k===1?!!o.tal[0]:k===3?!!o.tal[2]:o.tal[1]===k;B.key=u.t;const ps=Meta.own(u.t),sm=k=>ps.reduce((a,e)=>a+(e.k==k?e.v:0),0),k=1+sm('S')/100;u.sk=Math.max(4,h.sk[1]-sm('K'));u.casts++;if(h.cast(B,u,k,t)===false){u.sk=0;u.casts--;return false}if(u.fx)fire(u,'c');if(Math.random()*100<sm('E'))B.later(.7,()=>{if(u.hp>0&&B.foes().length){const s=u.sk;u.casts++;h.cast(B,u,k,t);u.sk=Math.min(s,u.sk);num(u.x,u.y-60,'再来一次','#ffcf3f',18)}});u.sw=1;nums.push({x:u.x,y:u.y-62,s:h.sk[0],col:GRADE[h.g].l,t:0,big:21,txt:1});rings.push({x:u.x,y:u.y,t:0,r:34,col:GRADE[h.g].l});return true}
function opening(){const has=(id,f)=>{const u=U.find(u=>u.t==id&&!u.side),o=Meta.m.own[id];if(u&&o&&f(o))return u};
 if(G.turret){const o=Meta.m.own.modou,n=(o&&o.tal[2]?4:2)*(o&&o.con>=5?1.5:1),u=U.find(u=>u.t=='modou');for(let i=0;i<Math.min(n,6);i++){B.summon('turret',CX+(i%2?1:-1)*(60+(i>>1)*46),MID+90+(i>>1)*24,u,{hp:u.max*.5,atk:u.atk*.45,drop:1});if(o&&o.tal[2])U[U.length-1].rate*=1.5}}
 if(G.eopen)for(const q of B.foes())B.buff(q,{spd:-G.eopen},5,'open');for(const id of['amu','aling']){const u=has(id,o=>o.tal[2]);if(u){u.sk=0;useSkill(u)}}for(const u of B.allies())if(u.fx){for(const e of u.fx)if(e.t=='s')act(u,e);if(Meta.own(u.t).some(e=>e.k=='O'))u.sk=0}}
function splash(x,y,r,dmg,side,kind,src){for(const u of U)if(u.side!=side&&u.hp>0&&Math.hypot(u.x-x,u.y-y)<r+u.d.r)hurt(u,dmg,kind,src)}
function cluster(side=0){let best=null,m=-1;const a=U.filter(u=>u.side==side).filter(u=>u.hp>0);for(let i=0;i<Math.min(10,a.length);i++){const p=pick(a);let n=0;for(const q of a)if(Math.hypot(q.x-p.x,q.y-p.y)<90)n++;if(n>m)m=n,best=p}return best}
function strike(u,g){u.sw=1;u.n++;const d=u.d;if(u.fx)fire(u,'h',g);if(u.B.claw){for(const q of near(g,34))hurt(q,u.atk,'melee',u);const x=g.x,y=g.y-14;fx.push({t:0,d:.22,draw(c,p){c.globalAlpha=1-p;for(const k of[-9,0,9])L(c,`M${x-16+k},${y-16}L${x+12+k},${y+16}`,'#fff',4*(1-p)+1)}});return}if(u.B.whirl){for(const q of near(u,u.B.whirl)){hurt(q,u.atk,'melee',u);if(u.B.lace)B.buff(q,{spd:-.25},2,'lace')}const r=u.B.whirl;fx.push({t:0,d:.3,draw(c,p){c.globalAlpha=1-p;c.translate(u.x,u.y-10);c.rotate(p*4);c.lineWidth=12*(1-p)+2;c.strokeStyle='#ff5a5a';c.beginPath();c.ellipse(0,0,r,r*.7,0,0,4.6);c.stroke()}});return}if(u.B.thru&&d.rng&&!d.splash){const q=near(g,55).find(q=>q!=g);if(q)shots.push({x:u.x,y:u.y-20,g:q,kind:'arrow',u,v:360,dmg:u.atk,side:0,splash:0})}if(u.t=='bow'&&u.n%4==0)shots.push({x:u.x,y:u.y-26,g,kind:'arrow',u,v:330,dmg:u.atk,side:0,splash:0});if(u.t=='bers'&&u.n%5==0){splash(u.x,u.y,44,u.atk,u.side,'melee',u);rings.push({x:u.x,y:u.y,t:0,r:44,col:'#fff'});return}if(d.rng){const kind=d.shot||'arrow';shots.push({x:u.x+u.face*8,y:u.y-14,g,kind,u,v:kind=='arrow'?380:230,dmg:u.atk,side:u.side,splash:d.splash||0})}else if(d.splash){splash(g.x,g.y,d.splash,u.atk,u.side,'melee',u);if(d.r>16){puff(g.x,g.y,'#cbbcae',5,70)}}else hurt(g,u.atk,'melee',u)}
// 按时间冷却的招牌技能
function cast1(u){if(u.t=='golem'){const L=foes().filter(q=>q.hp>0&&Math.hypot(q.x-u.x,q.y-u.y)<95+q.d.r);if(!L.length)return;for(const q of L)stun(q,1.5);rings.push({x:u.x,y:u.y,t:0,r:95,col:'#e8d7b0'});puff(u.x,u.y,'#cbbcae',14,140);shake=.35;snd('boom')}
 else if(u.t=='pyro'){const p=cluster(1);if(!p)return;zones.push({x:p.x,y:p.y,r:72,t:0,d:1,dmg:u.atk*4,fire:1,u})}
 else if(u.t=='king'){war=5;for(const q of allies())rings.push({x:q.x,y:q.y,t:0,r:18,col:'#ff8a1f'});nums.push({x:u.x,y:u.y-70,s:'王者怒吼',col:'#ffcf3f',t:0,big:22,txt:1});snd('roar')}u.sw=1;u.sk=u.d.every*(1-Math.min(.5,G.cdr))}
function fight(dt){if(!fightT)opening();fightT+=dt;war-=dt;rich-=dt;const rage=run.train?1:1+Math.max(0,fightT-45)*.05;
 while(later.some(q=>q.t<=fightT)){const q=later.find(q=>q.t<=fightT);later.splice(later.indexOf(q),1);q.f()}
 for(const a of areas){a.t+=dt;a.acc+=dt;if(a.acc>=.5){a.acc-=.5;B.key=a.key;for(const q of near(a,a.r,a.side))a.f(q)}}areas=areas.filter(a=>a.t<a.d);
 if(!bellUsed){const u=U.find(u=>u.t=='kongji'&&u.hp>0);if(u&&Meta.m.own.kongji&&Meta.m.own.kongji.tal[2]){let h=0,m=0;for(const q of B.allies())h+=q.hp,m+=q.max;if(h<m*.3){bellUsed=1;const k=u.sk;u.sk=0;u.stun=u.frz=0;useSkill(u);u.sk=k}}}
 for(const u of U){if(u.hp<=0)continue;const b=zero();for(const q of u.bs){q.t-=dt;for(const k in q.o)b[k]+=q.o[k]}u.bs=u.bs.filter(q=>q.t>0);if(!u.side&&u.hp<u.max/2)b.atk+=G.low;if(u.t=='chengyuan'&&Meta.m.own.chengyuan&&Meta.m.own.chengyuan.tal[0])b.atk+=.04*Math.floor((1-u.hp/u.max)*10);if(u.t=='jinmandou'||run.team.includes('jinmandou')&&!u.side){const o=Meta.m.own.jinmandou;if(o&&o.tal[2])b.atk+=Math.min(.2,.02*Math.floor(run.gold/100))}if(u.shO.fast&&u.sh>0)b.rate+=.15;if(u.side)b.spd-=G.eslow;b.ls+=u.pls;b.dr+=u.pdr;u.B=b;if(u.look&&!u.bs.some(q=>q.k=='form')){u.look='';morphFx(u)}if(u.fx)for(const e of u.fx)if(e.t=='t'){const v=(u.tm.get(e)??e.n*.5)-dt;u.tm.set(e,v<=0?e.n:v);if(v<=0)act(u,e)}
  for(const q of u.dots){q.t-=dt;q.acc+=dt;if(q.acc>=.5){q.acc-=.5;hurt(u,q.src.atk*q.m*.5*(1+G.dot),'dot',q.src,{dk:q.kind})}}u.dots=u.dots.filter(q=>q.t>0);if(u.hp<=0)continue;
  const rg=(u.side?0:G.regen)+b.regen;if(rg&&!u.d.obj)u.hp=Math.min(u.max,u.hp+u.max*rg*dt);if(u.sh>0){u.shT-=dt;if(u.shT<=0)unshield(u)}
  for(const k of['inv','fr','slow','hide','imm','warm','charm','bell','hot'])if(u[k]>0)u[k]-=dt;if(u.warm>0)u.frz=0;if(u.life){u.life-=dt;if(u.life<=0){die(u);continue}}
  if(u.d.hero){u.sk-=dt;if(u.sk<=0&&Meta.m.auto&&fightT>1)useSkill(u)}
  if(u.imm>0)u.stun=u.frz=0;if(u.hooked>0){u.hooked-=dt;continue}if(u.frz>0){u.frz-=dt;u.mv=0;continue}if(u.stun>0){u.stun-=dt;u.mv=0;continue}
  const mine=!u.side,sl=u.slow>0?.7:1,ms=Math.max(.15,1+u.lspd+b.spd)*sl;u.cd-=dt*u.rate*sl*Math.max(.3,1+b.rate)*(mine?(war>0?1.2:1)*(u.fr>0?1.15:1)*(u.t=='axe'&&u.hp<u.max/2?1.2:1):1);u.re-=dt;if(u.d.every){u.sk-=dt;if(u.sk<=0)cast1(u)}
  if(u.d.boss){boss(u,dt);continue}if(u.t=='wall')continue;
  if(u.d.heal&&u.cd<=0){let w=null,m=.92;for(const q of U)if(q.side==u.side&&q.hp>0&&!q.d.obj&&q.hp/q.max<m&&Math.hypot(q.x-u.x,q.y-u.y)<u.d.rng+60)m=q.hp/q.max,w=q;if(w){u.cd=u.d.cd;u.sw=1;B.heal(w,u.heal);rings.push({x:w.x,y:w.y,t:0,r:16,col:'#7ef06a'});continue}}
  if(u.taunt){u.taunt.t-=dt;if(u.taunt.t<=0||u.taunt.u.hp<=0)u.taunt=null;else u.tgt=u.taunt.u}
  if(!u.tgt||u.tgt.hp<=0||u.re<=0){u.re=.35;let m=1e9;u.tgt=u.taunt?u.taunt.u:null;if(!u.tgt)for(const q of U)if((u.charm>0?q.side==u.side&&q!=u:q.side!=u.side)&&q.hp>0&&!(q.hide>0)){const s=Math.hypot(q.x-u.x,q.y-u.y)-q.d.r-(q.t=='puppet'?90:0);if(s<m)m=s,u.tgt=q}}
  const g=u.tgt;if(!g){u.mv=0;continue}const dx=g.x-u.x,dy=g.y-u.y,q=Math.hypot(dx,dy)||1,reach=u.d.rng?u.d.rng+u.lrng+b.rng+g.d.r:u.d.r+g.d.r+7;if(Math.abs(dx)>4)u.face=dx>0?1:-1;
  if(q>reach){u.x+=dx/q*u.d.spd*ms*dt;u.y+=dy/q*u.d.spd*ms*dt;u.mv=1}else{u.mv=0;if(u.cd<=0&&u.atk>0){u.cd=u.d.cd*R(.92,1.08);const a=u.atk;u.atk*=Math.max(.2,1+b.atk)*rage*(mine?(war>0?1.3:1)*(Tl('w5')&&fightT<8?1.4:1):1);if(u.charm>0)hurt(g,u.atk,'melee',u),u.sw=1;else strike(u,g);u.atk=a}}}
 for(let i=0;i<U.length;i++){const a=U[i];if(a.hp<=0)continue;for(let j=i+1;j<U.length;j++){const b=U[j];if(b.hp<=0)continue;const dx=b.x-a.x,dy=b.y-a.y,m=(a.d.r+b.d.r)*.92;if(Math.abs(dx)>m||Math.abs(dy)>m)continue;const q=Math.hypot(dx,dy)||.1;if(q<m){const p=(m-q)/q*.22,wa=a.d.boss?0:b.d.boss?2:2*b.d.r/(a.d.r+b.d.r),wb=b.d.boss?0:2-wa;a.x-=dx*p*wa;a.y-=dy*p*wa;b.x+=dx*p*wb;b.y+=dy*p*wb}}}
 for(const u of U){if(u.d.boss)continue;u.x+=u.kx*dt;u.y+=u.ky*dt;const f=Math.exp(-9*dt);u.kx*=f;u.ky*=f;u.x=clamp(u.x,CX-AW/2+12,CX+AW/2-12);u.y=clamp(u.y,TOP+22,BOT);if(u.t=='dummy'){u.x=u.sx;u.y=u.sy}}
 for(const z of zones){z.t+=dt;if(!z.hit&&z.t>=z.d){z.hit=1;shake=.4;snd(z.fire?'boom':'ice');for(let i=0;i<22;i++){const a=R(0,6.28),k=Math.sqrt(Math.random())*z.r;puff(z.x+Math.cos(a)*k,z.y+Math.sin(a)*k*.8,z.fire?'#ffb03a':'#dff8ff',1,50)}for(const u of U)if(u.side==(z.fire?1:0)&&u.hp>0&&Math.hypot(u.x-z.x,(u.y-z.y)/.8)<z.r+(z.fire?u.d.r:0)){hurt(u,z.dmg,z.fire?'fire':'ice',z.u);if(!z.fire&&!(u.warm>0||u.imm>0||u.inv>0||u.d.obj))u.frz=2*(1-.1*Tl('g3'))*(1-Math.min(.6,G.ccr))}}}zones=zones.filter(z=>z.t<z.d+.7);
 if(U.some(u=>u.hp<=0))U=U.filter(u=>u.hp>0);if(dragon&&dragon.hp<=0)dragon=null;
 let a=0,b=0;for(const u of U)u.side?b++:u.d.obj||(a++);if(run.train){if(!b)wave();else if(!a){Home.toast('全队倒下，重新开始');train(run.train.cfg)}}else if(!b)win();else if(!a)finish(false)}
// 训练场：稻草人不还手，打倒马上站起来；陪练敌人清空后再来一波。不影响存档和出征进度
function wave(){const es=[];for(const[t,n]of run.foes)for(let i=0;i<n;i++)es.push(unit(t,1,CX,TOP));slots(es,MID-48,-1);for(const u of es){u.x=u.sx;u.y=u.sy;u.drop=1+R(0,.3)}U.push(...es);run.train.down++}
function train(cfg){run={...newRun(),team:[...cfg.team],army:cfg.army?{axe:8}:{},foes:SPAR[cfg.foe].l,train:{cfg,by:{},down:0}};Home.hide();$('over').hidden=true;iris=1;startBattle();iris=1;trainTick(1)}
let trT=0;
function trainTick(now){if(!run||!run.train||!now&&time<trT)return;trT=time+.25;const q=run.train,L=[...run.team,'army'].filter(k=>k!='army'||run.train.cfg.army).map(k=>[k,q.by[k]||0]),s=L.reduce((a,b)=>a+b[1],0),f=n=>n>=1e4?(n/1e4).toFixed(n>=1e6?0:1)+'万':''+Math.round(n),t=Math.max(1,fightT);$('train').innerHTML=`<p><span>总伤害 <b>${f(s)}</b></span><span>每秒 <b>${f(s/t)}</b></span><span>${Math.floor(fightT)} 秒</span></p>${L.map(([k,v])=>`<div><span>${k=='army'?'獠牙斧兵':HERO[k].n}</span><i><u style="width:${s?v/s*100:0}%;background:${k=='army'?'#8d95a3':GRADE[HERO[k].g].c}"></u></i><span>${f(v/t)}/秒</span></div>`).join('')}`}
function boss(u,dt){cast=Math.max(0,cast-dt*.9);u.z-=dt;if(u.z<=0){u.z=7.5;const p=cluster();if(p){zones.push({x:p.x,y:p.y,r:98,t:0,d:1.5,dmg:260*FOE_ATK*GROW**(run.ch-1)});cast=1;snd('roar')}}
 else if(u.cd<=0){u.cd=u.d.cd;const a=allies();cast=Math.max(cast,.5);for(let i=0;i<3&&a.length;i++)shots.push({x:u.x,y:u.y-70,g:pick(a),kind:'ice',u,v:230,dmg:u.atk,side:1,splash:30})}}
function moveShots(dt){for(const s of shots){if(s.g.hp>0){s.tx=s.g.x;s.ty=s.g.y-12}const dx=s.tx-s.x,dy=s.ty-s.y,q=Math.hypot(dx,dy),v=s.v*dt;s.a=Math.atan2(dy,dx);if(q<=v+6){s.dead=1;if(s.splash){splash(s.tx,s.ty+12,s.splash,s.dmg,s.side,s.kind=='ice'?'ice':'fire',s.u);if(s.kind=='frost')for(const q of U)if(q.side!=s.side&&Math.hypot(q.x-s.tx,q.y-s.ty-12)<s.splash+q.d.r)q.slow=2;rings.push({x:s.tx,y:s.ty+8,t:0,r:s.splash,col:{fire:'#ff8a1f',ice:'#8fe3ff',frost:'#8fe3ff',wisp:'#49d6b0'}[s.kind]});puff(s.tx,s.ty,{fire:'#ffb03a',ice:'#dff8ff',frost:'#dff8ff',wisp:'#a8ffe0'}[s.kind],6,90)}else if(s.g.hp>0)hurt(s.g,s.dmg,s.kind,s.u)}else{s.x+=dx/q*v;s.y+=dy/q*v}}shots=shots.filter(s=>!s.dead)}

/* ---------- 技能按钮 ---------- */
function skills(){const el=$('skills');el.innerHTML=run.team.map(id=>`<button class="skb" data-h="${id}" style="--c:${GRADE[HERO[id].g].c};--l:${GRADE[HERO[id].g].l}" aria-label="${HERO[id].n}：${HERO[id].sk[0]}"><canvas></canvas><i></i><b class="out">${HERO[id].sk[0]}</b></button>`).join('')+`<button class="skb auto" id="auto" aria-label="自动放技能"></button>`;
 el.querySelectorAll('[data-h]').forEach(b=>{Art.face(b.firstChild,b.dataset.h);b.onclick=()=>{wake();const u=U.find(u=>u.t==b.dataset.h&&!u.side);if(u&&!useSkill(u)&&u.sk<=0&&b.dataset.h=='jinmandou'&&phase=='fight')num(u.x,u.y-60,'金币不够','#ffcf3f',18)}});const a=$('auto'),f=()=>{a.textContent=Meta.m.auto?'自动':'手动';a.classList.toggle('on',!!Meta.m.auto)};a.onclick=()=>{Meta.m.auto=Meta.m.auto?0:1;Meta.save();f()};f()}
function skillTick(){const el=$('skills'),on=phase=='fight'||phase=='intro';if(el.hidden==on)el.hidden=!on;if(!on)return;for(const b of el.querySelectorAll('[data-h]')){const u=U.find(u=>u.t==b.dataset.h&&!u.side),p=u?clamp(u.sk/HERO[u.t].sk[1],0,1):1;b.firstElementChild.nextElementSibling.style.height=Math.round(p*100)+'%';b.classList.toggle('rdy',!!u&&u.sk<=0);b.classList.toggle('dead',!u&&phase=='fight')}}

/* ---------- 每帧推进 ---------- */
function toSlot(u,dt,v=190){const dx=u.sx-u.x,dy=u.sy-u.y,q=Math.hypot(dx,dy);if(q>2){const k=Math.min(q,v*dt);u.x+=dx/q*k;u.y+=dy/q*k;u.mv=1;if(Math.abs(dx)>6)u.face=dx>0?1:-1}else{u.mv=0;u.face=u.side?-1:1}}
function step(dt){T+=dt;time+=dt;shake=Math.max(0,shake-dt);
 for(const u of U){u.flash-=dt;u.sw=Math.max(0,u.sw-dt*4.5);if(u.drop>0){u.drop-=dt*2.4;if(u.drop<=0){u.drop=0;puff(u.x,u.y,'#fff2b0',4,50)}}}
 for(const p of parts){p.t+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=90*dt}parts=parts.filter(p=>p.t<p.d);
 if(phase!='over')for(const f of fx){f.t+=dt;if(f.tick&&f.t>0)f.tick(Math.min(1,f.t/f.d));if(f.t>=f.d&&f.end&&!f.done){f.done=1;f.end()}}fx=fx.filter(f=>f.t<f.d);for(const n of nums){n.t+=dt}nums=nums.filter(n=>n.t<(n.txt?1.3:.75));for(const r of rings)r.t+=dt;rings=rings.filter(r=>r.t<.5);
 for(const k of coins){k.t+=dt;if(!k.fly){const e=Math.min(1,dt*7);k.x+=(k.tx-k.x)*e;k.y+=(k.ty-k.y)*e}}
 if(iris<1&&phase!='enter')iris=Math.min(1,iris+dt*1.8);
 if(phase=='intro'){for(const u of U)toSlot(u,dt,260);if(T>1.35)go('fight')}
 else if(phase=='fight'){fight(dt);if(phase=='fight')moveShots(dt)}
 else if(phase=='win'){for(const u of U)u.mv=0;if(T>.55)coins.forEach((k,i)=>{if(k.dead)return;k.fly+=dt*(1.9+i%5*.25);const e=Math.min(1,k.fly);k.x+=(CX-AW/2+28-k.x)*e*e*.35;k.y+=(28-k.y)*e*e*.35;if(e>=1){k.dead=1;run.gold+=k.v;snd('coin')}});coins=coins.filter(k=>!k.dead);if(T>(coins.length?1.9:1.2))afterWin()}
 else if(phase=='cards')for(const u of U)toSlot(u,dt);
 else if(phase=='join'){if(T>.8&&!run.slotted){run.slotted=1;slots(allies(),MID+62,1)}if(T>.8)for(const u of U)toSlot(u,dt,230);if(T>1.3){delete run.slotted;startDoors()}}
 else if(phase=='doors')for(const u of U)toSlot(u,dt,230);
 else if(phase=='enter'){const x=doorX(chosen),y=doorY()-4;for(const u of U){if(T<u.wait)continue;const dx=x-u.x,dy=y-u.y,q=Math.hypot(dx,dy);u.mv=1;if(q<14){u.sc-=dt*5}else{u.x+=dx/q*300*dt;u.y+=dy/q*300*dt;u.face=dx>0?1:-1}}U=U.filter(u=>u.sc>0);irisX=x;irisY=y-40;if(!U.length){iris-=dt*2.2;if(iris<=0)nextStage()}}
}

/* ---------- 绘制 ---------- */
const glyph=new Map();
function text(s,x,y,sz,col,w=5){c.font=`${sz}px ${FONT}`;c.textAlign='center';c.lineJoin='round';c.lineWidth=w;c.strokeStyle=INK;c.strokeText(s,x,y);c.fillStyle=col;c.fillText(s,x,y)}
function digits(s,x,y,sz,col){let w=0;for(const ch of s){const g=gl(ch,col);w+=g.w}const k=sz/36;x-=w*k/2;for(const ch of s){const g=gl(ch,col);c.drawImage(g.cv,x-8*k,y-40*k,(g.w+16)*k,52*k);x+=g.w*k}}
function gl(ch,col){const key=ch+col;let g=glyph.get(key);if(g)return g;const e=document.createElement('canvas'),q=e.getContext('2d'),f=`36px ${FONT}`;q.font=f;const w=Math.ceil(q.measureText(ch).width);e.width=(w+16)*2;e.height=104;q.scale(2,2);q.font=f;q.lineJoin='round';q.lineWidth=9;q.strokeStyle=INK;q.strokeText(ch,8,40);q.fillStyle=col;q.fillText(ch,8,40);g={cv:e,w};glyph.set(key,g);return g}
function drawU(u){const s=u.d.s*u.sc*(u.look?1.12:1),boss=u.d.boss,z=u.drop>0?u.drop*u.drop*260:0;c.fillStyle='#1d142055';c.beginPath();c.ellipse(u.x,u.y+1,u.d.r*(boss?1.3:1.15),u.d.r*.42,0,0,7);c.fill();if(u.d.hero){const g=GRADE[HERO[u.t].g];c.lineWidth=5;c.strokeStyle=INK;c.stroke();c.lineWidth=2.6;c.strokeStyle=u.sk<=0?'#fff27a':g.l;c.stroke()}c.save();if(u.hide>0)c.globalAlpha=.4;if(u.B.whirl)c.globalAlpha=1;
 if(boss){c.translate(u.x,u.y);Art.dragon(c,time,cast);if(u.flash>0){c.globalAlpha=.3;E(c,0,-60,44,60,'#fff',0)}c.restore();return}
 const bob=u.frz>0?0:u.mv?Math.abs(Math.sin(time*11+u.ph))*4:Math.sin(time*3+u.ph)*.8,lean=u.mv?Math.sin(time*11+u.ph)*.07:0,lunge=u.d.rng?-u.sw*3:Math.sin(u.sw*3.14)*7;
 c.translate(u.x+u.face*lunge,u.y-bob-z);c.scale(u.face*s,s*(1+(u.mv?0:Math.sin(time*3+u.ph)*.025)));c.rotate(lean);const sw=u.sw>0?(u.d.rng?-.3*u.sw:Math.sin((1-u.sw)*5)*1.5):0;Art.draw(c,u.look||u.t,sw,u.flash>0);c.restore();
 if(u.frz>0){const r=u.d.r;S(c,`M${u.x-r*1.3},${u.y+4}L${u.x-r*1.5},${u.y-r*2}L${u.x-r*.4},${u.y-r*4}L${u.x+r},${u.y-r*3.4}L${u.x+r*1.5},${u.y-r}L${u.x+r*1.1},${u.y+4}Z`,'#9fe6ffa0',2);L(c,`M${u.x-r*.7},${u.y-r*2.2}L${u.x-r*.2},${u.y-r*3}`,'#fff',2.4)}
 if(u.stun>0)for(let j=0;j<3;j++){const a=time*6+j*2.1;E(c,u.x+Math.cos(a)*12,u.y-u.d.r*3.6+Math.sin(a)*4,3,3,'#ffe066',1.6)}if(u.slow>0&&u.frz<=0)E(c,u.x,u.y+1,u.d.r*1.3,u.d.r*.5,'#8fe3ff90',0);
 if(phase=='fight'){if(u.sh>0||u.inv>0){const r=u.d.r*1.5;E(c,u.x,u.y-u.d.r*1.7,r,r*1.25,u.inv>0?'#ffe06640':'#9fd0ff40',0);c.lineWidth=2.4;c.strokeStyle=u.inv>0?'#ffe066':'#cfeaff';c.beginPath();c.ellipse(u.x,u.y-u.d.r*1.7,r,r*1.25,0,0,7);c.stroke()}const pd=u.dots.find(q=>q.kind=='poison'),bd=u.dots.find(q=>q.kind=='burn');if(pd)E(c,u.x+Math.sin(time*5+u.ph)*6,u.y-u.d.r*3-(time*20+u.ph*9)%14,3.4,3.4,'#a8e04a',1.4);if(bd)flame(u.x+4,u.y-u.d.r*2.4,.45);if(u.charm>0)text('?',u.x,u.y-u.d.r*3.8,18,'#e0a8ff',4)}
 if((u.hp<u.max||u.d.hero)&&phase=='fight'){const w=u.d.r*2.1,x=u.x-w/2,y=u.y-u.d.r*4.5-3;c.fillStyle=INK;c.fillRect(x-1.5,y-1.5,w+3,7);c.fillStyle=u.side?'#ff5a45':u.d.hero?'#ffcf3f':'#6fe04b';c.fillRect(x,y,w*Math.max(0,u.hp/u.max),4)}}
function flame(x,y,k,col='#ff7a1f'){const f=Math.sin(time*9+x)*3;S(c,`M${x-9*k},${y}C${x-13*k},${y-12*k} ${x-2*k+f},${y-16*k} ${x+f},${y-29*k}C${x+7*k},${y-18*k} ${x+13*k},${y-10*k} ${x+9*k},${y}Z`,col,2.6);S(c,`M${x-4*k},${y}C${x-5*k},${y-8*k} ${x+f*.5},${y-9*k} ${x+f*.6},${y-16*k}C${x+5*k},${y-8*k} ${x+5*k},${y-4*k} ${x+4*k},${y}Z`,'#ffe066',0)}
function door(i){const d=run.doors[i],x=doorX(i),y=doorY(),grow=phase=='doors'?Math.min(1,T*3-i*.4):1;if(grow<=0)return;const e=grow<1?1-(1-grow)**3:1,on=phase=='enter'&&chosen==i,off=phase=='enter'&&!on,st=d.hard?'#b8392c':'#9b8b7c',sd=d.hard?'#7d231c':'#6d6055';
 c.save();c.translate(x,y);c.scale(1,e);c.translate(-x,-y);E(c,x,y+2,66,10,'#1d142050',0);
 S(c,`M${x-54},${y}L${x-54},${y-68}C${x-54},${y-128} ${x+54},${y-128} ${x+54},${y-68}L${x+54},${y}Z`,st,4);
 for(const k of[-1,1]){S(c,`M${x+k*36},${y}L${x+k*60},${y}L${x+k*58},${y-22}L${x+k*37},${y-22}Z`,sd,3);L(c,`M${x+k*40},${y-44}L${x+k*52},${y-46}M${x+k*38},${y-72}L${x+k*50},${y-78}`,sd,4);if(d.hard)S(c,`M${x+k*40},${y-98}C${x+k*66},${y-104} ${x+k*68},${y-124} ${x+k*60},${y-138}C${x+k*54},${y-120} ${x+k*42},${y-118} ${x+k*26},${y-112}Z`,'#fff6e0',3.4)}
 const hole=`M${x-34},${y}L${x-34},${y-62}C${x-34},${y-102} ${x+34},${y-102} ${x+34},${y-62}L${x+34},${y}Z`;S(c,hole,off?'#8a5a2b':on?'#ffb03a':INK,4);
 if(off)L(c,`M${x-12},${y-2}L${x-12},${y-86}M${x+12},${y-2}L${x+12},${y-86}M${x-32},${y-24}L${x+32},${y-24}M${x-32},${y-62}L${x+32},${y-62}`,INK,3.4);
 else if(on){c.save();c.clip(new Path2D(hole));c.translate(x,y-44);c.rotate(-time*5);for(let j=0;j<4;j++){c.rotate(1.57);L(c,'M0,0C20,-4 30,18 14,44','#f2621f',9);L(c,'M0,0C12,-14 34,-6 40,20','#fff2b0',4)}c.restore()}
 else{E(c,x,y-48,24,24,d.hard?'#e2432f':'#fff6e0',3);S(c,`M${x-13},${y-47}C${x-15},${y-67} ${x+15},${y-67} ${x+13},${y-47}L${x+8},${y-41}L${x+8},${y-35}L${x-8},${y-35}L${x-8},${y-41}Z`,d.hard?'#fff':INK,0);for(const k of[-1,1])E(c,x+k*5.5,y-48,3.4,4,d.hard?'#e2432f':'#fff6e0',0)}
 for(const k of[-1,1])flame(x+k*59,y-20,d.hard?1.15:.75);c.restore();
 if(off||e<.9)return;const l=d.list.filter(q=>q[0]!='dragon').slice(0,d.list.length>2?3:2),n=l.length,gap=n>2?44:52;c.save();
 l.forEach(([t,m],j)=>{const px=x+(j-(n-1)/2)*gap,py=y-163;E(c,px,py,24,24,d.hard?'#ffd9cf':'#fff6e0',3.4);c.save();c.translate(px-2,py+17);const k={bking:.52,fking:.6,brute:.62}[t]||.76;c.scale(-k,k);Art.draw(c,t);c.restore();text('×'+m,px+3,py+31,18,'#fff')});
 text(d.hard?'困难':'普通',x,y-104,20,d.hard?'#ffe066':'#fff');c.restore();
 if(d.hard)text(run.stage+1>=LAST?'+隐藏Boss':'高级选项+1',x,y+24,18,'#ffcf3f')}
function hand(x,y){const k=Math.abs(Math.sin(time*4))*9;c.save();c.translate(x,y+k);c.rotate(-.15);S(c,'M-5,-22C-5,-29 5,-29 5,-22L5,-7L16,-5C22,-4 22,2 21,8L18,24L-6,24C-14,14 -18,6 -19,1C-16,-5 -10,-1 -5,5Z','#fff',3.4);c.restore()}
function render(){c.setTransform(1,0,0,1,0,0);c.drawImage(backdrop(),0,0);const q=DPR*K,sh=still?0:shake*14;c.setTransform(q,0,0,q,sh?R(-sh,sh)*q:0,sh?R(-sh,sh)*q:0);
 if(phase=='home')return Home.scene(c,W,H,time);
 for(const z of zones){const p=Math.min(1,z.t/z.d);c.save();c.translate(z.x,z.y);c.scale(1,.8);c.globalAlpha=z.hit?Math.max(0,1-(z.t-z.d)/.7):1;E(c,0,0,z.r,z.r,z.fire?'#e2432f40':'#3fa4e640',0);E(c,0,0,z.r*p,z.r*p,z.fire?(z.hit?'#ffe066d0':'#ff7a1f70'):z.hit?'#e9fbffd0':'#6fd0ff70',0);c.strokeStyle='#fff';c.lineWidth=5;c.beginPath();c.arc(0,0,z.r,0,7);c.stroke();c.strokeStyle=z.fire?'#e2432f':'#2f8fd6';c.lineWidth=2.5;c.stroke();if(z.fire&&!z.hit){E(c,-60*(1-p),-260*(1-p),17,17,'#8a4a2b',3);E(c,-60*(1-p),-260*(1-p)-4,9,9,'#ffb03a',0)}if(!z.fire){c.rotate(time*.7);for(let j=0;j<6;j++){c.rotate(1.0472);L(c,`M0,0L${z.r*.86},0M${z.r*.5},0L${z.r*.66},-16M${z.r*.5},0L${z.r*.66},16`,'#e9fbff',4)}}c.restore()}
 for(const a of areas){if(!a.kind)continue;const p=Math.min(1,a.t*5,(a.d-a.t)*3);c.save();c.globalAlpha=Math.max(0,p);c.translate(a.x,a.y);if(a.kind=='lamp'){E(c,0,0,a.r,a.r*.7,'#ffd96a4a',0);c.strokeStyle='#ffe9a0';c.lineWidth=3;c.setLineDash([9,7]);c.beginPath();c.ellipse(0,0,a.r,a.r*.7,0,0,7);c.stroke();c.setLineDash([]);L(c,'M0,0L0,-34','#1d1420',7);L(c,'M0,0L0,-34','#8a5a2b',3);S(c,'M-10,-56L10,-56L12,-34L-12,-34Z','#ffe066');E(c,0,-44,4,6,'#fff',0)}else if(a.kind=='smoke')for(let i=0;i<9;i++){const k=i*.7+time*.5;E(c,Math.cos(k)*a.r*.62*(i%3/2+.25),Math.sin(k*1.3)*a.r*.42,a.r*.38,a.r*.3,'#c9a8e860',0)}else if(a.kind=='pool')for(let i=0;i<3;i++){c.rotate(time*2);c.strokeStyle=i%2?'#e0fbff':'#4fb8dc';c.lineWidth=7;c.beginPath();c.ellipse(0,0,a.r*(1-i*.28),a.r*.7*(1-i*.28),0,0,4.8);c.stroke()}else{E(c,0,0,a.r,a.r*.7,'#ff7a1f50',0);for(let i=0;i<5;i++)flame(Math.cos(i*1.257)*a.r*.55,Math.sin(i*1.257)*a.r*.4+10,.75)}c.restore()}
 if(phase=='doors'||phase=='enter')door(0),door(1);
 for(const r of rings){const p=r.t/.5;c.globalAlpha=1-p;c.strokeStyle=r.col||'#ffe066';c.lineWidth=6*(1-p)+1;c.beginPath();c.ellipse(r.x,r.y,r.r*(.4+p),r.r*(.4+p)*.65,0,0,7);c.stroke();c.globalAlpha=1}
 for(const k of coins){const h=k.fly?0:Math.max(0,Math.sin(Math.min(1,k.t*2.5)*3.14))*20;E(c,k.x,k.y-h,k.v>3?6:4.4,k.v>3?6:4.4,'#ffcf3f',2)}
 U.sort((a,b)=>a.y-b.y);for(const u of U)drawU(u);
 for(const s of shots){c.save();c.translate(s.x,s.y);c.rotate(s.a||0);if(s.kind=='arrow'){L(c,'M-11,0L7,0',INK,5);L(c,'M-11,0L7,0',s.side?'#f1ead6':'#c98a3f',2);S(c,'M6,-4L13,0L6,4Z','#fff',1.6)}else{const col={fire:'#ff8a1f',ice:'#8fe3ff',frost:'#8fe3ff',wisp:'#49d6b0',leaf:'#7ed957'}[s.kind];S(c,'M8,0C8,9 -4,9 -20,0C-4,-9 8,-9 8,0Z',col,2.6);E(c,1,0,3.6,3.6,'#fff',0)}c.restore()}
 for(const f of fx){c.save();f.draw(c,f.t/f.d);c.restore()}
 for(const p of parts){if(p.t<0)continue;c.globalAlpha=1-p.t/p.d;c.fillStyle=p.col;c.beginPath();c.arc(p.x,p.y,p.r*(1-p.t/p.d*.5),0,7);c.fill()}c.globalAlpha=1;
 for(const n of nums){if(n.txt){const p=Math.min(1,n.t*6);text(n.s,n.x,n.y-n.t*14,n.big*p,n.col,6);continue}const p=n.t/.75,k=n.t<.09?1.5-n.t*5:1;c.globalAlpha=p>.65?(1-p)/.35:1;digits(n.s,n.x+n.vx*p,n.y-34*(1-(1-p)**2),n.big*k,n.col)}c.globalAlpha=1;
 if((phase=='fight'||phase=='intro')&&!run.train){const bw=Math.min(AW-24,420),x=CX-bw/2,y=74;let a=0,b=0;for(const u of U)u.side?b++:u.d.obj||(a++);if(dragon){text(D.dragon.n,CX,y+6,17,'#c9f1ff');c.fillStyle=INK;c.beginPath();c.roundRect(x-3,y+9,bw+6,18,8);c.fill();c.fillStyle='#3fa4e6';c.beginPath();c.roundRect(x,y+12,Math.max(6,bw*dragon.hp/dragon.max),12,5);c.fill()}else{c.fillStyle=INK;c.beginPath();c.roundRect(x-3,y-1,bw+6,22,9);c.fill();const m=bw*a/(a+b||1);c.fillStyle='#6fc13f';c.fillRect(x+2,y+2,m-2,16);c.fillStyle='#e2432f';c.fillRect(x+m,y+2,bw-m-2,16);text(''+a,x+20,y+16,17,'#fff',4);text(''+b,x+bw-20,y+16,17,'#fff',4)}}
 if(phase=='intro'){const p=T<.25?T*4:T>1.1?Math.max(0,(1.35-T)*4):1;c.globalAlpha=p;c.fillStyle='#1d1420d0';c.fillRect(0,MID-34,W,62);text(banner,CX,MID+9,32,run.hard?'#ffcf3f':'#fff',6);c.globalAlpha=1}
 if(phase=='win')text('胜利！',CX,MID-30,54*Math.min(1,T*5),'#ffcf3f',9);
 if(phase=='doors'){text('选一扇门',CX,TOP-34,28,'#fff',6);if(chosen<0&&T>1)for(const i of[0,1])hand(doorX(i)+6,doorY()+56)}
 if(iris<1){c.setTransform(q,0,0,q,0,0);c.fillStyle=INK;c.beginPath();c.rect(0,0,W,H);c.arc(irisX,irisY,Math.max(0,iris)**1.5*Math.hypot(W,H),0,7,true);c.fill()}}

/* ---------- 循环与按钮 ---------- */
let prev=0,running=true;
function frame(t){requestAnimationFrame(frame);if(!innerWidth||!innerHeight)return;const d=Math.min(.05,(t-prev)/1000||0);prev=t;if(running){let n=d*(phase=='fight'?speed:1);if(phase!='over')while(n>0){step(Math.min(n,1/50));n-=1/50}else time+=d;render();skillTick();trainTick();if(run){shownGold+=(run.gold-shownGold)*.25;const g=''+Math.round(shownGold);if($('gold').textContent!=g)$('gold').textContent=g}}}
const wake=()=>{try{ac=ac||new(window.AudioContext||webkitAudioContext)();ac.resume()}catch{}};
function resume(r){run=r;delete run.slotted;Home.hide();$('over').hidden=true;shownGold=run.gold;iris=1;clear();if(run.phase=='battle')startBattle();else{muster();slots(U,MID+62,1);for(const u of U)u.x=u.sx,u.y=u.sy;run.phase=='cards'?startCards():startDoors()}hud()}
$('again').onclick=()=>{wake();home()};
$('tre').onclick=()=>{wake();train(run.train.cfg)};$('tset').onclick=()=>{home();Home.dojo()};
$('quit').onclick=()=>{if(!run||phase=='over')return;if(run.train)return home();$('quitBox').hidden=false;running=false};$('stay').onclick=()=>{$('quitBox').hidden=true;running=true};$('leave').onclick=()=>{$('quitBox').hidden=true;running=true;finish(false)};
$('skip').onclick=()=>{if(chosen<0){run.gold+=20;take([])}};
$('back').onclick=()=>{wake();resume(JSON.parse(run.back))};
$('reroll').onclick=()=>{if(chosen>=0||run.gold<rollPrice())return;const lucky=run.free>0;run.gold-=rollPrice();if(lucky)run.free--;makeOffers(lucky);save();snd('coin');drawCards()};
$('both').onclick=()=>{if(chosen>=0||run.gold<BOTH)return;run.gold-=BOTH;take(run.offers.map((_,i)=>i))};
$('d0').onclick=()=>enter(0);$('d1').onclick=()=>enter(1);
$('spd').onclick=()=>{speed=speed%3+1;hud()};
const icoS=()=>{$('snd').innerHTML=`<svg viewBox="0 0 24 24" fill="none" stroke="#fff6e0" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path fill="#fff6e0" d="M4 9h4l5-4v14l-5-4H4z"/>${mute?'<path d="M17 9l5 6M22 9l-5 6"/>':'<path d="M17 9q2 3 0 6M20 6q4 6 0 12"/>'}</svg>`;$('snd').setAttribute('aria-pressed',!mute)};
Home.mount();$('snd').onclick=()=>{mute=mute?0:1;try{localStorage.ch_mute=mute}catch{}wake();icoS()};icoS();
addEventListener('resize',size);try{const ro=new ResizeObserver(()=>{if(booted&&Math.abs(cv.clientWidth*DPR-cv.width)>2)size()});ro.observe(cv)}catch{}document.addEventListener('visibilitychange',()=>{running=!document.hidden;if(running&&ac)ac.resume()});document.addEventListener('dblclick',e=>e.preventDefault());
let booted=false;
function boot(d){if(booted)return;booted=true;if(d&&d.meta)Meta.m=d.meta;let s=d&&d.run||null;try{s=s||JSON.parse(localStorage.ch_run||'null')}catch{}size();if(s&&s.v==3&&s.phase=='over'){run=s;home()}else{Home.saved=s&&s.v==3?s:null;Home.show()}requestAnimationFrame(frame)}
const start=()=>{wake();const s=Home.saved;Home.saved=null;resume(s||newRun());iris=0};
document.fonts.load(`20px "ZCOOL KuaiLe"`,'0123456789×+%第关困难普通隐藏高级选项胜利门决战').then(()=>glyph.clear()).catch(()=>{});
const hot=window.claude?.hot;hot?.snapshot?.(()=>({run:run&&!run.train?run:Home.saved,meta:Meta.m}));if(hot?.ready){hot.ready(boot);setTimeout(()=>boot({}),1500)}else boot(hot?.data??{});
// 调试与平衡测试用
window.CardHero={useSkill,train,get U(){return U},B,start,wake,snd,finish,home,text,get run(){return run},get phase(){return phase},get T(){return fightT},step,take,enter,resume,newRun,D,halt(){running=false},play(){running=true}};
}
