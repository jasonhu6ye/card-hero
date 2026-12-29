/* ---------- 英雄卡片。S 级由用户定概念，加在这里即可 ---------- */
const GRADE={S:{n:'S',c:'#d8392b',l:'#ffcf3f',hp:17000,atk:1300},A:{n:'A',c:'#c9791a',l:'#ffe08a',hp:12000,atk:950},B:{n:'B',c:'#7a49b8',l:'#d6b4ff',hp:8500,atk:700},C:{n:'C',c:'#2f7fb8',l:'#a5dcff',hp:6000,atk:500}};
const RATE={S:2,A:10,B:28,C:60},TAL_COST=[20,40,80],TAL2_COST=[15,30,60],ULT_COST=100,BT_COST=[[2000,5],[5000,10],[10000,20],[20000,30],[40000,50]];
// 职业对英雄基础值的影响：[生命倍数,攻击倍数,攻击间隔,射程,爆炸半径]
// 英雄暴击：职业基础 + 级别加成；每次突破再加 [暴击率, 暴击伤害]；mr 是魔抗的级别加成
const HCRIT={role:{tank:1.8,war:2,sin:2.2,arc:2.1,mag:2,sup:1.8},mr:{S:10,A:6,B:3,C:0},rate:{S:.07,A:.05,B:.02,C:0},dmg:{S:.2,A:.1,B:.05,C:0},bt:[.01,.06]};
const HROLE={tank:[1.35,.75,1,0,0],war:[1.1,1,.9,0,26],sin:[.8,1.15,.7,0,0],arc:[.7,1.15,.9,190,0],mag:[.65,1.2,1.5,175,40],sup:[.75,.7,1.2,165,0]};
const HERO=(()=>{const H={};
// add(id,级别,职业,称号,名字,[技能,冷却,说明],[带队说明,效果],[[天赋,说明]×4],施放函数)。B 是战斗接口，u 英雄，k 技能倍数，t(1|'a'|'b'|3) 是否点了天赋
const add=(id,g,role,ti,n,sk,lead,tal,cast)=>H[id]={id,g,role,ti,n,sk,lead,tal,cast};
// S 级由策划定方向：狼人能在人形态和狼形态之间变化
add('langren','S','war','月下狼人','苍牙',['月夜变身',18,'变成狼形态 9 秒：立刻回复 25% 生命并扑向最强的敌人，造成 5 倍伤害；期间攻击 +60%、攻速 +25%、移速 +40%、吸血 12%，每次攻击打中身前一片。时间到变回人形态'],['全军暴击率 +8%',{crit:.08}],[['月圆','狼形态多持续 3 秒'],['狂性','狼形态攻速再 +30%'],['厚皮','狼形态受到的伤害 -25%'],['双魂','变成狼和变回人时都会狼嚎：打晕附近敌人 1 秒，全军攻击 +15%，持续 6 秒']],(B,u,k,t)=>{const ra=u.rage/100;u.rage=0;B.morph(u,'langren_w',{atk:.6*k,rate:t('a')?.55:.25,spd:.4,ls:.12,dr:t('b')?.25:0,claw:1},(t(1)?12:9)+3*ra,t(3));B.heal(u,u.max*.25*k);const q=B.strong();if(q){B.dash(u,q);B.slash(q.x,q.y);B.hit(u,q,5*k*(1+.5*ra))}});
H.langren.trait=['怒气','攻击、暴击、击杀和挨打都会攒怒气，最多 100，生命低于 30% 时攒得快一倍。人形态：怒气越高攻速越快，最多 +20%；变身时用掉全部怒气，狼形态最多多持续 3 秒，扑击伤害最多 +50%。狼形态：怒气满了，下一次攻击变成狂怒撕咬，造成 3.5 倍伤害并回复 10% 生命，然后怒气清空。','特性'];
// S 级狂徒：双管霰弹枪，中距离，两发打完要装填（弹匣和弹丸数值写在下面的 GUN 里）
add('kuangtu','S','arc','双管枪客','狂徒',['烟雾弹',16,'往敌人后排扔一颗烟雾弹，炸开时造成一次 0.8 倍法术伤害，留下 5 秒烟雾。烟里的敌人失去视野，停止移动、攻击和放技能；Boss 失去视野的时间减半'],['全军暴击伤害 +20%',{cdmg:.2}],[['加厚烟罐','烟雾多持续 1.5 秒'],['催泪瓦斯','烟里的敌人受到的伤害 +25%'],['借烟装弹','扔出后立刻装满子弹，6 秒内不用装填'],['双份大礼','同时往敌人最多的地方再扔一颗']],(B,u,k,t)=>{const q=B.back();if(!q)return false;const d=(t(1)?6.5:5)*k,go=(q,w)=>B.fly(u,q,'smk',w,()=>{const a={x:q.x,y:q.y,r:95,side:1},f=q=>{q.blind=Math.max(q.blind,.6);if(t('a'))B.buff(q,{vul:.25},.7,'tear')};B.snd('boom');for(const e of B.near(a,95))B.hit(u,e,.8*k,{magic:1});B.area({...a,d,kind:'smog',f:q=>q.d.boss||f(q)});B.area({...a,d:d/2,f:q=>q.d.boss&&f(q)})});go(q,0);if(t(3)){const p=B.cluster();if(p)go(p,.15)}if(t('b')){B.reload(u);B.buff(u,{noload:1},6)}});
H.kuangtu.trait=['双管霰弹枪','中距离攻击。一枪打出 6 颗弹丸，散成一片，离得越近打中的越多。枪里只有 2 发子弹，打完要花 1.7 秒装填，攻速越高装得越快。'];
// S 级悍将：越打越凶的战士。攒满 10 层战意后，下一次普攻变成横扫
add('hanjiang','S','war','百战先锋','悍将',['裂地斩',18,'高高跃起，砸向敌人最多的地方：对一片敌人造成 5 倍伤害，打晕 1.2 秒。落地后霸体 6 秒：不会被控制，受到的伤害 -30%，战意攒得快一倍'],['近战兵攻击和生命 +10%',{f:'melee',atk:.1,hp:.1}],[['余震','裂地斩的范围 +25%'],['断魂','对生命低于 30% 的敌人伤害翻倍'],['铁骨','霸体期间受到的伤害再 -15%'],['一往无前','落地时立刻攒满战意']],(B,u,k,t)=>{const q=B.cluster();if(!q)return false;const r=t(1)?112:90;B.leap(u,q,.5,()=>{B.key='hanjiang';B.crack(u.x,u.y,r);for(const e of B.near(u,r)){B.hit(u,e,5*k*(t('a')&&e.hp<e.max*.3?2:1));B.stun(e,1.2)}u.imm=Math.max(u.imm,6);B.buff(u,{dr:t('b')?.45:.3,zeal:1},6);if(t(3))u.fury=10})});
H.hanjiang.trait=['战意','近战。每次出手和每次挨打都攒 1 层战意（挨打每 0.3 秒最多算一次），每层让自己攻击 +5%、受到的伤害 -1%。攒满 10 层后，下一次攻击变成横扫：对四周敌人造成 3.5 倍伤害，然后战意清空。','特性'];
// S 级酒神：远程法师。技能是喝酒，酒随机，喝了攻速变快、单体攻击变成范围攻击，还会敬队友
const WINES={fire:{n:'烈火烧',c:'#ff6a2a',d:'打中的敌人灼烧 3 秒，每秒 0.35 倍伤害'},ice:{n:'寒潭香',c:'#6fd0ff',d:'打中的敌人移速 -30%，有 15% 几率冰冻 0.8 秒'},volt:{n:'雷公酿',c:'#ffe066',d:'每次出手再劈中附近 2 个敌人，各 0.6 倍伤害'},daze:{n:'千日醉',c:'#c08aff',d:'打中的敌人 25% 几率打空，受到的伤害 +15%，持续 3 秒'},herb:{n:'百草酿',c:'#7ed957',d:'喝下立刻回复 25% 生命，之后每次出手给血最少的友军回复 3% 生命（兵种喝了是 0.5%）'},gold:{n:'琥珀光',c:'#ffb02e',d:'每秒回复 4% 生命，受到的伤害 -20%'}};
add('jiushen','S','mag','醉里乾坤','酒神',['醉饮',15,'随机喝下一种酒，同时把同一种酒敬给 1 名队友。酒劲 8 秒：攻速 +40%，单体攻击变成范围攻击，再加上这种酒的特殊效果。进攻的酒敬给攻击最高的队友，回血的酒敬给血最少的队友'],['全军攻速 +8%，每秒回复 0.3% 生命',{rate:.08,regen:.003}],[['后劲','酒劲多持续 2.5 秒'],['独酌','偏输出：喝酒后自己的气功伤害 +25%，范围 +30%'],['共饮','偏辅助：喝到酒的人立刻回复 12% 生命，队友的范围伤害从 0.5 倍提高到 0.8 倍'],['知己','敬给队友的酒效果 +40%']],(B,u,k,t)=>{const L=B.wines(u),d=t(1)?10.5:8,o={k,d,r:t('a')?1.3:1,m:t('a')?1.25:1,a:t('b')?.8:.5,heal:t('b')?.12:0};B.drink(u,L,o);B.toast(u,L,o,t(3)?.4:0)});
H.jiushen.wines=WINES;
H.jiushen.trait=['六种酒','普通攻击是隔空打出的气功，算法术伤害，射程 260，是所有英雄里最远的。平时一掌打一个敌人，喝了酒后气功会炸开，打中一片。每次喝到哪种酒是随机的，不会连着两次一样。队友喝了酒，每次出手也会对目标附近的敌人造成 0.5 倍伤害，并带上酒的效果。'+Object.values(WINES).map(w=>`<br><span style="color:${w.c}">${w.n}</span>：${w.d}`).join(''),'特性'];
add('hongyue','A','tank','雷鼓将军','轰岳',['雷鼓',18,'全军获得 20% 生命的护盾，持续 6 秒'],['全军护甲 +15',{ar:15}],[['厚鼓皮','护盾再加 5% 生命'],['回音','护盾破裂时震晕周围敌人 1 秒'],['激昂','有护盾的兵攻速 +15%'],['三通鼓','雷鼓隔 3 秒再响一次']],(B,u,k,t)=>{const f=()=>{B.wave(u.x,u.y,260,'#ffcf3f');B.snd('boom');for(const q of B.allies())B.shield(q,q.max*(t(1)?.25:.2)*k,6,{boom:t('a'),fast:t('b')})};f();if(t(3))B.later(3,f)});
add('qinghe','A','sup','百草仙','青禾',['春回',20,'全军回复 35% 生命'],['全军每秒回复 0.6% 生命',{regen:.006}],[['采露','回复量再加 8%'],['百花','同时解除减速和冰冻'],['播种','之后 5 秒每秒再回 3%'],['枯木逢春','春回还会复活 3 个本场倒下的兵']],(B,u,k,t)=>{B.wave(u.x,u.y,300,'#7ef06a');for(const q of B.allies()){B.heal(q,q.max*(t(1)?.43:.35)*k);if(t('a'))B.cleanse(q);if(t('b'))B.buff(q,{regen:.03},5)}if(t(3))B.revive(3,u)});
add('wuying','A','sin','夜鸦','无影',['鸦群',16,'追击生命最低的 6 个敌人，各 4 倍伤害'],['全军暴击率 +6%',{crit:.06}],[['利喙','多追 2 个敌人'],['不祥','被啄的敌人 5 秒内受伤 +15%'],['归巢','每击杀 1 个，冷却 -1 秒'],['遮天','鸦群飞过时，全场敌人先各受 2 倍伤害']],(B,u,k,t)=>{if(t(3))for(const q of B.foes())B.hit(u,q,2*k);B.foes().sort((a,b)=>a.hp-b.hp).slice(0,t(1)?8:6).forEach((q,i)=>B.fly(u,q,'crow',i*.06,()=>{if(q.hp<=0)return;B.hit(u,q,4*k);if(q.hp<=0){if(t('b'))u.sk-=1}else if(t('a'))B.buff(q,{vul:.15},5)}))});
add('hongxiao','A','war','赤练女侠','红绡',['绫舞',20,'8 秒内每次攻击打中身边所有敌人'],['生命低于一半的友军攻击 +20%',{low:.2}],[['长绫','绫舞范围 +30%'],['缠丝','命中的敌人移速 -25%'],['饮血','造成伤害的 10% 变成生命'],['满堂红','绫舞中每击杀 1 个延长 1 秒，最多延长 8 秒']],(B,u,k,t)=>{u.ext=t(3)?8:0;B.buff(u,{whirl:t(1)?82:63,atk:k-1,rate:.25,lace:t('a')?1:0,ls:t('b')?.1:0},8,'dance')});
add('modou','A','arc','机关师','墨斗',['木鸢轰炸',18,'一路投下 6 枚炸弹，每枚 2.5 倍范围伤害'],['每场自带 2 座弩塔',{turret:2}],[['加料','多投 2 枚'],['火油','炸过的地面燃烧 3 秒'],['磁石','爆炸前把敌人吸到一起'],['机关城','弩塔变成 4 座，攻速 +50%']],(B,u,k,t)=>{const n=t(1)?8:6;for(let i=0;i<n;i++)B.later(i*.22,()=>{const q=B.any();if(!q)return;const x=q.x,y=q.y;if(t('b'))B.pull(x,y,90,.7);B.bomb(u,x,y,54,2.5*k,()=>{if(t('a'))B.burnArea(u,x,y,50,3,.5*k)})})});
add('chengyuan','A','war','龙骑','澄渊',['龙息',18,'喷向前方一大片，造成 5 倍伤害'],['全军移速 +15%，每个兵第一次攻击伤害 +50%',{spd:.15,first:.5}],[['逆鳞','自己每损失 10% 生命，攻击 +4%'],['寒息','附带冰冻 1.5 秒'],['炎息','附带灼烧 5 秒'],['龙临','释放后召来幼龙助战 10 秒']],(B,u,k,t)=>{const p=B.cluster();if(!p)return;const a=Math.atan2(p.y-u.y,p.x-u.x);B.breath(u,a,t('a')?'#9fe6ff':'#ff8a1f');for(const q of B.foes()){const d=Math.hypot(q.x-u.x,q.y-u.y),w=Math.abs(Math.atan2(Math.sin(Math.atan2(q.y-u.y,q.x-u.x)-a),Math.cos(Math.atan2(q.y-u.y,q.x-u.x)-a)));if(d<240&&(w<.6||d<50)){B.hit(u,q,5*k);if(t('a'))B.frz(q,1.5);if(t('b'))B.dot(u,q,.4*k,5,'burn')}}if(t(3))B.summon('whelp',u.x,u.y-20,u,{life:10,atk:u.atk*.5,hp:u.max*.4})});
add('guanwei','A','mag','星盘术士','观微',['星坠',16,'向敌人最密处落下 5 颗星，每颗 3 倍伤害'],['全军招牌技能冷却 -12%',{cdr:.12}],[['占星','多落 1 颗'],['双星','25% 几率再落一轮'],['引力','落星前先把敌人吸拢'],['天命','每场第一次星坠必定暴击']],(B,u,k,t)=>{const cr=t(3)&&u.casts==1,go=()=>{const p=B.cluster();if(!p)return;if(t('b'))B.pull(p.x,p.y,130,.7);const{x,y}=p;for(let i=0;i<(t(1)?6:5);i++)B.later(i*.13,()=>B.bomb(u,x+B.R(-45,45),y+B.R(-34,34),48,3*k,null,{crit:cr,col:'#b48cff'}))};go();if(t('a')&&Math.random()<.25)B.later(1.1,go)});
add('kongji','A','sup','镇魂僧','空寂',['金钟',25,'全军无敌 2.5 秒'],['全军被控制的时间 -25%',{ccr:.25}],[['长明','多持续 0.5 秒'],['反照','把挡下伤害的 30% 弹回去'],['慈悲','结束时全军回复 15% 生命'],['不动明王','每场一次，全军总生命低于 30% 时自动敲响金钟']],(B,u,k,t)=>{const d=(t(1)?3:2.5)*k;B.wave(u.x,u.y,300,'#ffe066');for(const q of B.allies()){q.inv=Math.max(q.inv,d);q.bell=d;q.refl=t('a')?.3:0}if(t('b'))B.later(d,()=>{for(const q of B.allies())B.heal(q,q.max*.15)})});
add('xiaochuan','A','war','白虎营主','啸川',['虎啸',18,'震退所有敌人，敌人攻击 -25%，持续 6 秒'],['近战兵攻击 +12%',{f:'melee',atk:.12}],[['余威','攻击降低提高到 30%'],['破胆','吓跑生命低于 15% 的小型敌人'],['扑杀','啸后扑向最强的敌人，造成 4 倍伤害'],['百兽','同时召来 4 只影牙狼，只打这一场']],(B,u,k,t)=>{B.snd('roar');B.wave(u.x,u.y,320,'#fff');for(const q of B.foes()){B.push(q,u,230);B.buff(q,{atk:-(t(1)?.3:.25)*k},6);if(t('a')&&q.hp<q.max*.15&&!q.d.big)B.kill(u,q)}if(t('b')){const q=B.strong();if(q){B.dash(u,q);B.hit(u,q,4*k)}}if(t(3))for(let i=0;i<4;i++)B.summon('wolf',u.x+(i-1.5)*26,u.y+16,u,{})});
add('cangyin','A','mag','鲛歌','沧音',['潮歌',18,'海浪扫过全场，造成 2.5 倍伤害并推回敌人'],['远程兵射程 +20',{f:'rng',rng:20}],[['涨潮','推回的距离 +50%'],['漩涡','留下漩涡 5 秒，敌人移速 -40%'],['甘霖','海浪经过的友军回复 15% 生命'],['海啸','连续掀起两道海浪']],(B,u,k,t)=>{const go=()=>{B.tide();for(const q of B.foes())B.later(.15+(u.y-q.y+80)/900,()=>{if(q.hp>0){B.hit(u,q,2.5*k);if(!q.d.boss)q.ky-=t(1)?540:360}});if(t('b'))for(const q of B.allies())B.heal(q,q.max*.15)};go();if(t(3))B.later(1.2,go);if(t('a')){const p=B.cluster();if(p)B.area({x:p.x,y:p.y,r:85,d:5,side:1,kind:'pool',f:q=>B.buff(q,{spd:-.4},.7,'pool')})}});

add('luokan','B','war','铁骑队长','罗坎',['冲锋',15,'撞穿敌阵，造成 3 倍伤害并击退'],['战士攻击 +15%',{f:'war',atk:.15}],[['重蹄','冲锋伤害 +20%'],['回马枪','冲到底再冲回来'],['铁蹄','撞到的敌人晕 1 秒'],['势不可挡','一次击杀 5 个以上，立刻可以再冲']],(B,u,k,t)=>{let n=0;const run=to=>{for(const q of B.line(u.x,u.y,to.x,to.y,44)){B.hit(u,q,3*(t(1)?1.2:1)*k);B.push(q,u,190);if(t('b'))B.stun(q,1);if(q.hp<=0)n++}B.dash(u,to,1)},p=B.cluster();if(!p)return;const x=u.x,y=u.y;run(B.past(u,p,70));if(t('a'))B.later(.45,()=>u.hp>0&&run({x,y}));B.later(.6,()=>{if(t(3)&&n>=5)u.sk=0})});
add('liuqi','B','arc','神射','柳七',['穿云箭',15,'贯穿一整列敌人，造成 5 倍伤害'],['射手攻击 +15%',{f:'arc',atk:.15}],[['磨镞','穿云箭暴击率 +20%'],['双飞','同时射两列'],['透骨','无视护甲'],['一箭定军','命中的敌人里，生命最高的再受 5 倍伤害']],(B,u,k,t)=>{const one=g=>{if(!g)return;const e=B.past(u,g,500),L=B.line(u.x,u.y,e.x,e.y,22);B.beam(u,e,'#fff2b0');for(const q of L)B.hit(u,q,5*k,{crit:t(1)&&Math.random()<.2,pierce:t('b')});if(t(3)){const q=L.filter(q=>q.hp>0).sort((a,b)=>b.hp-a.hp)[0];if(q)B.hit(u,q,5*k,{pierce:t('b')})}};one(B.cluster());if(t('a'))one(B.any())});
add('tongxu','B','tank','熔炉匠','铜须',['熔甲',18,'嘲讽附近敌人 4 秒，自己受伤 -50%'],['坦克生命 +15%',{f:'tank',hp:.15}],[['厚锻','多持续 1 秒'],['烫手','打 TA 的敌人被灼烧'],['铸盾','结束时所有坦克获得 15% 生命的护盾'],['炉心','把期间受到的伤害的 20% 炸给周围敌人']],(B,u,k,t)=>{const d=(t(1)?5:4)*k;u.took=0;u.hot=t('a')?d:0;B.wave(u.x,u.y,150,'#ff8a1f');for(const q of B.near(u,170))q.taunt={u,t:d};B.buff(u,{dr:.5},d);B.later(d,()=>{if(t('b'))for(const q of B.allies())if(q.d.role=='tank')B.shield(q,q.max*.15,6,{});if(t(3)&&u.hp>0){B.boom(u.x,u.y,90);for(const q of B.near(u,90))B.raw(u,q,u.took*.2)}})});
add('lanpopo','B','mag','蛊婆','蓝婆婆',['万蛊',18,'所有敌人中毒 6 秒，每秒受到 0.6 倍伤害'],['所有持续伤害 +20%',{dot:.2}],[['养蛊','多持续 2 秒'],['传染','毒死的敌人把毒传给附近'],['蚀骨','中毒的敌人攻击 -15%'],['蛊王','中毒的敌人倒下时爆炸，造成 2 倍伤害']],(B,u,k,t)=>{const d=t(1)?8:6;B.wave(u.x,u.y,320,'#8fd63f');for(const q of B.foes()){B.dot(u,q,.6*k,d,'poison',{spread:t('a'),boom:t(3)?2*k:0});if(t('b'))B.buff(q,{atk:-.15},d)}});
add('jinmandou','B','sup','游商','金满斗',['撒币',15,'花 20 金币，全军攻击 +25%，持续 6 秒'],['击杀金币 +20%',{coin:.2}],[['讨价还价','只花 10 金币'],['利滚利','撒币期间击杀金币翻倍'],['雇佣','再召来 2 个林风弓手，只打这一场'],['财大气粗','每带 100 金币，全军攻击 +2%，最多 +20%']],(B,u,k,t)=>{const p=t(1)?10:20;if(!B.pay(p))return false;B.wave(u.x,u.y,260,'#ffcf3f');B.snd('coin');for(const q of B.allies())B.buff(q,{atk:.25*k},6);if(t('a'))B.rich(6);if(t('b'))for(const i of[-1,1])B.summon('bow',u.x+i*22,u.y+10,u,{})});
add('huiren','B','sin','猎魔人','灰刃',['银索',14,'把最后排的一个敌人拉过来，造成 4 倍伤害'],['全军对 Boss 伤害 +12%',{boss:.12}],[['银粉','银索对 Boss 伤害 +30%'],['断筋','目标移速 -50%'],['双索','一次拉 2 个'],['处刑','拉来的敌人生命低于 25% 时直接击杀，Boss 除外']],(B,u,k,t)=>{for(const q of B.foes().sort((a,b)=>a.y-b.y).slice(0,t('b')?2:1)){B.beam(u,q,'#dfe6ee');B.hit(u,q,4*k*(q.d.big&&t(1)?1.3:1));if(!q.d.boss&&q.hp>0){B.dash(q,{x:u.x+B.R(-18,18),y:u.y-32},1);if(t('a'))B.buff(q,{spd:-.5},4);if(t(3)&&!q.d.big&&q.hp<q.max*.25)B.kill(u,q)}}});
add('xiaoman','B','arc','风筝匠','小满',['顺风',18,'全军攻速 +30%，持续 6 秒'],['射手攻速 +12%',{f:'arc',rate:.12}],[['高飞','多持续 1.5 秒'],['借势','顺风时远程兵射程 +30'],['疾走','顺风时近战兵移速 +40%'],['东风','顺风时箭会多穿过 1 个敌人']],(B,u,k,t)=>{const d=t(1)?7.5:6;B.wave(u.x,u.y,300,'#bff3ff');for(const q of B.allies())B.buff(q,{rate:.3*k,rng:t('a')&&q.d.rng?30:0,spd:t('b')&&!q.d.rng?.4:0,thru:t(3)?1:0},d)});
add('laopan','B','tank','石匠','老磐',['筑墙',20,'在前排立一段石墙挡 8 秒，墙的生命是自己的 60%'],['坦克护甲 +15',{f:'tank',ar:15}],[['夯土','墙的生命 +30%'],['尖刺','墙反弹 20% 伤害'],['碎石','墙倒下时造成 3 倍范围伤害'],['长城','一次立三段墙']],(B,u,k,t)=>{const y=B.front()-26;for(const i of t(3)?[-1,0,1]:[0])B.summon('wall',(t(3)?B.CX():u.x)+i*62,y,u,{life:8,hp:u.max*.6*(t(1)?1.3:1)*k,refl:t('a')?.2:0,end:t('b')?3*k:0,drop:1});B.snd('boom')});
add('azhuo','B','war','剑痴','阿拙',['一剑',14,'对一个敌人造成 9 倍伤害'],['战士暴击率 +8%',{f:'war',crit:.08}],[['苦练','每出一剑，本场伤害 +10%'],['剑气','对目标周围造成一半伤害'],['收剑','击杀后返还一半冷却'],['无剑','每场第 3 剑开始必定暴击']],(B,u,k,t)=>{const q=B.strong();if(!q)return;const m=9*k*(t(1)?1+.1*(u.casts-1):1),o={crit:t(3)&&u.casts>2};B.dash(u,q);B.slash(q.x,q.y);if(t('a'))for(const e of B.near(q,70))if(e!=q)B.hit(u,e,m/2,o);B.hit(u,q,m,o);if(t('b')&&q.hp<=0)u.sk*=.5});
add('aying','B','sup','提灯人','阿萤',['引路灯',16,'放一盏灯 8 秒，灯下友军每秒回 4% 生命'],['所有治疗效果 +12%',{heal:.12}],[['添油','多亮 2 秒'],['暖光','灯下友军攻击 +15%'],['驱寒','灯下友军不会被冰冻'],['万家灯火','一次放三盏灯']],(B,u,k,t)=>{const h=B.hurtest()||u;for(const i of t(3)?[-1,0,1]:[0])B.area({x:h.x+i*95,y:h.y-8,r:82,d:t(1)?10:8,side:0,kind:'lamp',f:q=>{B.heal(q,q.max*.02*k,1);if(t('a'))B.buff(q,{atk:.15},.7,'lamp');if(t('b'))q.warm=.7}})});
add('tuoke','B','sin','雪橇手','托克',['犬阵',15,'6 只雪橇犬冲过全场，每只造成 2 倍伤害'],['刺客攻击 +10%、移速 +15%',{f:'sin',atk:.1,spd:.15}],[['头犬','多 2 只'],['撕咬','命中的敌人流血 4 秒'],['拖拽','把敌人后排拖到前面'],['雪夜','放完后刺客隐身 3 秒，不会被攻击']],(B,u,k,t)=>{const n=t(1)?8:6;for(let i=0;i<n;i++)B.dog(u,i,n,q=>{B.hit(u,q,2*k);if(t('a'))B.dot(u,q,.3*k,4,'bleed')});if(t('b')){const y=B.foeFront();for(const q of B.foes().filter(q=>q.d.row>0))B.dash(q,{x:q.x,y},1)}if(t(3))for(const q of B.allies())if(q.d.role=='sin')q.hide=3});
add('pixiaoli','B','mag','雷公学徒','霹小雳',['连环雷',15,'在敌人之间跳 12 次，每次 1.5 倍伤害'],['法师攻击 +15%',{f:'mag',atk:.15}],[['导线','多跳 4 次'],['麻痹','每跳 20% 几率打晕 1 秒'],['过载','重复击中同一目标，伤害每次 +10%'],['雷云','之后 5 秒，每秒再落一道 1.5 倍的雷']],(B,u,k,t)=>{let from=u,seen=new Map();const n=t(1)?16:12;for(let i=0;i<n;i++)B.later(i*.07,()=>{const L=B.foes().filter(q=>q!=from).sort((a,b)=>Math.hypot(a.x-from.x,a.y-from.y)-Math.hypot(b.x-from.x,b.y-from.y)).slice(0,4),q=L.length?B.pick(L):B.any();if(!q)return;const s=seen.get(q)||0;seen.set(q,s+1);B.bolt(from,q);B.hit(u,q,1.5*k*(t('b')?1+.1*s:1));if(t('a')&&Math.random()<.2)B.stun(q,1);from=q});if(t(3))for(let i=1;i<6;i++)B.later(i+n*.07,()=>{const q=B.any();if(q){B.bolt({x:q.x+20,y:q.y-230},q);B.hit(u,q,1.5*k)}})});

add('amu','C','war','新兵队长','阿木',['集合',20,'召来 4 个獠牙斧兵，只打这一场'],['普通兵种攻击 +8%',{f:'t0',atk:.08}],[['点名','多召 1 个'],['老带新','召来的兵生命 +30%'],['人海','冷却 -4 秒'],['紧急集合','每场开战自动放一次']],(B,u,k,t)=>{const n=t(1)?5:4;for(let i=0;i<n;i++)B.summon('axe',u.x+(i-(n-1)/2)*25,u.y+18,u,{k:k*(t('a')?1.3:1),ak:k,drop:1+i*.05});if(t('b'))u.sk-=4*(u.sk/20)});
add('xiaodeng','C','mag','见习法师','小灯',['火花',12,'连发 3 个火球，每个 2 倍范围伤害'],['法师攻击 +8%',{f:'mag',atk:.08}],[['添柴','多 1 个火球'],['余烬','命中后灼烧 3 秒'],['手忙脚乱','20% 几率再放一次'],['大火球','最后一个火球变成 8 倍伤害']],(B,u,k,t)=>{const go=()=>{const n=t(1)?4:3;for(let i=0;i<n;i++)B.later(i*.18,()=>{const q=B.cluster();if(q)B.fly(u,q,i==n-1&&t(3)?'bigfire':'fire',0,()=>{const r=i==n-1&&t(3)?64:48;B.boom(q.x,q.y,r);for(const e of B.near(q,r)){B.hit(u,e,(i==n-1&&t(3)?8:2)*k);if(t('a'))B.dot(u,e,.3*k,3,'burn')}})})};go();if(t('b')&&Math.random()<.2)B.later(.9,go)});
add('laochai','C','arc','猎户','老柴',['捕兽网',15,'定住一片敌人 2 秒'],['射手攻速 +8%',{f:'arc',rate:.08}],[['结实的网','多定 0.5 秒'],['倒钩','网里的敌人受伤 +20%'],['大网','范围 +40%'],['老手','一次网住 5 个以上，返还一半冷却']],(B,u,k,t)=>{const p=B.cluster();if(!p)return;const r=t('b')?106:76,d=(t(1)?2.5:2)*k,L=B.near(p,r);B.net(p.x,p.y,r,d);for(const q of L){B.stun(q,d);if(t('a'))B.buff(q,{vul:.2},d)}if(t(3)&&L.length>=5)u.sk*=.5});
add('doudou','C','sup','药童','豆豆',['小药瓶',12,'为生命最低的 5 个友军回复 30% 生命'],['所有治疗效果 +8%',{heal:.08}],[['多带几瓶','多治 2 个'],['甜味','被治的友军攻速 +10%，持续 5 秒'],['苦味','被治的友军护甲 +10，持续 5 秒'],['对症下药','对生命低于 20% 的友军效果翻倍']],(B,u,k,t)=>{B.allies().sort((a,b)=>a.hp/a.max-b.hp/b.max).slice(0,t(1)?7:5).forEach((q,i)=>B.fly(u,q,'vial',i*.06,()=>{if(q.hp<=0)return;B.heal(q,q.max*.3*k*(t(3)&&q.hp<q.max*.2?2:1));if(t('a'))B.buff(q,{rate:.1},5);if(t('b'))B.buff(q,{ar:10},5)}))});
add('dashao','C','tank','厨子','大勺',['开饭',18,'全军回复 12% 生命，攻击 +10%，持续 5 秒'],['全军生命 +5%',{hp:.05}],[['加餐','回复再加 4%'],['辣椒','攻击加成再加 6%'],['热汤','之后 5 秒每秒回 2%'],['满汉全席','每场第一次开饭效果翻倍']],(B,u,k,t)=>{const m=k*(t(3)&&u.casts==1?2:1);B.wave(u.x,u.y,260,'#ffb86b');for(const q of B.allies()){B.heal(q,q.max*(t(1)?.16:.12)*m);B.buff(q,{atk:(t('a')?.16:.1)*m,regen:t('b')?.02*m:0},5)}});
add('laobang','C','sup','更夫','老梆',['敲锣',15,'所有敌人攻速 -20%，持续 5 秒'],['每场前 5 秒敌人移速 -15%',{eopen:.15}],[['响锣','多持续 1 秒'],['惊醒','同时解除友军身上的控制'],['震耳','敌人前排晕 0.8 秒'],['三更','每第 3 次敲锣，全场敌人晕 1.5 秒']],(B,u,k,t)=>{B.wave(u.x,u.y,320,'#ffcf3f');B.snd('boom');const L=B.foes(),f=B.foeFront();for(const q of L){B.buff(q,{rate:-.2*k},t(1)?6:5);if(t('b')&&q.y>f-45)B.stun(q,.8);if(t(3)&&u.casts%3==0)B.stun(q,1.5)}if(t('a'))for(const q of B.allies())B.cleanse(q)});
add('shitou','C','war','矿工','石头',['炸药包',16,'扔向敌群，造成 4 倍范围伤害'],['每个宝箱多开 1 块强化石',{stone:1}],[['足料','爆炸范围 +25%'],['松土','命中的敌人护甲 -30%，持续 5 秒'],['连爆','再炸一次，造成 1.5 倍伤害'],['挖到宝','被炸倒的敌人多掉 50% 金币']],(B,u,k,t)=>{const p=B.cluster();if(!p)return;const r=t(1)?80:64,o={gold:t(3)?1.5:1};B.fly(u,p,'tnt',0,()=>{const x=p.x,y=p.y,b=m=>{B.boom(x,y,r);for(const q of B.near({x,y},r)){B.hit(u,q,m*k,o);if(t('a'))B.buff(q,{arm:-.3},5)}};b(4);if(t('b'))B.later(.5,()=>b(1.5))})});
add('aling','C','sin','信使','阿翎',['急行',14,'全军移速 +40%，持续 5 秒'],['全军移速 +8%',{spd:.08}],[['轻装','多持续 1 秒'],['抢先','急行中的第一次攻击伤害 +30%'],['绕后','自己闪到敌人后排，造成 3 倍伤害'],['八百里加急','每场开战自动急行，并且攻速 +10%']],(B,u,k,t)=>{B.wave(u.x,u.y,240,'#bff3ff');for(const q of B.allies()){B.buff(q,{spd:.4*k,rate:t(3)?.1:0},t(1)?6:5);if(t('a'))q.rush=.3}if(t('b')){const q=B.foes().sort((a,b)=>a.y-b.y)[0];if(q){B.dash(u,q);B.slash(q.x,q.y);B.hit(u,q,3*k)}}});
add('aou','C','mag','木偶匠','阿偶',['替身木偶',16,'放一个木偶引开敌人，生命是自己的 150%'],['坦克生命 +8%',{f:'tank',hp:.08}],[['硬木','木偶生命 +30%'],['炸偶','木偶倒下时造成 3 倍范围伤害'],['双偶','放两个，生命各减半'],['提线','木偶也会攻击，攻击是自己的一半']],(B,u,k,t)=>{const two=t('b'),y=B.front()-22;for(const i of two?[-1,1]:[0])B.summon('puppet',u.x+i*34,y,u,{life:12,hp:u.max*1.5*(t(1)?1.3:1)*k/(two?2:1),atk:t(3)?u.atk*.5:0,end:t('a')?3*k:0,drop:1})});
add('laowang','C','arc','渔夫','老网',['甩竿',13,'钓起一个小型敌人砸向敌群，造成 3 倍范围伤害'],['击杀金币 +6%',{coin:.06}],[['粗线','也能钓中型敌人'],['大鱼','砸下的伤害 +50%'],['连竿','30% 几率马上再甩一次'],['鱼汛','一次钓三个']],(B,u,k,t)=>{const go=()=>{const L=B.foes().filter(q=>q.d.r<(t(1)?20:13)).sort(()=>Math.random()-.5).slice(0,t(3)?3:1);if(!L.length)L.push(null);for(const q of L){const p=B.cluster();if(!p)return;const x=p.x,y=p.y;if(q){B.beam(u,q,'#bff3ff');B.hook(q,x,y)}B.later(.5,()=>{B.boom(x,y,56);for(const e of B.near({x,y},56))B.hit(u,e,3*k*(t('a')?1.5:1))})}};go();if(t('b')&&Math.random()<.3)B.later(.8,go)});
add('shigan','C','war','拳馆弟子','石敢',['连拳',12,'对一个敌人连打 6 拳，每拳 1 倍伤害'],['战士生命 +8%',{f:'war',hp:.08}],[['加练','多打 2 拳'],['寸劲','最后一拳打晕 1 秒'],['借力','每拳回复 2% 生命'],['出师','连拳时不会被控制，伤害 +30%']],(B,u,k,t)=>{let q=B.closest(u);if(!q)return;const n=t(1)?8:6;if(t(3))u.imm=n*.1+.3;for(let i=0;i<n;i++)B.later(i*.1,()=>{if(u.hp<=0)return;if(!q||q.hp<=0)q=B.closest(u);if(!q)return;if(Math.hypot(q.x-u.x,q.y-u.y)>q.d.r+40)B.dash(u,q);u.sw=1;B.puff(q.x,q.y-14,'#fff',3,90);B.hit(u,q,k*(t(3)?1.3:1));if(t('b'))B.heal(u,u.max*.02);if(i==n-1&&t('a'))B.stun(q,1)})});
add('aheng','C','sup','采药女','阿蘅',['迷烟',16,'放一片烟 5 秒，烟里的敌人有 40% 几率打空'],['全军每秒回复 0.3% 生命',{regen:.003}],[['浓烟','范围 +25%'],['呛人','烟里的敌人每秒受 0.5 倍伤害'],['障眼','烟里的友军 20% 几率躲开攻击'],['迷魂','刚放出时，烟里的敌人互相攻击 2 秒']],(B,u,k,t)=>{const p=B.cluster();if(!p)return;const r=t(1)?112:90,a={x:p.x,y:p.y+14,r,d:5,kind:'smoke'};B.area({...a,side:1,f:q=>{B.buff(q,{miss:.4*k},.7,'smoke');if(t('a'))B.hit(u,q,.25*k)}});if(t('b'))B.area({...a,side:0,kind:'',f:q=>B.buff(q,{dodge:.2},.7,'smoke')});if(t(3))for(const q of B.near(a,r))if(!q.d.boss)q.charm=2});
add('dazhuang','C','tank','城门卒','大壮',['顶住',16,'自己获得 40% 生命的护盾，前排受伤 -15%，持续 5 秒'],['坦克护甲 +8',{f:'tank',ar:8}],[['站稳','护盾再加 10% 生命'],['盾击','释放时推开身前敌人'],['同袍','身后友军回复 8% 生命'],['一夫当关','剩下的兵不到一半时，护盾翻倍']],(B,u,k,t)=>{const L=B.allies();B.shield(u,u.max*(t(1)?.5:.4)*k*(t(3)&&L.length<B.start()/2?2:1),5,{});B.wave(u.x,u.y,120,'#9fd0ff');for(const q of L){if(q.d.row<=0)B.buff(q,{dr:.15},5);if(t('b')&&q.y>u.y)B.heal(q,q.max*.08)}if(t('a'))for(const q of B.near(u,95))B.push(q,u,260)});
add('xiaotang','C','mag','冰糖匠','小糖',['糖衣',14,'冻住最强的一个敌人 3 秒，对 Boss 是 1 秒'],['所有敌人移速 -5%',{eslow:.05}],[['厚糖','多冻 0.5 秒'],['碎糖','解冻时造成 3 倍伤害'],['分糖','一次冻 2 个'],['糖雨','每场第一次糖衣冻住 5 个']],(B,u,k,t)=>{const n=t(3)&&u.casts==1?5:t('b')?2:1;B.snd('ice');B.foes().sort((a,b)=>b.hp-a.hp).slice(0,n).forEach(q=>{const d=((q.d.boss?1:3)+(t(1)?.5:0))*k;B.beam(u,q,'#ffc4e6');q.frz=Math.max(q.frz,d);if(t('a'))B.later(d,()=>q.hp>0&&B.hit(u,q,3*k))})});
return H})();
const HEROES=Object.keys(HERO);
for(const h of Object.values(HERO)){const g=GRADE[h.g],r=HROLE[h.role],o=ROLE[h.role];D[h.id]={n:h.n,role:h.role,hero:1,hp:g.hp*r[0],atk:g.atk*r[1],cd:r[2],rng:r[3],splash:r[4]||undefined,shot:h.role=='mag'?({pixiaoli:'wisp',cangyin:'ice',xiaotang:'ice',lanpopo:'leaf'}[h.id]||'fire'):h.role=='sup'?'leaf':undefined,r:h.role=='tank'?17:14,s:1.08,spd:o.spd,ar:o.ar,mr:o.mr+HCRIT.mr[h.g],crit:o.crit+HCRIT.rate[h.g],cdmg:HCRIT.role[h.role]+HCRIT.dmg[h.g],row:o.row,n1:1}}
// 双管霰弹枪：mag 弹匣，load 装填秒数，cd 两枪间隔，pel 每枪弹丸数，pm 每颗倍数，fan 散开角度；pcd 只用来算战力
Object.assign(D.kuangtu,{hp:GRADE.S.hp*.9,rng:115,row:1,spd:62,ar:12,cd:.5,mag:2,load:1.7,pel:6,pm:.58,fan:.62,pcd:1});

