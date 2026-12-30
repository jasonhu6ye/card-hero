/* ---------- 数值表：想调平衡就改这里 ---------- */
// 兵种：tier 0普通 1高级 2优秀 3史诗 4传说；n1 一队几个；hp 生命 atk 攻击 cd 攻击间隔 rng 射程(0=近战) r 体型 s 绘制大小 row 站位
const TIERS=[{n:'普通',c:'#7f8798',l:'#c3c9d6',pop:1},{n:'高级',c:'#4c9a4a',l:'#a6e08c',pop:2},{n:'优秀',c:'#3f86d2',l:'#9fd0ff',pop:3},{n:'史诗',c:'#8b51c4',l:'#d9b0ff',pop:6},{n:'传说',c:'#dd9320',l:'#ffe58a',pop:10}];
const ROLE={tank:{n:'坦克',spd:60,ar:40,mr:25,crit:.05,row:-1},war:{n:'战士',spd:64,ar:20,mr:15,crit:.08,row:0},sin:{n:'刺客',spd:110,ar:10,mr:10,crit:.3,row:0},arc:{n:'射手',spd:54,ar:5,mr:10,crit:.1,row:2},mag:{n:'法师',spd:50,ar:5,mr:35,crit:.05,row:2},sup:{n:'辅助',spd:52,ar:10,mr:40,crit:.05,row:3}};
const D={
axe:{n:'獠牙斧兵',role:'war',tier:0,n1:6,hp:700,atk:90,cd:.8,rng:0,r:11,s:.8,tip:'近战主力，人多势众',sk:['血怒','生命低于一半时，攻速 +20%']},
bow:{n:'林风弓手',role:'arc',tier:0,n1:4,hp:420,atk:110,cd:.9,rng:185,r:10,s:.8,tip:'后排放箭，射程远',sk:['连珠箭','每第 4 次攻击多射一箭']},
shield:{n:'磐石卫',role:'tank',tier:0,n1:3,hp:2200,atk:75,cd:1,rng:0,r:13,s:.85,tip:'冲在最前，特别能扛',sk:['举盾','开战前 6 秒，受到的伤害 -25%']},
mage:{n:'火帽术士',role:'mag',tier:0,n1:3,hp:420,atk:170,cd:1.7,rng:165,r:10,s:.8,splash:46,shot:'fire',tip:'火球爆炸，伤一片',sk:['火球','普攻爆炸，伤到半径 46 内的敌人']},
sham:{n:'羽面巫医',role:'sup',tier:0,n1:2,hp:600,atk:60,cd:1.3,rng:160,r:10,s:.8,heal:190,shot:'leaf',tip:'给受伤的队友回血',sk:['草药','队友受伤时改为治疗，每次回 190，随英雄成长提高']},
wolf:{n:'影牙狼',role:'sin',tier:0,n1:4,hp:650,atk:100,cd:.6,rng:0,r:12,s:.85,tip:'跑得快，常打暴击',sk:['扑咬','每场第一次攻击必定暴击']},
bers:{n:'双斧狂徒',role:'war',tier:1,n1:4,hp:1250,atk:135,cd:.7,rng:0,r:12,s:.88,tip:'越围越凶，转圈砍',sk:['旋风斩','每第 5 次攻击打中身边所有敌人']},
frost:{n:'霜语法师',role:'mag',tier:1,n1:2,hp:760,atk:260,cd:1.6,rng:165,r:10,s:.85,splash:40,shot:'frost',tip:'冻慢一片敌人',sk:['寒霜','命中后让一片敌人移速和攻速 -30%，持续 2 秒']},
ogre:{n:'独眼巨怪',role:'war',tier:2,n1:1,hp:6400,atk:620,cd:1.4,rng:0,r:21,s:1.05,splash:44,tip:'一棒子扫倒一群',sk:['横扫','每次攻击打中一片，并击退小型敌人']},
golem:{n:'山岳巨像',role:'tank',tier:3,n1:1,hp:14000,atk:700,cd:1.6,rng:0,r:23,s:1.15,tip:'一跺脚，震晕全场',sk:['震地','每 9 秒震晕附近敌人 1.5 秒'],every:9},
pyro:{n:'烈焰主祭',role:'mag',tier:3,n1:1,hp:3000,atk:900,cd:1.8,rng:180,r:12,s:1,splash:50,shot:'fire',tip:'召唤陨石砸人堆',sk:['陨石','每 10 秒砸向敌人最密处，造成 4 倍范围伤害'],every:10},
king:{n:'赤焰战王',role:'war',tier:4,n1:1,hp:11000,atk:1000,cd:.9,rng:0,r:18,s:1.12,splash:36,tip:'一声怒吼，全军沸腾',sk:['王者怒吼','每 12 秒让全军攻击 +30%、攻速 +20%，持续 5 秒'],every:12},
// 敌人
bone:{n:'骨兵',hp:520,atk:52,cd:.9,rng:0,spd:52,ar:0,mr:0,r:11,s:.8,row:0,coin:2},
bbow:{n:'骨弓手',hp:320,atk:62,cd:1.1,rng:175,spd:46,ar:0,mr:5,r:10,s:.8,row:2,coin:2},
brute:{n:'铁盔骨将',hp:1900,atk:130,cd:1.2,rng:0,spd:42,ar:20,mr:5,r:15,s:.95,row:-1,coin:5},
wisp:{n:'磷火',hp:420,atk:120,cd:1.8,rng:160,spd:44,ar:0,mr:40,r:11,s:.8,row:2,splash:42,shot:'wisp',coin:4},
bking:{n:'枯骨王',hp:6500,atk:250,cd:1.3,rng:0,spd:40,ar:30,mr:20,r:21,s:1.05,row:-1,splash:42,coin:18,big:1},
fking:{n:'霜甲王',hp:2300,atk:170,cd:1.2,rng:0,spd:44,ar:30,mr:40,r:17,s:.95,row:0,splash:30,coin:12,big:1},
dragon:{n:'霜翼巨龙',hp:20000,atk:170,cd:2.2,rng:9999,spd:0,ar:30,mr:40,r:48,s:1,row:9,coin:60,boss:1,big:1}};
for(const d of Object.values(D))if(d.role){const r=ROLE[d.role];d.spd=r.spd;d.ar=r.ar;d.mr=r.mr;d.crit=r.crit;d.row=r.row}else d.crit=.08;
const UNITS=Object.keys(D).filter(k=>D[k].role);
// 召唤物
// 训练场的对手
const SPAR={d1:{n:'稻草人',d:'一个，不还手',i:'dummy',l:[['dummy',1]]},d5:{n:'稻草人群',d:'五个，试范围技能',i:'dummy',l:[['dummy',5]]},
iron:{n:'铁甲木桩',d:'三个，护甲 200',i:'dummy',l:[['dummy',3]],o:{ar:200},tag:'甲'},rune:{n:'符文木桩',d:'三个，魔抗 200',i:'dummy',l:[['dummy',3]],o:{mr:200},tag:'抗'},
bone:{n:'骨兵队',d:'近战为主，带弓手',i:'bone',l:[['bone',10],['bbow',4]]},shoot:{n:'远程队',d:'弓手和磷火',i:'bbow',l:[['bbow',8],['wisp',4]]},heavy:{n:'重甲队',d:'铁盔骨将，皮厚',i:'brute',l:[['brute',6]]},swarm:{n:'骨兵潮',d:'24 个一起上',i:'bone',l:[['bone',24]]},
boss:{n:'枯骨王',d:'两个大个子',i:'bking',l:[['bking',2]]},ice:{n:'霜甲王',d:'四个，魔抗高',i:'fking',l:[['fking',4]]},dragon:{n:'霜翼巨龙',d:'会放冰冻法阵',i:'whelp',l:[['dragon',1]]}};
// 训练模式；无尽模式的敌人每波换一种，越来越强
const TMODE={free:{n:'自由练习',d:'随便打，不限时间'},t30:{n:'限时测伤',d:'30 秒打出最多伤害'},wave:{n:'无尽波次',d:'敌人一波比一波强'},duel:{n:'英雄对战',d:'双方英雄互打，最多 3 对 3'}},WAVES=[[['bone',8]],[['bone',8],['bbow',4]],[['brute',3],['bone',6]],[['bbow',6],['wisp',3]],[['bking',1],['bone',8]],[['brute',5],['wisp',3]],[['fking',3],['bbow',4]],[['bking',2],['wisp',4]]],WGAIN=1.22;
Object.assign(D,{bonesh:{n:'骷髅盾卫',hp:5000,atk:300,cd:1.2,rng:0,spd:66,ar:55,mr:45,r:15,s:1,row:-1,crit:.1,bone:1},bonewa:{n:'骷髅战士',hp:3000,atk:500,cd:.9,rng:0,spd:78,ar:25,mr:20,r:13,s:1,row:0,splash:26,crit:.1,bone:1},bonema:{n:'骷髅法师',hp:2000,atk:500,cd:1.5,rng:185,spd:50,ar:10,mr:35,r:12,s:1,row:2,splash:34,shot:'wisp',magic:1,crit:.1,bone:1},bonedr:{n:'骷髅巨龙',hp:9000,atk:900,cd:1.6,rng:120,spd:46,ar:50,mr:50,r:25,s:1.18,row:1,splash:62,magic:1,crit:.1,bone:2},shade:{n:'镜影',hp:3000,atk:300,cd:.7,rng:0,spd:115,ar:10,r:13,s:1,row:0,crit:.25,cdmg:2.2},inktiger:{n:'墨虎',hp:6000,atk:400,cd:.9,rng:0,spd:95,ar:30,mr:30,r:17,s:1.05,row:-1,splash:34,crit:.1},dummy:{n:'稻草人',hp:20000,atk:0,cd:9,rng:0,spd:0,ar:0,r:17,s:1.25,row:0,coin:0,crit:0},whelp:{n:'幼龙',hp:3000,atk:300,cd:1,rng:120,spd:90,ar:10,r:14,s:.9,row:0,splash:30,shot:'fire',crit:.1},turret:{n:'弩塔',hp:1800,atk:130,cd:1,rng:230,spd:0,ar:20,r:12,s:.85,row:2,crit:.1},cannon:{n:'炮台',hp:1800,atk:130,cd:1.25,rng:245,spd:0,ar:30,r:16,s:1,row:2,crit:.1},supergun:{n:'超级大炮台',hp:1800,atk:130,cd:1.5,rng:300,spd:0,ar:40,r:25,s:1.6,row:2,crit:.1},wall:{n:'石墙',hp:5000,atk:0,cd:9,rng:0,spd:0,ar:20,r:24,s:1,row:-1,crit:0,obj:1},puppet:{n:'木偶',hp:5000,atk:0,cd:1,rng:0,spd:55,ar:0,r:13,s:.95,row:-1,crit:0,obj:1}});
const CHAPTERS=['枯骨墓园','断碑荒坡','枯藤沼泽','鬼火渡口','骸骨大殿','霜风隘口','冰封湖','雪狼岭','寒冰王庭','霜龙巢穴'],CH_THEME=[0,1,2,2,0,3,3,1,3,3];
const FOE_HP=2.6,FOE_ATK=1.7,GROW=1.6;
const GEAR={weapon:{n:'武器',k:'攻击',v:[10,18,28,40,55],u:'%'},helm:{n:'头盔',k:'生命',v:[10,18,28,40,55],u:'%'},mail:{n:'铠甲',k:'护甲',v:[5,10,16,24,34],u:''},boot:{n:'战靴',k:'攻速',v:[3,5,8,12,16],u:'%'}};
// 天赋：t 层数，m 满级，or 同组二选一
const COSTS=[0,1,2,3,6,15];
const TALENT={
w1:{b:0,t:1,m:5,n:'锋刃训练',d:'每级全军攻击 +2%'},w2a:{b:0,t:2,m:3,n:'精准',d:'每级暴击率 +2%'},w2b:{b:0,t:2,m:3,n:'疾战',d:'每级攻速 +2%'},w3:{b:0,t:3,m:3,n:'破甲',d:'每级无视 5% 护甲和魔抗'},w4a:{b:0,t:4,m:1,or:'w4b',n:'狂热',d:'击杀后 2 秒内攻速 +15%'},w4b:{b:0,t:4,m:1,or:'w4a',n:'屠巨',d:'对 Boss 伤害 +15%'},w5:{b:0,t:5,m:1,n:'战神降临',d:'每场前 8 秒全军攻击 +40%'},
g1:{b:1,t:1,m:5,n:'强健体魄',d:'每级全军生命 +2%'},g2a:{b:1,t:2,m:3,n:'铁甲',d:'每级护甲 +4'},g2b:{b:1,t:2,m:3,n:'回春',d:'每级治疗效果 +5%'},g3:{b:1,t:3,m:3,n:'抗寒',d:'每级被控制的时间 -10%'},g4a:{b:1,t:4,m:1,or:'g4b',n:'坚守',d:'生命低于 30% 时受伤 -20%'},g4b:{b:1,t:4,m:1,or:'g4a',n:'荆棘',d:'反弹 10% 近战伤害'},g5:{b:1,t:5,m:1,n:'不屈',d:'每场每个兵首次受到致命伤时，保留 1 点生命并无敌 1 秒'},
m1:{b:2,t:1,m:5,n:'开局资金',d:'每级开局多 10 金币'},m2a:{b:2,t:2,m:3,n:'寻宝',d:'每级击杀金币 +4%'},m2b:{b:2,t:2,m:3,n:'砍价',d:'每级换卡价格 -4%'},m3:{b:2,t:3,m:3,n:'慧眼',d:'每级让高级选项出史诗以上的概率 +5%'},m4a:{b:2,t:4,m:1,or:'m4b',n:'第三张牌',d:'普通关也三选一'},m4b:{b:2,t:4,m:1,or:'m4a',n:'老兵',d:'开局多 4 个獠牙斧兵'},m5:{b:2,t:5,m:1,n:'命运之手',d:'每次出征前 2 次换卡免费，并且只出优秀以上的兵种'}};

// k 是个别英雄在对战里的伤害系数
// 英雄对战：dmg、heal 是英雄打英雄时伤害和治疗（含护盾）的比例；默认双方同样的养成，单个英雄可以另外调
const DUEL={k:{mengyan:.65},dmg:.2,heal:.45,set:{lv:60,tal:'a',wp:40}},duelSet=(g,i,id)=>({...DUEL.set,...(g.set[i][id]||{}),con:g.con[i][id]||[0,0,0,0,0,0]});
