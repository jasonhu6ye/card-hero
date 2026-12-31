// 训练场的测试环境：统一配装、装备和指挥官开关、自定义敌人、规则、按配装分开的纪录、治疗评分、配装预设
const Gym=(()=>{
const $=i=>document.getElementById(i),dj=()=>Meta.m.dojo;
const X=g=>g.x=g.x||{};
// 装备和指挥官天赋：off 不算、mine 用我的、max 统一满级。模拟出征默认用我的，其他模式默认不算
const envK=(g,k)=>{const v=X(g)[k];return v||(g.mode=='exp'?'mine':'off')};
const env=g=>({gear:envK(g,'gear'),cmd:envK(g,'cmd'),gp:X(g).gp||[1,1,1,1]});
const fullGear=gp=>Object.fromEntries(Object.keys(GEAR).filter((_,i)=>gp[i]).map(k=>[k,{tier:4,plus:10}]));
const fullCmd=()=>{const o={};for(const k in TALENT){const t=TALENT[k];if(t.or&&o[t.or])continue;o[k]=t.m}return o};
// 规则改过，就只当调试，不记纪录
const debug=g=>{const x=X(g);return!!(g.god||g.nocd||x.ban&&x.ban.length||g.mode=='duel'&&(x.pd!=null||x.ph!=null||x.noamp||x.DT)||x.ph2&&g.mode=='boss')};
const ban=(k,u)=>{const r=CardHero.run,t=r&&r.train;if(!t||!u.d.hero)return false;const b=t.cfg.x&&t.cfg.x.ban;return!!b&&b.includes(k)};
/* ---------- 纪录 ---------- */
const hash=s=>{let h=5381;for(let i=0;i<s.length;i++)h=(h*33^s.charCodeAt(i))>>>0;return h.toString(36)};
const kit=team=>[...team].sort().map(id=>{const m=Meta.m,o=m.own[id]||{lv:1,bt:0,tal:[],t2:{}},w=o.wp&&m.wpn[o.wp];return[id,o.lv,o.bt,o.tal.join(''),o.t2.s,o.t2.l,o.t2.u,[0,1,2,3,4,5].map(i=>+Meta.conOn(id,i)).join(''),w?o.wp+w.lv+'r'+w.ref:'']});
const live=g=>hash(JSON.stringify([kit(g.team),Meta.m.gear,Meta.m.tal,Object.entries(X(g).pos||{}).filter(([h,v])=>v&&g.team.includes(h)).sort()]));
const inKit=(g,f)=>{const r=CardHero.run;if(r&&r.train)return f();Meta.setTrial(CardHero.trialOf(g),env(g));try{return f()}finally{Meta.setTrial(null)}};
const cond=(m,g,ch)=>{const x=X(g);return m=='t30'?`t30:${g.foe}:${x.T||30}:${ch}`+(g.foe=='cust'?hash(JSON.stringify(g.cust||[])):'')+(x.inf||x.dar||x.dmr?`:${x.inf?1:0},${x.dar||0},${x.dmr||0}`:''):m=='boss'?`boss:${g.boss||'bking'}:${bossK(g).join(',')}:${ch}`:m=='cure'?`cure:${g.ck||'dot'}:${g.cl??1}`:m=='guard'?`guard:${g.team.includes(g.vip)?g.vip:''}:${ch}`:m+':'+ch};
const key=(m,g,ch)=>cond(m,g,ch)+'#'+inKit(g,()=>live(g));
const book=()=>{const g=dj();if(g.bv!=2){g.bv=2;g.best={}}return g.best=g.best||{}};
// 一句话说清楚这套配装
const label=g=>inKit(g,()=>g.team.map(id=>{const o=Meta.m.own[id]||{lv:1,tal:[]},w=o.wp&&Meta.m.wpn[o.wp],c=[0,1,2,3,4,5].filter(i=>Meta.conOn(id,i)).length;return`${HERO[id].n} ${o.lv}级${c}命${w?` 武${w.lv}精${w.ref}`:''}`}).join('、'));
function record(m,g,ch,v,low){const b=book(),k=key(m,g,ch),o=b[k],rec=!o||(low?v<o.v:v>o.v);if(rec){b[k]={v,n:label(g),at:Date.now()};const L=Object.keys(b);if(L.length>160){L.sort((x,y)=>b[x].at-b[y].at);for(const x of L.slice(0,L.length-160))delete b[x]}Meta.save()}return{old:o?o.v:0,rec}}
const others=(m,g,ch,low)=>{const c=cond(m,g,ch)+'#',me=key(m,g,ch);return Object.entries(book()).filter(([k])=>k.startsWith(c)&&k!=me).map(([,q])=>q).sort((a,b)=>low?a.v-b.v:b.v-a.v).slice(0,3)};
const best=(m,g,ch)=>{const o=book()[key(m,g,ch)];return o?o.v:0};
/* ---------- Boss ---------- */
const HPK=[1,10,50,200,1000],ATK=[1,2,5,10],ARK=[0,50,150,300];
const bossK=g=>{const x=X(g);return[HPK[g.bk??1]||10,x.ba||1,x.bar||0,x.bmr||0]};
function boss(u,g){const[h,a,r,m]=bossK(g),p=X(g).ph2;u.max=u.hp=u.hp*h;u.atk*=a;u.ar+=r;u.mr+=m;if(p=='half')u.hp=u.max*.5;if(p=='rage'&&u.d.king){u.ph2=1;u.rate*=1.2}}
/* ---------- 自定义敌人 ---------- */
const ALL=()=>['dummy','bone','bbow','brute','wisp',...Object.keys(D).filter(k=>D[k].info&&!D[k].king&&!D[k].elite&&!['bking','fking','dragon'].includes(k)),...Object.keys(D).filter(k=>D[k].elite),...Object.keys(TBOSS)];
const big=k=>TBOSS[k]||D[k].elite;
const list=()=>{const L=(dj()&&dj().cust||[]).filter(c=>D[c.t]);return L.length?L.map(c=>[c.t,c.n]):[['dummy',1]]};
SPAR.cust={n:'自定义',d:'自己挑怪物和属性',i:'drum',get l(){return list()}};
function foe(u,i){const t=CardHero.run.train;if(!t)return;const g=t.cfg,x=X(g);if(t.mode!='free'&&t.mode!='t30')return;
 if(u.t=='dummy'){if(x.dar!=null)u.ar=x.dar;if(x.dmr!=null)u.mr=x.dmr;if(x.inf)u.max=u.hp=1e12}
 const c=g.foe=='cust'&&(g.cust||[])[i];if(!c)return;if(!(u.t=='dummy'&&x.inf))u.max=u.hp=u.hp*(c.hp||1);u.atk*=c.atk||1;if(c.ar!=null)u.ar=c.ar;if(c.mr!=null)u.mr=c.mr;u.again=!!c.rev;u.at=c.at||'';
 const d={...u.d};if(c.hit===0){u.atk=0;d.mob=null;d.heal=0;u.z=1e9;u.cd=1e9}if(c.mv===0){d.spd=0;u.pin=1}if(d.mob&&c.cs!=null&&c.cs!=1)d.mob=c.cs?d.mob.map(s=>({...s,cd:s.cd/c.cs,a:s.a/c.cs})):null;u.d=d}
function place(L,A){for(const[k,at]of[['s','s'],['b','b'],['r','r']]){const G=L.filter(u=>u.at==at);G.forEach((u,i)=>{const n=G.length;if(k=='b'){u.sy=A.TOP+Math.max(34,u.d.r*3.2)+(i%2)*26;u.sx=A.CX+(i-(n-1)/2)*Math.min(40,(A.AW-60)/n)}else if(k=='s'){u.sx=A.CX+(i%2?1:-1)*(A.AW/2-26-(i>>3)*30);u.sy=A.MID-70+((i>>1)%4)*44}else{const a=i/n*6.283;u.sx=A.CX+Math.cos(a)*Math.min(150,A.AW/2-24);u.sy=Math.min(A.BOT-6,A.MID+50+Math.sin(a)*120)}})}}
// 起始站位：前移、后移
function stand(L,g,A){const p=X(g).pos;if(p)for(const u of L){const v=p[u.t];if(v)u.sy=Math.max(A.TOP+40,Math.min(A.BOT-4,u.sy+(v=='f'?-55:55)))}}
/* ---------- 治疗评分 ---------- */
// 存活 40 分、结束时剩余生命 25 分、全程最低血量 15 分、伤害里治回来多少 20 分
function cureTick(q){for(const u of q.pats){const k=Math.max(0,u.hp/u.max);if(u.low==null||k<u.low)u.low=k}}
function cure(q){const L=q.pats,n=L.length,up=L.filter(u=>u.hp>0),av=f=>L.reduce((a,u)=>a+f(u),0)/n,heal=Stat.rows().reduce((a,r)=>a+r.heal+r.abs*0,0),left=av(u=>Math.max(0,u.hp/u.max)),low=av(u=>u.hp>0?u.low??1:0),h=q.ex.hurt?Math.min(1,heal/q.ex.hurt):1,s=Math.round(40*up.length/n+25*left+15*low+20*(up.length<n?Math.min(h,.5):h));return{score:s,rank:up.length==n?s>=85?'S':s>=70?'A':'B':up.length?'C':'D',dead:n-up.length,left,low:Math.min(...L.map(u=>u.hp>0?u.low??1:0)),heal}}
/* ---------- 界面 ---------- */
let openS='',sel=0;
const sg=(k,L,v)=>`<div class="sg">${L.map(([x,n])=>`<button data-g="${k}:${x}" class="${String(v)==String(x)?'on':''}">${n}</button>`).join('')}</div>`;
const fold=(k,t,s,h)=>`<button class="fold" data-g="fold:${k}" aria-expanded="${openS==k}"><b>${t}</b><small>${s}</small><i>${openS==k?'▴':'▾'}</i></button>${openS==k?`<div class="fb">${h()}</div>`:''}`;
const NE={off:'不算',mine:'用我的',max:'统一满级'},PO=[['','自动'],['f','靠前'],['b','靠后']];
function bossUI(g){const x=X(g);return`<h3>Boss 生命</h3>${sg('bk',HPK.map((k,i)=>[i,k+' 倍']),g.bk??1)}<h3>Boss 攻击</h3>${sg('ba',ATK.map(k=>[k,k+' 倍']),x.ba||1)}<h3>额外护甲</h3>${sg('bar',ARK.map(k=>[k,'+'+k]),x.bar||0)}<h3>额外魔抗</h3>${sg('bmr',ARK.map(k=>[k,'+'+k]),x.bmr||0)}<h3>从哪个阶段开始</h3>${sg('ph2',[['','正常'],['half','半血'],['rage','直接狂怒']],x.ph2||'')}<p class="note l" style="margin-top:8px">掉到半血会狂怒：出手快两成，招式更密。后两种用来看狂怒阶段，不记纪录。满 3 分钟没打倒算超时。</p>`}
function dummyUI(g){const x=X(g);if(!SPAR[g.foe].l.some(q=>q[0]=='dummy'))return'';const b=(SPAR[g.foe].o||{});return`<h3>稻草人</h3>${sg('inf',[[0,'会被打倒'],[1,'无限生命']],x.inf?1:0)}<div class="two"><div><h3>护甲</h3>${sg('dar',[['',b.ar||'默认'],[100,100],[200,200],[400,400]],x.dar??'')}</div><div><h3>魔抗</h3>${sg('dmr',[['',b.mr||'默认'],[100,100],[200,200],[400,400]],x.dmr??'')}</div></div>`}
function custUI(g){if(g.foe!='cust')return'';const L=g.cust=g.cust||[{t:'dummy',n:1}],c=L[sel=Math.min(sel,L.length-1)]||L[0];return`<h3>敌人编队 <small>最多 5 组、24 只</small></h3><div class="rt">${L.map((q,i)=>`<button data-g="cs:${i}" class="${i==sel?'on':''}"><canvas data-i="${q.t=='dragon'?'fking':q.t}"></canvas><span>${D[q.t].n}×${q.n}</span></button>`).join('')}${L.length<5?'<button data-g="fold:pick" class="plus" aria-label="加一组">+</button>':''}</div>
 ${openS=='pick'?`<div class="fo sm">${ALL().map(k=>`<button data-g="add:${k}"><canvas data-i="${k=='dragon'?'fking':k}"></canvas><span>${D[k].n}</span></button>`).join('')}</div>`:''}
 ${c?`<div class="fb"><p class="cuh"><b>${D[c.t].n}</b><button data-g="del:${sel}">移除这组</button></p><dl class="dl"><dt>数量</dt><dd>${sg('c.n',c.t=='dragon'?[[1,1]]:big(c.t)?[[1,1],[2,2],[3,3]]:[[1,1],[3,3],[6,6],[12,12]],c.n)}</dd><dt>生命</dt><dd>${sg('c.hp',[[1,'1 倍'],[5,'5 倍'],[20,'20 倍'],[100,'100 倍']],c.hp||1)}</dd><dt>攻击</dt><dd>${sg('c.atk',[[.5,'半'],[1,'1 倍'],[3,'3 倍'],[10,'10 倍']],c.atk||1)}</dd><dt>护甲</dt><dd>${sg('c.ar',[['','原本'],[0,0],[100,100],[300,300]],c.ar??'')}</dd><dt>魔抗</dt><dd>${sg('c.mr',[['','原本'],[0,0],[100,100],[300,300]],c.mr??'')}</dd><dt>站位</dt><dd>${sg('c.at',[['','正面'],['b','后方'],['s','两侧'],['r','包围']],c.at||'')}</dd><dt>动作</dt><dd class="tog"><button data-g="t.hit" class="${c.hit===0?'':'on'}">还手</button><button data-g="t.mv" class="${c.mv===0?'':'on'}">移动</button><button data-g="t.rev" class="${c.rev?'on':''}">复活</button></dd>${D[c.t].mob?`<dt>放招</dt><dd>${sg('c.cs',[[0,'不放'],[.5,'慢一倍'],[1,'正常'],[2,'快一倍']],c.cs??1)}</dd>`:''}</dl></div>`:''}`}
const gradeName=g=>{const e=env(g);return`装备${NE[e.gear]}，指挥官${NE[e.cmd]}`};
function ui(g){const x=X(g),duel=g.mode=='duel',e=env(g),K=dj().kits=dj().kits||[];return`${g.mode=='t30'?`<h3>测多久</h3>${sg('T',[[15,'15 秒'],[30,'30 秒'],[60,'60 秒'],[120,'120 秒']],x.T||30)}`:''}
 ${duel?'':fold('env','装备和指挥官天赋',gradeName(g),()=>`<h3>装备</h3>${sg('gear',Object.entries(NE),e.gear)}${e.gear=='max'?`<div class="tog">${Object.values(GEAR).map((q,i)=>`<button data-g="gp:${i}" class="${e.gp[i]?'on':''}">${q.n}</button>`).join('')}</div>`:''}<h3>指挥官天赋</h3>${sg('cmd',Object.entries(NE),e.cmd)}<p class="note l">想公平比较就都选“不算”。统一满级是四件传说装备 +10、天赋全点。</p>`)}
 ${fold('all','一键改配装',duel?'改正在选的一方':'改全队',()=>`<dl class="dl"><dt>等级</dt><dd class="rg"><input type="range" min="1" max="90" value="${x.aLv||90}" data-gr="aLv" aria-label="等级"><b>${x.aLv||90}</b></dd><dt>命座</dt><dd>${sg('aCon',[0,1,2,3,4,5,6].map(i=>[i,i]),x.aCon??6)}</dd><dt>天赋</dt><dd>${sg('aTal',[['0','不点'],['a','全点甲'],['b','全点乙']],x.aTal||'a')}</dd><dt>武器</dt><dd class="rg"><input type="range" min="0" max="90" value="${x.aWp??90}" data-gr="aWp" aria-label="武器等级"><b>${x.aWp??90}</b></dd><dt>精炼</dt><dd>${sg('aRef',[0,1,2,3,4,5].map(i=>[i,i]),x.aRef??5)}</dd></dl><div class="row"><button class="btn s hot" data-g="apply">${duel?'用到这一方':'用到全队'}</button></div>`)}
 ${duel?'':fold('pos','起始站位',Object.values(x.pos||{}).some(Boolean)?'改过':'自动',()=>g.team.map(h=>`<dl class="dl"><dt>${HERO[h].n}</dt><dd>${sg('pos.'+h,PO,(x.pos||{})[h]||'')}</dd></dl>`).join('')||'<p class="note l">先选英雄。</p>')}
 ${fold('kit','配装预设',K.length+' 套',()=>`${K.map((k,i)=>`<div class="kt"><span><b>${k.n}</b><small>${k.team.filter(h=>HERO[h]).map(h=>HERO[h].n).join('、')}</small></span><button data-g="load:${i}">用这套</button><button data-g="kdel:${i}" aria-label="删除">×</button></div>`).join('')||'<p class="note l">还没有。</p>'}<div class="row"><button class="btn s" data-g="keep" ${K.length>7?'disabled':''}>存下现在这${duel?'一方':'套'}</button></div>`)}
 ${duel?fold('rule','对战规则',x.pd!=null||x.ph!=null||x.noamp||x.DT?'调试规则':'正式规则',()=>`<h3>时间</h3>${sg('DT',[[30,'30 秒'],[60,'60 秒'],['','90 秒'],[120,'120 秒']],x.DT||'')}<h3>伤害倍率</h3>${sg('pd',[[.1,'0.1'],['','0.2'],[.5,'0.5'],[1,'1']],x.pd??'')}<h3>治疗倍率</h3>${sg('ph',[[.2,'0.2'],['','0.45'],[.7,'0.7'],[1,'1']],x.ph??'')}<h3>30 秒后伤害渐升</h3>${sg('noamp',[['','有'],[1,'取消']],x.noamp||'')}<p class="note l">正式规则是 90 秒、伤害 0.2、治疗 0.45、30 秒后渐升。改过任何一项，战斗里会标出“调试规则”。</p>`):''}
 ${fold('ban','技能专项',(x.ban||[]).length?'禁用：'+x.ban.map(b=>({a:'普攻',1:'主动技能一',2:'主动技能二'})[b]).join('、'):'全部可用',()=>`<div class="tog">${[['a','普攻'],['1','主动技能一'],['2','主动技能二']].map(([k,n])=>`<button data-g="ban:${k}" class="${(x.ban||[]).includes(k)?'':'on'}">${n}</button>`).join('')}</div><p class="note l">点灰就是禁用。禁用后不记纪录，战斗报告会列出每次放技能的伤害和命中。</p>`)}`}
const side=g=>g.mode=='duel'?{team:g.duel.team[g.duel.at],set:g.duel.set[g.duel.at],con:g.duel.con[g.duel.at],put(t){g.duel.team[g.duel.at]=t}}:{team:g.team,set:g.set,con:g.con,put(t){g.team=t}};
const num=v=>v===''?undefined:isNaN(+v)?v:+v;
function click(v){const i=v.indexOf(':'),k=i<0?v:v.slice(0,i),a=i<0?'':v.slice(i+1),g=dj(),x=X(g),s=side(g);
 if(k=='fold')openS=openS==a?'':a;else if(k=='bk')g.bk=+a;else if(k=='gp'){x.gp=x.gp||[1,1,1,1];x.gp[+a]^=1}
 else if(k=='cs')sel=+a;else if(k=='add'){const t=(g.cust||[]).reduce((q,c)=>q+c.n,0);if(t>23)Home.toast('最多 24 只');else{g.cust.push({t:a,n:1});sel=g.cust.length-1;openS=''}}
 else if(k=='del'){g.cust.splice(+a,1);if(!g.cust.length)g.cust.push({t:'dummy',n:1});sel=0}
 else if(k.startsWith('c.')){const c=g.cust[sel],f=k.slice(2),v2=num(a);if(f=='n'&&g.cust.reduce((q,o)=>q+(o==c?0:o.n),0)+v2>24)Home.toast('加起来最多 24 只');else c[f]=v2}
 else if(k.startsWith('t.')){const c=g.cust[sel],f=k.slice(2);if(f=='rev')c.rev=c.rev?0:1;else c[f]=c[f]===0?1:0}
 else if(k.startsWith('pos.')){x.pos=x.pos||{};x.pos[k.slice(4)]=a}
 else if(k=='ban'){const b=x.ban=x.ban||[],j=b.indexOf(a);j<0?b.push(a):b.splice(j,1)}
 else if(k=='apply'){for(const h of s.team){Object.assign(s.set[h]=s.set[h]||{},{lv:x.aLv||90,tal:x.aTal||'a',wp:x.aWp??90,ref:x.aRef??5});s.con[h]=[0,1,2,3,4,5].map(i=>+(i<(x.aCon??6)))}Home.toast('配装已改好')}
 else if(k=='keep'){if(!s.team.length)Home.toast('先选英雄');else{g.kits.push(JSON.parse(JSON.stringify({n:`预设 ${g.kits.length+1}`,team:s.team,set:Object.fromEntries(s.team.map(h=>[h,s.set[h]||{}])),con:Object.fromEntries(s.team.filter(h=>s.con[h]).map(h=>[h,s.con[h]]))})));Home.toast('存好了')}}
 else if(k=='load'){const q=JSON.parse(JSON.stringify(g.kits[+a])),t=q.team.filter(h=>HERO[h]);if(t.length){s.put(t);for(const h of t){s.set[h]=q.set[h]||{};if(q.con[h])s.con[h]=q.con[h];else delete s.con[h]}Home.toast('换上了')}}
 else if(k=='kdel')g.kits.splice(+a,1);
 else{const v2=num(a);if(v2===undefined)delete x[k];else x[k]=v2}
 Meta.save();Home.dojo()}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#dojo [data-g]');if(b){window.CardHero&&CardHero.wake();click(b.dataset.g)}});
document.addEventListener('input',e=>{const k=e.target.dataset&&e.target.dataset.gr;if(k){X(dj())[k]=+e.target.value;e.target.nextElementSibling.textContent=e.target.value}});
return{env,fullGear,fullCmd,debug,ban,key,best,others,record,label,bossK,boss,foe,place,stand,cure,cureTick,ui,bossUI,dummyUI,custUI,X,live}})();
