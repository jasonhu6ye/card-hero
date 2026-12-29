{
const $=i=>document.getElementById(i),cv=$('cv'),c=cv.getContext('2d'),{S,E,L}=Art;
const still=matchMedia('(prefers-reduced-motion:reduce)').matches,FONT='"ZCOOL KuaiLe","PingFang SC","Microsoft YaHei",sans-serif';
const R=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),pick=a=>a[Math.random()*a.length|0];

/* ---------- 数值表：想调平衡就改这里 ---------- */
// hp 生命 atk 攻击 cd 攻击间隔 rng 射程(0=近战) spd 移速 r 体型 s 绘制大小 row 站位 coin 掉金币
const D={
axe:{n:'獠牙斧兵',tip:'近战主力，人多势众',hp:700,atk:90,cd:.8,rng:0,spd:64,r:11,s:.8,row:0},
bow:{n:'林风弓手',tip:'后排放箭，射程远',hp:420,atk:110,cd:.9,rng:185,spd:54,r:10,s:.8,row:2},
shield:{n:'磐石卫',tip:'冲在最前，特别能扛',hp:2200,atk:75,cd:1,rng:0,spd:60,r:13,s:.85,row:-1},
mage:{n:'火帽术士',tip:'火球爆炸，伤一片',hp:420,atk:170,cd:1.7,rng:165,spd:50,r:10,s:.8,row:2,splash:46,shot:'fire'},
sham:{n:'羽面巫医',tip:'给受伤的队友回血',hp:600,atk:60,cd:1.3,rng:160,spd:52,r:10,s:.8,row:3,heal:190,shot:'leaf'},
wolf:{n:'影牙狼',tip:'跑得快，常打暴击',hp:650,atk:100,cd:.6,rng:0,spd:110,r:12,s:.85,row:0,crit:.3},
ogre:{n:'独眼巨怪',tip:'一棒子扫倒一群',hp:6400,atk:620,cd:1.4,rng:0,spd:64,r:21,s:1.05,row:-1,splash:44},
bone:{n:'骨兵',hp:520,atk:52,cd:.9,rng:0,spd:52,r:11,s:.8,row:0,coin:2},
bbow:{n:'骨弓手',hp:320,atk:62,cd:1.1,rng:175,spd:46,r:10,s:.8,row:2,coin:2},
brute:{n:'铁盔骨将',hp:2300,atk:130,cd:1.2,rng:0,spd:42,r:15,s:.95,row:-1,coin:5},
wisp:{n:'磷火',hp:420,atk:120,cd:1.8,rng:160,spd:44,r:11,s:.8,row:2,splash:42,shot:'wisp',coin:4},
bking:{n:'枯骨王',hp:8500,atk:250,cd:1.3,rng:0,spd:40,r:21,s:1.05,row:-1,splash:42,coin:18},
fking:{n:'霜甲王',hp:3000,atk:170,cd:1.2,rng:0,spd:44,r:17,s:.95,row:0,splash:30,coin:12},
dragon:{n:'霜翼巨龙',hp:26000,atk:170,cd:2.2,rng:9999,spd:0,r:48,s:1,row:9,coin:60,boss:1}};
const LAST=6,NAMES=['墓园小径','断碑坡','枯藤廊','鬼火渡','骸骨大殿','终局'];
const FOES={n:[0,[['bone',8]],[['bone',10],['bbow',3]],[['bone',10],['bbow',5],['brute',2]],[['brute',2],['bone',12],['wisp',3]],[['bking',1],['bone',12],['bbow',6]],[['bking',3],['bone',12],['bbow',4]]],
h:[0,0,[['brute',2],['bone',8],['bbow',3]],[['brute',3],['bone',11],['bbow',5]],[['bking',1],['bone',10],['wisp',4]],[['fking',4],['bone',10],['wisp',3]],[['fking',10],['dragon',1]]]};
const COMMON=[['axe',6],['bow',4],['shield',3],['mage',3],['sham',2],['wolf',4]],ADV=[['ogre',1],['ogre',1],['axe',12],['bow',8],['mage',6],['wolf',8],['shield',6]];
const BUFF={atk:['狂战鼓','全军攻击提升'],hp:['厚皮汤','全军生命提升'],spd:['疾风旗','全军攻速提升']};
const REROLL=30,BOTH=140;

