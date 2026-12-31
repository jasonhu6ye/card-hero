/* ---------- 数值表：想调平衡就改这里 ---------- */
// TIERS 是装备的五档；下面的单位：hp 生命 atk 攻击 cd 攻击间隔 rng 射程(0=近战) r 体型 s 绘制大小 row 站位
const TIERS=[{n:'普通',c:'#7f8798',l:'#c3c9d6'},{n:'高级',c:'#4c9a4a',l:'#a6e08c'},{n:'优秀',c:'#3f86d2',l:'#9fd0ff'},{n:'史诗',c:'#8b51c4',l:'#d9b0ff'},{n:'传说',c:'#dd9320',l:'#ffe58a'}];
const ROLE={tank:{n:'坦克',spd:60,ar:40,mr:25,crit:.05,row:-1},war:{n:'战士',spd:64,ar:20,mr:15,crit:.08,row:0},sin:{n:'刺客',spd:110,ar:10,mr:10,crit:.3,row:0},arc:{n:'射手',spd:54,ar:5,mr:10,crit:.1,row:2},mag:{n:'法师',spd:50,ar:5,mr:35,crit:.05,row:2},sup:{n:'辅助',spd:52,ar:10,mr:40,crit:.05,row:3}};
const D={
// 敌人
bone:{n:'骨兵',hp:520,atk:52,cd:.9,rng:0,spd:52,ar:0,mr:0,r:11,s:.8,row:0,coin:2},
bbow:{n:'骨弓手',hp:320,atk:62,cd:1.1,rng:175,spd:46,ar:0,mr:5,r:10,s:.8,row:2,coin:2},
brute:{n:'铁盔骨将',hp:1900,atk:130,cd:1.2,rng:0,spd:42,ar:20,mr:5,r:15,s:.95,row:-1,coin:5},
wisp:{n:'磷火',hp:420,atk:120,cd:1.8,rng:160,spd:44,ar:0,mr:40,r:11,s:.8,row:2,splash:42,shot:'wisp',coin:4},
bking:{n:'枯骨王',hp:6500,atk:250,cd:1.3,rng:0,spd:40,ar:30,mr:20,r:21,s:1.05,row:-1,splash:42,coin:18,big:1},
fking:{n:'霜甲王',hp:2300,atk:170,cd:1.2,rng:0,spd:44,ar:30,mr:40,r:17,s:.95,row:0,splash:30,coin:12,big:1},
dragon:{n:'霜翼巨龙',hp:20000,atk:170,cd:2.2,rng:9999,spd:0,ar:30,mr:40,r:48,s:1,row:9,coin:60,boss:1,big:1}};
for(const d of Object.values(D))if(d.role){const r=ROLE[d.role];d.spd=r.spd;d.ar=r.ar;d.mr=r.mr;d.crit=r.crit;d.row=r.row}else d.crit=.08;
// 召唤物
// 训练场的对手
const SPAR={d1:{n:'稻草人',d:'一个，不还手',i:'dummy',l:[['dummy',1]]},d5:{n:'稻草人群',d:'五个，试范围技能',i:'dummy',l:[['dummy',5]]},
iron:{n:'铁甲木桩',d:'三个，护甲 200',i:'dummy',l:[['dummy',3]],o:{ar:200},tag:'甲'},rune:{n:'符文木桩',d:'三个，魔抗 200',i:'dummy',l:[['dummy',3]],o:{mr:200},tag:'抗'},
bone:{n:'骨兵队',d:'近战为主，带弓手',i:'bone',l:[['bone',10],['bbow',4]]},shoot:{n:'远程队',d:'弓手和磷火',i:'bbow',l:[['bbow',8],['wisp',4]]},heavy:{n:'重甲队',d:'铁盔骨将，皮厚',i:'brute',l:[['brute',6]]},swarm:{n:'骨兵潮',d:'24 个一起上',i:'bone',l:[['bone',24]]},
boss:{n:'枯骨王',d:'两个大个子',i:'bking',l:[['bking',2]]},ice:{n:'霜甲王',d:'四个，魔抗高',i:'fking',l:[['fking',4]]},dragon:{n:'霜翼巨龙',d:'会放冰冻法阵',i:'whelp',l:[['dragon',1]]}};
// 训练模式；无尽模式的敌人每波换一种，越来越强
const TMODE={free:{n:'自由练习',d:'随便打，不限时间'},t30:{n:'限时测伤',d:'30 秒打出最多伤害'},wave:{n:'无尽波次',d:'敌人一波比一波强'},duel:{n:'英雄对战',d:'双方英雄互打，最多 3 对 3'},exp:{n:'模拟出征',d:'按正式规则连打 6 关'},guard:{n:'护卫挑战',d:'保护后排的学徒 60 秒'},cure:{n:'治疗测试',d:'看谁能把队伍救回来'},boss:{n:'Boss 挑战',d:'打倒就结束，比谁快'},surv:{n:'极限生存',d:'敌人不停来，越打越疼'}},WAVES=[[['bone',8]],[['bone',8],['bbow',4]],[['brute',3],['bone',6]],[['bbow',6],['wisp',3]],[['bking',1],['bone',8]],[['brute',5],['wisp',3]],[['fking',3],['bbow',4]],[['bking',2],['wisp',4]]],WGAIN=1.22;
Object.assign(D,{wolf:{n:'狼',role:'sin',hp:650,atk:100,cd:.6,rng:0,spd:110,ar:10,mr:10,crit:.3,r:12,s:.85,row:0},shade:{n:'镜影',hp:3000,atk:300,cd:.7,rng:0,spd:115,ar:10,r:13,s:1,row:0,crit:.25,cdmg:2.2},inktiger:{n:'墨虎',hp:6000,atk:400,cd:.9,rng:0,spd:95,ar:30,mr:30,r:17,s:1.05,row:-1,splash:34,crit:.1},dummy:{n:'稻草人',hp:20000,atk:0,cd:9,rng:0,spd:0,ar:0,r:17,s:1.25,row:0,coin:0,crit:0},whelp:{n:'幼龙',hp:3000,atk:300,cd:1,rng:120,spd:90,ar:10,r:14,s:.9,row:0,splash:30,shot:'fire',crit:.1},turret:{n:'弩塔',hp:1800,atk:130,cd:1,rng:230,spd:0,ar:20,r:12,s:.85,row:2,crit:.1},cannon:{n:'炮台',hp:1800,atk:130,cd:1.25,rng:245,spd:0,ar:30,r:16,s:1,row:2,crit:.1},supergun:{n:'超级大炮台',hp:1800,atk:130,cd:1.5,rng:300,spd:0,ar:40,r:25,s:1.6,row:2,crit:.1},wall:{n:'石墙',hp:5000,atk:0,cd:9,rng:0,spd:0,ar:20,r:24,s:1,row:-1,crit:0,obj:1},puppet:{n:'木偶',hp:5000,atk:0,cd:1,rng:0,spd:55,ar:0,r:13,s:.95,row:-1,crit:0,obj:1}});
const CHAPTERS=['枯骨墓园','断碑荒坡','枯藤沼泽','鬼火渡口','骸骨大殿','霜风隘口','冰封湖','雪狼岭','寒冰王庭','霜龙巢穴'],CH_THEME=[0,1,2,2,0,3,3,1,3,3];
const FOE_HP=2.6,FOE_ATK=1.7,GROW=1.6;
const GEAR={weapon:{n:'武器',k:'攻击',v:[10,18,28,40,55],u:'%'},helm:{n:'头盔',k:'生命',v:[10,18,28,40,55],u:'%'},mail:{n:'铠甲',k:'护甲',v:[5,10,16,24,34],u:''},boot:{n:'战靴',k:'攻速',v:[3,5,8,12,16],u:'%'}};
// 天赋：t 层数，m 满级，or 同组二选一
const COSTS=[0,1,2,3,6,15];
const TALENT={
w1:{b:0,t:1,m:5,n:'锋刃训练',d:'每级全队攻击 +2%'},w2a:{b:0,t:2,m:3,n:'精准',d:'每级暴击率 +2%'},w2b:{b:0,t:2,m:3,n:'疾战',d:'每级攻速 +2%'},w3:{b:0,t:3,m:3,n:'破甲',d:'每级无视 5% 护甲和魔抗'},w4a:{b:0,t:4,m:1,or:'w4b',n:'狂热',d:'击杀后 2 秒内攻速 +15%'},w4b:{b:0,t:4,m:1,or:'w4a',n:'屠巨',d:'对 Boss 伤害 +15%'},w5:{b:0,t:5,m:1,n:'战神降临',d:'每场前 8 秒全队攻击 +40%'},
g1:{b:1,t:1,m:5,n:'强健体魄',d:'每级全队生命 +2%'},g2a:{b:1,t:2,m:3,n:'铁甲',d:'每级护甲 +4'},g2b:{b:1,t:2,m:3,n:'回春',d:'每级治疗效果 +5%'},g3:{b:1,t:3,m:3,n:'抗寒',d:'每级被控制的时间 -10%'},g4a:{b:1,t:4,m:1,or:'g4b',n:'坚守',d:'生命低于 30% 时受伤 -20%'},g4b:{b:1,t:4,m:1,or:'g4a',n:'荆棘',d:'反弹 10% 近战伤害'},g5:{b:1,t:5,m:1,n:'不屈',d:'每场每名英雄首次受到致命伤时，保留 1 点生命并无敌 1 秒'},
m1:{b:2,t:1,m:5,n:'开局资金',d:'每级开局多 10 金币'},m2a:{b:2,t:2,m:3,n:'寻宝',d:'每级击杀金币 +4%'},m2b:{b:2,t:2,m:3,n:'鼓劲',d:'每级让每过一关的士气多 1%'},m3:{b:2,t:3,m:3,n:'迎难而上',d:'每级让困难关的士气再多 2%'},m4a:{b:2,t:4,m:1,or:'m4b',n:'严阵以待',d:'每场开战，全队获得 12% 生命的护盾，持续 8 秒'},m4b:{b:2,t:4,m:1,or:'m4a',n:'抢占先机',d:'每场开战，主动技能已经冷却好一半'},m5:{b:2,t:5,m:1,n:'乘胜追击',d:'每过一关得到的士气提高一半'}};

