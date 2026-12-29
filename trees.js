/* ---------- 每名英雄的天赋树和命座 ----------
每条写成「名字 效果码」，说明文字由效果码自动生成，写什么就是什么。
self 自身三层｜lead 带队三层｜ult 终极｜star 星座名｜con 六层命座（第 3 层固定技能效果 +25%，第 5 层固定带队效果 +50%，只起名字）
效果码：触发>动作 动作;触发>动作。没有触发就是常驻。
常驻：a攻击 H生命 r攻速 c暴击 d护甲 m移速 R射程 v吸血 D减伤（自己）；L:谁:效果 = 上阵就给全军某类兵；G名字数值 = 全局；K冷却减 S技能效果 E再放一次几率 O开战就绪
触发：hN每第N次普攻 k击杀 x暴击 s开战 c放技能 lN生命首次低于N% tN每N秒 gN受击N%几率
动作：前缀 *目标附近 !全体敌人 无前缀=目标；dmg伤害 burn/poison/bleed每秒伤害@秒 slow stun frz vul weak arm push pull gold cd heal/Theal/Wheal sh/Tsh/Wsh inv buf/Tbuf:效果@秒 sum:兵数量 */
const TREES={
langren:{star:'天狼座',self:['猎印 h3>vul12@4','裂爪 h4>*dmg1.5 bleed0.4@4','孤狼 l50>heal25 buf:r30@8'],lead:['狼王 L:melee:a8m8','嗜血 L:melee:v4','夜战 L::c4'],ult:'月食 t12>!stun0.8 Tbuf:a12@6',con:['初嚎 s>!weak15@6','血月 k>heal4 buf:a6@6','獠牙','唤群 c>sum:wolf3','头狼','月神化身 O;K4;c>!vul20@8']},
hongyue:{star:'雷鼓座',self:['铁胆 H15','震击 h5>*dmg1.5 *stun0.5','不退 l50>sh30 buf:D25@6'],lead:['军威 L::H6','同鼓 s>Tsh8','山岳阵 L:tank:H15d10'],ult:'万鼓齐鸣 c>!slow35@4 Tbuf:a20@6',con:['先声 s>!stun1','鼓面生雷 c>!dmg1.5','重槌','护鼓 t8>Wsh20x4','千军同心','天雷降世 K4;c>!dmg2 !stun0.8']},
qinghe:{star:'百草座',self:['露珠 h3>Wheal6x1','藤缚 h6>*slow40@3','灵根 r15;H12'],lead:['沃土 L::H5','药香 Gheal12','四季常青 Gregen0.4'],ult:'万物生 t10>Theal6 Tbuf:d15@5',con:['嫩芽 s>Tsh6','花粉 c>!weak15@5','深根','晨露 t6>Wheal15x2','繁茂','神农 K4;l99>Theal20;c>Tbuf:a20@6']},
wuying:{star:'夜鸦座',self:['暗羽 c12','割喉 h4>dmg1.8 bleed0.4@4','影遁 l50>inv1.5 cd6'],lead:['夜行 L:sin:a12m10','猎杀令 L::c4','无声 Gfirst25'],ult:'永夜 k>buf:a8r8@6',con:['鸦羽刃 x>bleed0.3@4','双翼 S15;r10','群鸦','收割 k>cd0.6 heal5','鸦巢','影杀 E30;c>buf:c40@5']},
hongxiao:{star:'赤练座',self:['灵蛇 r15','毒绫 h4>*poison0.3@4','浴血 v12;a8'],lead:['巾帼 L:war:r10','背水 Glow12','红妆 L:melee:v5'],ult:'血色霓裳 c>*pull buf:D25@8',con:['起舞 s>buf:a30r20@8','缠颈 h5>*vul12@4','九尺红绫','不倒 l40>heal35 sh20','同袍血','赤焰天女 O;K5;k>*dmg0.8']},
modou:{star:'天工座',self:['连弩 h3>dmg0.8','改良箭镞 a12;R25','自爆机关 l50>*dmg3 *push'],lead:['军械 L:arc:a10','护甲片 L::d6','流水线 Gcdr10'],ult:'天工开物 t9>*dmg2.5 *burn0.4@3',con:['备用零件 s>sum:turret1','精密 c8;r10','大匠','铁蒺藜 t7>*slow40@3 *dmg1','兵工厂','神机 K4;c>sum:turret1 Tbuf:r20@6']},
chengyuan:{star:'苍龙座',self:['龙鳞 d15;H10','枪出如龙 h4>*dmg1.4','御风 m20;r12'],lead:['龙旗 L:war:a10','疾风军 L::m10r5','龙威 !weak'],ult:'龙魂 k>heal4 cd0.5',con:['寒枪 h5>frz0.8','龙血 v10;H12','真龙吐息','护主 g15>*push sh8','龙骑军','九天龙吟 K4;c>!dmg1.5 !slow40@4']},
guanwei:{star:'紫微座',self:['星火 h3>*dmg0.7','推演 K2','命数 c10;a10'],lead:['占卜 L:mag:c8','吉兆 L::c3a3','观星阵 Gcdr10'],ult:'星河倒悬 t8>!dmg1.2',con:['引星 s>*dmg3','凶星 c>*vul20@5','群星','逢凶化吉 l50>inv2 heal30','天象','紫微帝星 E35;x>cd0.5']},
kongji:{star:'梵钟座',self:['金身 D12;H10','晨钟 h4>*stun0.6','舍身 l40>Theal12 inv2'],lead:['清心 Gccr20','护法 L::d8','诵经 Gregen0.3'],ult:'大千 t12>Tsh10 !weak15@4',con:['木鱼 t5>Wheal8x3','戒律 g20>stun0.8','洪钟','袈裟 s>Tsh8','众生','涅槃 K6;c>Theal12 Tbuf:D15@5']},
xiaochuan:{star:'白虎座',self:['虎爪 h4>*dmg1.2 bleed0.3@4','兽性 r12;a8','王者之躯 H15;D8'],lead:['虎贲 L:melee:a8','威慑 L:tank:H10','狩猎 L:sin:a10c6'],ult:'百兽之王 s>sum:wolf3',con:['伏击 s>buf:a40@6','虎牙 x>arm25@4','震山','嗜血 k>heal6 buf:r10@5','虎威','白虎真身 K4;c>buf:a35v15@8']},
cangyin:{star:'鲛珠座',self:['水箭 h4>*dmg0.8 *slow25@2','深海 H15;d8','回潮 c>heal15'],lead:['海歌 L:rng:r8','润泽 Gheal10','暗流 Geslow6'],ult:'沧海月明 t10>!slow30@4 Theal4',con:['浪花 c>Tsh8','寒泉 h6>*frz0.8','深潮','鲛绡 s>Tbuf:D15@8','海国','归墟 E25;K3;c>*pull *dmg2']},
luokan:{star:'铁骑座',self:['披甲 d15','马刀 h5>*dmg1.5','长驱 k>cd0.6'],lead:['骑兵操典 L:war:H10','同进 L:melee:m12','破阵 Gfirst25'],ult:'铁流 c>Tbuf:a15m25@5',con:['先锋 O','枪势 S20','冲阵','马革 l40>sh35 *push','铁军','踏破山河 K4;c>!stun0.6 buf:D30@5']},
liuqi:{star:'天弓座',self:['鹰眼 R30;c8','连珠 h4>dmg1.2','屏息 x>vul10@3'],lead:['射艺 L:arc:c8','强弓 L:rng:a8','齐射令 s>Tbuf:r20@8'],ult:'百步穿杨 h6>dmg4',con:['落月 k>cd0.8','柳叶 r12;a8','惊弦','避矢 l50>inv1.5 *push','弓阵','射日 E30;c>buf:r50@5']},
tongxu:{star:'炉火座',self:['铁砧 H15','飞溅 g25>*burn0.3@3','热锤 h4>*dmg1.3 *arm15@4'],lead:['锻甲 L:tank:d12','淬火 L::a4','补甲 t10>Wsh15x3'],ult:'熔岩之躯 t6>*dmg1 *burn0.3@3',con:['起炉 s>sh25','老茧 D10','百炼','火星 k>*dmg0.8','匠门','神匠 K4;c>Tsh12 !arm20@5']},
lanpopo:{star:'蛊王座',self:['毒针 h2>poison0.3@4','蛊衣 g20>poison0.5@4','炼蛊 a15'],lead:['苗药 Gheal8','毒经 Gdot15','巫术 L:mag:a10'],ult:'蛊海 k>*poison0.4@4',con:['蛊卵 s>!poison0.2@6','腐蚀 c>!arm20@6','蛊母','金蚕 t7>heal8 sh8','寨主','万毒归宗 K4;c>!slow25@6 !vul12@6']},
jinmandou:{star:'财神座',self:['金盾 l60>sh30','算盘 h4>dmg1.5 gold1','胖有胖福 H18'],lead:['行商 Gcoin10','犒赏 L::a5','赏金 L:t0:r12'],ult:'千金散尽 t12>gold10 Tbuf:a12@6',con:['开张 s>gold20','见钱眼开 k>gold1','豪掷','护镖 s>sum:shield1','商会','聚宝盆 K3;c>Tsh10 Tbuf:r20@6']},
huiren:{star:'猎月座',self:['银刃 a12','追猎 h4>dmg1.5 slow40@2','老练 k>heal6'],lead:['猎魔 Gboss10','狩夜 L:sin:c8','悬赏 Gcoin8'],ult:'月下猎杀 x>dmg0.8 bleed0.3@4',con:['伏兵 s>buf:c30r20@8','诅咒 c>vul25@6','银链','脱身 l50>inv1.5 cd5','猎团','血月 E30;K3;k>cd1']},
xiaoman:{star:'纸鸢座',self:['风刃 h4>*dmg0.8 *push','轻盈 r15','高空 R40;a6'],lead:['风向 L:rng:r8','顺水 L::m8','天线 L:arc:R20a6'],ult:'大风起 t9>!push Tbuf:r15@5',con:['放飞 s>Tbuf:r15m20@8','风铃 c>!slow25@4','长线','风护 t8>Wsh12x4','满天','乘风 K4;c>cd3 Tbuf:a18@6']},
laopan:{star:'磐石座',self:['石肤 D12','重凿 h4>*dmg1.4 *stun0.4','地基 H15;d10'],lead:['筑城 L::d8','固守 L:tank:D8','修补 Gregen0.3'],ult:'不动如山 t9>Tsh7 sh12',con:['预制 O','飞石 t6>*dmg1.2','叠石','碎岩 g20>*arm20@4 *dmg0.5','石工队','万里长城 K5;c>Tbuf:D18@6 !slow20@5']},
azhuo:{star:'孤剑座',self:['剑心 c12','快剑 r15','破绽 h5>dmg2 arm25@4'],lead:['剑意 L:war:c6','同门 L:melee:a7','专注 Gboss8'],ult:'人剑合一 x>buf:a6r6@5',con:['拔剑 O','残影 k>inv0.4 cd0.8','十年一剑','剑气护体 l50>sh25 buf:c30@6','剑冢','剑仙 E30;S15;c>*dmg3']},
aying:{star:'流萤座',self:['灯火 h3>*burn0.2@3','柔光 h5>Wheal8x2','不灭 l50>heal30 Theal6'],lead:['夜巡 L::H5','暖意 Gheal10','驱暗 L::c3r3'],ult:'长明 t8>Tbuf:a10d10@5 Theal3',con:['点灯 O','飞萤 t5>*dmg1','千灯','灯影 c>Tsh8','归途','星火燎原 K4;c>!burn0.3@5 Theal10']},
tuoke:{star:'雪犬座',self:['冰镐 h4>dmg1.3 slow30@2','耐寒 H15;d8','雪地行军 m20;a8'],lead:['狗拉雪橇 L::m8','伏击手 L:sin:c8','北风 Geslow5'],ult:'狼群 s>sum:wolf2;k>buf:r8@5',con:['哨声 s>sum:wolf1','冻伤 c>!slow25@4','犬王','依偎 l50>heal25 sh20','雪原','极夜 K4;c>sum:wolf2 !frz0.6']},
pixiaoli:{star:'霹雳座',self:['静电 h3>*dmg0.6','带电 g25>stun0.5 dmg0.8','蓄能 K2;a8'],lead:['雷法 L:mag:r8','避雷针 L::d5','电光 L::r4'],ult:'五雷轰顶 t9>*dmg3 *stun0.8',con:['打雷啦 s>!dmg0.8','导电 c>!vul10@5','雷霆','闪身 l50>inv1.5 !stun0.5','雷部','雷公真传 E35;x>*dmg0.6']},
amu:{star:'新星座',self:['操练 H15','木枪 h4>dmg1.4','不服输 l50>heal20 buf:a30@8'],lead:['点兵 L:t0:H10','口号 s>Tbuf:a12@8','袍泽 L:t0:r8d6'],ult:'老兵不死 t12>sum:axe2',con:['多叫几个 s>sum:axe2','带头冲 a12;m15','大集合','补给 t8>Wheal10x4','新兵营','百夫长 K4;c>sum:bers1 Tbuf:a15@6']},
xiaodeng:{star:'灯芯座',self:['多背咒语 a12','火苗 h3>burn0.3@3','手快 r15'],lead:['同学 L:mag:H12','照明 L:rng:c4','课堂笔记 Gcdr8'],ult:'学有所成 h5>*dmg2 *burn0.3@3',con:['预习 O','引燃 k>*burn0.4@3','苦读','护身符 l60>sh35','学院','大法师 E35;S15;c>*vul15@4']},
laochai:{star:'山林座',self:['陷阱 t7>*slow50@3 *dmg0.8','强弩 a12;R20','老猎手 k>heal5'],lead:['围猎 L:arc:a8','驯狼 L:sin:H12','山货 Gcoin6'],ult:'天罗地网 c>*bleed0.5@5',con:['埋伏 s>*stun1.5','剥皮刀 h4>dmg1.3 bleed0.3@3','韧网','猎犬 s>sum:wolf1','猎帮','山林之主 K4;c>!slow40@4 *dmg2.5']},
doudou:{star:'药瓶座',self:['酸瓶 h4>*poison0.3@4','跑得快 m20;r10','试药 t6>heal10'],lead:['补药 L::H4','药方 Gheal12','凉茶 Gccr12'],ult:'灵丹 t9>Wheal25x2',con:['随身药箱 s>Tsh5','泼药 c>*dmg2 *weak20@4','满瓶','偏方 k>Wheal8x1','药铺','药王 K3;c>Tbuf:H0d15@6 Theal8']},
dashao:{star:'灶火座',self:['大铁锅 d15;H8','铁勺 h4>stun0.7 dmg1','热油 g20>*burn0.3@3'],lead:['伙食 L::H4','下饭 L:melee:a6','夜宵 Gregen0.3'],ult:'流水席 t10>Theal5 Tbuf:a10@5',con:['早饭 s>Tbuf:H0a12@8','管饱 H18','大火','剩饭 l50>heal40','食堂','食神 K4;c>Tsh10 Tbuf:r15@6']},
laobang:{star:'更鼓座',self:['灯笼 h4>*dmg1','夜路 d10;H10','提神 t7>Tbuf:r8@4'],lead:['巡夜 L::d5','平安 Gccr12','天干物燥 Geslow4'],ult:'五更 t12>!stun1',con:['一更 s>!slow30@5','二更 c>!weak15@5','三更响','四更 t8>Wheal10x3','守夜','天亮了 K4;c>!dmg1.5 Theal6']},
shitou:{star:'矿灯座',self:['抡镐 h4>dmg1.4 arm20@4','结实 H15','矿工帽 D10'],lead:['开采 L:war:H8','挖宝 Gcoin8','地道 L:melee:d8'],ult:'塌方 t9>*dmg2 *stun0.8',con:['雷管 s>*dmg2.5','矿渣 g20>*dmg0.7','满车炸药','坑道支架 s>Tsh6','矿队','开山 K5;E25;c>*vul20@5']},
aling:{star:'飞羽座',self:['飞刀 h3>dmg0.9','轻功 m25;r8','身轻 g20>inv0.5'],lead:['传令 L::r4','捷报 k>Tbuf:a3@4','驿马 L:melee:m10'],ult:'一日千里 c>Tbuf:a12r12@5',con:['急件 O','折返 k>cd0.8','快马','回信 l50>inv2 heal25','驿站','万里飞书 K4;c>cd3 !dmg1.2']},
aou:{star:'牵丝座',self:['飞线 h4>*slow30@3 dmg1','备用木料 H12','巧手 K2'],lead:['修理 L:tank:d8','木甲 L::H4','机关术 Gcdr8'],ult:'傀儡戏 t10>*stun0.8 *weak20@4',con:['小木偶 s>sh30','刺线 c>*bleed0.4@5','精雕','替身 l50>inv2 cd6','戏班','提线人生 K4;c>Tsh9 *pull']},
laowang:{star:'渔舟座',self:['鱼叉 h4>dmg1.6','老江湖 H10;d8','收竿 k>cd0.5'],lead:['渔火 L:rng:H8','鲜鱼汤 Gregen0.2','满载 Gcoin8'],ult:'巨浪 t9>*dmg1.5 *push *slow30@3',con:['打窝 s>*pull *slow40@4','快手 r12;a8','钓大鱼','船家饭 t8>Theal3','渔村','龙王 E30;K3;c>*stun1']},
shigan:{star:'金刚座',self:['铁拳 h3>dmg0.8','硬气功 D10;H8','一鼓作气 k>buf:a10r10@5'],lead:['拳谱 L:war:a7','晨练 L:melee:H7','精神 L::r3'],ult:'金刚不坏 l40>inv3 heal25',con:['抢攻 s>buf:r40@6','寸拳 x>stun0.4','连环','吐纳 t6>heal8','武馆','拳圣 K3;E25;c>*dmg2.5 *push']},
aheng:{star:'幽兰座',self:['花镖 h4>poison0.4@4','采撷 k>heal6','清香 a10;r8'],lead:['草席 L::H4','驱虫 Gdot12','熏香 L:sup:r12H10'],ult:'百花杀 t8>*poison0.4@5 *weak15@4',con:['香囊 s>Tbuf:D10@8','迷迭 c>*slow40@4','浓雾','解毒 t7>Wheal12x2','药园','花神 K4;c>!weak20@5 Theal8']},
dazhuang:{star:'城垣座',self:['盾墙 D12','长戟 h4>*dmg1.2','壮实 H18'],lead:['站岗 L:tank:H8','列阵 s>Tbuf:D15@8','换防 L:t0:d8'],ult:'固若金汤 g15>Tsh3',con:['早班 s>sh30','推搡 c>*dmg1.5 *stun0.6','铁闸','轮休 l50>heal35','城防军','城在人在 K4;c>Tsh12 Tbuf:d20@6']},
xiaotang:{star:'糖霜座',self:['糖珠 h3>*slow25@2','甜心 h5>Wheal6x2','脆皮 l50>sh30 *frz1'],lead:['零嘴 L::H4','糖分 L::r4','冰镇 Geslow4'],ult:'糖果屋 t10>*frz1 Theal4',con:['见面糖 s>Tsh6','黏牙 c>vul25@5','厚糖衣','跳跳糖 k>*dmg0.7','糖铺','冰糖葫芦 K4;c>!slow35@5 *dmg3']}};
TREES.chengyuan.lead[2]='龙威 s>!weak18@8';
const TREE=(()=>{
const F={'':'全军','melee':'近战兵','rng':'远程兵','t0':'普通兵种',tank:'坦克',war:'战士',sin:'刺客',arc:'射手',mag:'法师',sup:'辅助'},ST={a:['攻击','%','atk'],H:['生命','%','hp'],r:['攻速','%','rate'],c:['暴击率','%','crit'],d:['护甲','','ar'],m:['移速','%','spd'],R:['射程','','rng'],v:['吸血','%','ls'],D:['受到的伤害','%','dr']};
const GL={coin:'击杀金币',heal:'所有治疗效果',regen:'全军每秒回复生命',boss:'全军对 Boss 伤害',dot:'所有持续伤害',ccr:'全军被控制的时间',cdr:'全军招牌技能冷却',first:'每个兵第一次攻击伤害',eslow:'所有敌人移速',low:'生命低于一半的友军攻击'};
const stats=s=>[...s.matchAll(/([aHrcdmRvD])([\d.]+)/g)].map(m=>[m[1],+m[2]]).filter(q=>q[1]);
const sTxt=s=>stats(s).map(([k,v])=>`${ST[k][0]} ${k=='D'?'-':'+'}${v}${ST[k][1]}`).join('、');
const sObj=s=>Object.fromEntries(stats(s).map(([k,v])=>[ST[k][2],ST[k][1]?v/100:v]));
// 解析一条效果码
const parse=code=>code.split(';').map(q=>{const i=q.indexOf('>');if(i<0)return{t:'',a:[one(q)]};const tr=q.slice(0,i);return{t:tr[0],n:+tr.slice(1)||0,a:q.slice(i+1).split(' ').map(one)}});
function one(s){let z='';if(s[0]=='*'||s[0]=='!'){z=s[0];s=s.slice(1)}let m;
 if(m=s.match(/^L:(\w*):(.+)$/))return{k:'L',f:m[1],o:sObj(m[2]),x:sTxt(m[2])};if(m=s.match(/^G([a-z]+)([\d.]+)$/))return{k:'G',g:m[1],v:+m[2]/100,w:+m[2]};if(m=s.match(/^(T?)buf:([^@]+)@([\d.]+)$/))return{k:'buf',team:!!m[1],o:sObj(m[2]),x:sTxt(m[2]),s:+m[3]};if(m=s.match(/^sum:([a-z]+)(\d+)$/))return{k:'sum',u:m[1],v:+m[2]};if(m=s.match(/^(T|W)?(heal|sh)([\d.]+)(?:x(\d+))?$/))return{k:m[2],w:m[1]||'',v:+m[3],n:+m[4]||0};
 if(m=s.match(/^(dmg|burn|poison|bleed|slow|stun|frz|vul|weak|arm|push|pull|gold|cd|inv)([\d.]+)?(?:@([\d.]+))?$/))return{k:m[1],v:+m[2]||0,s:+m[3]||0,z};if(m=s.match(/^([KSE])([\d.]+)$/))return{k:m[1],v:+m[2]};if(s=='O')return{k:'O'};if(/^([aHrcdmRvD][\d.]+)+$/.test(s))return{k:'P',o:sObj(s),x:sTxt(s)};throw Error('效果码写错：'+s)}
const TR={h:n=>`每第 ${n} 次普攻，`,k:()=>'每击杀 1 个，',x:()=>'暴击时，',s:()=>'开战时，',c:()=>'放主动技能时，',l:n=>n>=99?'每场首次受伤时，':`每场生命首次低于 ${n}% 时，`,t:n=>`每 ${n} 秒，`,g:n=>`受到攻击时有 ${n}% 几率，`};
function say(e){const z=e.z=='!'?'所有敌人':e.z=='*'?'目标附近的敌人':'目标';switch(e.k){
case'P':return'自己'+e.x;case'L':return F[e.f]+e.x;case'G':return`${GL[e.g]} ${'ccr cdr eslow'.includes(e.g)?'-':'+'}${e.w}%`;case'K':return`主动技能冷却 -${e.v} 秒`;case'S':return`主动技能效果 +${e.v}%`;case'E':return`放技能后有 ${e.v}% 几率马上再放一次`;case'O':return'开战时主动技能已经就绪';
case'buf':return`${e.team?'全军':'自己'}${e.x}，持续 ${e.s} 秒`;case'sum':return`召来 ${e.v} ${{turret:'座弩塔',wolf:'只影牙狼',axe:'个獠牙斧兵',shield:'个磐石卫',bers:'个双斧狂徒'}[e.u]}，只打这一场`;case'heal':return`${e.w=='T'?'全军':e.w=='W'?`生命最低的 ${e.n} 个友军`:'自己'}回复 ${e.v}% 生命`;case'sh':return`${e.w=='T'?'全军':e.w=='W'?`生命最低的 ${e.n} 个友军`:'自己'}获得 ${e.v}% 生命的护盾`;
case'dmg':return`对${z}造成 ${e.v} 倍伤害`;case'burn':case'poison':case'bleed':return`让${z}${{burn:'灼烧',poison:'中毒',bleed:'流血'}[e.k]} ${e.s} 秒，每秒 ${e.v} 倍伤害`;case'slow':return`${z}移速 -${e.v}%，持续 ${e.s} 秒`;case'stun':return`打晕${z} ${e.v} 秒`;case'frz':return`冰冻${z} ${e.v} 秒`;case'vul':return`${z}受到的伤害 +${e.v}%，持续 ${e.s} 秒`;case'weak':return`${z}攻击 -${e.v}%，持续 ${e.s} 秒`;case'arm':return`${z}护甲 -${e.v}%，持续 ${e.s} 秒`;case'push':return`推开${z}`;case'pull':return`把${z}拉到一起`;case'gold':return`多得 ${e.v} 金币`;case'cd':return`主动技能冷却 -${e.v} 秒`;case'inv':return`自己无敌 ${e.v} 秒`}}
const text=code=>parse(code).map(q=>(q.t?TR[q.t](q.n):'')+q.a.map(say).join('，')).join('；');
const split=s=>{const i=s.indexOf(' ');return i<0?[s,'']:[s.slice(0,i),s.slice(i+1)]};
// 统一成 {n 名字, d 说明, fx 解析后的效果}
const R={};for(const id of Object.keys(TREES)){const q=TREES[id],mk=s=>{const[n,c]=split(s);return{n,d:text(c),fx:parse(c)}};const con=q.con.map((s,i)=>i==2?{n:s,d:'主动技能效果 +25%',fx:parse('S25')}:i==4?{n:s,d:'带队效果 +50%',fx:[]}:mk(s));R[id]={star:q.star,skill:HERO[id].tal.map(([n,d])=>({n,d,fx:[]})),self:q.self.map(mk),lead:q.lead.map(mk),ult:mk(q.ult),con}}
return R})();