/* ---------- 画面尺寸 ---------- */
let W,H,K,DPR,AW,TOP,BOT,CX,MID,bg;
function size(){DPR=Math.min(devicePixelRatio||1,2.5);const w=Math.max(innerWidth,240),h=Math.max(innerHeight,320);cv.width=w*DPR;cv.height=h*DPR;K=Math.min(w/400,h/700);W=w/K;H=h/K;CX=W/2;AW=Math.min(W,620);TOP=122;BOT=H-92;MID=(TOP+BOT)/2;bg=null;if(run)placeDoors()}
const TH=[{g:'#5a4855',d:'#4a3a47',l:'#6b5866',o:'#2f2733',w:'#8a8494',t:'#4b3a34'},{g:'#66563c',d:'#54462f',l:'#7a6849',o:'#322a20',w:'#94897a',t:'#6b4a2c'},{g:'#38555a',d:'#2c464b',l:'#47696e',o:'#1d2f35',w:'#7f979b',t:'#33403a'},{g:'#dcebf4',d:'#c3dae8',l:'#f6fcff',o:'#8bb9d6',w:'#e8f5fc',t:'#6d7f95',snow:1}];
const theme=()=>!run?0:run.stage>=LAST?(run.hard?3:0):[0,0,1,1,2,0][run.stage];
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
let run=null,phase='title',T=0,time=0,U=[],shots=[],parts=[],nums=[],coins=[],zones=[],rings=[],speed=1,shake=0,chosen=-1,foeMax=1,allyMax=1,fightT=0,dragon=null,cast=0,iris=1,irisX=200,irisY=300,banner='',shownGold=0;
const newRun=()=>({v:1,stage:1,army:{axe:8},buff:{atk:0,hp:0,spd:0},gold:20,phase:'battle',hard:false,foes:FOES.n[1],offers:null,doors:null,adv:false,sel:0});
const save=()=>{try{run?localStorage.ch_run=JSON.stringify(run):localStorage.removeItem('ch_run')}catch{}};
const armyN=()=>Object.values(run.army).reduce((a,b)=>a+b,0);
function unit(t,side,x,y){const d=D[t],b=run?run.buff:{atk:0,hp:0,spd:0},m=side?0:1,hp=d.hp*(1+m*b.hp/100);return{t,d,side,x,y,hp,max:hp,atk:d.atk*(1+m*b.atk/100),rate:1+m*b.spd/100,cd:R(0,.4),re:R(0,.3),face:side?-1:1,flash:0,sw:0,frz:0,kx:0,ky:0,ph:R(0,6),tgt:null,mv:0,drop:0,sc:1,sx:x,sy:y}}
function slots(list,base,dir){const L2=[...list].sort((a,b)=>a.d.row-b.d.row||a.d.r-b.d.r);let y=base,i=0;while(i<L2.length){let w=0,row=[],h=0;while(i<L2.length&&row.length<12){const u=L2[i],ww=u.d.r*2+11;if(w+ww>AW-30||(row.length&&Math.abs(u.d.row-row[0].d.row)>1))break;row.push(u);w+=ww;h=Math.max(h,u.d.r);i++}if(!row.length)row.push(L2[i++]);let x=CX-w/2;y+=dir*h;for(const u of row){u.sx=x+u.d.r+5.5;u.sy=clamp(y,TOP+24,BOT-2);x+=u.d.r*2+11}y+=dir*(h+7)}}
const allies=()=>U.filter(u=>!u.side),foes=()=>U.filter(u=>u.side);
function muster(){U=[];for(const[t,n]of Object.entries(run.army))for(let i=0;i<n;i++)U.push(unit(t,0,CX,BOT));}
function clear(){shots=[];parts=[];nums=[];coins=[];zones=[];rings=[];dragon=null;cast=0}
function go(p){phase=p;T=0;$('sheet').hidden=p!='cards';$('doors').hidden=p!='doors';hud()}
function hud(){$('hud').hidden=!run||phase=='title';if(!run)return;$('stage').textContent=`第${run.stage}/${LAST}关 ${NAMES[run.stage-1]}`;$('spd').textContent=speed+'倍'}

/* ---------- 流程 ---------- */
function startBattle(){run.phase='battle';save();clear();muster();allyMax=U.length;const es=[];for(const[t,n]of run.foes)for(let i=0;i<n;i++)es.push(unit(t,1,CX,TOP));
 dragon=es.find(u=>u.t=='dragon')||null;const grunts=es.filter(u=>u!=dragon);slots(U,MID+(dragon?95:48),1);slots(grunts,MID+(dragon?25:-48),-1);for(const u of U){u.x=u.sx;u.y=u.sy+230}for(const u of grunts){u.x=u.sx;u.y=u.sy-230}if(dragon){dragon.x=dragon.sx=CX;dragon.sy=TOP+128;dragon.y=TOP-160;dragon.cd=3;dragon.z=4.5}
 U.push(...es);foeMax=es.length;fightT=0;banner=run.stage>=LAST?(run.hard?'决战 霜翼巨龙':'决战 枯骨王'):`第${run.stage}关 ${NAMES[run.stage-1]}`;$('live').textContent=banner;bg=null;irisX=CX;irisY=MID;go('intro');if(dragon)snd('roar')}