D.langren.rage=100;
// 悍将：fury 战意上限，sweep 横扫[倍数,半径]
// 酒神：没喝酒时单体，喝了酒 wineR 是爆炸半径
Object.assign(D.jiushen,{atk:D.jiushen.atk*.8,splash:undefined,shot:'wine',wineR:58,cd:1.05,rng:260,pcd:.8});
Object.assign(D.hanjiang,{fury:10,sweep:[3.5,80],r:16,pcd:.7});

/* ---------- 英雄形象：共用身体骨架，头饰、衣着、武器各不相同 ---------- */
(()=>{const{S,E,L,A}=Art;
const pole=(c,a,b,f='#9b6a3c',w=3.5)=>{L(c,`M0,${a}L0,${b}`,INK,w+4);L(c,`M0,${a}L0,${b}`,f,w)};
const blade=(c,h=34,w=5,f='#dfe6ee',g='#ffcf3f')=>{S(c,`M${-w},-5L${-w},${-h}L0,${-h-9}L${w},${-h}L${w},-5Z`,f);L(c,`M0,-9L0,${-h}`,'#fff',2);L(c,'M-9,-4L9,-4',INK,8);L(c,'M-8,-4L8,-4',g,3.6);L(c,'M0,-2L0,7',INK,6);L(c,'M0,-2L0,6','#6b4428',2.6)};
const spear=(c,f='#dfe6ee',t='#e2432f')=>{pole(c,18,-34,'#6b4428');S(c,'M-6,-34L0,-54L6,-34L0,-30Z',f);S(c,'M-6,-31L6,-31L3,-22L-4,-23Z',t,2.2)};
const orb=(c,f,l='#fff')=>{pole(c,16,-20,'#6b4428');E(c,0,-28,9,9,f);E(c,-3,-31,3,3,l,0)};
const W={
drum(c){L(c,'M0,6L0,-20',INK,8);L(c,'M0,6L0,-20','#c98a3f',4);E(c,0,-25,7,7,'#e2432f')},
herb(c){pole(c,16,-24,'#6b8f3a');S(c,'M0,-22C-16,-26 -14,-40 -2,-42C-2,-34 0,-30 0,-22ZM0,-24C4,-38 14,-42 20,-36C18,-28 10,-22 0,-24Z','#8fdc5a');E(c,1,-42,5,5,'#ff9ac0',2.4)},
claw(c){for(const k of[-5,0,5])S(c,`M${k-2},-4L${k+3},-24L${k+3},-3Z`,'#cfd6dd',2.2);E(c,0,0,7,6,'#3a3550')},
silk(c){L(c,'M0,2C22,-6 6,-24 24,-32C34,-36 30,-46 20,-44',INK,11);L(c,'M0,2C22,-6 6,-24 24,-32C34,-36 30,-46 20,-44','#ff5a5a',6);L(c,'M2,0C20,-8 8,-22 22,-30','#ffb0a0',2)},
xbow(c){L(c,'M-8,4L16,-6',INK,10);L(c,'M-8,4L16,-6','#8a5a2b',5);L(c,'M8,-22C20,-14 24,2 16,14',INK,7);L(c,'M8,-22C20,-14 24,2 16,14','#cfd6dd',3);L(c,'M8,-22L0,0L16,14','#efe6d2',1.6)},
glaive(c){pole(c,20,-26,'#2f5f9a');S(c,'M-4,-24C-12,-42 -2,-56 12,-60C8,-48 14,-36 4,-24Z','#bfe9ff');L(c,'M2,-30C0,-42 4,-50 8,-54','#fff',2)},
astro(c){E(c,4,-10,13,13,'#ffcf3f');E(c,4,-10,8,8,'#2f2766',2.4);L(c,'M4,-17L4,-3M-3,-10L11,-10','#ffe9a0',1.8);E(c,4,-10,2.4,2.4,'#fff',0)},
bell(c){pole(c,16,-16,'#6b4428');S(c,'M-11,-14C-11,-34 11,-34 11,-14L14,-10L-14,-10Z','#ffcf3f');E(c,0,-9,3.4,3.4,'#e39a1c',2);L(c,'M-7,-20L7,-20','#b8741a',2)},
paw(c){E(c,0,-4,10,10,'#fff');for(const k of[-7,0,7])S(c,`M${k-3},-11L${k+1},-21L${k+3},-10Z`,'#ffcf3f',2)},
harp(c){S(c,'M-6,8C-16,-14 -8,-34 14,-34C6,-28 4,-20 6,-10C6,0 0,8 -6,8Z','#7fe0d6');S(c,'M-4,2C-9,-12 -4,-24 6,-28C1,-20 1,-10 1,-3Z','#24526a',0);L(c,'M-4,-14L-1,2M0,-22L1,-4','#fff',1.4)},
lance(c){S(c,'M-6,-4L0,-56L6,-4Z','#cfd6dd');L(c,'M-4,-18L4,-24M-3,-30L3,-36','#e2432f',2.6);S(c,'M-10,-4L10,-4L6,3L-6,3Z','#ffcf3f');L(c,'M0,3L0,12',INK,7);L(c,'M0,3L0,11','#6b4428',3)},
long(c){L(c,'M-3,-26L-3,26','#efe6d2',1.4);L(c,'M-3,-26C6,-22 14,-10 10,0C14,10 6,22 -3,26',INK,8);L(c,'M-3,-26C6,-22 14,-10 10,0C14,10 6,22 -3,26','#2f9a8a',4)},
hammer(c){pole(c,10,-22,'#6b4428',4.5);S(c,'M-15,-36L15,-36L17,-20L-15,-20Z','#7d8694');S(c,'M-15,-36L-8,-36L-8,-20L-15,-20Z','#ff8a1f',2.6)},
gourd(c){pole(c,16,-14,'#5b7a3a');E(c,0,-18,10,9,'#8fd63f');E(c,0,-31,6.5,6.5,'#8fd63f');S(c,'M-3,-37L0,-44L4,-37Z','#6b4428',2.2);E(c,-3,-20,2.4,2.4,'#e9ffd0',0)},
bag(c){S(c,'M-11,6C-19,-10 -8,-18 -4,-20L6,-20C12,-16 20,-8 12,6Z','#c98a3f');L(c,'M-5,-20L7,-20','#e2432f',4);E(c,1,-6,5.4,5.4,'#ffcf3f',2.2);S(c,'M-6,-22L-9,-29L0,-25L8,-30L7,-22Z','#c98a3f',2.4)},
sickle(c){pole(c,8,-14,'#4a4458');S(c,'M-3,-12C-4,-34 14,-38 26,-28C14,-28 8,-22 5,-11Z','#dfe6ee')},
kite(c){L(c,'M0,2C6,-8 -4,-14 4,-24','#efe6d2',1.6);S(c,'M4,-22L-8,-38L6,-58L20,-40Z','#58c4f0');L(c,'M6,-58L4,-22M-8,-38L20,-40',INK,2);S(c,'M6,-58L20,-40L5,-39Z','#ffcf3f',2)},
chisel(c){pole(c,10,-16,'#9b6a3c',4.5);S(c,'M-13,-32L13,-32L13,-15L-13,-15Z','#b5aea1');L(c,'M-8,-27L2,-27','#fff',2)},
sword(c){blade(c,42,4)},
lamp(c){L(c,'M0,8L0,-30L14,-34',INK,7);L(c,'M0,8L0,-30L14,-34','#6b4428',3);S(c,'M7,-28L21,-28L23,-10L5,-10Z','#ffe066');L(c,'M7,-28L21,-28M5,-10L23,-10','#e2432f',4);E(c,14,-19,3.6,5,'#fff',0)},
whip(c){L(c,'M0,4L4,-8C22,-22 -6,-30 12,-44',INK,7);L(c,'M0,4L4,-8C22,-22 -6,-30 12,-44','#a86a35',3)},
volt(c){pole(c,16,-16,'#4a4f9a');S(c,'M2,-14L-9,-32L-1,-31L-5,-50L13,-28L4,-29L9,-15Z','#ffe066')},
flag(c){pole(c,18,-46,'#9b6a3c');S(c,'M1,-46C12,-52 18,-40 30,-45L28,-24C18,-20 12,-30 1,-24Z','#e2432f');E(c,14,-35,4.4,4.4,'#ffcf3f',2)},
wand(c){pole(c,8,-20,'#9b6a3c',3);S(c,'M0,-38L4,-28L14,-27L6,-20L9,-10L0,-16L-9,-10L-6,-20L-14,-27L-4,-28Z','#ffcf3f',2.6)},
net(c){pole(c,14,-14,'#9b6a3c');E(c,2,-26,13,11,'#cdb98a80');L(c,'M-8,-31L13,-22M-9,-22L12,-32M2,-37L2,-15','#6b4428',1.6)},
vial(c){S(c,'M-4,-20L4,-20L4,-11C14,-4 10,8 0,8C-10,8 -14,-4 -4,-11Z','#dff8ff');S(c,'M-9,-2L9,-2C9,6 4,7 0,7C-5,7 -9,5 -9,-2Z','#ff6f91',0);L(c,'M-4,-22L4,-22','#8a5a2b',5)},
ladle(c){pole(c,12,-24,'#8a5a2b',4);S(c,'M-14,-34L14,-34C14,-18 -14,-18 -14,-34Z','#aeb6bf');E(c,0,-34,14,4,'#ff9d4a',2.4)},
gong(c){E(c,3,-8,14,15,'#ffcf3f');E(c,3,-8,8,9,'#e8a82a',2);E(c,3,-8,2.6,3,'#fff0b0',0);L(c,'M-4,-21L10,-21','#e2432f',3)},
pick(c){pole(c,12,-26,'#9b6a3c',4);L(c,'M-19,-19C-12,-34 12,-34 19,-19',INK,10);L(c,'M-19,-19C-12,-34 12,-34 19,-19','#aeb6bf',5)},
letter(c){S(c,'M-12,-18L14,-18L14,0L-12,0Z','#fff6e0');L(c,'M-12,-18L1,-8L14,-18',INK,2);E(c,1,-8,3.6,3.6,'#e2432f',1.8)},
doll(c){L(c,'M-8,-34L10,-34',INK,6);L(c,'M-8,-34L10,-34','#c98a3f',2.6);L(c,'M-6,-33L-4,-12M8,-33L6,-12','#efe6d2',1.4);E(c,1,-14,6,6,'#e8c08a',2.4);S(c,'M-5,-8L7,-8L9,3L-7,3Z','#4c9a4a',2.4);E(c,-1,-14,1,1.4,INK,0);E(c,4,-14,1,1.4,INK,0)},
rod(c){L(c,'M0,10L8,-52',INK,6);L(c,'M0,10L8,-52','#b98a4a',2.8);L(c,'M8,-52C20,-46 22,-30 20,-16','#efe6d2',1.4);S(c,'M14,-16C20,-24 28,-20 26,-10L30,-4L20,-6C16,-8 14,-12 14,-16Z','#6fd0ff',2.2)},
fist(c){E(c,1,-3,9,8.5,'#e2432f');L(c,'M-3,-7L-3,-2M2,-8L2,-3','#8f2f22',2)},
basket(c){S(c,'M-13,-10L13,-10L9,7L-9,7Z','#c98a3f');L(c,'M-11,-3L11,-3','#8a5a2b',2);S(c,'M-10,-10C-14,-22 -4,-22 -3,-14C-2,-26 8,-24 6,-13C12,-22 16,-14 11,-10Z','#7ed957',2.2)},
hall(c){pole(c,20,-36,'#6b4428');S(c,'M-5,-34L0,-54L5,-34Z','#dfe6ee');S(c,'M4,-40C16,-44 18,-26 4,-24Z','#dfe6ee',2.6)},
moon(c){c.scale(.84,.84);L(c,'M0,8L0,-6',INK,8);L(c,'M0,8L0,-6','#6b4428',4);S(c,'M-4,-7C-20,-26 -8,-50 16,-52C2,-42 0,-26 9,-10Z','#dfe8f4');L(c,'M-3,-12C-13,-26 -7,-40 5,-47','#fff',2);S(c,'M-9,-8L11,-8L9,-3L-7,-3Z','#ffcf3f',2.4)},
gun(c){c.save();c.rotate(-.25);S(c,'M-3,-5L-12,-2L-24,7L-20,15L-8,8L3,4Z','#8a4a2a');L(c,'M-19,9L-9,3','#c98a5a',2);for(const y of[-6.4,-1.2]){L(c,`M4,${y}L42,${y}`,INK,8.4);L(c,`M4,${y}L42,${y}`,y<-3?'#aab4c2':'#7d8796',4.6)}L(c,'M8,-7.4L40,-7.4','#ffffffb0',1.4);S(c,'M-4,-9.4L9,-9.4L9,3L-2,3.400Z','#5b6478',2.4);S(c,'M14,.8L29,.8L27,5.4L15,5.400Z','#8a4a2a',2.4);S(c,'M38,-10.6L42.500,-10.6L42.500,3L38,3Z','#ffcf3f',1.8);E(c,2.500,-3,2,2,'#ffcf3f',1.4);c.restore()},
dao(c){pole(c,22,-6,'#5a2a2a',5);for(const y of[8,14,20])L(c,`M-3,${y}L3,${y-2}`,'#ffcf3f',2);S(c,'M-6,-6C-9,-22 -10,-40 -6,-58L4,-66C15,-54 20,-34 13,-6Z','#d5dde8');S(c,'M7,-7C13,-28 12,-46 4,-64C14,-54 20,-34 13,-6Z','#fff',0);S(c,'M-6,-8C-8,-22 -9,-38 -6,-54L-2,-55C-4,-38 -3,-22 -1,-8Z','#7f8ca3',0);for(const y of[-22,-34,-46]){c.lineWidth=5;c.strokeStyle=INK;c.beginPath();c.arc(-9,y,4,0,7);c.stroke();c.lineWidth=2.200;c.strokeStyle='#ffcf3f';c.stroke()}S(c,'M-12,-8L16,-8L13,0L-9,0Z','#ffcf3f',2.6);E(c,2,-4,2.600,2.600,'#e2432f',1.4);S(c,'M-3,22L3,22L6,34L0,30L-6,35Z','#e2432f',2)},
jug(c){c.scale(.86,.86);S(c,'M-3,4C-20,4 -20,-19 -5,-21C-11,-32 -5,-38 0,-38C6,-38 12,-32 6,-21C21,-19 20,4 4,4Z','#8fe0c8');S(c,'M4,3C17,2 18,-16 7,-19C12,-12 11,-3 4,3Z','#4fae9c',0);L(c,'M-11,-11C-11,-15 -9,-17 -7,-18M-4,-31C-3,-34 -1,-35 0,-35','#fff',2.4);S(c,'M-3,-38L-2.500,-44L3.500,-44L4,-38Z','#ffcf3f',2.2);L(c,'M-7,-21L8,-21',INK,7);L(c,'M-7,-21L8,-21','#ffcf3f',4);L(c,'M8,-20C15,-18 13,-10 18,-7M7,-20C10,-14 7,-10 10,-5','#e2432f',2.8);E(c,0,-8,6,6,'#ffcf3f',2);S(c,'M1,-13C-5,-12 -5,-4 1,-3C-2,-6 -2,-10 1,-13Z','#fff',0)},
candy(c){pole(c,14,-46,'#d8b070',2.4);for(const k of[0,1,2])E(c,0,-14-k*13,7.5,7,'#ff5a5a',2.6),E(c,-2.4,-16-k*13,2,2,'#fff',0)}};
// 头饰
const T={
sage(c,f,g){S(c,'M-2,-48C-10,-52 -9,-60 -3,-63C-10,-66 -20,-64 -26,-57C-24,-70 -8,-76 3,-69C12,-66 14,-54 5,-48Z',f);L(c,'M-19,-64C-13,-69 -4,-70 2,-66','#fff6c8',2);L(c,'M-6,-61C-2,-62 3,-60 6,-56','#d9962a',1.600);
L(c,'M-14,-56L19,-58',INK,4.600);L(c,'M-14,-56L19,-58','#fff2c0',2);E(c,20,-58,2.600,2.600,g,1.600);for(const k of[-1,1])S(c,`M${1+k*2},-46C${1+k*3},-54 ${1+k*9},-58 ${1+k*14},-57C${1+k*14},-51 ${1+k*11},-46 ${1+k*7},-45Z`,g,2.200);S(c,'M1,-45C-7,-48 -6,-57 1,-63C8,-57 9,-48 1,-45Z','#fff',2.200);L(c,'M1,-58L1,-51',g,2);S(c,'M-10,-47C-4,-50 6,-50 12,-47L11,-43.500C5,-46 -3,-46 -9,-43.500Z','#ffcf3f',2.200);
S(c,'M3,-41C-2,-39 -7,-36 -9,-29C-10,-21 -10,-14 -15,-5C-16,-9 -17,-11 -18,-13C-21,-10 -24,-9 -27,-9C-22,-15 -21,-21 -20,-29C-20,-42 -10,-49 1,-48.500C11,-49 18,-43 18,-33C18.500,-26 17,-20 22,-13C18,-13 17,-12 16,-7C12,-13 13,-20 12.500,-26C12,-29 11,-31 10,-33L9,-29.500C8,-34 6,-38 3,-41Z',f);S(c,'M4,-42C-1,-40 -5,-36 -6.500,-30C-3,-32 0,-33.500 1.500,-37C2,-35 2.500,-34 3.500,-33C4,-36 4.500,-39 4,-42Z',f,2);
L(c,'M-15,-36C-17,-28 -15,-20 -18,-15M15.500,-34C16,-27 15,-20 17,-15M-12,-31C-13,-24 -13,-17 -14.500,-11','#d08a20',1.600);L(c,'M-13,-41C-10,-45 -6,-46 -2,-46','#fff6c8',2.600)},
short(c,f){S(c,'M-13,-24C-19,-44 14,-50 14,-29C8,-33 -3,-36 -6,-29C-8,-25 -10,-22 -13,-24Z',f)},
long(c,f){S(c,'M-14,-12C-22,-44 -4,-48 2,-47C14,-46 17,-34 14,-27C8,-34 -3,-36 -6,-26C-7,-18 -9,-13 -14,-12Z',f)},
bun(c,f,g){E(c,-4,-47,7,7,f);T.long(c,f);L(c,'M-13,-46L6,-49',g,3)},
twin(c,f,g){for(const k of[-14,11])E(c,k,-40,6.5,7,f),L(c,`M${k-3},-35L${k+4},-35`,g,3);T.short(c,f)},
top(c,f,g){S(c,'M-6,-42C-14,-58 4,-62 6,-42Z',f);T.short(c,f);L(c,'M-6,-42L6,-42',g,3.6)},
hood(c,f){S(c,'M-15,-13C-22,-44 0,-54 8,-50C16,-46 18,-34 14,-24C10,-34 -2,-37 -6,-27C-7,-20 -9,-14 -15,-13Z',f)},
straw(c,f,g){S(c,'M-24,-31C-10,-36 -4,-50 1,-52C6,-50 12,-36 26,-31C14,-26 -12,-26 -24,-31Z',f);L(c,'M-12,-35L14,-35',g,2.6)},
helm(c,f,g){S(c,'M-15,-25C-18,-50 18,-50 16,-25L9,-31L-8,-31Z',f);S(c,'M-3,-45C-6,-60 10,-62 14,-56C8,-54 6,-50 5,-45Z',g,2.6);L(c,'M-13,-32L15,-32',g,2.6)},
horn(c,f,g){T.short(c,f);for(const k of[-1,1])S(c,`M${k*6},-41C${k*8},-52 ${k*18},-52 ${k*16},-61C${k*24},-50 ${k*18},-40 ${k*11},-37Z`,g,2.6)},
bald(c,f,g){for(const k of[-4,1,6])E(c,k,-36,1.4,1.4,g,0)},
tiger(c,f,g){S(c,'M-16,-22C-21,-50 21,-50 16,-22L10,-32L-8,-32Z',f);for(const k of[-1,1])E(c,k*12,-46,5.5,5.5,f,2.8);L(c,'M0,-47L0,-39M-6,-45L-4,-39M7,-45L5,-39',g,2.8)},
fin(c,f,g){T.long(c,f);S(c,'M-12,-28L-25,-37L-22,-26L-26,-18L-12,-20Z',g,2.6);E(c,4,-42,3,3,'#fff',1.8)},
cap(c,f,g){S(c,'M-14,-30C-14,-50 14,-50 14,-31Z',f);S(c,'M-16,-33L20,-33L20,-28L-15,-28Z',g,2.6)},
turban(c,f,g){S(c,'M-16,-29C-20,-50 20,-52 17,-29C8,-35 -7,-35 -16,-29Z',f);L(c,'M-13,-34C-4,-46 6,-46 14,-38M-10,-42L12,-32',g,2);E(c,3,-39,3.4,3.4,'#ffcf3f',2)},
wide(c,f,g){S(c,'M-22,-32C-10,-28 12,-28 24,-32C16,-37 -14,-38 -22,-32Z',f);S(c,'M-11,-34C-10,-50 12,-50 12,-34Z',f);L(c,'M-10,-35L11,-35',g,3.4)},
fur(c,f,g){S(c,'M-15,-26C-18,-50 18,-50 16,-26Z',f);S(c,'M-17,-26C-20,-36 20,-36 18,-26C10,-31 -9,-31 -17,-26Z',g,2.6);S(c,'M-15,-28L-20,-14L-11,-17ZM14,-28L20,-14L12,-17Z',g,2.4)},
chef(c,f){S(c,'M-11,-32L-12,-42C-22,-46 -14,-58 -6,-54C-4,-62 10,-62 10,-54C20,-56 22,-44 14,-42L13,-32Z',f)},
band(c,f,g){T.short(c,f);L(c,'M-14,-32L15,-34',INK,7);L(c,'M-13,-32L14,-34',g,4);S(c,'M-13,-33L-25,-38L-22,-30L-26,-25L-13,-30Z',g,2.2)},
spike(c,f){S(c,'M-14,-22L-20,-34L-13,-34L-16,-48L-5,-42L1,-55L6,-43L17,-47L14,-34L15,-28C8,-34 -3,-35 -6,-28Z',f)},
witch(c,f,g){S(c,'M-20,-31C-10,-37 12,-37 21,-30C12,-26 -12,-26 -20,-31Z',f);S(c,'M-11,-33C-9,-46 -10,-54 -16,-60C0,-60 9,-50 12,-33Z',f);L(c,'M-9,-36L11,-36',g,3.4)},
wolfh(c,f,g){S(c,'M-14,-10L-21,-14L-17,-19L-24,-25L-17,-29L-21,-39L-11,-40L-9,-50L0,-44L9,-50L11,-41L18,-36L14,-27C8,-34 -2,-35 -6,-27C-6,-19 -9,-13 -14,-10Z',f);for(const k of[-8,8]){S(c,`M${k-5},-41L${k-1+k*.35},-57L${k+6},-41Z`,f);S(c,`M${k-1.600},-43L${k-.4+k*.3},-51L${k+2.600},-43Z`,g,0)}L(c,'M-13,-30L-9,-37M-3,-41L1,-38','#ffffff50',1.600)},
cowboy(c,f,g){T.short(c,'#33232a');S(c,'M-27,-39C-20,-31.500 -8,-31 2,-31.500C14,-32 24,-33 30,-41C23,-38.500 17,-39 13,-40L-11,-39C-16,-37 -21,-37 -27,-39Z',f);S(c,'M-12,-37.500C-14,-52 -8,-57 -1,-52.500C5,-57 14,-55 14.600,-38.500C6,-35.500 -4,-35.500 -12,-37.500Z',f);S(c,'M-12.400,-42L14.300,-43L14.600,-38.500C6,-35.500 -4,-35.500 -12,-37.500Z',g,2);E(c,2,-39.500,2.200,2.200,'#ffcf3f',1.4);L(c,'M-1,-51L0,-46','#00000050',2)},
warlord(c,f,g){for(const k of[-1,1])L(c,`M${2+k*7},-48C${2+k*12},-66 ${2+k*26},-72 ${2+k*36},-60`,INK,7),L(c,`M${2+k*7},-48C${2+k*12},-66 ${2+k*26},-72 ${2+k*36},-60`,g,3.4),E(c,2+k*36,-59,3,3,'#ffcf3f',1.8);S(c,'M-16,-18C-21,-50 22,-52 18,-20L12,-24L10,-33L-7,-33L-10,-23Z',f);S(c,'M-15,-36C-8,-42 10,-42 17,-36L16,-30.500C8,-35 -6,-35 -14,-30.500Z','#ffcf3f',2.4);S(c,'M-4,-38L1.500,-54L7,-38L1.500,-33Z','#ffcf3f',2.4);E(c,1.500,-41,3,3.400,g,1.8);L(c,'M-9,-44C-6,-47 -3,-48 -1,-48','#ffffff80',2)},
candy(c,f,g){T.short(c,f);E(c,-9,-43,7,7,g);E(c,8,-44,7,7,g);E(c,-11,-45,2,2,'#fff',0);E(c,6,-46,2,2,'#fff',0)}};
// [头饰,头饰色,配色,肤色,衣色,衣边色,身形 r袍 a甲 b壮 t短衣,武器,附加]
const P={
langren:['wolfh','#7d8aa8','#e8a0a8','#e8b890','#3a4258','#c9d2e4','a','moon','cape:#4a5270 scar brow'],
kuangtu:['cowboy','#6b4430','#d8392b','#e2a878','#4a3440','#c9832e','t','gun','cape:#7a2420 scar brow scarf bando'],
jiushen:['sage','#ffd35a','#5fd0b8','#f9dcc0','#fffdf4','#5fc8b4','r','jug','immortal blush brow'],
hanjiang:['warlord','#434858','#e2432f','#cf8a5c','#8f2a26','#8d95a3','b','dao','beard:#2e2026 cape:#3a3f52 brow patch scar'],
hongyue:['helm','#5b6478','#e2432f','#e0a06e','#3f5f9a','#ffcf3f','b','drum','beard:#3a2f38 cape:#a3271f'],
qinghe:['bun','#5fae5a','#ff9ac0','#f8d3b0','#eaf7d8','#7cc24f','r','herb','soft'],
wuying:['hood','#2f2b45','#6a5a9e','#e8c0a0','#3a3558','#8b6fd0','t','claw','mask:#1f1c30 cape:#241f38 feather'],
hongxiao:['top','#3a1f2a','#ffcf3f','#f8d0ac','#d8392b','#ffb0a0','r','silk','soft'],
modou:['band','#6b4a34','#d99a3a','#f0c090','#7a5a3a','#4fb0a0','t','xbow','goggles'],
chengyuan:['horn','#2b4f8f','#e9fbff','#f3cda8','#2f6fc0','#bfe9ff','a','glaive','cape:#1f4a86'],
guanwei:['long','#d9d4ee','#ffcf3f','#f3cda8','#3a2f7a','#ffcf3f','r','astro','stars soft'],
kongji:['bald','','#a35a2a','#e8b484','#e08a2a','#a3271f','r','bell','beads'],
xiaochuan:['tiger','#f7f3ea','#2b2733','#d99a6a','#e8e2d4','#3f86d2','b','paw','cape:#f7f3ea'],
cangyin:['fin','#2f9ab0','#8ff0e0','#d6f0ea','#3f7fc0','#8ff0e0','r','harp','soft'],
luokan:['helm','#8d95a3','#3f86d2','#e8b088','#56657f','#cfd6dd','a','lance','cape:#2f5f9a'],
liuqi:['top','#2b2733','#2f9a8a','#f3cda8','#e8efe6','#2f9a8a','r','long',''],
tongxu:['band','#b8541f','#6b4428','#d88a5a','#6b4a3a','#ff8a1f','b','hammer','beard:#d9742b'],
lanpopo:['bun','#cfd0e0','#4f8fe0','#e0b890','#2f4f9a','#8fd63f','r','gourd','old'],
jinmandou:['turban','#8a3fa8','#d9a8f0','#d99a6a','#c94a8a','#ffcf3f','b','bag','stache:#2b2733'],
huiren:['wide','#3a3a48','#b0202a','#e0c0a8','#4a4a5c','#cfd6dd','r','sickle','stache:#b9bcc8 cape:#2b2b38'],
xiaoman:['twin','#7a4a2a','#58c4f0','#f8d0ac','#ffe9a0','#58c4f0','t','kite','soft'],
laopan:['cap','#8b857a','#6f6a62','#c98a5a','#8a7a66','#d8cfb6','b','chisel','beard:#b5aea1'],
azhuo:['spike','#3f4a66','','#f0c39a','#dfe6ee','#4a5a86','t','sword','scar'],
aying:['hood','#f0b84a','#fff','#f8d3b0','#c97a2a','#ffe9a0','r','lamp','soft'],
tuoke:['fur','#6b7fa8','#f7f3ea','#c98a5a','#4a6aa0','#f7f3ea','t','whip',''],
pixiaoli:['spike','#ffe066','','#f3c8a0','#4a4f9a','#ffe066','r','volt','brow'],
amu:['cap','#7a8f4a','#5b6b34','#f0c090','#a5b86a','#6b4428','t','flag',''],
xiaodeng:['witch','#4a5fc0','#ffcf3f','#f8d3b0','#5f78d8','#ffcf3f','r','wand','soft'],
laochai:['fur','#7a5a3a','#b98a5a','#d9a070','#6b5a3a','#b98a5a','t','net','beard:#7d6a58'],
doudou:['twin','#4a3a30','#e2432f','#fbdcc0','#7ed0a0','#fff6e0','t','vial','soft'],
dashao:['chef','#fff','','#f0b088','#fff6e0','#e2432f','b','ladle','stache:#5b3b25'],
laobang:['wide','#4a4a60','#8a8aa8','#e0b48c','#5a6a8a','#ffcf3f','r','gong','beard:#d8d8e0 old'],
shitou:['cap','#ffcf3f','#c98a1f','#c98a5a','#8a6a4a','#5b6478','b','pick','light'],
aling:['short','#c9742b','','#f8d0ac','#3fa08a','#ffe9a0','t','letter','feather soft'],
aou:['wide','#8a5a2b','#4c9a4a','#f0c8a0','#a8743a','#4c9a4a','r','doll','glasses'],
laowang:['straw','#e0c070','#a86a35','#d09060','#4f8fa8','#e8efe6','t','rod','stache:#d8d8e0 old'],
shigan:['band','#2b2733','#e2432f','#e8b084','#fff6e0','#2b2733','t','fist','brow'],
aheng:['long','#4a3040','','#f8d3b0','#b08ad0','#e8d8f8','r','basket','flower soft'],
dazhuang:['helm','#a8743a','#4c9a4a','#e8b084','#6a7a5a','#c98a3f','b','hall','brow'],
xiaotang:['candy','#ff9ac8','#ff5a7a','#fde0cc','#fff0f6','#ff7ab0','r','candy','soft']};
Art.kit={W,T,P};
for(const[id,[hat,hc,hg,skin,co,tr,sh,w,xs]]of Object.entries(P)){const x={};for(const q of xs.split(' ')){const[a,b]=q.split(':');if(a)x[a]=b||1}const big=sh=='b';
 A[id]={hx:big?16:13,hy:-13,rest:w=='flag'||w=='rod'||w=='kite'?.05:.15,b(c){c.save();
 if(x.cape)S(c,'M-11,-19C-24,-12 -21,-2 -25,2L-10,-1L2,1L14,-2L11,-19Z',x.cape);
 if(sh!='r'){E(c,-6,-2,5.4,4.2,'#4a3a34');E(c,8,-2,5.4,4.2,'#4a3a34')}
 if(sh=='r'){S(c,'M-15,0C-15,-20 13,-22 15,0Z',co);L(c,'M-12,-3.4C-4,-1.4 5,-1.4 12,-3.4',tr,3);L(c,'M-5,-16L2,-10L8,-16',tr,3)}
 else if(sh=='a'){S(c,'M-13,-4C-16,-20 16,-20 14,-4Z',co);S(c,'M-19,-14C-20,-24 -8,-25 -7,-16ZM8,-16C9,-25 21,-24 20,-14Z',tr,2.6);L(c,'M-11,-7L12,-7',tr,3);E(c,1,-12,3,3,'#ffcf3f',2)}
 else if(big){S(c,'M-18,-4C-23,-24 23,-24 19,-4Z',co);L(c,'M-15,-8L16,-8',INK,6);L(c,'M-15,-8L16,-8',tr,3);E(c,1,-8,3.4,3.4,'#ffcf3f',2)}
 else{S(c,'M-13,-4C-15,-20 15,-20 13,-4Z',co);L(c,'M-11,-8L11,-8',tr,3.4);L(c,'M-8,-17L6,-9',tr,2.6)}
 if(x.stars)for(const[a,b]of[[-8,-7],[1,-5],[8,-9]])E(c,a,b,1.5,1.5,'#ffe9a0',0);
 if(x.beads)for(let i=0;i<6;i++)E(c,-9+i*4,-13+Math.sin(i/5*3.14)*5,2.6,2.6,'#6b2f1f',1.4);
 if(big){c.translate(0,-3)}
 E(c,-12,-24,3.4,4,skin,2.4);E(c,1,-26,13,11.5,skin);
 if(x.beard)S(c,'M-10,-23C-9,-19 0,-17 13,-23C14,-9 5,-5 2,-5C-4,-6 -10,-12 -10,-23Z',x.beard,2.6);
 for(const k of[-1,1]){const ex=4+k*5.4;if(x.old)L(c,`M${ex-2.6},-26.5C${ex-1},-28.6 ${ex+1},-28.6 ${ex+2.6},-26.5`,INK,2.2);else{E(c,ex,-27,x.soft?3.6:3.2,x.soft?4.3:3.5,'#fff',1.6);E(c,ex+.7,-26.6,x.soft?2.3:1.7,x.soft?3:2.2,INK,0);E(c,ex+1.3,-27.8,.9,1,'#fff',0)}}
 if(x.soft)for(const k of[-1,1])E(c,4+k*9,-22,2.2,1.4,'#ff8a8a90',0);else if(!x.old)L(c,'M-5,-33L1.4,-31.4M14,-33L8,-31.4',x.brow?'#2b2733':INK,x.brow?3.6:2.2);
 if(x.mask)S(c,'M-10,-23L15,-23L11,-15L-5,-15Z',x.mask,2);else if(x.stache)S(c,'M4,-22C-1,-24 -5,-20 -7,-18C-2,-17 2,-18 4,-20C6,-18 11,-17 15,-18C13,-21 8,-24 4,-22Z',x.stache,1.8);else L(c,x.soft?'M2,-20.5C3.4,-19 5,-19 6.4,-20.5':'M1,-20L7,-20.6',INK,1.8);
 if(x.stub)L(c,'M3,-15.500L4,-11',INK,3.4);if(x.blush){for(const k of[-1,1])E(c,4+k*8,-21.500,3.2,2,'#ff5a4a90',0);E(c,4.600,-23,1.900,1.500,'#ff5a4ac0',0)}
 if(x.scar)L(c,'M9,-24L13,-20','#b8543a',2);if(x.glasses)for(const k of[-1,1])E(c,4+k*5.6,-27,4.8,4.8,'',2);
 T[hat](c,hc||skin,hg);
 if(x.goggles)for(const k of[-1,1])E(c,4+k*5,-37,4.4,4.4,'#8ff0e0',2.4);
 if(x.light)E(c,3,-41,4.4,4.4,'#fff6c0',2.4);
 if(x.feather)S(c,'M-6,-44C-14,-52 -14,-60 -8,-64C-3,-58 -2,-50 -4,-43Z',id=='aling'?'#fff':'#6a5a9e',2.4);
 if(x.flower)for(let i=0;i<5;i++)E(c,-9+Math.cos(i*1.257)*4,-40+Math.sin(i*1.257)*4,2.8,2.8,'#fff',1.2),i==4&&E(c,-9,-40,2.2,2.2,'#ffcf3f',0);
 c.restore()},w:W[w]}}
A.whelp={b(c){S(c,'M-6,-22C-22,-46 -32,-40 -30,-26L-24,-28L-20,-18L-14,-20L-8,-12Z','#1f6fb5');E(c,-5,-2,5,4,'#2f8fd6');E(c,8,-2,5,4,'#2f8fd6');S(c,'M-22,-6C-10,0 -14,-18 0,-20C16,-22 18,-2 8,-2C-6,-1 -14,2 -22,-6Z','#3fa4e6');E(c,6,-9,6,6,'#d8f6ff',0);E(c,5,-28,14,12,'#3fa4e6');S(c,'M-4,-38L-10,-50L3,-41ZM9,-40L16,-51L16,-37Z','#e9fbff',2.4);E(c,1,-29,3,4,INK,0);E(c,11,-29,3,4,INK,0);E(c,2,-30,1,1.2,'#fff',0);E(c,12,-30,1,1.2,'#fff',0);L(c,'M4,-21C7,-19 10,-19 13,-21',INK,2)}};
A.turret={hx:4,hy:-26,rest:0,b(c){L(c,'M0,-20L-12,0M0,-20L12,0M0,-20L0,-1',INK,9);L(c,'M0,-20L-12,0M0,-20L12,0M0,-20L0,-1','#9b6a3c',4.6);E(c,0,-22,9,8,'#59606e')},w(c){W.xbow(c)}};
A.wall={b(c){S(c,'M-31,0L-31,-34L-20,-34L-20,-42L-8,-42L-8,-34L8,-34L8,-42L20,-42L20,-34L31,-34L31,0Z','#a39c8f');L(c,'M-30,-12L30,-12M-30,-23L30,-23M-12,-34L-12,-23M12,-34L12,-23M-20,-23L-20,-12M2,-23L2,-12M20,-23L20,-12M-10,-12L-10,-1M12,-12L12,-1','#5f5a52',2.4);L(c,'M-27,-30L-15,-30','#d8d2c4',2.4)}};
A.puppet={b(c){L(c,'M-5,-12L-6,-1M6,-12L7,-1',INK,8);L(c,'M-5,-12L-6,-1M6,-12L7,-1','#d8b070',4);S(c,'M-11,-9C-12,-24 12,-24 12,-9Z','#4c9a4a');L(c,'M-10,-18L-19,-10M11,-18L20,-12',INK,8);L(c,'M-10,-18L-19,-10M11,-18L20,-12','#d8b070',4);E(c,1,-31,13,12,'#e8c08a');L(c,'M-8,-41L-3,-46M4,-43L6,-48','#a86a35',3);for(const k of[-4,7])L(c,`M${k-3},-35L${k+3},-29M${k+3},-35L${k-3},-29`,INK,2.4);E(c,2,-26,2.4,1.6,'#e2432f',1.4)}};
})();
