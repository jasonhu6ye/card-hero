// 无限深渊：强化、套装、每周主题、奖励和纪录。战斗里的钩子由 game.js 调用
const Abyss=(()=>{
const TIER=[{n:'C',c:'#7f8798',l:'#c3c9d6'},{n:'B',c:'#3f86d2',l:'#9fd0ff'},{n:'A',c:'#8b51c4',l:'#d9b0ff'},{n:'S',c:'#dd9320',l:'#ffe58a'},{n:'魔契',c:'#a8203f',l:'#ff9db0'}];
// 每一段层数的品质概率
const ODDS=[[60,30,9,1],[40,38,18,4],[22,40,29,9],[10,35,38,17]],UP=1.15,EVERY=3,PACTF=12;
// 流派：名字、颜色、3 件、5 件、7 件
const TAG={crit:['暴击','#ff9d2e','暴击率 +10%，暴击伤害 +50%','每次暴击，全队攻速 +2%，持续 4 秒，最多 +30%','暴击率超过 100% 的部分，按 2 倍变成暴击伤害'],ward:['护盾','#8fd8ff','每层开打时，全队获得 25% 生命的护盾','有护盾时伤害 +25%','护盾破掉时无敌 1 秒，每人每 12 秒一次'],fire:['火焰','#ff6a3a','持续伤害翻倍','持续伤害可以暴击','燃烧的敌人倒下时，点燃最近的 3 个敌人'],pet:['召唤','#b6f05a','召唤物再强 80%','召唤物倒下时炸开，造成主人 3 倍攻击的伤害','召唤物继承主人一半的暴击率，炮台上限 +2'],mend:['治疗','#7ef06a','每秒回复 1.5% 生命','生命高于 80% 的英雄伤害 +25%','每层第一名要倒下的英雄不会倒下，立刻回到 50% 生命'],cast:['技能','#c79bff','技能效果 +40%','放技能后 4 秒内伤害 +25%','每放 4 次技能，下一次效果翻倍']};
const STEP=[3,5,7];
const THEME=[{n:'烈焰周',tag:['fire','cast'],d:'敌人生命 +20%',hp:1.2},{n:'铁壁周',tag:['ward','mend'],d:'敌人攻击 +20%',atk:1.2},{n:'狂风周',tag:['crit','pet'],d:'敌人移速 +25%',spd:1.25}];
const p=v=>v+'%';
const BOON=BOONS.B,ROM=['','1','2','3'],MAXR=3,CAP=10,PACT=2,SKIP=5;
const xOf=id=>{const m=id.match(/^x_([a-z]+)(?:_(\d))?$/);return m&&BOONS.X[m[1]]&&BOONS.X[m[1]][+m[2]||0]?{h:m[1],r:BOONS.X[m[1]][+m[2]||0]}:null},xid=(h,i)=>'x_'+h+(i?'_'+i:'');
const info=id=>{if(id.startsWith('x_')){const x=xOf(id);return{n:x.r[0],q:3,g:['cast'],hero:x.h,fx:x.r[1],max:1,type:'专属'}}return BOON[id]};
const text=(id,q,r)=>{const b=info(id);return b.hero?`${HERO[b.hero].n}专属：${EFX.text(b.fx)}`:BOONS.text(id,q,Math.min(MAXR,r||Math.max(1,rank(id))))};
// ---------- 当前这一局 ----------
let R=null,C={},sum={},ex={},trig={},heal=0,busy=0,T0={},ck=[0,0],pc=0,dice=0,wolves=0,saved=0,castN=0,cur='';
// 强化自己打出的伤害记在它名下；里层的钩子不能改掉外层正在记的那个
const keep=f=>(...a)=>{const c=cur;try{return f(...a)}finally{cur=c}},tally=n=>{if(cur&&R){const d=R.dmg=R.dmg||{};d[cur]=(d[cur]||0)+n}};
const has=k=>{const n=R?C[k]||0:0;if(n&&busy)cur=k;return n},rank=k=>Math.min(MAXR,has(k)),val=k=>{const b=BOON[k];return b.v[Math.max(0,rank(k)-1)]},pv=k=>val(k)/100,week=()=>Math.floor((Date.now()/864e5+3)/7),theme=w=>THEME[(w??week())%THEME.length];
const tags=()=>{const t={};if(R)for(const b of R.b)for(const g of info(b.id).g)t[g]=(t[g]||0)+1;return t},set=(k,n=3)=>R?R._t[k]>=n:false,S=k=>sum[k]||0;
const plus=o=>{for(const k in o)sum[k]=(sum[k]||0)+o[k]};
const CURSE={glass:{atk:.6,hp:-.3},mad:{rate:.4},heavy:{dr:.25,rate:-.2},bet:{cdmg:1,crit:-.1},rush:{cdr:.3,skl:-.2},slowc:{skl:.8,cdr:-.3},rite:{atk:.45},noheal:{heal:-.6},rage:{atk:.4},giant:{hp:.8,spd:-.3,rate:-.1},bare:{atk:.45},icy:{rate:-.12},hound:{pet:1.5,hatk:-.15},pyre:{dot:1.5},trade:{ls:.2}};
// ---------- 强化槽：每种强化占一格，再拿到同一种就升阶；魔契单独放 ----------
const isP=b=>b.q==4,slots=()=>R.b.filter(b=>!isP(b)),pacts=()=>R.b.filter(isP),full=()=>slots().length>=CAP,mine=id=>R.b.find(b=>b.id==id),capR=id=>{const i=info(id);return i.a?MAXR:i.max||1};
// 旧存档里同一种会有好几份，合成一格；超过 10 格的保留到这局结束
function pack(R){const L=[];for(const b of R.b){if(!b.id.startsWith('x_')&&!BOON[b.id])continue;const o=L.find(q=>q.id==b.id);if(o){o.r=Math.min(capR(b.id),o.r+(b.r||1));o.q=Math.max(o.q,b.q)}else L.push({id:b.id,q:b.q,r:b.r||1})}R.b=L}
// 拿到之后会变成什么
const after=b=>{const o=mine(b.id);return o?{id:b.id,q:Math.max(o.q,b.q),r:Math.min(capR(b.id),o.r+1)}:{id:b.id,q:b.q,r:1}},need=b=>!mine(b.id)&&!isP(b)&&full();
function bind(r){R=r||null;if(R){pack(R);R.ban=R.ban||[];R.bn=R.bn??2}C={};sum={};ex={};trig={};saved=0;if(!R)return;dice=Math.random()-.1;for(const b of R.b){C[b.id]=b.r;const i=info(b.id);if(i.a)plus({[i.k]:BOONS.av(i,b.q,b.r)/100});if(CURSE[b.id])plus(CURSE[b.id])}
 if(has('dice'))plus({atk:dice});Object.defineProperty(R,'_t',{value:tags(),configurable:true,enumerable:false});if(set('crit'))plus({crit:.1,cdmg:.5});if(set('mend'))plus({regen:.015});
 // 触发类强化和专属：解析成和天赋一样的效果，开打时挂到英雄身上
 for(const h of R.team){const P=[],Q=[];for(const id in C){const i=info(id);if(!i.fx||i.hero&&i.hero!=h||i.role&&HERO[h].role!=i.role)continue;for(const e of EFX.parse(i.hero?i.fx:BOONS.scale(i.fx,rank(id))))e.t?Q.push(e):P.push(...e.a)}if(set('cast',5))Q.push(...EFX.parse('c>buf:a25@4'));ex[h]=P;trig[h]=Q}}
const all=[];
// 给 Meta.own 追加的效果；属性类（P）由 unit0 直接加
function extra(id){if(!R)return all;const o=(ex[id]||[]).filter(e=>e.k!='P');if(has('echo'))o.push({k:'E',v:val('echo')});if(has('sand'))o.push({k:'K',v:val('sand')});const s=(set('cast')?40:0)+S('skl')*100;if(s)o.push({k:'S',v:s});if(set('pet',7)&&id=='faming')o.push({k:'X',v:2});return o}
const fx=id=>R?trig[id]||all:all,own=id=>{const p={};if(R)for(const e of ex[id]||[])if(e.k=='P')for(const k in e.o)p[k]=(p[k]||0)+e.o[k];return p};
const cdK=()=>R?Math.max(.45,1-S('cdr')):1,castK=()=>{if(!R)return 1;return set('cast',7)&&castN%5==4?2:1},casted=()=>{castN++},shK=()=>!R?1:has('bare')?0:1+S('shd');
const fk=f=>UP**(f-1);
const foe=()=>{const t=theme(R.w),k=fk(R.f);return{hp:k*(t.hp||1)*(has('cut')?1.15:1),atk:k*(t.atk||1)*(has('rage')?1.2:1),spd:(t.spd||1)*(has('icy')?.7:1)}};
const LIST=[[['bone',8]],[['bone',9],['bbow',3]],[['brute',2],['bone',8]],[['bbow',6],['wisp',2]],[['fking',1],['bone',9]],[['brute',4],['wisp',3]],[['bone',22]],[['fking',2],['bbow',5]],[['bking',1],['brute',3]]],BOSS=['bking','toad','rider','spider','pharaoh','dragon','treant','thunder','magma','moonw','kraken','dragon','mecha','eye','voidk'],lord=f=>BOSS[(f/10-1)%BOSS.length];
// 前 10 层是骸骨，之后每 10 层换一批怪物和精英
const foes=f=>{const L=f%10?LIST[(f-1)%10]:lord(f)=='dragon'?[['dragon',1]]:[[lord(f),1],['bone',6]],dd=Math.floor((f-1)/10);return dd?Mob.swap(L,2+(dd-1)%9,f):L},bossHp=f=>f%10?1:D[lord(f)].king?1.1:2;
const fresh=team=>({f:1,b:[],re:2,bn:2,ban:[],dry:0,hp:{},w:week(),team:[...team],tot:{},t:0});
// ---------- 三选一 ----------
const ok=(id,team=R.team)=>{const b=BOON[id];return!(R.ban||[]).includes(id)&&rank(id)<capR(id)&&(b.q!=4||pacts().length<PACT)&&(!b.role||team.some(h=>HERO[h].role==b.role))};
function one(used,q,T){for(;q>=0;q--){const L=[];for(const id in BOON){const b=BOON[id];if(used.has(id)||b.q==4||(b.a?q>2:b.q!=q)||!ok(id)&&!(b.a&&mine(id)&&mine(id).q<q&&!(R.ban||[]).includes(id)))continue;L.push([id,(b.a?1:1.5)*(b.g.some(g=>T.includes(g))?2:1)*(mine(id)?full()?3:b.a?1:1.4:1)])}
 if(q==3)for(const h of R.team){const X=BOONS.X[h];if(X.filter((_,i)=>has(xid(h,i))).length<2)X.forEach((_,i)=>{const id=xid(h,i);if(!used.has(id)&&!has(id)&&!(R.ban||[]).includes(id))L.push([id,2.5/Math.sqrt(X.length)])})}
 if(!L.length)continue;let s=L.reduce((a,b)=>a+b[1],0)*Math.random(),i=0;while((s-=L[i][1])>0&&i<L.length-1)i++;return{id:L[i][0],q:info(L[i][0]).a?Math.min(q,2):q}}return null}
// 对路：有本队职业的强化、专属，或已经拿过的标签
const fit=b=>{const i=info(b.id);return i.hero||i.role||i.g.some(g=>R._t[g])};
function roll(min=0,n=3,keep=[]){const f=R.f,o=ODDS[Math.min(3,Math.floor(f/10))],T=theme(R.w).tag;let out=[];for(let z=0;z<8;z++){out=[...keep];const used=new Set(out.map(b=>b.id));while(out.length<n){let r=Math.random()*100,q=0;while(q<3&&r>=o[q])r-=o[q++];q=Math.max(q,min,!out.length&&(R.dry||0)>=3?2:0);const b=one(used,q,T);if(!b)break;used.add(b.id);out.push(b)}if(out.some(fit))break}
 if(!keep.length){R.dry=out.some(b=>b.q>=2)?0:(R.dry||0)+1;const D=Object.keys(BOON).filter(k=>BOON[k].q==4&&ok(k));if(f>PACTF&&D.length&&Math.random()<.25)out.push({id:D[Math.random()*D.length|0],q:4})}return out}
// d 是满槽时换掉的那一格
const take=(b,d)=>{const n={...R._t},a=after(b),o=mine(b.id),L=R.log=R.log||[];L.push({f:R.f-1,id:b.id,q:a.q,r:a.r,k:o?1:d?2:0,d:d||''});if(o)Object.assign(o,a);else if(d)R.b[R.b.findIndex(q=>q.id==d)]=a;else R.b.push(a);bind(R);return Object.keys(TAG).flatMap(k=>STEP.filter(v=>R._t[k]>=v&&!(n[k]>=v)).map(v=>TAG[k][0]+' '+v+' 件'))};
// 换掉之后，哪些套装会断
const lose=(d,b)=>{const T={...R._t},A={...T};for(const g of info(d).g)A[g]--;for(const g of info(b.id).g)A[g]=(A[g]||0)+1;return Object.keys(TAG).flatMap(k=>STEP.filter(v=>(T[k]||0)>=v&&!(A[k]>=v)).map(v=>TAG[k][0]+' '+v+' 件'))};
// 当前总加成：名字、数值、上限说明
const NAME={atk:'攻击',rate:'攻速',crit:'暴击率',cdmg:'暴击伤害',spd:'移速',hp:'生命',res:'护甲和魔抗',dr:'受到伤害减少',shd:'得到的护盾',regen:'每秒回复',ls:'吸血',heal:'治疗效果',skl:'技能效果',cdr:'技能冷却缩短',dot:'持续伤害',pet:'召唤物',hatk:'英雄攻击'},TOP={cdr:'最多 55%',dr:'和其他减伤合计最多 80%'};
const total=()=>{const s={...sum};if(set('cast'))s.skl=(s.skl||0)+.4;if(set('fire'))s.dot=(s.dot||0)+1;return Object.keys(NAME).filter(k=>Math.abs(s[k]||0)>.0005).map(k=>[NAME[k],(s[k]>0?'+':'−')+(k=='res'?Math.abs(Math.round(s[k]*100)):+Math.abs(s[k]*100).toFixed(1)+'%'),TOP[k]||''])};
// 前面有什么：f 是现在要打的这一层。n 是连这一层在内还要打过几层
const ahead=f=>{const pk=Math.ceil(f/EVERY)*EVERY,bs=Math.ceil(f/10)*10,got=book().got;let pz=got+5;while(pz<f)pz+=5;return{pick:pk,n:pk-f+1,boss:bs,bn:bs-f+1,prize:pz,pact:f<=PACTF?PACTF:0}};
// 战斗顶部那一行小字
const soon=f=>{const a=ahead(f);return f==a.boss?f%EVERY?'打过首领，选 A 级以上强化':'打过首领，连选 2 个强化':(a.n==1?'打过这层就选强化':`再打过 ${a.n} 层选强化`)+(a.bn==2?'，下层首领':`，第 ${a.boss} 层首领`)};
const ban=id=>{(R.ban=R.ban||[]).push(id);R.bn=(R.bn??2)-1};
// ---------- 战斗钩子 ----------
const B=()=>CardHero.B,burning=u=>u.dots.some(d=>d.kind=='burn'),NOW=()=>CardHero.T,ours=()=>CardHero.U.filter(u=>!u.side&&u.hp>0&&u.d.hero),petOf=u=>u&&!u.d.hero&&u.own&&u.own.d.hero;
const every=(k,s,dt)=>{T0[k]=(T0[k]||0)+dt;if(T0[k]<s)return false;T0[k]-=s;return true};
// 全队定时效果。busy 保证强化打出的伤害不会再触发别的强化
function step(dt){if(!R)return;pc=0;for(const u of CardHero.U)if(!u.side&&u.hp>0&&petOf(u))pc++;const H=ours();if(!H.length)return;const N=B(),top=H.reduce((a,b)=>b.atk>a.atk?b:a);busy=1;try{
 if(has('sky')&&every('sky',3,dt)){const q=N.strong();if(q){N.beam({x:q.x,y:q.y-230},q,'#ffe27a');N.hit(top,q,val('sky'),{magic:1})}}
 if(has('ring')&&every('ring',2,dt))for(const u of H){const L=N.near(u,62);if(L.length)N.wave(u.x,u.y,62,'#dfe8f5');for(const q of L)N.hit(u,q,val('ring'))}
 if(has('meteor')&&every('meteor',8,dt)){const q=N.cluster(1);if(q){N.wave(q.x,q.y,85,'#ff7a1f');N.crack(q.x,q.y,60);for(const e of N.near(q,80)){N.hit(top,e,val('meteor'),{magic:1});if(e.hp>0)N.dot(top,e,.5,3,'burn')}}}
 if(has('cold')&&every('cold',12,dt))for(const q of N.foes())N.frz(q,val('cold'));
 if(has('hotsh')&&every('hotsh',1,dt))for(const u of H)if(u.sh>0)for(const q of N.near(u,58))N.hit(u,q,val('hotsh'),{magic:1})}finally{busy=0;cur=''}}
function tick(u,b,dt){if(!R)return;b.dr+=S('dr');b.regen+=S('regen');if(has('mad')&&u.hp>u.max*.2&&u.d.hero)b.regen-=.015;if(has('blade')&&heal)b.atk+=Math.min(pv('blade'),Math.floor(heal*10)*.02);if(has('long'))b.atk+=pv('long')*Math.min(5,Math.floor(NOW()/10));if(has('guard'))b.dr+=pv('guard')*Math.min(5,pc);if(has('trade')){b.arm-=1;b.mr-=u.mr}
 if(!u.d.hero)return;const h=u.hp/u.max;if(has('last')&&u.d.role=='war')b.atk+=pv('last')*10*(1-h);if(has('blood')&&h<.5){b.rate+=pv('blood');b.ls+=.15}if(has('wolves'))b.crit+=pv('wolves')*Math.min(6,pc);if(has('riposte')&&u.sh>0)b.cdmg+=pv('riposte');if(set('crit',5)&&ck[1]>NOW())b.rate+=.02*ck[0];if(set('crit',7)){const c=u.crit+b.crit-1;if(c>0)b.cdmg+=2*c}}
function open(L){heal=0;T0={};ck=[0,0];wolves=0;for(const u of L){let s=0;if(set('ward'))s+=.25;if(has('skin'))s+=pv('skin');if(s)B().shield(u,u.max*s,12,{});if(has('ready')&&u.d.hero){const k=1-pv('ready');u.sk*=k;if(u.sk2)u.sk2*=k}if(has('rite')&&u.d.hero)u.hp*=.75}if(has('pack')){const u=L.find(u=>u.d.hero),n=val('pack');if(u)for(let i=0;i<n;i++)B().summon('wolf',u.x+(i-(n-1)/2)*44,u.y-20,u,{})}}
// 伤害倍率
function mul(u,src,kind,plain,skl,cr){if(!R)return 1;const o=src.d.hero?src:src.own;if(!o||!o.d.hero)return 1;let m=1;const h=src.hp/src.max,t=NOW(),r=o.d.role,me=src==o;
 if(r=='war'&&u.d.big&&has('hunt'))m+=pv('hunt');if(r=='sin'&&u.hp<u.max/2&&has('back'))m+=pv('back');if(r=='arc'&&has('eagle'))m+=pv('eagle')*Math.min(1,Math.hypot(u.x-o.x,u.y-o.y)/260);if(r=='arc'&&me&&plain&&has('mark')){o.mk==u?o.mkn=(o.mkn||0)+1:(o.mk=u,o.mkn=0);m+=Math.min(pv('mark'),.03*o.mkn)}if(r=='mag'&&has('reson')&&(u.dots.length||u.frz>0||u.slow>0||u.B.spd<0))m+=pv('reson');
 if(has('iceb')&&u.frz>0)m+=pv('iceb');if(cr&&has('boil')&&burning(u))m+=pv('boil');if(skl&&has('toxic')&&u.dots.length)m+=pv('toxic');if(set('ward',5)&&src.sh>0)m+=.25;if(set('mend',5)&&h>.8)m+=.25;if(kind=='dot'&&set('fire',5)&&Math.random()<src.crit)m*=src.cdmg;
 if(has('noheal'))m*=1.5;if(has('rear')&&me)m*=h<.5?1.7:.9;if(has('pyre')&&plain)m*=.8;if(has('doom'))m*=t>10?2:.8;if(has('blitz'))m*=t<8?1.7:.8;return m}
const weak=src=>R&&has('ember2')&&burning(src)?1-pv('ember2'):1;
// 我方打中敌人之后
const raw=(a,q,d)=>{const m=a.atk*(1+a.B.atk);if(m>0)B().hit(a,q,d/m,{pierce:1,nc:1,flat:1})};
function hit(u,src,dmg,kind,cr,skl,plain){if(!R||busy||!src||src.side||!u.side)return;const o=src.d.hero?src:src.own;if(!o||!o.d.hero)return;busy=1;try{const N=B(),near=(r,x=u)=>N.near(x,r).filter(q=>q!=u),far=r=>near(r).sort((a,b)=>Math.hypot(a.x-u.x,a.y-u.y)-Math.hypot(b.x-u.x,b.y-u.y))[0],R1=Math.random;
 if(cr&&set('crit',5)){ck[0]=ck[1]>NOW()?Math.min(15,ck[0]+1):1;ck[1]=NOW()+4}
 if(src!=o&&petOf(src)&&kind!='dot'){if(has('fpack')&&u.hp>0)N.dot(o,u,val('fpack'),3,'burn');if(has('vpack')&&o.hp>0)N.heal(o,dmg*pv('vpack'),1)}
 if(skl&&kind!='dot'){if(has('split')){const q=far(130);if(q){N.beam(u,q,'#c79bff');raw(src,q,dmg*pv('split'))}}if(has('tide')&&o.d.role=='mag')for(const q of near(70).slice(0,6))raw(src,q,dmg*pv('tide'));if(has('steam')&&burning(u)&&!(u.stm>NOW())){u.stm=NOW()+1;N.wave(u.x,u.y,60,'#e8f6ff');for(const q of N.near(u,60))N.hit(o,q,val('steam'),{magic:1})}if(u.hp>0){if(has('burn'))N.dot(o,u,val('burn'),4,'burn');if(has('frost')){N.buff(u,{spd:-.3},2,'frost');if(R1()<pv('frost'))N.frz(u,1)}if(has('shock')&&R1()<pv('shock'))N.stun(u,1)}}
 if(plain&&src==o){if(has('bolt')&&R1()<.2){let a=u;for(const q of[u,...near(150)].slice(0,3)){if(a!=q)N.beam(a,q,'#ffe27a');a=q;if(q.hp>0)N.hit(o,q,val('bolt'),{magic:1})}}if(has('bounce')&&R1()<.2){const q=far(140);if(q){N.beam(u,q,'#dfe8f5');N.hit(o,q,val('bounce'))}}if(u.hp>0){if(has('ember')&&R1()<.25)N.dot(o,u,val('ember'),3,'burn');if(has('crackd')){u.crk=Math.min(pv('crackd'),(u.crk||0)+.02);N.buff(u,{vul:u.crk},6,'crackd')}if(has('combo')&&R1()<pv('combo'))N.hit(o,u,1);if(u.hp>0&&has('twin')&&o.d.role=='arc'&&(o.tw=(o.tw||0)+1)%4==0)N.hit(o,u,val('twin'))}}
 if(cr&&has('storm')&&!(o.stT>NOW())){o.stT=NOW()+.5;N.wave(u.x,u.y,60,'#ffe27a');for(const q of N.near(u,60))N.hit(o,q,val('storm'),{magic:1})}
 if(has('exec')&&u.hp>0&&u.hp<u.max*pv('exec')&&!u.d.big&&!u.d.obj)N.kill(o,u)}finally{busy=0;cur=''}}
function hurt(u,dmg){if(R&&has('wall')&&!u.side&&u.d.role=='tank'&&u.d.hero&&u.hp>0&&!has('bare')){const c=u.max*.3;if(u.sh<c){u.sh=Math.min(c,u.sh+dmg*pv('wall')*shK());u.shM=Math.max(u.shM||0,u.sh);u.shT=Math.max(u.shT,5)}}}
// 有人倒下：敌人、召唤物或自己的英雄
function kill(u,src){if(!R)return;const N=B();if(!u.side){if(petOf(u)){const o=u.own;if(o.hp>0&&has('offer'))CardHero.refund(o,val('offer'));if(set('pet',5)){const b0=busy;busy=1;N.wave(u.x,u.y,70,'#b6f05a');for(const q of N.near(u,70))N.hit(o,q,3);busy=b0}}else if(u.d.hero&&has('link'))for(const q of ours())if(q!=u){N.heal(q,q.max*.25);N.buff(q,{atk:pv('link')},10,'link')}return}
 const o=src&&!src.side?src.d.hero?src:src.own:null;if(o&&has('chain')&&o.d.role=='sin'){o.kc=(o.kcT>NOW()?Math.min(5,o.kc+1):1);o.kcT=NOW()+6;N.buff(o,{atk:pv('chain')*o.kc},6,'chain')}
 const d=u.dots.find(d=>d.kind=='burn'),s=d&&d.src;if(d&&s&&has('blaze')){N.wave(u.x,u.y,60,'#ff7a1f');N.later(.08,()=>{for(const q of N.near(u,60)){cur='blaze';N.hit(s,q,val('blaze'));cur='';if(q.hp>0)N.dot(s,q,.5,3,'burn')}})}if(d&&s&&set('fire',7))for(const q of N.near(u,150).filter(q=>q!=u).slice(0,3))N.dot(s,q,d.m,4,'burn');
 if(has('soul')&&wolves<4&&!u.d.big&&Math.random()<pv('soul')){const h=ours()[0];if(h){wolves++;N.later(.3,()=>N.summon('wolf',u.x,u.y,h,{}))}}}
function broke(u,n){if(!R||u.side||!n)return;const N=B();if(set('ward',7)&&!(u.wvT>NOW())){u.wvT=NOW()+12;u.inv=Math.max(u.inv,1)}if(has('shard')){N.wave(u.x,u.y,95,'#8fd8ff');const o=u.d.hero?u:u.own;if(o)for(const q of N.near(u,95))raw(o,q,n*val('shard'))}}
// 治疗 7 件：每层救回第一名要倒下的英雄
function save(u){if(!R||saved||!u.d.hero||!set('mend',7))return false;saved=1;u.hp=u.max*.5;u.inv=Math.max(u.inv,1);B().wave(u.x,u.y,70,'#7ef06a');return true}
const healK=by=>!R?1:Math.max(.1,1+S('heal')+(has('grace')&&by&&by.d.role=='sup'&&by.d.hero?pv('grace'):0));
function healed(by,q,n,over){if(!R)return;if(q.d.hero&&!q.side)heal+=n/q.max;const g=has('grace')&&by&&by.d.role=='sup'?.5:0,k=Math.max(g,has('bshield')?pv('bshield'):0);if(over>0&&k&&!has('bare')){const c=q.max*(g?.4:.3);if(q.sh<c){q.sh=Math.min(c,q.sh+over*k);q.shM=q.sh;q.shT=Math.max(q.shT,6)}}if(has('holy')&&by&&by!=q&&n>0&&by.d.hero&&!busy){const N=B(),t=N.closest(q);if(t){busy=1;try{N.beam(q,t,'#fff3b0');raw(by,t,n*pv('holy'))}finally{busy=0;cur=''}}}}
const pet=()=>!R?1:(1+(has('beast')?pv('beast'):0)+S('pet'))*(set('pet')?1.8:1),dotK=()=>R?S('dot')+(set('fire')?1:0):0,petCrit=o=>R&&set('pet',7)&&o?o.crit/2:0;
// ---------- 奖励和纪录 ----------
const book=()=>{const m=Meta.m,a=m.abyss=m.abyss||{best:0,heroes:{},teams:[],wk:0,got:0};if(a.wk!=week()){a.wk=week();a.got=0}return a};
const prize=f=>({gold:400*f,book:80*f,crystal:1+Math.floor(f/10),...(f%10?{}:{ticket:1}),...(f%20?{}:{wt:1})});
// n 是打过的层数
function settle(n){const m=Meta.m,a=book(),old=a.best,L={};a.best=Math.max(a.best,n);for(const h of R.team)a.heroes[h]=Math.max(a.heroes[h]||0,n);const key=[...R.team].sort().join(),x=a.teams.find(t=>[...t.t].sort().join()==key);if(n){if(!x)a.teams.push({t:[...R.team],n});else x.n=Math.max(x.n,n)}a.teams.sort((p,q)=>q.n-p.n);a.teams.length=Math.min(5,a.teams.length);for(let f=a.got+5;f<=n;f+=5){const z=prize(f);for(const k in z){m[k]=(m[k]||0)+z[k];L[k]=(L[k]||0)+z[k]}a.got=f}Meta.save();return{rec:n>old,loot:Object.entries(L)}}
const load=()=>{try{const r=JSON.parse(localStorage.ch_deep||'null');return r&&r.team&&r.team.every(h=>HERO[h])&&r.b.every(b=>b.id.startsWith('x_')?xOf(b.id):BOON[b.id])?r:null}catch{return null}},store=r=>{try{r?localStorage.ch_deep=JSON.stringify(r):localStorage.removeItem('ch_deep')}catch{}};
return{ahead,soon,ODDS,UP,PACTF,CAP,PACT,SKIP,capR,mine,slots,pacts,full,after,need,lose,total,tally,TIER,TAG,STEP,THEME,BOON,EVERY,ROM,info,text,rank,xid,theme,week,bind,get R(){return R},get sum(){return sum},has,set,tags,extra,fx,own,cdK,castK,casted,shK,petCrit,foe,foes,bossHp,fresh,roll,take,ban,step,tick,open,mul:keep(mul),weak,hit,hurt:keep(hurt),kill:keep(kill),broke:keep(broke),save,healK:keep(healK),healed:keep(healed),pet,dotK,book,prize,settle,load,store}})();
