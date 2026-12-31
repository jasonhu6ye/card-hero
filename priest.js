// 圣祈：白金长袍、浅金长发、星光法杖。分层骨架和宝剑男同一套；还有守护领域和生命契约的特效
(()=>{const{S,E,L}=Art,K='#1d1420';
const W='#fbf8f0',WL='#ffffff',WD='#d3d6e6',WX='#a7aecb',G='#ffd052',GL='#fff0a8',GD='#c98a24',B='#8fc3f5',BD='#5b8fd0',SK='#fbdcc2',SD='#e3ab8c',H='#f7dc8c',HL='#fff3c4',HD='#d6a848';
const star=(c,x,y,r,f,w=1.6)=>S(c,`M${x},${y-r}L${x+r*.24},${y-r*.24}L${x+r},${y}L${x+r*.24},${y+r*.24}L${x},${y+r}L${x-r*.24},${y+r*.24}L${x-r},${y}L${x-r*.24},${y-r*.24}Z`,f,w);
// 星光法杖：手握在原点
Art.starstaff=(c,glow)=>{L(c,'M0,24L0,-46',K,7.4);L(c,'M0,24L0,-46',W,4);L(c,'M-1,22L-1,-44',WL,1.2);for(const y of[18,-8,-34]){L(c,`M-2.600,${y}L2.600,${y}`,GD,3.4);L(c,`M-2,${y-.6}L2,${y-.6}`,G,1.8)}S(c,'M-3,22L0,31L3,22Z',G,1.8);
 S(c,'M0,-44C-8,-45 -10,-50 -9,-54C-6,-51 -3,-50 0,-50C3,-50 6,-51 9,-54C10,-50 8,-45 0,-44Z',G,2);
 if(glow){c.save();c.globalCompositeOperation='lighter';const g=c.createRadialGradient(0,-65,6,0,-65,27);g.addColorStop(0,'#ffd870b0');g.addColorStop(1,'#ffd87000');c.fillStyle=g;c.fillRect(-28,-93,56,56);c.restore()}
 c.lineCap='round';for(const[w,q]of[[7,K],[3.6,G]]){c.lineWidth=w;c.strokeStyle=q;c.beginPath();c.arc(0,-65,14,2.050,7.375);c.stroke()}
 for(const k of[-1,1])S(c,`M${k*13},-63C${k*21},-66 ${k*24},-73 ${k*23},-79C${k*18},-77 ${k*13},-74 ${k*11},-70Z`,W,1.9);
 star(c,0,-65,12,GL,2.2);star(c,0,-65,6,'#fff',0);E(c,0,-65,2.2,2.2,B,.8)};
const eye=(c,x,y,k)=>{c.save();c.translate(x,y);c.scale(k,1);S(c,'M-4,1.400C-3.400,-3.800 2.400,-4.800 4.800,-2.200C5,2.600 2.600,4.700 -.2,4.700C-2.600,4.700 -3.800,3.400 -4,1.400Z','#fff',0);E(c,.4,.4,3,4.1,'#c98a24',0);E(c,.4,2,2.2,2.2,'#ffd870',0);E(c,.4,.3,1.4,2.3,K,0);E(c,-.6,-1.4,1.3,1.4,'#fff',0);E(c,1.5,2.4,.7,.7,'#fff',0);S(c,'M-4.900,.6C-3.800,-4.200 2,-6 5.600,-3.600C6.600,-4 7.200,-4.600 7.600,-5.200C7.600,-3.400 6.600,-2.200 5.400,-1.800C2.600,-4.200 -2.200,-3.600 -4.900,.6Z',K,0);c.restore()};
const shoe=(c,k)=>{S(c,`M${k-4.600},-7L${k+4.400},-7L${k+4.600},-3C${k+8.600},-2.400 ${k+9},1.500 ${k+7.400},1.500L${k-4.800},1.500Z`,W,2.300);L(c,`M${k-4},-1.200L${k+7.400},-1.200`,G,1.700)};
let NA=0;
function man(c,p){const on=k=>!p||p==k;
 if(on('cape')){S(c,'M-10,-29C-20,-20 -26,-11 -29,-3C-23,0 -19,-2 -15,-.500L20,-.500C24,-2 28,-1 31,-4C28,-13 23,-22 14,-29Z','#e9edfb',2.700);S(c,'M-10,-26C-18,-17 -22,-10 -25,-4.500C-22,-3 -18,-4 -15,-3C-15,-9 -12,-18 -6,-25Z','#fff',0);S(c,'M13,-26C20,-18 25,-11 27.500,-5.400L21,-3.400C21,-11 18,-19 11,-25Z',WX,0);L(c,'M-27.600,-4C-23,-2 -19,-4 -15,-2.400M20.500,-2.400C24,-3.800 27,-3 29.500,-4.800',G,2)}
 if(on('hair')){S(c,'M-13,-53C-21,-46 -23,-34 -21,-22C-20,-15 -23,-11 -26,-8C-20,-6 -14,-8 -11,-12L17,-12C20,-8 26,-6 31,-9C27,-12 25,-16 26,-23C28,-35 26,-47 18,-54Z',HD,2.700);S(c,'M-14,-49C-19,-42 -20,-32 -18,-22C-17,-16 -19,-12 -21,-10C-16,-10 -12,-13 -11,-18Z',H,0);S(c,'M19,-49C24,-42 24,-32 22.500,-22C22,-16 24,-13 26,-11C21,-11 17,-14 16,-19Z',H,0)}
 if(on('legB'))shoe(c,-6);if(on('legF'))shoe(c,8);
 if(on('body')){
  // 后手轻放在胸前
  S(c,'M-10,-27C-13,-20 -16,-13 -18,-7.500C-9,-3.400 13,-3.400 22,-7.500C20,-13 16,-20 13,-27Z',W,2.700);S(c,'M9,-26C13,-19 17,-13 19,-8.200C16,-6.800 12,-6 8,-5.700C10,-12 10,-19 9,-26Z',WD,0);L(c,'M-9,-20C-11,-14 -12,-11 -13,-8M-3.500,-11L-5,-6',WD,1.800);
  L(c,'M-16.600,-9.400C-8,-5.900 12,-5.900 20.400,-9.400',GD,3.800);L(c,'M-16.600,-9.700C-8,-6.200 12,-6.200 20.400,-9.700',G,2.300);
  // 垂带和星徽
  S(c,'M-3.500,-22L7,-22L8.200,-5L2,-1.800L-4.200,-5Z',B,2);S(c,'M4,-21L6,-21L6.900,-5.400L3,-3.300Z',BD,0);L(c,'M-1.600,-20L-2.400,-6M5.400,-20L6.200,-6',G,1.200);star(c,1.900,-10,4.4,GL,1.2);
  S(c,'M-12,-28C-6,-23 9,-23 15,-28L17,-23C10,-16.500 -7,-16.500 -14,-23Z',W,2.300);L(c,'M-12.600,-23.400C-6,-18.200 9,-18.200 15.800,-23.400',G,2);E(c,1.700,-19.600,3.6,3.6,G,1.8);E(c,1.700,-19.600,2,2,B,.9);
  if(!NA){S(c,'M-14,-24C-22,-18 -25,-11 -22,-6C-16,-4 -10,-6 -7,-10L-9,-15C-8,-18 -8,-21 -9,-24Z',W,2.500);S(c,'M-22.600,-9C-22.600,-7.600 -22.400,-6.600 -22,-6C-16,-4 -10,-6 -7,-10L-7.800,-12C-12,-7.600 -18,-7 -22.600,-9Z',G,1.500);E(c,-6.5,-12.500,3.6,3.2,SK,1.800)}}
 if(on('head')){
  S(c,'M-12.500,-41C-13,-57 19,-57 18.500,-41C18.500,-31.500 13,-26 7,-23.200C4,-22 2,-22 -1,-23.200C-7,-26 -12,-31.500 -12.500,-41Z',SK,2.600);S(c,'M-11.500,-41C-10,-32 -5,-27 1,-23.200L4,-22.700C-1,-26 -6,-32 -7,-43Z',SD+'70',0);
  eye(c,-3,-36,-1);eye(c,10,-36,1);L(c,'M-7,-43.500C-5,-45 -3,-45 -1,-44M14,-43.500C12,-45 10,-45 8,-44',HD,1.700);
  S(c,'M3,-31.600L5,-31.600L4,-30.200Z',SD,0);L(c,'M1.200,-28.200C2.600,-26.800 5,-26.800 6.600,-28.200','#a8483c',1.600);for(const x of[-8,14.500])E(c,x,-30.500,2.6,1.500,'#ff9a8a90',0);
  // 中分刘海和鬓发
  S(c,'M-14.500,-28C-20,-36 -20,-50 -12,-57C-6,-63 12,-63 18,-57C26,-50 26,-36 20.500,-28C20,-34 19.500,-39 17.500,-43C13,-45 8,-49 5,-54C2,-49 -4,-45 -10.500,-43C-13,-39 -14,-34 -14.500,-28Z',H,2.700);
  S(c,'M-15.500,-41C-16,-49 -11,-56 -3,-58C-3,-54 -8,-48 -14,-44ZM11,-58C17,-56 21,-51 22,-45C17,-48 12,-52 9,-56Z',HL,0);
  // 金冠和额前星
  S(c,'M-15,-49C-9,-54 -4,-56 .5,-56.500L4,-62L7.500,-56.500C13,-56 18,-53.500 22,-49L21,-45.600C16,-50 10,-52 4,-52C-3,-52 -9,-50 -14.200,-45.600Z',G,2);L(c,'M-12,-49.500C-8,-52 -4,-53.500 0,-54',GL,1.300);star(c,4,-55.500,5.4,'#fff',1.4);
  for(const k of[-1,1])S(c,`M${3.500+k*17},-49C${3.500+k*25},-51 ${3.500+k*28},-57 ${3.500+k*28},-63C${3.500+k*22},-62 ${3.500+k*18},-59 ${3.500+k*15.500},-54Z`,W,1.900);
  // 光环
  for(const[w,q]of[[6.4,K],[3.4,G],[1.2,GL]]){c.lineWidth=w;c.strokeStyle=q;c.beginPath();c.ellipse(4,-70,13,4.2,0,0,7);c.stroke()}}}
const arm=c=>{Art.starstaff(c,1);S(c,'M-15,-10C-19,-4 -16,5 -9,8C-4,9 0,7 2,4L1,-3C-4,-3 -8,-6 -10,-10Z',W,2.500);S(c,'M-11,7.400C-5,9.600 0,7.600 2,4L1.600,1C-2,4.600 -7,5.600 -12.600,3.800C-12.600,5 -12,6.400 -11,7.400Z',G,1.500);E(c,1,0,4.300,4,SK,2);L(c,'M-1,-1.200L3.600,-1.200M-1,1.400L3.600,1.400',SD,1.200)};
const a=Art.A.shengqi={fine:1,lay:1,glow:'#ffe9a0',hx:27,hy:-13,rest:.1,b(c){Art.lw(.72);man(c);Art.lw(1)},w(c){Art.lw(.76);arm(c);Art.lw(1)}};for(const k of['cape','hair','legB','legF','body','head'])a[k]=c=>{Art.lw(.72);man(c,k);Art.lw(1)};
// 地上的星辰法阵，领域、卡面共用
const sigil=(c,r,rot,col)=>{c.strokeStyle=col;for(const[q,w]of[[1,3.400],[.9,1.300],[.52,1.600]]){c.lineWidth=w;c.beginPath();c.arc(0,0,r*q,0,7);c.stroke()}c.save();c.rotate(rot);c.lineWidth=1.700;c.beginPath();for(let i=0;i<16;i++){const g=i*Math.PI/8,q=i%2?.4:i%4?.7:.9;c[i?'lineTo':'moveTo'](Math.cos(g)*r*q,Math.sin(g)*r*q)}c.closePath();c.stroke();for(let i=0;i<8;i++){const g=i*Math.PI/4;c.beginPath();c.arc(Math.cos(g)*r,Math.sin(g)*r,2.600,0,7);c.fillStyle='#fff';c.fill()}c.restore()};
// 守护领域：只画在地面，不挡角色。p 是进度，t 秒数，d 总秒数
Art.sanctum=(c,x,y,r,t,d,lite)=>{const k=Math.min(1,t/.35),o=1-(1-k)**3,al=Math.min(1,(d-t)/.5);c.save();c.translate(x,y);c.scale(1,.62);c.globalAlpha=al*.5;const g=c.createRadialGradient(0,0,r*.2,0,0,r*o);g.addColorStop(0,'#fff4c010');g.addColorStop(.8,'#ffe48a55');g.addColorStop(1,'#ffd05200');c.fillStyle=g;c.beginPath();c.arc(0,0,r*o,0,7);c.fill();c.globalAlpha=al*.75;sigil(c,r*o*.94,t*.35,'#ffe48a');c.restore();
 if(!lite)for(let i=0;i<10;i++){const q=(t*.45+i*.1)%1,g=i*2.4,X=x+Math.cos(g)*r*.86,Y=y+Math.sin(g)*r*.53-q*46;c.globalAlpha=al*Math.sin(q*3.14)*.9;star(c,X,Y,4.5,i%3?'#ffe48a':'#fff',0)}c.globalAlpha=1};
// 从天而降的疗光：细光柱加落星，画在角色身后
Art.blessing=(c,x,y,p,lite)=>{const w=20*(1-p*.6),al=p<.15?p/.15:1-(p-.15)/.85;c.save();c.globalAlpha=al*.75;const g=c.createLinearGradient(x-w,0,x+w,0);g.addColorStop(0,'#ffe48a00');g.addColorStop(.5,'#fffbe6');g.addColorStop(1,'#ffe48a00');c.fillStyle=g;c.fillRect(x-w,y-190,w*2,192);c.globalAlpha=al;c.lineWidth=3;c.strokeStyle='#ffe48a';c.beginPath();c.ellipse(x,y,14+22*p,(14+22*p)*.45,0,0,7);c.stroke();if(!lite)for(let i=0;i<4;i++)star(c,x-15+i*10,y-14-((p*1.2+i*.23)%1)*52,4,'#fff6c8',0);c.restore()};
// 生命契约触发：一圈合拢的星盾
Art.pactFx=(c,x,y,r,p)=>{const k=1+.7*(1-Math.min(1,p*4)),al=p>.55?(1-p)/.45:1;c.save();c.translate(x,y);c.globalAlpha=al*.95;c.lineWidth=5*al+1;c.strokeStyle='#ffd052';c.beginPath();c.arc(0,0,r*k,0,7);c.stroke();c.lineWidth=2;c.strokeStyle='#fff';c.stroke();for(let i=0;i<6;i++){const g=i*1.047+p*1.2;star(c,Math.cos(g)*r*k,Math.sin(g)*r*k,6,i%2?'#fff':'#ffe48a',1.2)}c.restore()};
// 技能按钮：法阵上的星光
Art.priestIcon=cv=>{cv.width=cv.height=180;const c=cv.getContext('2d'),g=c.createRadialGradient(90,96,8,90,90,112);g.addColorStop(0,'#fffef4');g.addColorStop(.45,'#ffe08a');g.addColorStop(1,'#5b8fd0');c.fillStyle=g;c.fillRect(0,0,180,180);c.save();c.translate(90,120);c.scale(1,.42);sigil(c,74,.2,'#fff');c.restore();S(c,'M90,34C108,46 124,50 138,50C138,92 122,124 90,142C58,124 42,92 42,50C56,50 72,46 90,34Z','#fff8dc',7);S(c,'M90,46C105,56 116,59 128,60C126,92 113,116 90,130Z','#ffd86a',0);star(c,90,86,30,'#fff',5);return cv};
// 卡面：拱窗圣光、背后的大法阵、飘落的星羽
Art.priestFig=c=>{c.save();const g=c.createRadialGradient(120,120,10,120,120,170);g.addColorStop(0,'#fffdf0');g.addColorStop(.45,'#fff0b8c0');g.addColorStop(1,'#ffe48a00');c.fillStyle=g;c.fillRect(0,0,240,340);for(let i=0;i<7;i++){c.save();c.translate(120,-30);c.rotate((i-3)*.17);c.globalAlpha=.34;c.fillStyle='#fffbe0';c.beginPath();c.moveTo(-5,0);c.lineTo(5,0);c.lineTo(17,360);c.lineTo(-17,360);c.fill();c.restore()}c.save();c.translate(120,122);c.globalAlpha=.95;sigil(c,98,.2,'#e2a93a');c.restore();
 for(const k of[-1,1])for(const[l,r,y]of[[86,-.75,150],[78,-.35,172],[62,.02,192]]){c.save();c.translate(120+k*26,y);c.scale(k,1);c.rotate(r);S(c,`M0,-9C${l*.4},-19 ${l*.8},-15 ${l},-3C${l*.7},6 ${l*.3},9 0,9Z`,'#fffdf4',2.400);L(c,`M8,1C${l*.4},-5 ${l*.6},-5 ${l*.8},-3`,'#e6d9a8',1.800);c.restore()}
 Art.lw(.7);S(c,'M-6,346L-6,312C40,298 200,298 246,312L246,346Z','#f4ecd6',2.500);L(c,'M10,314C70,304 170,304 230,314',G,2.400);E(c,116,318,60,9,'#7a6a8a66',0);Art.lw(.68);c.save();c.translate(98,314);c.scale(2.480,2.480);man(c);c.save();c.translate(27,-13);c.rotate(.1);arm(c);c.restore();c.restore();
 for(const[x,y,q]of[[30,60,1],[212,40,1.200],[222,214,.9],[20,216,1],[62,26,.7],[176,20,.7]]){c.save();c.translate(x,y);c.scale(q,q);star(c,0,0,11,'#fff6c0',1.400);c.restore()}Art.lw(1);c.restore()};
})();
