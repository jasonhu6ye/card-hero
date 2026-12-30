// 设置：声音、画面、战斗、存档、其他。开关存在 Feel.cfg；存档只在这台设备上，备份码里没有任何个人信息
const Sett=(()=>{
const $=i=>document.getElementById(i),cfg=Feel.cfg,KEY=['ch_meta','ch_run','ch_deep'],TAB=[['snd','声音'],['pic','画面'],['war','战斗'],['sav','存档'],['etc','其他']];
let tab='snd',back=null,mu={get:()=>0,set(){}},ask=null,msg='',code='',inp=0;
const get=k=>{try{return localStorage[k]||null}catch{return null}},put=(k,v)=>{v==null?localStorage.removeItem(k):localStorage[k]=v};
const now=()=>{Meta.save();const o={};for(const k of KEY){const v=get(k);if(v)o[k]=v}return o};
const b64=u=>{let s='';for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode(...u.subarray(i,i+8192));return btoa(s)},un64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const pipe=async(u,S)=>new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(S)).arrayBuffer());
const sum=u=>{let h=7;for(const x of u)h=(h*31+x)>>>0;return h.toString(36)};
async function pack(o){let u=new TextEncoder().encode(JSON.stringify(o)),z=0;if(window.CompressionStream)try{u=await pipe(u,new CompressionStream('deflate-raw'));z=1}catch{}return`KPYX${z}.${sum(u)}.${b64(u)}`}
// 别人给的备份码不可信：只收认识的三项，字段类型要对，文字里不能带网页标记
const clean=(v,d=0)=>{if(d>12)return false;if(v===null||typeof v=='boolean')return true;if(typeof v=='number')return Number.isFinite(v);if(typeof v=='string')return!/[<>"'`&]/.test(v);const ks=Object.keys(v);return ks.every(k=>!/[<>"'`&]|^__proto__$/.test(k)&&(k=='back'&&typeof v[k]=='string'?clean(JSON.parse(v[k]),d+1):clean(v[k],d+1)))};
async function unpack(s){s=s.replace(/\s+/g,'');const m=/^KPYX([01])\.([a-z0-9]+)\.([A-Za-z0-9+/=]+)$/.exec(s);if(!m)throw'这不是完整的备份码，请重新复制整段。';let u;try{u=un64(m[3])}catch{throw'备份码缺了一部分，请重新复制整段。'}if(sum(u)!=m[2])throw'备份码缺了一部分，请重新复制整段。';
 if(m[1]=='1'){if(!window.DecompressionStream)throw'这个浏览器太旧，读不了备份码。';u=await pipe(u,new DecompressionStream('deflate-raw'))}
 let o,r={};try{o=JSON.parse(new TextDecoder().decode(u));for(const k of KEY)if(o[k]){if(!clean(JSON.parse(o[k])))throw 0;r[k]=o[k]}const q=JSON.parse(r.ch_meta),f=Meta.fresh();if(q.v!=2||!Object.keys(q.own).length)throw 0;for(const k in f)if(k in q&&(typeof q[k]!=typeof f[k]||Array.isArray(q[k])!=Array.isArray(f[k])))throw 0}catch{throw'备份码的内容不对，没有导入。'}return r}
const brief=o=>{try{const m=JSON.parse(o.ch_meta),L=Object.values(m.own);return`${L.length} 名英雄，最高 ${Math.max(...L.map(h=>+h.lv||1))} 级，打到第 ${+m.ch||1} 章，金币 ${NUM(+m.gold||0)}`}catch{return'新的开始'}};
// 换存档前先留一份，可以撤回；新存档要是打不开，meta.js 会自动换回来
function swap(o){const old=now();put('ch_undo',JSON.stringify(old));for(const k of KEY)put(k,o[k]);put('ch_try','1');location.reload()}
setTimeout(()=>{try{if(get('ch_try')&&($('goRun')||CardHero.run))put('ch_try',null)}catch{}},2500);
const seg=(k,L)=>`<div class="sg">${L.map(([v,n])=>`<button data-v="${k}:${v}" aria-pressed="${cfg[k]==v}" class="${cfg[k]==v?'on':''}">${n}</button>`).join('')}</div>`,vol=(k,n)=>`<label class="vl"><span>${n}</span><input type="range" min="0" max="100" step="5" value="${cfg[k]}" data-r="${k}"><b>${cfg[k]}</b></label>`,two=(k,on,a='开',b='关')=>`<div class="sg"><button data-v="${k}:1" aria-pressed="${!!on}" class="${on?'on':''}">${a}</button><button data-v="${k}:0" aria-pressed="${!on}" class="${on?'':'on'}">${b}</button></div>`,note=t=>`<p class="note l">${t}</p>`,btn=(a,n,c='')=>`<button class="btn ${c}" data-v="${a}">${n}</button>`;
const full=()=>document.fullscreenEnabled||document.webkitFullscreenEnabled,isF=()=>document.fullscreenElement||document.webkitFullscreenElement;
const PG={
snd:()=>`<h3>声音</h3>${two('sound',!mu.get(),'开','静音')}${vol('all','总音量')}${vol('hit','打击')}${vol('skill','技能和大招')}${vol('ui','金币和界面')}<h3>试听</h3><div class="sg"><button data-v="try:chop">打击</button><button data-v="try:burst">大招</button><button data-v="try:coin">金币</button></div>${note('听不到声音时，先看手机侧面的静音键和媒体音量。')}`,
pic:()=>`<h3>特效</h3>${seg('fx',[[1,'完整'],[0,'简化']])}${note('简化后保留命中反馈和伤害数字，去掉挥砍残影、压暗和镜头推近。')}<h3>震屏</h3>${two('shake',cfg.shake)}<h3>镜头推近</h3>${two('zoom',cfg.zoom)}<h3>清晰度和特效数量</h3>${seg('perf',[['auto','自动'],['high','高'],['mid','中'],['low','省电']])}${note('自动会在变卡时降低清晰度和特效数量。')}<h3>帧率</h3>${seg('fps',[[60,'流畅'],[30,'30 帧省电']])}${full()?`<h3>全屏</h3>${two('full',isF())}`:''}${note('这一页只影响画面，不影响战斗结果。')}`,
war:()=>`<h3>战斗倍速</h3>${seg('spd',[[1,'1 倍'],[2,'2 倍'],[3,'3 倍']])}<h3>自动放技能</h3>${two('auto',Meta.m.auto,'自动','手动')}<h3>伤害数字</h3>${seg('num',[[2,'全部'],[1,'只看重点'],[0,'关']])}${note('重点包括暴击、技能、真实伤害、击杀和合计。')}<h3>技能和被动提示</h3>${seg('tag',[[2,'全部'],[1,'只看技能'],[0,'关']])}<h3>单人出战时自己的血条</h3>${seg('solo',[[1,'屏幕底部'],[0,'头顶']])}${note('两名以上英雄出战时，血条都在头顶。')}<h3>切回游戏时</h3>${seg('hold',[[0,'接着打'],[1,'先停在暂停页']])}`,
sav:()=>{if(ask)return`<h3>${ask.t}</h3>${note(ask.d)}<div class="cmp"><p><small>现在的存档</small>${brief(now())}</p><p><small>换成</small>${ask.o.ch_meta?brief(ask.o):'从头开始，所有英雄和进度清空'}</p></div><div class="row">${btn('no','取消')}${btn('yes',ask.b,'hot')}</div>`;
 const u=get('ch_undo');return`<h3>现在的存档</h3>${note(brief(now())+'。')}${note('存档只在这台设备的这个浏览器里。清理浏览器数据或换手机前，请先备份。')}<h3>备份</h3><div class="row l">${btn('copy','复制备份码','hot')}${btn('file','存成文件')}</div>${code?`<textarea readonly aria-label="备份码" rows="3">${code}</textarea>`:''}<h3>恢复</h3>${inp?`<textarea id="bak" aria-label="粘贴备份码" rows="4" placeholder="把备份码粘贴到这里"></textarea><div class="row l">${btn('load','检查并恢复','hot')}${btn('pick','选备份文件')}${btn('hide','取消')}</div>`:`<div class="row l">${btn('paste','用备份恢复')}</div>`}${u?`<h3>撤回</h3>${note('上次恢复或清空之前的存档还留着：'+brief(JSON.parse(u))+'。')}<div class="row l">${btn('undo','换回那份存档')}</div>`:''}<h3>清空</h3><div class="row l">${btn('wipe','清空存档重新开始','bad')}</div>`},
etc:()=>`<h3>版本</h3>${note(`现在是第 ${News.top} 版。`)}<div class="row l">${btn('news','版本公告')}${btn('ver','检查新版本')}</div><h3>玩法说明</h3>${HELP.map(([q,a])=>`<details class="nw"><summary><span>${q}</span></summary><p class="note l">${a}</p></details>`).join('')}<h3>恢复默认</h3><div class="row l">${btn('def','恢复默认设置')}</div>${note('只重置设置，不动存档。')}`};
const HELP=[['怎么变强？','在“英雄”页给英雄升级、突破，点亮天赋和命座。A 级以上英雄还能装备武器。“装备”和“天赋”页的加成对全队有效。'],['命座是什么？','抽到已经有的英雄，就能点亮 TA 的一层命座，一共六层。'],['站位怎么定？','坦克站前排，战士在两旁，刺客绕后，射手、法师和辅助站后排。英雄会自己走位。'],['看英雄的实时属性','战斗中点英雄，或点左上角的暂停键，可以看属性、来源、冷却和增益。'],['无限深渊怎么玩？','带最多 3 名英雄一直往下打。每 3 层选一次强化，每 10 层有 Boss。强化只在本局有效。'],['训练场有什么用？','可以自定义等级、命座和武器试打，也能英雄对战。不消耗也不影响正式存档。']];
function draw(keep){const d=$('feel'),y=keep?d.scrollTop:0;d.hidden=false;d.innerHTML=`<div class="dt" style="--c:#4a7a9a;--l:#a8e0ff"><h2 class="djt">设置</h2><button class="x" data-v="ok" aria-label="关闭">×</button><div class="sg tb" role="tablist">${TAB.map(([k,n])=>`<button role="tab" data-v="tab:${k}" aria-selected="${tab==k}" class="${tab==k?'on':''}">${n}</button>`).join('')}</div><p class="ms" role="status">${msg}</p>${PG[tab]()}</div>`;d.scrollTop=y;msg=''}
const say=t=>{msg=t;draw(1)},fire=()=>{Feel.keep();dispatchEvent(new Event('feel'))};
const shut=()=>{$('feel').hidden=true;ask=null;code='';inp=0;fire();const f=back;back=null;if(f)f()};
const A={ok:shut,no(){ask=null;draw()},yes(){const o=ask.o;ask=null;try{swap(o)}catch{say('浏览器存不下，存档没有改动。')}},
 async copy(){code=await pack(now());try{await navigator.clipboard.writeText(code);say('已复制备份码。找个地方粘贴保存，例如备忘录。')}catch{say('请长按下面的备份码，全选后复制。');const t=$('feel').querySelector('textarea');if(t)t.select()}},
 async file(){const a=document.createElement('a'),t=new Date(),c=await pack(now());a.href=URL.createObjectURL(new Blob([c],{type:'text/plain'}));a.download=`卡片英雄存档-${t.getFullYear()}-${t.getMonth()+1}-${t.getDate()}.txt`;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),9e3);say('备份文件已生成，请在浏览器的下载里确认。')},
 paste(){inp=1;draw(1);$('bak').focus()},hide(){inp=0;draw(1)},
 async load(){const v=$('bak').value;await take(v)},
 pick(){const i=document.createElement('input');i.type='file';i.accept='.txt,text/plain';i.onchange=async()=>{if(i.files[0])await take(await i.files[0].text())};i.click()},
 undo(){ask={t:'换回之前的存档？',d:'现在的存档会留着，还能再换回来。',b:'换回',o:JSON.parse(get('ch_undo'))};draw()},
 wipe(){ask={t:'清空存档？',d:'清空后可以在这一页撤回一次。为了保险，建议先复制备份码。',b:'确定清空',o:{}};draw()},
 news(){News.open()},ver(){location.reload()},def(){Feel.reset();mu.set(0);Meta.m.auto=1;Meta.save();fire();say('已恢复默认设置。')}};
