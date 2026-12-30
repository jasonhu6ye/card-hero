/* ---------- 英雄卡原画：背景、光效、半身像分层绘制，粗描边卡通风 ---------- */
(()=>{const{S,E,L,kit:{W,T,P}}=Art,w=240,h=336;
const rnd=n=>{let s=n*7919+17;return(a=0,b=1)=>{s=s*16807%2147483647;return a+s/2147483647*(b-a)}};
const Gr=(c,x0,y0,x1,y1,...st)=>{const g=c.createLinearGradient(x0,y0,x1,y1);st.forEach((q,i)=>g.addColorStop(i/(st.length-1),q));return g};
// 背景：q=[天顶,天边,远景,近景,点缀]
const cloud=(c,x,y,k,f)=>{c.save();c.translate(x,y);c.scale(k,k);S(c,'M-34,8C-44,-6 -26,-16 -18,-10C-14,-26 12,-26 14,-10C26,-18 42,-4 32,8Z',f,3);c.restore()};
const tree=(c,x,y,k,f)=>{L(c,`M${x},${y}L${x},${y-40*k}`,INK,12*k);L(c,`M${x},${y}L${x},${y-40*k}`,'#6b4428',6*k);E(c,x,y-56*k,28*k,30*k,f);E(c,x-8*k,y-64*k,10*k,9*k,'#ffffff30',0)};
const house=(c,x,y,k,f,q)=>{c.save();c.translate(x,y);c.scale(k,k);S(c,'M-24,0L-24,-30L24,-30L24,0Z',f);S(c,'M-36,-26C-22,-34 -18,-42 -16,-50L16,-50C18,-42 22,-34 36,-26Z',q[4]);S(c,'M-7,0L-7,-18L7,-18L7,0Z','#ffe9a0',2);c.restore()};
const BG={
peak(c,q,r){for(const[x,y,k]of[[40,190,1.2],[196,176,1.35],[120,210,1]])S(c,`M${x-90*k},300L${x-20*k},${y-60*k}L${x},${y-88*k}L${x+24*k},${y-52*k}L${x+90*k},300Z`,q[2]),S(c,`M${x-20*k},${y-60*k}L${x},${y-88*k}L${x+24*k},${y-52*k}L${x+8*k},${y-60*k}L${x-4*k},${y-48*k}Z`,'#ffffffb0',2);cloud(c,40,60,.9,'#ffffff50');cloud(c,206,96,.8,'#ffffff40')},
wood(c,q,r){for(let i=0;i<6;i++)tree(c,i*48+r(-8,8),262+r(-8,12),1.7+r(0,.4),i%2?q[2]:q[4]);for(let i=0;i<9;i++)S(c,`M${i*28},310C${i*28-6},290 ${i*28-14},284 ${i*28-18},276C${i*28-4},280 ${i*28+4},288 ${i*28+6},310Z`,q[3],2)},
night(c,q,r){if(!q[5]){E(c,172,74,46,46,'#fff3c4');E(c,158,64,8,7,'#e8d79a',0);E(c,186,88,10,9,'#e8d79a',0)};for(let i=0;i<20;i++)E(c,r(0,w),r(0,170),1.6,1.6,'#fff',0);for(let i=0;i<5;i++)S(c,`M${i*56-20},300L${i*56-20},${r(200,232)}L${i*56+8},${r(176,200)}L${i*56+36},${r(200,232)}L${i*56+36},300Z`,q[2])},
fest(c,q,r){for(const x of[20,218])S(c,`M${x-10},300L${x-10},40L${x+10},40L${x+10},300Z`,q[2]);S(c,'M-10,46C60,20 180,20 250,46L250,20L-10,20Z',q[4]);for(const[x,y]of[[44,84],[92,64],[152,64],[198,84]])L(c,`M${x},34L${x},${y-14}`,INK,2),E(c,x,y,13,15,'#ff5a3c'),L(c,`M${x-7},${y-13}L${x+7},${y-13}M${x-7},${y+13}L${x+7},${y+13}`,'#ffcf3f',4),E(c,x,y,5,12,'#ffb03a',0)},
shop(c,q,r){for(const[x,y,k,n]of[[42,92,40,10],[200,70,50,12],[212,190,30,8]]){c.save();c.translate(x,y);for(let i=0;i<n;i++){c.rotate(6.283/n);S(c,`M-6,${-k-8}L6,${-k-8}L8,${-k+4}L-8,${-k+4}Z`,q[2],2.4)}E(c,0,0,k,k,q[2]);E(c,0,0,k*.45,k*.45,q[1]);c.restore()}for(let i=0;i<3;i++)L(c,`M0,${240+i*22}L240,${240+i*22}`,INK,2)},
sky(c,q,r){for(const[x,y,k]of[[36,70,1.2],[204,50,1],[190,150,1.3],[24,170,1.2],[70,250,1.7],[200,254,1.8]])cloud(c,x,y,k,y>200?'#ffffff':'#ffffffb0')},
star(c,q,r){for(let i=0;i<34;i++)E(c,r(0,w),r(0,h),r(1,2.4),r(1,2.4),'#fff',0);E(c,120,122,96,96,'',1.5);const pt=[];for(let i=0;i<9;i++){const a=i*.698;pt.push([120+Math.cos(a)*r(84,108),122+Math.sin(a)*r(84,108)])}L(c,'M'+pt.map(p=>p.join()).join('L'),q[4],2);for(const p of pt)S(c,star(...p,7),q[4],1.8);E(c,30,250,26,26,q[2]);L(c,'M-8,262C20,276 60,250 70,236',q[4],4)},
temple(c,q,r){for(const x of[14,226])S(c,`M${x-14},300L${x-14},60L${x+14},60L${x+14},300Z`,q[2]);S(c,'M-20,64C40,54 60,30 70,8L170,8C180,30 200,54 260,64L260,76L-20,76Z',q[4]);L(c,'M30,50C60,40 74,20 80,10M210,50C180,40 166,20 160,10','#00000040',3);for(const x of[48,192])E(c,x,96,8,10,'#ffcf3f'),L(c,`M${x},76L${x},86`,INK,2.4)},
bamboo(c,q,r){for(let i=0;i<9;i++){const x=i*30+r(-6,6),b=r(8,12);S(c,`M${x-b/2},310L${x-b/2},-6L${x+b/2},-6L${x+b/2},310Z`,i%2?q[2]:q[4],2.4);for(let y=30+r(0,30);y<300;y+=54)L(c,`M${x-b/2-1},${y}L${x+b/2+1},${y}`,INK,2.6),S(c,`M${x+4},${y}C${x+14},${y-14} ${x+26},${y-10} ${x+30},${y-2}C${x+20},${y} ${x+12},${y+4} ${x+4},${y}Z`,q[3],1.8)}},
sea(c,q,r){for(let i=0;i<5;i++){const y=170+i*30;let d=`M-10,340L-10,${y}`;for(let x=-10;x<250;x+=40)d+=`C${x+8},${y-20} ${x+26},${y-22} ${x+30},${y-6}C${x+32},${y-2} ${x+36},${y} ${x+40},${y}`;S(c,d+'L260,340Z',i%2?q[2]:q[3],2.8)}cloud(c,46,60,1,'#ffffff80');E(c,190,66,24,24,'#fff6d0')},
war(c,q,r){S(c,'M-10,300L-10,214C50,190 80,220 130,204C180,190 210,214 250,200L250,300Z',q[2]);for(const[x,y,k]of[[30,220,1],[78,212,.8],[204,214,1.1]]){L(c,`M${x},${y}L${x},${y-86*k}`,INK,6);L(c,`M${x},${y}L${x},${y-86*k}`,'#9b6a3c',2.6);S(c,`M${x},${y-86*k}C${x+14},${y-94*k} ${x+22},${y-78*k} ${x+38},${y-84*k}L${x+36},${y-58*k}C${x+20},${y-52*k} ${x+12},${y-66*k} ${x},${y-58*k}Z`,q[4])}cloud(c,190,60,1,'#ffffff60');cloud(c,60,40,.7,'#ffffff50')},
town(c,q,r){for(const[x,y,k]of[[30,240,1.3],[210,236,1.4],[120,216,1.2],[70,262,1.2],[180,268,1.2]])house(c,x,y,k,q[2],q);cloud(c,54,58,.9,'#ffffff70');cloud(c,196,84,.8,'#ffffff60')},
cave(c,q,r){for(let i=0;i<8;i++){const x=i*34;S(c,`M${x-18},-4L${x+r(-4,4)},${r(30,76)}L${x+20},-4Z`,q[2],2.6)}for(const[x,y,k,f]of[[26,246,1.4,'#6fe0ff'],[214,238,1.7,'#c78bff'],[62,272,1,'#8effb0'],[186,276,1.1,'#ffd84a']])S(c,`M${x-14*k},${y}L${x-10*k},${y-30*k}L${x},${y-46*k}L${x+12*k},${y-28*k}L${x+14*k},${y}Z`,f),L(c,`M${x-2*k},${y-6*k}L${x},${y-40*k}`,'#ffffffb0',2.4);S(c,'M-10,300L-10,256C60,236 180,240 250,252L250,300Z',q[3])},
snow(c,q,r){S(c,'M-10,300L-10,200C40,170 90,196 130,184C180,168 220,190 250,180L250,300Z','#fff');for(const[x,y,k]of[[24,216,1.3],[210,206,1.5],[60,236,1],[176,240,1.1]])for(let j=0;j<3;j++)S(c,`M${x-(24-j*5)*k},${y-j*18*k}L${x},${y-(34+j*18)*k}L${x+(24-j*5)*k},${y-j*18*k}Z`,j==2?'#fff':q[2],2.6);for(let i=0;i<22;i++)E(c,r(0,w),r(0,h),r(1.5,3.4),r(1.5,3.4),'#fff',0)},
garden(c,q,r){E(c,186,72,30,30,'#fff3b0');S(c,'M-10,300L-10,214C60,184 170,204 250,186L250,300Z',q[2]);for(let i=0;i<13;i++){const x=r(4,236),y=r(214,296);L(c,`M${x},${y+16}L${x},${y}`,q[3],3);for(let j=0;j<5;j++)E(c,x+Math.cos(j*1.257)*5,y+Math.sin(j*1.257)*5,4,4,i%2?q[4]:'#fff',1.4);E(c,x,y,2.8,2.8,'#ffcf3f',0)}cloud(c,56,62,1,'#ffffffa0')},
kitchen(c,q,r){for(let y=0;y<220;y+=30)for(let x=y%60?-24:0;x<w;x+=48)S(c,`M${x+2},${y+2}L${x+46},${y+2}L${x+46},${y+28}L${x+2},${y+28}Z`,(x+y)%3?q[2]:q[1],1.4);L(c,'M0,60L240,60',INK,8);L(c,'M0,60L240,60','#8a5a2b',4);for(const[x,f]of[[24,'#e2432f'],[58,'#8fd63f'],[190,'#ffcf3f'],[218,'#e2432f']])L(c,`M${x},60L${x},78`,INK,2.4),S(c,`M${x-5},78C${x-14},92 ${x-6},112 ${x+8},116C${x+12},104 ${x+10},86 ${x+5},78Z`,f,2.6);S(c,'M-10,300L-10,226L250,226L250,300Z',q[3])},
gate(c,q,r){S(c,'M-10,300L-10,110L20,110L20,90L56,90L56,110L92,110L92,90L148,90L148,110L184,110L184,90L220,90L220,110L250,110L250,300Z',q[2]);for(let y=132;y<290;y+=24)L(c,`M0,${y}L240,${y}`,'#00000038',2.4);for(let i=0;i<24;i++){const x=r(0,w),y=120+24*Math.floor(r(0,7));L(c,`M${x},${y-10}L${x},${y+12}`,'#00000038',2.4)}S(c,'M66,300L66,190C66,130 174,130 174,190L174,300Z',q[4]);cloud(c,190,46,.9,'#ffffff80')},
candy(c,q,r){S(c,'M-10,300L-10,220C40,190 90,226 130,206C180,184 220,214 250,200L250,300Z',q[2]);for(const[x,y,k,f]of[[28,200,1.4,'#ff7ab0'],[212,190,1.6,'#7fd8ff'],[70,240,1,'#ffd84a'],[180,250,1,'#a5f0b0']]){L(c,`M${x},${y+50}L${x},${y}`,INK,7);L(c,`M${x},${y+50}L${x},${y}`,'#fff',3.4);E(c,x,y-14*k,18*k,18*k,f);L(c,`M${x},${y-14*k}C${x+10*k},${y-22*k} ${x+10*k},${y}  ${x-4*k},${y-4*k}C${x-18*k},${y-10*k} ${x-10*k},${y-30*k} ${x+4*k},${y-28*k}`,'#fff',3)}cloud(c,60,56,1,'#fff');cloud(c,190,84,.9,'#ffe4f2')}};
const star=(x,y,k)=>{let d='';for(let i=0;i<10;i++){const a=i*.628-1.57,q=i%2?k*.45:k;d+=(i?'L':'M')+(x+Math.cos(a)*q)+','+(y+Math.sin(a)*q)}return d+'Z'};
// 飘在身前身后的小物件
const BIT={
soul:(c,f)=>{S(c,'M-8,7C-12,-3 -2,-7 2,-15C9,-7 12,0 8,7C4,12 -4,12 -8,7Z',f,2);E(c,-2.6,3,1.7,2.4,INK,0);E(c,3.4,3,1.7,2.4,INK,0)},
tooth:(c,f)=>{S(c,'M-6,-7C-2,-10 3,-10 7,-7C7,1 4,8 0,13C-4,8 -7,1 -6,-7Z',f,2);L(c,'M-2,-5L-1,3','#fff',1.6)},
link:(c,f)=>{for(const[x,k]of[[-6,1],[4,.5]]){c.lineWidth=7;c.strokeStyle=INK;c.beginPath();c.ellipse(x,0,7,5*k,0,0,7);c.stroke();c.lineWidth=3;c.strokeStyle=f;c.stroke()}},
gear:(c,f)=>{let d='';for(let i=0;i<32;i++){const a=i*.19635,q=i%4<2?10:7.6;d+=(i?'L':'M')+Math.cos(a)*q+','+Math.sin(a)*q}S(c,d+'Z',f,2);E(c,0,0,3.200,3.200,'#7a4a2a',1.600)},
qi:(c,f)=>{E(c,0,0,9,9,f,2);L(c,'M4,-3C0,-7 -6,-3 -4,2C-2,6 4,5 5,1','#aab6cc',2)},
shell:(c,f)=>{S(c,'M-5,-11L5,-11L5,5L-5,5Z',f,2);S(c,'M-6,4L6,4L6,10L-6,10Z','#ffcf3f',2);L(c,'M-2,-8L-2,1','#ffffff90',1.6)},
bolt:(c,f)=>S(c,'M3,-12L-7,2L-1,2L-4,13L8,-3L2,-3L6,-12Z',f,2),petal:(c,f)=>S(c,'M0,-9C9,-7 8,5 0,9C-7,4 -7,-6 0,-9Z',f,1.8),leaf:(c,f)=>{S(c,'M-10,0C-5,-9 5,-9 11,0C5,8 -5,8 -10,0Z',f,1.8);L(c,'M-7,0L7,0',INK,1.2)},
feather:(c,f)=>{S(c,'M-12,3C-6,-8 6,-9 13,-3C6,7 -4,8 -12,3Z',f,1.8);L(c,'M-14,4L8,-2','#ffffff70',1.4)},bomb:(c,f)=>{E(c,0,2,8,8,f,2);L(c,'M3,-6C5,-12 9,-11 10,-13','#efe6d2',2);E(c,10,-13,3,3,'#ffcf3f',0);E(c,-3,-1,2,2,'#fff',0)},
fire:(c,f)=>{S(c,'M-7,8C-12,-4 0,-6 1,-15C9,-6 10,2 7,8C3,12 -4,12 -7,8Z',f,2);S(c,'M-3,8C-4,1 1,0 1,-5C5,0 5,5 3,8Z','#ffe066',0)},star:(c,f)=>S(c,star(0,0,10),f,2),spark:(c,f)=>S(c,'M0,-11C1,-3 3,-1 11,0C3,1 1,3 0,11C-1,3 -3,1 -11,0C-3,-1 -1,-3 0,-11Z',f,1.6),
drop:(c,f)=>{S(c,'M0,-11C8,0 8,9 0,9C-8,9 -8,0 0,-11Z',f,2);E(c,-2,3,2,2.6,'#fff',0)},bubble:(c,f)=>{E(c,0,0,8,8,f+'b0',2);E(c,-3,-3,2.2,2.2,'#fff',0)},coin:(c,f)=>{E(c,0,0,9,9,'#ffcf3f',2.4);E(c,0,0,4.4,4.4,'#e8a82a',1.6)},rock:(c,f)=>S(c,'M-9,3L-6,-7L3,-9L10,-2L7,7L-4,8Z',f,2),
arrow:(c,f)=>{L(c,'M-13,0L8,0',INK,5);L(c,'M-13,0L8,0','#c98a3f',2);S(c,'M7,-5L16,0L7,5Z','#fff',1.6);S(c,'M-17,-4L-9,0L-17,4Z',f,1.4)},snow:(c,f)=>{for(let k=0;k<3;k++){c.rotate(1.047);L(c,'M-9,0L9,0',INK,4.4);L(c,'M-9,0L9,0',f,2.2)}},
heart:(c,f)=>S(c,'M0,9C-14,-1 -8,-12 0,-5C8,-12 14,-1 0,9Z',f,2),paper:(c,f)=>{S(c,'M-10,-7L10,-7L10,7L-10,7Z','#fff6e0',2);L(c,'M-10,-7L0,2L10,-7',INK,1.6)},fish:(c,f)=>{S(c,'M-6,0C0,-9 10,-6 13,0C10,6 0,9 -6,0L-14,-6L-14,6Z',f,2);E(c,8,-1,1.6,1.6,INK,0)},
wood:(c,f)=>{S(c,'M-10,-3L10,-3L10,3L-10,3Z',f,2)},pow:(c,f)=>{let d='';for(let i=0;i<16;i++){const a=i*.3927,q=i%2?6:12;d+=(i?'L':'M')+Math.cos(a)*q+','+Math.sin(a)*q}S(c,d+'Z',f,2)},puff:(c,f)=>E(c,0,0,12,9,f+'c0',2),candy:(c,f)=>{S(c,'M-7,0L-15,-6L-15,6ZM7,0L15,-6L15,6Z','#fff',1.8);E(c,0,0,7.5,7,f,2)},chili:(c,f)=>S(c,'M-9,-5C-2,-8 8,-2 11,8C0,8 -8,3 -9,-5L-13,-9Z',f,2)};
// 人物背后的大图案
const AURA={
rays(c,f){for(let i=0;i<18;i+=1){const a=i*.349;S(c,`M120,128L${120+Math.cos(a)*300},${128+Math.sin(a)*300}L${120+Math.cos(a+.15)*300},${128+Math.sin(a+.15)*300}Z`,f+'48',0)}},
ring(c,f){E(c,120,130,92,92,'',9);c.lineWidth=5;c.strokeStyle=f;c.beginPath();c.arc(120,130,92,0,7);c.stroke();for(let i=0;i<8;i++){const a=i*.785;E(c,120+Math.cos(a)*92,130+Math.sin(a)*92,7,7,f)}},
slash(c,f){S(c,'M6,262C-10,120 90,26 236,30C130,50 50,140 6,262Z',f,3.4);S(c,'M14,226C16,130 94,56 190,42C114,68 44,140 14,226Z','#ffffffb0',0)},
claws(c,f){for(const x of[0,46,92])S(c,`M${30+x},280C${36+x},180 ${84+x},80 ${128+x},30C${110+x},110 ${70+x},210 ${30+x},280Z`,f,3)},
wave(c,f){S(c,'M-10,300C-20,150 60,60 180,56C240,58 236,120 190,116C210,96 180,84 150,96C80,120 70,200 90,300Z',f,4);L(c,'M10,280C8,170 70,84 172,72M34,290C32,190 80,110 150,92','#ffffffc0',4);for(const[x,y]of[[196,60],[220,84],[214,116],[160,52]])E(c,x,y,8,8,'#fff',2.4)},
sun(c,f){E(c,120,120,88,88,f,4);E(c,120,120,72,72,'#ffffff40',0)},
wing(c,f){for(const k of[-1,1])for(let i=0;i<5;i++){const a=-.95+i*.38;c.save();c.translate(120+k*26,176);c.scale(k,1);c.rotate(a);S(c,'M0,-8C40,-22 86,-16 112,0C84,12 40,12 0,8Z',f,3);c.restore()}},
flash(c,f){for(const[x,y,k,m]of[[26,-6,1.7,1],[206,-10,1.9,-1]]){c.save();c.translate(x,y);c.scale(k*m,k);S(c,'M6,0L-10,52L6,48L-8,104L28,36L12,40L26,0Z',f,3);c.restore()}},
echo(c,f){for(const r of[62,88,116])c.lineWidth=11,c.strokeStyle=f+'70',c.beginPath(),c.arc(120,130,r,0,7),c.stroke()},
smoke(c,f){for(const[x,y,k]of[[20,250,34],[62,276,30],[214,240,40],[176,278,32],[14,190,24],[226,180,26],[204,130,16],[34,140,15]])E(c,x,y,k,k*.86,f,3),E(c,x-k*.3,y-k*.3,k*.3,k*.25,'#ffffff60',0)}};
// 每名英雄：[场景,五色,背后图案,图案色,飘物,飘物色,姿势,瞳色,表情]
const C={
langren:['night',['#141a3a','#5a6fb8','#26305c','#1a2246','#3a4680'],'sun','#e4eaff','spark','#dfeaff','up','#f0b020','cold'],
langren_w:['night',['#1a0f2a','#a83a4a','#321a3a','#220f26','#5a2a4a'],'claws','#ff6a5a','spark','#ffb0a0','up','#ffd020','roar'],
kuangtu:['war',['#4a1a34','#ff9a4a','#8f3f34','#5f2830','#2b1a24'],'rays','#ffd070','shell','#e2432f','up','#d8701a','grin'],
faming:['shop',['#2f3f6a','#ff9e5a','#6a5a8a','#3a2f58','#ffcf3f'],'rays','#ffd890','gear','#ffcf3f','up','#2f8f7a','grin'],
jiushen:['sky',['#3a3f9a','#f2a0b8','#ffffff','#dfe6ff','#ffcf3f'],'rays','#ffe9b0','qi','#ffffff','cast','#2f9ad0','grin'],
huonan:['cave',['#2a0c14','#ff7a2a','#6a2630','#38141e','#ff9a3a'],'sun','#ffb23a','fire','#ff8a1f','up','#ffd23a','grin'],
bojue:['night',['#1a0612','#8e1638','#2a0f22','#1b0a18','#ff5470',1],'smoke','#5a1230','bat','#2a1a36','up','#c4173a','cold'],
mengyan:['night',['#0e0a26','#4a3fa8','#1f1a48','#151035','#7ff5e6'],'smoke','#7a6af0','soul','#7ff5e6','up','#7ff5e6','cold'],
chongzi:['cave',['#160b30','#8a44c8','#33205a','#1f1238','#ff5ac0'],'smoke','#b45aff','tooth','#fff3dc','up','#d8ff5a','roar'],
zhenyu:['gate',['#1b1230','#7a4fb0','#3d3656','#241c3a','#58306e'],'rays','#b98aff','link','#c3ccda','up','#6a3fa0','cold'],
fushen:['sky',['#2f5fb8','#ffe6a0','#fff6da','#ffe9b0','#ffcf3f'],'sun','#ffe27a','spark','#fff3b0','up','#2f8fe8','smile'],
hanjiang:['peak',['#3a1220','#f0703a','#7a2f38','#4a1c28','#e2432f'],'slash','#ffb04a','fire','#ff8a1f','up','#c0301a','roar'],
shuangzhang:['snow',['#5f8fc4','#e8f6ff','#7fa8cf','#5a86b4','#ffffff'],'rays','#dff6ff','snow','#ffffff','up','#3f86c0','cold'],
chixiao:['war',['#7a2a1a','#ffc06a','#a8542f','#7a3a26','#d8322a'],'sun','#ffd890','spark','#ffe0a0','up','#a8501a','roar'],
jinghua:['night',['#2a1f52','#a890e8','#4a3a86','#352a66','#e2536a'],'ring','#d9c8ff','petal','#ffc0d8','low','#8a5ad8','smile'],
lingyu:['sky',['#3f78c0','#d8f0ff','#7fb0e0','#4f88c4','#fff'],'wing','#ffffff','arrow','#ffd35a','up','#3f6fb0','cold'],
liunian:['star',['#1f2350','#7a6ac0','#3f3f86','#2a2a62','#ffcf3f'],'ring','#ffd976','spark','#ffdf8a','cast','#ffc84a','calm'],
danqing:['town',['#6aa8a0','#f7f0d8','#8fb8a8','#6a948a','#d8483a'],'smoke','#ffffff','paper','#fff','up','#2f7f7a','smile'],
hongyue:['peak',['#2a3566','#8d7fd0','#4d5590','#3a3f70','#e2432f'],'flash','#ffe066','bolt','#ffe066','up','#d8902a','roar'],
qinghe:['wood',['#8fe0c0','#eaffd8','#5fae5a','#3f8a4a','#7ccf5f'],'sun','#fff6c0','leaf','#b5ee7a','cast','#3f9a4a','smile'],
wuying:['night',['#1c1838','#6a4fa0','#2a2350','#1c1838','#4a3a80'],'wing','#2b2445','feather','#4a3d70','low','#c04ae0','cold'],
hongxiao:['fest',['#5a1730','#e2604a','#8f2a3a','#6a1c30','#3a1020'],'slash','#ff7a6a','petal','#ffc0c8','up','#b8342a','smile'],
modou:['shop',['#5a4632','#c9995a','#8a6a48','#5a4632','#4fb0a0'],'rays','#ffe9a0','bomb','#4a4458','low','#2f9a8a','grin'],
chengyuan:['sky',['#2f62b0','#a8dcff','#6fa8e0','#3f7fc0','#fff'],'slash','#9fe6ff','snow','#e9fbff','up','#2f7fd8','cold'],
guanwei:['star',['#17123f','#5b3fa8','#3f2f86','#241c5c','#ffcf3f'],'ring','#ffcf3f','star','#ffe066','cast','#8b5fe0','smile'],
kongji:['temple',['#e8953a','#ffe6a0','#b8541f','#8a3a1a','#a3271f'],'rays','#fff6c0','spark','#fff0b0','cast','#a0601a','calm'],
xiaochuan:['war',['#3f6fa8','#cfe6f5','#7f93a8','#56657a','#3f86d2'],'claws','#ffffff','spark','#ffffff','low','#3f86d2','roar'],
cangyin:['sea',['#2f86b8','#bff3ea','#3fa8c0','#2f86a8','#8ff0e0'],'wave','#5fd0e0','bubble','#c9fff4','cast','#1f9a9a','smile'],
luokan:['war',['#7a4a3a','#f5c07a','#a87850','#8a5a3a','#2f5f9a'],'rays','#fff0c0','rock','#c9a070','up','#3f6fb0','roar'],
liuqi:['bamboo',['#5fae9a','#e6f7d0','#5f9a5a','#3f7a4a','#8fc070'],'sun','#fffbe0','arrow','#2f9a8a','low','#2f7a6a','cold'],
tongxu:['shop',['#3a1c18','#c2482a','#5f3228','#3a1c18','#ff8a1f'],'rays','#ffb03a','fire','#ff7a1f','up','#d85a1a','grin'],
lanpopo:['cave',['#24301f','#6a8a3a','#3a4a2a','#2a3820','#8fd63f'],'smoke','#8fc04a','bubble','#b5ee5a','cast','#5a8a2a','smile'],
jinmandou:['town',['#d9733a','#ffe0a0','#e8b070','#c98a4a','#8a3fa8'],'rays','#ffffff','coin','#ffcf3f','low','#8a3fa8','grin'],
huiren:['night',['#231a2b','#8f3a48','#30222e','#1f1720','#4a2a38'],'slash','#cfd6dd','spark','#ff8a8a','up','#c0303a','cold'],
xiaoman:['sky',['#4fb8ea','#e0f8ff','#8fd8f5','#5fc0e8','#fff'],'echo','#ffffff','petal','#ffe066','up','#3f8fd0','smile'],
laopan:['peak',['#8a9ab0','#f0e2c4','#9a9284','#756e62','#8b857a'],'rays','#fff6dc','rock','#b5aea1','low','#7a5a3a','calm'],
azhuo:['peak',['#6f8fc0','#eef4fa','#8fa6c8','#6a82a8','#3f4a66'],'slash','#ffffff','petal','#dfe6ee','up','#3f5fa0','cold'],
aying:['town',['#1f2450','#6a5aa0','#3f3f70','#2a2a55','#4a3a6a'],'sun','#ffc85a','spark','#ffe9a0','cast','#d98a1a','smile'],
tuoke:['snow',['#7fb0e0','#eef8ff','#5f8fb8','#4a7aa0','#fff'],'claws','#d8eefc','snow','#ffffff','up','#3f6fb0','grin'],
pixiaoli:['peak',['#2f2a6a','#7f6fd8','#4a4296','#352f75','#ffe066'],'flash','#fff06a','bolt','#ffe066','up','#e0a81a','grin'],
amu:['war',['#6fb0d8','#e8f5d0','#8fb868','#6f9a50','#e2432f'],'rays','#ffffff','star','#ffcf3f','up','#6a8a3a','grin'],
xiaodeng:['star',['#2a3a8a','#8f7fe0','#4f5fc0','#3a489a','#ffcf3f'],'echo','#ffb86a','fire','#ff8a1f','cast','#3f5fd0','smile'],
laochai:['wood',['#c98a4a','#ffe6b0','#8a7a3a','#6a5a2a','#b8863a'],'sun','#fff0c0','leaf','#e8a03a','low','#7a5a2a','calm'],
doudou:['garden',['#8fe0d0','#f5ffe0','#8fd890','#5fae6a','#ff9ac0'],'sun','#ffffff','heart','#ff8aa8','cast','#7a4a2a','smile'],
dashao:['kitchen',['#e8a860','#ffe6b8','#f0c080','#a8643a','#e2432f'],'smoke','#fff6e0','chili','#e2432f','up','#8a4a2a','grin'],
laobang:['town',['#1f2a48','#5a6fa0','#38456a','#26304e','#3a4a78'],'echo','#ffcf3f','spark','#ffe9a0','low','#5a6a8a','calm'],
shitou:['cave',['#4a3a30','#a8784a','#6a5240','#4a3a30','#ffcf3f'],'rays','#ffd890','rock','#a89070','up','#8a5a2a','grin'],
aling:['sky',['#5fc0a8','#eafff0','#a0e0d0','#6fc8b0','#fff'],'wing','#ffffff','paper','#fff','low','#c9742b','smile'],
aou:['shop',['#4f6a3a','#d8d890','#7a8a50','#56683a','#a8743a'],'ring','#e8c08a','wood','#d8b070','cast','#4c8a3a','grin'],
laowang:['sea',['#e88a5a','#ffe6b0','#5fa8b8','#3f88a0','#fff'],'sun','#fff0b0','fish','#6fd0ff','up','#4f6a7a','calm'],
shigan:['temple',['#7a9ab8','#f0f0e0','#a8643a','#7a4a2f','#4a5a6a'],'rays','#ffb0a0','pow','#ffcf3f','low','#4a3a2a','roar'],
aheng:['garden',['#a890d8','#ffe8f5','#9fc890','#6f9a6a','#d0a8f0'],'smoke','#d8c0f0','petal','#e0c0ff','cast','#8a5ab8','smile'],
dazhuang:['gate',['#6fa8d0','#f0f5d8','#b0a08a','#8a7c68','#6b4428'],'rays','#ffffff','rock','#b0a08a','low','#6a5a3a','roar'],
xiaotang:['candy',['#ffa8d0','#fff0f8','#ffc8e0','#ff9ac8','#ff7ab0'],'sun','#ffffff','candy','#ff5a8a','cast','#d84a8a','smile']};
const parts=id=>{const x={};for(const q of P[id][8].split(' ')){const[a,b]=q.split(':');if(a)x[a]=b||1}return x};
function head(c,id){const[hat,hc,hg,skin]=P[id],iris=C[id][7],mood=C[id][8],x=parts(id);
 E(c,-12,-24,3.4,4,skin,2.4);S(c,'M-12.4,-28C-12.4,-41 14.6,-41 14.6,-28C14.6,-20 9,-14.4 3,-14.2C-5,-14.4 -12.4,-20 -12.4,-28Z',skin,2.6);S(c,'M-12,-26C-12,-19 -5,-14.6 3,-14.6C-3,-16.6 -8,-20 -9,-27Z','#8a3a2a22',0);
 if(x.beard){S(c,'M-10.6,-24C-8,-19 -2,-18.6 1,-19.6C5,-20.6 10,-19 13.6,-24.6C15,-12 7,-3 3,-3C-3,-4 -11,-11 -10.6,-24Z',x.beard,2.6);L(c,'M-5,-15C-4,-11 -2,-9 0,-7M3,-15L3,-7M9,-15C9,-12 7,-9 6,-8','#ffffff38',1.5)}
 for(const k of[-1,1]){const ex=4+k*5.6,ey=-26.6;if(x.old||mood=='calm')L(c,`M${ex-3},${ey}C${ex-1.4},${ey+(x.old?-2.4:2.4)} ${ex+1.4},${ey+(x.old?-2.4:2.4)} ${ex+3},${ey}`,INK,2);
  else{const eh=x.soft?4.7:mood=='cold'?2.9:3.7;c.save();c.beginPath();c.ellipse(ex,ey,3.5,eh,0,0,7);c.fillStyle='#fff';c.fill();c.clip();E(c,ex+.5,ey+.4,2.6,eh*.86,iris,0);E(c,ex+.5,ey-.4,1.4,eh*.5,INK,0);E(c,ex+.5,ey+eh*.55,1.6,1.1,'#ffffff70',0);c.restore();L(c,`M${ex-3.8},${ey-eh*.45}C${ex-2},${ey-eh-1} ${ex+2},${ey-eh-1} ${ex+3.8},${ey-eh*.45}`,INK,2.2);E(c,ex-.6,ey-eh*.4,1.1,1.3,'#fff',0);if(x.soft)L(c,`M${ex+k*3.4},${ey-eh*.5}L${ex+k*5},${ey-eh*.95}`,INK,1.5)}
  const m=mood=='roar'||mood=='cold'?1:mood=='grin'?.3:-.4;L(c,`M${ex-3},${-32.6+k*m*-1.1-(mood=='smile'?1.2:0)}L${ex+3},${-32.6+k*m*1.1-(mood=='smile'?1.2:0)}`,x.old?'#e8e8ee':INK,x.brow?3.2:2);E(c,4+k*8.6,-22,2.6,1.5,x.soft?'#ff7a7a80':'#d8583a38',0)}
 L(c,'M4.4,-23.4L5.4,-22.4','#8a4a3a',1.3);
 if(x.mask){S(c,'M-12,-24L14.6,-24C14,-18 8,-14 3,-14C-4,-14.4 -10,-18 -12,-24Z',x.mask,2);L(c,'M-6,-20L0,-18M12,-20L7,-18','#ffffff30',1.2)}
 else{if(mood=='roar'){S(c,'M-.4,-20.4C2,-21.4 7,-21.4 9,-20.4C9,-16.4 6.4,-15.2 4.2,-15.2C2,-15.2 0,-16.4 -.4,-20.4Z','#7a1f24',1.6);L(c,'M1,-19.8L7.6,-19.8','#fff',1.5)}else if(mood=='grin'){S(c,'M-.6,-20.6C2,-19.6 7,-19.6 9,-20.8C8.4,-16.8 6,-16 4.2,-16C2,-16 0,-17 -.6,-20.6Z','#fff',1.6)}else if(mood=='smile'){S(c,'M1.4,-20C3.4,-19.4 5.4,-19.4 7.2,-20C6.8,-17.4 5.4,-16.8 4.3,-16.8C3,-16.8 1.8,-17.6 1.4,-20Z','#c0424a',1.3)}else L(c,'M1.6,-18.6L7,-18.8',INK,1.7);
  if(x.stache)S(c,'M4,-22C-1,-24 -6,-20 -9,-17C-3,-16.4 1,-17.6 4,-20C7,-17.6 12,-16.4 17,-17C14,-20.6 9,-24 4,-22Z',x.stache,1.8)}
 if(x.patch){L(c,'M-12,-30L13,-24.500',INK,2.4);S(c,'M-6.500,-30.500L2.400,-29C3,-24.500 .5,-21.500 -2.200,-21.500C-5.400,-22 -7,-26 -6.500,-30.500Z','#2b2228',2);L(c,'M-4,-28L-1,-27.400','#ffffff50',1.4)}
 if(x.immortal)S(c,'M4,-36C5.500,-34 5.500,-33 4,-31C2.500,-33 2.500,-34 4,-36Z','#e2432f',0);if(x.stub)S(c,'M1,-15.500L7,-15.500L4.400,-8.500Z',P[id][1],1.8);if(x.blush){for(const k of[-1,1]){E(c,4+k*8.4,-21.4,3.2,2.1,'#ff4a3a70',0);L(c,`M${2.6+k*8.4},-20.600L${3.8+k*8.4},-22.400M${4.600+k*8.4},-20.600L${5.800+k*8.4},-22.400`,'#d83a30',.9)}E(c,5,-23,1.900,1.500,'#ff4a3a90',0)}
 if(x.scar)L(c,'M9.4,-24.4L13,-19.4','#b8543a',1.7);if(x.glasses)for(const k of[-1,1])E(c,4+k*5.6,-26.6,5,5,'#bff3ff40',1.8),L(c,`M${2+k*5.6},-28L${4+k*5.6},-30`,'#fff',1.3);
 T[hat](c,hc||skin,hg);
 if(/short|long|bun|twin|top|fin|horn|band|hood|candy/.test(hat)){L(c,'M-10,-33C-9,-38 -6,-41 -2,-42.6M-11.4,-28C-11.4,-31 -11,-33 -10,-35M8,-40C10.4,-38.6 12,-36 12.6,-33','#1d142055',1.2)}
 c.globalAlpha=.4;if(hat=='bald')E(c,6,-35,4,1.8,'#fff',0);else if(hat!='chef')L(c,'M-9,-37C-6,-42 -1,-43.6 4,-43','#fff',2);c.globalAlpha=1;
 if(x.goggles)for(const k of[-1,1])E(c,4+k*5,-37,4.6,4.6,'#8ff0e0',2.2),E(c,2.6+k*5,-38.4,1.4,1.4,'#fff',0);
 if(x.light)E(c,3,-41,4.6,4.6,'#fff6c0',2.2);
 if(x.feather)S(c,'M-6,-44C-14,-52 -14,-60 -8,-64C-3,-58 -2,-50 -4,-43Z',id=='aling'?'#fff':'#6a5a9e',2.2);
 if(x.flower){for(let i=0;i<5;i++)E(c,-9+Math.cos(i*1.257)*4,-40+Math.sin(i*1.257)*4,2.9,2.9,'#fff',1.1);E(c,-9,-40,2.3,2.3,'#ffcf3f',0)}
 }
const setup=id=>{const sh=P[id][6],big=sh=='b';return{b:big?17:sh=='r'?12.5:12,big}};
// 后臂：普通垂手；cast 抬手托着法术；up 叉腰
function backArm(c,id,pose,b,col,skin,tr){const h=pose=='cast'?[-b-9,-20]:pose=='up'?[-b-6,-8]:pose=='low'?[-b-7,-5]:[-b-3.6,-7.4],e=pose=='cast'?[-b-7,-10]:[-b-6,-14];L(c,`M${-b+3},-17Q${e[0]},${e[1]} ${h[0]},${h[1]}`,INK,9.5);L(c,`M${-b+3},-17Q${e[0]},${e[1]} ${h[0]},${h[1]}`,col,5.8);if(pose)E(c,(e[0]+h[0]*2)/3+.6,(e[1]+h[1]*2)/3+.6,3.7,3.3,tr,2);E(c,h[0],h[1],pose?4:3.5,pose?3.8:3.2,skin,2.2)}
// 英雄全身：战斗模型和原画共用，大头小身，头直接坐在身体上
// 仙人的背后：光环、垂到腰后的长发、绕身飘带；脚下祥云画在最前面
function immortalBack(c){c.lineWidth=5.500;c.strokeStyle=INK;c.beginPath();c.arc(0,-34,27,0,7);c.stroke();c.lineWidth=2.400;c.strokeStyle='#ffe07a';c.stroke();for(let i=0;i<8;i++){const a=i*.785+.39;E(c,Math.cos(a)*27,-34+Math.sin(a)*27,2.300,2.300,'#fff3b8',1.500)}
 const d='M-10,-17C-34,-26 -40,-6 -30,-2C-22,1 -20,-8 -27,-10';L(c,d,INK,8.500);L(c,d,'#8fe6ee',4.600);const e='M12,-17C30,-30 38,-16 33,-9C30,-3 36,2 42,-3';L(c,e,INK,8.500);L(c,e,'#8fe6ee',4.600);
 S(c,'M-11,-36C-24,-28 -20,-16 -27,-5C-24,-6 -22,-5 -20,-3C-18,-6 -15,-7 -12,-3L14,-4C16,-7 18,-6 21,-3C22,-8 25,-8 27,-8C20,-16 23,-28 14,-36Z','#eba92e',3);L(c,'M-17,-22C-17,-15 -19,-11 -21,-8M18,-22C18,-16 19,-13 21,-10','#c98420',1.700)}
function gadgetPack(c){const g=(x,y,r,f)=>{let d='';for(let i=0;i<32;i++){const a=i*.19635,q=i%4<2?r:r*.78;d+=(i?'L':'M')+(x+Math.cos(a)*q)+','+(y+Math.sin(a)*q)}S(c,d+'Z',f,2.400);E(c,x,y,r*.34,r*.34,'#7a4a2a',2)};L(c,'M-20,-22C-30,-34 -32,-44 -27,-54',INK,7);L(c,'M-20,-22C-30,-34 -32,-44 -27,-54','#aab4c2',3.400);E(c,-27,-57,5,5,'#ff5a3c',2.400);E(c,-28.500,-58.500,1.500,1.500,'#fff',0);g(20,-14,11,'#ffcf3f');S(c,'M-25,-2L-27,-25C-26,-31 -13,-31 -12,-25L-10,-2Z','#59809a',3);L(c,'M-25,-9L-11,-9M-26,-20L-12,-20','#ffcf3f',2.800);g(-24,-6,7.500,'#e8a82a')}
function immortalFront(c){S(c,'M-27,4C-33,1 -29,-6 -23,-4C-21,-9 -13,-8 -12,-4C-8,-8 0,-7 1,-3C5,-7 13,-7 14,-3C20,-7 28,-3 25,2C24,6 18,6 15,5C8,8 -14,8 -27,4Z','#fff',2.600);L(c,'M-23,0C-20,-3 -16,-1 -17,1M4,1C7,-2 11,0 10,2','#9fd8ea',1.800)}
function whole(c,id,pose){const[hat,,hg,skin,co,tr,sh]=P[id],x=parts(id),{b,big}=setup(id);if(x.immortal)immortalBack(c);if(x.pack)gadgetPack(c);if(x.cape){S(c,'M-10,-22C-24,-15 -23,-4 -28,1C-22,3 -17,-1 -12,2C-6,-1 2,2 8,0L12,-22Z',x.cape,3);L(c,'M-13,-16C-18,-10 -18,-4 -20,-1M-6,-14L-9,-1','#00000038',2)}
  const leg=sh=='a'?'#5b6478':'#5a463c';if(sh!='r')for(const k of[-6,7]){S(c,`M${k-4},-9L${k+4},-9L${k+4},-2L${k-4},-2Z`,leg,2.6);S(c,`M${k-5},0L${k-5},-5L${k+4},-5C${k+9},-4 ${k+9},0 ${k+7},0Z`,sh=='a'?tr:'#7a4a2f',2.6);L(c,`M${k-3},-3.6L${k+3},-3.6`,'#ffffff50',1.2)}
  else for(const k of[-5,6])E(c,k,-1,5,3,'#4a3a34',2.4);
  backArm(c,id,pose,b,sh=='a'?tr:co,skin,tr);
  if(sh=='r'){S(c,`M-10,-21C-12,-12 -15,-6 -16,-1C-6,2 8,2 17,-1C16,-6 13,-12 11,-21Z`,co);L(c,'M-14.6,-3.4C-5,-.6 7,-.6 15.4,-3.4',tr,2.6);L(c,'M-6,-9L-8,-3M7,-9L9,-3','#00000030',1.8);S(c,'M-7,-21L1,-12L9,-21L5,-22L1,-17L-3,-22Z',tr,2);S(c,'M-11.6,-11L12.6,-11L13.4,-8L-12.6,-8Z',tr,2.2);L(c,'M1,-8L1,-2',tr,2.4)}
  else{S(c,`M${-b},-7C${-b-2},-22 ${b+2},-22 ${b+1},-7C6,-4 -5,-4 ${-b},-7Z`,co);if(sh=='t'){S(c,'M-9,-20L6,-8L10,-10L-4,-21Z',tr,2);S(c,`M${-b},-8L${b+1},-8L${b+3},-3L1,-6L${-b-2},-3Z`,co,2.4)}else if(sh=='a'){S(c,'M-8,-20L9,-20L10,-12L1,-7L-8,-12Z',tr,2.4);S(c,'M1,-18L4,-14.6L1,-11L-2,-14.6Z','#ffcf3f',1.8)}else{S(c,'M-10,-21C-7,-15 8,-15 12,-21L14,-18C9,-11 -8,-11 -13,-18Z',tr,2.2);for(const k of[-8,1,10])S(c,`M${k-4.6},-7L${k+4.6},-7L${k+3.6},-1.6L${k},0L${k-3.6},-1.6Z`,k==1?tr:co,2)}S(c,`M${-b+.4},-10.4L${b+.6},-10.4L${b+.8},-7L${-b},-7Z`,'#6b4428',2.2)}
  E(c,1,sh=='r'?-9.5:-8.6,2.9,2.7,'#ffcf3f',2);if(x.stars)for(const[p,q]of[[-8,-6],[8,-6],[-2,-4]])E(c,p,q,1.3,1.3,'#ffe9a0',0);if(x.beads)for(let i=0;i<7;i++)E(c,-9+i*3.3,-19+Math.sin(i/6*3.14)*6,2,2,'#6b2f1f',1.2);
  if(sh=='a'||hat=='helm'||hat=='warlord')for(const k of[-1,1])S(c,`M${k*(b-5)},-20C${k*(b-1)},-26 ${k*(b+7)},-23 ${k*(b+6)},-15C${k*(b+2)},-13 ${k*(b-2)},-14 ${k*(b-5)},-20Z`,sh=='a'?tr:'#8d95a3',2.4),L(c,`M${k*(b+1)},-21L${k*(b+4)},-18`,'#ffffffa0',1.6);
  if(x.bando){L(c,'M-9,-19L10,-9',INK,7);L(c,'M-9,-19L10,-9','#6b4428',4.4);for(const k of[0,1,2,3])E(c,-6.5+k*4.6,-17.6+k*2.4,1.7,2.3,k%2?'#ffcf3f':'#e2432f',1.2)}if(x.scarf)S(c,'M-11,-19C-5,-15 8,-15 13,-20L11,-13L3,-5L-6,-12Z','#e2432f',2.2),L(c,'M-3,-13L2,-10L7,-14','#ff9a8a',1.4);
    c.save();c.translate(0,-3.5);c.scale(1.04,1.04);if(pose)c.rotate(pose=='up'?.05:-.03);head(c,id);c.restore();if(x.immortal)immortalFront(c)}
function figure(c,id){if(id=='bojue'){c.save();Art.lw(.7);const g=c.createRadialGradient(120,128,60,120,128,125);g.addColorStop(0,'#ff5a6ecc');g.addColorStop(1,'#ff5a6e00');c.fillStyle=g;c.fillRect(0,0,240,340);E(c,120,132,88,88,'#ff6b78',3);E(c,113,125,77,77,'#ff8d92',0);for(const[x,y,r]of[[66,106,9],[98,66,6],[166,82,8]])E(c,x,y,r,r*.85,'#f4606f',0);S(c,'M-6,346L-6,304C40,290 200,290 246,304L246,346Z','#2a0b22',2.500);L(c,'M20,306C70,299 170,299 220,306','#7a1c44',2);c.restore();E(c,118,315,56,8,'#120612aa',0);Art.lw(.68);c.save();c.translate(114,312);c.scale(2.42,2.42);count(c,1);c.save();c.translate(28,-14);c.rotate(.2);W.bloodrapier(c);countArm(c,1);c.restore();c.restore();for(const[x,y,k,r]of[[36,38,.85,-.2],[204,32,.75,.25],[132,70,.5,.1]])batShape(c,x,y,k,r);return}if(id=='fushen'){c.save();c.translate(104,306);c.scale(3.05,3.05);c.rotate(-.03);axegod(c,1,0,c=>{c.save();c.translate(27,-17);c.rotate(.3);W.greataxe(c);c.restore()});c.save();c.translate(27,-22);c.rotate(.3);godAxe(c,1);c.restore();return c.restore()}if(id=='huonan'){c.save();c.translate(94,300);c.scale(3.35,3.35);c.rotate(-.03);blaze(c,1);c.save();c.translate(21,-18);c.scale(1.1,1.1);palmFire(c);c.restore();return c.restore()}if(id=='mengyan'){c.save();c.translate(112,296);c.scale(3.4,3.4);c.rotate(-.04);wraith(c,1);c.save();c.translate(23,-20);c.rotate(.12);c.scale(1.05,1.05);scythe(c);c.restore();return c.restore()}if(id=='chongzi'){c.save();c.translate(108,300);c.scale(3.35,3.35);worm(c,1);c.save();c.translate(20,-17);c.rotate(-.25);c.scale(1.15,1.15);hookArm(c);c.restore();return c.restore()}if(id=='langren_w'){c.save();c.translate(104,306);c.scale(3.5,3.5);c.rotate(-.06);beast(c,1);c.save();c.translate(26,-13);c.rotate(.85);c.scale(1.2,1.2);claw(c);c.restore();return c.restore()}const[,,,skin,co,tr,sh,wp]=P[id],[,,,,,bc,pose]=C[id],{b,big}=setup(id),col=sh=='a'?tr:co;
 c.save();c.translate((pose=='up'?98:pose=='low'?98:112)-(big?6:0),304);c.scale(big?3.35:3.6,big?3.35:3.6);c.rotate(pose=='up'?-.05:pose=='low'?.05:0);whole(c,id,pose);
 if(pose=='cast'){const X=-b-9,Y=-31,g=c.createRadialGradient(X,Y,1,X,Y,10);g.addColorStop(0,'#fff');g.addColorStop(.4,bc.slice(0,7)+'c0');g.addColorStop(1,bc.slice(0,7)+'00');c.fillStyle=g;c.fillRect(X-10,Y-10,20,20);c.save();c.translate(X,Y);c.scale(.5,.5);BIT[C[id][4]](c,bc);c.restore()}
 const H=wp=='jug'?[b+10,-7]:wp=='gun'?[b+9,-17]:/dao|greataxe/.test(wp)?[b+11,-20]:pose=='up'?[b+8,-24]:pose=='low'?[b+4,-10]:[b+5,-12],q=pose=='up'?[b+11,-13]:[b+5,-16],rot=wp=='jug'?.3:wp=='gun'?-.7:/dao|greataxe/.test(wp)?.36:wp=='moon'?.42:pose=='up'?.12:pose=='low'?.3:.14;
 c.save();c.translate(...H);c.rotate(rot);wp=='jug'?c.scale(.86,.86):c.scale(.92,.92);W[wp](c);c.restore();
 const a=`M${b-3},-16Q${q[0]},${q[1]} ${H[0]},${H[1]}`;L(c,a,INK,10);L(c,a,col,6.2);L(c,`M${b-2},-17Q${q[0]-1},${q[1]-1} ${H[0]-1},${H[1]+2}`,'#ffffff40',1.5);E(c,(q[0]+H[0]*2)/3,(q[1]+H[1]*2)/3,3.9,3.5,tr,2);
 c.translate(...H);c.rotate(rot);S(c,'M-5,-4C-5,-6.6 5,-6.6 5,-3.4L5,2.4C4.6,5.4 -4.4,5.4 -5,2.4Z',skin,2.2);L(c,'M-1,-2.4L4,-2.4M-1,.6L4,.6',INK,1.1);c.restore()}
// 战斗模型
// 狼形态：独立骨架，直立巨狼
const FUR='#6a7898',FUR2='#8f9dbd',LT='#dbe3f0';
function beast(c,pose){S(c,'M-13,-11C-30,-6 -37,-20 -31,-33C-27,-26 -21,-24 -12,-21Z',FUR);S(c,'M-31,-33C-33,-26 -31,-20 -27,-17C-26,-23 -28,-28 -31,-33Z',LT,1.6);
 for(const k of[-9,9]){S(c,`M${k-8},-15C${k-11},-7 ${k-6},-4 ${k-5},0L${k+9},0C${k+10},-4 ${k+4},-5 ${k+7},-13Z`,FUR);for(const j of[0,4,8])S(c,`M${k+j-2},-1.4L${k+j},2.6L${k+j+2},-1.4Z`,'#fff',1.2)}
 const lh=pose?[-25,-33]:[-21,-10],m=pose?[-29,-22]:[-26,-20];L(c,`M-13,-28Q${m[0]},${m[1]} ${lh[0]},${lh[1]}`,INK,15);L(c,`M-13,-28Q${m[0]},${m[1]} ${lh[0]},${lh[1]}`,FUR,10.4);E(c,lh[0],lh[1],6.4,6,FUR2,2.6);for(const j of[-4,0,4]){const s=pose?-1:1;S(c,`M${lh[0]+j-1.8},${lh[1]+s*4}L${lh[0]+j-1},${lh[1]+s*12}L${lh[0]+j+2.2},${lh[1]+s*4}Z`,'#fff',1.4)}
 S(c,'M-18,-14C-23,-38 23,-40 19,-14C14,-5 -13,-5 -18,-14Z',FUR);S(c,'M-9,-12C-12,-28 13,-30 11,-12C6,-7 -5,-7 -9,-12Z',LT,1.8);L(c,'M-5,-20L-1,-17L3,-20M-4,-14L0,-11L5,-14','#9fabc6',2);
 S(c,'M-15,-13L17,-13L15,-4L10,-8L6,-2L1,-7L-4,-2L-8,-8L-13,-4Z','#3a4258',2.4);S(c,'M-15,-15L17,-15L17,-11L-15,-11Z','#6b4428',2);E(c,1,-13,3,2.8,'#ffcf3f',1.8);
 S(c,'M-19,-30L-25,-38L-17,-39L-17,-48L-8,-43L0,-49L8,-43L17,-47L17,-38L24,-35L17,-29L10,-24L4,-28L-2,-22L-8,-28L-14,-23Z',FUR2,2.8);
 c.save();c.translate(1,-6);for(const k of[-1,1]){S(c,`M${k*13+1},-44L${k*17+2},-66L${k*3+2},-51Z`,FUR);S(c,`M${k*11+1},-48L${k*14.6+2},-59L${k*6+2},-51Z`,'#e8a0a8',0)}
 S(c,'M-16,-36C-19,-55 21,-57 20,-37L25,-31L18,-29C12,-23 -7,-23 -11,-28L-20,-28Z',FUR);S(c,'M0,-38C4,-43 19,-43 27,-35C30,-31 27,-26 20,-25C12,-22 2,-23 -1,-29Z',LT,2.4);
 S(c,'M4,-29C11,-27 20,-28 26,-31C25,-20 9,-17 4,-29Z','#7a1f24',2);S(c,'M7,-28.400L9.600,-23L11.800,-28.400ZM14,-28.600L16.400,-23.400L18.600,-29ZM21,-29.600L23,-25.400L24.600,-30.600Z','#fff',1);S(c,'M10,-20.400C13,-23 17,-22.600 19,-21.400C16,-18.600 13,-18.600 10,-20.400Z','#ff8a90',0);
 E(c,27,-35,3.4,2.700,INK,0);E(c,26.200,-36,1,.7,'#fff',0);for(const x of[-3,9]){S(c,`M${x-5},-44L${x+4.600},-40.500L${x+3},-36.500C${x},-35.500 ${x-3.600},-38 ${x-5},-44Z`,'#ffd020',2);E(c,x+1.200,-39.300,1.200,1.900,INK,0)}L(c,'M-9,-47.500L2,-42.500M14,-47L7.500,-42.500',INK,3);L(c,'M-3,-53L0,-49M5,-54L5,-50','#a9b6d2',2);L(c,'M10,-44L15,-37','#b8543a',1.800);c.restore()}
const claw=c=>{L(c,'M-13,-6Q-6,3 0,0',INK,15);L(c,'M-13,-6Q-6,3 0,0',FUR,10.400);E(c,1,0,7,6.600,FUR2,2.600);for(const j of[-5,0,5])S(c,`M${j-1},-4L${j+4},-16L${j+5},-3Z`,'#fff',1.600)};
// 大虫子：圆滚滚的虚空幼虫，一张大嘴
const VO='#6a46ad',VD='#46307c',VL='#c9a2ee';
function worm(c,big){S(c,'M-50,-20C-60,-22 -62,-33 -54,-40C-54,-32 -50,-30 -45,-27Z','#ff5ac0',2.4);for(const[x,y,r]of[[-47,-18,7],[-39,-11,9.5],[-28,-10,11.5]]){E(c,x,y,r,r,VD,2.8);E(c,x-r*.2,y-r*.45,r*.55,r*.3,'#8f6fd0',0);E(c,x+r*.1,y+r*.62,r*.55,r*.26,VL,0)}
 for(const[x,y,a]of[[-25,-20,-1.2],[-24,-35,-.9]]){c.save();c.translate(x,y);c.rotate(a);S(c,'M-6,3L0,-14L6,3Z','#ff5ac0',2.4);c.restore()}
 S(c,'M-22,0C-32,-14 -24,-36 -4,-38C16,-38 27,-20 21,0C8,3 -12,3 -22,0Z',VO);S(c,'M-21,-2C-29,-14 -22,-34 -8,-37C-16,-26 -16,-10 -8,1C-14,1 -19,0 -21,-2Z',VD,0);
 S(c,'M0,1C-6,-12 -2,-28 10,-31C21,-25 24,-10 20,0C14,2 6,2 0,1Z',VL,2.2);L(c,'M-2,-8C5,-5 15,-5 22,-8M-2,-16C5,-13 15,-13 21,-16','#8f66c4',2);
 for(const x of[-17,-7,14])S(c,`M${x-5},-3C${x-5},-7 ${x+5},-7 ${x+5},-3L${x+3},3L${x},-1L${x-3},3Z`,'#ff5ac0',2);
 c.save();c.translate(0,big?-3:-1);for(const[x,a,k]of[[-15,-.75,1],[-3,-.2,1.25],[11,.25,1]]){c.save();c.translate(x,-57);c.rotate(a);c.scale(k,k);S(c,'M-5,4C-5,-6 -1,-11 3,-15C3,-7 6,-2 5,4Z','#ff5ac0',2.4);L(c,'M-1,1L1,-7','#ffc0ea',1.4);c.restore()}
 S(c,'M-24,-38C-27,-58 -8,-64 5,-62C22,-61 31,-50 29,-38C27,-24 12,-19 -2,-21C-14,-22 -23,-28 -24,-38Z',VO);S(c,'M-23,-38C-25,-52 -16,-59 -7,-61C-16,-50 -17,-34 -6,-22C-16,-24 -22,-30 -23,-38Z',VD,0);L(c,'M-12,-57C-4,-61 6,-61 14,-58','#a98be0',2.6);
 S(c,'M-9,-40C-2,-47 24,-48 30,-41C32,-25 14,-17 3,-21C-5,-24 -9,-32 -9,-40Z','#3a0d2c',2.6);S(c,'M0,-24C3,-32 16,-33 21,-26C15,-20 6,-20 0,-24Z','#ff7aa8',1.8);L(c,'M9,-29L11,-23','#c43f70',1.4);
 for(const[x,y,h]of[[-5,-41.500,7],[3,-43.500,9],[11,-44.500,9],[19,-44,9],[26,-42.500,7]])S(c,`M${x-3.6},${y}L${x},${y+h}L${x+3.6},${y-.4}Z`,'#fff6e4',1.6);for(const[x,y]of[[-3,-29],[4,-23],[20,-23.500],[26,-29]])S(c,`M${x-3},${y+1.500}L${x+.6},${y-6}L${x+3.4},${y+.6}Z`,'#fff6e4',1.6);
 for(const[x,y,r]of[[1,-51.500,5.200],[14,-52.500,5.200],[-9.500,-48,2.800],[23.500,-50,2.800]]){E(c,x,y,r,r*1.05,'#d8ff5a',2);E(c,x+r*.22,y+.3,r*.26,r*.72,INK,0);E(c,x-r*.3,y-r*.4,r*.24,r*.24,'#fff',0)}L(c,'M-6,-59L5,-55.500M21,-60L10.500,-56',INK,3);c.restore()}
const hookArm=c=>{L(c,'M-9,-2Q0,4 6,-3',INK,11);L(c,'M-9,-2Q0,4 6,-3',VO,6.800);S(c,'M2,-7C14,-12 22,-6 25,8C18,2 12,1 4,2Z','#ff5ac0',2.600);L(c,'M8,-6C13,-7 17,-4 20,0','#ffc0ea',1.500);E(c,4,-3,4.600,4.600,VL,2.200)};
Art.A.chongzi={fine:1,glow:GRADE.S.l,hx:18,hy:-16,rest:-.2,b(c){Art.lw(.8);worm(c);Art.lw(1)},w(c){Art.lw(.85);hookArm(c);Art.lw(1)}};
// 梦魇：没有脚的幽魂，破面具，雾做的斗篷
const GD='#2a2454',GL='#4d4296',GC='#7ff5e6';
function wraith(c,big){S(c,'M-13,-20C-24,-16 -30,-5 -46,-9C-42,-2 -36,1 -30,0C-33,5 -26,7 -19,3C-17,9 -8,9 -5,3C-1,9 7,8 9,2C15,4 20,-3 19,-9L16,-22Z',GD);L(c,'M-30,-5C-24,-6 -20,-10 -17,-15M-14,2C-12,-3 -11,-8 -11,-12M4,3C4,-2 5,-8 4,-12',GL,2.4);
 c.globalAlpha=.8;S(c,'M-48,-17C-52,-23 -46,-26 -45,-32C-40,-27 -38,-22 -41,-18C-43,-15 -46,-15 -48,-17Z',GC,2);c.globalAlpha=1;
 L(c,'M-13,-17Q-25,-18 -26,-9',INK,10);L(c,'M-13,-17Q-25,-18 -26,-9',GL,5.8);for(const[x,y]of[[-31,-1],[-26.500,1.500],[-22,0]])S(c,`M${x+3},-9L${x-1},${y+2}L${x+6.500},-7.500Z`,'#dfe4ff',1.6);
 S(c,'M-20,-11C-26,-30 25,-32 21,-11C15,-13 13,-6 8,-8C4,-3 -2,-4 -5,-8C-10,-4 -14,-7 -20,-11Z',GL);S(c,'M-6,-24L2,-12L11,-24Z',GD,2);E(c,2.500,-17,3.600,3.600,GC,2);E(c,2.500,-17,1.200,2.600,INK,0);
 c.save();c.translate(0,big?-1:1);S(c,'M-23,-25C-31,-46 -22,-63 -1,-65C-7,-73 -18,-76 -28,-71C-20,-86 8,-85 17,-66C29,-58 32,-40 25,-26C15,-18 -12,-17 -23,-25Z',GD);S(c,'M-20,-30C-26,-48 -16,-60 0,-62C-10,-52 -14,-38 -11,-22C-15,-23 -18,-25 -20,-30Z',GL,0);L(c,'M-1,-65C6,-66 12,-64 16,-61','#8f82d8',2.4);
 S(c,'M-11,-43C-10,-58 23,-60 25,-43C25,-31 16,-22 7,-21C-3,-22 -11,-32 -11,-43Z','#0f0a22',2.4);
 S(c,'M-8,-44C-6,-55 8,-57 14,-55L11,-49L15,-45L11,-40L14,-34L9,-23C1,-24 -8,-33 -8,-44Z','#eef0ff',2.4);S(c,'M-7,-42C-6,-33 1,-26 8,-24.500L9,-28C2,-30 -4,-35 -7,-42Z','#b9bfe6',0);
 S(c,'M-5,-46L7,-42C7,-37 1,-35.500 -2,-38C-4,-40 -5,-43 -5,-46Z',INK,0);E(c,2,-40.500,2.300,2.300,GC,0);E(c,2.600,-41.200,.9,.9,'#fff',0);S(c,'M14,-41.500L24,-46.500C24,-41 21,-37 17,-37C15,-38 14,-39.500 14,-41.500Z',GC,0);E(c,19,-41.500,1.200,2.600,'#fff',0);
 L(c,'M-1,-31L9,-29.500M1,-33L.4,-29.500M4.500,-32.500L4,-28.800M8,-32L7.600,-28',INK,1.600);L(c,'M13,-31C16,-31 19,-32 21,-34',GC,1.800);L(c,'M3,-55L5,-50L2,-47','#7a80b0',1.600);L(c,'M-7,-50.500L4,-46.500',INK,2.400);c.restore()}
const scythe=c=>{L(c,'M-3,24C-5,6 3,-14 0,-40',INK,7.500);L(c,'M-3,24C-5,6 3,-14 0,-40','#7a6ad0',3.800);S(c,'M-5,-37C3,-58 25,-58 34,-31C24,-42 11,-41 4,-29Z','#e8ecff',2.600);L(c,'M31,-34C22,-42 11,-40 5,-31',GC,2.600);S(c,'M-3,-32C-12,-33 -18,-40 -19,-48C-13,-44 -7,-43 -2,-41Z','#cfd6ff',2.200);E(c,0,-36,4.400,4.400,GD,2.200);E(c,0,-36,1.800,1.800,GC,0);L(c,'M-9,-3Q-5,1 -1,1',INK,9);L(c,'M-9,-3Q-5,1 -1,1',GL,5.200);S(c,'M-5,-4C-5,-6.600 5,-6.600 5,-3.400L5,2.400C4.600,5.400 -4.400,5.400 -5,2.400Z','#dfe4ff',2.200);L(c,'M-1,-2.400L4,-2.400M-1,.6L4,.6',INK,1.100)};
Art.A.mengyan={fine:1,glow:GRADE.S.l,hx:20,hy:-15,rest:.3,b(c){Art.lw(.8);wraith(c);Art.lw(1)},w(c){Art.lw(.85);scythe(c);Art.lw(1)}};
// 火男：火山石做的小个子，头顶一团火，肚子是一座黄铜小火炉
const CH='#7a7f9a',CD='#565a74',F1='#ff4f1f',F2='#ff9a2a',F3='#ffe27a';
const ball=(c,x,y,k)=>{c.save();c.translate(x,y);c.scale(k,k);S(c,'M-9,2C-12,-8 -5,-10 -5,-18C2,-15 3,-12 4,-9C7,-11 7,-13 7,-15C13,-6 12,9 0,10C-5,10 -8,7 -9,2Z',F1,2.4/k*Math.min(1,k));S(c,'M-5,3C-6,-4 -1,-6 0,-11C5,-6 8,0 5,5C2,8 -4,7 -5,3Z',F2,0);S(c,'M-2,4C-3,0 0,-2 1,-5C4,-1 4,3 2,5C1,6 -1,6 -2,4Z',F3,0);c.restore()};
function blaze(c,big){for(const k of[-8,9]){S(c,`M${k-4.4},-10L${k+4.4},-10L${k+4.4},-3L${k-4.4},-3Z`,CD,2.6);S(c,`M${k-5.4},0L${k-5.4},-6L${k+4},-6C${k+8},-4.6 ${k+8},0 ${k+6},0Z`,'#8a4a2c',2.6);L(c,`M${k-3},-4L${k+3.6},-4`,'#ffb03a',1.6)}c.save();c.translate(0,-4);
 L(c,'M-12,-17Q-24,-14 -26,-25',INK,10);L(c,'M-12,-17Q-24,-14 -26,-25',CH,5.8);ball(c,-27,-38,big?1.05:.95);E(c,-26,-26,4.6,4.2,CH,2.4);S(c,'M-29,-22L-21,-20L-22,-16L-29,-18Z','#d9982f',2);
 S(c,'M-16,-6C-20,-25 21,-25 18,-6C12,-1 -10,-1 -16,-6Z',CH);L(c,'M-13,-14L-10,-11L-12,-8M15,-15L13,-12L15,-9','#ff7a2a',1.6);
 E(c,2,-10,9.4,8.2,'#d9982f',2.6);E(c,2,-10,6.4,5.4,'#7a1f14',1.8);S(c,'M-3,-7C-4,-11 0,-11 0,-14.500C3,-13 4,-12 4.500,-13C8,-10 7,-6 2,-5.400C-1,-5.400 -2.500,-6 -3,-7Z',F2,0);S(c,'M0,-6.600C0,-9 2,-9 2.500,-11C4.500,-9 4.500,-6 2,-5.800Z',F3,0);L(c,'M-1,-14.500L-1,-5.600M5,-14.500L5,-5.600',INK,1.5);for(const[x,y]of[[-5.600,-12],[9.600,-12],[-4.600,-5.400],[8.600,-5.400]])E(c,x,y,1,1,'#fff0b0',0);
 S(c,'M-13,-22C-6,-16 10,-16 17,-22L17,-17C9,-12 -7,-12 -14,-17Z','#d8322a',2.4);S(c,'M-12,-19C-20,-17 -22,-10 -31,-10C-27,-6 -20,-5 -15,-8C-12,-11 -11,-15 -12,-19Z','#d8322a',2.4);
 c.save();c.translate(0,big?-1:0);
 S(c,'M-23,-34C-33,-46 -31,-60 -24,-68C-24,-60 -20,-57 -17,-59C-21,-74 -10,-84 1,-91C-2,-79 5,-75 9,-73C12,-77 12,-82 10,-86C22,-80 25,-69 24,-61C28,-62 30,-65 30,-69C36,-56 33,-43 26,-34Z',F1);
 S(c,'M-20,-38C-26,-47 -25,-54 -22,-58C-20,-52 -15,-50 -12,-53C-15,-66 -7,-74 -3,-78C-2,-69 6,-65 11,-63C15,-66 16,-70 16,-73C21,-67 21,-59 20,-54C24,-54 27,-56 28,-58C29,-50 27,-44 24,-38Z',F2,0);
 S(c,'M-15,-42C-17,-48 -14,-50 -9,-49C-10,-58 -4,-63 -1,-67C2,-60 8,-57 12,-55C14,-52 18,-50 20,-48L19,-40Z',F3,0);
 S(c,'M-22,-36C-23,-50 -10,-52 -6,-48C-2,-54 8,-54 11,-48C17,-52 26,-46 25,-35C24,-23 13,-18 2,-18C-10,-18 -21,-24 -22,-36Z',CH);S(c,'M-20.500,-36C-21,-44 -17,-47 -13,-47.500C-17,-38 -14,-26 -4,-19.500C-14,-20.500 -20,-27 -20.500,-36Z',CD,0);
 L(c,'M4,-48.500L2,-45L5,-43.500M-19,-40L-15.500,-38L-17,-35','#ff7a2a',1.8);S(c,'M-16,-24L-11,-26L-6,-21.500L-9,-19.500Z',CD,0);S(c,'M21,-26L17,-24.500L15,-20.500L20,-23Z',CD,0);for(const x of[-4,14]){E(c,x,-36,5.8,6.4,'#fff3b0',2.4);E(c,x+1.400,-35.500,3.200,4.200,'#ff7a1a',0);E(c,x+1.700,-35.300,1.500,2.500,INK,0);E(c,x-.4,-38,1.400,1.500,'#fff',0)}
 S(c,'M-12,-43C-9,-48 -3,-47 2,-42C-3,-43.500 -7,-43 -12,-43Z',F1,1.8);S(c,'M22,-43C20,-48 13,-47 8.500,-42C13,-43.500 17,-43 22,-43Z',F1,1.8);
 S(c,'M-5,-28C1,-25.500 11,-25.500 17,-29C16,-21.500 0,-20 -5,-28Z','#ffb03a',2.2);S(c,'M-1,-26.600L1.400,-23.600L3.600,-26.200ZM9,-26.300L11.200,-23.500L13.200,-27.200Z','#fff',.9);
 L(c,'M-17,-31L-13,-29L-14.500,-26M20,-30L18,-27.500','#ff7a2a',1.7);E(c,-11,-29.500,2.600,1.600,'#ff6a3a90',0);E(c,20,-32,2,1.500,'#ff6a3a90',0);c.restore();c.restore()}
// 前手：摊开手掌，掌心搓出一团火苗
const palmFire=c=>{ball(c,13,-12,1.08);for(const[x,y,r]of[[3,-23,1.3],[23,-22,1.6],[19,-31,1.1]])E(c,x,y,r,r,F3,1.2);L(c,'M-9,-1Q0,8 9,0',INK,10);L(c,'M-9,-1Q0,8 9,0',CH,5.8);S(c,'M0,1.500L6,6L3.500,9.500L-3,5Z','#d9982f',2);S(c,'M4,-1C2,-6 5,-8 7,-4.500L16,-4.500C18,-8.500 22,-6 20,-1.500C18,4.500 7,5.500 4,-1Z',CH,2.4);L(c,'M10,-1.500L10,1.500M14,-1.500L14,1.500',INK,1.1);L(c,'M7,-3.400L17,-3.400','#ffb03a',1.6)};
Art.A.huonan={fine:1,glow:GRADE.S.l,hx:20,hy:-17,rest:0,b(c){Art.lw(.8);blaze(c);Art.lw(1)},w(c){Art.lw(.85);palmFire(c);Art.lw(1)}};
// 爆气：头发全部向上炸开
function godHair(c){S(c,'M-15,-31C-23,-33 -27,-41 -33,-43C-27,-45 -26,-48 -30,-56C-23,-54 -21,-57 -23,-68C-15,-62 -11,-65 -11,-79C-4,-71 0,-74 3,-88C8,-74 12,-72 19,-79C18,-66 22,-63 30,-68C27,-57 29,-54 37,-55C31,-48 31,-45 37,-42C30,-41 27,-34 20,-31C21,-39 18,-43 14,-45L9,-41L5,-47L0,-41L-4,-46C-10,-44 -14,-38 -15,-31Z','#ffdf5a',2.8);S(c,'M-15,-37C-22,-40 -21,-47 -24,-51C-17,-50 -15,-54 -16,-61C-9,-57 -6,-60 -5,-69C0,-62 2,-64 4,-75C7,-63 11,-62 15,-68C15,-58 19,-56 25,-60C22,-52 24,-49 29,-48C24,-44 23,-39 20,-37C20,-42 16,-47 13,-48L9,-44L5,-50L0,-44L-4,-49C-10,-47 -14,-42 -15,-37Z','#fff6b8',0);L(c,'M-20,-45L-14,-46M-12,-59L-8,-52M3,-72L4,-58M16,-63L13,-54M27,-51L20,-48',HA,1.8)}
// 斧神：金发男神。背后日轮，金甲白袍蓝披风，桂冠金发
const HA='#ffcf45',HD='#dd9428',HL='#fff0a0',SK='#f6cba2',SD2='#d9976c',AU='#ffd24a',AD='#c98a1c',BL='#2f5fc8',BD='#1f3f8f';
function axegod(c,big,g,mid){
 // 日轮
 c.save();c.translate(2,-44);for(let i=0;i<16;i++){c.save();c.rotate(i*.3927);S(c,i%2?'M-2.6,-30L0,-37L2.6,-30Z':'M-4,-30L0,-45L4,-30Z',i%2?'#fff0a0':AU,1.9);c.restore()}c.lineWidth=7;c.strokeStyle=INK;c.beginPath();c.arc(0,0,29,0,7);c.stroke();c.lineWidth=3.8;c.strokeStyle='#ffe27a';c.stroke();c.lineWidth=1.2;c.strokeStyle='#fff';c.beginPath();c.arc(0,0,29.5,3.4,5);c.stroke();c.restore();
 // 披风
 c.save();c.translate(0,-5);S(c,'M-12,-25C-27,-20 -27,-10 -37,-4C-32,0 -28,-1 -25,3C-19,-1 -14,4 -8,1L12,1C17,3 22,1 25,-1C21,-8 21,-17 14,-25Z',BL,3);S(c,'M-37,-4C-32,0 -28,-1 -25,3C-19,-1 -14,4 -8,1L-8,-3C-14,0 -19,-5 -25,-1C-28,-5 -31,-4 -34,-7Z',AU,1.8);L(c,'M-17,-19C-23,-13 -23,-8 -28,-5M-13,-14C-16,-9 -16,-5 -18,-3M19,-15L21,-5',BD,1.9);if(mid)mid(c);
 // 披在背后的长发
 S(c,'M-15,-52C-27,-44 -21,-33 -29,-25C-25,-24 -24,-22 -27,-17C-21,-17 -18,-20 -14,-16L17,-17C21,-19 24,-17 28,-19C24,-23 27,-26 29,-28C22,-33 26,-45 18,-52Z',HD,2.8);L(c,'M-19,-40C-18,-32 -22,-28 -24,-23M22,-40C22,-33 24,-29 25,-26',HA,2.2);
 c.restore();
 // 腿：白袍裙摆、金护胫、凉鞋
 for(const k of[-6.5,8]){S(c,`M${k-4.2},-9L${k+4.2},-9L${k+3.8},-2L${k-3.8},-2Z`,SK,2.4);S(c,`M${k-4.6},-6.6L${k+4.6},-6.6L${k+4.2},-1.6L${k-4.2},-1.6Z`,AU,2.2);L(c,`M${k},-6L${k},-2.4`,'#fff3b8',1.4);S(c,`M${k-5},.6L${k-5},-2.4L${k+4},-2.4C${k+8.6},-1.8 ${k+8.6},.6 ${k+7},.6Z`,'#8a5236',2.2)}
 c.save();c.translate(0,-5);
 // 后手：叉腰握拳，金护腕
 const h=big?[-22,-10]:[-21,-8.5];L(c,`M-13,-20Q-25,-18 ${h[0]},${h[1]}`,INK,10.4);L(c,`M-13,-20Q-25,-18 ${h[0]},${h[1]}`,SK,6.4);L(c,'M-20,-18.6L-22.4,-14.6',SD2,1.4);S(c,`M${h[0]-5},${h[1]-6}L${h[0]+3.6},${h[1]-6.6}L${h[0]+4},${h[1]-1.6}L${h[0]-4.4},${h[1]-1.2}Z`,AU,2.2);E(c,h[0]-.4,h[1]-4,1.3,1.3,'#58c8ff',.8);E(c,h[0]+.4,h[1]+1.6,4.1,3.7,SK,2.2);L(c,`M${h[0]-1.6},${h[1]+3}L${h[0]-1.4},${h[1]+.6}M${h[0]+1.4},${h[1]+3.2}L${h[0]+1.4},${h[1]+.8}`,SD2,1);
 // 战裙和胸甲
 for(const[k,f]of[[-12,'#fff'],[14,'#fff'],[-6,'#e9eef8'],[8,'#e9eef8'],[1,BL]])S(c,`M${k-4.4},-10L${k+4.4},-10L${k+4.8},-3.4L${k},-1.4L${k-4.8},-3.4Z`,f,2),S(c,`M${k-4.8},-4.6L${k+4.8},-4.6L${k+4.8},-3.2L${k},-1.2L${k-4.800},-3.2Z`,AU,0);
 S(c,'M-16,-9C-19,-26 21,-26 18,-9C8,-6 -6,-6 -16,-9Z',AU,2.8);S(c,'M9,-22C17,-20 18,-14 17,-9.500L10,-8.200C14,-13 13,-18 9,-22Z',AD,0);L(c,'M-11,-15.500C-7,-11.500 -1,-12 1,-15C3,-12 9,-11.500 13,-15.500M1,-15L1,-10.500',AD,1.8);L(c,'M-12,-19C-9,-21 -7,-21.500 -5,-21.500','#fff8d0',2);
 S(c,'M-13,-22L-6,-23L13,-11.500L9,-8.800Z','#fff',2.2);L(c,'M-8,-20.500L9,-10.400','#c4cde0',1.3);
 S(c,'M-16.600,-11L18.600,-11L18,-7.200L-16,-7.200Z','#7a4a30',2.2);S(c,'M-4.600,-12.600L6.600,-12.600L7.600,-9L1,-4.600L-5.600,-9Z',AU,2);E(c,1,-9.200,2.400,2.400,'#58c8ff',1.3);E(c,.3,-10,.7,.7,'#fff',0);
 // 肩甲：狮鬃样的三层金片
 for(const k of[-1,1]){c.save();c.translate(1+k*17,-19);c.scale(k,1);S(c,'M-6,-5C0,-11 11,-8 11,3L6,1L4,6L0,2L-4,5Z',AU,2.4);S(c,'M-6,-5C-1,-9 7,-7 8,0L4,-1.600L2,2L-2,-1Z','#ffe990',1.5);E(c,0,-4,1.800,1.800,'#58c8ff',1.200);c.restore()}
 c.save();c.translate(0,big?-1:0);
 // 脸
 E(c,-13,-35,3.400,4,SK,2.2);S(c,'M-14,-40C-14,-57 19,-57 19,-40C19,-31 14.500,-25 10,-22.200C7,-20.600 1,-20.600 -2,-22.200C-9,-25 -14,-31 -14,-40Z',SK,2.6);S(c,'M-13.500,-38C-13,-30 -7,-23.500 -1,-22C2,-21.200 6,-21.200 8,-21.800C0,-24 -8,-30 -9.500,-41Z',SD2+'70',0);
 for(const k of[-1,1]){const x=4.200+k*6.600,y=-35.500;c.save();c.beginPath();c.ellipse(x,y,4,4.300,0,0,7);c.fillStyle='#fff';c.fill();c.clip();E(c,x+.6,y+.3,3,3.900,'#1f6fd0',0);E(c,x+.6,y+1.500,2.200,2.200,'#6fd0ff',0);E(c,x+.600,y-.200,1.500,2,INK,0);c.restore();L(c,`M${x-4.400},${y-1.800}C${x-2.400},${y-5.400} ${x+2.400},${y-5.400} ${x+4.400},${y-1.800}`,INK,2.300);L(c,`M${x-2.500},${y+4.500}L${x+2.500},${y+4.500}`,SD2,1.200);E(c,x-.600,y-1.800,1.300,1.500,'#fff',0);S(c,`M${x-k*4},${y-5.200}L${x+k*4.800},${y-8.400}L${x+k*5.400},${y-6.600}L${x-k*3.400},${y-3.400}Z`,HD,1.300)}
 L(c,'M5,-32.500L6.600,-29.600L4.400,-29',SD2,1.600);S(c,'M-.5,-26.600C3,-25.200 8,-25.400 11,-27.800C10.200,-23.600 2,-22.800 -.5,-26.600Z','#8a2a2a',1.500);S(c,'M1,-26C4,-25.200 8,-25.500 10,-26.800C9,-24.800 3,-24.600 1,-26Z','#fff',0);E(c,-6.500,-29.500,2.400,1.300,'#ff7a5a50',0);E(c,14.500,-29.800,1.900,1.300,'#ff7a5a50',0);
 if(g){for(const k of[-1,1]){const x=4.2+k*6.6;E(c,x,-35.5,5,5,'#ff9a1f',0);E(c,x,-35.5,4,4.1,'#ffd21f',0);E(c,x,-35.5,2.3,2.5,'#fffbe0',0)}godHair(c)}else{
 // 前发：中分、两侧垂到胸前的大波浪
 S(c,'M4,-57C-9,-64 -23,-55 -20,-41C-19,-35 -24,-32 -22,-26C-20,-27 -18,-26 -20,-19C-13,-20 -9,-25 -12,-31C-13,-35 -9,-37 -8,-42C-3,-43 2,-47 4,-52C7,-46 12,-43 15,-42C15,-37 19,-35 18,-30C17,-25 20,-21 26,-20C24,-25 26,-27 27,-28C25,-32 22,-35 23,-41C26,-55 14,-64 4,-57Z',HA,2.700);
 S(c,'M-19,-41C-18,-35 -22,-32 -21,-28C-19,-28 -17,-27 -18,-21C-14,-22 -12,-26 -14,-31C-15,-35 -14,-38 -15,-43Z',HD,0);S(c,'M22,-41C21,-35 23,-32 25,-28.500C23,-27 23,-25 24,-21.500C20,-23 19,-26 20,-30C20,-34 18,-37 19,-42Z',HD,0);
 L(c,'M0,-56C-8,-58 -15,-53 -16,-45M3,-53C-1,-50 -6,-47 -10,-46M9,-56C15,-56 19,-51 20,-45M6,-52C9,-48 13,-46 16,-45',HD,1.600);L(c,'M-6,-57C-11,-56 -14,-52 -15,-49M12,-56.500C15,-55 17,-52 18,-50',HL,2.400);S(c,'M2,-58C1,-65 -6,-65 -9,-62C-5,-62 -4,-60 -4,-57ZM5,-58C5,-67 13,-67 16,-63C12,-63 11,-60 10,-57Z',HA,2.200);
 }
 // 金桂冠
 for(const k of[-1,1])for(let i=0;i<5;i++){const a=.32+i*.36,x=3.500+k*Math.sin(a)*20.500,y=-36-Math.cos(a)*18.500;c.save();c.translate(x,y);c.rotate(k*(a+.55));S(c,'M0,4C-4.200,0 -3.200,-5.500 0,-8.500C3.200,-5.500 4.200,0 0,4Z',i%2?'#ffe27a':'#ffbf2a',1.700);L(c,'M0,2.500L0,-5','#fff6c8',.900);c.restore()}
 S(c,'M3.500,-62.500L8.500,-55.500L3.500,-48.500L-1.500,-55.500Z',AU,2.200);S(c,'M3.500,-59.500L6.300,-55.500L3.500,-51.500L.700,-55.500Z','#58c8ff',1.200);E(c,2.700,-56.800,.900,1.100,'#fff',0);
 if(!g)L(c,'M-14.500,-31L-14.500,-27',INK,2.200);S(c,'M-14.500,-28L-12.500,-24.500L-14.500,-21.500L-16.500,-24.500Z','#58c8ff',1.300);c.restore();c.restore()}
// 前臂：光膀子、金护腕，握着双刃巨斧
const godAxe=(c,no)=>{no||(c.save(),c.scale(.8,.8),W.greataxe(c),c.restore());L(c,'M-12,-5Q-7,2 -1,1',INK,11);L(c,'M-12,-5Q-7,2 -1,1',SK,7);S(c,'M-10,-4.500L-4,-3L-5,4.500L-10.500,2Z',AU,2.100);E(c,-7.300,0,1.300,1.300,'#58c8ff',.900);S(c,'M-5.400,-4.400C-5.400,-7 5.400,-7 5.400,-3.600L5.400,2.600C5,5.800 -4.800,5.800 -5.400,2.600Z',SK,2.200);L(c,'M-1,-2.600L4.400,-2.600M-1,.600L4.400,.600',SD2,1.300)};
// 吸血鬼伯爵：银白长发的贵公子。身后一对血色蝠翼，黑金礼服、白领巾红宝石；后手端血酒高脚杯，前手执血晶细剑
const VC='#241a33',VC2='#42335c',VR='#d81f45',VR2='#8a1234',VS='#fbeef0',VS2='#d3b4c8',VH='#f6f3ff',VH2='#b4a8d8',VW='#ffffff',VG='#ffcf4a',VG2='#b8791f';
const batShape=(c,x,y,k,r=0,f=VC,e='#ff3b56')=>{c.save();c.translate(x,y);c.rotate(r);c.scale(k,k);S(c,'M0,-5C-3,-6 -4,-10 -5,-12L-1.500,-9L1.500,-9L5,-12C4,-10 3,-6 4,-5C10,-13 18,-13 26,-8C20,-7 19,-3 19,1C15,-2 12,-1 10,3C8,0 5,1 0,7C-5,1 -8,0 -10,3C-12,-1 -15,-2 -19,1C-19,-3 -20,-7 -26,-8C-18,-13 -10,-13 -4,-5Z',f,2/k*Math.min(1,k));E(c,-1.800,-4,1.100,1.200,e,0);E(c,1.800,-4,1.100,1.200,e,0);c.restore()};
const vWing=c=>{S(c,'M9,-25C16,-38 21,-52 30,-68C33,-73 38,-75 41,-73C52,-67 60,-55 62,-40C57,-42 53,-41 50,-37C53,-31 53,-24 50,-16C46,-20 41,-21 37,-18C37,-13 35,-9 31,-5C28,-11 20,-15 8,-14Z',VR,3);S(c,'M12,-24C19,-35 25,-50 33,-62C35,-50 34,-36 28,-26C23,-19 16,-17 10,-17Z',VR2,0);S(c,'M39,-68C49,-62 56,-53 58,-44C53,-44 49,-42 47,-38C46,-49 43,-59 37,-66Z','#f4506c',0);S(c,'M36,-60C43,-48 46,-34 46,-23C43,-23 39,-23 36,-21C38,-34 38,-48 35,-59Z','#ee3f60',0);
 L(c,'M35,-69C42,-59 47,-48 50,-37M34,-67C39,-50 39,-33 37,-18M33,-66C33,-47 29,-27 20,-17',INK,3.600);L(c,'M35,-69C42,-59 47,-48 50,-37M34,-67C39,-50 39,-33 37,-18',VC2,1.300);S(c,'M8,-26C15,-39 20,-53 29,-69C32,-75 38,-77 42,-74C37,-72 35,-69 33,-64C26,-49 20,-34 13,-21Z',VC,2.600);L(c,'M14,-31C20,-43 25,-56 31,-68',VC2,2);S(c,'M31,-72C28,-77 28,-81 30,-85C32,-80 35,-77 38,-75Z',VG,2)};
const goblet=(c,x,y,r)=>{c.save();c.translate(x,y);c.rotate(r);S(c,'M-1.700,0L1.700,0L1.700,9L-1.700,9Z',VG,1.900);S(c,'M-6,11.500C-5,8 5,8 6,11.500Z',VG,1.900);S(c,'M-8,-13C-9,-3 -4,1.500 0,1.500C4,1.500 9,-3 8,-13Z','#fff3f6',2.300);S(c,'M-7,-8C-7,-2 -3,.4 0,.4C3,.4 7,-2 7,-8Z',VR,0);S(c,'M-7,-8C-4,-10 -1,-6 2,-8C4,-9 6,-9 7,-8L6.700,-5L-6.700,-5Z','#ff5a76',0);L(c,'M-5.300,-11L-5,-5.500','#fff',1.500);S(c,'M3,-15C2,-18 5,-19 5,-22C8,-18 8,-15 5.500,-14Z',VR,1.500);c.restore()};
function count(c,big){
 c.save();c.translate(2,0);vWing(c);c.scale(-1,1);vWing(c);c.restore();
 // 后发：垂到腰间，发尾被风带起
 S(c,'M-12,-52C-23,-44 -20,-30 -25,-21C-27,-16 -31,-14 -35,-13C-29,-9 -24,-10 -20,-13C-21,-9 -23,-7 -25,-5C-17,-5 -11,-10 -9,-18L14,-18C16,-12 20,-8 27,-8C25,-10 24,-13 24,-15C27,-13 30,-13 33,-15C27,-19 27,-28 25,-36C24,-46 20,-52 12,-54Z',VH2,2.700);L(c,'M-16,-38C-16,-29 -18,-20 -24,-14.500M22,-36C22,-28 23,-20 27,-15','#8f80ba',1.700);
 // 燕尾和靴子
 S(c,'M-11,-13C-15,-8 -17,-3 -19,2C-14,1 -10,-1 -7,-5L10,-5C13,-1 17,1 22,2C20,-3 18,-8 14,-13Z',VR2,2.500);
 for(const k of[-5.500,8]){S(c,`M${k-4.300},-13L${k+4.500},-13L${k+4},-5L${k-3.800},-5Z`,'#efe8f5',2.300);S(c,`M${k-4.700},-8.500L${k+4.900},-8.500L${k+4.800},-3.500C${k+9},-3 ${k+9.500},1.500 ${k+7.500},1.500L${k-4.800},1.500Z`,VC,2.500);S(c,`M${k-5},-9.500L${k},-7.500L${k+5.200},-9.500L${k+5},-6.500L${k},-4.500L${k-4.800},-6.500Z`,VG,1.600);L(c,`M${k+2},-1.600L${k+6},-1.400`,'#6a5a88',1.500)}
 // 后手端酒杯
 goblet(c,-32,-25.500,-.2);L(c,'M-10,-23Q-21,-12 -29,-18.500',INK,11.500);L(c,'M-10,-23Q-21,-12 -29,-18.500',VC,7);L(c,'M-13,-21Q-18,-16.500 -22,-17.500',VC2,2);c.save();c.translate(-4,.5);S(c,'M-28,-14.500L-21.500,-15.500L-22.500,-23.500L-28.500,-22Z',VG,1.800);S(c,'M-26,-15C-31,-13 -35,-17 -33.500,-21C-33,-24 -29,-25 -26,-23Z',VW,2.100);L(c,'M-32.500,-20L-28.500,-20.500M-32,-17.300L-28.500,-17.600','#a99cc0',1.300);c.restore();
 // 礼服
 S(c,'M-12,-25C-14,-19 -10,-15 -11.500,-9C-6,-6.500 0,-7 1,-9.500C2,-7 9,-6.500 15,-9C13,-15 17,-19 15,-25Z',VC,2.700);S(c,'M-6,-25L9,-25L6,-12L1.500,-9.500L-3,-12Z',VR,2);S(c,'M-6,-25L-2.500,-25L0,-11L-3,-12Z',VR2,0);L(c,'M-8,-24L-5.500,-10.500M11,-24L8.500,-10.500',VG,1.700);for(const y of[-14.500,-11.800])E(c,2,y,1.100,1.100,VG,.8);S(c,'M-11.500,-13.500C-4,-10.500 8,-10.500 15,-13.500L15,-10.500C8,-7.500 -4,-7.500 -11.500,-10.500Z',VG2,1.700);S(c,'M-2,-13L1.600,-14.500L5.200,-13L4.500,-8.500L1.600,-7L-1.200,-8.500Z',VG,1.700);S(c,'M1.600,-12.700L3.300,-10.500L1.600,-8.500L-.1,-10.500Z',VR,0);
 for(const k of[-1,1]){const x=1.800+k*13;S(c,`M${x-k*6},-26C${x},-29 ${x+k*7},-26 ${x+k*8.500},-19.500C${x+k*4},-20 ${x},-19 ${x-k*3},-17.500Z`,VC,2.300);L(c,`M${x+k*7.200},-20.700C${x+k*3.500},-21.300 ${x},-20.300 ${x-k*2.500},-19`,VG,1.700);L(c,`M${x-k*2},-25.400C${x+k*1},-26 ${x+k*3},-25.500 ${x+k*4.500},-24`,VC2,1.600)}
 // 立领
 S(c,'M-6,-18C-20,-23 -25,-35 -25,-49C-18,-44 -11,-35 0,-22Z',VC,2.700);S(c,'M-8,-21C-17,-26 -21,-35 -21.500,-42.500C-16,-37 -9,-30 -3,-22Z',VR,0);S(c,'M9.500,-18C23,-23 29,-35 29,-49C22,-44 15,-35 4,-22Z',VC,2.700);S(c,'M11,-21C20,-26 25,-35 25.500,-42.500C20,-37 13,-30 7,-22Z',VR,0);L(c,'M-24,-46C-23,-35 -18,-25 -7,-20M28,-46C27,-35 22,-25 11,-20',VG,1.500);
 S(c,'M-5,-22C-2,-24.500 6,-24.500 9,-22L7.500,-17L4.500,-18L2,-12.500L-.8,-18L-4,-17Z',VW,2);L(c,'M.2,-18L1.400,-15M4,-18L3,-15.500','#b9a9cc',1.200);
 // 脸：尖下巴、细长红瞳、单边坏笑
 S(c,'M-10,-39L-22,-46C-21,-39 -17,-33 -11,-31Z',VS,2.200);S(c,'M-12,-38L-18.500,-42C-17,-38 -15,-35 -12,-33.500Z',VS2,0);
 S(c,'M-13,-42C-13,-57 19,-57 19,-42C19,-33 14.500,-27.500 6.500,-21.500C5,-20.500 3.500,-20.500 2,-21.500C-7,-26.500 -13,-33 -13,-42Z',VS,2.600);S(c,'M-12,-40C-10,-32 -4,-26 2.500,-22.200C4,-21.500 5,-21.700 6,-22.500C0,-26.500 -6,-33 -7.500,-43Z',VS2+'99',0);
 for(const k of[-1,1]){const x=4.400+k*6.700,y=-36;S(c,`M${x-k*4},${y+1.200}C${x-k*3},${y-2.500} ${x+k*2},${y-4.300} ${x+k*5},${y-3}C${x+k*5},${y+1.500} ${x+k*2.500},${y+3.800} ${x-k*.5},${y+3.800}C${x-k*2.500},${y+3.800} ${x-k*3.700},${y+2.800} ${x-k*4},${y+1.200}Z`,'#fff',0);E(c,x+.6,y,2.900,3.700,'#a80c30',0);E(c,x+.6,y+1.300,2.100,2.200,'#ff4664',0);E(c,x+.6,y,.95,2.500,INK,0);E(c,x-.5,y-1.400,1.050,1.150,'#fff',0);S(c,`M${x-k*4.800},${y+1}C${x-k*3},${y-3.600} ${x+k*2},${y-6} ${x+k*6.800},${y-4.800}C${x+k*3},${y-3.200} ${x-k*1},${y-2.200} ${x-k*4.800},${y+1}Z`,INK,0);L(c,`M${x-k*4.200},${y-4.600}L${x+k*4.800},${y-8.800}`,'#4a3a72',2.700);L(c,`M${x-k*1},${y+5.200}L${x+k*2.200},${y+4.700}`,VS2,1.200)}
 L(c,'M5.200,-32.500L6.300,-30L4.700,-29.600','#b78fa8',1.400);S(c,'M-1,-27.200C3,-25.700 8,-26.500 12,-30C11.500,-25.500 4.500,-22.900 -1,-27.200Z','#7a1030',1.600);S(c,'M7,-27L8.300,-23.600L10.300,-28.300Z','#fff',.8);
 // 前发：偏分，大片撩向一侧
 S(c,'M9,-68C3,-74 -7,-74 -12,-70C-16,-71.500 -20,-70.500 -23,-67.500C-21,-67 -20,-65.500 -20,-63.500C-25,-60 -26.500,-54 -31,-51.500C-28.500,-50.500 -26,-50.500 -24,-50.500C-24,-44 -26,-39.500 -30.500,-36C-26.500,-35.500 -23.500,-36.500 -21,-38.500C-20,-33.500 -20.500,-29 -23,-24.500C-16,-27.500 -12,-33 -11.500,-39.500C-9.300,-42.500 -8.300,-45.500 -8,-49C-6.300,-46 -6,-43 -6.800,-39.500C-3,-42 -.8,-45.500 0,-49.500C1,-47 1.200,-45 .8,-42.500C5,-46 8,-51 9,-57C11,-51.500 14,-47.500 17.500,-45.500C18,-38 20.500,-31 27.500,-26.500C26.500,-30.500 26,-34.500 26,-38C29,-36.500 32,-36.500 35,-37.500C31,-41.500 29.500,-46 29,-50.500C31,-50.500 33.500,-51 35.500,-52.500C30.500,-55 28.500,-61 22,-65C18,-68 13,-69 9,-68Z',VH,2.700);
 S(c,'M-22.500,-47C-22.500,-43 -24,-40 -26,-37.700C-22,-38.500 -20,-40.500 -19.500,-41.500C-18.500,-36 -18.500,-31.500 -19.800,-28C-15.500,-31 -13.500,-35 -13,-40C-10,-44 -8.500,-50 -6,-56C-12,-54 -18,-51 -22.500,-47Z','#d5cdee',0);S(c,'M27,-47C27.500,-43.500 29,-41 31,-38.800C28,-39 26,-40 24.500,-41.500C24,-37 24.500,-33.500 25.200,-30C21,-34 19.500,-39 19,-46.500C16,-48.500 13,-51 11,-57C18,-55 23,-52 27,-47Z','#d5cdee',0);L(c,'M7,-63C4,-57 1,-54 -1.500,-51M10,-63C13,-57 18,-53 21,-47M4,-66C-4,-63 -9,-57 -10.500,-50M-2,-68C-10,-66 -16,-60 -19,-53M15,-65C20,-62 23,-58 25.500,-54',VH2,1.700);L(c,'M9,-67C7,-71 3,-74 -2,-73.500',INK,4.400);L(c,'M9,-66C7,-70.500 3,-73.200 -1.500,-73.300',VH,1.900);L(c,'M-14,-62C-11,-65 -8,-67 -4,-68','#fff',2.200);
 // 耳坠
 
 S(c,'M2,-23.500L5.300,-20L2,-16L-1.300,-20Z',VG,1.700);S(c,'M2,-22L4,-20L2,-17.500L0,-20Z','#ff2f50',0);E(c,1.300,-20.600,.7,.7,'#fff',0)}
// 猩红蔷薇：血晶细剑，金色蝠翼护手，正中一朵蔷薇
W.bloodrapier=c=>{S(c,'M-3.400,-10L-3,-50L0,-61L3,-50L3.400,-10Z',VR,2.600);S(c,'M.2,-11L.2,-58L2.300,-50L2.600,-11Z','#ff8096',0);S(c,'M-2.500,-11L-2.200,-50L-.8,-55L-1,-11Z',VR2,0);L(c,'M1.500,-20L1.400,-46','#fff',1.100);S(c,'M0,-10C-4,-13 -7,-17 -14,-17C-12,-14 -12.500,-11 -11,-8C-9,-9 -7,-7.500 -6,-4C-3,-6 3,-6 6,-4C7,-7.500 9,-9 11,-8C12.500,-11 12,-14 14,-17C7,-17 4,-13 0,-10Z',VG,2.200);S(c,'M-1,-9.500C-4,-11.500 -7,-14.500 -11,-15C-9.500,-12.500 -7,-10 -4.500,-7Z','#fff0b0',0);L(c,'M0,-4L0,8',INK,6.400);L(c,'M0,-4L0,8',VC2,3.200);L(c,'M-1.300,-1L1.500,1M-1.300,3L1.500,5',VG,1.200);E(c,0,-9.500,4.600,4.400,VR,1.900);L(c,'M-2.200,-9.500C-2,-12 2,-12 2.200,-9.500C2,-7.500 -.6,-7.700 -.4,-9.400','#ffb0bd',1.200);E(c,0,10.500,2.800,2.800,VR,1.800)};
const countArm=(c,no)=>{if(!no)W.bloodrapier(c);S(c,'M-13,-6.500C-10,-7 -6,-5.500 -3,-4.500L-3,4.500C-6,6.500 -10,7 -13,5.500C-14.500,2 -14.500,-3 -13,-6.500Z',VC,2.500);L(c,'M-11.500,-4C-9.500,-4.300 -8,-3.700 -6.500,-3',VC2,2);S(c,'M-6,-6.300L-1.500,-5.500L-1.500,5.500L-6,7Z',VG,1.900);S(c,'M-3,-4C-3,-6 5,-6 5,-3L5,2.400C4.600,5 -2.600,5 -3,2.400Z',VW,2.100);L(c,'M0,-2.200L4.600,-2.200M0,.8L4.600,.8','#a99cc0',1.300)};
Art.A.bojue={fine:1,glow:GRADE.S.l,hx:25,hy:-15,rest:.32,b(c){Art.lw(.72);count(c);Art.lw(1)},w(c){Art.lw(.78);countArm(c);Art.lw(1)}};
// 血棺：黑漆金边，正中蝠徽红宝石
Art.bat=batShape;Art.coffin=(c,k)=>{Art.lw(.8);S(c,'M-13,2L-21,-46L-12,-68L12,-68L21,-46L13,2Z',VG2,3.400);S(c,'M-10.500,-1L-17.500,-46L-10,-64.500L10,-64.500L17.500,-46L10.500,-1Z',VC,2.200);S(c,'M-10.500,-1L-17.500,-46L-10,-64.500L-5,-64.500L-9,-46L-5,-1Z',VC2,0);S(c,'M-7,-6L-12,-45L-7,-58L7,-58L12,-45L7,-6Z',VR2,1.700);L(c,'M0,-56L0,-9M-9,-44L9,-44',INK,6);L(c,'M0,-56L0,-9M-9,-44L9,-44',VG,3);E(c,0,-44,8,8,INK,0);E(c,0,-44,6.500,6.500,VG,1.500);batShape(c,0,-43,.27);E(c,0,-30,2.400,2.400,'#ff2f50',1.300);for(const[x,y]of[[-15,-46],[15,-46],[-9.500,-62],[9.500,-62],[-10,-4],[10,-4]])E(c,x,y,1.700,1.700,'#fff0b0',1);
 if(k>0){c.globalAlpha=k;L(c,'M-12,-63L-19,-46L-11.500,0M12,-63L19,-46L11.500,0','#ff3b56',2.600);c.globalAlpha=1}for(const[x,h]of[[-12,7],[-3,10],[9,6]])S(c,`M${x-2.500},0L${x+2.500},0L${x+1.500},${h}C${x},${h+3} ${x-1},${h+3} ${x-1.500},${h}Z`,'#d01c40',1.500);Art.lw(1)};
BIT.bat=(c,f)=>batShape(c,0,0,.62,0,f);
Art.A.langren_w={fine:1,glow:GRADE.S.l,hx:22,hy:-14,rest:.75,b(c){Art.lw(.8);beast(c);Art.lw(1)},w(c){Art.lw(.85);claw(c);Art.lw(1)}};
for(const id of Object.keys(P)){const[,,,skin,co,tr,sh]=P[id],a=Art.A[id],w0=a.w,{big}=setup(id);a.fine=1;a.glow=GRADE[HERO[id].g].l;a.hx=big?19:15.5;if(/dao|greataxe/.test(P[id][7]))a.hx=23,a.rest=.42;a.hy=-13;if(P[id][7]=='jug')a.hx=21,a.hy=-6,a.rest=.32;a.b=c=>{Art.lw(.8);whole(c,id);Art.lw(1)};
 a.w=c=>{Art.lw(.85);w0(c);L(c,'M-9,-3Q-5,1 -1,1',INK,9);L(c,'M-9,-3Q-5,1 -1,1',sh=='a'?tr:co,5.2);S(c,'M-5,-4C-5,-6.6 5,-6.6 5,-3.4L5,2.4C4.6,5.4 -4.4,5.4 -5,2.4Z',skin,2.2);L(c,'M-1,-2.4L4,-2.4M-1,.6L4,.6',INK,1.1);Art.lw(1)}}
Object.assign(Art.A.fushen,{back:1,hx:27,hy:-19,rest:.62,b(c){Art.lw(.75);axegod(c);Art.lw(1)},w(c){Art.lw(.8);godAxe(c);Art.lw(1)}});
Art.A.fushen_g={...Art.A.fushen,glow:'#fff3a0',b(c){Art.lw(.75);axegod(c,0,1);Art.lw(1)}};
const memo={};
function paint(id){const cv=document.createElement('canvas'),Q=2;cv.width=w*Q;cv.height=h*Q;const c=cv.getContext('2d'),[sc,q,au,ac,bit,bc]=C[id],r=rnd(id.length*31+id.charCodeAt(1)*7+id.charCodeAt(2));Art.lw(.8);c.scale(Q,Q);
 c.fillStyle=Gr(c,0,0,0,250,q[0],q[1]);c.fillRect(0,0,w,h);BG[sc](c,q,r);c.fillStyle=Gr(c,0,120,0,h,q[0]+'00',q[0]+'d0');c.fillRect(0,0,w,h);
 const g=c.createRadialGradient(120,140,10,120,140,130);g.addColorStop(0,'#ffffff70');g.addColorStop(1,'#ffffff00');c.fillStyle=g;c.fillRect(0,0,w,h);AURA[au](c,ac);
 const bits=(n,k0,k1)=>{for(let i=0;i<n;i++){const s=i%2?1:-1;c.save();c.translate(120+s*r(62,116),r(14,h-20));c.rotate(r(-.9,.9));const k=r(k0,k1);c.scale(k,k);BIT[bit](c,bc);c.restore()}};bits(9,.8,1.3);E(c,116,308,88,17,'#1d142070',0);
 const ly=document.createElement('canvas');ly.width=cv.width;ly.height=cv.height;const f=ly.getContext('2d');f.scale(Q,Q);Art.lw(.68);figure(f,id);f.setTransform(Q,0,0,Q,0,0);f.globalCompositeOperation='source-atop';f.fillStyle=Gr(f,20,60,230,330,'#fff6d030','#ffffff00','#2a144038','#2a144078');f.fillRect(0,0,w,h);const rm=document.createElement('canvas');rm.width=cv.width;rm.height=cv.height;const m=rm.getContext('2d');m.drawImage(ly,0,0);m.globalCompositeOperation='source-in';m.fillStyle='#fffbe0';m.fillRect(0,0,rm.width,rm.height);m.globalCompositeOperation='destination-out';m.drawImage(ly,7,6);f.globalAlpha=.55;f.drawImage(rm,5,4,cv.width,cv.height,0,0,w,h);f.globalAlpha=1;
 c.shadowColor=ac.slice(0,7)+'d0';c.shadowBlur=26;c.drawImage(ly,0,0,w,h);c.shadowBlur=0;c.shadowColor='transparent';bits(4,1.2,1.8);const v=c.createRadialGradient(120,150,110,120,168,220);v.addColorStop(0,'#1d142000');v.addColorStop(1,'#1d1420a0');c.fillStyle=v;c.fillRect(0,0,w,h);Art.lw(1);return cv}
// 命座星图：六颗星的位置每名英雄不同
const star6=id=>{const r=rnd([...id].reduce((a,q,i)=>a+q.charCodeAt(0)*(i+3),7));let y=50;return[0,1,2,3,4,5].map(i=>{do var n=r(20,80);while(Math.abs(n-y)<16);y=n;return[10+i*16+r(-3,3),y]})};
Art.star6=star6;
Art.sky=(cv,id,n)=>{const W0=360,H0=210,pt=star6(id).map(([x,y])=>[x*3.6,y*2.1]),c=(cv.width=W0*2,cv.height=H0*2,cv.getContext('2d')),q=C[id][1],r=rnd(id.length+id.charCodeAt(0)),g=GRADE[HERO[id].g].l;c.scale(2,2);c.fillStyle=Gr(c,0,0,W0,H0,'#120e2c','#2b2160','#171236');c.fillRect(0,0,W0,H0);
 const s=memo[id]=memo[id]||paint(id);c.globalAlpha=.2;c.drawImage(s,60,120,360,315,0,0,W0,H0*1.5);c.globalAlpha=1;for(let i=0;i<60;i++)E(c,r(0,W0),r(0,H0),r(.4,1.5),r(.4,1.5),i%4?'#ffffffa0':g,0);
 for(let i=0;i<5;i++){const on=i+1<n;L(c,`M${pt[i]}L${pt[i+1]}`,on?g+'50':'#ffffff10',on?9:4);L(c,`M${pt[i]}L${pt[i+1]}`,on?g:'#8f86b8',on?2.6:1.4)}
 pt.forEach(([x,y],i)=>{const on=i<n;if(on){const z=c.createRadialGradient(x,y,1,x,y,26);z.addColorStop(0,'#fff');z.addColorStop(.3,g+'b0');z.addColorStop(1,g+'00');c.fillStyle=z;c.fillRect(x-26,y-26,52,52)}S(c,star(x,y,on?15:11),on?'#fff6c0':'#4a4178',2.4)});return cv};
Art.A.shade=Art.A.jinghua;
Art.card=(cv,id)=>{const s=memo[id]=memo[id]||paint(id);cv.width=s.width;cv.height=s.height;cv.getContext('2d').drawImage(s,0,0);return cv}})();