function makeOffers(){const p=[...COMMON].sort(()=>Math.random()-.5);const o=p.slice(0,2).map(x=>({t:x[0],n:x[1]+(run.stage>=3&&x[1]>2?Math.ceil(x[1]/3):run.stage>=3?1:0)}));if(run.adv){const a=pick(ADV.filter(q=>!o.some(z=>z.t==q[0])));o.push({t:a[0],n:a[1],adv:1})}run.offers=o}
function startCards(){run.phase='cards';if(!run.offers)makeOffers();save();chosen=-1;slots(allies(),TOP+20,1);go('cards');drawCards()}
function drawCards(){$('sheetT').textContent=run.adv?'三选一，第三张是困难奖励':'选一张卡，扩充队伍';$('cards').innerHTML=run.offers.map((o,i)=>{const b=BUFF[o.t];return`<button class="card ${o.t=='ogre'?'t3':''} ${o.adv?'adv':''}" id="k${i}" style="animation-delay:${i*.09}s"><canvas></canvas><b class="out">${b?'+'+o.n+'%':'×'+o.n}</b><i class="out">${b?b[0]:D[o.t].n}</i><small>${b?b[1]:D[o.t].tip}</small></button>`}).join('');
 run.offers.forEach((o,i)=>{const e=$('k'+i);Art.icon(e.firstChild,o.t);e.onclick=()=>take([i])});$('rc').textContent=REROLL;$('bc').textContent=BOTH;money()}
function money(){$('reroll').disabled=run.gold<REROLL||chosen>=0;$('both').disabled=run.gold<BOTH||chosen>=0}
function take(ix){if(phase!='cards'||chosen>=0)return;chosen=ix[0];money();snd('pick');run.offers.forEach((o,i)=>$('k'+i).classList.add(ix.includes(i)?'sel':'no'));
 const add=ix.map(i=>run.offers[i]);for(const o of add)if(BUFF[o.t])run.buff[o.t]+=o.n;else run.army[o.t]=(run.army[o.t]||0)+o.n;
 run.offers=null;run.adv=false;makeDoors();run.phase='doors';save();
 setTimeout(()=>{if(phase!='cards')return;go('join');for(const o of add)if(BUFF[o.t]){for(const u of allies()){rings.push({x:u.x,y:u.y,t:0,r:20});u.flash=.25}nums.push({x:CX,y:MID-40,s:BUFF[o.t][0]+' +'+o.n+'%',col:'#ffe066',t:0,big:26,txt:1})}else{rings.push({x:CX,y:MID+20,t:0,r:80});for(let i=0;i<o.n;i++){const a=i/o.n*6.28,k=o.n>1?22+o.n*2:0,u=unit(o.t,0,CX+Math.cos(a)*k,MID+20+Math.sin(a)*k*.6);u.drop=1+i*.03;U.push(u)}nums.push({x:CX,y:MID-50,s:D[o.t].n+' ×'+o.n,col:'#ffe066',t:0,big:26,txt:1})}},420)}
function makeDoors(){const s=run.stage+1,d=[{hard:false,list:FOES.n[s]},{hard:true,list:FOES.h[s]}];run.doors=Math.random()<.5?d:d.reverse()}
function startDoors(){run.phase='doors';save();chosen=-1;slots(allies(),MID+62,1);go('doors');placeDoors();run.doors.forEach((d,i)=>$('d'+i).setAttribute('aria-label',(d.hard?'困难门，':'普通门，')+d.list.map(([t,n])=>t=='dragon'?'隐藏Boss':D[t].n+n+'个').join('，')))}
const doorX=i=>CX+(i?1:-1)*Math.min(98,AW*.245),doorY=()=>TOP+218;
function placeDoors(){for(const i of[0,1]){const s=$('d'+i).style;s.left=(doorX(i)-88)*K+'px';s.top=(doorY()-218)*K+'px';s.width=176*K+'px';s.height=230*K+'px'}}
function enter(i){if(phase!='doors'||T<.4)return;chosen=i;snd('pick');const d=run.doors[i];$('live').textContent=d.hard?'进入困难门':'进入普通门';go('enter');allies().sort((a,b)=>a.y-b.y).forEach((u,j,a)=>u.wait=.35+j*Math.min(.05,1.4/a.length))}
function nextStage(){const d=run.doors[chosen];run.back=JSON.stringify({...run,back:null});run.stage++;run.hard=d.hard;run.foes=d.list;run.doors=null;startBattle();iris=0}
function win(){snd('win');run.adv=run.hard&&run.stage<LAST;for(const u of foes())u.hp=0;zones=[];shots=[];go('win')}
function afterWin(){for(const k of coins)run.gold+=k.v;coins=[];if(run.stage>=LAST)return finish(true);U=U.filter(u=>!u.side);// 阵亡的士兵下一关归队
 const have={};for(const u of U){have[u.t]=(have[u.t]||0)+1;u.hp=u.max;u.frz=0}for(const[t,n]of Object.entries(run.army))for(let i=have[t]||0;i<n;i++){const u=unit(t,0,R(CX-90,CX+90),BOT-10);u.drop=1+R(0,.3);U.push(u)}run.offers=null;startCards()}
