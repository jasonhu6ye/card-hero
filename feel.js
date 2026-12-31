// 打击感：只管画面和声音。战斗照常按固定步长往前算，这里从不改伤害、冷却、蓄力和判定，也不用战斗的随机数
const Feel=(()=>{
const $=i=>document.getElementById(i),{S,E,L,sprite}=Art,TAU=6.2832;
const DEF={fx:1,shake:1,zoom:1,perf:'auto',fps:60,all:80,hit:100,skill:100,ui:80,spd:1,num:2,tag:2,solo:1,hold:0},cfg={...DEF};try{const o=JSON.parse(localStorage.ch_feel||'{}');for(const k in DEF)if(typeof o[k]==typeof DEF[k])cfg[k]=o[k]}catch{}
const still=matchMedia('(prefers-reduced-motion:reduce)').matches,keep=()=>{try{localStorage.ch_feel=JSON.stringify(cfg)}catch{}};
let sd=77;const rnd=(a=0,b=1)=>{sd=sd*16807%2147483647;return a+sd/2147483647*(b-a)};
// 全英雄共用的手感规范。每次出手都是：前摇、命中、停顿、后摇、等下一次；前摇画在冷却快好的最后一小段，命中正好落在伤害判定那一步
// ARM 是单独指定的武器类型，没写的按职业来；斧神和剑圣有自己的动作
const ARM={fushen:'axe',jiansheng:'sword',baojian:'mace',kuangtu:'gun',faming:'gun',langren:'claw',bojue:'claw',chongzi:'mace',huonan:'magic'},BYR={tank:'mace',war:'blade',sin:'dagger',arc:'bow',mag:'magic',sup:'magic'};
// pre 前摇秒数、w 举手角度、h 挥到的角度、rec 收招秒数、lean 身体前倾、go 往前冲几格、stop 命中停顿毫秒、kick 对方后仰、snd 出手声、hs 命中声
const KIT={mace:{pre:.28,w:-1.25,h:1.2,rec:.42,lean:.15,go:8,stop:52,kick:.46,snd:'swoosh2',hs:'thud'},blade:{pre:.2,w:-1.1,h:1.25,rec:.34,lean:.13,go:9,stop:36,kick:.34,snd:'swoosh',hs:'cut'},dagger:{pre:.12,w:-.7,h:1.1,rec:.22,lean:.16,go:11,stop:24,kick:.24,snd:'swoosh',hs:'cut'},claw:{pre:.13,w:-.9,h:1.15,rec:.24,lean:.18,go:12,stop:28,kick:.3,snd:'swoosh',hs:'rip'},bow:{pre:.24,w:.16,h:-.26,rec:.26,lean:-.07,go:-4,stop:20,kick:.24,snd:'twang',hs:'thunk',far:1},gun:{pre:.12,w:.08,h:-.42,rec:.3,lean:-.13,go:-7,stop:26,kick:.36,snd:'shot',hs:'thunk',far:1},magic:{pre:.26,w:.3,h:-.34,rec:.32,lean:.08,go:3,stop:24,kick:.24,snd:'cast',hs:'zap',far:1},pet:{pre:.14,w:-.7,h:.9,rec:.26,lean:.1,go:6,stop:12,kick:.18,snd:'',hs:'cut'}};
const arm=u=>!u||!u.d?null:u.d.hero?ARM[u.t]||BYR[u.d.role]||'blade':u.own&&!u.d.obj?'pet':null,TINT={fire:'#ff9a3a',ice:'#a8e8ff',frost:'#a8e8ff',leaf:'#a6e85a',star:'#ffe48a',wisp:'#6ff0c8',wine:'#fff',arrow:'#ffe9a0',pellet:'#ffd27a',gear:'#cfd8e6'};
const lerp=(a,b,k)=>a+(b-a)*k,out=k=>1-(1-k)**3,cl=(v,a=0,b=1)=>v<a?a:v>b?b:v;
let live=0,V=new WeakMap(),fx=[],nums=[],now=0,hold=0,holdAt=-9,debt=0,cam=null,sh=0,shT=0,shA=0,last=0,lowT=0,hiT=0,auto=0,buckets=new Map();
const s0=u=>{let s=V.get(u);if(!s)V.set(u,s={stop:0,lag:0,dx:0,dy:0,fx:0,fy:0,rec:0,rk:0,ra:1,sw:null,im:0});return s};
const tier=()=>cfg.perf=='auto'?auto:{high:0,mid:1,low:2}[cfg.perf],rich=()=>cfg.fx&&tier()<2,CAP=[70,36,14];
const add=(d,draw,o)=>{if(fx.length<CAP[cfg.fx?tier():2])fx.push({t:0,d,draw,...o})};
/* ---------- 命中特效 ---------- */
// 剑光：一道细长的光痕，两侧甩出短线
function cut(x,y,a,k,col,bare){add(.2,(c,p)=>{const e=out(cl(p*3)),w=(1-p)*5*k;c.translate(x,y);c.rotate(a);c.globalAlpha=1-p*p;S(c,`M${-34*k*e},0Q0,${-w} ${34*k*e},0Q0,${w} ${-34*k*e},0Z`,'#fff',0);if(p<.35){c.globalAlpha=1-p/.35;const r=(8+16*p)*k;S(c,`M0,${-r}L${r*.16},${-r*.16}L${r},0L${r*.16},${r*.16}L0,${r}L${-r*.16},${r*.16}L${-r},0L${-r*.16},${-r*.16}Z`,'#fff',0)}});
 if(rich()&&!bare)spark(x,y,a,col,k>1?7:4,150*k)}
function spark(x,y,a,col,n,v){const P=[...Array(n)].map(()=>{const b=a+rnd(-.7,.7)+(rnd()<.5?Math.PI:0),q=rnd(.5,1)*v;return[Math.cos(b)*q,Math.sin(b)*q*.8,rnd(6,13)]});add(.24,(c,p)=>{c.globalAlpha=1-p;for(const[vx,vy,l]of P){const e=out(p)*.24,h=Math.hypot(vx,vy)||1,m=l*(1-p);L(c,`M${x+vx*e},${y+vy*e}L${x+vx*e+vx/h*m},${y+vy*e+vy/h*m}`,col,2.6*(1-p)+.6)}})}
// 斧痕：又宽又钝的一块裂口，带碎石
function hew(x,y,a,k){add(.26,(c,p)=>{const e=out(cl(p*4)),l=30*k*e,w=11*k*(1-p);c.translate(x,y);c.rotate(a);c.globalAlpha=1-p*p;S(c,`M${-l},${-w*.3}L${-l*.2},${-w}L${l},0L${-l*.1},${w}L${-l*.5},${w*.4}Z`,'#ffb52e',2.6);S(c,`M${-l*.7},0L0,${-w*.5}L${l*.8},0L0,${w*.5}Z`,'#fffbe0',0)});
 if(rich())rock(x,y+10,k>1?7:4,k)}
function rock(x,y,n,k){const P=[...Array(n)].map(()=>[rnd(-90,90)*k,rnd(-150,-60)*k,rnd(2.4,5)*k,rnd(0,6)]);add(.5,(c,p)=>{const t=p*.5;c.globalAlpha=p>.7?(1-p)/.3:1;for(const[vx,vy,r,a]of P){const X=x+vx*t,Y=Math.min(y+4,y+vy*t+420*t*t);S(c,`M${X-r},${Y+r*.4}L${X-r*.3},${Y-r}L${X+r},${Y-r*.3}L${X+r*.5},${Y+r*.8}Z`,a>3?'#b8a48a':'#8d7a68',1.6)}})}
function ring(x,y,r,col,d=.32,under=1){add(d,(c,p)=>{c.globalAlpha=(1-p)*.9;c.strokeStyle=col;c.lineWidth=9*(1-p)+1;c.beginPath();c.ellipse(x,y,r*out(p),r*out(p)*.62,0,0,7);c.stroke()},{under})}
function shards(u){const x=u.x,y=u.y-u.d.r*1.7,P=[...Array(rich()?9:5)].map((_,i)=>[i*.7+rnd(-.2,.2),rnd(50,110),rnd(4,8)]);add(.38,(c,p)=>{c.globalAlpha=1-p;for(const[a,v,r]of P){const X=x+Math.cos(a)*(14+v*p*.7),Y=y+Math.sin(a)*(14+v*p*.7)+50*p*p;S(c,`M${X},${Y-r}L${X+r*.7},${Y+r*.6}L${X-r*.8},${Y+r*.3}Z`,'#cfeaff',1.6)}});ring(u.x,u.y,34,'#cfeaff')}
function glow(x,y,r,col,d,un){add(d,(c,p)=>{const g=c.createRadialGradient(x,y,2,x,y,r);g.addColorStop(0,col);g.addColorStop(1,col.slice(0,7)+'00');c.globalAlpha=1-p;c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)},{under:un})}
/* ---------- 停顿 ---------- */
// 单个角色的停顿：战斗里他照常动，画面上先定住，再很快追上
function stop(u,ms){const s=s0(u);if(s.stop<=0){s.fx=u.x+s.dx;s.fy=u.y+s.dy}s.stop=Math.max(s.stop,ms/1000)}
// 整个画面的停顿：只用在重斩和大招，停完会稍微快放，把停掉的时间补回来
function freeze(ms){if(!live||now-holdAt<.6)return;holdAt=now;hold=ms/1000}
/* ---------- 事件 ---------- */
// 每次真正打掉血都会来一次
function hit(u,src,dmg,o){if(!live)return;const a=arm(src);type(u,src,dmg,o);
 if(o.dot||!a)return;if(KIT[a])return smack(u,src,o,KIT[a],a);const f=u.x>=src.x?1:-1,s=s0(u),heavy=o.big||src._hv,b=u.d.boss?.35:u.t=='dummy'?.8:1,x=u.x,y=u.y-Math.min(26,u.d.r*1.1);
 const ms=heavy?115:o.crit?72:a=='axe'?48:34;stop(u,ms);if(o.plain){const q=src.act?src.act.d*1000*.22:99;stop(src,Math.min(ms,q))}
 s.ra=f;s.rk=Math.max(s.rec>0?s.rk*s.rec:0,(heavy?1:o.crit?.62:a=='axe'?.45:.26)*b);s.rec=1;s.im=1;const c0=buckets.get(src),nth=c0&&now-c0.t<.05?c0.n:1;
 if(nth>5);else if(a=='axe'){if(nth<2)hew(x,y,f>0?.35:2.8,heavy?1.6:o.crit?1.25:1);else cut(x,y,f>0?.35:2.8,.7,'#ffd27a',1)}
 else if(o.crit||heavy)cut(x,y,f*(src.n%2?.7:-.7),heavy?1.7:1.35,o.gold?'#ffd24a':'#8fe9ff',nth>2);else if(rich())spark(x,y,f*(src.n%2?.7:-.7),'#eafcff',3,120);
 play(a=='axe'?(heavy?'crush':'chop'):'cut');if(o.crit)play('crit');if(o.kill){play('kill');if(rich()&&nth<4)ring(u.x,u.y,30,'#fff',.22)}}
// 除斧神、剑圣外所有英雄和召唤物的命中：停顿、后仰、特效和声音按武器类型来。同一个人短时间内连着挨打，只停第一下
function smack(u,src,o,K,a){const s=s0(u),f=u.x>=src.x?1:-1,b=u.d.boss?.35:u.t=='dummy'?.8:1,x=u.x,y=u.y-Math.min(26,u.d.r*1.1),big=o.skill&&!o.plain,m=o.crit?1.7:big?1.35:1;
 if(now-(s.stA||-9)>.16){s.stA=now;stop(u,Math.min(85,K.stop*m));if(o.plain&&!K.far&&a!='pet')stop(src,Math.min(60,K.stop*m*.8))}
 s.ra=f;s.rk=Math.max(s.rec>0?s.rk*s.rec:0,Math.min(.8,K.kick*m)*b);s.rec=1;s.im=1;const c0=buckets.get(src),nth=c0&&now-c0.t<.05?c0.n:1,an=Math.atan2(u.y-src.y,u.x-src.x),col=TINT[o.kind]||(src.d.magic||a=='magic'?'#d9b0ff':'#fff');
 if(nth<=4&&cfg.fx){if(K.far){if(a=='magic'){glow(x,y,o.crit?34:22,col.length>4?col+'c0':'#ffffffc0',.18);if(rich())spark(x,y,an,col,o.crit?6:3,o.crit?150:100)}else spark(x,y,an,col,rich()?(o.crit?6:3):2,o.crit?190:130);if(o.crit)cut(x,y,an,1.05,col,1)}
  else if(a=='mace'){hew(x,y,f>0?.35:2.8,o.crit?1.15:.8)}else if(a=='claw'){for(const k of[-7,0,7])cut(x+k,y+k*.3,f*.95,o.crit?.95:.6,'#ff9a86',1)}else if(a=='dagger'){cut(x,y,f*(src.n%2?.5:-.9),o.crit?1.15:.62,src.d.magic?'#c98aff':'#e6fff2',!o.crit)}else if(a=='pet')spark(x,y,an,col,2,90);else cut(x,y,f*(src.n%2?.7:-.7),o.crit?1.35:.85,'#ffe9a0',!o.crit)}
 play(o.kind=='fire'?'burn':K.hs);if(o.crit)play('crit');if(o.kill){play('kill');if(rich()&&nth<4)ring(x,u.y,28,'#fff',.22)}}
// 放主动技能的一瞬间：蹲一下再放出去，脚下一圈光
function cast(u,col){if(!live||!u.d.hero||ARM[u.t]=='axe'||u.d.ki)return;const s=s0(u);s.sw={t:0,d:.5,k:1.35,K:KIT[arm(u)],cast:1};if(cfg.fx){ring(u.x,u.y,46,col,.34);if(rich())glow(u.x,u.y-22,54,col.slice(0,7)+'a0',.26,1)}play('cast')}
const broke=u=>{if(!live)return;shards(u);play('shatter')};
const immune=u=>{if(!live)return;const s=s0(u);if(now-(s.inT||-9)<.6)return;s.inT=now;tag(u,'免疫','#ffe066')};
const miss=(u,src)=>{if(live&&arm(src))play(/axe|mace/.test(arm(src))?'swoosh2':'swoosh')};
// 出手。斧神的动作由这里画，剑圣沿用他自己的剑招
function swing(u,heavy){if(!live)return;const a=arm(u);if(!a)return;const s=s0(u),K=KIT[a];if(K){if(K.snd)play(K.snd);const iv=u.d.cd/Math.max(.5,u.rate*Math.max(.3,1+u.B.rate));s.sw={t:0,d:Math.min(K.rec,iv*.6),k:1,K};if(!cfg.fx)return;const x=u.x,y=u.y-22,f=u.face,g=u.tgt;if(K.far){if(a!='magic'&&g){const an=Math.atan2(g.y-u.y,g.x-u.x);add(.1,(c,p)=>{c.translate(x+Math.cos(an)*20,y+Math.sin(an)*16);c.rotate(an);c.globalAlpha=1-p;const l=(a=='gun'?26:15)*(1-p*.5);S(c,`M0,-3L${l},0L0,3Z`,a=='gun'?'#ffd27a':'#fff',0)})}}else if(a!='pet'&&rich()){const r=a=='mace'?40:a=='blade'?38:28;add(.16,(c,p)=>{c.translate(x+f*7,y);c.scale(f,.9);c.globalAlpha=(1-p)*.8;const a0=-1.6+p*1.3;for(const[w,col]of[[9,'#1d1420'],[5.500,a=='claw'?'#ff9a86':a=='dagger'?'#d8c0ff':'#ffe9c0'],[2,'#fff']]){c.lineCap='round';c.lineWidth=w*(1-p*.8);c.strokeStyle=col;c.beginPath();c.arc(0,0,r,a0,1);c.stroke()}})}return}play(a=='axe'?'swoosh2':'swoosh');if(a!='axe')return;const d=heavy?.62:Math.min(.42,.55*u.d.cd/Math.max(.5,u.rate*Math.max(.3,1+u.B.rate)));s.sw={t:d*(heavy?.12:.04),d,k:heavy?1.5:1};
 if(!cfg.fx)return;const x=u.x,y=u.y-22,f=u.face,r=heavy?62:44;add(heavy?.26:.2,(c,p)=>{c.translate(x+f*8,y);c.scale(f,.92);c.globalAlpha=(1-p)*.95;const a0=-1.9+p*1.5,a1=1.05;for(const[w,col]of heavy?[[22,'#1d1420'],[16,'#f0a020'],[7,'#fffbe0']]:[[13,'#1d1420'],[8.500,'#ffd27a'],[3.500,'#fff']]){c.lineCap='round';c.lineWidth=w*(1-p*.8);c.strokeStyle=col;c.beginPath();c.arc(0,0,r,a0,Math.max(a0,a1));c.stroke()}})}
// 开天：聚气的光影在 sky 里画，这里是落斧之后
function split(u,x,y,a){if(!live)return;s0(u).sw={t:.09,d:.75,k:1.7};freeze(150);zoom(x+Math.cos(a)*70,y+Math.sin(a)*50,.07);play('crush');play('quake');
 if(!cfg.fx)return;const X=Math.cos(a),Y=Math.sin(a);glow(x+X*40,y+Y*30-10,120,'#fff3b0',.4,1);for(let i=0;i<(rich()?5:2);i++)add(.3+i*.09,(c,p)=>{const q=(p*(.3+i*.09)-i*.09)/.3;if(q<0)return;const r=60+i*16;c.translate(x+X*(60+i*105),y+Y*(60+i*105));c.globalAlpha=(1-q)*.9;c.strokeStyle='#ffe27a';c.lineWidth=8*(1-q)+1;c.beginPath();c.ellipse(0,0,r*out(q),r*out(q)*.6,0,0,7);c.stroke()},{under:1});
 if(rich())for(let i=1;i<4;i++)rock(x+X*i*90,y+Y*i*90,5,1.2)}
// 重斩落地
// 圣光裁决落地：停顿更久，镜头朝落点推一下
function judge(x,y){if(!live)return;freeze(150);zoom(x,y-20,.05);play('crush')}
function cleave(u,x,y,a,r){if(!live)return;swing(u,1);freeze(120);zoom(x+Math.cos(a)*40,y+Math.sin(a)*30,.035);play('crush');ring(x+Math.cos(a)*r*.6,y+Math.sin(a)*r*.5,r*.95,'#ffe27a');if(rich())rock(x+Math.cos(a)*r*.6,y+Math.sin(a)*r*.5,7,1)}
// 剑圣：锁定时拔剑的一线寒光，归鞘时集中爆裂
function draw1(u){if(!live)return;play('unsheath');if(cfg.fx)add(.26,(c,p)=>{c.translate(u.x+u.face*10,u.y-24);c.rotate(-.5*u.face);c.globalAlpha=1-p*p;const l=62*out(cl(p*3));S(c,`M${-l},0L0,${-3.4*(1-p)}L${l},0L0,${3.4*(1-p)}Z`,'#fff',0);const r=20*(1-p);S(c,`M0,${-r}L${r*.15},${-r*.15}L${r},0L${r*.15},${r*.15}L0,${r}L${-r*.15},${r*.15}L${-r},0L${-r*.15},${-r*.15}Z`,'#fff',0)})}
function sheath(L0,x,y,col){if(!live)return;freeze(130);play('sheath');play('burst');zoom(x,y,.045);if(!cfg.fx)return;L0.slice(0,rich()?8:4).forEach((q,i)=>{glow(q.x,q.y-14,46,col,.34);add(.16+i*.03,(c,p)=>{const k=cl((p*(.16+i*.03)-i*.03)/.16);if(!k)return;c.translate(q.x,q.y-14);c.globalAlpha=1-k;for(let j=0;j<6;j++){c.rotate(1.047);S(c,`M${10+34*k},-2.4L${26+48*k},0L${10+34*k},2.4Z`,'#fff',0)}})})}
const fin=(x,y)=>{if(!live)return;freeze(140);zoom(x,y,.06);play('burst');ring(x,y,120,'#ffd24a',.4);if(rich())glow(x,y-20,110,'#fff3b0',.4)};
const zoom=(x,y,k)=>{if(cfg.fx&&cfg.zoom&&!still&&tier()<2)cam={x,y,k,t:0}};
/* ---------- 伤害数字 ---------- */
const fmt=NUM;
//        颜色 大小 停留 上飘
const NS={hit:['#fff',15,.6,26],skill:['#ffcf3f',19,.7,28],crit:['#ff9d2e',25,.95,30],real:['#ff9af0',22,.85,34],dot:['#b6f05a',12,.5,20],mine:['#ff5a45',15,.6,24],mcrit:['#ff3b30',22,.85,26],block:['#c6ced9',14,.55,20],imm:['#ffe066',16,.7,22],kill:['#ff5a45',28,1.1,30],sum:['#ffe27a',21,1.15,6]};
const KEY1=new Set(['skill','crit','real','mcrit','kill','sum','imm']);
// 巨剑插着的时候，别的数字绕到剑和大数字的另一侧
let zone=null;const aside=(x,y,d,s,to)=>{zone={x,y,d,to,t:now+s};for(const n of nums)if(inZ(n.x,n.y))n.t=Math.max(n.t,NS[n.k][2]*.8)},inZ=(x,y)=>zone&&now<zone.t&&y<zone.y&&y>zone.y-210&&(x-zone.x)*zone.d>-46&&(x-zone.x)*zone.d<165;
function push(x,y,v,k,o={}){if(k!='sum'&&!o.me&&inZ(x,y)){x=zone.to;y=Math.min(y,zone.y-92)}if(cfg.num<2&&(!cfg.num||!KEY1.has(k)))return null;if(nums.length>=(cfg.fx?[44,30,18][tier()]:18)){const i=nums.findIndex(n=>['dot','hit','mine','block'].includes(n.k));if(i<0||['dot','hit','mine'].includes(k))return null;nums.splice(i,1)}if(k=='sum')nums=nums.filter(m=>m.k!='sum'||Math.abs(m.x-x)>120||Math.abs(m.y-y)>44);const bg=k=='crit'||k=='real'||k=='mcrit';if(k!='dot'&&k!='sum'){const y0=y,x0=x,fix=zone&&x==zone.to;for(let i=0;i<12&&nums.some(m=>m.k!='sum'&&m.t<.35&&Math.abs(m.x-x)<(bg?66:46)&&Math.abs(m.y-y)<(bg?22:15));){y-=bg?22:16;if(++i%4==0&&!fix){y=y0;x=x0+(i==4?1:i==8?-1:0)*(bg?78:52)}}}const n={x:x+rnd(-7,7),y,v,k,t:0,vx:rnd(-12,12),...o};nums.push(n);return n}
let mute=0;
// 伤害类型配色参考英雄联盟：物理橙、魔法蓝、真实白；自己人挨打时物理改成红色，避免和打出去的混在一起
const TY={p:'#ff9d42',m:'#6fb6ff',t:'#ffffff'},TM={p:'#ff5a45',m:'#a58bff',t:'#ffffff'};
function mark(c,t,x,y,r){c.save();c.translate(x,y);c.lineJoin='round';c.lineWidth=Math.max(2,r*.5);c.strokeStyle='#1a1222';const P=t=='p'?'M-.9,.55L.35,-.95L.98,-.98L.95,-.35L-.55,.9L-.3,1L-.62,1.05L-1.05,.62L-1,.3Z':t=='m'?'M0,-1.1C.12,-.3 .3,-.12 1.1,0C.3,.12 .12,.3 0,1.1C-.12,.3 -.3,.12 -1.1,0C-.3,-.12 -.12,-.3 0,-1.1Z':'M0,-1.15L.82,0L0,1.15L-.82,0Z';const q=PT[t]||(PT[t]=new Path2D(P));c.scale(r,r);c.lineWidth/=r;c.stroke(q);c.fillStyle=t=='t'?'#ffe27a':TY[t];c.fill(q);if(t=='t'){c.scale(.45,.45);c.fillStyle='#fff';c.fill(q)}c.restore()}
const PT={};
// 暴击标志：炸开的尖刺，中间一道白色斩痕；颜色跟伤害类型走
let CP=null;function critMark(c,col,x,y,r){if(!CP){let d='';for(let i=0;i<16;i++){const a=i*Math.PI/8-Math.PI/2,q=i%2?.56:i%4?1.02:1.38;d+=(i?'L':'M')+(Math.cos(a)*q).toFixed(2)+','+(Math.sin(a)*q).toFixed(2)}CP=[new Path2D(d+'Z'),new Path2D('M-.62,.62C-.2,.3 .3,-.2 .68,-.68C.45,.02 .05,.42 -.62,.62Z')]}c.save();c.translate(x,y);c.scale(r,r);c.lineJoin='round';c.lineWidth=.5;c.strokeStyle='#1a1222';c.stroke(CP[0]);c.fillStyle='#ffe14a';c.fill(CP[0]);c.save();c.scale(.72,.72);c.fillStyle=col;c.fill(CP[0]);c.restore();c.fillStyle='#fff';c.fill(CP[1]);c.restore()}
function type(u,src,dmg,o){if(mute)return;const us=o.foe,k=!us?(o.crit?'mcrit':o.dot?'dot':'mine'):o.real?'real':o.crit?'crit':o.dot?'dot':o.skill?'skill':'hit',y=u.y-u.d.r*3.4,s=s0(u);if(o.abs>=dmg&&!o.crit)return void bump(u,s,'block',dmg,y);
 // 一下打中很多人：前三个照常跳，其余合成一个总数
 if(us&&src&&!o.dot){const key=src,b=buckets.get(key);if(b&&now-b.t<.05){b.n++;b.sum+=dmg;b.sx+=u.x;b.sy+=y;if(b.n>2){if(!b.tot)b.tot=push(src.x,src.y+40,b.sum,'sum');if(b.tot){b.tot.v=b.sum;b.tot.c=b.n;b.tot.t=0}if(k!='crit'||b.n>5)return}}else buckets.set(key,{t:now,n:1,sum:dmg,sx:u.x,sy:y})}
 bump(u,s,k,dmg,y,o.real?'t':o.magic?'m':'p',!us)}
const bump=(u,s,k,v,y,ty,me)=>{const key=k+(ty||''),n=(s.nb=s.nb||{})[key];if(n&&n.t<(k=='dot'?.35:.1)&&nums.includes(n)){n.v+=v;return}s.nb[key]=push(u.x,y,v,k,ty?{ty,me}:{})};
/* ---------- 技能和被动的提示 ---------- */
// 每个角色最多一条技能名和两条被动，贴在血条上方；同一条短时间内再触发只累加次数，不再刷屏
let TG=new Map();
function tag(u,s,col,skill){if(cfg.tag<2&&(!cfg.tag||!skill))return;s=s.replace(/！$/,'');let L=TG.get(u);if(!L)TG.set(u,L=[]);const o=L.find(e=>e.s==s);if(o){if(o.skill&&o.t<.5)return;o.n+=o.skill?0:1;o.t=Math.min(o.t,.12);return}if(skill){const i=L.findIndex(e=>e.skill);if(i>=0)L.splice(i,1)}else{const P=L.filter(e=>!e.skill);if(P.length>1)L.splice(L.indexOf(P[0]),1)}L.push({s,col,skill,t:0,n:1})}
const tagged=u=>TG.has(u);
function tags(c,A,FONT){const done=A.filter(e=>e.bar).map(e=>({x:e.u.x,y:e.y+17,w:64,h:17}));for(const{u,y}of A){const L=TG.get(u);if(!L)continue;let Y=y;for(const e of[...L].sort((a,b)=>(a.skill?1:0)-(b.skill?1:0))){const z=e.skill?14:11,h=e.skill?19:15,s=e.s+(e.n>1?' ×'+e.n:'');c.font=`${z}px ${FONT}`;const w=c.measureText(s).width+(e.skill?18:12);let g=0;for(let k=1;k&&g++<6;){k=0;for(const q of done)if(Math.abs(q.x-u.x)<(q.w+w)/2&&Y>q.y-q.h&&Y-h<q.y){Y=q.y-q.h-1;k=1}}
 const d=e.skill?1.15:.8,p=e.t/d,a=p>.8?(1-p)/.2:Math.min(1,e.t*14+.3),k=e.skill&&e.t<.12?1.25-e.t*2:1,x=u.x+3;done.push({x:u.x,y:Y,w,h});c.save();c.globalAlpha=a;c.translate(x,Y-h/2);c.scale(k,k);c.beginPath();c.roundRect(-w/2,-h/2,w,h-1.5,e.skill?6:4);c.fillStyle=e.skill?'#1a1222f0':'#1a1222c8';c.fill();if(e.skill){c.lineWidth=2;c.strokeStyle=e.col;c.stroke()}else{c.fillStyle=e.col;c.fillRect(-w/2+1,-h/2+3,2.4,h-7.5)}c.textAlign='center';c.textBaseline='middle';c.fillStyle=e.skill?'#fff':e.col;c.fillText(s,e.skill?0:1.5,0);c.textBaseline='alphabetic';c.restore();Y-=h+1}}}
const tagTick=dt=>{for(const[u,L]of TG){for(const e of L)e.t+=dt;const M=L.filter(e=>e.t<(e.skill?1.15:.8));M.length?TG.set(u,M):TG.delete(u)}};
/* ---------- 每帧 ---------- */
function tick(wall,sim){now+=wall;const f=Math.min(3,Math.max(1,sim/Math.max(wall,1e-4)));if(hold>0){for(const n of nums)if(n.t<.1)n.t=Math.min(.1,n.t+wall);return}for(const n of nums)n.t+=wall*(1+(f-1)*.4);nums=nums.filter(n=>n.t<NS[n.k][2]);tagTick(wall*(1+(f-1)*.4));if(cam&&(cam.t+=wall)>.5)cam=null;if(buckets.size>30)buckets.clear()}
const units=(U,dt)=>{for(const f of fx)f.t+=dt;fx=fx.filter(f=>f.t<f.d);for(const u of U){const s=V.get(u);if(!s)continue;if(hold>0){s.stop-=dt;continue}if(s.stop>0){s.stop-=dt;s.lag+=dt;s.dx=s.fx-u.x;s.dy=s.fy-u.y;const l=Math.hypot(s.dx,s.dy);if(l>26)s.dx*=26/l,s.dy*=26/l}else{const k=Math.exp(-dt*22);s.dx*=k;s.dy*=k;s.lag=Math.max(0,s.lag-dt*1.6);if(s.sw&&(s.sw.t+=dt)>=s.sw.d)s.sw=null;s.rec=Math.max(0,s.rec-dt*(5.5-2*s.rk));s.im=0}}};
// 推进多少战斗时间：停顿时不推进，之后稍微快放补上
function pace(d,wall){if(hold>0){const h=Math.min(hold,wall);hold-=wall;debt+=d*h/wall;return d*(1-h/wall)}if(debt>0){const e=Math.min(debt,d*.35);debt-=e;return d+e}return d}
/* ---------- 姿势 ---------- */
const Z={x:0,y:0,r:0,sx:1,sy:1,w:0,arm:null,lag:0};
function pose(u,near){if(!live)return Z;const s=V.get(u),axe=u.d.axe&&ARM[u.t],K=axe||u.d.ki||u.act||u.chg||u.blk||u.build>0?null:KIT[arm(u)];if(!s&&!axe&&!K)return Z;const o={...Z};
 if(s){o.x=s.dx;o.y=s.dy;o.lag=s.lag;if(s.rec>0){const k=s.rec*s.rk,j=s.stop>0&&s.rk>.4?rnd(-1.8,1.8):0;o.x+=s.ra*9*k+j;o.r+=s.ra*u.face*.34*k;o.sx=1+.13*k*(s.stop>0?1:-.6);o.sy=1-.13*k*(s.stop>0?1:-.6)}}
 if(K&&!(u.stun>0||u.frz>0)){const w=s&&s.sw;if(w&&w.K){const p=w.t/w.d,a=p<.16?lerp(w.cast?K.w*1.3:K.w*.5,K.h*w.k,out(p/.16)):p<.42?K.h*w.k:lerp(K.h*w.k,0,out((p-.42)/.58)),q=p<.16?p/.16:p<.42?1:1-out((p-.42)/.58);o.arm=a;o.x+=u.face*K.go*q;o.r+=K.lean*q;o.sx*=1+.045*w.k*q;o.sy*=1-.055*w.k*q}
  else if(near&&u.atk>0&&!u.rl){const r=Math.max(.3,u.rate*Math.max(.3,1+u.B.rate)),left=u.cd/r,W=Math.min(K.pre,u.d.cd/r*.4);if(left<W){const k=out(1-Math.max(0,left)/W);o.arm=K.w*k;o.r-=K.lean*.7*k;o.x-=u.face*3.5*k;o.sy*=1-.035*k}}}
 if(axe&&!(u.stun>0||u.frz>0)){const w=s&&s.sw;let q=null;
  if(w){const p=w.t/w.d;q=[p<.12?lerp(-.5,1.25,p/.12):p<.5?1.25+.12*Math.sin((p-.12)*8):lerp(1.25,0,out((p-.5)/.5)),p<.12?lerp(.3,1,p/.12):p<.45?1:1-out((p-.45)/.55)];o.arm=q[0];o.x+=u.face*9*w.k*q[1];o.y+=3*w.k*q[1];o.r+=.17*w.k*q[1];o.sy*=1-.07*w.k*q[1];o.sx*=1+.05*w.k*q[1]}
  else if(u.chg){const k=cl(u.chg.t/.45),m=cl(u.chg.t/u.chg.d),fall=u.chg.sky?cl((u.chg.t-u.chg.d+.16)/.16):0;o.arm=lerp(-1.45*out(k)+Math.sin(now*40)*.05*m,.2,fall*fall);o.r-=(.1*k+.07*m)*(1-fall);o.x-=u.face*5*k*(1-fall);o.y-=(u.chg.sky?5*m:0)*(1-fall);o.sy*=1-.05*k+.08*m;o.x+=m>.6?rnd(-.8,.8):0}
  // 前摇：冷却快好、敌人就在面前时，先把斧子举起来
  else if(near&&u.atk>0){const W=.3,r=Math.max(.3,u.rate*Math.max(.3,1+u.B.rate)),left=u.cd/r;if(left<W){const k=out(1-Math.max(0,left)/W);o.arm=-1.3*k;o.r-=.13*k;o.x-=u.face*5*k;o.sy*=1-.04*k}}}
 return o}
// 挨打白闪：被围攻时不会一直全白，每 0.24 秒最多闪一下
const white=u=>{if(!live)return u.flash>0;const s=s0(u);if(u.flash>0&&!(now-s.wT<.24))s.wT=now;return now-s.wT<.07};
const act=(a,lag)=>lag?{...a,t:Math.max(0,a.t-lag)}:a;
// 开天的聚气：周围压暗，光往斧神身上收，头顶的斧影越来越大，最后劈下来
function sky(c,u,view){const C=u.chg;if(!live||!C||!C.sky||!cfg.fx)return;const m=cl(C.t/C.d),x=u.x,y=u.y-34,k=out(cl(C.t/.5));c.save();c.globalAlpha=.42*k;const g=c.createRadialGradient(x,y,50+40*m,x,y,300);g.addColorStop(0,'#1a0f0400');g.addColorStop(1,'#0c0714');c.fillStyle=g;c.fillRect(...view);
 if(rich()){const g2=c.createRadialGradient(x,y,4,x,y,70+60*m);g2.addColorStop(0,'#ffe9a0a0');g2.addColorStop(1,'#ffb52e00');c.globalAlpha=.4+.5*m;c.fillStyle=g2;c.fillRect(x-140,y-140,280,280);c.globalAlpha=1;for(let i=0;i<14;i++){const q=(now*1.1+i*.0714)%1,a=i*2.4,r=150*(1-q)+16;c.globalAlpha=q*.9;L(c,`M${x+Math.cos(a)*r},${y+Math.sin(a)*r*.8}L${x+Math.cos(a)*(r+18*(1-q)+4)},${y+Math.sin(a)*(r+18*(1-q)+4)*.8}`,'#ffe27a',2.4)}}c.restore()}
function skyAxe(c,u,top){const C=u.chg;if(!live||!C||!C.sky||!cfg.fx)return;const m=cl((C.t/C.d-.35)/.5);if(m<=0)return;const fall=cl((C.t-C.d+.16)/.16);if(!!top!=fall>0)return;const f=Math.cos(C.a)>=0?1:-1,z=1+.85*out(m),s=sprite('fushen','w',0);c.save();c.globalAlpha=(.3+.45*m)*(fall?1:.85+.15*Math.sin(now*20));c.translate(u.x,u.y-30);c.scale(f,1);c.rotate(lerp(-.5,Math.abs(Math.sin(C.a))>.7?(Math.sin(C.a)>0?2.5:.1):1.45,fall*fall));c.globalCompositeOperation='lighter';c.scale(z,z);c.drawImage(s,-85,-128,170,170);c.globalAlpha*=.6;c.drawImage(s,-85,-128,170,170);c.restore()}
const under=c=>{for(const f of fx)if(f.under){c.save();f.draw(c,f.t/f.d);c.restore()}},over=c=>{for(const f of fx)if(!f.under){c.save();f.draw(c,f.t/f.d);c.restore()}};
function digits(c,dg,l,r){for(const n of nums){let[col,sz,d,up]=NS[n.k];if(n.ty)col=(n.me?TM:TY)[n.ty];const p=n.t/d,big=['crit','kill','sum','mcrit','real'].includes(n.k),hw=sz*1.7,X=Math.min(r-hw,Math.max(l+hw+20,n.x+n.vx*p)),pop=n.t<.1?(big?1.75-n.t*7.5:1.3-n.t*3):1,y=n.y-up*out(p);c.globalAlpha=p>.72?(1-p)/.28:1;let s=typeof n.v=='number'?fmt(n.v):n.v;if(n.k=='block')s='格挡 '+s;if(n.k=='sum')s='合计 '+s;{const z=sz*pop*(n.k=='hit'&&n.v>=1e5?1.15:1),w=dg(s,X,y,z,col);if(n.k=='crit'||n.k=='mcrit')critMark(c,col,X-w/2-z*.5,y-z*.34,z*.46);else if(n.ty&&(big||n.k=='skill'||n.ty=='t'))mark(c,n.ty,X-w/2-z*.36,y-z*.34,z*.3)}if(n.c)dg('×'+n.c,X,y+18,14,'#fff')}c.globalAlpha=1}
/* ---------- 震屏 ---------- */
// 大招和重击才明显震，0.35 秒内的后续震动只算三成，避免一直抖
function shake(v){if(still||!cfg.shake||!live)return live?0:v;if(v>sh+.02){const big=v>=.4,k=now-shT<.35&&v<=shA*1.05?.3:big?1:v<.2?.3:.6;shT=now;shA=v;last=k}sh=v;return hold>0?v*last*.6:v*last}
const jit=()=>rnd(-1,1);
const view=()=>{if(!cam)return null;const p=cam.t/.5,k=1+cam.k*(p<.1?p/.1:1-out((p-.1)/.9));return[cam.x,cam.y,k]};
/* ---------- 性能 ---------- */
// 自动档：连续偏慢就降一级，长时间顺畅再升回去
function meter(wall){if(cfg.fps==30)wall-=1/60;if(cfg.perf!='auto'||wall<=0)return 0;const was=auto;if(wall>.024){lowT+=wall;hiT=0}else{lowT=Math.max(0,lowT-wall*.7);hiT+=wall}if(lowT>1.2&&auto<2){auto++;lowT=hiT=0}else if(hiT>25&&auto>0){auto--;hiT=0}return was!=auto}
const dpr=()=>Math.min(devicePixelRatio||1,[2.5,2,1.4][tier()]);
/* ---------- 声音 ---------- */
let bus=null,noise=null,sT={};const CH={thud:'hit',rip:'hit',thunk:'hit',zap:'hit',burn:'hit',twang:'hit',shot:'hit',hit:'hit',cut:'hit',chop:'hit',crush:'hit',crit:'hit',kill:'hit',swoosh:'hit',swoosh2:'hit',shatter:'hit',coin:'ui',pick:'ui',win:'ui',lose:'ui'};
function nodes(ac){if(!bus||bus.ac!=ac){bus={ac};for(const k of['hit','skill','ui']){bus[k]=ac.createGain();bus[k].connect(ac.destination)}level();noise=ac.createBuffer(1,ac.sampleRate*.6|0,ac.sampleRate);const d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=rnd(-1,1)}return bus}
const level=()=>{if(bus)for(const k of['hit','skill','ui'])bus[k].gain.value=cfg.all/100*cfg[k]/100*1.25};
const chan=(ac,k)=>nodes(ac)[CH[k]||'skill'];let getAc=()=>null;
function play(k){const ac=getAc();if(!live||!ac||ac.state!='running'||!cfg.all)return;const t=ac.currentTime;if(t-(sT[k]||-9)<({thud:.08,rip:.07,thunk:.06,zap:.07,burn:.09,twang:.09,shot:.09,cast:.12,cut:.06,chop:.07,swoosh:.08,swoosh2:.1,crit:.09,kill:.1}[k]||.15))return;sT[k]=t;const o=chan(ac,k);
 const tn=(f,g,d,v,ty='sine',at=0)=>{const q=ac.createOscillator(),e=ac.createGain();q.type=ty;q.frequency.setValueAtTime(f,t+at);q.frequency.exponentialRampToValueAtTime(g,t+at+d);e.gain.setValueAtTime(v,t+at);e.gain.exponentialRampToValueAtTime(.001,t+at+d);q.connect(e).connect(o);q.start(t+at);q.stop(t+at+d)},
 nz=(ty,f,g,d,v,at=0,up=0)=>{const q=ac.createBufferSource(),b=ac.createBiquadFilter(),e=ac.createGain();q.buffer=noise;b.type=ty;b.Q.value=ty=='bandpass'?1.2:.7;b.frequency.setValueAtTime(f,t+at);b.frequency.exponentialRampToValueAtTime(g,t+at+d);if(up){e.gain.setValueAtTime(.001,t+at);e.gain.linearRampToValueAtTime(v,t+at+d*up)}else e.gain.setValueAtTime(v,t+at);e.gain.exponentialRampToValueAtTime(.001,t+at+d);q.connect(b).connect(e).connect(o);q.start(t+at,rnd(0,.05));q.stop(t+at+d)};
 ({swoosh:()=>nz('bandpass',2600,5200,.09,.09,0,.4),swoosh2:()=>nz('bandpass',500,1500,.2,.16,0,.45),cut:()=>{nz('highpass',4200,2600,.06,.1);tn(2300,1500,.05,.03,'triangle')},thud:()=>{tn(120,46,.13,.17);nz('lowpass',900,220,.09,.15)},rip:()=>{nz('bandpass',2600,900,.08,.11);nz('highpass',4800,3200,.04,.05,.02)},thunk:()=>{tn(320,120,.05,.07,'triangle');nz('bandpass',1700,700,.05,.08)},zap:()=>{tn(880,420,.09,.045,'triangle');nz('highpass',5200,2800,.07,.045)},burn:()=>{nz('lowpass',1500,380,.16,.13)},twang:()=>{tn(420,190,.09,.045,'triangle');nz('highpass',4200,2400,.05,.035)},shot:()=>{nz('lowpass',2600,300,.12,.2);tn(170,60,.09,.12)},cast:()=>{tn(520,1040,.16,.035,'sine');nz('bandpass',1500,4200,.16,.045,0,.6)},chop:()=>{tn(150,48,.14,.22);nz('lowpass',1400,300,.1,.2)},crush:()=>{tn(110,30,.38,.36);nz('lowpass',900,120,.32,.32);nz('highpass',3000,1500,.05,.1)},crit:()=>{tn(1500,2600,.09,.045,'triangle');tn(3100,2400,.12,.025,'sine',.02)},kill:()=>{tn(200,60,.16,.13,'triangle');nz('bandpass',1800,500,.12,.08)},shatter:()=>{nz('highpass',5200,3000,.18,.11);for(const[i,f]of[2600,3400,2100].entries())tn(f,f*.8,.14,.03,'triangle',i*.03)},unsheath:()=>{nz('bandpass',3000,7500,.24,.09,0,.7);tn(2400,4200,.24,.02,'triangle')},sheath:()=>{nz('highpass',6000,3000,.05,.12);tn(1900,900,.07,.05,'triangle')},burst:()=>{nz('bandpass',5200,700,.36,.24,.03);tn(180,40,.32,.24,'sine',.03)},quake:()=>{nz('lowpass',500,60,.6,.36,.1);tn(70,28,.6,.3,'sine',.1)},charge:()=>{tn(70,240,1.5,.08,'sawtooth');nz('bandpass',300,1600,1.5,.07,0,.8)}})[k]?.()}
return{tag,tags,tagged,cfg,keep,level,reset(){Object.assign(cfg,DEF);level()},open(f){Sett.open(f)},bind(m){Sett.bind(m)},ARM,arm,cast,hit,broke,immune,miss,swing,split,cleave,judge,quiet(v){mute=v},aside,mark,draw1,sheath,fin,tick,units,pace,pose,white,act,sky,skyAxe,under,over,digits,shake,jit,view,meter,dpr,tier,chan,play,charge:()=>play('charge'),owe(v){debt+=v},
 get live(){return live},get held(){return hold>0},on(v){live=v?1:0;if(!v)Feel.clear()},clear(){V=new WeakMap();TG=new Map();fx=[];nums=[];hold=debt=0;cam=null;sh=0;buckets.clear()},audio(f){getAc=f}}
})();