// k 是个别英雄在对战里的伤害系数
// 英雄对战：dmg、heal 是英雄打英雄时伤害和治疗（含护盾）的比例；默认双方同样的养成，单个英雄可以另外调
const DUEL={k:{mengyan:.65},dmg:.2,heal:.45,set:{lv:60,tal:'a',wp:40,ref:0}},duelSet=(g,i,id)=>({...DUEL.set,...(g.set[i][id]||{}),con:g.con[i][id]||[0,0,0,0,0,0]});

// 冷却返还：有效冷却至少走完 cap 这个比例才能再放；gap 是重置类技能两次释放的最短间隔（秒）
const CDR={cap:.5,gap:1.5};

// 训练场的新模式。page 是护卫和治疗测试里的学徒，不会动手
D.page={n:'学徒',hp:4000,atk:0,cd:9,rng:0,spd:0,ar:0,mr:0,r:13,s:1,row:3,crit:0};
const TBOSS={bking:'枯骨王',fking:'霜甲王',dragon:'霜翼巨龙'},TCURE={dot:['持续伤害','每半秒掉一点血'],burst:['间歇爆发','每 4 秒重击一个人'],all:['全队伤害','每 3 秒全队一起挨打']};
// 护卫：每 gap 秒来一批，T 秒内学徒不倒就算成功；治疗：lv 三档强度，伤害按最大生命的比例；生存：每 up 秒敌人攻击再涨一半
const TNUM={guard:{T:60,gap:7,list:[['bone',5],['brute',1],['bbow',2]],up:1.12},cure:{T:60,lv:[.6,1,1.6],dot:.025,burst:.5,all:.2},boss:{T:180,k:[1,10,50]},surv:{T:300,gap:3,max:16,up:20,list:['bone','bone','bbow','brute','bone','wisp','fking']}};

// 大数字统一用 万、亿、万亿；满 100 就不带小数
const NUM=n=>{n=Math.round(n);const a=Math.abs(n),f=(v,u)=>(Math.abs(v)>=99.95?v.toFixed(0):v.toFixed(1).replace('.0',''))+u;return a<1e4?''+n:a<99995e3?f(n/1e4,'万'):a<99995e7?f(n/1e8,'亿'):f(n/1e12,'万亿')};
