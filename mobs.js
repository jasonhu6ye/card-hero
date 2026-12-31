// 新怪物的数值和招式。招式都先在地上画出预警再命中；想调平衡就改这里
// d.mob 是招式表：n 名字、k 类型、cd 冷却、a 开场多久后第一次用、d 预警时长、m 伤害倍数、r 半径、w 宽、l 长、c 颜色；
// 命中效果：st 眩晕、fz 冻结、sl 减速、bl 失明、dt 持续伤害 [倍数,秒,种类]、pl 拉近、ps 击退、gd 地面残留秒数
Object.assign(D,{
// 普通怪
shroom:{n:'毒菇怪',hp:560,atk:50,cd:1,rng:0,spd:46,ar:0,mr:10,r:12,s:.72,row:0,coin:2,gas:[46,1.2],info:'倒下时炸开一团毒雾'},
crab:{n:'石甲蟹',hp:820,atk:48,cd:1.1,rng:0,spd:42,ar:60,mr:0,r:13,s:.78,row:-1,coin:3,info:'壳很硬，物理伤害打不动'},
bat:{n:'噬血蝠',hp:330,atk:46,cd:.7,rng:0,spd:96,ar:0,mr:5,r:10,s:.72,row:1,coin:2,hunt:1,on:{ls:.5},info:'飞得快，专咬后排，咬中会回血'},
slime:{n:'史莱姆',hp:620,atk:46,cd:1.1,rng:0,spd:44,ar:0,mr:0,r:13,s:.78,row:0,coin:2,split:['slimelet',2],info:'倒下后分裂成两只小的'},
slimelet:{n:'小史莱姆',hp:170,atk:26,cd:.9,rng:0,spd:60,ar:0,mr:0,r:9,s:.72,row:0,coin:0,mini:1},
scorp:{n:'沙蝎',hp:480,atk:52,cd:1.1,rng:0,spd:60,ar:15,mr:0,r:12,s:.74,row:0,coin:2,on:{dt:[.3,3,'poison']},info:'尾针带毒，会持续掉血'},
mummy:{n:'木乃伊',hp:700,atk:50,cd:1.1,rng:0,spd:42,ar:5,mr:15,r:12,s:.82,row:0,coin:2,on:{sl:1.5},info:'绷带缠人，被打中会减速'},
salam:{n:'火蜥蜴',hp:340,atk:58,cd:1.2,rng:165,spd:48,ar:0,mr:15,r:11,s:.74,row:2,shot:'fire',coin:2,on:{dt:[.25,3,'burn']},info:'远远吐火，会点燃目标'},
lamp:{n:'引魂灯',hp:400,atk:60,cd:1.8,rng:170,spd:44,ar:0,mr:40,r:11,s:.74,row:3,shot:'wisp',splash:30,coin:4,mob:[{n:'引魂',k:'mend',cd:5,a:3,v:.18,c:'#5ff0c4'}],info:'给受伤最重的同伴回血，先打他'},
spiderling:{n:'小蜘蛛',hp:220,atk:34,cd:.8,rng:0,spd:74,ar:0,mr:0,r:9,s:.8,row:0,coin:0,mini:1},
// 精英
taur:{n:'狂牛战士',elite:1,hp:2700,atk:140,cd:1.4,rng:0,spd:50,ar:25,mr:10,r:17,s:.78,row:-1,splash:30,coin:7,mob:[{n:'野蛮冲撞',k:'charge',cd:8,a:2.5,d:.9,m:1.6,w:22,l:210,st:.9,c:'#ff8a3a'}],info:'瞄准一条直线冲过来，撞到会晕'},
bulwark:{n:'巨盾骑士',elite:1,hp:3000,atk:110,cd:1.4,rng:0,spd:40,ar:50,mr:25,r:17,s:.78,row:-1,coin:7,mob:[{n:'铁壁',k:'ward',cd:9,a:2,v:.16,r:120,t:5,c:'#8fd0ff'}],info:'给身边的同伴套护盾'},
witch:{n:'沼泽女巫',elite:1,hp:1900,atk:130,cd:1.7,rng:180,spd:46,ar:5,mr:50,r:14,s:.78,row:2,shot:'wisp',splash:26,coin:7,mob:[{n:'毒锅',k:'circle',cd:7,a:2.5,d:1.1,m:.7,r:44,cnt:2,gd:3,mg:1,c:'#9be04a'},{n:'咒缚',k:'circle',cd:11,a:5,d:.9,m:.5,r:34,cnt:1,at:'far',sl:3,mg:1,c:'#c98aff'}],info:'往人堆里扔毒锅，留下一滩毒'},
shade:{n:'影刺客',elite:1,hp:1700,atk:165,cd:.9,rng:0,spd:110,ar:10,mr:10,r:13,s:.76,row:1,coin:7,hunt:1,mob:[{n:'影袭',k:'blink',cd:7,a:1.5,d:.55,m:1.9,r:34,c:'#a76bff'}],info:'闪到后排身后再出手'},
troll:{n:'投石巨魔',elite:1,hp:2900,atk:130,cd:1.6,rng:0,spd:40,ar:20,mr:5,r:18,s:.8,row:-1,splash:28,coin:7,regen:.012,mob:[{n:'投石',k:'circle',cd:6.5,a:2,d:1.1,m:1.5,r:52,cnt:1,at:'far',st:.6,c:'#d0c0a0'}],info:'自己会慢慢回血，把石头砸向后排'},
drum:{n:'战鼓兽',elite:1,hp:2100,atk:100,cd:1.5,rng:0,spd:42,ar:15,mr:20,r:15,s:.78,row:2,coin:7,mob:[{n:'战鼓',k:'rally',cd:9,a:1.5,o:{atk:.3,rate:.25,spd:.3},t:5,c:'#ffcf3f'}],info:'敲鼓让所有同伴打得更快更疼'},
// Boss
toad:{n:'沼泽蛙王',king:1,hp:9000,atk:230,cd:1.6,rng:0,spd:38,ar:25,mr:25,r:27,s:.98,row:-1,splash:42,coin:24,mob:[{n:'泰山压顶',k:'leap',cd:7.5,a:2.5,d:1.2,m:1.7,r:72,st:.8,c:'#8fd63f'},{n:'长舌',k:'line',cd:9,a:5,d:.7,m:.8,w:15,l:260,pl:1,at:'far',c:'#ff7a8a'},{n:'呱呱叫',k:'summon',cd:13,a:7,u:'slime',cnt:2,cap:4}],info:'跳起来砸人，用舌头把后排拉到面前，还会叫来史莱姆'},
treant:{n:'千年树王',king:1,hp:10500,atk:215,cd:1.7,rng:0,spd:32,ar:35,mr:20,r:27,s:.98,row:-1,splash:42,coin:24,mob:[{n:'缠根',k:'circle',cd:8,a:2.5,d:1.1,m:.9,r:46,cnt:3,st:1.1,c:'#8a5c3c'},{n:'吸取大地',k:'mend',cd:14,a:8,v:.07,me:1,c:'#7cc255'},{n:'孢子',k:'summon',cd:12,a:5,u:'shroom',cnt:2,cap:4}],info:'树根同时缠住三个地方，会自己回血，再放出毒菇怪'},
magma:{n:'熔岩巨像',king:1,hp:11000,atk:240,cd:1.9,rng:0,spd:30,ar:40,mr:5,r:28,s:.98,row:-1,splash:46,coin:24,mob:[{n:'熔岩喷涌',k:'circle',cd:7,a:2.5,d:1.2,m:.9,r:50,cnt:3,gd:4,mg:1,c:'#ff7a1f'},{n:'裂地重拳',k:'fan',cd:9,a:5,d:1,m:1.8,r:130,ang:1.5,ps:1,c:'#ffb03a'},{n:'岩浆外壳',k:'ward',cd:16,a:8,v:.1,r:0,t:6,c:'#ff9a4a'}],info:'护甲很高，地上的岩浆会烧好几秒'},
pharaoh:{n:'黄沙法老',king:1,hp:7600,atk:185,cd:1.8,rng:170,spd:38,ar:15,mr:50,r:24,s:1.02,row:1,shot:'wisp',splash:36,coin:24,mob:[{n:'太阳光束',k:'line',cd:8.5,a:3,d:1.2,m:1.45,w:24,l:420,mg:1,c:'#ffd24a'},{n:'唤醒亡者',k:'summon',cd:11,a:4.5,u:'mummy',cnt:2,cap:4},{n:'流沙',k:'circle',cd:10,a:6.5,d:1,m:.5,r:80,cnt:1,sl:3,gd:4,c:'#e0b860'}],info:'远程施法，光束贯穿全场，不断叫醒木乃伊'},
spider:{n:'蛛网女皇',king:1,hp:8800,atk:210,cd:1.4,rng:0,spd:46,ar:20,mr:30,r:26,s:.98,row:0,splash:36,coin:24,on:{dt:[.25,3,'poison']},mob:[{n:'织网',k:'circle',cd:7.5,a:2.5,d:.95,m:.4,r:50,cnt:2,st:1.3,c:'#e9d9ef'},{n:'毒液齐射',k:'volley',cd:6,a:4,m:.8,cnt:4,sh:'wisp',dt:[.35,4,'poison']},{n:'孵化',k:'summon',cd:10,a:6,u:'spiderling',cnt:4,cap:8}],info:'蛛网会困住人，小蜘蛛一窝一窝地来'},
thunder:{n:'雷角兽',king:1,hp:9800,atk:235,cd:1.6,rng:0,spd:52,ar:30,mr:25,r:27,s:1,row:-1,splash:40,coin:24,mob:[{n:'雷霆冲锋',k:'charge',cd:6.5,a:2.2,d:.85,m:1.6,w:28,l:300,st:.8,c:'#fff27a'},{n:'落雷',k:'circle',cd:8,a:4.5,d:.9,m:1,r:36,cnt:4,mg:1,c:'#8fd6ff'}],info:'来回冲锋，雷会落在每个人脚下'},
kraken:{n:'深海巨章',king:1,hp:10200,atk:220,cd:1.7,rng:0,spd:30,ar:20,mr:35,r:28,s:.96,row:-1,splash:44,coin:24,mob:[{n:'触手横扫',k:'line',cd:7.5,a:2.5,d:1,m:1.2,w:20,l:300,cnt:3,sp:.5,c:'#ff8ab0'},{n:'墨汁',k:'circle',cd:11,a:5,d:1,m:.5,r:76,cnt:1,bl:1.6,c:'#5a4a8a'},{n:'漩涡',k:'self',cd:13,a:8,d:1.3,m:.9,r:170,pl:1,mg:1,c:'#4fb0e0'}],info:'三条触手一起砸，墨汁让人看不见，漩涡把所有人卷过来'},
rider:{n:'无头骑士',king:1,hp:8000,atk:245,cd:1.4,rng:0,spd:56,ar:30,mr:20,r:26,s:.98,row:-1,splash:40,coin:24,revive:.4,mob:[{n:'亡命冲锋',k:'charge',cd:7,a:2.2,d:.8,m:1.5,w:24,l:280,ps:1,c:'#6fe6c9'},{n:'断首斩',k:'fan',cd:8,a:4.5,d:.8,m:1.8,r:110,ang:2.2,c:'#ff5a45'}],info:'第一次倒下会带着四成生命站起来'},
moonw:{n:'月影魔女',king:1,hp:7800,atk:220,cd:1.4,rng:180,spd:44,ar:10,mr:55,r:24,s:1.02,row:2,shot:'ice',splash:30,coin:24,mob:[{n:'月光柱',k:'circle',cd:7,a:2.5,d:1,m:1.1,r:42,cnt:3,mg:1,c:'#ffe9a0'},{n:'月步',k:'blink',cd:8.5,a:4,d:.7,m:1.2,r:56,fz:.8,c:'#cfd8ff'},{n:'满月护佑',k:'ward',cd:15,a:7,v:.12,r:140,t:6,c:'#cfd8ff'}],info:'到处闪现，落地时冻住身边的人'},
eye:{n:'深渊之眼',king:1,hp:9000,atk:215,cd:1.5,rng:190,spd:34,ar:15,mr:45,r:27,s:.96,row:1,shot:'fire',splash:30,coin:24,mob:[{n:'毁灭凝视',k:'line',cd:8,a:3,d:1.1,m:1.5,w:20,l:440,cnt:2,sp:.55,mg:1,c:'#ff4a6a'},{n:'引力',k:'self',cd:12,a:6,d:1.1,m:.6,r:190,pl:1,mg:1,c:'#8a3f96'},{n:'恐怖瞪视',k:'circle',cd:10,a:7,d:.9,m:.6,r:60,cnt:1,st:1.4,mg:1,c:'#ffb03a'}],info:'两道光束同时扫过，把人吸过来再瞪晕'},
mecha:{n:'机关暴君',king:1,hp:10000,atk:225,cd:1.5,rng:0,spd:34,ar:50,mr:20,r:28,s:.98,row:-1,splash:42,coin:24,mob:[{n:'飞弹齐射',k:'circle',cd:7,a:2.5,d:1.15,m:.95,r:38,cnt:5,c:'#ff5a45'},{n:'能量护罩',k:'ward',cd:14,a:5,v:.14,r:0,t:6,c:'#ffcf3f'},{n:'过载炮',k:'line',cd:11,a:8,d:1.3,m:2,w:34,l:420,ps:1,c:'#ffb03a'}],info:'五枚飞弹追着人打，护罩消失前很难打动'},
voidk:{n:'虚空君王',king:1,hp:11000,atk:245,cd:1.5,rng:0,spd:42,ar:35,mr:40,r:27,s:1.04,row:-1,splash:46,coin:30,mob:[{n:'虚空裂隙',k:'circle',cd:7,a:2.5,d:1,m:1,r:46,cnt:3,gd:3,mg:1,c:'#a76bff'},{n:'瞬狱斩',k:'blink',cd:8,a:4.5,d:.65,m:1.7,r:60,c:'#d58aff'},{n:'万象归墟',k:'self',cd:15,a:8,d:1.5,m:1.6,r:150,pl:1,mg:1,c:'#7a5ad0'},{n:'影卫',k:'summon',cd:20,a:11,u:'shade',cnt:1,cap:2}],info:'会瞬移、会召影卫，归墟收拢时别站在他身边'}
});
for(const k in D){const d=D[k];if(d.info||d.mini){d.crit=.08;if(d.king)d.big=1}}
const KINGS=Object.keys(D).filter(k=>D[k].king);
Object.assign(D.bking,{info:'皮厚，一剑砍一片'});Object.assign(D.fking,{info:'魔抗高，攻击带小范围'});Object.assign(D.dragon,{info:'盘在场地上方，冰冻法阵会冻住一片'});
for(const k of KINGS)TBOSS[k]=D[k].n;
// 训练场的新对手和新波次
Object.assign(SPAR,{swamp:{n:'沼泽队',d:'毒雾、分裂、女巫',i:'shroom',l:[['shroom',5],['slime',5],['witch',1]]},desert:{n:'黄沙队',d:'减速、中毒、点燃',i:'mummy',l:[['mummy',6],['scorp',5],['salam',4]]},hunter:{n:'突袭队',d:'专打后排',i:'bat',l:[['bat',9],['shade',2]]},guards:{n:'铁壁队',d:'高护甲，有回血',i:'crab',l:[['crab',7],['bulwark',2],['lamp',2]]},elite:{n:'精英小队',d:'六种精英各一个',i:'taur',l:[['taur',1],['bulwark',1],['witch',1],['shade',1],['troll',1],['drum',1]]}});
WAVES.push([['slime',6],['shroom',4]],[['bat',8],['shade',1]],[['crab',6],['lamp',2],['bulwark',1]],[['mummy',6],['salam',5],['drum',1]],[['taur',2],['troll',1],['scorp',6]],[['toad',1],['slime',4]],[['witch',2],['bone',12]],[['thunder',1],['bat',5]]);
const Mob=(()=>{
let K=null,W=[];const bind=k=>K=k,clear=()=>{W=[]};
/* ---------- 每章的怪物 ---------- */
// 第 1 章和原来一样；之后每章换一批，数量按原来的强度折算。k 是精英和 Boss
const TH={2:{a:['bat','bone'],b:'bbow',w:'lamp',e:['bulwark','drum'],n:'rider',h:'spider'},3:{a:['shroom','slime'],b:'bbow',w:'wisp',e:['witch','troll'],n:'toad',h:'treant'},4:{a:['slime','crab'],b:'bbow',w:'lamp',e:['shade','witch'],n:'kraken',h:'moonw'},5:{a:['mummy','scorp'],b:'salam',w:'lamp',e:['bulwark','drum'],n:'pharaoh',h:'spider'},6:{a:['bat','crab'],b:'bbow',w:'wisp',e:['troll','taur'],n:'thunder',h:'mecha'},7:{a:['crab','bone'],b:'bbow',w:'lamp',e:['shade','bulwark'],n:'moonw',h:'eye'},8:{a:['bat','scorp'],b:'salam',w:'wisp',e:['taur','drum'],n:'thunder',h:'magma'},9:{a:['mummy','crab'],b:'bbow',w:'wisp',e:['bulwark','troll'],n:'mecha',h:'eye'},10:{a:['shroom','mummy'],b:'salam',w:'lamp',e:['shade','taur'],n:'voidk',h:'dragon'}};
const add=(L,t,n,k)=>{if(n<1)return;const o=L.find(q=>q[0]==t);if(o)o[1]+=n;else L.push(k?[t,n,k]:[t,n])};
function swap(list,ch,i=0){const h=TH[ch];if(!h)return list;const o=[];for(const[t,n]of list){if(t=='bone'){const m=Math.ceil(n/2);add(o,h.a[i%2],m);add(o,h.a[1-i%2],n-m)}else if(t=='bbow')add(o,h.b,n);else if(t=='wisp')add(o,h.w,Math.min(2,n)),add(o,'wisp',n-Math.min(2,n));else if(t=='brute')add(o,h.e[i%2],Math.ceil(n/2));else if(t=='bking'){add(o,h.e[0],n);add(o,h.e[1],n)}else if(t=='fking'){add(o,'fking',n>>1);add(o,h.e[i%2],Math.ceil((n-(n>>1))/1.3))}else add(o,t,n)}return o}
function chapter(list,ch,s,hard){const h=TH[ch];if(!h)return list;if(s<6)return swap(list,ch,s);if(hard)return h.h=='dragon'?[['fking',5],[h.e[0],2],[h.e[1],2],['dragon',1]]:[[h.h,1,2],[h.e[0],2],[h.e[1],1],[h.a[0],5],[h.w,1]];return[[h.n,1,ch>9?.55:ch>8?.65:.8],[h.a[0],5],[h.a[1],4],[h.b,3]]}
/* ---------- 招式 ---------- */
const heroes=()=>K.U().filter(q=>!q.side&&q.hp>0&&!(q.hide>0)&&!q.cof),mates=u=>K.U().filter(q=>q.side&&q.hp>0&&!q.host),ang=(u,g)=>Math.atan2(g.y-u.y,g.x-u.x);
const aim=(u,s,i)=>{const H=heroes();if(!H.length)return null;if(s.at=='far')return H.sort((a,b)=>Math.hypot(b.x-u.x,b.y-u.y)-Math.hypot(a.x-u.x,a.y-u.y))[0];if(!i)return K.cluster()||H[0];return H.sort((a,b)=>(a.wm||0)-(b.wm||0))[0]};
const say=(u,s)=>{if(s.n)K.tag(u,s.n,u.d.king?'#ff7a5a':'#ffcf3f')};
const put=o=>{W.push({t:0,...o});return o};
function cast(u,s){const H=heroes();if(!H.length)return false;const dd=(s.d||0)*(u.ph2?.88:1),base={u,s,d:dd,c:s.c||'#ff5a45'};
 switch(s.k){
 case'circle':{const n=s.cnt+(u.ph2&&s.cnt>1?1:0);for(let i=0;i<n;i++){const g=aim(u,s,i);if(!g)break;g.wm=K.T()+i*.001;const j=i>=H.length?46:8;put({...base,f:'o',x:K.cx(g.x+K.R(-j,j)),y:K.cy(g.y+K.R(-j,j)),r:s.r,d:dd+i*.12})}break}
 case'self':put({...base,f:'o',x:u.x,y:u.y,r:s.r,own:1});break;
 case'leap':{const g=aim(u,s,0);put({...base,f:'o',x:K.cx(g.x),y:K.cy(g.y),r:s.r,leap:1});break}
 case'blink':{const g=aim(u,{at:'far'},0);const f=g.x>K.CX()?-1:1;K.puff(u.x,u.y-14,s.c,10,110);u.x=K.cx(g.x+f*(g.d.r+u.d.r+8));u.y=K.cy(g.y+2);u.face=-f;u.tgt=g;u.re=1.2;K.puff(u.x,u.y-14,s.c,10,110);put({...base,f:'o',x:u.x-f*16,y:u.y,r:s.r});break}
 case'line':case'charge':{const g=aim(u,s,0),a=ang(u,g),n=s.cnt||1;u.face=Math.cos(a)<0?-1:1;for(let i=0;i<n;i++)put({...base,f:'l',x:u.x,y:u.y,a:a+(i-(n-1)/2)*(s.sp||0),w:s.w,l:s.l,rush:s.k=='charge'});break}
 case'fan':{const g=u.tgt&&u.tgt.hp>0?u.tgt:aim(u,s,0),a=ang(u,g);u.face=Math.cos(a)<0?-1:1;put({...base,f:'f',x:u.x,y:u.y,a,r:s.r,ang:s.ang});break}
 case'summon':{const have=mates(u).filter(q=>q.t==s.u).length,n=Math.min(s.cnt,s.cap-have);if(n<1)return false;for(let i=0;i<n;i++)spawn(s.u,u.x+(i-(n-1)/2)*34,u.y+(i%2?26:14),u);K.snd('roar');break}
 case'ward':{const L=s.r?mates(u).filter(q=>Math.hypot(q.x-u.x,q.y-u.y)<s.r+q.d.r):[u];for(const q of L){const v=(q.d.king||!s.r?u.max:Math.min(u.max,q.max*2.2))*s.v;if(q.sh>v)continue;q.sh=q.shM=v;q.shT=s.t;q.shO={};K.ring(q,q.d.r*2,s.c)}break}
 case'rally':for(const q of mates(u)){K.buff(q,{...s.o},s.t,'rally');K.ring(q,q.d.r*1.8,s.c)}K.snd('roar');break;
 case'mend':{const L=s.me?[u]:mates(u).filter(q=>q.hp<q.max*.9).sort((a,b)=>a.hp/a.max-b.hp/b.max).slice(0,1);if(!L.length||s.me&&u.hp>u.max*.85)return false;for(const q of L){const v=Math.min(q.max-q.hp,(q.d.big?.35:1)*s.v*q.max);if(s.me)q.hp+=Math.min(q.max-q.hp,q.max*s.v);else q.hp+=v;K.ring(q,q.d.r*2,s.c);K.puff(q.x,q.y-16,s.c,7,70)}break}
 case'volley':for(let i=0;i<s.cnt;i++)K.shot(u,H[i%H.length],s.sh,u.atk*(1+u.B.atk)*s.m,s);break}
 u.sw=1;u.lock=s.k=='leap'?dd+.1:s.k=='charge'?dd:Math.min(dd*.8,.8)||.35;say(u,s);return true}
// 小怪和召来的怪不掉金币，免得拖着 Boss 刷钱
function spawn(t,x,y,src,k){const u=K.spawn(t,K.cx(x));u.sy=u.y=K.cy(y);u.drop=.5;u.free=1;if(src){const a=src.k0||1;if(a!=1)u.k0=a}return u}
const inside=(w,q)=>{const dx=q.x-w.x,dy=q.y-w.y,R=q.d.r*.6;if(w.f=='o')return Math.hypot(dx,dy/.8)<w.r+R;const l=Math.hypot(dx,dy);if(w.f=='f'){let a=Math.atan2(dy,dx)-w.a;a=Math.atan2(Math.sin(a),Math.cos(a));return l<w.r+R&&(Math.abs(a)<w.ang/2||l<q.d.r+8)}const c=Math.cos(w.a),s=Math.sin(w.a),t=dx*c+dy*s;return t>-10&&t<w.l+R&&Math.abs(dx*s-dy*c)<w.w+R};
function effect(u,q,e){if(q.hp<=0||q.d.obj)return;const safe=q.imm>0||q.inv>0;if(e.st)K.stun(q,e.st);if(e.dt)K.dot(u,q,e.dt[0],e.dt[1],e.dt[2]);if(safe)return;if(e.fz&&!(q.warm>0))q.frz=Math.max(q.frz||0,e.fz);if(e.sl)q.slow=Math.max(q.slow||0,e.sl);if(e.bl)q.blind=Math.max(q.blind||0,e.bl)}
const move=(u,q,v)=>{if(q.d.obj||q.imm>0||q.inv>0)return;const a=ang(u,q),l=Math.hypot(q.x-u.x,q.y-u.y),d=v<0?-Math.min(150,Math.max(0,l-u.d.r-q.d.r-6)):v;q.kx+=Math.cos(a)*d*9;q.ky+=Math.sin(a)*d*9};
function land(w){const{u,s}=w;for(const q of heroes())if(inside(w,q)){K.hurt(q,u.atk*(1+u.B.atk)*s.m*(u.d.king?.78:1),'skill',u,{magic:!!s.mg});effect(u,q,s);if(q.hp>0){if(s.pl)move(u,q,-1);if(s.ps)move(u,q,60)}}
 if(w.f=='o')K.boom(w.x,w.y,w.r*.8,w.c);else{K.streak(w);K.snd('boom')}if(w.rush){const x=K.cx(w.x+Math.cos(w.a)*w.l*.85),y=K.cy(w.y+Math.sin(w.a)*w.l*.85);u.dash={x0:u.x,y0:u.y,x,y,t:0}}}
function step(dt){if(!W.length)return;for(const w of W){if(w.u.hp<=0&&!w.hit){w.off=1;continue}w.t+=dt;if(w.own&&!w.hit){w.x=w.u.x;w.y=w.u.y}
  if(w.leap&&!w.up&&w.t>=w.d-.42){w.up=1;K.puff(w.u.x,w.u.y,'#cbbcae',10,110);w.u.x=w.x;w.u.y=w.y;w.u.drop=1}
  if(!w.hit&&w.t>=w.d){w.hit=1;land(w);w.acc=0}
  if(w.hit&&w.s&&w.s.gd){w.acc+=dt;if(w.acc>=.5&&w.u.hp>0){w.acc-=.5;for(const q of heroes())if(inside(w,q)&&!q.d.obj){K.hurt(q,w.u.atk*.22,'dot',w.u,{dk:'burn'});if(w.s.sl)q.slow=Math.max(q.slow||0,.6)}}}}
 W=W.filter(w=>!w.off&&w.t<w.d+(w.hit&&w.s.gd||0)+(w.hit?0:9))}
// 每个怪每一步：返回 true 表示正在放招，不走路也不普攻
function tick(u,dt){const d=u.d;if(d.regen&&u.hp<u.max)u.hp=Math.min(u.max,u.hp+u.max*d.regen*dt);
 if(d.king&&!u.ph2&&u.hp<u.max*.5){u.ph2=1;u.rate*=1.2;K.ring(u,70,'#ff5a45');K.tag(u,'狂怒','#ff5a45');K.snd('roar')}
 if(u.dash){const e=u.dash;e.t+=dt/.2;const k=Math.min(1,e.t);u.x=e.x0+(e.x-e.x0)*k;u.y=e.y0+(e.y-e.y0)*k;if(k>=1)u.dash=null;return true}
 if(!d.mob||u.charm>0)return false;if(!u.ms)u.ms=d.mob.map(s=>s.a*K.R(.9,1.15));const sp=dt*(u.ph2?1.25:1)*(u.slow>0?.8:1);for(let i=0;i<u.ms.length;i++)u.ms[i]-=sp;
 if(u.lock>0){u.lock-=dt;u.mv=0;return true}if(u.hush>0)return false;const i=u.ms.findIndex(v=>v<=0);if(i<0)return false;if(cast(u,d.mob[i])){u.ms[i]=d.mob[i].cd;for(let j=0;j<u.ms.length;j++)if(j!=i)u.ms[j]=Math.max(u.ms[j],1.1);return true}u.ms[i]=1.5;return false}
// 普攻附带的效果
function on(u,g,dmg){const e=u.d.on;effect(u,g,e);if(e.ls)u.hp=Math.min(u.max,u.hp+dmg*e.ls)}
// 倒下时；返回 true 表示又站起来了
function die(u){const d=u.d;if(d.revive&&!u.rev){u.rev=1;u.hp=u.max*d.revive;u.stun=u.frz=0;u.dots=[];u.inv=Math.max(u.inv||0,1);u.lock=.9;K.ring(u,90,'#6fe6c9');K.puff(u.x,u.y-20,'#6fe6c9',18,150);K.tag(u,'亡者归来','#6fe6c9');K.snd('roar');return true}
 if(d.split)for(let i=0;i<d.split[1];i++)spawn(d.split[0],u.x+(i?14:-14),u.y,u);
 if(d.gas)put({u:{...u,hp:1,B:{atk:0},d:u.d},s:{m:.6,dt:[.3,3,'poison'],mg:1},f:'o',x:u.x,y:u.y,r:d.gas[0],d:.7,c:'#9be04a'});return false}
/* ---------- 画预警 ---------- */
const path=(c,w,k)=>{c.beginPath();if(w.f=='o')c.ellipse(w.x,w.y,w.r*k,w.r*.8*k,0,0,7);else if(w.f=='f'){c.moveTo(w.x,w.y);c.arc(w.x,w.y,w.r*k,w.a-w.ang/2,w.a+w.ang/2);c.closePath()}else{c.save();c.translate(w.x,w.y);c.rotate(w.a);c.rect(0,-w.w,w.l*k,w.w*2);c.restore()}};
function under(c,time){for(const u of K.U())if((u.d.elite||u.d.king)&&u.hp>0){const r=u.d.r*1.35;c.lineWidth=5;c.strokeStyle=INK;c.beginPath();c.ellipse(u.x,u.y+1,r,r*.42,0,0,7);c.stroke();c.lineWidth=2.4;c.strokeStyle=u.d.king?'#ff5a45':'#ffcf3f';c.stroke()}
 for(const w of W){c.save();if(w.hit){const k=1-(w.t-w.d)/(w.s.gd||1);c.globalAlpha=.38*Math.min(1,k*3)+.05*Math.sin(time*9);path(c,w,.94);c.fillStyle=w.c;c.fill();c.lineWidth=2.4;c.strokeStyle=w.c;c.stroke();for(let i=0;i<5;i++){const a=i*1.257+w.x,p=(time*.9+i*.37)%1;c.globalAlpha=.8*(1-p)*Math.min(1,k*3);c.fillStyle='#fff';c.beginPath();c.arc(w.x+Math.cos(a)*w.r*.55,w.y+Math.sin(a)*w.r*.4-p*14,2.6*(1-p)+.8,0,7);c.fill()}}else{const k=Math.min(1,Math.max(0,w.t/w.d));c.globalAlpha=.2;path(c,w,1);c.fillStyle='#e2432f';c.fill();c.globalAlpha=.34;path(c,w,k);c.fillStyle=w.c;c.fill();c.globalAlpha=.75+.25*Math.sin(time*16);path(c,w,1);c.lineWidth=4.500;c.strokeStyle=INK;c.stroke();c.lineWidth=2.200;c.strokeStyle='#ffd0c0';c.stroke()}c.restore()}}
return{bind,clear,swap,chapter,step,tick,on,die,under,TH,effect,get W(){return W}}})();
