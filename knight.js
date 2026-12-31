// 宝剑男：象牙白金甲、蓝披风、比人还高的圣剑。分层骨架和苍牙同一套
(()=>{const{S,E,L}=Art,K='#1d1420';
const W='#eef1f8',WL='#ffffff',WD='#a9b4cf',WX='#7785a8',G='#ffd052',GL='#fff0a8',GD='#c07f1c',B='#2f62c9',BL='#6fa3f2',BD='#1c3a86',SK='#f6cda6',SD='#d59a76',H='#8a4b2a',HL='#c97f45',HD='#552a1a',LG='#fff6c8',DK='#3a4364';
// 圣剑：剑尖朝上，手握在原点
Art.greatsword=(c,glow)=>{if(glow){c.save();c.globalCompositeOperation='lighter';for(const[w,h,col]of[[20,99,'#3a2606'],[16.500,93.500,'#54390c'],[13.500,90,'#7a5a1c']])S(c,`M${-w+2},-6L${-w},-66L0,${-h}L${w},-66L${w-2},-6Z`,col,0);c.restore()}
 S(c,'M-9,-12L-10.500,-64L0,-86L10.500,-64L9,-12Z',W,2.700);S(c,'M0,-84.500L9.200,-63.500L8,-13L0,-13Z',WD,0);S(c,'M-7.200,-14L-8.400,-62L-5.600,-67L-4.600,-14Z',WL,0);
 S(c,'M-2.600,-14L-2.800,-60L0,-68L2.800,-60L2.600,-14Z',glow?'#fff':G,1.300);L(c,'M-.9,-18L-.9,-58',GL,1.200);for(const y of[-26,-38,-50])S(c,`M0,${y-3.400}L2,${y}L0,${y+3.400}L-2,${y}Z`,glow?'#ffd052':'#fff',0);
 // 羽翼护手
 for(const k of[-1,1]){S(c,`M${k*2},-14C${k*10},-16 ${k*15},-19 ${k*21},-25C${k*22},-18 ${k*20},-13 ${k*16},-10C${k*18},-9 ${k*19},-8 ${k*20},-6C${k*14},-4 ${k*8},-5 ${k*2},-7Z`,G,2.200);L(c,`M${k*6},-12.500C${k*11},-13.500 ${k*15},-16 ${k*18},-20`,GL,1.300);L(c,`M${k*7},-8.500L${k*15},-8`,GD,1.300)}
 L(c,'M0,-6L0,12',K,7);L(c,'M0,-6L0,12','#6b3a2c',4);L(c,'M-1.800,-2L1.800,0M-1.800,2.500L1.800,4.500M-1.800,7L1.800,9',G,1.200);
 E(c,0,-10.500,5.200,5.200,G,2);E(c,0,-10.500,3,3,'#58b8ff',1.200);E(c,-1,-11.600,1,1,'#fff',0);E(c,0,14,4,4,G,2);E(c,-1,13,1.200,1.200,GL,0)};
const eye=(c,x,y,k)=>{c.save();c.translate(x,y);c.scale(k,1);S(c,'M-4,1.600C-3.200,-3 2.200,-4.400 5.200,-2.800C5.200,2 2.600,4.300 -.4,4.300C-2.600,4.300 -3.800,3.200 -4,1.600Z','#fff',0);E(c,.5,.3,2.900,3.800,'#1f58b8',0);E(c,.5,1.700,2.100,2.100,'#6fc0ff',0);E(c,.5,.2,1.300,2.100,K,0);E(c,-.5,-1.400,1.100,1.200,'#fff',0);S(c,'M-4.800,1C-3.400,-3.800 2,-5.800 6.600,-4.300C3,-3.200 -1,-2.300 -4.800,1Z',K,0);c.restore()};
const leg=(c,k)=>{S(c,`M${k-4.800},-15L${k+5},-15L${k+5},-5L${k-4.600},-5Z`,DK,2.300);S(c,`M${k-5.600},-9C${k-5.400},-12 ${k+5.400},-12 ${k+5.800},-9L${k+5.400},-3.600C${k+10},-3 ${k+10.500},1.500 ${k+8.500},1.500L${k-5.600},1.500Z`,W,2.400);S(c,`M${k+1.500},-10.500L${k+5.200},-9L${k+5},-4L${k+1.500},-4Z`,WD,0);S(c,`M${k-5},-12.500L${k},-15.500L${k+5.400},-12.500L${k},-7.500Z`,G,1.700);L(c,`M${k-5},-2.400L${k+8.500},-2.400`,GD,1.600);L(c,`M${k-3.800},-8L${k-3.800},-4`,WL,1.400)};
const cl=(v,a=0,b=1)=>v<a?a:v>b?b:v;let NA=0;
function man(c,p){const on=k=>!p||p==k;
 if(on('cape')){S(c,'M-11,-27C-20,-18 -24,-8 -29,1L-22,-.5L-18,4L-11,0L-5,4L2,0L9,4L15,0L21,3L27,0C24,-9 21,-19 15,-27Z',B,2.800);S(c,'M-11,-24C-18,-15 -21,-7 -25,-1.500L-21.500,-2.500L-18.400,1L-14,-1.500C-14,-9 -12,-17 -8,-24Z',BL,0);S(c,'M14,-24C18,-15 20,-7 23,-1L20.500,.2L15,-2.500L9,1.500C12,-7 12,-16 10,-24Z',BD,0);L(c,'M-26.500,-.8L-21.600,-2L-18,2L-11,-2L-5,2L2,-2L9,2L15,-2L21,1L25,-1',G,1.600)}
 if(on('hair')){S(c,'M-13,-52C-19,-47 -19,-38 -16,-29C-13,-25 -9,-25 -6,-27L13,-27C18,-27 23,-31 23.500,-38C24,-46 21,-51 17,-54Z',HD,2.700)}
 if(on('legB'))leg(c,-6);if(on('legF'))leg(c,8);
 if(on('body')){
  // 后手叉在腰上
  if(!NA){L(c,'M-13,-22Q-25,-16 -14,-9',K,11);L(c,'M-13,-22Q-25,-16 -14,-9',W,6.600);L(c,'M-15,-20Q-21,-16 -17,-12',WD,2);E(c,-13,-9,4.600,4.300,W,2.200);L(c,'M-15,-11L-11.500,-7.500',WD,1.300)}
  // 胸甲：中间一枚太阳徽
  S(c,'M-13,-26C-15,-19 -13,-13 -11,-8L14,-8C16,-13 18,-19 16,-26Z',W,2.700);S(c,'M9,-25.500L16,-26C18,-19 16,-13 14,-8L7,-8C10,-13 11,-19 9,-25.500Z',WD,0);S(c,'M-11,-24C-12.500,-19 -11.500,-14 -10,-10L-7,-10C-8.500,-14 -9,-19 -8,-24Z',WL,0);
  S(c,'M-9,-26L12,-26L8,-20L1.500,-16L-5,-20Z',G,1.900);c.save();c.translate(1.500,-15.500);for(let i=0;i<8;i++){c.rotate(.785);S(c,'M-1.300,-3.400L0,-7L1.300,-3.400Z',G,1)}c.restore();E(c,1.500,-15.500,3.700,3.700,G,1.700);E(c,1.500,-15.500,2,2,'#58b8ff',1);
  // 腰带和战裙
  S(c,'M-12,-10.500L15,-10.500L15,-6.500L-12,-6.500Z','#7a4630',2);S(c,'M-12.500,-7L-6,-7L-7,1L-13.500,-1Z',W,2);S(c,'M15.500,-7L9,-7L10,1L16.500,-1Z',WD,2);S(c,'M-5,-7L8,-7L7,2L1.500,5L-4,2Z',B,2);L(c,'M-3.300,-5L-2.600,1L1.500,3.400L5.600,1L6.300,-5',G,1.400);E(c,1.500,-8.500,3.700,3.200,G,1.800);
  // 大肩甲
  for(const k of[-1,1]){const x=1.500+k*16;S(c,`M${x-k*7},-28C${x-k*2},-34 ${x+k*8},-33 ${x+k*11},-25C${x+k*12},-20 ${x+k*9},-16 ${x+k*6},-15C${x+k*5},-19 ${x},-21 ${x-k*7},-20Z`,k<0?W:WD,2.600);S(c,`M${x-k*6},-26C${x-k*1},-30 ${x+k*6},-30 ${x+k*8},-25C${x+k*4},-27 ${x-k*1},-26 ${x-k*6},-23.500Z`,WL,0);L(c,`M${x+k*10},-23C${x+k*10},-20 ${x+k*8},-18 ${x+k*6.200},-17C${x+k*4},-20.500 ${x},-22 ${x-k*6},-21.500`,G,2)}}
 if(on('head')){
  S(c,'M-12.500,-42C-13,-57 19,-57 18.500,-42C18.500,-34 16,-28.500 8,-22.500C5,-20.700 2.500,-20.700 -.5,-22.500C-8.500,-28 -12,-34 -12.500,-42Z',SK,2.600);S(c,'M-11.500,-41C-10,-32 -4,-26 2,-22.200C4,-21.600 5,-21.900 6,-22.500C0,-26 -5,-32 -6.500,-43Z',SD+'80',0);
  for(const k of[-1,1])E(c,3+k*16,-37,2.700,3.600,SK,1.900);
  eye(c,-2.500,-36.500,-1);eye(c,10.200,-36.500,1);S(c,'M-9,-43.500L.8,-41.600L.6,-44.400C-3,-46.300 -6.500,-46.200 -9,-43.500ZM17,-43.500L7,-41.600L7.200,-44.400C11,-46.300 14.500,-46.200 17,-43.500Z',HD,0);
  S(c,'M3.200,-32.500L6,-32.500L4.600,-30.600Z',SD,0);S(c,'M-.5,-28.800C3,-27.600 7,-27.800 10.500,-30C9.500,-25.500 2.500,-24.500 -.5,-28.800Z','#fff',1.600);for(const x of[-7.500,14.500])E(c,x,-31.300,2.200,1.200,'#ff9a7a80',0);
  // 短发往后梳，额前翘起一撮
  S(c,'M-15,-36C-19,-42 -19,-52 -13,-58C-14,-61 -13,-64 -11,-66C-8,-64 -6,-64 -3,-66C1,-70 7,-73 14,-71C12,-69.500 11.500,-68 12,-66.500C16,-67 20,-65 22,-61C21,-60.500 20,-60 19.500,-59C24,-54 24,-44 20.500,-36C19.500,-40 18.500,-44 16,-47.500C11,-47 6,-49 3,-52.500C0,-49 -5,-47 -9.500,-47.500C-12.500,-44 -14,-40 -15,-36Z',H,2.700);
  S(c,'M-13,-56C-9,-61 -2,-63 4,-66C1,-61 -4,-57 -10,-54ZM8,-67C13,-64 17,-60 18.500,-55C14,-58 10,-60 5,-61Z',HL,0);L(c,'M3,-52.500C4,-56 6,-59 9,-61M-16,-47C-15,-51 -13,-54 -10,-56',HD,1.500);
  // 金额环
  S(c,'M-15.500,-45C-11,-50 -5,-51.500 .5,-52L4,-56L7.500,-52C13,-51.500 18,-49.500 21.500,-45.500L20.500,-42.500C16,-46.500 10,-48 4,-48C-3,-48 -10,-46.500 -14.800,-41.500Z',G,1.900);E(c,4,-51.300,1.900,2.300,'#58b8ff',1.100);L(c,'M-12,-46.500C-8,-48.700 -4,-49.600 0,-50',GL,1.200)}}
const arm=(c,no)=>{L(c,'M-12,0Q-6,5 0,1',K,11);L(c,'M-12,0Q-6,5 0,1',W,6.600);L(c,'M-11,1.500Q-6,5 -2,2.500',WD,1.800);if(!no)Art.greatsword(c);S(c,'M-5.500,-3.500C-5,-6 5,-6 5.500,-3.500L5,3.500C4,6 -4,6 -5,3.500Z',W,2.200);L(c,'M-2.500,-1.800L4,-1.800M-2.500,1.400L4,1.400',WX,1.300);L(c,'M-7,-3.500L-7,5',G,2.400)};
const reg=(id,w,o)=>{const a=Art.A[id]={fine:1,lay:1,glow:'#ffe9a0',hx:29,hy:-11,rest:.56,...o,b(c){Art.lw(.72);man(c);Art.lw(1)},w(c){Art.lw(.76);w(c);Art.lw(1)}};for(const k of['cape','hair','legB','legF','body','head'])a[k]=c=>{Art.lw(.72);man(c,k);Art.lw(1)}};
reg('baojian',arm);reg('baojian_n',()=>{});
// 没有手臂的身体：施法动作里手臂现画
reg('baojian_c',()=>{});for(const k of['b','cape','hair','legB','legF','body','head']){const f=Art.A.baojian_c[k];Art.A.baojian_c[k]=c=>{NA=1;f(c);NA=0}}
// 双手握剑的姿势：hx hy 握剑的位置，r 剑的角度，glow 剑光 0 到 1
Art.knightPose=(c,o)=>{const{hx,hy,r,glow=0,white}=o,up=hy<-44,limb=(sx,sy,bx,by)=>{const d=`M${sx},${sy}Q${bx},${by} ${hx},${hy}`;L(c,d,K,11.500);L(c,d,white?'#fff':W,7);if(!white)L(c,d,WD,1.600)};
 const arms=()=>{Art.lw(.76);if(up){limb(-13,-24,-44,-52);limb(16,-24,49,-52)}else{limb(-13,-23,-13+(hx+13)*.25-9,(hy-23)/2-3);limb(16,-23,16+(hx-16)*.25+8,(hy-23)/2-2)}},sw=()=>{c.save();c.translate(hx,hy);c.rotate(r);if(glow>.5){c.save();c.globalCompositeOperation='lighter';c.globalAlpha=glow;S(c,'M-25,-4L-27,-74L0,-114L27,-74L25,-4Z','#2c1c04',0);c.restore()}Art.greatsword(c,glow>.25);for(const y of[-1,6])S(c,`M-5.500,${y-3.500}C-5,${y-6} 5,${y-6} 5.500,${y-3.500}L5,${y+2.500}C4,${y+5} -4,${y+5} -5,${y+2.500}Z`,white?'#fff':W,2.200);c.restore()};
 if(up){arms();sw()}Art.draw(c,'baojian_c',0,white);if(!up){arms();sw()}Art.lw(1)};
// 圣光裁决的前摇：t 秒数，W 蓄力时长。先沉身抡剑，举过头顶引光，最后朝前劈下
const mix=(a,b,k)=>a+(b-a)*k,eo=k=>1-(1-k)**3;
Art.knightCast=(c,t,D,T,white)=>{let hx,hy,r,y=0,sq=1,ln=0,glow=0;const a=t-D;if(t<.16){const k=eo(t/.16);hx=mix(22,-17,k);hy=mix(-13,-15,k);r=mix(.56,-1.900,k);sq=1-.13*k;ln=-.1*k}
 else if(t<.34){const k=eo((t-.16)/.18);hx=mix(-17,3,k);hy=mix(-15,-80,k);r=mix(-1.900,0,k);sq=mix(.87,1.080,k);ln=-.1*(1-k);glow=k*.4;y=-7*k}
 else if(a<0){const k=(t-.34)/(D-.34);hx=3+Math.sin(T*47)*.8*k;hy=-80-2*k;r=Math.sin(T*53)*.018*k;y=-7-6*k;sq=1.080-.02*k;glow=.4+.6*k}
 else if(a<.1){const k=(a/.1)**2;hx=mix(3,26,k);hy=mix(-82,-16,k);r=mix(0,2,k);y=-13*(1-k);sq=1.080-.2*k;ln=.2*k;glow=1}
 else{const k=cl((a-.24)/.16);hx=mix(26,22,k);hy=mix(-16,-13,k);r=mix(2,.56,eo(k));sq=mix(.88,1,k);ln=.2*(1-k);glow=1-k}
 c.save();c.translate(0,y);c.scale(2-sq,sq);c.rotate(ln);Art.knightPose(c,{hx,hy,r,glow,white});c.restore();return y};
// 弯月剑光：外弧到内弧越来越薄；p 是扫过的进度，f 是淡出
Art.moon=(c,r,a0,a1,p,f)=>{const e=a0+(a1-a0)*p;c.lineCap='butt';for(const[q,w,col,al]of[[1,30,'#ffab2e',.55],[1.020,20,'#ffd973',.8],[1.050,9,'#fff',1]]){c.globalAlpha=al*f;c.fillStyle=col;c.beginPath();const n=16,P=[];for(let i=0;i<=n;i++){const k=i/n,g=a0+(e-a0)*k,t=w*Math.sin(Math.min(1,k*1.080)*Math.PI*.5+.02)*(k>.9?(1-k)*8+.2:1)*f;P.push([g,t]);c[i?'lineTo':'moveTo'](Math.cos(g)*r*q,Math.sin(g)*r*q)}for(let i=n;i>=0;i--){const[g,t]=P[i];c.lineTo(Math.cos(g)*(r*q-t),Math.sin(g)*(r*q-t))}c.closePath();c.fill()}c.globalAlpha=1};
// 沉默重击：t 秒数，D 砸中的时刻。后撤蓄剑、跃起举剑、双手劈下、撑剑收势
Art.knightChop=(c,t,D,white)=>{let hx,hy,r,x=0,y=0,sq=1,ln=0,glow=1;const p=t/D;
 if(p<.42){const k=eo(p/.42);hx=mix(22,-15,k);hy=mix(-13,-24,k);r=mix(.56,-1.250,k);x=-9*k;sq=1-.14*k;ln=-.17*k;glow=.4+.6*k}
 else if(p<.8){const k=eo((p-.42)/.38);hx=mix(-15,0,k);hy=mix(-24,-79,k);r=mix(-1.250,-.35,k);x=mix(-9,4,k);y=-24*k;sq=mix(.86,1.100,k);ln=mix(-.17,-.08,k)}
 else if(p<1){const k=((p-.8)/.2)**2;hx=mix(0,27,k);hy=mix(-79,-12,k);r=mix(-.35,2.050,k);x=mix(4,12,k);y=-24*(1-k);sq=mix(1.100,.84,k);ln=mix(-.08,.24,k)}
 else{const a=t-D,k=cl((a-.13)/.17);hx=mix(27,22,k);hy=mix(-12,-13,k);r=mix(2.050,.56,eo(k));x=12*(1-k);sq=mix(.84,1,Math.min(1,a/.14));ln=.24*(1-k);glow=1-k}
 c.save();c.translate(x,y);c.scale(2-sq,sq);c.rotate(ln);Art.knightPose(c,{hx,hy,r,glow,white});c.restore();return y};
// ---------- 圣光裁决的演出：天开法阵、巨剑探出、坠落、金光炸开 ----------
// o：X Y 落点，t 时间，T 落地时刻，z 剑的大小，big 主剑，lite 简化特效。lay：'u' 地面层，'o' 单位上面
const h1=i=>{const s=Math.sin(i*127.1+3.7)*43758.55;return s-Math.floor(s)},ell=(c,x,y,rx,ry,w,col)=>{c.lineWidth=w;c.strokeStyle=col;c.beginPath();c.ellipse(x,y,Math.max(0,rx),Math.max(0,ry),0,0,7);c.stroke()};
// 法阵：三圈环、十二枚符文、八角星
const seal=(c,x,y,r,k,a,al)=>{c.save();c.translate(x,y);c.globalAlpha=al;for(const[q,w,col]of[[1,9,'#ffb52e80'],[1,3.200,'#fff6d0'],[.8,2,'#ffe27a'],[.46,2.600,'#fff6d0']])ell(c,0,0,r*q,r*q*k,w,col);for(const o of[0,.393]){c.beginPath();for(let i=0;i<=8;i++){const e=a*(o?-1:1)+o+i*2.356;c[i?'lineTo':'moveTo'](Math.cos(e)*r*.8,Math.sin(e)*r*.8*k)}c.lineWidth=1.800;c.strokeStyle='#ffe99a';c.stroke()}for(let i=0;i<12;i++){const e=a+i*.5236,X=Math.cos(e)*r*.9,Y=Math.sin(e)*r*.9*k;S(c,`M${X},${Y-6}L${X+4},${Y}L${X},${Y+6}L${X-4},${Y}Z`,i%3?'#fff':'#ffd052',1.200)}c.restore()};
Art.verdict=(c,o,lay)=>{const{X,Y,t,T,z,big,lite}=o,a=t-T,p=cl(t/T),R=big?1:.62,H0=big?285:215;
 if(lay=='u'){
  if(a<0)seal(c,X,Y+4,(big?92:58)*(1.500-.5*cl(p*2)),.44,t*2.200,cl(p*3)*.9);
  else{const e=cl(a/1.100),o1=1-e*e;c.globalAlpha=o1*.8;const g=c.createRadialGradient(X,Y,4,X,Y,150*R);g.addColorStop(0,'#fff6c8');g.addColorStop(.35,'#ffc23a90');g.addColorStop(1,'#ffc23a00');c.save();c.translate(0,Y*.5);c.scale(1,.5);c.fillStyle=g;c.translate(0,0);c.beginPath();c.arc(X,Y,150*R,0,7);c.fill();c.restore();
   // 金色地裂
   c.globalAlpha=o1;const n=lite?7:13,gr=cl(a*7);for(let i=0;i<n;i++){const b=i/n*6.283+h1(i)*.35,l=(70+90*h1(i+20))*R*gr;let d=`M${X},${Y+3}`;for(let j=1;j<=4;j++){const f=l*j/4,q=b+(h1(i*7+j)-.5)*.5;d+=`L${X+Math.cos(q)*f},${Y+3+Math.sin(q)*f*.5}`}L(c,d,K,8*R*(1-e*.5));L(c,d,a<.45?'#fff3b0':'#ffb52e',3.600*R)}}
  return}
 // 光柱
 const w=(a<0?8+(big?34:18)*p*p:(big?92:52)*(1-cl(a/.55)*.8)),al=a<0?.25+.5*p:Math.max(0,1-a/.75);if(al>0){c.globalAlpha=al;const g=c.createLinearGradient(X-w,0,X+w,0);g.addColorStop(0,'#ffd86000');g.addColorStop(.3,'#ffe48a90');g.addColorStop(.5,'#fffdf0');g.addColorStop(.7,'#ffe48a90');g.addColorStop(1,'#ffd86000');c.fillStyle=g;c.fillRect(X-w,Y-900,w*2,906)}
 // 天上的法阵
 const sy=Y-H0,sa=a<0?cl(p*3.500):Math.max(0,1-a/.4);if(sa>0){c.globalAlpha=sa*.55;const g=c.createRadialGradient(X,sy,5,X,sy,150*R);g.addColorStop(0,'#fffbe0');g.addColorStop(.5,'#ffd05060');g.addColorStop(1,'#ffd05000');c.fillStyle=g;c.fillRect(X-150*R,sy-110,300*R,220);seal(c,X,sy,(a<0?118+10*Math.sin(t*9):118+a*160)*R,.3,-t*1.600,sa)}
 // 聚过去的光点
 if(a<0&&!lite)for(let i=0;i<(big?22:10);i++){const f=(t*1.500+h1(i))%1,x=X+(h1(i+9)-.5)*230*R*(1-f*.8);c.globalAlpha=f*(1-f)*3.500;S(c,`M${x},${Y+10-f*H0-9}l1.800,9l-1.800,9l-1.800,-9Z`,'#fff3b0',0)}
 // 剑
 const len=82*z,rest=Y+16-len;let y=null;if(a<0){const e=cl((p-.3)/.5),f=cl((p-.82)/.18),s=sy-len+e*(2-e)*62;y=s+(rest-s)*f*f*f;if(p>.3){if(f>0&&!lite)for(const k of[-1,-.4,.4,1]){c.globalAlpha=.7*f;L(c,`M${X+k*16*z},${y-30}L${X+k*13*z},${y-190}`,'#fff6c8',3.500)}c.globalAlpha=1;c.save();c.beginPath();c.rect(X-200,f>.02?-900:sy-2,400,f>.02?900+Y+6:Y-sy+8);c.clip();if(f>.02&&y+len<sy){}c.translate(X+(1-f)*Math.sin(t*46)*1.200*e,y);c.scale(z,-z);Art.lw(.9);Art.greatsword(c,1);Art.lw(1);c.restore()}}
 else if(a<1.150){const q=cl((a-.75)/.4);c.save();c.globalAlpha=1-q;c.beginPath();c.rect(X-200,-900,400,900+Y+7);c.clip();c.translate(X+Math.sin(a*70)*5*Math.max(0,1-a*5),rest);c.scale(z,-z);Art.lw(.9);Art.greatsword(c,1);Art.lw(1);c.restore();
  if(q>0||a>.25)for(let i=0;i<(lite?6:18);i++){const f=cl((a-.35-h1(i)*.35)/.55);if(f<=0||f>=1)continue;const x=X+(h1(i+40)-.5)*46*z*.6,yy=Y-h1(i+60)*len-f*60;c.globalAlpha=1-f;S(c,`M${x},${yy-6}L${x+2},${yy}L${x},${yy+6}L${x-2},${yy}Z`,'#fff3b0',0)}}
 if(a<0)return;
 // 落地：放射光、冲击波、碎石、十字强光
 if(a<.55&&!lite){c.save();c.translate(X,Y-8);const e=1-(1-cl(a/.55))**3;c.globalAlpha=(1-a/.55)*.75;for(let i=0;i<18;i++){const b=i*.349+h1(i)*.2,l=(120+190*h1(i+5))*R*(.35+.65*e),q=.05+.04*h1(i+3);S(c,`M0,0L${Math.cos(b-q)*l},${Math.sin(b-q)*l*.8}L${Math.cos(b+q)*l},${Math.sin(b+q)*l*.8}Z`,i%2?'#fff6cc':'#ffcf52',0)}c.restore()}
 for(const[d,r,w1,col]of[[0,230,16,'#fff3b0'],[.08,190,9,'#ffb52e'],[.18,150,5,'#fff']]){const f=cl((a-d)/.55);if(f>0&&f<1){c.globalAlpha=1-f;const e=1-(1-f)**2;ell(c,X,Y+2,r*R*e,r*R*e*.46,w1*(1-f)+1,col)}}
 if(a<.9)for(let i=0;i<(lite?6:big?18:9);i++){const b=h1(i+2)*6.283,v=(70+120*h1(i+8))*R,x=X+Math.cos(b)*v*a*1.500,yy=Y+Math.sin(b)*v*a*.6-(190+150*h1(i+4))*a+430*a*a,s=3+5*h1(i+6);c.save();c.globalAlpha=a>.65?(.9-a)*4:1;c.translate(x,yy);c.rotate(a*9+i);S(c,`M${-s},${-s*.7}L${s*.8},${-s}L${s},${s*.6}L${-s*.5},${s}Z`,i%3?'#8d7a78':'#ffd052',2);c.restore()}
 if(a<.28){const f=1-a/.28,l=210*R*f;c.globalAlpha=f;c.save();c.translate(X,Y-10);S(c,`M${-l*1.300},0L-10,-6L0,${-l}L10,-6L${l*1.300},0L10,6L0,${l*.5}L-10,6Z`,'#fff',0);c.restore()}};
// 两个技能按钮：大招是落下的圣剑，圣剑旋风是头像加剑光
Art.knightIcon=(cv,n)=>{if(n){Art.face(cv,'baojian');const c=cv.getContext('2d');c.save();c.translate(90,120);c.scale(1,.5);for(const[r,w,q]of[[74,20,'#ffb52e'],[74,11,'#ffe99a'],[78,4,'#fff']]){c.lineCap='round';c.lineWidth=w;c.strokeStyle=q;c.beginPath();c.arc(0,0,r,.1,2.9);c.stroke()}c.restore();return cv}
 cv.width=cv.height=180;const c=cv.getContext('2d'),g=c.createRadialGradient(90,110,10,90,90,110);g.addColorStop(0,'#fffbe0');g.addColorStop(.5,'#ffd860');g.addColorStop(1,'#2f62c9');c.fillStyle=g;c.fillRect(0,0,180,180);c.save();c.translate(90,22);c.scale(1.700,-1.700);Art.lw(.9);Art.greatsword(c,1);Art.lw(1);c.restore();return cv};
// 卡面：云海上的圣光柱，身后悬着“圣光裁决”的巨剑
Art.knightFig=c=>{c.save();const g=c.createLinearGradient(0,0,240,0);g.addColorStop(.22,'#fff3b000');g.addColorStop(.5,'#fff8d8f0');g.addColorStop(.78,'#fff3b000');c.fillStyle=g;c.fillRect(0,-4,240,300);
 for(const[x,w]of[[84,5],[156,5],[70,2],[170,2]]){c.globalAlpha=.7;c.fillStyle='#fffbe6';c.fillRect(x-w/2,-4,w,300)}c.globalAlpha=1;Art.lw(.85);c.translate(120,16);c.scale(2.350,-2.350);c.translate(0,14);c.translate(0,0);Art.greatsword(c,1);c.restore();
 Art.lw(.7);for(const[x,y,q]of[[34,296,1.200],[206,292,1.300],[120,318,1.500],[60,330,1.200],[186,332,1.200]]){c.save();c.translate(x,y);c.scale(q,q);S(c,'M-44,14C-46,0 -34,-6 -26,-2C-24,-16 -4,-18 2,-6C8,-16 26,-14 28,0C38,-4 46,4 44,14L44,40L-44,40Z','#fff',2.300);S(c,'M-40,16C-30,8 -20,14 -12,8C0,16 14,6 24,12C32,8 38,12 41,16L41,38L-40,38Z','#cfe0fa',0);c.restore()}
 Art.lw(.68);c.save();c.translate(100,314);c.scale(2.450,2.450);man(c);c.save();c.translate(30,-10);c.rotate(.4);arm(c);c.restore();c.restore();
 for(const[x,y,q]of[[36,70,1],[204,54,1.200],[214,150,.8],[26,170,.9],[56,24,.7]]){c.save();c.translate(x,y);c.scale(q,q);S(c,'M0,-10L2.200,-2.200L10,0L2.200,2.200L0,10L-2.200,2.200L-10,0L-2.200,-2.200Z','#fff6c0',1.300);c.restore()}Art.lw(1)};
})();