function finish(w){go('over');const hard=run.hard&&w;$('ot').textContent=w?(hard?'屠龙成功！':'通关！'):`倒在第${run.stage}关`;$('op').textContent=w?(hard?'你闯过最难的门，击败了隐藏 Boss 霜翼巨龙。':'枯骨王倒下了。多走困难门攒强队，最后一关的困难门里还有隐藏 Boss。'):'换个思路：前排扛住，后排输出。退回去可以改走另一扇门。';
 $('squad').innerHTML=Object.entries(run.army).map(([t,n])=>`<span><canvas data-t="${t}"></canvas>×${n}</span>`).join('');$('squad').querySelectorAll('canvas').forEach(e=>Art.icon(e,e.dataset.t));$('again').textContent=w?'再来一局':'重新出征';$('back').hidden=!run.back;$('back').textContent=w?'改走另一扇门':'退回选门';$('over').hidden=false;run.phase='over';if(w){snd('win')}else snd('lose');save()}

/* ---------- 战斗 ---------- */
function num(x,y,s,col,big){if(nums.length<70)nums.push({x:x+R(-8,8),y,s:''+s,col,t:0,big:big||15,vx:R(-14,14)})}
function puff(x,y,col,n,v=60){if(parts.length<260)for(let i=0;i<n;i++){const a=R(0,6.28);parts.push({x,y,vx:Math.cos(a)*R(.3,1)*v,vy:Math.sin(a)*R(.3,1)*v-20,t:0,d:R(.3,.6),r:R(2,5.5),col})}}
function hurt(u,dmg,kind,src){if(u.hp<=0)return;const cr=Math.random()<(src&&src.d.crit||.08);dmg=Math.round(dmg*R(.88,1.12)*(cr?2:1));u.hp-=dmg;u.flash=.09;
 num(u.x,u.y-u.d.r*3.4,dmg,u.side?(cr?'#ff9d2e':kind=='fire'?'#ffd84a':'#fff'):kind=='ice'?'#c9a2ff':'#ff5a45',cr?22:15);snd('hit');
 if(src&&!u.d.boss){const a=Math.atan2(u.y-src.y,u.x-src.x),k=(cr?70:34)*11/u.d.r;u.kx+=Math.cos(a)*k;u.ky+=Math.sin(a)*k}
 if(u.hp<=0){puff(u.x,u.y-12,u.side?'#e9e2f2':'#b64a3a',9,80);if(u.side){let v=u.d.coin*(run.hard?1.5:1)|0;while(v>0){const q=Math.min(v,v>12?4:v>5?2:1);coins.push({x:u.x,y:u.y,tx:clamp(u.x+R(-30,30),CX-AW/2+10,CX+AW/2-10),ty:clamp(u.y+R(-18,18),TOP+10,BOT-6),t:0,v:q,fly:0});v-=q}}if(u.d.r>16){shake=.35;snd('boom')}}}
