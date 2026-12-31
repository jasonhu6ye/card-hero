// 战斗统计：只在训练场记录。每名英雄一行，召唤物的功劳算给召唤它的英雄
const VER=+((document.querySelector('script[src*="?v="]')||{}).src||'').replace(/.*\?v=/,'')||0;
const Stat=(()=>{
let on=0,S={},log=[],t=0,duel=0;
const CAT=['普攻','主动技能','持续伤害','召唤物','天赋和特效'];
const own=u=>u?u.d.hero?u:u.own&&u.own.d&&u.own.d.hero?u.own:null:null,sd=u=>duel?u.tm:+u.side;
const row=u=>{if(!on)return null;const o=own(u);if(!o)return null;const k=sd(o)+o.t;return S[k]=S[k]||{k,side:sd(o),t:o.t,dmg:0,over:0,max:0,maxT:0,hd:0,hits:0,crit:0,src:[0,0,0,0,0],took:0,cut:0,abs:0,guard:0,heal:0,hover:0,shield:0,saves:0,revive:0,refund:0,casts:{},ctrl:0,ctrlT:0,ctrlU:0,dodge:0,immune:0,resist:0,brk:0,pact:0,petN:0,petMax:0,cv:[],taunt:0,kills:0,downs:0,lost:0,dead:null,sec:[],_c:[]}};
const say=(u,type,txt)=>{if(log.length<600)log.push({t,side:sd(u),h:u.t,type,txt})};
const W=NUM;
return{CAT,W,get S(){return S},get log(){return log},get t(){return t},get on(){return on},
 reset(d){this._n=0;on=1;S={};log=[];t=0;duel=d?1:0},off(){on=0},
 // 每关开打时调用；上一关倒下的英雄重新归队
 add(L){for(const u of L)if(u.d.hero){const a=row(u);if(a&&a.dead!=null){a.lost+=t-a.dead;a.dead=null}}},
 tick(dt){if(on)t+=dt},
 // 每半秒记一次生命、护盾、冷却和到这时的实际伤害，画复盘曲线用；back 是这一轮已返还
 sample(U,slot){if(!on||t<(this._n||0))return;this._n=t+.5;const pets={};for(const u of U)if(!u.d.hero&&u.own){const a=row(u);if(a)pets[a.k]=(pets[a.k]||0)+1}for(const k in S){const a=S[k];if(pets[k]>a.petMax)a.petMax=pets[k];const u=U.find(u=>u.d.hero&&u.t==a.t&&sd(u)==a.side);if(a.cv.length<620){const c=n=>{if(!u||!HERO[a.t][n>1?'sk2':'sk'])return 0;const e=slot(u,n),v=u[n>1?'sk2':'sk'];return+Math.max(0,Math.min(1,v/(e.full||e.eff||1))).toFixed(2)};a.cv.push([+t.toFixed(1),u?+(u.hp/u.max).toFixed(3):0,u?+Math.min(1.5,u.sh/u.max).toFixed(3):0,c(1),c(2),Math.round(a.dmg)])}}},
 mark(u,k,txt){if(!on)return;const a=row(u);if(!a)return;a[k]++;if(txt)say(own(u)||u,'mark',txt)},
 pet(u){const a=on&&row(u);if(a)a.petN++},
 // dmg 是理论伤害，real 是真正打掉的生命和护盾（含镇狱替挡时他掉的血），took 是目标自己掉的；fx 表示由天赋、命座、武器触发
 hit(u,src,dmg,real,abs,took,cut,kind,cr,fx,skl){if(!on)return;const a=src&&sd(src)!=sd(u)?row(src):null;
  if(a){const o=own(src),c=src!=o?3:kind=='dot'?2:kind=='thorn'||fx?4:skl?1:0;a.dmg+=real;a.over+=Math.max(0,dmg-real);if(u.d.hero)a.hd+=real;if(dmg>a.maxT)a.maxT=dmg;a.src[c]+=real;a.hits++;if(cr)a.crit++;const s=t|0;while(a.sec.length<=s)a.sec.push(0);a.sec[s]+=real;
   if(real>a.max){if(cr&&real>a.max*1.3&&t>1)say(o,'crit','暴击 '+W(real)+'，目前最高');a.max=real}
   if(c==1&&a._c.length){const q=a._c[a._c.length-1];q.hit++;q.dmg+=real;q.over+=Math.max(0,dmg-real);if(real>q.max)q.max=real;if(cr)q.crit++}}
  const b=u.d.hero?row(u):null;if(b){b.took+=took;b.abs+=abs;b.cut+=Math.max(0,cut)}},
 guard(g,n){const a=row(g);if(a){a.guard+=n;a.took+=n}},
 heal(by,q,n,over,low){const a=row(by&&own(by)?by:q);if(!a)return;a.heal+=n;a.hover+=over;if(low&&n>=q.max*.1&&!(q.svT>t)){q.svT=t+3;a.saves++;say(own(by)||q,'save',own(by)==q?'残血时救回自己':'救回残血的'+(q.d.n||''))}},
 shield(by,q,n,low){const a=row(by&&own(by)?by:q);if(!a||n<=0)return;a.shield+=n;if(low&&n>=q.max*.1&&!(q.svT>t)){q.svT=t+3;a.saves++}},
 cast(u,name,e){const a=row(u);if(!a)return;(a.casts[name]=a.casts[name]||[]).push(t);const q={hit:0,dmg:0,crit:0,over:0,max:0,name,t,eff:e?e.eff:0,back:e?e.back:0};a._c.push(q);if(log.length<600)log.push({t,side:sd(u),h:u.t,type:'cast',txt:name,q})},
 uncast(u,name){const a=row(u);if(!a)return;a.casts[name].pop();a._c.pop();const i=log.findLastIndex(e=>e.type=='cast'&&e.h==u.t);if(i>=0)log.splice(i,1)},
 refund(u,n){const a=row(u);if(a&&n>0)a.refund+=n},
 // 每帧调用：q 正被控制，by 是控制他的英雄
 ctl(q,dt,is){if(!on)return;if(is){const a=q.cb&&sd(q.cb)!=sd(q)?row(q.cb):null;if(a){a.ctrlT+=dt;if(a._ct!=t){a._ct=t;a.ctrlU+=dt}if(!q.ct)a.ctrl++}q.ct=1}else{q.ct=0;q.cb=null}if(q.taunt&&q.taunt.u&&!q.d.hero|(q.taunt&&duel)){const a=row(q.taunt.u);if(a&&sd(q.taunt.u)!=sd(q))a.taunt+=dt}},
 die(u,src){if(!on)return;const a=src?row(src):null;if(a&&sd(src)!=sd(u))a.kills++;if(u.d.hero&&u.t!='shade'){const b=row(u);if(b){b.dead=t;b.downs++}say(u,'dead','倒下'+(src?`，被${(own(src)||src).d.n}打倒`:''))}},
 revive(u){const a=row(u);if(a){a.revive++;say(u,'live','触发复活')}},
 // 汇总成好读的数字；T 是这场打了多久
 rows(){const T=Math.max(1,t);return Object.values(S).map(a=>{const L=Object.values(a.casts),n=L.reduce((x,b)=>x+b.length,0),g=L.flatMap(b=>b.slice(1).map((v,i)=>v-b[i]));return{side:a.side,t:a.t,T,dmg:a.dmg,over:a.over,theo:a.dmg+a.over,hd:a.hd,pet:a.src[3],dps:a.dmg/T,max:a.max,maxT:a.maxT,src:a.src,hits:a.hits,crit:a.hits?a.crit/a.hits*100:0,took:a.took,cut:a.cut,abs:a.abs,guard:a.guard,heal:a.heal,hover:a.hover,shield:a.shield,saves:a.saves,revive:a.revive,casts:n,gap:g.length?g.reduce((x,b)=>x+b,0)/g.length:0,refund:a.refund,ctrl:a.ctrl,ctrlT:a.ctrlT,ctrlU:a.ctrlU,dodge:a.dodge,immune:a.immune,resist:a.resist,brk:a.brk,petN:a.petN,petMax:a.petMax,cv:a.cv,sk:Object.values(a._c.reduce((o,q)=>{const k=o[q.name]=o[q.name]||{name:q.name,L:[]};k.L.push(q);return o},{})),taunt:a.taunt,kills:a.kills,downs:a.downs,life:T-a.lost-(a.dead==null?0:T-a.dead),alive:a.dead==null?1:0,sec:a.sec}})}}})();
