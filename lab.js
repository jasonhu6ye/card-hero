// 训练场的战斗报告、批量测试和版本对比
const Lab=(()=>{
const $=i=>document.getElementById(i),W=Stat.W,P=v=>Math.round(v)+'%',S1=v=>(Math.round(v*10)/10)+' 秒',GI='SS S A B C'.split(' ');
const col=h=>HERO[h].g=='SS'?GRADE.SS.l:GRADE[HERO[h].g].l,COL=['#ffcf3f','#ff7a4a','#b6f05a','#58c4ff','#c79bff'];
let back=null,sel=null,busy=0,stop=0,cur=null;
// 每个职业先看什么：坦克和辅助看保护、治疗、控制，不按伤害排名
const KEY={tank:['life','took','cut','guard','shield','ctrlT','taunt'],sup:['heal','shield','saves','ctrlT','life'],war:['dps','took','life','casts'],sin:['dps','max','life','casts'],arc:['dps','max','life','casts'],mag:['dps','max','ctrlT','casts']};
const F={dps:['每秒伤害',W],dmg:['实际伤害',W],over:['溢出伤害',W],theo:['理论伤害',W],hd:['对英雄伤害',W],pet:['召唤物伤害',W],max:['最高一击',W],maxT:['理论最高一击',W],crit:['暴击率',P],kills:['击倒数',W1],took:['承受伤害',W],cut:['减免伤害',W],abs:['护盾吸收',W],guard:['替队友分担',W],heal:['有效治疗',W],hover:['溢出治疗',W],shield:['给出护盾',W],saves:['救场次数',W1],revive:['复活次数',W1],casts:['放技能次数',W1],gap:['平均施法间隔',v=>v?S1(v):'—'],refund:['冷却返还',S1],ctrl:['控制次数',W1],ctrlT:['有效控制',S1],taunt:['嘲讽时间',S1],life:['存活时间',S1],downs:['倒下次数',W1]};
function W1(v){return''+(Math.round(v*10)/10)}
const GRP=[['伤害',['dmg','dps','theo','over','hd','pet','max','maxT','crit','kills']],['生存',['life','downs','revive','took','cut','abs','guard']],['支援',['heal','hover','shield','saves']],['技能和控制',['casts','gap','refund','ctrl','ctrlT','taunt']]];
const show=h=>{const d=$('lab');d.hidden=false;d.innerHTML=`<div class="dt lb" style="--c:#2f6fb0;--l:#8fd0ff"><button class="x" data-l="x" aria-label="关闭">×</button>${h}</div>`;d.querySelectorAll('canvas[data-f]').forEach(c=>Art.face(c,c.dataset.f))};
const mix=(src)=>{const s=src.reduce((a,b)=>a+b,0)||1;return`<div class="mx">${src.map((v,i)=>`<i style="width:${v/s*100}%;background:${COL[i]}"></i>`).join('')}</div><p class="mk">${src.map((v,i)=>v/s<.005?'':`<span><i style="background:${COL[i]}"></i>${Stat.CAT[i]} ${P(v/s*100)}</span>`).join('')}</p>`};
const spark=(sec,T)=>{const n=Math.max(1,Math.ceil(T/40)),L=[];for(let i=0;i<Math.max(6,Math.ceil(T));i+=n){let s=0;for(let k=0;k<n;k++)s+=sec[i+k]||0;L.push(s)}const m=Math.max(1,...L);return`<div class="sp" role="img" aria-label="每段时间的伤害">${L.map(v=>`<i style="height:${v/m*100}%"></i>`).join('')}</div><p class="ax"><span>0 秒</span><span>伤害随时间变化</span><span>${Math.round(T)} 秒</span></p>`};
// d：和旧结果比较时传入旧的一行
const cells=(r,keys,d)=>`<div class="kv${keys.length==4?' k4':''}">${keys.map(k=>{const o=d&&d[k],p=o?(r[k]-o)/Math.abs(o)*100:0;return`<div><small>${F[k][0]}</small><b>${F[k][1](r[k])}</b>${d&&Math.abs(p)>=1?`<em class="${p>0?'up':'dn'}">${p>0?'+':''}${P(p)}</em>`:''}</div>`}).join('')}</div>`;
const tabs=(R,duel)=>`<div class="rt">${R.map((r,i)=>`<button data-l="r${i}" class="${i==sel?'on':''} ${duel?'tm'+r.side:''}"><canvas data-f="${r.t}"></canvas><span>${HERO[r.t].n}</span></button>`).join('')}</div>`;
const hero=(r,d)=>{const k=KEY[HERO[r.t].role];return`<h3>${ROLE[HERO[r.t].role].n}重点看</h3>${cells(r,k,d)}${r.dmg>0?`<h3>伤害来源</h3>${mix(r.src)}`:''}${r.sec&&r.dmg>0?spark(r.sec,r.T):''}${GRP.map(([n,L])=>`<h3>${n}</h3>${cells(r,L,d)}`).join('')}`};
// ---------- 单场报告 ----------
function report(f){back=f||back;const R=Stat.rows().filter(r=>HERO[r.t]).sort((a,b)=>a.side-b.side||b.dmg-a.dmg),duel=R.some(r=>r.side);if(sel==null||sel>=R.length)sel=0;cur='rep';const r=R[sel];if(!r)return show('<h2 class="djt">战斗报告</h2><p class="note">还没有数据。</p>');
 const L=Stat.log.filter(e=>e.h==r.t&&e.side==r.side);
 show(`<h2 class="djt">战斗报告</h2><p class="note l">已打 ${Math.round(r.T)} 秒。实际伤害只算真正打掉的生命和护盾；理论伤害是没有溢出时的数字，两者相差的就是溢出。拒绝死亡、保命和分担都按真实扣血算。</p>${tabs(R,duel)}${hero(r)}<h3>时间线</h3><ol class="tl">${L.slice(0,150).map(e=>`<li class="${e.type}"><b>${e.t.toFixed(1)}</b><span>${e.type=='cast'?`${e.txt}${e.q.hit?`：命中 ${e.q.hit} 次，伤害 ${W(e.q.dmg)}${e.q.crit?`，暴击 ${e.q.crit} 次`:''}`:''}`:e.txt}</span></li>`).join('')||'<li><span>还没有放过技能</span></li>'}</ol>`)}
// ---------- 批量测试 ----------
const PVE={mob:['群怪','swarm'],wave:['无尽波次',null],boss:['Boss 挑战',null],surv:['极限生存',null],guard:['护卫挑战',null],cure:['治疗测试',null],exp:['模拟出征',null],foe:['当前对手',null]},EX=new Set(['boss','surv','guard','cure','exp']),CAP={wave:120,boss:181,surv:301,guard:62,cure:62,exp:900};
const DOOR={h:'都走困难门',n:'都走普通门',m:'一半一半'};
const cfg=()=>{const g=Meta.m.dojo;const q=g.lab=g.lab||{kind:'',n:10,eq:'max'};q.door=q.door||'h';return q};
const old=()=>{try{return JSON.parse(localStorage.ch_lab||'[]')}catch{return[]}},keep=L=>{try{localStorage.ch_lab=JSON.stringify(L.slice(0,40))}catch{}};
const names=L=>L.map(h=>HERO[h].n).join('、');
const EQ={max:'满配 6 命',zero:'满级 0 命',set:'按我的设置'};
function kinds(){const g=Meta.m.dojo;return[['duel',g.duel&&Math.max(...g.duel.team.map(t=>t.length))>1?'团队对战':'单挑'],['same','同级轮战'],...Object.entries(PVE).map(([k,v])=>[k,v[0]])]}
function open(){cur='lab';sel=0;const g=Meta.m.dojo,q=cfg();Home.duelCfg();if(!q.kind)q.kind=g.mode=='duel'?'duel':g.mode=='wave'||EX.has(g.mode)?g.mode:'foe';const vs=q.kind=='duel',H=vs?null:q.kind=='same'?g.team[0]:null,sg=(k,L)=>`<div class="sg">${L.map(([v,n])=>`<button data-l="${k}:${v}" class="${q[k]==v?'on':''}">${n}</button>`).join('')}</div>`,L=old();
 const same=H?HEROES.filter(h=>HERO[h].g==HERO[H].g&&h!=H).length:0,per=Math.max(2,Math.round(q.n/(same||1)/2)*2),alone=q.kind=='same'&&!same;
 show(`<h2 class="djt">批量测试</h2><p class="note l">自动打很多局再算平均。对战会一半局数互换两边位置，每局的随机数固定，改动前后可以直接比。</p>
 <h3>测什么</h3><div class="md k3">${kinds().map(([k,n])=>`<button data-l="kind:${k}" class="${q.kind==k?'on':''}"><span>${n}</span></button>`).join('')}</div>
 <p class="note l">${vs?`<b>${names(g.duel.team[0])}</b> 对 <b>${names(g.duel.team[1])}</b>。要换人，先在训练场选“英雄对战”。`:q.kind=='same'?alone?`${HERO[H].g} 级只有${HERO[H].n}一名，没有同级对手。`:`<b>${HERO[H].n}</b>轮流单挑同级的 ${same} 名英雄，每名打 ${per} 局。`:`<b>${names(g.team)}</b>${q.kind=='foe'?`打${SPAR[g.foe].n}`:q.kind=='boss'?`打${TBOSS[g.boss||'bking']}，生命 ${TNUM.boss.k[g.bk??1]} 倍`:q.kind=='mob'?'打骨兵潮':q.kind=='wave'?'打无尽波次，最多 120 秒':q.kind=='surv'?'极限生存':q.kind=='guard'?`保护${g.team.includes(g.vip)?HERO[g.vip].n:'学徒'} 60 秒`:q.kind=='cure'?`治疗测试，${TCURE[g.ck||'dot'][0]}，强度${['低','中','高'][g.cl??1]}`:'连打 6 关'}${q.kind=='cure'?'':`，第 ${g.ch} 章强度`}${q.kind=='mob'||q.kind=='foe'?'，每局 30 秒':''}。选项在训练场对应的模式里改。`}</p>${q.kind=='exp'?`<h3>怎么选门</h3>${sg('door',Object.entries(DOOR))}`:''}
 <h3>局数</h3>${sg('n',[[10,'10 局'],[50,'50 局'],[100,'100 局']])}<h3>所有英雄的配装</h3>${sg('eq',Object.entries(EQ))}
 <div class="row"><button class="btn hot out" data-l="go" ${alone?'disabled':''}>开始测试</button></div>
 <h3>测过的结果 <small>${L.length?'点开看详情和对比':''}</small></h3>${L.length?`<div class="hl">${L.map((r,i)=>`<button data-l="h${i}"><b>${r.name}</b><small>v${r.v||'?'}，${r.n} 局，${EQ[r.eq]}</small><span>${brief(r)}</span></button>`).join('')}</div>`:'<p class="note l">还没有。测完会自动存在这台设备上，最多 40 条。</p>'}`)}
// 各模式一句话的成绩
const EXT={exp:r=>`通关率 ${P(r.ok)}`,guard:r=>`守住率 ${P(r.ok)}`,cure:r=>`存活率 ${P(r.val)}`,boss:r=>r.ok?`${S1(r.time)}打倒`:'没打过',surv:r=>`活 ${S1(r.val)}`},OKN={exp:'通关率',guard:'保护成功率',cure:'撑过 60 秒',boss:'击杀率',surv:'撑满 5 分钟'},VALN={exp:['平均打过关数',W1],guard:['平均保护时长',S1],cure:['队伍存活率',P],surv:['平均存活时间',S1]};
const brief=r=>r.wr!=null?`胜率 ${P(r.wr)}`:r.wave?`平均第 ${W1(r.wave)} 波`:r.ok!=null?EXT[r.kind](r):`每秒 ${W(r.dps)}`;
const pick=(h,eq,s,c)=>eq=='set'?[{...(s||{})},c]:[{lv:90,tal:s&&s.tal=='b'?'b':'a',wp:90},Array(6).fill(eq=='max'?1:0)];
function duelOf(A,B,eq,d){const o={team:[A,B],set:[{},{}],con:[{},{}],score:[0,0,0],at:0};[A,B].forEach((L,i)=>L.forEach(h=>{const[s,c]=pick(h,eq,d&&d.set[i][h],d&&d.con[i][h]);o.set[i][h]=s;if(c)o.con[i][h]=c}));return o}
const flip=d=>({...d,team:[d.team[1],d.team[0]],set:[d.set[1],d.set[0]],con:[d.con[1],d.con[0]],score:[0,0,0]});
const rng=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
// 排好要打的每一局：{c 训练配置, sw 是否换边, opp 对手, cap 最长秒数}
function plan(g,q){const n=q.n,J=[];if(q.kind=='duel'){const d=duelOf(g.duel.team[0],g.duel.team[1],q.eq,g.duel);for(let i=0;i<n;i++)J.push({c:{mode:'duel',lab:1,duel:i%2?flip(d):{...d,score:[0,0,0]}},sw:i%2,cap:120});return J}
 if(q.kind=='same'){const h=g.team[0],O=HEROES.filter(x=>HERO[x].g==HERO[h].g&&x!=h),per=Math.max(2,Math.round(n/O.length/2)*2);for(const x of O){const d=duelOf([h],[x],q.eq,{set:[g.set,g.set],con:[g.con,g.con]});for(let i=0;i<per;i++)J.push({c:{mode:'duel',lab:1,duel:i%2?flip(d):d},sw:i%2,opp:x,cap:120})}return J}
 const set={},con={};for(const h of g.team){const[s,c]=pick(h,q.eq,g.set[h],g.con[h]);set[h]=s;if(c)con[h]=c}for(let i=0;i<n;i++)J.push({c:{team:g.team,foe:PVE[q.kind][1]||g.foe,ch:g.ch,set,con,lab:1,mode:q.kind=='wave'||EX.has(q.kind)?q.kind:'t30',boss:g.boss,bk:g.bk,vip:g.team.includes(g.vip)?g.vip:'',ck:g.ck,cl:g.cl},door:q.door,cap:CAP[q.kind]||40});return J}
async function run(q,J,tell){const R0=Math.random,acc={},opp={};let w=0,full=0,val=0,time=0,wave=0,done=0,kill=0;const C=CardHero;C.halt();C.dark(1);stop=0;
 try{for(let i=0;i<J.length&&!stop;i++){const j=J[i],r=rng(i*7919+13);Math.random=r;C.train(j.c);let k=0,at=performance.now();const max=j.cap*60;while(C.phase!='over'&&k<max+120&&!stop){for(let s=0;s<60&&C.phase!='over'&&k<max+120;s++,k++){if(C.phase=='doors'){for(let z=0;z<32;z++)C.step(1/60);const hard=j.door=='h'||j.door=='m'&&Math.random()<.5;C.enter(C.run.doors.findIndex(d=>d.hard==hard))}C.step(1/60)}if(performance.now()-at>40){Math.random=R0;await new Promise(f=>setTimeout(f,0));Math.random=r;at=performance.now()}}Math.random=R0;if(stop)break;
  const tr=C.run.train,e=tr.end,x=j.c.mode=='duel'?!e||e.w>1?.5:e.w==(j.sw?1:0)?1:0:0;w+=x;if(e&&e.full)full++;if(EX.has(q.kind)&&e)val+=e.v;time+=C.T;wave+=tr.n||0;kill+=tr.kill||0;done++;if(j.opp){const o=opp[j.opp]=opp[j.opp]||[0,0];o[0]+=x;o[1]++}
  for(const a of Stat.rows()){const side=j.sw?1-a.side:a.side;if(j.opp&&side)continue;const b=acc[side+a.t]=acc[side+a.t]||{side,t:a.t,c:0,src:[0,0,0,0,0]};b.c++;for(const f in a)if(typeof a[f]=='number'&&f!='side')b[f]=(b[f]||0)+a[f];a.src.forEach((v,z)=>b.src[z]+=v)}
  tell(done,J.length);await new Promise(f=>setTimeout(f,0))}}
 finally{Math.random=R0;C.home();C.dark(0);C.play()}
 if(stop||!done)return null;
 const rows=Object.values(acc).map(b=>{for(const f in b)if(typeof b[f]=='number'&&!['side','c'].includes(f))b[f]=+(b[f]/b.c).toFixed(3);b.src=b.src.map(v=>Math.round(v/b.c));return b}).sort((a,b)=>a.side-b.side||b.dmg-a.dmg),duel=J[0].c.mode=='duel',mine=rows.filter(r=>!r.side);
 return{n:done,rows,time:time/done,wr:duel?w/done*100:null,wave:q.kind=='wave'?wave/done:0,kill:kill/done,ok:EX.has(q.kind)?full/done*100:null,val:val/done,dps:mine.reduce((a,r)=>a+r.dps,0),alive:mine.reduce((a,r)=>a+r.alive,0)/mine.length*100,opp:Object.entries(opp).map(([h,o])=>[h,o[0]/o[1]*100]).sort((a,b)=>b[1]-a[1])}}
async function go(){if(busy)return;busy=1;const g=Meta.m.dojo,q={...cfg()},J=plan(g,q),name=(q.kind=='duel'?`${names(g.duel.team[0])} 对 ${names(g.duel.team[1])}`:q.kind=='same'?`${HERO[g.team[0]].n} 同级轮战`:`${names(g.team)} ${q.kind=='foe'?SPAR[g.foe].n:PVE[q.kind][0]}`),c=J[0].c,key=JSON.stringify([q.kind,q.eq,c.duel?[c.duel.team,c.duel.set,c.duel.con]:[c.team,c.foe,c.ch,c.set,c.con,q.kind=='boss'?[c.boss,c.bk]:q.kind=='cure'?[c.ck,c.cl]:q.kind=='guard'?c.vip:q.kind=='exp'?q.door:0]]);
 show(`<h2 class="djt">正在测试</h2><p class="note">${name}</p><div class="pb"><i id="lbp"></i></div><p class="note" id="lbt">第 0/${J.length} 局</p><div class="row"><button class="btn" data-l="stop">停止</button></div>`);
 let r=null,err='';const shown=$('dojo').hidden;try{r=await run(q,J,(a,b)=>{const p=$('lbp');if(p){p.style.width=a/b*100+'%';$('lbt').textContent=`第 ${a}/${b} 局`}})}catch(e){err=e.message}busy=0;Home.dojo();if(!r){if(err)Home.toast('测试出错：'+err);return open()}
 Object.assign(r,{name,key,kind:q.kind,eq:q.eq,v:VER,at:Date.now()});const L=old();L.unshift(r);keep(L);sel=0;result(0)}
// 结果页：和同一配置上一次的结果比较，优先找旧版本的
function result(i){cur=i;const L=old(),r=L[i];if(!r)return open();const same=L.slice(i+1).filter(x=>x.key==r.key),d=same.find(x=>x.v!=r.v)||same[0],duel=r.wr!=null,x=r.rows[sel]||r.rows[0],y=d&&d.rows.find(o=>o.side==x.side&&o.t==x.t),df=(a,b,f,u='')=>d?`<small>v${d.v||'?'} 时 ${f(b)}${u}</small>`:'';
 show(`<h2 class="djt">测试结果</h2><p class="note l"><b>${r.name}</b>，v${r.v||'?'}，${r.n} 局，${EQ[r.eq]}。${d?`下面的百分比是和 v${d.v||'?'} 那次比。`:'以后改了英雄再测一次，就能在这里看到变化。'}</p>
 <div class="kv kbig">${duel?`<div><small>${r.kind=='same'?'总胜率':'我方胜率'}</small><b>${P(r.wr)}</b>${df(r.wr,d&&d.wr,P)}</div>`:''}${r.wave?`<div><small>平均到第几波</small><b>${W1(r.wave)}</b>${df(0,d&&d.wave,W1)}</div>`:''}${r.ok!=null?`<div><small>${OKN[r.kind]}</small><b>${P(r.ok)}</b>${df(0,d&&d.ok,P)}</div>${VALN[r.kind]?`<div><small>${VALN[r.kind][0]}</small><b>${VALN[r.kind][1](r.val)}</b>${df(0,d&&d.val,VALN[r.kind][1])}</div>`:''}`:''}${duel?'':`<div><small>全队每秒伤害</small><b>${W(r.dps)}</b>${df(0,d&&d.dps,W)}</div><div><small>英雄存活率</small><b>${P(r.alive)}</b>${df(0,d&&d.alive,P)}</div>`}<div><small>平均时间</small><b>${S1(r.time)}</b>${df(0,d&&d.time,S1)}</div></div>
 ${duel&&r.n<30?'<p class="note l">局数少的时候胜率会晃动，想看准一点就打 50 局以上。</p>':''}
 ${r.opp&&r.opp.length?`<h3>对每名对手的胜率</h3><div class="op">${r.opp.map(([h,p])=>`<div><span>${HERO[h]?HERO[h].n:h}</span><i><u style="width:${p}%"></u></i><b>${P(p)}</b></div>`).join('')}</div>`:''}
 <h3>每名英雄的平均数据</h3>${tabs(r.rows,duel)}${hero(x,y)}<div class="row"><button class="btn" data-l="lab">返回</button><button class="btn" data-l="del">删掉这条</button><button class="btn hot" data-l="again">按当前设置再测</button></div>`)}
$('lab').addEventListener('click',e=>{const b=e.target.closest('[data-l]');if(!b||b.disabled)return;const a=b.dataset.l,top=()=>$('lab').scrollTop=0;CardHero.wake();
 if(a=='x'){if(busy){stop=1;return}if(typeof cur=='number')return open();$('lab').hidden=true;const f=back;back=null;sel=null;if(cur=='rep'&&f)f()}
 else if(a=='go'||a=='again')go();else if(a=='stop')stop=1;else if(a=='lab')open(),top();else if(a=='del'){const L=old();L.splice(cur,1);keep(L);open()}
 else if(/^r\d+$/.test(a)){sel=+a.slice(1);const y=$('lab').scrollTop;cur=='rep'?report():result(cur);$('lab').scrollTop=y}else if(/^h\d+$/.test(a)){sel=0;result(+a.slice(1));top()}
 else{const[k,v]=a.split(':'),y=$('lab').scrollTop;cfg()[k]=k=='n'?+v:v;Meta.save();open();$('lab').scrollTop=y}});
return{report,open,run,plan}})();
