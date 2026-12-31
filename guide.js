// 新手引导：第一次进营地的几步提示、养成目标、推荐阵容、每名英雄怎么用
const Guide=(()=>{
const $=i=>document.getElementById(i),M=()=>Meta.m,own=h=>M().own[h],O=()=>Object.values(M().own),RW={gold:'金币',book:'经验书',ticket:'英雄令',wt:'武器令',crystal:'魂晶',stone:'强化石',iron:'精铁'};
// ---------- 养成目标：名字|怎么做|是否完成|奖励|去哪一页 ----------
const GOAL=[
['draw','抽一次英雄','用英雄令抽卡，抽 10 次必出 A 级以上。',m=>m.drawn>0||Object.keys(m.own).length>3,{book:200},'draw'],
['lv5','把一名英雄升到 5 级','点开英雄，用金币和经验书升级。先只练上阵的三名。',m=>O().some(o=>o.lv>=5),{gold:500},'hero'],
['ch1','打通第 1 章','点“出征”。打不过就先升级，中途退出会保留进度。',m=>m.ch>1||m.done,{ticket:1},'camp'],
['idle','领一次营地收益','营地右边的木屋会自己攒金币和经验书，最多攒 12 小时。',m=>m.clm||m.done,{book:200},'camp'],
['tal','点亮一个英雄天赋','打关卡开宝箱会得到徽记，在英雄页的“天赋”里用。',m=>O().some(o=>o.tal[0]||o.t2.s||o.t2.l),{gold:800},'hero'],
['cmd','学一个指挥官天赋','首次通关给魂晶，在最右边的“天赋”页用，对全队生效。',m=>Object.values(m.tal).some(v=>v>0),{gold:800},'tal'],
['gear','穿上一件装备','宝箱会开出装备，三件同档可以合成更高一档。',m=>Object.keys(m.gear).length>0,{stone:5},'gear'],
['wpn','给英雄装上武器','A 级以上英雄能用武器，去武器池抽，30 次必出专属。',m=>O().some(o=>o.wp),{iron:10},'draw'],
['bt','突破一次','英雄练到等级上限后，用强化石突破，生命和攻击 +20%。',m=>O().some(o=>o.bt>0),{book:600},'hero'],
['con','点亮一层命座','抽到重复的英雄就能点亮，每名英雄有 6 层。',m=>O().some(o=>o.con>0),{ticket:1},'hero'],
['deep','无限深渊打过 6 层','点营地中间的传送门。每 3 层选一个强化，每周都有奖励。',m=>m.abyss&&m.abyss.best>=6,{wt:1},'camp'],
['a3','拥有 3 名 A 级以上英雄','攒够 10 张英雄令一起抽。',m=>Object.keys(m.own).filter(h=>HERO[h]&&GI0(HERO[h].g)<3).length>=3,{ticket:2},'draw'],
['ch5','打通第 5 章','每过 6 级看看能不能突破，记得强化装备。',m=>m.ch>5||m.done,{ticket:2},'camp'],
['lv60','把一名英雄练到 60 级','资源集中给一名输出，比平均分更强。',m=>O().some(o=>o.lv>=60),{stone:20},'hero']];
const got=()=>M().goal=M().goal||{},done=g=>!!g[3](M()),cur=()=>GOAL.find(g=>!got()[g[0]]),rw=g=>Object.entries(g[4]).map(([k,v])=>`${RW[k]} +${v}`).join('，');
function pill(){const g=cur();if(!g)return'';const ok=done(g),n=GOAL.filter(q=>got()[q[0]]).length;return`<button class="gpl${ok?' ok':''}" data-g="open"><small>目标 ${n+1}/${GOAL.length}</small><b>${g[1]}</b><i>${ok?'领奖':'查看'}</i></button>`}
const show=h=>{const d=$('guide');d.hidden=false;d.innerHTML=`<div class="dt" style="--c:#3f8a6a;--l:#a6f0c8"><button class="x" data-g="x" aria-label="关闭">×</button>${h}</div>`;d.querySelectorAll('canvas[data-f]').forEach(c=>Art.face(c,c.dataset.f))};
function goals(){const c=cur();show(`<h2 class="djt">养成目标</h2><p class="note l">按顺序做就能学会全部玩法。做完了点一下领奖。</p>${GOAL.map(g=>{const ok=done(g),t=got()[g[0]];return`<div class="gl ${t?'t':''}${g==c?' c':''}"><div><b>${t?'✓ ':''}${g[1]}</b>${t?'':`<p>${g[2]}</p><small>${rw(g)}</small>`}</div>${t?'':ok?`<button class="btn hot s" data-g="get:${g[0]}">领奖</button>`:`<button class="btn s" data-g="go:${g[5]}">去看看</button>`}</div>`}).join('')}<div class="row stk"><button class="btn" data-g="team">推荐阵容</button></div>`)}
function claim(k){const g=GOAL.find(g=>g[0]==k),m=M();if(!g||got()[k]||!done(g))return;m.goal[k]=1;for(const q in g[4])m[q]=(m[q]||0)+g[4][q];Meta.save();CardHero.snd('win');Home.toast('领到 '+rw(g));goals()}
// ---------- 推荐阵容 ----------
const TEAM=[
['开局三人',['amu','laowang','doudou'],'开局就送。阿木顶在前面，老网打一片，豆豆加血。'],
['稳扎稳打',['dazhuang','xiaodeng','doudou'],'全是 C 级。大壮扛伤，小灯的火球清小怪，适合前排总先倒下的时候。'],
['蛊雷双法',['tongxu','lanpopo','pixiaoli'],'铜须嘲讽，蓝婆婆让全场中毒，霹小雳带队给法师加攻击。怪越多越强。'],
['神射小队',['tongxu','liuqi','xiaoman'],'柳七带队加射手攻击，小满带队加射手攻速，两人互相加强。'],
['铁壁雨幕',['hongyue','lingyu','qinghe'],'轰岳给全队套盾，青禾一口气回 35% 生命，凌羽在后面放箭雨。很稳。'],
['冰封时停',['shuangzhang','liunian','guanwei'],'两名法师都带队缩短冷却，敌人不是被冻住就是停住。没有治疗，靠控制保命。'],
['近战猛攻',['hongyue','xiaochuan','chixiao'],'啸川给近战加攻击，赤骁给近战减伤并盯住最强的敌人，适合打 Boss。'],
['烈焰工坊',['zhenyu','huonan','faming'],'火男和大发明家的带队都加远程攻击，镇狱把敌人拽到一起，正好挨炸。'],
['醉弹连发',['zhenyu','kuangtu','jiushen'],'酒神给狂徒敬酒，攻速越高装弹越快，镇狱替他们分担伤害。酒神 6 命后更强。'],
['暗夜双煞',['bojue','mengyan','qinghe'],'梦魇加近战攻速，伯爵加近战吸血，两名刺客专打后排，青禾补血。'],
['不死神斧',['fushen','kongji','qinghe'],'斧神举斧要 3 秒多，空寂的无敌和青禾的回血保证他能劈出来。'],
['剑圣领域',['jiansheng','zhenyu','qinghe'],'剑圣负责输出，镇狱分担伤害，青禾回血。资源优先给剑圣。'],
['吞天巨口',['chongzi','jiushen','qinghe'],'大虫子越吃越大，层数整次出征都在。酒神和青禾让他活到 8 层。']];
// 用现有英雄配一队：前排、输出、辅助各一，没有就补战力最高的
function auto(){const L=Object.keys(M().own).filter(h=>HERO[h]).sort((a,b)=>Meta.power(b)-Meta.power(a)),t=[],add=f=>{const h=L.find(h=>!t.includes(h)&&f(HERO[h].role));if(h)t.push(h)};add(r=>r=='tank');if(!t.length)add(r=>r=='war');add(r=>['war','sin','arc','mag'].includes(r));add(r=>r=='sup');while(t.length<3&&t.length<L.length)add(()=>1);return t}
const faces=t=>`<div class="rt">${t.map(h=>`<button data-g="h:${h}" class="${own(h)?'':'no'}"><canvas data-f="${h}"></canvas><span>${HERO[h].n}</span></button>`).join('')}</div>`;
function teams(){const a=auto(),L=TEAM.map((t,i)=>[t,i,t[1].filter(h=>!own(h))]).sort((x,y)=>x[2].length-y[2].length||y[1]-x[1]),same=t=>[...t].sort().join()==[...M().team].sort().join();
 const card=(n,t,d,k,miss)=>`<div class="tm0"><h3>${n}</h3>${faces(t)}<p>${d}</p>${miss.length?`<small>还差：${miss.map(h=>`${HERO[h].n}（${HERO[h].g} 级）`).join('、')}</small>`:same(t)?'<small>正在用这一队</small>':`<div class="row"><button class="btn hot s" data-g="use:${k}">用这一队</button></div>`}</div>`;
 show(`<h2 class="djt">推荐阵容</h2><p class="note l">一般是一名前排、一名输出、一名辅助。三个人的带队效果会同时生效，选能互相加强的。点头像看英雄。</p>${card('用现有的英雄',a,'从你已有的英雄里，按职业和战力挑出来的。','a',[])}${L.map(([t,i,m])=>card(t[0],t[1],t[2],i,m)).join('')}`)}
function use(k){const t=k=='a'?auto():TEAM[+k][1];if(t.some(h=>!own(h)))return;M().team=[...t];Meta.save();CardHero.snd('win');Home.toast('已换成这一队');teams()}
// ---------- 每名英雄怎么用 ----------
const TIP={shengqi:'自己不打伤害，放在一名坦克和一名主力输出后面最合适。关掉自动，等队友掉到半血以下再放神圣庇护，恢复最多。契约盾每人 20 秒一次，怕的是全队一起掉血，不怕单个被集火。',baojian:'圣剑旋风先磨护甲和血量，圣光裁决留着收残血。沉默重击能打断敌人的节奏，适合对付技能多的敌人。配聚怪的坦克最好用。',langren:'攒满怒气再变身，狼形态最久。适合残局翻盘，配暴击类队友。',kuangtu:'离敌人越近越疼，但自己很脆，需要坦克挡住。加攻速等于加快装弹。2 命起会自己换位置，手感变化最大。',hanjiang:'站在人堆里挨打也能攒战意，放心让他冲在最前。怪越多横扫越频繁。',jiushen:'0 命当辅助带主力输出；2 命起自己也能当主力；6 命全队都有酒，变成最强的辅助。',faming:'炮台要花 3 秒组装，前期要有人扛住。倒下后会变成超级炮台，不用特意救。',zhenyu:'站在队友身边才能分担伤害，适合保护脆皮。锁链把后排拽过来，和范围输出是绝配。',chongzi:'先让他吃小怪叠层，满 8 层后变成范围输出。倒下会丢一半层数，所以要配治疗。',mengyan:'全是法术伤害，专打魔抗低的后排。敌人多时附身最赚，单打 Boss 会弱一些。',jiansheng:'让他一直普攻：每一剑都在缩短瞬影突袭的冷却。敌人多时入圣能一直延长。',bojue:'敢把血打低，血越少吸得越多。倒下会复活一次，6 命两次。',huonan:'敌人挤在一起时最强，三层燃烧会连着炸。配能聚怪的镇狱。',fushen:'技能慢但最疼。举斧怕被控制，2 命前要配空寂或坦克保护他。6 命的蓄力重斩足以秒 Boss。',
hongyue:'万能前排，全队护盾什么阵容都能用。留着技能挡 Boss 的大招更好。',qinghe:'最稳的治疗。关掉自动放技能，等全队掉到一半血再放最值。',wuying:'专收残血，适合配范围输出，让她每次技能都能打倒几个。',hongxiao:'放技能后要站在人堆里，适合清小怪。',modou:'开战就有弩塔，适合打持久战。召唤物会帮你挡住敌人。',chengyuan:'龙息打前方一大片，排成一列的敌人最吃亏。',guanwei:'带队缩短全队冷却，和冷却长的英雄一起上。',kongji:'无敌 2.5 秒能躲掉 Boss 的全屏招。手动放比自动放强很多。',xiaochuan:'震退并削弱敌人攻击，适合全近战队伍当副手。',cangyin:'能把敌人推回去，保护后排的远程队伍。',shuangzhang:'站进敌群再展开寒气，减速和冰冻一起来。适合深渊。',chixiao:'打 Boss 专用：单挑最强的敌人，还能让他多受伤。',jinghua:'镜影会替她吸引火力，适合快速切掉敌人后排。',lingyu:'箭雨会减速，配能定住敌人的队友，让他们挨满 4 秒。',liunian:'时停期间队友照样打，留给敌人最多的时候用。',danqing:'墨虎会嘲讽，队里没有坦克时能顶一阵。',
luokan:'敌人站成一排时冲锋最赚，还能给战士队友加攻击。',liuqi:'一箭穿一列，敌人越长队越强。练度低时也很好用。',tongxu:'B 级里最稳的前排，嘲讽时自己受伤减半。',lanpopo:'不用瞄准，全场中毒。敌人越多、战斗越长越好用。',jinmandou:'花金币给全队加攻击，刷材料时用。',huiren:'把最远的敌人拉过来单独打，适合先处理放法术的怪。',xiaoman:'给全队加攻速，配攻速快的射手。',laopan:'石墙挡路，给远程队伍争取时间。',azhuo:'一剑只打一个，拿来打精英和 Boss。',aying:'灯只照一小片，适合站着不动的远程队伍。',tuoke:'狗群横冲全场，适合清一大片小怪。',pixiaoli:'敌人少时雷会在同几个目标间来回跳，打 Boss 也不亏。',
amu:'开局送的前排，还能给全队加攻击。早期一直带着就行。',xiaodeng:'冷却短，清小怪很快，是最早的主力输出之一。',laochai:'定住一片敌人 2 秒，给输出争取时间。',doudou:'开局送的治疗，冷却只有 12 秒，新手期最重要的英雄。',dashao:'能扛也能回血，没有治疗时可以顶替。',laobang:'敲锣让敌人变慢，适合打攻速快的怪。',shitou:'带队能多开强化石，刷宝箱时带上。',aling:'跑得快、收残血。加速对需要绕后的队友也有用。',aou:'木偶替队友挨打，适合没有坦克的时候。',laowang:'开局送的输出，甩竿能打一片，前几章的主力。',shigan:'六拳连打一个目标，适合打精英。',aheng:'烟里的敌人经常打空，适合保护前排。',dazhuang:'C 级里最能扛的，血低也站得住。',xiaotang:'能冻住最强的敌人，拿来控制精英。'};
const RATE=h=>{const g=HERO[h].g,q=Meta.rates()[g];return`在英雄池抽到。${g} 级一共 ${HEROES.filter(x=>HERO[x].g==g).length} 名，每抽一次，出 ${g} 级的几率是 ${q}%${g=='SS'?`，${PITY.SS} 抽必出`:g=='S'?'，50 抽必出 S 级':g=='A'?'，10 抽必出 A 级以上':''}。`};
const tip=h=>`<h3>怎么用</h3><p>${TIP[h]}</p>${TEAM.filter(t=>t[1].includes(h)).slice(0,2).map(t=>`<p>推荐搭配：${t[1].filter(x=>x!=h).map(x=>HERO[x].n).join('、')}</p>`).join('')}${own(h)?'':`<h3>怎么获得</h3><p>${RATE(h)}</p>`}`;
// ---------- 第一次进来的几步提示 ----------
const CAMP=[['[data-p=h0]','这是你的三名英雄。他们会自己走位、自己攻击，你负责把他们养强。点一下能升级。'],['#nav [data-tab=draw]','在这里抽卡。你有 10 张英雄令，抽 10 次必出 A 级以上英雄。'],['.gpl','不知道做什么时看这里。做完一个目标就能领奖。'],['#goRun','准备好了就点“出征”。']],FIGHT=[['#skills','这里是技能。亮起来就能点，也可以让英雄自动放。'],['#quit','点这里暂停，能看每名英雄的属性和冷却。直接点战场上的英雄也可以。']];
let L=null,at=0,end=null;
function step(){const o=$('tour');let e=null;while(at<L.length&&!((e=document.querySelector(L[at][0]))&&e.offsetWidth))at++;if(at>=L.length){o.hidden=true;L=null;end&&end();return}const r=e.getBoundingClientRect(),low=r.top>innerHeight/2;o.hidden=false;o.innerHTML=`<div class="hole" style="left:${r.left-6}px;top:${r.top-6}px;width:${r.width+12}px;height:${r.height+12}px"></div><div class="say" style="${low?`bottom:${innerHeight-r.top+18}px`:`top:${r.bottom+18}px`}"><p>${L[at][1]}</p><div class="row"><button class="btn s" data-g="skip">跳过</button><button class="btn hot s" data-g="step">${at==L.length-1?'知道了':'下一步'}</button></div></div>`}
function tour(list,f){L=list;at=0;end=f;step()}
function look(){if(L||!window.CardHero)return;const m=M(),g=m.tip||0;if(g>=2)return;if(m.ch>1||m.done){m.tip=2;return}if(!(g&1)&&!$('home').hidden&&['news','detail','pull','guide','dojo','deep'].every(i=>$(i).hidden)&&document.querySelector('#goRun')){m.tip=1;Meta.save();tour(CAMP)}else if(g==1&&CardHero.phase=='fight'&&CardHero.T>1.5&&$('pause').hidden&&CardHero.run&&!CardHero.run.train&&!CardHero.run.deep){m.tip=2;Meta.save();CardHero.halt();tour(FIGHT,()=>CardHero.play())}}
setInterval(look,500);
document.addEventListener('click',e=>{const b=e.target.closest('[data-g]');if(!b){if(e.target.id=='guide')$('guide').hidden=true;return}const a=b.dataset.g;CardHero.wake();if(a=='x'){$('guide').hidden=true;if(!$('home').hidden&&document.querySelector('.gpl,.gtm'))Home.tab()}else if(a=='open')goals(),$('guide').scrollTop=0;else if(a=='team')teams(),$('guide').scrollTop=0;else if(a=='step'){at++;step()}else if(a=='skip'){at=99;step()}else{const[k,v]=a.split(':');if(k=='get')claim(v);else if(k=='go'){$('guide').hidden=true;Home.tab(v)}else if(k=='use')use(v);else if(k=='h'){$('guide').hidden=true;Home.detail(v)}}});
return{pill,goals,teams,tip,TEAM,TIP,GOAL,auto}})();
