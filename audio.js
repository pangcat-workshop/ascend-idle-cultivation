/* 放置修仙 音樂與音效
   - 背景音樂：audio/bgm_*.mp3，每首前後各補 0.25 秒循環內容，用 loopStart/loopEnd 無縫重播
   - 音效：audio/sfx_v12.mp3 一個檔裝全部，SFX 表＝[開始秒, 長度秒]；檔頭 0.1 秒處有定位脈衝，用來校正解碼位移
   - 產生腳本：xiuxian-demo/audio/src/（lib.py、music.py、sfx.py、sfx2.py）
   - 瀏覽器規定要先點一下畫面才能出聲，所以第一次觸控/按鍵時才啟動 */
(function(){
const SFX={"sw_sword":[0.2,0.235],"sw_blade":[0.5549,0.294],"sw_spear":[0.9687,0.186],"sw_staff":[1.2746,0.322],"sw_fist":[1.7167,0.149],"hit":[1.986,0.264],"crit":[2.3704,0.384],"kill":[2.8744,0.298],"hurt":[3.292,0.214],"dodge":[3.6261,0.178],"guard":[3.9237,0.203],"down":[4.2468,2.069],"sk_sword":[6.4354,0.276],"sk_blade":[6.8315,0.525],"sk_spear":[7.4762,0.353],"sk_staff":[7.9492,0.488],"sk_fist":[8.5573,0.411],"el_metal":[9.0887,0.395],"el_wood":[9.6033,0.425],"el_water":[10.1479,0.576],"el_fire":[10.8434,0.456],"el_earth":[11.4198,0.401],"buff":[11.9404,0.856],"item":[12.916,0.353],"rare":[13.3888,1.298],"coin":[14.8069,0.344],"pot":[15.2705,0.831],"levelup":[16.222,1.488],"break":[17.8301,3.547],"boss":[21.497,2.983],"quest":[24.6003,2.037],"tp":[26.7577,2.443],"walk_map":[29.3208,0.79],"click":[30.2306,0.11],"open":[30.4602,0.144],"close":[30.7246,0.152],"equip":[30.9963,0.268],"learn":[31.3846,1.883],"rumble":[33.3875,2.591],"burst":[36.0986,1.366],"land":[37.585,0.874]};
const BGM={"sect": 54.33961, "bamboo": 60.95238, "flower": 65.08474, "ruins": 62.60868, "boss": 50.52633};
const PAD=.25,VER='?v=2';
/* 地圖 → 曲子；沒列到的地區用 ruins */
const trackOf=m=>m==='宗門'?'sect':/^竹林/.test(m)?'bamboo':/^(柳樹林|櫻花林)/.test(m)?'flower':'ruins';
/* 同一音效的最短間隔（秒），避免快速戰鬥或 8× 加速時吵成一片 */
const GAP={hit:.07,crit:.12,kill:.1,hurt:.35,dodge:.2,guard:.15,item:.12,rare:.4,levelup:.5,click:.04,el_metal:.25,el_wood:.25,el_water:.25,el_fire:.25,el_earth:.25};
/* 五系技能和護身聲連續施放時：越密集越小聲（最低四成五），新的一聲會讓上一聲提早淡出，不疊成一片 */
const CALM={el_metal:1,el_wood:1,el_water:1,el_fire:1,el_earth:1,buff:1},calm={e:0,t:0,g:{}};
let ac=null,mBus,sBus,sBuf=null,off=0,vb=60,vs=70,want=null,cur=null,busy='',bossT=0,voices=0;
const last={},cache={},pos={};
/* 進遊戲前把音效和全部曲子下載完（算進讀取畫面的進度）；失敗會再試兩次 */
window.__auPend=0;
const down=(f,n)=>fetch('audio/'+f+'.mp3'+VER).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).catch(e=>{if(n<=0)throw e;return new Promise(y=>setTimeout(y,800)).then(()=>down(f,n-1))});
const get=f=>{const ok=window.__ldAdd?window.__ldAdd():()=>{};window.__auPend++;return down(f,2).catch(()=>null).then(a=>{window.__auPend--;ok();return a})};
const raw=get('sfx_v12'),song={};for(const k in BGM)song[k]=get('bgm_'+k);
const gB=()=>(vb/100)**2*1.6,gS=()=>(vs/100)**2*1.6;
const covered=()=>document.getElementById('ldr')||document.getElementById('studio');
function boot(){
  if(!ac){const C=window.AudioContext||window.webkitAudioContext;if(!C)return;
    try{ac=window.__ac||new C()}catch(e){return}
    const lim=ac.createDynamicsCompressor();lim.threshold.value=-8;lim.ratio.value=8;lim.attack.value=.003;lim.release.value=.15;lim.connect(ac.destination);
    mBus=ac.createGain();mBus.gain.value=gB();mBus.connect(lim);sBus=ac.createGain();sBus.gain.value=gS();sBus.connect(lim);
    raw.then(a=>a&&ac.decodeAudioData(a)).then(b=>{if(!b)return;const d=b.getChannelData(0),n=Math.floor(b.sampleRate*.19);let p=0,k=0;for(let i=0;i<n;i++)if(Math.abs(d[i])>p){p=Math.abs(d[i]);k=i}off=k/b.sampleRate-.1;sBuf=b}).catch(()=>{});load('boss').catch(()=>{})/* 頭目曲先備好，隨時能切 */}
  if(ac.state!=='running'&&!document.hidden){const p=ac.resume();p&&p.catch&&p.catch(()=>{})}
}
for(const e of ['pointerup','touchend','click','keydown'])addEventListener(e,boot,true);
/* 瀏覽器允許自動出聲時（或工作坊開頭已點過）不必再等下一次點擊 */
if(window.__ac){if(window.__ac.state==='running')setTimeout(boot,0);else window.__ac.addEventListener('statechange',()=>{if(!ac&&window.__ac.state==='running')boot()})}
document.addEventListener('visibilitychange',()=>{if(!ac)return;const p=document.hidden?ac.suspend():ac.resume();p&&p.catch&&p.catch(()=>{})});

function snd(name,vol){
  const s=SFX[name];if(!s||!sBuf||!vs||ac.state!=='running'||voices>=16||covered())return;
  const t=ac.currentTime;if(t-(last[name]||-9)<(GAP[name]||.06))return;last[name]=t;
  const n=ac.createBufferSource(),g=ac.createGain();n.buffer=sBuf;
  if(/^(sw_|sk_|el_|hit|crit|kill|hurt|dodge)/.test(name))n.playbackRate.value=.94+Math.random()*.12;
  let v=vol==null?1:vol;
  if(CALM[name]){calm.e*=Math.exp(-(t-calm.t)/2.2);calm.t=t;v*=Math.max(.45,1/(1+.35*calm.e));calm.e++;const o=calm.g[name];if(o)o.gain.setTargetAtTime(0,t,.05);calm.g[name]=g}
  g.gain.value=v;n.connect(g);g.connect(sBus);voices++;n.onended=()=>{voices--;g.disconnect()};n.start(t,Math.max(0,s[0]+off),s[1]+.02);
}
/* 施放技能：體修照兵器、靈修照五行，相生技兩系一起響，護身／增益類加一聲靈光 */
const EL={金:'el_metal',木:'el_wood',水:'el_water',火:'el_fire',土:'el_earth'};
snd.cast=(k,id)=>{if(!k)return;const s=k.s||'';
  if(id==='zx'){snd('pot');return}/* 醉仙釀＝喝酒 */
  if(id==='jg'){snd('guard');snd('buff',.7);return}/* 金剛罩 */
  if(/^el_/.test(s)){const e=[...s.slice(3)];e.forEach(x=>snd(EL[x],e.length>1?.75:1))}
  else if(k.self&&!k.rg&&s==='sword')snd('buff');else snd('sk_'+s);
  if(k.self&&/^el_/.test(s))snd('buff',.6)};

/* 背景音樂：換曲淡出淡入，回到同一首會從上次的位置接著播 */
function stop(){if(!cur)return;const c=cur,t=ac.currentTime;cur=null;const L=BGM[c.k];pos[c.k]=(c.at+t-c.t0)%L;
  c.g.gain.cancelScheduledValues(t);c.g.gain.setTargetAtTime(0,t,.35);c.n.stop(t+2);c.n.onended=()=>c.g.disconnect()}
const doing={};
function load(k){if(cache[k])return Promise.resolve(cache[k]);if(doing[k])return doing[k];
  return doing[k]=song[k].then(a=>a||down('bgm_'+k,0).then(x=>(song[k]=Promise.resolve(x),x))).then(a=>ac.decodeAudioData(a.slice(0))).then(b=>{
    for(const o in cache)if(o!=='boss'&&o!==want&&(!cur||o!==cur.k))delete cache[o];/* 解壓後很佔記憶體，只留頭目曲和用得到的曲子 */
    delete doing[k];return cache[k]=b},e=>{delete doing[k];throw e})}
/* 切換地圖前用：這張地圖的曲子備好了沒 */
snd.has=m=>!ac||!vb||!!cache[trackOf(m)];
snd.prep=m=>snd.has(m)?Promise.resolve():load(trackOf(m));
let retry=0;
function music(){
  if(!ac||ac.state!=='running'||busy||document.getElementById('studio'))return;/* 工作坊開頭有自己的音效 */
  const k=vb?want:null;if((cur&&cur.k)===(k||null)||!cur&&!k)return;
  if(!k){stop();return}
  if(ac.currentTime<retry)return;
  busy=k;load(k).then(b=>{busy='';if(want!==k||!vb)return;stop();
    const n=ac.createBufferSource(),g=ac.createGain(),t=ac.currentTime,at=k==='boss'?0:pos[k]||0;n.buffer=b;n.loop=true;n.loopStart=PAD;n.loopEnd=PAD+BGM[k];
    g.gain.setValueAtTime(0,t);g.gain.setTargetAtTime(1,t,k==='boss'?.15:.6);n.connect(g);g.connect(mBus);n.start(t,PAD+at);cur={k,n,g,t0:t,at}}).catch(()=>{busy='';retry=ac.currentTime+15})
}
/* 遊戲每格呼叫：map 地圖名、boss 是否在打頭目、quiet 石像甦醒時先安靜 */
let tk=0;
snd.tick=(map,boss,quiet,b,s)=>{const now=performance.now();if(now-tk<150)return;tk=now;
  b=isFinite(b)?+b:60;s=isFinite(s)?+s:70;
  if(b!==vb||s!==vs){vb=b;vs=s;if(ac){mBus.gain.setTargetAtTime(gB(),ac.currentTime,.05);sBus.gain.setTargetAtTime(gS(),ac.currentTime,.02)}}
  if(boss)bossT=now;const k=quiet?null:bossT&&now-bossT<3000?'boss':trackOf(map);want=k;music()};
snd.leave=()=>{bossT=0};

/* 介面按鈕：依按鈕種類給聲音；施放技能、吃藥、學技能由遊戲內部觸發 */
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('button');if(!b||b.disabled)return;const d=b.dataset,a=d.act||'',x=(d.nx||'').split(':')[0];
  if(b.id==='qsHp'||b.id==='qsMp'||b.id==='brk'||d.cast||d.learn||a==='claimQ'||b.closest('#actBar'))return;
  snd(b.id==='pclose'||b.id==='dclose'||a==='closePop'?'close':d.nav||b.id==='mini'||a==='start'?'open':
    a==='equip'||a==='unequip'||x==='in'||x==='out'?'equip':a==='sell'||a==='sellLow'||a==='sign'||d.day||d.achv||x==='sell'?'coin':
    a==='rebornGo'?'break':d.area||d.tpsub?'tp':'click')},true);
document.addEventListener('change',e=>{if(e.target.dataset&&e.target.dataset.opt==='volSfx')setTimeout(()=>snd('item'),220)});
snd.info=()=>({state:ac&&ac.state,track:cur&&cur.k,want,off,ready:!!sBuf,voices,cached:Object.keys(cache)});
window.__snd=snd;
})();