function splash(x,y,r,dmg,side,kind,src){for(const u of U)if(u.side!=side&&u.hp>0&&Math.hypot(u.x-x,u.y-y)<r+u.d.r)hurt(u,dmg,kind,src)}
function cluster(){let best=null,m=-1;const a=allies().filter(u=>u.hp>0);for(let i=0;i<Math.min(10,a.length);i++){const p=pick(a);let n=0;for(const q of a)if(Math.hypot(q.x-p.x,q.y-p.y)<90)n++;if(n>m)m=n,best=p}return best}
function strike(u,g){u.sw=1;const d=u.d;if(d.rng){const kind=d.shot||'arrow';shots.push({x:u.x+u.face*8,y:u.y-14,g,kind,u,v:kind=='arrow'?380:230,dmg:u.atk,side:u.side,splash:d.splash||0})}else if(d.splash){splash(g.x,g.y,d.splash,u.atk,u.side,'melee',u);if(d.r>16){puff(g.x,g.y,'#cbbcae',5,70)}}else hurt(g,u.atk,'melee',u)}
function fight(dt){fightT+=dt;const rage=1+Math.max(0,fightT-45)*.05;
 for(const u of U){if(u.hp<=0)continue;if(u.frz>0){u.frz-=dt;u.mv=0;continue}u.cd-=dt*u.rate;u.re-=dt;
  if(u.d.boss){boss(u,dt);continue}
  if(u.d.heal&&u.cd<=0){let w=null,m=.92;for(const q of U)if(q.side==u.side&&q.hp>0&&q.hp/q.max<m&&Math.hypot(q.x-u.x,q.y-u.y)<u.d.rng+60)m=q.hp/q.max,w=q;if(w){u.cd=u.d.cd;u.sw=1;const h=Math.round(Math.min(u.d.heal,w.max-w.hp));w.hp+=h;num(w.x,w.y-36,'+'+h,'#7ef06a',16);rings.push({x:w.x,y:w.y,t:0,r:16,col:'#7ef06a'});continue}}
  if(!u.tgt||u.tgt.hp<=0||u.re<=0){u.re=.35;let m=1e9;u.tgt=null;for(const q of U)if(q.side!=u.side&&q.hp>0){const s=Math.hypot(q.x-u.x,q.y-u.y)-q.d.r;if(s<m)m=s,u.tgt=q}}
  const g=u.tgt;if(!g)continue;const dx=g.x-u.x,dy=g.y-u.y,q=Math.hypot(dx,dy)||1,reach=u.d.rng?u.d.rng+g.d.r:u.d.r+g.d.r+7;if(Math.abs(dx)>4)u.face=dx>0?1:-1;
  if(q>reach){u.x+=dx/q*u.d.spd*dt;u.y+=dy/q*u.d.spd*dt;u.mv=1}else{u.mv=0;if(u.cd<=0){u.cd=u.d.cd*R(.92,1.08);const a=u.atk;u.atk*=rage;strike(u,g);u.atk=a}}}
 for(let i=0;i<U.length;i++){const a=U[i];if(a.hp<=0)continue;for(let j=i+1;j<U.length;j++){const b=U[j];if(b.hp<=0)continue;const dx=b.x-a.x,dy=b.y-a.y,m=(a.d.r+b.d.r)*.92;if(Math.abs(dx)>m||Math.abs(dy)>m)continue;const q=Math.hypot(dx,dy)||.1;if(q<m){const p=(m-q)/q*.22,wa=a.d.boss?0:b.d.boss?2:2*b.d.r/(a.d.r+b.d.r),wb=b.d.boss?0:2-wa;a.x-=dx*p*wa;a.y-=dy*p*wa;b.x+=dx*p*wb;b.y+=dy*p*wb}}}
 for(const u of U){if(u.d.boss)continue;u.x+=u.kx*dt;u.y+=u.ky*dt;const f=Math.exp(-9*dt);u.kx*=f;u.ky*=f;u.x=clamp(u.x,CX-AW/2+12,CX+AW/2-12);u.y=clamp(u.y,TOP+22,BOT)}
 for(const z of zones){z.t+=dt;if(!z.hit&&z.t>=z.d){z.hit=1;shake=.4;snd('ice');for(let i=0;i<22;i++){const a=R(0,6.28),k=Math.sqrt(Math.random())*z.r;puff(z.x+Math.cos(a)*k,z.y+Math.sin(a)*k*.8,'#dff8ff',1,50)}for(const u of U)if(!u.side&&u.hp>0&&Math.hypot(u.x-z.x,(u.y-z.y)/.8)<z.r){hurt(u,z.dmg,'ice');u.frz=2}}}zones=zones.filter(z=>z.t<z.d+.7);
 if(U.some(u=>u.hp<=0))U=U.filter(u=>u.hp>0);if(dragon&&dragon.hp<=0)dragon=null;
 let a=0,b=0;for(const u of U)u.side?b++:a++;if(!b)win();else if(!a)finish(false)}
function boss(u,dt){cast=Math.max(0,cast-dt*.9);u.z-=dt;if(u.z<=0){u.z=7.5;const p=cluster();if(p){zones.push({x:p.x,y:p.y,r:98,t:0,d:1.5,dmg:260});cast=1;snd('roar')}}
 else if(u.cd<=0){u.cd=u.d.cd;const a=allies();cast=Math.max(cast,.5);for(let i=0;i<3&&a.length;i++)shots.push({x:u.x,y:u.y-70,g:pick(a),kind:'ice',u,v:230,dmg:u.atk,side:1,splash:30})}}