async function take(s){try{const o=await unpack(s);ask={t:'用这份备份恢复？',d:'现在的存档会留着，可以撤回。',b:'恢复',o};draw()}catch(e){const v=s;say(typeof e=='string'?e:'备份码读不出来，没有导入。');if($('bak'))$('bak').value=v}}
$('feel').addEventListener('click',e=>{const b=e.target.closest('[data-v]');if(!b)return;const[k,v]=b.dataset.v.split(':');if(A[k])return A[k]();
 if(k=='tab'){tab=v;ask=null;return draw()}if(k=='try'){CardHero.wake();return v=='coin'?CardHero.snd('coin'):Feel.play(v)}
 if(k=='sound')mu.set(+v?0:1);else if(k=='auto'){Meta.m.auto=+v;Meta.save()}else if(k=='full'){const E=document.documentElement;try{const p=+v?(E.requestFullscreen||E.webkitRequestFullscreen).call(E):(document.exitFullscreen||document.webkitExitFullscreen).call(document);p&&p.catch(()=>{})}catch{}setTimeout(()=>draw(1),300);return}else cfg[k]=k=='perf'?v:+v;fire();draw(1)});
$('feel').addEventListener('input',e=>{const r=e.target.dataset.r;if(!r)return;cfg[r]=+e.target.value;e.target.nextElementSibling.textContent=cfg[r];Feel.level();Feel.keep()});
return{open(f){back=f||null;ask=null;inp=0;code='';msg='';draw()},bind(m){mu=m},pack,unpack,get shown(){return!$('feel').hidden}}})();
