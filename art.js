// 原创角色美术：全部用矢量代码画。原点在脚底，朝右，y 向上为负。
const INK='#1d1420';
const Art=(()=>{
let LW=1;const S=(c,d,f,w=3)=>{w*=LW;const p=new Path2D(d);if(f){c.fillStyle=f;c.fill(p)}if(w){c.lineWidth=w;c.strokeStyle=INK;c.lineJoin=c.lineCap='round';c.stroke(p)}};
const E=(c,x,y,a,b,f,w=3,r=0)=>{w*=LW;c.beginPath();c.ellipse(x,y,a,b,r,0,7);if(f){c.fillStyle=f;c.fill()}if(w){c.lineWidth=w;c.strokeStyle=INK;c.stroke()}};
const L=(c,d,col,w)=>{c.lineWidth=w*LW;c.strokeStyle=col;c.lineCap=c.lineJoin='round';c.stroke(new Path2D(d))};
const feet=(c,f,d=6)=>{E(c,-d,-2,5,4,f);E(c,d+1,-2,5,4,f)};
const eyes=(c,x,y,g=6,s=3.6,mad=1)=>{for(const k of[-1,1]){E(c,x+k*g,y,s,s*1.15,'#fff',1.8);E(c,x+k*g+1.2,y+.6,s*.42,s*.55,INK,0)}if(mad)L(c,`M${x-g-4},${y-6}L${x-g+3},${y-3}M${x+g+4},${y-6}L${x+g-3},${y-3}`,INK,2.6)};
const pole=(c,a,b,f='#9b6a3c',w=3.5)=>{L(c,`M0,${a}L0,${b}`,INK,w+4);L(c,`M0,${a}L0,${b}`,f,w)};
const skull=(c,x,y,k=1,f='#f1ead6')=>{c.save();c.translate(x,y);c.scale(k,k);S(c,'M-13,0C-15,-19 15,-19 13,0C13,5 9,6 8,7L8,11L-6,11L-6,7C-10,6 -13,5 -13,0Z',f);E(c,-4,-1,4,4.6,INK,0);E(c,7,-1,4,4.6,INK,0);S(c,'M1,3L3,6L0,6Z',INK,0);L(c,'M-2,8L-2,11M2,8L2,11',INK,1.6);c.restore()};
const bow=(c,f)=>{L(c,'M-2,-17L-2,17','#efe6d2',1.4);L(c,'M-2,-17C13,-9 13,9 -2,17',INK,7);L(c,'M-2,-17C13,-9 13,9 -2,17',f,3.4)};
const A={
wolf:{b(c){S(c,'M-17,-16C-30,-18 -32,-29 -26,-34C-25,-25 -19,-24 -13,-22Z','#4d5a85');for(const x of[-13,-6,8,14])S(c,`M${x-3},-10L${x-3},0L${x+4},0L${x+3},-10Z`,'#3b4569',2.6);E(c,0,-16,18,10,'#5f6fa3');S(c,'M3,-26L5,-41L12,-34L19,-40L21,-30L31,-23C31,-17 22,-15 16,-16C7,-14 2,-19 3,-26Z','#6f80b8');S(c,'M20,-19L22,-14L25,-19Z','#fff',1.5);E(c,17,-27,3,3.4,'#ffe066',1.8);E(c,30,-23,2.4,2,INK,0);L(c,'M-9,-23L-5,-17M-2,-25L1,-19','#e2432f',3)}},
dummy:{b(c){L(c,'M0,-30L0,1',INK,10);L(c,'M0,-30L0,0','#9b6a3c',5);for(const k of[-1,1]){L(c,`M0,-24L${k*21},-28`,INK,9);L(c,`M0,-24L${k*21},-28`,'#9b6a3c',4.6);S(c,`M${k*18},-33L${k*31},-37L${k*28},-30L${k*33},-26L${k*27},-24L${k*28},-18L${k*17},-22Z`,'#ffd766',2.4)}
 S(c,'M-14,-9L-18,3L-9,-2L-5,5L0,-2L6,5L9,-2L17,3L14,-9Z','#ffd766',2.6);S(c,'M-19,-32L19,-32L20,-22L14,-23L15,-8L-15,-8L-14,-23L-20,-22Z','#c5523a',3);E(c,0,-19,8.5,8.5,'#fff6e0',2.4);E(c,0,-19,5,5,'#e2432f',0);E(c,0,-19,2,2,'#fff',0);
 S(c,'M-13,-34L-17,-27L-8,-31L-3,-26L2,-31L8,-26L16,-29L12,-35Z','#ffd766',2.4);S(c,'M-14,-44C-15,-58 16,-58 15,-44C15,-33 9,-30 1,-30C-8,-30 -14,-34 -14,-44Z','#e8c894',3);for(const x of[-4,8])L(c,`M${x-2.6},-47.600L${x+2.6},-42.400M${x+2.6},-47.600L${x-2.6},-42.400`,INK,2.6);L(c,'M-4,-36.500Q3,-33 10,-37M-1,-38L-1,-33.500M3.500,-37L3.500,-32.500M7.500,-38L7.500,-33.500',INK,1.8);
 S(c,'M-25,-50C-12,-57 14,-57 26,-50C16,-45 -14,-45 -25,-50Z','#e0a93c',3);S(c,'M-12,-52C-10,-66 -2,-71 3,-70C10,-68 12,-60 13,-52C6,-49.500 -5,-49.500 -12,-52Z','#f2c04e',3);L(c,'M-11,-54Q1,-50.500 13,-54','#c5402e',3.4);L(c,'M-4,-64L-2,-58M4,-65L4,-59','#c98a2a',1.8)}},
bone:{hx:12,hy:-12,rest:-.2,b(c){L(c,'M-5,-8L-6,-1M5,-8L6,-1',INK,7);L(c,'M-5,-8L-6,-1M5,-8L6,-1','#f1ead6',3);S(c,'M-9,-7C-11,-18 11,-18 10,-7Z','#d8cfb6');L(c,'M-6,-12L7,-12M-6,-8.5L6,-8.5',INK,2);skull(c,0,-26)},
 w(c){S(c,'M-3,-4L-4,-24L0,-30L4,-24L3,-4Z','#aeb6bf');L(c,'M-7,-3L7,-3',INK,6);L(c,'M-6,-3L6,-3','#8a5a2b',2.6)}},
bbow:{hx:13,hy:-15,rest:0,b(c){L(c,'M-5,-8L-6,-1M5,-8L6,-1',INK,7);L(c,'M-5,-8L-6,-1M5,-8L6,-1','#f1ead6',3);S(c,'M-10,-6C-12,-18 11,-18 10,-6Z','#6a5a86');skull(c,1,-25);S(c,'M-14,-20C-19,-44 10,-48 14,-29C4,-34 -7,-34 -9,-20Z','#7d6a9e')},w(c){bow(c,'#f1ead6')}},
brute:{hx:17,hy:-14,rest:-.3,b(c){feet(c,'#d8cfb6',9);S(c,'M-18,-5C-22,-27 22,-27 19,-5Z','#77604f');L(c,'M-15,-13L16,-13','#ffcf3f',3);skull(c,0,-31,1.12);S(c,'M-16,-32C-17,-54 17,-54 16,-32L8,-35L1,-31L-7,-35Z','#59606e');S(c,'M-3,-49L0,-61L5,-49Z','#aeb6bf',2.6);E(c,-17,-20,8,7,'#59606e')},
 w(c){pole(c,8,-18);E(c,0,-25,11,10,'#59606e');S(c,'M-3,-34L0,-42L3,-34ZM10,-28L18,-25L10,-22ZM-10,-28L-18,-25L-10,-22Z','#cfd6dd',2)}},
wisp:{b(c){S(c,'M-13,-10C-20,-32 -6,-36 -5,-50C5,-44 5,-38 7,-36C9,-39 9,-43 9,-45C18,-34 17,-20 13,-9C10,-4 8,-10 4,-5C0,0 -3,-10 -6,-5C-9,-1 -11,-6 -13,-10Z','#49d6b0');S(c,'M-8,-14C-11,-27 1,-28 2,-37C10,-29 11,-20 8,-13Z','#c9ffe9',0);E(c,-3,-20,3.4,4.6,INK,0);E(c,6,-20,3.4,4.6,INK,0);E(c,2,-12,2.6,3,INK,0)}},
bking:{hx:20,hy:-18,rest:-.25,b(c){S(c,'M-20,-30C-31,-14 -28,-2 -30,1L-10,-3L6,2L22,-3L18,-30Z','#7a2f55');feet(c,'#d8cfb6',9);S(c,'M-15,-5C-19,-29 19,-29 16,-5Z','#d8cfb6');L(c,'M-9,-17L10,-17M-9,-11L10,-11',INK,2.6);S(c,'M-20,-22C-22,-33 -8,-34 -7,-25ZM8,-25C9,-34 23,-33 21,-22Z','#ffcf3f');skull(c,0,-43,1.4);S(c,'M-18,-53L-21,-73L-9,-63L0,-78L9,-63L22,-73L18,-53C8,-58 -8,-58 -18,-53Z','#ffcf3f');E(c,0,-63,4,4,'#e2432f',2);E(c,-5,-44,2,2.4,'#ff5a3c',0);E(c,10,-44,2,2.4,'#ff5a3c',0)},
 w(c){S(c,'M-6,-6L-8,-44L0,-55L8,-44L6,-6Z','#b9a7cf');L(c,'M0,-10L0,-44','#fff',2.4);L(c,'M-12,-5L12,-5',INK,9);L(c,'M-11,-5L11,-5','#ffcf3f',4)}},
fking:{hx:17,hy:-15,rest:-.25,b(c){S(c,'M-17,-26C-26,-12 -23,-3 -24,0L-7,-3L5,1L18,-3L15,-26Z','#2f6fae');feet(c,'#2d3b5c',8);S(c,'M-15,-5C-19,-27 18,-27 16,-5Z','#40517d');S(c,'M-8,-20L9,-20L0,-7Z','#8fe3ff',2.4);S(c,'M-22,-19L-24,-31L-11,-26ZM11,-26L25,-31L21,-19Z','#b9f1ff');S(c,'M-14,-26C-17,-48 17,-48 15,-26L8,-21L-6,-21Z','#4f6296');S(c,'M-9,-34L12,-34L8,-27L-5,-27Z',INK,1);E(c,-3,-31,2.6,2.2,'#8ff4ff',0);E(c,6,-31,2.6,2.2,'#8ff4ff',0);S(c,'M-15,-38L-18,-54L-8,-46L0,-61L8,-46L19,-54L16,-38C7,-43 -6,-43 -15,-38Z','#b9f1ff')},
 w(c){S(c,'M-4,-4L-9,-22L-4,-27L-6,-37L1,-48L8,-34L5,-27L9,-20L4,-4Z','#a8ecff');L(c,'M0,-8L1,-38','#fff',2.4);L(c,'M-9,-4L9,-4',INK,8);L(c,'M-8,-4L8,-4','#40517d',3.4)}}
};
const wing=(c,f)=>{c.save();c.rotate(f);S(c,'M0,0L44,-58L104,-66L88,-34L98,-10L72,-14L66,14L42,2L26,22Z','#1f6fb5',5);S(c,'M8,-3L46,-50L92,-58L52,-18L40,-6L24,10Z','#53b4ec',0);L(c,'M44,-58L40,2M44,-58L70,-14M44,-58L96,-14',INK,3.4);S(c,'M40,-54L42,-73L50,-59Z','#e9fbff',3);c.restore()};
function dragon(c,t,cast=0){ // 霜翼巨龙：正面盘踞
 const f=Math.sin(t*2.6)*.16-cast*.3,b=Math.sin(t*2.6)*3;
 S(c,'M20,-12C70,8 92,-10 84,-34C104,-18 92,22 40,14Z','#2f8fd6',5);
 c.save();c.translate(24,-62+b);wing(c,f);c.restore();c.save();c.translate(-24,-62+b);c.scale(-1,1);wing(c,f);c.restore();
 S(c,`M-38,4C-52,-50 -28,${-88+b} 0,${-88+b}C28,${-88+b} 52,-50 38,4Z`,'#2f8fd6',5);
 S(c,`M-20,4C-28,-40 -14,${-72+b} 0,${-72+b}C14,${-72+b} 28,-40 20,4Z`,'#d8f6ff',3);
 L(c,'M-22,-34C-8,-28 8,-28 22,-34M-23,-18C-8,-12 8,-12 23,-18','#7cc4ea',4);
 for(const k of[-1,1]){S(c,`M${k*20},6C${k*18},-14 ${k*50},-16 ${k*52},6Z`,'#2f8fd6',5);for(const j of[25,36,47])S(c,`M${k*j-4},3L${k*j},13L${k*j+4},3Z`,'#fff',2.4)}
 c.save();c.translate(0,-88+b*1.4-cast*8);
 for(const k of[-1,1]){S(c,`M${k*16},-30C${k*24},-52 ${k*44},-56 ${k*50},-72C${k*62},-44 ${k*44},-24 ${k*26},-18Z`,'#e9fbff',4);S(c,`M${k*26},-16L${k*50},-14L${k*28},-2Z`,'#1f6fb5',4)}
 S(c,'M-30,-10C-34,-46 34,-46 30,-10C32,6 20,12 16,20L-16,20C-20,12 -32,6 -30,-10Z','#3fa4e6',5);
 S(c,'M-8,-36L0,-58L8,-36Z','#e9fbff',3.4);S(c,'M-19,2C-14,-8 14,-8 19,2C20,14 12,19 0,19C-12,19 -20,14 -19,2Z','#8fd4f7',3);
 E(c,-7,3,2.2,3,INK,0);E(c,7,3,2.2,3,INK,0);if(cast>.1){S(c,`M-14,10L14,10L10,${14+cast*16}L-10,${14+cast*16}Z`,INK,2);S(c,'M-10,11L-7,19L-4,11ZM4,11L7,19L10,11Z','#fff',1.4)}else L(c,'M-13,11C-5,15 5,15 13,11',INK,3);
 for(const k of[-1,1]){S(c,`M${k*7},-12L${k*25},-22L${k*23},-8Z`,cast>.1?'#fff':'#ffe066',3);E(c,k*18,-13,2,4,INK,0);L(c,`M${k*4},-16L${k*28},-27`,INK,5)}c.restore()}
const cache=new Map();const Q=3;
function sprite(t,part,white){const key=t+part+(white?1:0);let s=cache.get(key);if(s)return s;s=document.createElement('canvas');s.width=s.height=(A[t].fine?170:130)*Q;const c=s.getContext('2d');c.scale(Q,Q);A[t].fine?c.translate(85,part=='b'?130:110):c.translate(65,part=='b'?100:75);A[t][part](c);if(A[t].fine&&!white){c.save();c.globalCompositeOperation='source-atop';const g=c.createLinearGradient(-20,-55,22,4);g.addColorStop(0,'#fff6d048');g.addColorStop(.45,'#ffffff00');g.addColorStop(1,'#2a144060');c.fillStyle=g;c.fillRect(-85,-130,170,170);c.restore();const k=document.createElement('canvas');k.width=k.height=s.width;const q=k.getContext('2d');q.shadowColor=A[t].glow;q.shadowBlur=4;for(let i=0;i<3;i++)q.drawImage(s,0,0);s=k}if(white){c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='source-in';c.fillStyle='#fff';c.fillRect(0,0,s.width,s.height)}cache.set(key,s);return s}
function draw(c,t,swing=0,white=false){const a=A[t];if(a.fine){const bk=a.back&&swing<-.5;if(!bk)c.drawImage(sprite(t,'b',white),-85,-130,170,170);c.save();c.translate(a.hx,a.hy);c.rotate(a.rest+swing);c.drawImage(sprite(t,'w',white),-85,-110,170,170);c.restore();if(bk)c.drawImage(sprite(t,'b',white),-85,-130,170,170);return}c.drawImage(sprite(t,'b',white),-65,-100,130,130);if(a.w){c.save();c.translate(a.hx+(a.fix?swing*8:0),a.hy);c.rotate(a.rest+(a.fix?0:swing));c.drawImage(sprite(t,'w',white),-65,-75,130,130);c.restore()}}
function icon(cv,t){cv.width=cv.height=300;const c=cv.getContext('2d');c.scale(3,3);const big={dummy:1.12,ogre:1.05,bking:.95,fking:1.1,brute:1.15,golem:.98,king:.9,pyro:1.08,frost:1.3,bers:1.3,wall:1.2,langren_w:1.05,kuangtu:1.02,hanjiang:.98,fushen:.8,zhenyu:.9,chongzi:1.02,mengyan:.98,huonan:.92,bojue:.92,jiansheng:.8,jiansheng_d:.8,jiansheng_s:.74,jiushen:.94,faming:1.02}[t]||(A[t].fine?1.18:1.42);{c.translate(t=='wolf'?48:t=='golem'||t=='wall'?52:44,t=='king'?86:88);c.scale(big,big);draw(c,t)}return cv}
// 头像特写
function face(cv,t){cv.width=cv.height=180;const c=cv.getContext('2d');c.translate(84,190);t.startsWith('jiansheng')?(c.translate(-8,t.endsWith('_s')?20:14),c.scale(2.75,2.75)):t=='bojue'?(c.translate(-8,8),c.scale(3,3)):t=='mengyan'?c.scale(3.1,3.1):t=='huonan'?c.scale(2.75,2.75):t=='chongzi'?(c.translate(-10,-8),c.scale(3,3)):t=='kuangtu'?c.scale(3.2,3.2):t=='fushen'?(c.translate(-6,6),c.scale(2.75,2.75)):c.scale(3.7,3.7);c.drawImage(sprite(t,'b'),-85,-130,170,170);return cv}
return{S,E,L,face,lw:v=>LW=v,draw,dragon,icon,A}})();