function moveShots(dt){for(const s of shots){if(s.g.hp>0){s.tx=s.g.x;s.ty=s.g.y-12}const dx=s.tx-s.x,dy=s.ty-s.y,q=Math.hypot(dx,dy),v=s.v*dt;s.a=Math.atan2(dy,dx);if(q<=v+6){s.dead=1;if(s.splash){splash(s.tx,s.ty+12,s.splash,s.dmg,s.side,s.kind=='ice'?'ice':'fire',s.u);rings.push({x:s.tx,y:s.ty+8,t:0,r:s.splash,col:{fire:'#ff8a1f',ice:'#8fe3ff',wisp:'#49d6b0'}[s.kind]});puff(s.tx,s.ty,{fire:'#ffb03a',ice:'#dff8ff',wisp:'#a8ffe0'}[s.kind],6,90)}else if(s.g.hp>0)hurt(s.g,s.dmg,s.kind,s.u)}else{s.x+=dx/q*v;s.y+=dy/q*v}}shots=shots.filter(s=>!s.dead)}

/* ---------- 每帧推进 ---------- */
function toSlot(u,dt,v=190){const dx=u.sx-u.x,dy=u.sy-u.y,q=Math.hypot(dx,dy);if(q>2){const k=Math.min(q,v*dt);u.x+=dx/q*k;u.y+=dy/q*k;u.mv=1;if(Math.abs(dx)>6)u.face=dx>0?1:-1}else{u.mv=0;u.face=u.side?-1:1}}
function step(dt){T+=dt;time+=dt;shake=Math.max(0,shake-dt);
 for(const u of U){u.flash-=dt;u.sw=Math.max(0,u.sw-dt*4.5);if(u.drop>0){u.drop-=dt*2.4;if(u.drop<=0){u.drop=0;puff(u.x,u.y,'#fff2b0',4,50)}}}
 for(const p of parts){p.t+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=90*dt}parts=parts.filter(p=>p.t<p.d);
 for(const n of nums){n.t+=dt}nums=nums.filter(n=>n.t<(n.txt?1.3:.75));for(const r of rings)r.t+=dt;rings=rings.filter(r=>r.t<.5);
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
function drawU(u){const s=u.d.s*u.sc,boss=u.d.boss,z=u.drop>0?u.drop*u.drop*260:0;c.fillStyle='#1d142055';c.beginPath();c.ellipse(u.x,u.y+1,u.d.r*(boss?1.3:1.15),u.d.r*.42,0,0,7);c.fill();c.save();
 if(boss){c.translate(u.x,u.y);Art.dragon(c,time,cast);if(u.flash>0){c.globalAlpha=.3;E(c,0,-60,44,60,'#fff',0)}c.restore();return}
 const bob=u.frz>0?0:u.mv?Math.abs(Math.sin(time*11+u.ph))*4:Math.sin(time*3+u.ph)*.8,lean=u.mv?Math.sin(time*11+u.ph)*.07:0,lunge=u.d.rng?-u.sw*3:Math.sin(u.sw*3.14)*7;
 c.translate(u.x+u.face*lunge,u.y-bob-z);c.scale(u.face*s,s*(1+(u.mv?0:Math.sin(time*3+u.ph)*.025)));c.rotate(lean);const sw=u.sw>0?(u.d.rng?-.3*u.sw:Math.sin((1-u.sw)*5)*1.5):0;Art.draw(c,u.t,sw,u.flash>0);c.restore();
 if(u.frz>0){const r=u.d.r;S(c,`M${u.x-r*1.3},${u.y+4}L${u.x-r*1.5},${u.y-r*2}L${u.x-r*.4},${u.y-r*4}L${u.x+r},${u.y-r*3.4}L${u.x+r*1.5},${u.y-r}L${u.x+r*1.1},${u.y+4}Z`,'#9fe6ffa0',2);L(c,`M${u.x-r*.7},${u.y-r*2.2}L${u.x-r*.2},${u.y-r*3}`,'#fff',2.4)}
 if(u.hp<u.max&&phase=='fight'){const w=u.d.r*2.1,x=u.x-w/2,y=u.y-u.d.r*4.5-3;c.fillStyle=INK;c.fillRect(x-1.5,y-1.5,w+3,7);c.fillStyle=u.side?'#ff5a45':'#6fe04b';c.fillRect(x,y,w*Math.max(0,u.hp/u.max),4)}}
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
 if(phase=='title')return poster();
 for(const z of zones){const p=Math.min(1,z.t/z.d);c.save();c.translate(z.x,z.y);c.scale(1,.8);c.globalAlpha=z.hit?Math.max(0,1-(z.t-z.d)/.7):1;E(c,0,0,z.r,z.r,'#3fa4e640',0);E(c,0,0,z.r*p,z.r*p,z.hit?'#e9fbffd0':'#6fd0ff70',0);c.strokeStyle='#fff';c.lineWidth=5;c.beginPath();c.arc(0,0,z.r,0,7);c.stroke();c.strokeStyle='#2f8fd6';c.lineWidth=2.5;c.stroke();c.rotate(time*.7);for(let j=0;j<6;j++){c.rotate(1.0472);L(c,`M0,0L${z.r*.86},0M${z.r*.5},0L${z.r*.66},-16M${z.r*.5},0L${z.r*.66},16`,'#e9fbff',4)}c.restore()}
 if(phase=='doors'||phase=='enter')door(0),door(1);
 for(const r of rings){const p=r.t/.5;c.globalAlpha=1-p;c.strokeStyle=r.col||'#ffe066';c.lineWidth=6*(1-p)+1;c.beginPath();c.ellipse(r.x,r.y,r.r*(.4+p),r.r*(.4+p)*.65,0,0,7);c.stroke();c.globalAlpha=1}
 for(const k of coins){const h=k.fly?0:Math.max(0,Math.sin(Math.min(1,k.t*2.5)*3.14))*20;E(c,k.x,k.y-h,k.v>3?6:4.4,k.v>3?6:4.4,'#ffcf3f',2)}
 U.sort((a,b)=>a.y-b.y);for(const u of U)drawU(u);
 for(const s of shots){c.save();c.translate(s.x,s.y);c.rotate(s.a||0);if(s.kind=='arrow'){L(c,'M-11,0L7,0',INK,5);L(c,'M-11,0L7,0',s.side?'#f1ead6':'#c98a3f',2);S(c,'M6,-4L13,0L6,4Z','#fff',1.6)}else{const col={fire:'#ff8a1f',ice:'#8fe3ff',wisp:'#49d6b0',leaf:'#7ed957'}[s.kind];S(c,'M8,0C8,9 -4,9 -20,0C-4,-9 8,-9 8,0Z',col,2.6);E(c,1,0,3.6,3.6,'#fff',0)}c.restore()}
 for(const p of parts){c.globalAlpha=1-p.t/p.d;c.fillStyle=p.col;c.beginPath();c.arc(p.x,p.y,p.r*(1-p.t/p.d*.5),0,7);c.fill()}c.globalAlpha=1;
 for(const n of nums){if(n.txt){const p=Math.min(1,n.t*6);text(n.s,n.x,n.y-n.t*14,n.big*p,n.col,6);continue}const p=n.t/.75,k=n.t<.09?1.5-n.t*5:1;c.globalAlpha=p>.65?(1-p)/.35:1;digits(n.s,n.x+n.vx*p,n.y-34*(1-(1-p)**2),n.big*k,n.col)}c.globalAlpha=1;
 if(phase=='fight'||phase=='intro'){const bw=Math.min(AW-24,420),x=CX-bw/2,y=74;let a=0,b=0;for(const u of U)u.side?b++:a++;if(dragon){text(D.dragon.n,CX,y+6,17,'#c9f1ff');c.fillStyle=INK;c.beginPath();c.roundRect(x-3,y+9,bw+6,18,8);c.fill();c.fillStyle='#3fa4e6';c.beginPath();c.roundRect(x,y+12,Math.max(6,bw*dragon.hp/dragon.max),12,5);c.fill()}else{c.fillStyle=INK;c.beginPath();c.roundRect(x-3,y-1,bw+6,22,9);c.fill();const m=bw*a/(a+b||1);c.fillStyle='#6fc13f';c.fillRect(x+2,y+2,m-2,16);c.fillStyle='#e2432f';c.fillRect(x+m,y+2,bw-m-2,16);text(''+a,x+20,y+16,17,'#fff',4);text(''+b,x+bw-20,y+16,17,'#fff',4)}}
 if(phase=='intro'){const p=T<.25?T*4:T>1.1?Math.max(0,(1.35-T)*4):1;c.globalAlpha=p;c.fillStyle='#1d1420d0';c.fillRect(0,MID-34,W,62);text(banner,CX,MID+9,32,run.hard?'#ffcf3f':'#fff',6);c.globalAlpha=1}
 if(phase=='win')text('胜利！',CX,MID-30,54*Math.min(1,T*5),'#ffcf3f',9);
 if(phase=='doors'){text('选一扇门',CX,TOP-34,28,'#fff',6);if(chosen<0&&T>1)for(const i of[0,1])hand(doorX(i)+6,doorY()+56)}
 if(iris<1){c.setTransform(q,0,0,q,0,0);c.fillStyle=INK;c.beginPath();c.rect(0,0,W,H);c.arc(irisX,irisY,Math.max(0,iris)**1.5*Math.hypot(W,H),0,7,true);c.fill()}}
