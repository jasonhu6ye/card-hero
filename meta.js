// 养成存档：只存在这台设备的浏览器里。出战和养成的都是英雄卡片
// 刚换的存档要是打不开（上次启动没走完），自动换回之前那份
try{const L=localStorage,t=L.ch_try;if(t=='1')L.ch_try='2';else if(t=='2'){const o=JSON.parse(L.ch_undo||'{}');for(const k of['ch_meta','ch_run','ch_deep'])o[k]?L[k]=o[k]:L.removeItem(k);L.removeItem('ch_try')}}catch{}
const Meta=(()=>{
const day=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
const one=()=>({lv:1,bt:0,con:0,dup:0,tal:[0,0,0],t2:{s:0,l:0,u:0}});
// 旧存档：以前用重复卡做的突破保留，同样的次数直接换成命座
// 已下架的英雄和武器：从存档里清掉，花掉的材料全退，每张英雄卡退 10 张英雄令、每把武器退 10 张武器令
const drop=m=>{let n=0;for(const id in m.own)if(!HERO[id]){const o=m.own[id],l=(o.lv||1)-1,k=l*(l+1)/2,t=o.t2||{s:0,l:0,u:0};m.gold+=100*k;m.book+=20*k;for(let i=0;i<(o.bt||0);i++){m.gold+=BT_COST[i][0];m.stone+=BT_COST[i][1]}let e=t.u?ULT_COST:0;(o.tal||[]).forEach((v,i)=>{if(v)e+=TAL_COST[i]});for(const b of['s','l'])for(let i=0;i<t[b];i++)e+=TAL2_COST[i];m.emblem.mag=(m.emblem.mag||0)+e;const c=1+(o.con||0)+(o.dup||0);m.ticket+=10*c;n+=c;delete m.own[id]}
 for(const w in m.wpn)if(!WPN[w]){const q=m.wpn[w];for(let l=1;l<q.lv;l++)m.iron+=Math.ceil(l/6);m.wt+=10*(1+q.ref);n++;delete m.wpn[w];for(const o of Object.values(m.own))if(o.wp==w)delete o.wp}
 const ok=L=>L.filter(h=>HERO[h]);m.team=ok(m.team);if(!m.team.length){m.own.amu=m.own.amu||one();m.team=['amu']}const g=m.dojo;if(g){if(g.team&&!(g.team=ok(g.team)).length)g.team=[...m.team];if(g.duel){g.duel.team=g.duel.team.map(ok);if(g.duel.team.some(L=>!L.length))delete g.duel}}m.pX=m.pX||0;if(n)m.refund=1;return m};
const norm=m=>{drop(m);for(const o of Object.values(m.own)){if(o.con==null){o.con=Math.min(6,o.bt+o.dup);o.dup=0}if(!o.t2)o.t2={s:0,l:0,u:0};o.lv=Math.min(90,o.lv)}if(m.wv!=2){for(const q of Object.values(m.wpn||{}))q.lv=Math.min(90,1+Math.round((q.lv-1)*89/19));m.wv=2}return m};
const fresh=()=>({v:2,gold:600,book:120,crystal:0,stone:0,ticket:10,emblem:{},own:{amu:one(),laowang:one(),doudou:one()},team:['amu','laowang','doudou'],ch:1,sel:1,last:Date.now()-2*36e5,day:day(),runs:0,gear:{},bag:{},tal:{},pA:0,pS:0,pX:0,wpn:{},wv:2,wt:10,iron:0,pW:0,drawn:0,auto:1});
let m=fresh();try{const s=JSON.parse(localStorage.ch_meta||'null');if(s&&s.v==2)m=norm({...m,wv:0,...s})}catch{}
// 训练场配装：开练时临时换掉上场英雄的等级、天赋、命座和武器，结束后换回来；期间存档写的仍是真实数据
let trial=null;/* 退还只算一次 */setTimeout(()=>m.refund&&save(),0);
const save=()=>{try{localStorage.ch_meta=JSON.stringify(trial&&trial.m==m?{...m,own:trial.own,wpn:trial.wpn,gear:trial.gear,tal:trial.tal}:m)}catch{}};
function endTrial(){if(trial){for(const k of['own','wpn','gear','tal'])trial.m[k]=trial[k];trial=null}}
// 英雄对战：两边各一份英雄和武器数据，view 切换；装备和指挥官天赋都不算
function setDuel(L){endTrial();const v=L.map(b=>{setTrial(b);const q={own:m.own,wpn:m.wpn};endTrial();return q});trial={m,own:m.own,wpn:m.wpn,gear:m.gear,tal:m.tal,v};m.gear={};m.tal={};view(0)}
const view=i=>{if(trial&&trial.v){m.own=trial.v[i].own;m.wpn=trial.v[i].wpn}};
// b 是每名英雄的配装，e 是装备和指挥官天赋怎么算
function setTrial(b,e){endTrial();if(!b)return;trial={m,own:m.own,wpn:m.wpn,gear:m.gear,tal:m.tal};if(e){if(e.gear!='mine')m.gear=e.gear=='max'?Gym.fullGear(e.gp):{};if(e.cmd!='mine')m.tal=e.cmd=='max'?Gym.fullCmd():{}}m.own={...m.own};m.wpn={...m.wpn};for(const id in b){const q=b[id],o=JSON.parse(JSON.stringify(m.own[id]||one()));if(q.lv){o.lv=q.lv;o.bt=Math.max(0,Math.min(5,Math.ceil((q.lv-20)/14)))}if(q.tal=='0'){o.tal=[0,0,0];o.t2={s:0,l:0,u:0}}else if(q.tal=='a'||q.tal=='b'){o.tal=[1,q.tal,1];o.t2={s:3,l:3,u:1}}if(q.con)o.cons=q.con;if(q.wp>=0&&q.wp!=null&&wUse(id)){delete o.wp;if(q.wp>0){const w=wList(id).find(w=>WPN[w].h)||wList(id)[0];m.wpn[w]={lv:q.wp,ref:q.ref??0};o.wp=w}}else if(q.ref!=null&&o.wp&&m.wpn[o.wp])m.wpn[o.wp]={...m.wpn[o.wp],ref:q.ref};m.own[id]=o}}
const tick=()=>{if(m.day!=day()){m.day=day();m.runs=0;m.ticket+=2;m.wt++;save();return true}};tick();
const T=k=>m.tal[k]||0,cap=id=>20+14*m.own[id].bt,slots=()=>3;
const gearV=k=>{const g=m.gear[k];return g?GEAR[k].v[g.tier]*(1+(g.plus||0)*.1):0};
const grow=o=>(1+.05*(o.lv-1))*(1+.2*o.bt);
// 英雄召来的帮手跟着上阵英雄的平均成长走
const troop=()=>m.team.reduce((a,t)=>a+grow(m.own[t]),0)/m.team.length;
// 武器：属性随等级和精炼长，效果随等级解锁，都不改变攻击方式
const wAttr=w=>{const q=m.wpn[w]||{lv:1,ref:0},k=(1+WGROW*(q.lv-1))*(1+WREFV*q.ref),o={};for(const e in WPN[w].base)o[e]=WPN[w].base[e]*k;return o};
const wfx=w=>{const q=w&&m.wpn[w];return q?[{t:'',a:[{k:'P',o:wAttr(w)}]},...WPN[w].p1,...(q.lv>=W2LV?WPN[w].p2:[]),...(q.lv>=W3LV&&WPN[w].p3||[])]:[]};
const wUse=id=>GI0(HERO[id].g)<3,wList=id=>wUse(id)?Object.keys(WPN).filter(w=>WPN[w].h?WPN[w].h==id:WPN[w].r==HERO[id].role):[];
const wearer=w=>Object.keys(m.own).find(id=>m.own[id].wp==w);
const equip=(id,w)=>{if(!m.own[id]||!m.wpn[w]||!wList(id).includes(w))return false;const x=wearer(w);if(x)delete m.own[x].wp;if(x!=id)m.own[id].wp=w;save();return true};
const wCost=w=>Math.ceil(m.wpn[w].lv/6),canWLv=w=>!!m.wpn[w]&&m.wpn[w].lv<WCAP&&m.iron>=wCost(w),wUp=(w,n=1)=>{let k=0;while(k<n&&canWLv(w)){m.iron-=wCost(w);m.wpn[w].lv++;k++}if(k)save();return k};
const canWpn=id=>{const o=m.own[id];if(!o)return false;return o.wp?canWLv(o.wp):wList(id).some(w=>m.wpn[w]&&!wearer(w))};
// 已点亮的天赋、命座和武器效果
// cons 是训练场自定义的六层开关
const conOn=(id,i)=>{const o=m.own[id];return!!o&&!HERO[id].proto&&(o.cons?!!o.cons[i]:i<o.con)};
const fx=id=>{const o=m.own[id],q=TREE[id];if(!o)return[];return[...q.self.slice(0,o.t2.s),...q.lead.slice(0,o.t2.l),...(o.t2.u?[q.ult]:[]),...q.con.filter((_,i)=>conOn(id,i))].flatMap(x=>x.fx).concat(wfx(o.wp))};
const own=id=>{const L=fx(id).filter(q=>!q.t).flatMap(q=>q.a);return Abyss.R?L.concat(Abyss.extra(id)):L};
function stats(t){const p={};if(D[t].hero)for(const e of own(t))if(e.k=='P')for(const k in e.o)p[k]=(p[k]||0)+e.o[k];const P=k=>p[k]||0;const d=D[t],g=d.hero?grow(m.own[t]||one()):troop();return{mul:g,hp:Math.round(d.hp*(1+P('hp'))*g*(1+gearV('helm')/100)*(1+T('g1')*.02)),atk:Math.round(d.atk*(1+P('atk'))*g*(1+gearV('weapon')/100)*(1+T('w1')*.02)),rate:(1+P('rate'))*(1+gearV('boot')/100)*(1+T('w2b')*.02),ar:d.ar+gearV('mail')+T('g2a')*4+P('ar'),mr:(d.mr||0)+P('mr'),spd:P('spd'),rng:P('rng'),ls:P('ls'),dr:P('dr'),load:P('load'),pel:P('pel'),cdmg:(d.cdmg||2)+P('cdmg')+(d.hero&&m.own[t]?HCRIT.bt[1]*m.own[t].bt:0),crit:d.crit+(d.hero&&m.own[t]?HCRIT.bt[0]*m.own[t].bt:0)+P('crit')+T('w2a')*.02,heal:d.heal?d.heal*g*(1+T('g2b')*.05):0}}
const power=t=>{const d=D[t],s=stats(t),o=m.own[t]||one();return Math.round(Math.sqrt(s.hp*(1+(s.ar+s.mr)/200)*s.atk*s.rate/(d.pcd||d.cd)*(d.rng?2:1)*(1+Math.min(1,s.crit)*(s.cdmg-1)))/8*(1+.04*(o.tal.filter(Boolean).length+o.t2.s+o.t2.l+2*o.t2.u)+.06*o.con+(o.wp?.04:0)))},total=()=>m.team.reduce((a,t)=>a+power(t),0);
const cost=id=>{const l=m.own[id].lv;return{gold:100*l,book:20*l}};
const canLv=id=>{const o=m.own[id];if(!o||o.lv>=cap(id))return false;const c=cost(id);return m.gold>=c.gold&&m.book>=c.book};
const levelUp=(id,n=1)=>{let k=0;while(k<n&&canLv(id)){const c=cost(id);m.gold-=c.gold;m.book-=c.book;m.own[id].lv++;k++}if(k)save();return k};
// 突破：到等级上限后花金币和强化石；命座：用重复的英雄卡点亮
const canBt=id=>{const o=m.own[id];return!!o&&o.bt<5&&o.lv>=cap(id)&&m.gold>=BT_COST[o.bt][0]&&m.stone>=BT_COST[o.bt][1]},breakUp=id=>{if(!canBt(id))return false;const o=m.own[id],[g,s]=BT_COST[o.bt];m.gold-=g;m.stone-=s;o.bt++;save();return true};
const canCon=id=>{const o=m.own[id];return!!o&&o.dup>0&&o.con<6},conUp=id=>{if(!canCon(id))return false;m.own[id].dup--;m.own[id].con++;save();return true};
const emb=r=>m.emblem[r]||0;
// 英雄天赋：layer 0/1/2，第 2 层存 'a' 或 'b'
const talSt=(id,l,side)=>{const o=m.own[id];if(!o)return'lock';if(l==1&&o.tal[1])return o.tal[1]==side?'on':'swap';if(o.tal[l])return'on';if(l&&!o.tal[l-1])return'lock';return emb(HERO[id].role)>=TAL_COST[l]?'ok':'poor'};
const talUp=(id,l,side)=>{const s=talSt(id,l,side),o=m.own[id];if(s=='swap')o.tal[1]=side;else if(s=='ok'){m.emblem[HERO[id].role]-=TAL_COST[l];o.tal[l]=l==1?side:1}else return false;save();return true};
// 自身 s、带队 l 两棵树各三层；终极 u 要三棵树都点到第 2 层
const t2St=(id,b,l)=>{const o=m.own[id];if(!o)return'lock';if(b=='u'?o.t2.u:o.t2[b]>l)return'on';if(b=='u'?!(o.tal[1]&&o.t2.s>1&&o.t2.l>1):o.t2[b]<l)return'lock';return emb(HERO[id].role)>=(b=='u'?ULT_COST:TAL2_COST[l])?'ok':'poor'};
const t2Up=(id,b,l)=>{if(t2St(id,b,l)!='ok')return false;m.emblem[HERO[id].role]-=b=='u'?ULT_COST:TAL2_COST[l];b=='u'?m.own[id].t2.u=1:m.own[id].t2[b]++;save();return true};
const canTal=id=>[0,1,2].some(l=>talSt(id,l,'a')=='ok'||t2St(id,'s',l)=='ok'||t2St(id,'l',l)=='ok')||t2St(id,'u',0)=='ok';
const idle=()=>{const h=Math.max(0,Math.min(12,(Date.now()-m.last)/36e5));return{h,gold:Math.floor(600*m.ch*h),book:Math.floor(120*m.ch*h)}};
const claim=()=>{const r=idle();m.gold+=r.gold;m.book+=r.book;m.last=Date.now();m.clm=1;save();return r};
// 抽卡：S 级还没有英雄时，它的概率并给 A 级，S 级保底也不计数
const poolS=()=>HEROES.some(h=>HERO[h].g=='S'),rates=()=>poolS()?RATE:{SS:0,S:0,A:RATE.A+RATE.S,B:RATE.B,C:RATE.C};
function draw(){if(m.ticket<1)return null;m.ticket--;m.drawn++;m.pA++;const S=poolS();if(S)m.pS++;m.pX++;const q=rates();let r=Math.random()*100,g='C';for(const k of['SS','S','A','B','C']){if(r<q[k]){g=k;break}r-=q[k]}if(m.pX>=PITY.SS)g='SS';else if(S&&m.pS>=50&&g!='SS')g='S';else if(m.pA>=10&&GI0(g)>2)g='A';if(GI0(g)<3)m.pA=0;if(g=='S')m.pS=0;if(g=='SS')m.pX=0;
 const L=HEROES.filter(h=>HERO[h].g==g),id=L[Math.random()*L.length|0],o=m.own[id],r2={id,isNew:!o};if(!o){m.own[id]=one();if(m.team.length<slots())m.team.push(id)}else if(o.con+o.dup>=6){m.ticket++;r2.back=1}else o.dup++;save();return r2}
// 武器池：S 级武器还没有时，它的概率并给 A 级；30 次必出专属武器
const wS=()=>Object.values(WPN).some(w=>w.g=='S'),wRates=()=>wS()?WRATE:{SS:0,S:0,A:WRATE.A+WRATE.S,B:WRATE.B,N:WRATE.N};
function drawW(){if(m.wt<1)return null;m.wt--;m.pW++;const q=wRates();let r=Math.random()*100,g='N';for(const k of['SS','S','A','B','N']){if(r<q[k]){g=k;break}r-=q[k]}if(m.pW>=30&&GI0(g)>2)g='A';if(GI0(g)<3)m.pW=0;let out;if(g=='N'){m.iron+=10;out={g,iron:10}}else{const L=Object.keys(WPN).filter(w=>WPN[w].g==g),w=L[Math.random()*L.length|0],o=m.wpn[w];out={g,w,isNew:!o};if(!o)m.wpn[w]={lv:1,ref:0};else if(o.ref<WREF)out.ref=++o.ref;else m.iron+=out.iron=g=='B'?10:40}save();return out}
function addGear(tier){const k=Object.keys(GEAR)[Math.random()*4|0];if(!m.gear[k])m.gear[k]={tier,plus:0};else if(tier>m.gear[k].tier){bag(k,m.gear[k].tier,1);m.gear[k].tier=tier}else bag(k,tier,1);return GEAR[k].n}
const bag=(k,t,n)=>{(m.bag[k]=m.bag[k]||[0,0,0,0,0])[t]+=n},bagN=(k,t)=>(m.bag[k]||[])[t]||0;
// 合成：身上那件也算材料
const mergeTier=k=>{const g=m.gear[k];for(let t=0;t<4;t++)if(bagN(k,t)+(g&&g.tier==t?1:0)>=3)return t;return -1};
const merge=k=>{const t=mergeTier(k);if(t<0)return false;const g=m.gear[k];if(g.tier==t){bag(k,t,-2);g.tier=t+1}else{bag(k,t,-3);if(t+1>g.tier){bag(k,g.tier,1);g.tier=t+1}else bag(k,t+1,1)}save();return t+1};
const canForge=k=>{const g=m.gear[k];return!!g&&g.plus<10&&m.stone>=g.plus+1},forge=k=>{if(!canForge(k))return false;m.stone-=++m.gear[k].plus;save();return true};
function talState(k){const t=TALENT[k],p=k[0],lv=T(k);if(lv>=t.m)return'max';if(t.t==2&&T(p+1)<3)return'lock';if(t.t==3&&T(p+'2a')<3&&T(p+'2b')<3)return'lock';if(t.t==4&&T(p+3)<3)return'lock';if(t.t==5&&!T(p+'4a')&&!T(p+'4b'))return'lock';if(t.or&&T(t.or))return'swap';return m.crystal>=COSTS[t.t]?'ok':'poor'}
const learn=k=>{const s=talState(k),t=TALENT[k];if(s=='swap'){m.tal[t.or]=0;m.tal[k]=1}else if(s=='ok'){m.crystal-=COSTS[t.t];m.tal[k]=T(k)+1}else return false;save();return true};
const toggle=t=>{const i=m.team.indexOf(t);if(i>=0){if(m.team.length<2)return'至少留一名英雄上阵';m.team.splice(i,1)}else if(m.team.length>=slots()){if(slots()>1)return`最多上阵 ${slots()} 名，先换下一名`;m.team=[t]}else m.team.push(t);save();return''};
// 出征结算：cleared 过了几关，hd 其中困难门几扇
function settle(r){const n=r.cleared,out=[],s=n*(n+1)/2,g=Math.round(100*r.ch*s+r.gold),b=20*r.ch*s;m.gold+=g;m.book+=b;out.push(['gold',g]);if(b)out.push(['book',b]);
 if(n&&m.runs<2){const em=(n-r.hd)*6+r.hd*14+(r.dragon?40:0),roles=m.team.map(t=>HERO[t].role),got={};for(let i=0;i<em;i++){const k=Math.random()<.6?roles[Math.random()*roles.length|0]:Object.keys(ROLE)[Math.random()*6|0];m.emblem[k]=emb(k)+1;got[k]=(got[k]||0)+1}
  const st=(n-r.hd)*2+r.hd*5+n*(r.stone||0),c=n+(r.won?(r.dragon?11:3):0),gears=[];for(let i=0;i<n-r.hd;i++)if(Math.random()<.3)gears.push(addGear(0));for(let i=0;i<r.hd;i++){const q=Math.random();gears.push(addGear(q<.6?0:q<.9?1:2))}if(r.dragon)gears.push(addGear(2));const ir=(n-r.hd)*3+r.hd*6+(r.dragon?20:0);m.iron+=ir;m.runs++;m.crystal+=c;m.stone+=st;out.push(['crystal',c],['stone',st],['emblem',em],['iron',ir]);if(gears.length)out.push(['gear',gears.length])}
 let tk=0,wk=0;if(r.won){tk=1;wk=1;if(r.ch==m.ch&&!m.done){tk+=5;wk+=3;if(m.ch<10){m.ch++;m.sel=m.ch}else m.done=1}}m.ticket+=tk;m.wt+=wk;if(tk)out.push(['ticket',tk],['wt',wk]);save();return out}
// 礼物：每份存档领一次；没有就送英雄，有了就加一张命座卡，满命折成英雄令
const GIFT='baojian',gift=()=>{if(m.gift)return null;m.gift=1;const o=m.own[GIFT],r={id:GIFT,isNew:!o};if(!o){m.own[GIFT]=one();if(m.team.length<slots())m.team.push(GIFT)}else if(o.con+o.dup>=6){m.ticket+=10;r.back=1}else o.dup++;save();return r};
return{gift,conOn,setTrial,setDuel,view,wAttr,wfx,wUse,wList,wearer,equip,wCost,canWLv,wUp,canWpn,wS,wRates,drawW,get m(){return m},set m(v){m=norm({...fresh(),wv:v.wv||0,...v});save()},fresh,save,tick,T,cap,slots,stats,grow,troop,power,total,cost,canLv,levelUp,canBt,breakUp,canCon,conUp,fx,own,t2St,t2Up,emb,talSt,talUp,canTal,idle,claim,rates,poolS,draw,gearV,mergeTier,merge,canForge,forge,bagN,talState,learn,toggle,settle,addGear}})();
