/* ---------- 营地：黄昏营寨。场景里的建筑就是入口，按钮位置和画面用同一套坐标 ---------- */
const Camp=(()=>{
const{S,E,L}=Art,TAU=6.2832;
// 场景坐标：宽按 400、高按 700 等比缩放
const dim=()=>{const w=Math.max(innerWidth,240),h=Math.max(innerHeight,320),K=Math.min(w/400,h/700);return{K,W:w/K,H:h/K}};
const lay=(W,H)=>{const wide=W>H*1.3,X=wide?W*.29:W/2,top=100,bot=H-(wide?150:256*Math.max(W/innerWidth,H/innerHeight)),span=bot-top,z=wide?1.42:Math.max(.84,Math.min(1.22,span/400)),s=wide?1.62:Math.min(1.35,Math.max(1,W/440));
 return{X,z,hor:top+span*.27,by:top+span*(wide?.42:.5),hy:bot-(wide?14:38)*z,wide,bx:[X-128*s,X,X+128*s],hx:[X,X-122*s,X+122*s],hk:1.4*z}};
let bgc=null;
function paint(W,H){const cv=document.createElement('canvas');cv.W=W;cv.H=H;cv.width=W*2;cv.height=H*2;const g=cv.getContext('2d');g.scale(2,2);let s=11;const r=(a,b)=>{s=s*16807%2147483647;return a+s/2147483647*(b-a)},{X,z,hor:Y,by,hy,bx}=lay(W,H);
 const lg=(y0,y1,...k)=>{const q=g.createLinearGradient(0,y0,0,y1);k.forEach((c,i)=>q.addColorStop(i/(k.length-1),c));return q};
 // 天空、星星、月亮
 g.fillStyle=lg(0,Y+20,'#1f1b4d','#4a2f7a','#a8487e','#ff9a5c');g.fillRect(0,0,W,Y+60);
 for(let i=0;i<60;i++){const x=r(0,W),y=r(0,Y*.75),k=r(.6,1.7);g.globalAlpha=r(.35,.95);E(g,x,y,k,k,'#fff6d8',0)}g.globalAlpha=1;
 const mx=X+34*z,my=Math.max(78,Y*.42);for(const[k,a]of[[58,'14'],[44,'20'],[34,'30']])E(g,mx,my,k,k,'#fff0c0'+a,0);E(g,mx,my,25,25,'#fff0c4',3);E(g,mx-7,my-6,5,5,'#ecd59a',0);E(g,mx+8,my+5,6.5,6.5,'#ecd59a',0);E(g,mx+4,my-12,3,3,'#ecd59a',0);
 const cloud=(x,y,k,f)=>{g.fillStyle=f;g.beginPath();for(const[a,b,q]of[[-34,0,11],[-16,-8,16],[8,-11,19],[30,-3,13]])g.ellipse(x+a*k,y+b*k,q*k*1.25,q*k*.8,0,0,TAU);g.rect(x-40*k,y,80*k,6*k);g.fill()};
 cloud(X-W*.33,Y*.62,1,'#7c4a92');cloud(X-W*.35,Y*.6,.8,'#c0689a');cloud(X+W*.05,Y*.8,.9,'#d97a86');cloud(X+W*.43,Y*.86,1.1,'#b3588c');
 // 远山两层
 for(let x=-40;x<W+80;x+=78){const h=r(46,82)*z;S(g,`M${x-66},${Y+24}L${x-12},${Y-h}L${x+8},${Y-h+13}L${x+70},${Y+24}Z`,'#6a4a8c',0);S(g,`M${x-12},${Y-h}L${x+8},${Y-h+13}L${x+70},${Y+24}L${x+10},${Y+24}Z`,'#5a3f7e',0)}
 for(let x=-10;x<W+60;x+=104){const h=r(24,44)*z;S(g,`M${x-74},${Y+28}L${x},${Y-h}L${x+72},${Y+28}Z`,'#4b3a72',3);S(g,`M${x-13},${Y-h+10}L${x},${Y-h}L${x+15},${Y-h+11}L${x+5},${Y-h+8}L${x-3},${Y-h+15}Z`,'#ffc6a0',0)}
 // 远处的城堡，窗里亮着灯
 g.save();g.translate(X-W*.27,Y+14);g.scale(.62*z,.62*z);const tower=(x,w,h,rf)=>{S(g,`M${x-w},6L${x-w},${-h}L${x+w},${-h}L${x+w},6Z`,'#8d7aa8',4.5);S(g,`M${x+w*.35},6L${x+w*.35},${-h}L${x+w},${-h}L${x+w},6Z`,'#73618f',0);S(g,`M${x-w-7},${-h+2}L${x},${-h-w*2.3}L${x+w+7},${-h+2}Z`,rf,4.5);S(g,`M${x},${-h-w*2.3}L${x+w+7},${-h+2}L${x+w*.2},${-h+2}Z`,'#1d142030',0);S(g,`M${x-4.500},${-h+34}L${x-4.500},${-h+22}C${x-4.500},${-h+14} ${x+4.500},${-h+14} ${x+4.500},${-h+22}L${x+4.500},${-h+34}Z`,'#ffd76a',3)};
 S(g,'M-52,6L-52,-46L-40,-46L-40,-38L-26,-38L-26,-46L-10,-46L-10,-38L8,-38L8,-46L24,-46L24,-38L40,-38L40,-46L54,-46L54,6Z','#7f6c9b',4.5);tower(0,17,82,'#8a3560');tower(-52,14,62,'#a8406a');tower(54,14,68,'#a8406a');S(g,'M-13,6L-13,-14C-13,-30 13,-30 13,-14L13,6Z','#4a2f4a',4);g.restore();
 // 地面
 g.fillStyle=lg(Y,H,'#8a9a4c','#5b8a4c','#3a6a48','#234a3c');g.strokeStyle=INK;g.lineWidth=4;g.beginPath();g.moveTo(-6,H+6);g.lineTo(-6,Y+18);g.bezierCurveTo(W*.25,Y+2,W*.7,Y+26,W+6,Y+8);g.lineTo(W+6,H+6);g.fill();g.stroke();
 L(g,`M-6,${Y+23}C${W*.25},${Y+7} ${W*.7},${Y+31} ${W+6},${Y+13}`,'#ffce8a90',3);
 // 树林：左右两侧
 const pine=(x,y,k,c1,c2)=>{E(g,x,y+1,20*k,6*k,'#1d142050',0);S(g,`M${x-4*k},${y}L${x-3*k},${y-14*k}L${x+3*k},${y-14*k}L${x+4*k},${y}Z`,'#5a3a2c',3);for(const[a,w,h]of[[10,24,30],[30,20,28],[48,14,26]]){S(g,`M${x-w*k},${y-a*k}Q${x},${y-(a+7)*k} ${x+w*k},${y-a*k}L${x},${y-(a+h)*k}Z`,c1,3);S(g,`M${x+2*k},${y-(a+4)*k}L${x+(w-3)*k},${y-(a+1)*k}L${x},${y-(a+h-3)*k}Z`,c2,0)}};
 for(const[x,d,k]of[[.02,8,1],[.12,2,.78],[.9,4,.85],[.99,10,1.05],[.76,-1,.62],[.05,34,1.2],[.97,40,1.25]])pine(W*x,Y+22+d*z,k*z,'#2f6a52','#245544');
 // 石板广场
 const P=(x,y,a,b,f,w)=>E(g,x,y,a,b,f,w);P(X,hy-6,Math.min(W*.56,250),74*z,'#1d142038',0);P(X,hy-12,Math.min(W*.54,240),70*z,'#8b7a86',4);P(X,hy-15,Math.min(W*.51,226),63*z,'#a4919a',0);
 g.save();g.beginPath();g.ellipse(X,hy-15,Math.min(W*.51,226),63*z,0,0,TAU);g.clip();for(let j=-4;j<=4;j++){const y=hy-15+j*15*z;L(g,`M0,${y}L${W},${y}`,'#7d6c7a',2.6);for(let i=0;i<14;i++){const x=X-260+i*40+(j&1?20:0);L(g,`M${x},${y}L${x+(x-X)*.05},${y+15*z}`,'#7d6c7a',2.4)}}for(let i=0;i<16;i++)E(g,X+r(-200,200),hy-15+r(-50,50),r(6,13),r(2,4),'#b8a6ab',0);g.restore();
 // 小路通向三座建筑
 for(const x of bx){S(g,`M${x-15},${by+2}L${x+15},${by+2}L${X+(x-X)*.72+22},${hy-60*z}L${X+(x-X)*.72-22},${hy-60*z}Z`,'#c79d6a',0);for(let i=0;i<4;i++)E(g,x+(X-x)*.28*(i/4)+r(-9,9),by+12+i*(hy-68*z-by)/4,r(4,8),2.6,'#a87f52',0)}
 // 草、花、石头
 for(let i=0;i<70;i++){const x=r(0,W),y=r(Y+34,H);if(Math.hypot((x-X)/230,(y-hy+15)/72)<1)continue;L(g,`M${x-4},${y-5}L${x},${y}L${x+4},${y-6}`,i%2?'#2f5f42':'#a8c46a',2.2)}
 for(let i=0;i<14;i++){const x=r(0,W),y=r(by+20,H);if(Math.hypot((x-X)/240,(y-hy+15)/80)<1)continue;const c=['#ff9ac0','#ffd76a','#b79bff'][i%3];for(let k=0;k<5;k++)E(g,x+Math.cos(k*1.257)*3.2,y+Math.sin(k*1.257)*3.2,2.5,2.5,c,0);E(g,x,y,1.8,1.8,'#fff6e0',0)}
 dojo(g,bx[0],by,z);gate(g,bx[1],by-4,z*1.06);vault(g,bx[2],by,z);
 g.fillStyle=lg(H-300,H,'#1d142000','#1d1420b0');g.fillRect(0,H-300,W,300);
 // 四角压暗
 const v=g.createRadialGradient(X,H*.42,W*.35,X,H*.42,Math.max(W,H)*.75);v.addColorStop(0,'#1a103000');v.addColorStop(1,'#1a103078');g.fillStyle=v;g.fillRect(0,0,W,H);return cv}
// 训练场：条纹大帐、木人桩、靶子、兵器架
function dojo(g,x,y,k){g.save();g.translate(x,y);g.scale(k,k);E(g,0,2,58,13,'#1d142058',0);
 S(g,'M-44,0L-40,-46L40,-46L44,0Z','#f0dfc0',4);for(const a of[-30,-10,12])S(g,`M${a-5},0L${a-4},-46L${a+6},-46L${a+7},0Z`,'#c5402e',0);S(g,'M22,0L21,-46L40,-46L44,0Z','#1d142026',0);S(g,'M-44,0L-40,-46L40,-46L44,0Z',null,4);
 S(g,'M-52,-42C-34,-56 -14,-74 0,-92C14,-74 34,-56 52,-42C46,-32 38,-32 34,-41C28,-31 20,-31 17,-41C11,-31 -11,-31 -17,-41C-20,-31 -28,-31 -34,-41C-38,-32 -46,-32 -52,-42Z','#d9493a',4);
 S(g,'M-34,-46C-20,-58 -8,-72 0,-88C-3,-70 -8,-56 -15,-45C-20,-36 -30,-36 -34,-46Z','#f0dfc0',0);S(g,'M18,-45C14,-58 6,-74 2,-86C14,-72 30,-56 46,-44C40,-36 22,-36 18,-45Z','#a8322a',0);S(g,'M-52,-42C-34,-56 -14,-74 0,-92C14,-74 34,-56 52,-42',null,4);
 L(g,'M0,-92L0,-112',INK,6);L(g,'M0,-92L0,-111','#c98a3f',2.6);
 S(g,'M-13,0L-10,-28C-6,-36 6,-36 10,-28L13,0Z','#4a2f3a',3.4);S(g,'M-13,0L-10,-28C-8,-31 -6,-33 -3,-34C-3,-20 -5,-8 -8,0Z','#e8c894',2.6);
 // 靶子
 g.save();g.translate(-48,2);for(const a of[-8,8])L(g,`M${a},2L0,-22`,INK,7),L(g,`M${a},2L0,-22`,'#9b6a3c',3.4);E(g,0,-22,15,15,'#fff6e0',3.4);E(g,0,-22,10,10,'#e2432f',0);E(g,0,-22,5,5,'#fff6e0',0);L(g,'M2,-24L15,-34',INK,5);L(g,'M2,-24L15,-34','#ffcf3f',2.4);g.restore();
 // 木人桩
 g.save();g.translate(36,9);g.scale(.8,.8);Art.draw(g,'dummy');g.restore();g.restore()}
// 深渊之门：断柱石拱、头骨、裂开的台阶
function gate(g,x,y,k){g.save();g.translate(x,y);g.scale(k,k);E(g,0,4,62,15,'#1d142060',0);
 S(g,'M-54,6L-48,-6L48,-6L54,6Z','#6c5f86',4);S(g,'M-46,-5L-41,-14L41,-14L46,-5Z','#83759e',4);L(g,'M-20,-13L-26,5M14,-13L20,5',INK,2.4);
 S(g,'M-42,-12L-44,-64C-44,-116 44,-116 44,-64L42,-12L26,-12L27,-62C27,-94 -27,-94 -27,-62L-26,-12Z','#7d6f99',4.5);
 S(g,'M44,-64L42,-12L34,-12L35,-64C35,-88 18,-101 0,-102C26,-103 44,-90 44,-64Z','#5c5078',0);L(g,'M-43,-40L-27,-40M-44,-64L-28,-62M-36,-86L-22,-76M27,-40L43,-40M28,-62L44,-64M22,-76L36,-86',INK,3);
 L(g,'M-37,-52L-34,-52M-36,-28L-33,-28M34,-52L37,-52','#b8a8d8',3);
 // 尖角和头骨
 for(const s of[-1,1]){S(g,`M${s*30},-92C${s*46},-98 ${s*52},-112 ${s*48},-128C${s*40},-114 ${s*30},-110 ${s*20},-102Z`,'#efe3c8',3.6);S(g,`M${s*44},-14L${s*50},-46L${s*58},-14Z`,'#4d4268',3.4);S(g,`M${s*52},-8L${s*62},-28L${s*68},-6Z`,'#5f5380',3.4)}
 S(g,'M-17,-98C-20,-124 20,-124 17,-98C17,-91 11,-90 10,-88L10,-82L-10,-82L-10,-88C-11,-90 -17,-91 -17,-98Z','#f1ead6',3.8);S(g,'M8,-116C16,-112 18,-104 17,-98C17,-91 11,-90 10,-88L10,-82L5,-82C10,-92 12,-104 8,-116Z','#cdbfa6',0);S(g,'M-1.500,-94L1.500,-94L0,-98Z',INK,2);L(g,'M-4,-87L-4,-82M4,-87L4,-82',INK,2);g.restore()}
// 宝库：木车、宝箱的底座和金币堆
function vault(g,x,y,k){g.save();g.translate(x,y);g.scale(k,k);E(g,0,3,58,13,'#1d142058',0);
 // 后面的木屋
 S(g,'M-38,0L-38,-50L38,-50L38,0Z','#8a5a38',4);for(const a of[-24,-8,8,24])L(g,`M${a},-48L${a},-2`,'#6b4428',2.6);S(g,'M20,0L20,-50L38,-50L38,0Z','#1d142028',0);S(g,'M-50,-46L-32,-84L32,-84L50,-46Z','#4f6fa8',4.500);S(g,'M10,-84L32,-84L50,-46L20,-46Z','#3b5688',0);for(const[a,b]of[[-30,-58],[-10,-58],[-22,-71],[-2,-71]])S(g,`M${a},${b}q8,8 16,0`,null,2.4);S(g,'M-50,-46L-32,-84L32,-84L50,-46Z',null,4.500);
 S(g,'M-15,-84L-15,-98L-4,-98L-4,-84Z','#9a8a90',3.6);E(g,20,-65,8,8,'#ffd76a',3);L(g,'M20,-73L20,-57M12,-65L28,-65',INK,2.4);
 // 酒桶和袋子
 g.save();g.translate(-44,4);S(g,'M-13,0C-17,-10 -17,-18 -13,-27L13,-27C17,-18 17,-10 13,0Z','#a8703c',3.6);L(g,'M-15,-8L15,-8M-15,-19L15,-19',INK,5.500);L(g,'M-14.500,-8L14.500,-8M-14.500,-19L14.500,-19','#b8bfc8',2.6);E(g,0,-27,13,4,'#c98a4f',3);g.restore();
 g.save();g.translate(43,6);S(g,'M-14,0C-21,-14 -10,-20 -6,-24L7,-24C12,-20 21,-13 15,0Z','#e8c894',3.6);S(g,'M-7,-24L-10,-32L-3,-29L2,-33L8,-24Z','#e8c894',3);L(g,'M-7,-24L8,-24','#c5402e',3.6);E(g,0,-10,5.500,5.500,'#ffcf3f',2.6);g.restore();
 for(const[a,b]of[[-22,8],[-14,11],[20,10],[28,13],[8,13]]){E(g,a,b,6,4,'#e39a1c',2.6);E(g,a,b-2.500,6,4,'#ffcf3f',2.4)}g.restore()}
const fire=(c,x,y,t,k=1)=>{for(const[a,q]of[[-6,.72],[6,.68],[0,1.12]]){const f=Math.sin(t*9+a*3+x)*3*k,o=a*k,j=q*k;S(c,`M${x+o-9*j},${y}C${x+o-13*j},${y-13*j} ${x+o-2+f},${y-18*j} ${x+o+f},${y-34*j}C${x+o+8*j},${y-20*j} ${x+o+13*j},${y-11*j} ${x+o+9*j},${y}Z`,'#ff7a1f',2.600);S(c,`M${x+o-4*j},${y}C${x+o-5*j},${y-9*j} ${x+o+f*.5},${y-10*j} ${x+o+f*.6},${y-19*j}C${x+o+6*j},${y-9*j} ${x+o+5*j},${y-4*j} ${x+o+4*j},${y}Z`,'#ffe066',0)}};
function flag(c,x,y,t,k,f){c.save();c.translate(x,y);c.scale(k,k);const w=a=>Math.sin(t*4-a*.16)*a*.13;S(c,`M0,0C8,${w(8)-2} 16,${w(16)+2} 27,${w(27)}L21,${8+w(22)}L27,${16+w(27)}C16,${17+w(16)} 8,${14+w(8)} 0,16Z`,f,3);c.restore()}
// 每帧的动画：门里的漩涡、火把、宝箱、灯笼、飞虫、英雄
function scene(c,W,H,t){if(!bgc||bgc.W!=W||bgc.H!=H)bgc=paint(W,H);c.drawImage(bgc,0,0,W,H);const q=lay(W,H),{X,z,by,hy,bx,hx,hk,hor}=q,m=Meta.m;
 // 流云
 c.globalAlpha=.35;for(let i=0;i<3;i++){const x=(t*(4+i*2)+i*170)%(W+160)-80,y=hor*(.45+i*.16);E(c,x,y,34,6,'#ffc0a8',0);E(c,x+14,y-5,18,6,'#ffc0a8',0)}c.globalAlpha=1;
 flag(c,bx[0],by-112*z,t,z*.9,'#ffcf3f');
 // 深渊漩涡
 c.save();c.translate(X,by-4);c.scale(z*1.06,z*1.06);c.beginPath();c.moveTo(-26,-14);c.lineTo(-27,-62);c.bezierCurveTo(-27,-93,27,-93,27,-62);c.lineTo(26,-14);c.closePath();c.fillStyle='#1b0f3a';c.fill();c.save();c.clip();
 for(let i=0;i<4;i++){const p=(t*.35+i/4)%1;c.globalAlpha=Math.sin(p*3.14)*.85;E(c,0,-48,44*(1-p)+3,54*(1-p)+3,['#5a2fb0','#8a3fd6','#3f5fe0','#c05cff'][i],0)}c.globalAlpha=1;
 for(let a=0;a<3;a++){let d='';for(let i=0;i<=14;i++){const g=t*1.7+a*2.094+i*.32,r=3+i*2.6;d+=(i?'L':'M')+(Math.cos(g)*r).toFixed(1)+','+(-48+Math.sin(g)*r*1.15).toFixed(1)}L(c,d,a?'#e6b8ff':'#fff',a?3:2.2)}E(c,0,-48,7,8,'#fff',0);c.restore();
 L(c,'M-26,-14L-27,-62C-27,-93 27,-93 27,-62L26,-14',INK,4);const gl=.55+.45*Math.sin(t*3);for(const s of[-1,1])E(c,s*6.500,-103,4.600,5.400,INK,0),c.globalAlpha=gl,E(c,s*6.500,-103,3.200,3.800,'#c05cff',0),c.globalAlpha=1;
 for(let i=0;i<7;i++){const p=(t*.4+i/7)%1,a=i*2.4;c.globalAlpha=(1-p)*.9;E(c,Math.sin(a+p*2)*(16+22*p),-20-p*92,2.4*(1-p)+.8,2.4*(1-p)+.8,'#d79bff',0)}c.globalAlpha=1;c.restore();
 // 石拱两边的火盆
 for(const s of[-1,1]){const x=X+s*58*z,y=by+4;L(c,`M${x-7},${y+4}L${x},${y-14}L${x+7},${y+4}`,INK,6);L(c,`M${x-7},${y+4}L${x},${y-14}L${x+7},${y+4}`,'#59506e',2.6);E(c,x,y-22,30,26,'#ff9a3c22',0);fire(c,x,y-18,t+s,.62*z);S(c,`M${x-11},${y-20}L${x+11},${y-20}L${x+7},${y-10}L${x-7},${y-10}Z`,'#6c6286',3)}
 // 宝箱：挂机收益越多越满
 const I=Meta.idle(),full=Math.min(1,I.h/8);c.save();c.translate(bx[2],by+1);c.scale(z*.98,z*.98);const j=full>.5?Math.max(0,Math.sin(t*2.2)-.7)*3:0;c.translate(0,-j*3);if(full>.3){c.globalAlpha=.25+.1*Math.sin(t*3);E(c,0,-28,44,34,'#ffe27a',0);c.globalAlpha=1}
 S(c,'M-25,-22L-29,-40C-26,-54 26,-54 29,-40L25,-22Z','#7a4a2c',4);S(c,'M-22,-24L-25,-38C-20,-47 20,-47 25,-38L22,-24Z','#3a2230',0);const n=3+Math.round(full*6);for(let i=0;i<n;i++){const a=-18+(i%5)*9+(i>4?4:0),b=-25-(i>4?7:0);E(c,a,b,6,6,'#ffcf3f',2.6);E(c,a-1.500,b-1.500,2,2,'#fff6c0',0)}
 S(c,'M-26,-24L26,-24L23,0L-23,0Z','#a8643a',4);S(c,'M10,-22L25,-22L22,-1L10,-1Z','#1d142026',0);L(c,'M-16,-23L-15,-1M16,-23L15,-1',INK,7);L(c,'M-16,-22L-15,-2M16,-22L15,-2','#ffcf3f',3.600);S(c,'M-6,-27L6,-27L6,-14C6,-9 -6,-9 -6,-14Z','#ffcf3f',3);E(c,0,-19,1.800,2.400,INK,0);c.restore();
 // 挂在两侧木杆间的灯笼
 const ly=by+88*z;for(const s of[-1,1]){const x=X+s*Math.min(W*.475,232*Math.max(1,z));L(c,`M${x},${ly+20}L${x},${ly-56}L${x-s*22},${ly-56}`,INK,8);L(c,`M${x},${ly+20}L${x},${ly-56}L${x-s*22},${ly-56}`,'#8a5a38',3.600);c.save();c.translate(x-s*20,ly-54);c.rotate(Math.sin(t*1.6+s)*.1);L(c,'M0,0L0,7',INK,3);E(c,0,19,24,24,'#ffb84a26',0);S(c,'M-9,8L9,8C13,14 13,24 9,30L-9,30C-13,24 -13,14 -9,8Z','#ffb03a',3.400);S(c,'M-4,10L4,10L4,28L-4,28Z','#fff0b0',0);L(c,'M-9,8L9,8M-9,30L9,30',INK,4);L(c,'M0,31L0,38','#e2432f',3);c.restore()}
 // 英雄站在自己的石台上，台子颜色是品质
 const T=m.team,o=[1,2,0];for(const i of o){const h=T[i],x=hx[i],y=hy+(i?-16*z:4),g=h?GRADE[HERO[h].g]:{c:'#5f5570',l:'#8a7e9c'},k=hk*(i?.93:.98)*(h=='jiansheng'?.88:1);
  S(c,`M${x-43*z},${y+1}L${x-43*z},${y+10*z}C${x-43*z},${y+24*z} ${x+43*z},${y+24*z} ${x+43*z},${y+10*z}L${x+43*z},${y+1}Z`,'#5d5270',3.600);E(c,x,y,43*z,14*z,'#8d809e',3.600);E(c,x,y,35*z,10.500*z,g.c,2.600);E(c,x,y,27*z,7.500*z,g.l+'70',0);
  if(!h){c.globalAlpha=.5+.25*Math.sin(t*3+i);L(c,`M${x-11},${y-34*z}L${x+11},${y-34*z}M${x},${y-34*z-11}L${x},${y-34*z+11}`,'#fff6e0',6);c.globalAlpha=1;continue}
  const G='A S SS'.split(' ').indexOf(HERO[h].g);if(G>0)for(let a=0;a<5+G*2;a++){const p=(t*.45+a/(5+G*2))%1;c.globalAlpha=(1-p)*.9;E(c,x+Math.sin(a*2.4+t*.6)*32*z,y-p*78*z,2.2,2.2,g.l,0)}c.globalAlpha=1;
  const b=Math.sin(t*2.6+i*2);c.save();c.translate(x,y+1);c.scale((i==2?-1:1)*k,k*(1+b*.016));Art.draw(c,h,Math.max(0,Math.sin(t*1.3+i*2.4)-.86)*3);c.restore()}
 // 萤火虫
 for(let i=0;i<12;i++){const x=X+Math.sin(i*2.7+t*.23)*W*.46,y=by+20+((i*37)%100)/100*(hy-by)+Math.sin(t*.8+i)*12;c.globalAlpha=.3+.5*Math.max(0,Math.sin(t*2+i*1.7));E(c,x,y,4.500,4.500,'#e8ff8a40',0);E(c,x,y,1.700,1.700,'#f4ffb0',0)}c.globalAlpha=1}
// 章节插图：每章一张小景，首领站在里面
const CH=[['#3b2f5c','#7a5a7c','#4b3f52'],['#5a3a3a','#d08a5a','#6a5238'],['#1f4a4a','#5fa07a','#2f5548'],['#14304f','#3fa88a','#22464a'],['#2f2040','#8a3f5c','#4a3a4c'],['#5b84b8','#cfe6f5','#e6f2fa'],['#3f74b0','#a8dcf5','#bfe4f5'],['#4a5a8c','#c8d4ee','#eef5fb'],['#3a3f86','#8fb0f0','#cfe0f8'],['#24346e','#5fc0f0','#a8d4ee']];
function thumb(cv,ch){cv.width=300;cv.height=220;const c=cv.getContext('2d');c.scale(2,2);const[a,b,g]=CH[ch-1],W=150,H=110;let s=ch*97+5;const r=(x,y)=>{s=s*16807%2147483647;return x+s/2147483647*(y-x)},q=c.createLinearGradient(0,0,0,80);q.addColorStop(0,a);q.addColorStop(1,b);c.fillStyle=q;c.fillRect(0,0,W,H);const cold=ch>5;
 E(c,116,24,11,11,cold?'#ffffff':'#ffe9b0',2.600);for(let i=0;i<4;i++){const x=i*46-6,h=r(24,46);S(c,`M${x-34},84L${x},${84-h-14}L${x+36},84Z`,a,2.600);if(cold)S(c,`M${x-8},${84-h-4}L${x},${84-h-14}L${x+9},${84-h-4}L${x+2},${84-h-7}Z`,'#fff',0)}
 S(c,'M-4,80C40,70 100,86 154,76L154,114L-4,114Z',g,3);
 const grave=(x,y,k)=>S(c,`M${x-7*k},${y}L${x-7*k},${y-13*k}C${x-7*k},${y-22*k} ${x+7*k},${y-22*k} ${x+7*k},${y-13*k}L${x+7*k},${y}Z`,'#9a93a8',2.600),ice=(x,y,k)=>{S(c,`M${x-7*k},${y}L${x-3*k},${y-26*k}L${x+3*k},${y-32*k}L${x+8*k},${y}Z`,'#a8e8ff',2.600);L(c,`M${x},${y-4}L${x+1},${y-22*k}`,'#fff',2)},tree=(x,y,k)=>{L(c,`M${x},${y}L${x},${y-30*k}M${x},${y-16*k}L${x-10*k},${y-28*k}M${x},${y-20*k}L${x+10*k},${y-34*k}`,INK,6*k);L(c,`M${x},${y}L${x},${y-29*k}M${x},${y-16*k}L${x-9*k},${y-27*k}M${x},${y-20*k}L${x+9*k},${y-33*k}`,'#6b5044',2.600*k)};
 for(const x of[14,134,34])cold?ice(x,r(88,100),r(.7,1.1)):ch==3||ch==4||ch==2?tree(x,r(90,102),r(.8,1.2)):grave(x,r(90,102),r(.8,1.1));
 c.save();c.translate(78,ch==10?100:103);if(ch==10){c.scale(.56,.56);Art.dragon(c,0)}else{const k=[1.15,1.2,1.3,1.35,1.25,1.2,1.2,1.35,1.3][ch-1];c.scale(k,k);Art.draw(c,['bone','brute','bbow','wisp','bking','brute','fking','wolf','fking'][ch-1])}c.restore();if(cold)for(let i=0;i<14;i++)E(c,r(0,W),r(0,H),1.600,1.600,'#fff',0);return cv}
const X_ICON={news:'<path fill="#f6e3b8" d="M4 5c0-2 3-2 3 0v13c0 2 3 2 3 0V6h10c1 0 1 2 0 2h-1v11c0 2-2 2-3 2H6c-2 0-2-1-2-3z"/><path d="M12 11h4M12 15h4" stroke="#a8643a"/>',set:'<path fill="#b8c4d6" d="M10 2h4l.6 2.800 2.300 1 2.500-1.600 2.700 2.800-1.600 2.500.9 2.200 2.800.6v3.600l-2.800.6-1 2.200 1.600 2.500-2.700 2.700-2.500-1.500-2.200.9L14 22h-4l-.6-2.700-2.300-1-2.400 1.600L2 17.200l1.500-2.500-.9-2.200L0 12"/><circle cx="12" cy="12" r="3.800" fill="#4a3d52"/>'};
const ICON={news:X_ICON.news,set:'<g fill="#c3cede"><rect x="10" y="1.500" width="4" height="21" rx="1.300"/><rect x="10" y="1.500" width="4" height="21" rx="1.300" transform="rotate(60 12 12)"/><rect x="10" y="1.500" width="4" height="21" rx="1.300" transform="rotate(120 12 12)"/></g><circle cx="12" cy="12" r="6.500" fill="#c3cede"/><circle cx="12" cy="12" r="2.800" fill="#4a3d52"/>',sword:'<path fill="#f4f7fb" d="M20 2l2 2-1 4L9.500 18.500l-4-4L17 3z"/><path stroke-width="3" d="M4 12l8 8"/><path stroke="#ffcf3f" stroke-width="3.500" d="M6.500 17.500l-4 4"/>',box:'<path fill="#c98a3f" d="M3 11c0-8 18-8 18 0v9H3z"/><path fill="#a8643a" d="M3 11h18v9H3z"/><path fill="#ffcf3f" d="M10 9h4v5h-4z" stroke-width="1.500"/>',power:'<path fill="#ffcf3f" d="M12 1l3 7 7 1-5 5 1.500 8L12 18l-6.500 4L7 14 2 9l7-1z"/>'};
// 页面上的按钮
function html(H,u){const m=Meta.m,i=Meta.idle(),n=Meta.slots(),t=m.team,bk=Abyss.book(),bx=m.sel<m.ch||m.done?0:Math.max(0,2-m.runs),lead=t[0],svg=(k,s)=>u.svg(ICON[k],s);
 return`<div class="cph"><button class="cpw" ${lead?`data-hero="${lead}"`:'data-a="pick"'}>${lead?`<canvas data-id="${lead}" data-k="face"></canvas>`:''}<span><small>总战力</small><b class="out">${u.fmt(Meta.total())}</b></span></button><i></i><button class="cic" data-a="news">${svg('news',28)}<small class="out">公告</small>${News.fresh()?'<em></em>':''}</button><button class="cic" data-a="set">${svg('set',28)}<small class="out">设置</small></button></div>${m.gift?'':`<button class="gft" data-a="gift"><canvas data-id="baojian" data-k="face"></canvas><span><b class="out">送你亚瑟王</b><small>点这里领取</small></span></button>`}${Guide.pill()}
<div id="yard"><button class="bd" data-p="b0" data-a="dojo"><span>训练场</span></button><button class="bd ab" data-p="b1" data-a="deep"><span>无限深渊<small>${Abyss.load()?'继续上次':bk.best?`最深 ${bk.best} 层`:'新玩法'}</small></span></button><button class="bd" data-p="b2" data-a="claim"><span><small class="gd0">${u.ico('gold',17)}<b id="idle">${u.fmt(i.gold)}</b></small>${i.h>4?'<em></em>':''}领取</span></button>
${[0,1,2].map(k=>{const h=t[k];return h?`<button class="hs" data-p="h${k}" data-hero="${h}" style="--c:${GRADE[HERO[h].g].c}"><span><b>${HERO[h].n}</b><small>${m.own[h].lv} 级</small>${u.canUp(h)?'<em></em>':''}</span></button>`:k<n?`<button class="hs add" data-p="h${k}" data-a="pick" aria-label="添加上阵英雄"><span><b>上阵英雄</b></span></button>`:`<div class="hs add" data-p="h${k}"><span><b>未解锁</b></span></div>`}).join('')}</div><div class="grow"></div>
<div class="cpb"><div class="cps"><button data-a="prev" aria-label="上一章" ${m.sel<2?'disabled':''}>${u.svg('<path d="M15 4l-8 8 8 8" stroke-width="4" stroke="#fff6e0"/>',26)}</button><canvas id="cth"></canvas><div class="cpt"><small>第 ${m.sel} 章</small><b>${CHAPTERS[m.sel-1]}</b><small>${m.sel<m.ch||m.done?'已通关':bx?`今日宝箱 ${svg('box',20).repeat(bx)}`:'今日宝箱已领完'}</small></div><button data-a="next" aria-label="下一章" ${m.sel>=m.ch?'disabled':''}>${u.svg('<path d="M9 4l8 8-8 8" stroke-width="4" stroke="#fff6e0"/>',26)}</button></div>
<button class="go out" id="goRun">${svg('sword',34)}<span>${H.saved?`继续出征<small>第 ${H.saved.ch}-${H.saved.stage} 关</small>`:'出征'}</span>${svg('sword',34)}</button>${H.saved?`<button class="lnk" data-a="drop">放弃这次出征，重新开始</button>`:''}</div>`}
// 按钮对到画面上的建筑和英雄
function place(){const y=document.getElementById('yard');if(!y)return;const{K,W,H}=dim(),q=lay(W,H),z=q.z;y.querySelectorAll('[data-p]').forEach(e=>{const[a,i]=e.dataset.p,n=+i,b=a=='b',w=b?(n==1?112:110)*z:Math.min(112,100*z),h=b?112*z:128*z,x=b?q.bx[n]:q.hx[n],bot=b?q.by+15+27/K:q.hy+(n?-16*z:4)+34*z;e.style.cssText+=`;left:${(x-w/2)*K}px;width:${w*K}px;top:${(bot-h)*K}px;height:${h*K}px`});const t=document.getElementById('cth');if(t)thumb(t,Meta.m.sel)}
addEventListener('resize',()=>{const h=document.getElementById('home');if(h&&!h.hidden)setTimeout(place)});
return{scene,html,place,thumb}})();