function poster(){const cy=H*.5;const g=c.createRadialGradient(CX,cy-40,20,CX,cy,H*.55);g.addColorStop(0,'#bfeaff90');g.addColorStop(1,'#1d142080');c.fillStyle=g;c.fillRect(0,0,W,H);c.save();c.translate(CX,cy-16);c.scale(1.42,1.42);Art.dragon(c,time,Math.max(0,Math.sin(time*.8)-.6)*2);c.restore();
 const p=(t,x,y,s,f)=>{E(c,x,y,13*s,5*s,'#1d142055',0);c.save();c.translate(x,y-Math.abs(Math.sin(time*4+x))*3);c.scale(f*s,s);Art.draw(c,t,Math.sin(time*4+x)*.2);c.restore()};
 for(const[t,x,y,s]of[['fking',-118,46,1.15],['fking',118,46,1.15],['bone',-66,58,1],['bone',66,58,1]])p(t,CX+x,cy+y,s,x<0?1:-1);
 for(const[t,x,y,s]of[['ogre',-128,142,1.25],['shield',-62,128,1.25],['wolf',62,124,1.25],['mage',128,134,1.25],['bow',-92,186,1.3],['axe',0,160,1.6],['sham',88,186,1.3]])p(t,CX+x,cy+y,s,x>40?-1:1)}

/* ---------- 循环与按钮 ---------- */
let prev=0,running=true;
function frame(t){requestAnimationFrame(frame);if(!innerWidth||!innerHeight)return;const d=Math.min(.05,(t-prev)/1000||0);prev=t;if(running){let n=d*(phase=='fight'?speed:1);if(phase!='over')while(n>0){step(Math.min(n,1/50));n-=1/50}else time+=d;render();if(run){shownGold+=(run.gold-shownGold)*.25;const g=''+Math.round(shownGold);if($('gold').textContent!=g)$('gold').textContent=g}}}
const wake=()=>{try{ac=ac||new(window.AudioContext||webkitAudioContext)();ac.resume()}catch{}};
function resume(r){run=r;delete run.slotted;$('title').hidden=true;$('over').hidden=true;shownGold=run.gold;iris=1;clear();if(run.phase=='battle')startBattle();else{muster();slots(U,MID+62,1);for(const u of U)u.x=u.sx,u.y=u.sy;run.phase=='cards'?startCards():startDoors()}hud()}
$('go').onclick=()=>{wake();resume(newRun());iris=0};
$('again').onclick=()=>{wake();resume(newRun());iris=0};
$('back').onclick=()=>{wake();resume(JSON.parse(run.back))};
$('reroll').onclick=()=>{if(chosen>=0||run.gold<REROLL)return;run.gold-=REROLL;makeOffers();save();snd('coin');drawCards()};
$('both').onclick=()=>{if(chosen>=0||run.gold<BOTH)return;run.gold-=BOTH;take(run.offers.map((_,i)=>i))};
$('d0').onclick=()=>enter(0);$('d1').onclick=()=>enter(1);
$('spd').onclick=()=>{speed=speed%3+1;hud()};
const icoS=()=>{$('snd').innerHTML=`<svg viewBox="0 0 24 24" fill="none" stroke="#fff6e0" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path fill="#fff6e0" d="M4 9h4l5-4v14l-5-4H4z"/>${mute?'<path d="M17 9l5 6M22 9l-5 6"/>':'<path d="M17 9q2 3 0 6M20 6q4 6 0 12"/>'}</svg>`;$('snd').setAttribute('aria-pressed',!mute)};
$('snd').onclick=()=>{mute=mute?0:1;try{localStorage.ch_mute=mute}catch{}wake();icoS()};icoS();
addEventListener('resize',size);try{const ro=new ResizeObserver(()=>{if(booted&&Math.abs(cv.clientWidth*DPR-cv.width)>2)size()});ro.observe(cv)}catch{}document.addEventListener('visibilitychange',()=>{running=!document.hidden;if(running&&ac)ac.resume()});document.addEventListener('dblclick',e=>e.preventDefault());
let booted=false;
function boot(d){if(booted)return;booted=true;size();let s=null;try{s=JSON.parse(localStorage.ch_run||'null')}catch{}if(d&&d.run&&d.run.v==1&&d.run.phase!='over')resume(d.run);else if(s&&s.v==1&&s.phase!='over'&&(s.stage>1||s.phase!='battle')){const b=$('cont');b.hidden=false;b.textContent=`继续上次，第${s.stage}关`;b.onclick=()=>{wake();resume(s)}}requestAnimationFrame(frame)}
document.fonts.load(`20px "ZCOOL KuaiLe"`,'0123456789×+%第关困难普通隐藏高级选项胜利门决战').then(()=>glyph.clear()).catch(()=>{});
const hot=window.claude?.hot;hot?.snapshot?.(()=>({run}));if(hot?.ready){hot.ready(boot);setTimeout(()=>boot({}),1500)}else boot(hot?.data??{});
// 调试与平衡测试用
window.CardHero={get run(){return run},get phase(){return phase},get T(){return fightT},step,take,enter,resume,newRun,D,halt(){running=false},play(){running=true}};
}
