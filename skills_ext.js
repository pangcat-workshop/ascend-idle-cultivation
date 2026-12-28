(function(){const G=window.__g,W=G.W;
window.__monPre=(m,dt)=>{if(m.kx||m.ky){const nx=m.x+(m.kx||0),ny=m.y+(m.ky||0);if(!G.solid(Math.floor(nx/G.T),Math.floor(ny/G.T))){m.x=nx;m.y=ny}m.kx=0;m.ky=0}};
window.__mspd=m=>{const s=m.s4;if(!s)return 1;if(s.frz>0)return 0;let k=1;if(s.slow>0)k*=.6;if(s.chill>0)k*=.6;return k};
})();
(function(){
const G=window.__g,W=G.W,SK=G.SKILLS;
const rnd=(a,b)=>a+Math.random()*(b-a),dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const wpn=()=>G.curWpn(),lvOf=id=>G.skLv(id),pl=()=>G.pl;
const chL=()=>wpn()==='spear'?lvOf('ch'):0;
const proc=p=>window.__pf||Math.random()*100<p;
/* ========== 技能定義（槍・棍・拳） ========== */
const def=(id,o)=>{SK[id]=o};



















window.__recalc=(P,wk)=>{if(wk==='spear'){const l=G.S.sk.ch||0;if(l)P.range+=10+2*l}};
/* ========== 自己的特效與延遲事件 ========== */
const E=[],GE=[],DQ=[];
const later=(t,fn)=>DQ.push({t,fn});
const monH=m=>{const a=G.ASSETS[m.key];return((a&&a.h)||32)*(m.sc||(m.elite?1.35:1))};const headY=m=>m.y-monH(m);
const midY=m=>m.y-Math.max(14,monH(m)*.45);
const alive=m=>m&&!m.dying&&m.hp>0;
const hit=(m,mult,c,sid)=>{if(alive(m))G.hitMon(m,mult,c,sid)};
const hand=()=>({x:pl().x+W.face*10,y:pl().y-22});
function lineTargets(t,max,extra){const p=pl(),dx=t.x-p.x,dy=t.y-p.y,L=Math.hypot(dx,dy)||1,ux=dx/L,uy=dy/L,pt=L;const out=[t];
  W.mons.filter(m=>m!==t&&alive(m)).map(m=>{const rx=m.x-p.x,ry=m.y-p.y,pr=rx*ux+ry*uy,pe=Math.abs(rx*uy-ry*ux);return{m,pr,pe}}).filter(o=>o.pr>=pt-4&&o.pr<=pt+(extra||150)&&o.pe<=26).sort((a,b)=>a.pr-b.pr).forEach(o=>{if(out.length<max)out.push(o.m)});return out}
function farPoint(list,over){const p=pl(),last=list[list.length-1],dx=last.x-p.x,dy=last.y-p.y,L=Math.hypot(dx,dy)||1;return{x:last.x+dx/L*(over||28),y:midY(last)+dy/L*(over||28)}}
const SPC=['#fffdf0','#fff0b8','#ffd060','#c08018'];
function beam(x0,y0,x1,y1,o){o=o||{};E.push({k:'beam',x0,y0,x1,y1,w:o.w||6,pal:o.pal||SPC,t:-(o.delay||0),life:o.life||.22,head:o.head!==false,dim:o.dim||(o.pal&&o.pal!==SPC&&o.pal[0]!=='#ffffff'?1:.55)})}
function burst(x,y,c,n,sp){G.parts(x,y,c,n||10,sp||120,.4,3)}
function ring(x,y,r,c,o){o=o||{};GE.push({k:'ring',x,y,r,c,t:-(o.delay||0),life:o.life||.45,w:o.w||3})}
function flash(x,y,r,c,o){o=o||{};E.push({k:'flash',x,y,r,c,t:-(o.delay||0),life:o.life||.18,a:o.a||1})}
function wedge(x0,y0,x1,y1,w,o){o=o||{};E.push({k:'wedge',x0,y0,x1,y1,w,t:-(o.delay||0),life:o.life||.3,a:o.a||.6})}
function txt(x,y,s,c){G.float(x,y,s,c)}
/* ========== 施放前檢查 ========== */
window.__canCast=(id,manual)=>{
  if(id==='zb'&&!(D.T>0)){if(manual)G.toast('要先喝「醉仙釀」才能施放醉八仙');return false}
  return true};
/* ========== 主動技能 ========== */
window.__castExt=(id,t,lv)=>{const p=pl();
  if(!t||!alive(t))t=G.nearestMon(400);
  if(t)W.face=t.x>=p.x?1:-1;
  /* ---- 刀（原型特效之上再加一層） ---- */
  if(id==='xr'&&t){const fx=t.x,fy=midY(t);flash(fx,fy,30,'#ff3040');later(.05,()=>{E.push({k:'kx',x:fx,y:fy,a:W.face*-.7,t:0,life:.26,L:34});G.parts(fx,fy,'#ff2a40',14,150,.4,3)})}
  if(id==='lh'&&t){const h=hand();E.push({k:'rcres',x0:h.x,y0:h.y,x1:t.x+W.face*60,y1:midY(t),t:0,life:.45});later(.1,()=>{flash(t.x,midY(t),36,'#ff2050');E.push({k:'kx',x:t.x,y:midY(t),a:.8,t:0,life:.3,L:40});E.push({k:'kx',x:t.x,y:midY(t),a:-.8,t:.04,life:.3,L:40})})}
  if(id==='yx'&&t){for(let i=0;i<22;i++)E.push({k:'bdrop',x0:t.x,y0:midY(t),a:i*.9,r:rnd(14,30),t:-i*.02,life:.55+rnd(0,.15)});later(.5,()=>{E.push({k:'rcol',x:p.x,y:p.y,w:12,c:'#ff9aa8',t:0,life:.5});ring(p.x,p.y,40,'#ff5070',{life:.5})})}
  if(id==='dm'&&t){later(.12,()=>{E.push({k:'bcol',x:t.x,y:t.y,t:0,life:.5});GE.push({k:'crack',x:t.x,y:t.y,n:13,c:'#ff2030',t:0,life:1.6});ring(t.x,t.y,84,'#ff1a36',{w:5,life:.55});ring(t.x,t.y,56,'#ff3a50',{delay:.05,w:4});ring(t.x,t.y,32,'#ff7080',{delay:.1});
      for(let i=0;i<55;i++){const a=-Math.PI/2+(Math.random()-.5)*.7,sp=150+Math.random()*140;E.push({k:'bup',x:t.x+(Math.random()-.5)*20,y:t.y,vx:Math.cos(a)*sp*.6,vy:Math.sin(a)*sp,r:1.1+Math.random()*1.4,t:-Math.random()*.2,life:.45+Math.random()*.2})}
      dust(t.x,t.y,22);if(G.S.shake)W.shake=.22;W.hs=Math.max(W.hs,.07)})}
  if(id==='lz'){E.push({k:'rspin',t:0,life:.6,dir:W.face});GE.push({k:'ring',x:p.x,y:p.y,r:100,c:'#ff2030',t:0,life:.6,w:5});GE.push({k:'ring',x:p.x,y:p.y,r:70,c:'#ffb0b8',t:-.1,life:.5,w:3});for(let i=0;i<30;i++){const q=i/30*6.283;W.blood.push({x:p.x+Math.cos(q)*30,y:p.y+Math.sin(q)*14,z:rnd(10,24),vx:Math.cos(q)*rnd(60,120),vy:Math.sin(q)*rnd(30,60),vz:rnd(80,180),s:Math.random()<.4?3:2})}}
  /* ---- 槍 ---- */
  if(id==='ly'&&t){const d=dist(t,p),stop=Math.max(0,d-(G.P.range-4));const dx=(t.x-p.x)/(d||1),dy=(t.y-p.y)/(d||1);
    const x0=p.x,y0=p.y,x1=p.x+dx*stop,y1=p.y+dy*stop;Dash={x0,y0,x1,y1,t:0,T:.16,hold:.3,back:0};window.__dashing=true;
    E.push({k:'boom',ang:Math.atan2(dy,dx),t:0,life:.42});
    later(.15,()=>{const L=lineTargets(t,3),f=farPoint(L,36),h={x:x1+W.face*10,y:y1-22};
      L.forEach((m,i)=>later(i*.03,()=>{hit(m,1.6+.2*lv,'#ffe9a8',id);flash(m.x,midY(m),22,'#ffe080',{a:.6});burst(m.x,midY(m),'#ffe9a8',10,140)}));
      if(G.S.shake)W.shake=.12;W.hs=Math.max(W.hs,.05)})}
  if(id==='lb'&&t){const L0=lineTargets(t,3);for(let i=0;i<42;i++)later(.05+i*.015,()=>{const tt=alive(t)?t:G.nearestMon(200);if(!tt)return;const L=lineTargets(tt,3),h=hand(),f0=farPoint(L,22+rnd(0,16)),j=rnd(-9,9),ba=Math.atan2(f0.y-h.y,f0.x-h.x)+[-.17,.12,-.05,.17,.04,-.12,.09,-.15,.14,-.08,0,.16,-.13,.06][i%14]+rnd(-.02,.02),bl=Math.hypot(f0.x-h.x,f0.y-h.y),f={x:h.x+Math.cos(ba)*bl,y:h.y+Math.sin(ba)*bl};
      const sh=rnd(-6,6);beam(h.x-W.face*rnd(0,8),h.y+sh,f.x,f.y+sh,{w:rnd(1.8,2.8),life:.14,pal:i%2?['#ffffff','#ffe8f0','#ffb0c8','#c05080']:SPC});
      if(i%7===3)for(const m of L){hit(m,.45+.05*lv,i%2?'#ffd0e0':'#fff0b8',id)}if(i%3===0)petals(tt.x,midY(tt)+j,3)})}
  if(id==='cy'&&t){const p0=hand();E.push({k:'charge',x:p0.x,y:p0.y,t:0,life:.14});
    later(.12,()=>{const L=lineTargets(t,3,170),h=hand(),f=farPoint(L,60);beam(h.x,h.y,f.x,f.y,{w:7,life:.42});E.push({k:'sun',x:f.x,y:f.y,t:0,life:.5,a:.55});
      E.push({k:'cloud',x0:h.x,y0:h.y,x1:f.x,y1:f.y,t:0,life:.5});
      L.forEach(m=>{const tier=m.boss?3:m.elite?2:1,mul=[1,1.3,1.6][tier-1];hit(m,(2+.25*lv)*mul*(G.setOn('pz',4)?1.3:1),'#fff6c0',id);if(tier>1)txt(m.x,m.y-62,'體型 ×'+mul,'#ffe080');flash(m.x,midY(m),28,'#fff0a0');burst(m.x,midY(m),'#fff0b8',14,180)});
      if(G.S.shake)W.shake=.18;W.hs=Math.max(W.hs,.07)})}
  /* ---- 棍 ---- */
  if(id==='zh'&&t){later(.12,()=>{E.push({k:'smash',x:t.x,y:t.y,t:0,life:.35});GE.push({k:'crack',x:t.x,y:t.y,n:9,c:'#d8b060',t:0,life:1.2});ring(t.x,t.y,60,'#ffd870');ring(t.x,t.y,36,'#ffffff',{delay:.05});
      hit(t,1.5+.15*lv,'#ffe08a',id);dust(t.x,t.y,14);if(alive(t)){t.stun=1+.1*lv;txt(t.x,t.y-64,'擊暈','#ffe060')}if(G.S.shake)W.shake=.15;W.hs=Math.max(W.hs,.06)})}
  if(id==='hs'&&t){E.push({k:'sweep',face:W.face,t:0,life:.34,r:52,c:'#e8d090'});
    later(.1,()=>{hit(t,1.4+.15*lv,'#ffe08a',id);flash(t.x,midY(t),26,'#ffe8a0');burst(t.x,midY(t),'#ffe8a0',12,150);knock(t,90)})}
  if(id==='sj'&&t){later(.1,()=>{const h=hand();beam(h.x,h.y,t.x+W.face*8,midY(t),{w:8,life:.2,pal:['#ffffff','#f0f0e0','#b8c0c8','#505860']});
      hit(t,1.3+.1*lv,'#d0d8e0',id);shards(t);if(alive(t)){if(!t.sjT)t.def0=t.def;t.def=t.def0*(1-(.2+.04*lv));t.sjT=6;txt(t.x,t.y-64,'碎甲 體防 -'+(20+4*lv)+'%','#c8d0e0')}flash(t.x,midY(t),24,'#e8f0ff')})}
  if(id==='fj'){E.push({k:'vortex',t:0,life:.7});for(let i=0;i<2;i++)E.push({k:'sweep',face:W.face*(i?-1:1),t:-i*.12,life:.34,r:60,c:i?'#c8f0d8':'#e8d090',full:1});
    later(.12,()=>{for(const m of W.mons)if(alive(m)&&dist(m,p)<=80){hit(m,1.1+.15*lv,'#d8f0c0',id);knock(m,60);dust(m.x,m.y,6)}});leaves(p.x,p.y,24)}
  /* ---- 拳 ---- */
  if(id==='bs'&&t){const h0=hand();for(let i=0;i<12;i++){const q=i/12*6.283;E.push({k:'gin',x:h0.x,y:h0.y,a:q,t:-i*.006,life:.14})}
    later(.12,()=>{const h=hand();E.push({k:'fist',x0:h.x,y0:h.y,x1:t.x-W.face*4,y1:midY(t),t:0,life:.34,s:1.6,big:1});
      later(.1,()=>{hit(t,1.4+.15*lv,'#ffe08a',id);const fx=t.x-W.face*4,fy=midY(t);
        E.push({k:'fimp',x:fx,y:fy,face:W.face,t:0,life:.45});burst(fx,fy,'#ffd870',18,160);
        addShield(G.P.hp*(4+lv)/100,'崩山');if(G.S.shake)W.shake=.22;W.hs=Math.max(W.hs,.08)})})}
  if(id==='zx'){D.T=10;D.pool=0;D.tick=1;E.push({k:'gourd',t:0,life:.9});later(.35,()=>{mist(16);txt(p.x,p.y-70,'醉仙釀','#ff9ac8')});}
  if(id==='zb'){const cut=D.pool/2;D.pool-=cut;E.push({k:'eight',t:0,life:1});mist(10);txt(p.x,p.y-72,'酒勁減半 -'+Math.round(cut),'#ffb0d8')}
  if(id==='jg'){W.shield*=2;if(W.shield>0)W.shieldT=Math.max(W.shieldT,5);J.T=3;J.lv=lv;E.push({k:'jgin',t:0,life:1.4});for(let i=0;i<16;i++)E.push({k:'gather',a:i/16*6.283,t:-i*.01,life:.35});txt(p.x,p.y-70,W.shield>0?'護盾 ×2':'金剛罩','#ffe080')}
  if(id==='kt'){const amt=W.shield;W.shield=0;W.shieldT=0;later(.16,()=>{E.push({k:'pillar',x:p.x,y:p.y,t:0,life:.6,big:amt>0});GE.push({k:'crack',x:p.x+W.face*14,y:p.y,n:12,c:'#ffd060',t:0,life:2.2});
      ring(p.x,p.y,110,'#ffd060',{life:.55,w:5});ring(p.x,p.y,70,'#ffffff',{delay:.06});dust(p.x,p.y,20);
      for(const m of W.mons)if(alive(m)&&dist(m,p)<=90){hit(m,1+.1*lv,'#fff0a0',id);if(amt>0)hit(m,amt/Math.max(1,G.P.atk),'#fff0a0');flash(m.x,midY(m),20,'#ffe080');knock(m,30)}
      if(amt>0)txt(p.x,p.y-80,'開天 +'+Math.round(amt),'#ffe080');if(G.S.shake)W.shake=.25;W.hs=Math.max(W.hs,.08)})}
};
/* ========== 普攻與被動 ========== */
window.__basicHit=m=>{const wk=wpn(),p=pl();
  if(wk==='spear'){const f4=G.hasUq('cy_ying')&&(W.cyN=(W.cyN||0)+1)%4===0;if(f4)txt(m.x,m.y-76,'長虹','#ff8a3a');const h=hand();beam(h.x,h.y,m.x+W.face*14,midY(m),{w:4,life:.14});
    if((f4||lvOf('tj'))&&(f4||proc(15+5*lvOf('tj')+(G.setOn('pz',3)?20:0)))){const L=lineTargets(m,3).slice(1);const f=farPoint([m].concat(L),40);beam(h.x,h.y,f.x,f.y,{w:6,life:.24,pal:['#ffffff','#e0f0ff','#90c8ff','#2a5aa0']});txt(m.x,m.y-62,'透甲','#a8d8ff');for(const o of L){hit(o,.6+.08*lvOf('tj'),'#c8e8ff','tj');flash(o.x,midY(o),18,'#c8e8ff')}}
    if((f4||lvOf('ds'))&&(f4||proc(15+5*lvOf('ds'))))later(.16,()=>{if(!alive(m))return;window.__motion('atk4',1.6);const h2=hand();later(.07,()=>{beam(h2.x,h2.y-3,m.x+W.face*16,midY(m)-3,{w:5,life:.16});E.push({k:'star',x:m.x,y:midY(m),t:0,life:.4});hit(m,.5+.1*lvOf('ds'),'#fff0a0','ds');txt(m.x,m.y-62,'點星','#ffe080')})})}
  if(wk==='staff'){dust(m.x,m.y,4);flash(m.x,midY(m),14,'#ffe8a0')}
  if(wk==='fist'){const h=hand();E.push({k:'fist',x0:h.x,y0:h.y,x1:m.x-W.face*4,y1:midY(m),t:0,life:.22,s:1});later(.08,()=>{flash(m.x,midY(m),30,'#fff0b0');burst(m.x,midY(m),'#ffd870',16,170);dust(m.x,m.y,8)})}
};
window.__hurt=(m,d)=>{const p=pl(),wk=wpn();
  if(wk==='staff'&&lvOf('xj')&&proc(5+2*lvOf('xj'))){txt(p.x,p.y-52,'卸勁','#ffe080');E.push({k:'parry',t:0,life:.3});return 0}
  if(wk==='fist'){if(lvOf('bh'))d*=1-(.05+.03*lvOf('bh'));if(J.T>0)d*=1-(.2+.04*J.lv);
    if(lvOf('jl')&&proc(10+3*lvOf('jl'))&&alive(m)){window.__motion('atk4',1.6);later(.1,()=>{const h=hand();E.push({k:'fist',x0:h.x,y0:h.y,x1:m.x,y1:midY(m),t:0,life:.16,s:.7});later(.06,()=>{hit(m,.8+.1*lvOf('jl'),'#ffe08a','jl');flash(m.x,midY(m),18,'#fff0b0');addShield(G.P.hp*(2+.5*lvOf('jl'))/100,'借力')})})}}
  return d};
window.__hurt2=(m,d)=>{if(D.T>0&&wpn()==='fist'){const half=d*.5;D.pool+=half;bubbles(3);return d-half}return d};
/* ========== 狀態 ========== */
let Dash=null;const D={T:0,pool:0,tick:1},J={T:0,lv:1};
function addShield(a,label){W.shield=(W.shield||0)+a;W.shieldT=5;txt(pl().x,pl().y-70,label+' 盾 +'+Math.round(a),'#ffe080');for(let i=0;i<10;i++){const q=i/10*6.283;E.push({k:'gather',a:q,t:-i*.015,life:.35})}}
function knock(m,d,nc){if(!alive(m))return;const p=pl(),dx=m.x-p.x,dy=m.y-p.y,L=Math.hypot(dx,dy)||1;m.kb={vx:dx/L*d*4,vy:dy/L*d*4*.6,t:.25,hit:[],nc:!!nc};m.kret=1.2}
function rocks(m,n){for(let i=0;i<n;i++){const q=rnd(-2.8,-.35);W.fx.push({k:'spark',x:m.x+rnd(-6,6),y:m.y-6,vx:Math.cos(q)*rnd(50,150),vy:Math.sin(q)*rnd(60,170),t:0,life:rnd(.5,.8),c:['#8a6a40','#b89060','#5a4028','#ffd070'][i%4]})}}
function dust(x,y,n){for(let i=0;i<n;i++)W.parts.push({x:x+rnd(-10,10),y:y-rnd(0,6),vx:rnd(-50,50),vy:rnd(-30,0),t:0,life:rnd(.4,.7),c:Math.random()<.5?'#a08a60':'#706048',s:3})}
function petals(x,y,n){for(let i=0;i<n;i++)W.parts.push({x,y,vx:W.face*rnd(20,120),vy:rnd(-60,30),t:0,life:rnd(.4,.7),c:Math.random()<.5?'#ffffff':'#ffc0d8',s:Math.random()<.4?3:2})}
function leaves(x,y,n){for(let i=0;i<n;i++){const a=Math.random()*6.283;W.parts.push({x:x+Math.cos(a)*50,y:y-14+Math.sin(a)*24,vx:-Math.sin(a)*140,vy:Math.cos(a)*60,t:0,life:rnd(.4,.7),c:Math.random()<.5?'#b8e8a0':'#e8f0d0',s:2})}}
function shards(m){for(let i=0;i<12;i++){const q=rnd(-2.6,-.5);W.fx.push({k:'spark',x:m.x,y:midY(m),vx:Math.cos(q)*rnd(40,110)*(Math.random()<.5?1:-1),vy:Math.sin(q)*rnd(40,110),t:0,life:rnd(.4,.7),c:['#c8d0d8','#8a949e','#e8eef2'][i%3]})}}
function mist(n){const p=pl();for(let i=0;i<n;i++)W.parts.push({x:p.x+rnd(-14,14),y:p.y-30+rnd(-10,10),vx:rnd(-20,20),vy:rnd(-40,-10),t:0,life:rnd(.6,1),c:Math.random()<.5?'#ff9ac8':'#c890ff',s:3})}
function bubbles(n){const p=pl();for(let i=0;i<n;i++)W.parts.push({x:p.x+rnd(-10,10),y:p.y-40,vx:rnd(-10,10),vy:rnd(-40,-20),t:0,life:.8,c:'#d8a0ff',s:2})}
window.__step=dt=>{const p=pl();
  for(const q of DQ)q.t-=dt;for(const q of DQ.filter(q=>q.t<=0)){q.done=1;q.fn()}for(let i=DQ.length-1;i>=0;i--)if(DQ[i].done)DQ.splice(i,1);
  for(const e of E)e.t+=dt;for(let i=E.length-1;i>=0;i--)if(E[i].t>=E[i].life)E.splice(i,1);
  for(const e of GE)e.t+=dt;for(let i=GE.length-1;i>=0;i--)if(GE[i].t>=GE[i].life)GE.splice(i,1);
  if(Dash){const d=Dash;d.t+=dt;let u;const h={x:d.x1,y:d.y1};
    if(d.t<d.T){u=d.t/d.T;p.x=d.x0+(d.x1-d.x0)*u;p.y=d.y0+(d.y1-d.y0)*u;if(d.t-(d.la||-1)>.04){d.la=d.t;E.push({k:'after',x:p.x,y:p.y,face:W.face,fr:window.__foxFrame(),t:0,life:.25})}}
    else if(d.t<d.T+d.hold){p.x=d.x1;p.y=d.y1}
    else if(d.t<d.T+d.hold+d.back){u=(d.t-d.T-d.hold)/d.back;p.x=d.x1+(h.x-d.x1)*u;p.y=d.y1+(h.y-d.y1)*u}
    else{Dash=null;window.__dashing=false}}
  for(const m of W.mons){if(m.stun>0&&m.pin)m.stun-=dt;
    if(m.sjT>0){m.sjT-=dt;if(m.sjT<=0){m.def=m.def0;m.sjT=0}}
    if(m.kb){const k=m.kb;k.t-=dt;m.kx=(m.kx||0)+k.vx*dt;m.ky=(m.ky||0)+k.vy*dt;k.vx*=.86;k.vy*=.86;if(Math.random()<.6)dust(m.x,m.y,1);
      if(lvOf('zy')&&wpn()==='staff'&&!k.nc&&k.hit.length<2)for(const o of W.mons)if(o!==m&&alive(o)&&alive(m)&&!k.hit.includes(o)&&dist(o,m)<24){k.hit.push(o);const mul=.5+.1*lvOf('zy');hit(o,mul,'#ffd070','zy');hit(m,mul,'#ffd070','zy');E.push({k:'clash',x:(o.x+m.x)/2,y:(o.y+m.y)/2-16,t:0,life:.3});txt((o.x+m.x)/2,o.y-60,'震岳','#ffd070');ring(o.x,o.y,30,'#ffd070',{life:.3});if(!o.kb)knock(o,30,1)}
      if(k.t<=0)m.kb=null}
    else if(m.kret>0){m.kret-=dt;if(m.kret<.6){const s=Math.min(1,dt*3);m.kx=(m.kx||0)*(1-s);m.ky=(m.ky||0)*(1-s)}if(m.kret<=0){m.kx=0;m.ky=0}}}
  if(J.T>0)J.T-=dt;
  if(D.T>0){D.T-=dt;D.tick-=dt;if(Math.random()<dt*6)bubbles(1);
    if(D.tick<=0||D.T<=0){D.tick+=1;const r=Math.max(1,Math.ceil(D.T)),pay=D.T<=0?D.pool:D.pool/r;if(pay>0){D.pool-=pay;G.S.hp-=pay;txt(p.x+rnd(-6,6),p.y-44,'-'+Math.max(1,Math.round(pay)),'#c890ff')}if(D.T<=0)D.pool=0}}
};
/* ========== 繪圖 ========== */
function drawBeam(c,e,ox,oy){const k=e.t/e.life,ext=Math.min(1,k*6),fade=(k<.4?1:1-(k-.4)/.6)*(e.dim||1),P=e.pal;
  const x0=e.x0-ox,y0=e.y0-oy,dx=e.x1-e.x0,dy=e.y1-e.y0,L=Math.hypot(dx,dy)||1,a=Math.atan2(dy,dx);
  c.save();c.translate(x0,y0);c.rotate(a);c.globalCompositeOperation='lighter';const len=L*ext;
  const lay=(w,col,al,blur)=>{c.globalAlpha=al*fade;c.fillStyle=col;c.shadowColor=col;c.shadowBlur=blur;c.beginPath();c.moveTo(0,-w*.25);c.lineTo(len-w*1.6,-w*.5);c.lineTo(len+w*1.2,0);c.lineTo(len-w*1.6,w*.5);c.lineTo(0,w*.25);c.closePath();c.fill()};
  lay(e.w*2.2,P[3],.35,10);lay(e.w*1.5,P[2],.6,8);lay(e.w,P[1],.85,6);lay(e.w*.45,P[0],1,4);
  if(e.head&&ext>=1){c.globalAlpha=fade;c.fillStyle=P[0];c.shadowColor=P[2];c.shadowBlur=14;c.beginPath();c.moveTo(len+e.w*2.4,0);c.lineTo(len,-e.w*.9);c.lineTo(len-e.w*.6,0);c.lineTo(len,e.w*.9);c.closePath();c.fill()}
  // 速度線
  c.globalAlpha=.6*fade;c.strokeStyle=P[1];c.lineWidth=1;for(let i=0;i<4;i++){const yy=(i-1.5)*e.w*.9,s=((i*37)%20)/20*len*.3;c.beginPath();c.moveTo(s+len*.2,yy);c.lineTo(s+len*.6,yy);c.stroke()}
  c.restore()}
function crescent(c,r,th){c.beginPath();c.arc(0,0,r,-1.3,1.3);c.arc(-r*th,0,r*(1-th*.4),1.2,-1.2,true);c.closePath()}
window.__drawGround=(c,ox,oy)=>{
  for(const e of GE){if(e.t<0)continue;const k=e.t/e.life;
    if(e.k==='ring'){c.save();c.globalCompositeOperation='lighter';c.globalAlpha=(1-k)*.9;c.strokeStyle=e.c;c.shadowColor=e.c;c.shadowBlur=12;c.lineWidth=e.w*(1-k)+1;const r=e.r*(.25+.75*Math.sqrt(k));c.beginPath();c.ellipse(e.x-ox,e.y-oy,r,r*.45,0,0,7);c.stroke();c.restore()}
    if(e.k==='bsplat'){c.save();c.globalAlpha=Math.min(1,(1-k)*1.5)*.85;c.fillStyle='#7a0410';c.beginPath();c.ellipse(e.x-ox,e.y-oy,e.r*(.6+.4*Math.min(1,k*8)),e.r*.45,0,0,7);c.fill();c.restore()}
    if(e.k==='crack'){if(!e.g){let sd=(Math.abs(e.x*7.3+e.y*3.1)|0)%9973+1;const R=()=>(sd=(sd*16807)%2147483647)/2147483647;e.g=[];const sc=.8+e.n*.05;
        const ray=(x,y,a,len,w0,dep)=>{const pts=[[x,y,w0]];let ang=a,L=0,cx=x,cy=y;const seg=4+(R()*3|0);for(let j=1;j<=seg;j++){ang+=(R()-.5)*.7;const sl=len/seg*(.7+R()*.6);cx+=Math.cos(ang)*sl;cy+=Math.sin(ang)*sl*.55;L+=sl;pts.push([cx,cy,w0*(1-j/seg)+.3]);
          if(dep<2&&j<seg&&R()<.45)ray(cx,cy,ang+(R()<.5?-1:1)*(.5+R()*.5),len*(.35+R()*.25),w0*(1-j/seg)*.7,dep+1)}e.g.push({p:pts,d:dep})};
        for(let i=0;i<e.n;i++){const a=i*6.283/e.n+(R()-.5)*.4;ray(0,0,a,(26+R()*26)*sc,4.4,0)}
        e.rk=[];for(let i=0;i<10;i++)e.rk.push([R()*6.283,10+R()*34*sc,1.5+R()*2.5,R()])}
      const X=e.x-ox,Y=e.y-oy,grow=Math.min(1,k*1.4/.18),fade=k<.15?1:Math.pow(1-(k-.15)/.85,1.3),glow=0;
      c.save();c.translate(X,Y);
      // 中央凹陷
      c.globalAlpha=fade*.75;let rg=c.createRadialGradient(0,0,0,0,0,16);rg.addColorStop(0,'#100a04');rg.addColorStop(1,'rgba(16,10,4,0)');c.fillStyle=rg;c.save();c.scale(1,.42);c.beginPath();c.arc(0,0,16,0,7);c.fill();c.restore();
      const path=(pts,n,wm)=>{// 依粗細畫成尖細的多邊形
        const L=[],Rr=[];for(let j=0;j<n;j++){const[a0,b0,w]=pts[j],q=pts[Math.min(j+1,pts.length-1)],pq=pts[Math.max(j-1,0)];let dx=q[0]-pq[0],dy=q[1]-pq[1];const d=Math.hypot(dx,dy)||1;dx/=d;dy/=d;L.push([a0-dy*w*wm,b0+dx*w*wm*.6]);Rr.push([a0+dy*w*wm,b0-dx*w*wm*.6])}
        c.beginPath();c.moveTo(L[0][0],L[0][1]);for(const q of L)c.lineTo(q[0],q[1]);for(let j=Rr.length-1;j>=0;j--)c.lineTo(Rr[j][0],Rr[j][1]);c.closePath()};
      for(const r of e.g){const n=Math.max(2,Math.ceil(r.p.length*Math.min(1,grow*(r.d?1.6:1)-r.d*.3)));if(n<2||grow<r.d*.25)continue;
        c.globalAlpha=fade*.85;c.fillStyle='#1a1006';path(r.p,n,.65);c.fill();
        c.globalAlpha=fade*.5;c.fillStyle='rgba(255,230,180,.35)';c.save();c.translate(0,.8);path(r.p,n,.25);c.fill();c.restore()}
      c.globalCompositeOperation='source-over';
      // 碎石
      for(const[a,d,sz,v]of e.rk){const u=Math.min(1,k*3),h=Math.sin(Math.PI*u)*(8+v*10),rx=Math.cos(a)*d*(.5+u*.5),ry=Math.sin(a)*d*.42*(.5+u*.5)-h;c.globalAlpha=fade;c.fillStyle='#5a4628';c.fillRect(rx-sz/2,ry-sz/2,sz,sz);c.fillStyle='#8a7048';c.fillRect(rx-sz/2,ry-sz/2,sz/2,sz/2)}
      c.restore()}}
  // 護盾、醉酒地面光
  const p=pl();if(false&&W.shield>0){c.save();c.globalCompositeOperation='lighter';c.globalAlpha=.35+.1*Math.sin(W.t*6);c.strokeStyle='#ffd060';c.lineWidth=2;c.beginPath();c.ellipse(p.x-ox,p.y-oy+1,20,7,0,0,7);c.stroke();c.restore()}
};
window.__drawFx=(c,ox,oy)=>{const p=pl(),t=W.t;
  // 怪物狀態：暈眩星、破甲
  for(const m of W.mons){if(!alive(m))continue;const hy=headY(m)-oy-14,mx=m.x-ox;
    if(m.stun>0&&!(m.s4&&m.s4.frz>0)){c.save();for(let i=0;i<3;i++){const a=t*5+i*2.094,x=mx+Math.cos(a)*14,y=hy+Math.sin(a)*5;c.globalAlpha=Math.sin(a)>0?1:.6;star(c,x,y,5,'#ffe060')}c.restore()}
    if(m.sjT>0){c.save();c.globalAlpha=.9;const x=mx+16,y=hy+2;c.fillStyle='#111';c.fillRect(x-5,y-6,11,12);c.fillStyle='#9aa6b2';c.fillRect(x-4,y-5,9,10);c.fillStyle='#d8e0e8';c.fillRect(x-4,y-5,9,2);c.strokeStyle='#e04040';c.lineWidth=1.5;c.beginPath();c.moveTo(x-1,y-6);c.lineTo(x+2,y-1);c.lineTo(x-1,y+2);c.lineTo(x+1,y+6);c.stroke();c.restore()}}
  // 殘影
  for(const e of E)if(e.k==='after'&&e.t>=0)window.__ghost(c,e.x-ox,e.y-oy,e.face,.25*(1-e.t/e.life),'#ffd060',e.fr.k,e.fr.f);
  for(const e of E){if(e.t<0)continue;const k=e.t/e.life;
    if(e.k==='beam')drawBeam(c,e,ox,oy);
    else if(e.k==='meteor'){const u=Math.min(1,k/.4),x=e.x0+(e.x1-e.x0)*u-ox,y=e.y0+(e.y1-e.y0)*u-oy,a=Math.atan2(e.y1-e.y0,e.x1-e.x0),L=Math.max(30,Math.hypot(e.x1-e.x0,e.y1-e.y0)*u);
      c.save();c.globalCompositeOperation='lighter';c.translate(x,y);c.rotate(a);const f=k<.4?1:1-(k-.4)/.6;
      for(const[w,col,al]of[[48,'#a06a10',.18],[32,'#f0c050',.22],[16,'#fff0b8',.3]]){c.globalAlpha=al*f;c.fillStyle=col;c.shadowColor=col;c.shadowBlur=12;c.beginPath();c.moveTo(10,0);c.lineTo(0,-w/2);c.lineTo(-L,0);c.lineTo(0,w/2);c.closePath();c.fill()}
      c.globalAlpha=f*.6;c.fillStyle='#fff';c.beginPath();c.arc(2,0,5,0,7);c.fill();c.restore();if(k<.4&&Math.random()<.8)G.parts(x+ox,y+oy,'#ffe08a',2,60,.4,2)}
    else if(e.k==='flash'){c.save();c.globalCompositeOperation='lighter';const r=e.r*(.4+.8*k);c.globalAlpha=(1-k)*(e.a||1);const g=c.createRadialGradient(e.x-ox,e.y-oy,0,e.x-ox,e.y-oy,r);g.addColorStop(0,'#ffffff');g.addColorStop(.35,e.c);g.addColorStop(1,'#0000');c.fillStyle=g;c.beginPath();c.arc(e.x-ox,e.y-oy,r,0,7);c.fill();
      c.strokeStyle='#fff';c.lineWidth=1.5;for(let i=0;i<4;i++){const a=i*1.571+.785;c.beginPath();c.moveTo(e.x-ox+Math.cos(a)*r*.3,e.y-oy+Math.sin(a)*r*.3);c.lineTo(e.x-ox+Math.cos(a)*r*1.1,e.y-oy+Math.sin(a)*r*1.1);c.stroke()}c.restore()}
    else if(e.k==='charge'){c.save();c.globalCompositeOperation='lighter';c.globalAlpha=k;const r=26*(1-k)+4;c.strokeStyle='#ffe080';c.lineWidth=2;c.shadowColor='#ffd060';c.shadowBlur=10;c.beginPath();c.arc(e.x-ox,e.y-oy,r,0,7);c.stroke();c.restore()}
    else if(e.k==='sun'){c.save();c.globalCompositeOperation='lighter';c.translate(e.x-ox,e.y-oy);c.rotate(k*1.2);const r=20+40*Math.sqrt(k);c.globalAlpha=(1-k)*(e.a||1);for(let i=0;i<12;i++){c.rotate(Math.PI/6);c.fillStyle=i%2?'#ffd060':'#fff6c8';c.beginPath();c.moveTo(0,-2);c.lineTo(r*(i%2?.7:1),0);c.lineTo(0,2);c.fill()}
      const g=c.createRadialGradient(0,0,0,0,0,r*.6);g.addColorStop(0,'#fff');g.addColorStop(1,'#ffd06000');c.fillStyle=g;c.beginPath();c.arc(0,0,r*.6,0,7);c.fill();c.restore()}
    else if(e.k==='cloud'){c.save();const n=6;for(let i=0;i<n;i++){const u=i/(n-1),x=e.x0+(e.x1-e.x0)*u-ox,y=e.y0+(e.y1-e.y0)*u-oy,r=(6+i*1.5)*(1+k*1.5);for(const s of[-1,1]){const yy=y+s*(8+k*18);const g=c.createRadialGradient(x,yy,0,x,yy,r);g.addColorStop(0,'rgba(250,246,230,'+((1-k)*.45).toFixed(3)+')');g.addColorStop(1,'rgba(250,246,230,0)');c.fillStyle=g;c.beginPath();c.arc(x,yy,r,0,7);c.fill()}}c.restore()}
    else if(e.k==='bsmash'){c.save();const x=e.x-ox,y=e.y-oy,f=1-k,dn=Math.min(1,k/.18);c.globalCompositeOperation='lighter';c.globalAlpha=f;
      // 從天而降的血色刀芒（尖頭朝下的細長刃形）
      const top=y-110,tip=top+(y-top)*dn,w=(7*f+2);const g=c.createLinearGradient(x,top,x,tip);g.addColorStop(0,'rgba(200,10,30,0)');g.addColorStop(.7,'rgba(255,40,60,.85)');g.addColorStop(1,'#ffd0d8');c.fillStyle=g;c.beginPath();c.moveTo(x-w,top);c.lineTo(x+w,top);c.lineTo(x+w*.6,tip-10);c.lineTo(x,tip);c.lineTo(x-w*.6,tip-10);c.closePath();c.fill();
      c.globalCompositeOperation='source-over';c.globalAlpha=f*.8;c.fillStyle='#5a0008';c.fillRect(x-1,top+10,2,(tip-top)-16);
      // 落地衝擊：暗紅橢圓＋兩道斜斬痕
      if(dn>=1){const kk=(k-.18)/.82;c.globalCompositeOperation='lighter';c.globalAlpha=(1-kk)*.75;c.fillStyle='#ff3048';c.beginPath();c.ellipse(x,y,30*(.5+kk),9*(.5+kk),0,0,7);c.fill();
        c.globalAlpha=(1-kk);c.strokeStyle='#ffb0bc';c.lineWidth=2.5*(1-kk)+.5;c.shadowColor='#ff2040';c.shadowBlur=8;for(const sg of[-1,1]){c.beginPath();c.moveTo(x-22*sg,y-30);c.lineTo(x+22*sg,y-2);c.stroke()}}
      c.restore()}
    else if(e.k==='bdrip'){const tt=e.t,x=e.x-ox+e.vx*tt,y=e.y-oy+e.vy*tt+260*tt*tt;c.save();c.globalAlpha=Math.min(1,(1-k)*2);c.fillStyle='#b00818';c.beginPath();c.arc(x,y,e.r,0,7);c.fill();c.fillStyle='#ff6070';c.fillRect(x-e.r*.5,y-e.r*.5,1,1);c.restore()}
    else if(e.k==='bdrip'){const tt=e.t,x=e.x-ox+e.vx*tt,yy=e.vy*tt+520*tt*tt,y=e.y-oy+Math.min(0,yy);if(yy>=0&&!e.sp&&tt>.05){e.sp=1;GE.push({k:'bsplat',x:e.x+e.vx*tt,y:e.y+1,r:e.r*1.4,t:0,life:1.2})}if(yy<0||tt<.05){c.save();c.fillStyle='#a00616';c.beginPath();c.ellipse(x,y,e.r,e.r*1.15,0,0,7);c.fill();c.fillStyle='#ff5a6a';c.beginPath();c.arc(x-e.r*.35,y-e.r*.35,e.r*.35,0,7);c.fill();c.restore()}}
    else if(e.k==='bup'){const tt=e.t,d=tt-tt*tt*.9,x=e.x-ox+e.vx*d,y=e.y-oy+e.vy*d;c.save();c.globalAlpha=k<.5?1:1-(k-.5)/.5;c.fillStyle='#c00818';c.beginPath();c.ellipse(x,y,e.r,e.r*1.3,0,0,7);c.fill();c.fillStyle='#ff6070';c.fillRect(x-e.r*.5,y-e.r*.6,1,1);c.restore()}
    else if(e.k==='bcol'){const x=e.x-ox,y=e.y-oy,f=1-k,H=130,ap=Math.min(1,k/.08);c.save();
      // 層次：外層暗紅寬光、中層紅、內層亮紅芯、最中間細白紅線
      for(const[w,col,al]of[[44,'170,0,25',.7],[30,'235,15,40',.8],[18,'255,45,65',.95],[7,'255,150,160',1]]){const ww=w*(f*.6+.4)*ap,g=c.createLinearGradient(x,y-H,x,y);g.addColorStop(0,'rgba('+col+',0)');g.addColorStop(.5,'rgba('+col+','+(al*f*.7).toFixed(3)+')');g.addColorStop(1,'rgba('+col+','+(al*f).toFixed(3)+')');c.fillStyle=g;c.fillRect(x-ww/2,y-H,ww,H)}
      c.globalCompositeOperation='lighter';{const ww=22*(f*.6+.4)*ap,g=c.createLinearGradient(x,y-H,x,y);g.addColorStop(0,'rgba(255,20,40,0)');g.addColorStop(1,'rgba(255,30,50,'+(.55*f).toFixed(3)+')');c.fillStyle=g;c.fillRect(x-ww/2,y-H,ww,H)}c.globalAlpha=f*.6;c.fillStyle='rgba(255,30,50,.8)';c.beginPath();c.ellipse(x,y,26*(.5+k),8*(.5+k),0,0,7);c.fill();c.globalCompositeOperation='source-over';c.globalAlpha=f;c.fillStyle='rgba(120,0,15,.5)';c.beginPath();c.ellipse(x,y,46*(.5+k),14*(.5+k),0,0,7);c.fill();c.fillStyle='rgba(230,20,45,.6)';c.beginPath();c.ellipse(x,y,32*(.5+k),10*(.5+k),0,0,7);c.fill();c.fillStyle='rgba(255,90,105,.7)';c.beginPath();c.ellipse(x,y,14*(.5+k),4.5*(.5+k),0,0,7);c.fill();c.restore()}
    else if(e.k==='smash'){c.save();c.globalCompositeOperation='lighter';const x=e.x-ox,y=e.y-oy,f=1-k;c.globalAlpha=f;const W2=e.w||1,H2=e.h||90,g=c.createLinearGradient(x,y-H2,x,y);g.addColorStop(0,e.c0||'#ffe08000');g.addColorStop(1,e.c1||'#fff6d0');c.fillStyle=g;c.fillRect(x-(7*f+2)*W2,y-H2,(14*f+4)*W2,H2);
      c.fillStyle=e.c1?'#ff6070':'#fff';c.beginPath();c.ellipse(x,y,30*(.5+k)*(e.er||1),9*(.5+k)*(e.er||1),0,0,7);c.globalAlpha=f*.7;c.fill();c.restore()}
    else if(e.k==='sweep'){const ee=1-(1-Math.min(1,k/.5))**2,fd=k>.5?(k-.5)/.5:0,face=e.face,a0=-1.9,a1=e.full?2.4:.9,lead=a0+(a1-a0)*ee,span=Math.min(lead-a0,1.6),N=16;
      c.save();c.translate(p.x-ox,p.y-oy-20);c.scale(face,.62);c.lineCap='round';c.globalCompositeOperation='lighter';c.shadowColor=e.c;c.shadowBlur=12;
      for(let i=N-1;i>=0;i--){const q=i/N,b1=lead-span*q,b2=lead-span*(q+1/N);c.globalAlpha=(1-q)*(1-fd)*.9;c.strokeStyle=q<.12?'#ffffff':q<.4?e.c:'#8a6a30';c.lineWidth=12*(1-q)*(1-fd)+1;c.beginPath();c.arc(0,0,e.r,Math.min(b1,b2),Math.max(b1,b2));c.stroke()}c.restore()}
    else if(e.k==='vortex'){c.save();c.translate(p.x-ox,p.y-oy-14);c.scale(1,.55);c.globalCompositeOperation='lighter';const f=1-k;for(let j=0;j<3;j++){c.save();c.rotate(-t*10-j*2.09);c.globalAlpha=f*(.7-j*.15);c.strokeStyle=['#ffffff','#c8f0d8','#e8d090'][j];c.lineWidth=5-j;c.shadowColor='#c8f0d8';c.shadowBlur=10;c.beginPath();
      for(let s=0;s<=40;s++){const a=s/40*5,r=20+s*1.6*(1+k*.4);s?c.lineTo(Math.cos(a)*r,Math.sin(a)*r):c.moveTo(Math.cos(a)*r,Math.sin(a)*r)}c.stroke();c.restore()}c.restore()}
    else if(e.k==='fist'){const u=Math.min(1,k/.55),x=e.x0+(e.x1-e.x0)*u-ox,y=e.y0+(e.y1-e.y0)*u-oy,a=Math.atan2(e.y1-e.y0,e.x1-e.x0),f=k<.55?1:1-(k-.55)/.45,s=(e.s||1)*(1+(k>.55?(k-.55):0));
      c.save();c.globalCompositeOperation='lighter';c.translate(x,y);c.rotate(a);c.scale(s,s);
      if(e.big){for(let i=1;i<=5;i++){c.globalAlpha=f*.3/i;c.fillStyle=i%2?'#ffb030':'#ffe080';fistShape(c,-i*7)}c.globalAlpha=f*.4;for(let j=0;j<10;j++){const a=j/10*6.283+t*9,r=13+3*Math.sin(t*30+j);c.fillStyle=j%2?'#fff6c8':'#ffb840';c.beginPath();c.moveTo(Math.cos(a)*6,Math.sin(a)*6);c.lineTo(Math.cos(a+.2)*r-6,Math.sin(a+.2)*r);c.lineTo(Math.cos(a-.2)*r-6,Math.sin(a-.2)*r);c.fill()}c.strokeStyle='#fff6d0';c.lineWidth=.8;for(let j=0;j<5;j++){const yy=(j-2)*5;c.beginPath();c.moveTo(-14-j*3,yy);c.lineTo(-30-j*5,yy);c.stroke()}}
      else for(let i=1;i<=3;i++){c.globalAlpha=f*.25/i;c.fillStyle='#ffd060';fistShape(c,-i*9)}
      c.globalAlpha=f*(e.big?.8:.95);c.shadowColor='#ffc040';c.shadowBlur=14;c.fillStyle=e.big?'#f0a830':'#ffe9a8';fistShape(c,0);c.fillStyle=e.big?'#ffe8a0':'#fffbe8';c.fillRect(4,-7,e.big?2:4,14);c.restore()}
    else if(e.k==='gather'){const r=34*(1-k),x=p.x-ox+Math.cos(e.a)*r,y=p.y-oy-22+Math.sin(e.a)*r*.7;c.save();c.globalCompositeOperation='lighter';c.globalAlpha=k;c.fillStyle='#ffe080';c.shadowColor='#ffd060';c.shadowBlur=8;c.fillRect(x-2,y-2,4,4);c.restore()}
    else if(e.k==='gourd'){const u=Math.min(1,k/.4),x=p.x-ox+W.face*(10-u*4),y=p.y-oy-26-u*16;c.save();c.globalAlpha=k>.8?(1-k)/.2:1;c.translate(x,y);c.rotate(W.face*(k>.4?-.9:0));
      c.fillStyle='#111';c.beginPath();c.arc(0,4,6.5,0,7);c.arc(0,-4,4.5,0,7);c.fill();c.fillStyle='#d89a30';c.beginPath();c.arc(0,4,5.5,0,7);c.arc(0,-4,3.5,0,7);c.fill();c.fillStyle='#f0c870';c.fillRect(-3,1,2,3);c.fillStyle='#c02020';c.fillRect(-4,-1,8,2);c.fillStyle='#6a3a18';c.fillRect(-1,-9,2,3);c.restore()}
    else if(e.k==='eight'){const f=k<.2?k/.2:k>.7?(1-k)/.3:1;for(let i=0;i<8;i++){const a=i/8*6.283+k*2.4,r=28+22*Math.min(1,k*4),x=p.x-ox+Math.cos(a)*r*1.5,y=p.y-oy+Math.sin(a)*r*.55;window.__ghost(c,x,y,Math.cos(a)>0?1:-1,.55*f,'#ff70c0','atk2',Math.floor((k*12+i)%6))}}
    else if(e.k==='fimp'){const x=e.x-ox,y=e.y-oy,f=1-k,s=1.6+1.2*Math.sqrt(k);c.save();c.globalCompositeOperation='lighter';c.translate(x,y);c.scale(e.face,1);
      c.globalAlpha=f*.6;const g=c.createRadialGradient(0,0,2,0,0,22*s/1.6);g.addColorStop(0,'#fff0c0');g.addColorStop(.4,'#e8a830');g.addColorStop(1,'#ffb03000');c.fillStyle=g;c.beginPath();c.arc(0,0,26*s/1.6,0,7);c.fill();
      c.globalAlpha=f*.75;c.save();c.scale(s*.8,s*.8);c.fillStyle='#ffc850';c.shadowColor='#ff9a20';c.shadowBlur=14;fistShape(c,0);c.fillStyle='#fff0c0';c.fillRect(5,-6,2,12);c.restore();
      for(let j=0;j<14;j++){const a=j/14*6.283+(j%2)*.2,r0=14,r1=22+38*Math.sqrt(k)*(j%2?.6:1);c.globalAlpha=f*(j%2?.6:.9);c.strokeStyle=j%3?'#ffe9a8':'#ffffff';c.lineWidth=j%2?1:2;c.beginPath();c.moveTo(Math.cos(a)*r0,Math.sin(a)*r0);c.lineTo(Math.cos(a)*r1,Math.sin(a)*r1);c.stroke()}
      c.globalAlpha=f*.7;c.strokeStyle='#fff2b0';c.lineWidth=1.5;c.beginPath();c.arc(0,0,18+26*k,-1.2,1.2);c.stroke();c.restore()}
    else if(e.k==='boom'){const a=e.ang,x=p.x-ox+Math.cos(a)*52,y=p.y-oy-22+Math.sin(a)*52,f=k<.6?1:1-(k-.6)/.4;c.save();c.globalCompositeOperation='lighter';c.translate(x,y);c.rotate(a);
      const par=(L,H)=>{c.beginPath();for(let i=-20;i<=20;i++){const v=i/20,yy=v*H,xx=-L*v*v;i===-20?c.moveTo(xx,yy):c.lineTo(xx,yy)}c.closePath()};
      for(const[sc,col,al,blur]of[[1,'255,190,70',.32,14],[.8,'255,215,110',.38,10],[.58,'255,236,170',.45,8],[.34,'255,252,235',.6,5]]){const L=112*sc,H=54*sc;const g=c.createLinearGradient(0,0,-L,0);g.addColorStop(0,'rgba('+col+','+(al*f).toFixed(3)+')');g.addColorStop(.55,'rgba('+col+','+(al*.55*f).toFixed(3)+')');g.addColorStop(1,'rgba('+col+',0)');c.fillStyle=g;c.shadowColor='rgba('+col+',.8)';c.shadowBlur=blur;c.save();c.translate(2,0);par(L,H);c.fill();c.restore()}
      c.shadowBlur=0;c.globalAlpha=f*.45;c.strokeStyle='#fff6d0';for(let j=0;j<5;j++){const yy=(j-2)*12,s0=-60-((t*420+j*37)%50);c.lineWidth=1;c.beginPath();c.moveTo(s0,yy);c.lineTo(s0-22,yy*1.1);c.stroke()}
      c.globalAlpha=f;const tip=c.createRadialGradient(0,0,0,0,0,10);tip.addColorStop(0,'#ffffff');tip.addColorStop(1,'rgba(255,240,190,0)');c.fillStyle=tip;c.beginPath();c.arc(0,0,10,0,7);c.fill();c.restore()}
    else if(e.k==='sring'){const x=e.x-ox,y=e.y-oy,f=1-k,r=(10+30*Math.sqrt(k))*(e.s||1);c.save();c.globalCompositeOperation='lighter';c.translate(x,y);c.rotate(e.ang);c.globalAlpha=f*.7;c.strokeStyle='#fff6e0';c.lineWidth=3*f+.5;c.beginPath();c.ellipse(-k*14,0,r*.3,r,0,0,7);c.stroke();c.globalAlpha=f*.35;c.lineWidth=6*f;c.strokeStyle='#ffe0a0';c.beginPath();c.ellipse(-k*20,0,r*.38,r*1.15,0,0,7);c.stroke();c.restore()}
    else if(e.k==='kx'){const e2=Math.min(1,k*5),L=e.L;c.save();c.globalCompositeOperation='lighter';c.translate(e.x-ox,e.y-oy);c.rotate(e.a);c.globalAlpha=1-k;c.shadowColor='#ff0020';c.shadowBlur=14;c.fillStyle='#ff2a3a';c.fillRect(-L*e2,-3*(1-k),L*2*e2,6*(1-k)+1);c.fillStyle='#ffffff';c.fillRect(-L*e2,-1,L*2*e2,2);c.restore()}
    else if(e.k==='wedge'){const ext=Math.min(1,k*7),fd=(k<.35?1:1-(k-.35)/.65)*e.a,x0=e.x0-ox,y0=e.y0-oy,L=Math.hypot(e.x1-e.x0,e.y1-e.y0)*ext;c.save();c.globalCompositeOperation='lighter';c.translate(x0,y0);c.rotate(Math.atan2(e.y1-e.y0,e.x1-e.x0));
      for(const[w,col,al]of[[1,'#a06a10',.35],[.72,'#f0c050',.45],[.42,'#ffe9a8',.6],[.16,'#fffdf0',.8]]){const hw=e.w*w/2*ext;c.globalAlpha=al*fd;c.fillStyle=col;c.shadowColor=col;c.shadowBlur=10;c.beginPath();c.moveTo(0,-2);c.lineTo(L,-hw);c.lineTo(L+hw*.9,0);c.lineTo(L,hw);c.lineTo(0,2);c.closePath();c.fill()}
      c.globalAlpha=.7*fd;c.strokeStyle='#fff6d0';c.lineWidth=1;for(let i=0;i<6;i++){const yy=(i/5-.5)*e.w*.8*ext,s0=L*(.35+((i*31)%10)/25);c.beginPath();c.moveTo(s0,yy*s0/L);c.lineTo(Math.min(L,s0+L*.3),yy*Math.min(1,(s0+L*.3)/L));c.stroke()}c.restore()}
    else if(e.k==='gin'){const r=26*(1-k),x=e.x-ox+Math.cos(e.a)*r,y=e.y-oy+Math.sin(e.a)*r;c.save();c.globalCompositeOperation='lighter';c.globalAlpha=k;c.fillStyle='#ffe080';c.fillRect(x-1.5,y-1.5,3,3);c.restore()}
    else if(e.k==='peak'){const x=e.x-ox,y=e.y-oy,u=Math.min(1,k/.18),sp=k<.3?0:(k-.3)/.7,f=k<.3?u:1-sp;const H=54*u,B=40;
      c.save();c.globalAlpha=f*.8;for(const s of[-1,1]){c.save();c.translate(x+s*sp*28,y+sp*sp*26);c.rotate(s*sp*.4);const g=c.createLinearGradient(0,-H,0,0);g.addColorStop(0,'#d8b070');g.addColorStop(.25,'#8a6a40');g.addColorStop(1,'#4a3420');c.fillStyle=g;c.beginPath();c.moveTo(0,-H);c.lineTo(s*B,0);c.lineTo(0,0);c.closePath();c.fill();
        c.strokeStyle='#ffd060';c.lineWidth=1.5;c.beginPath();c.moveTo(0,-H);c.lineTo(s*B,0);c.stroke();c.strokeStyle='#fff6d0';c.lineWidth=1;c.beginPath();c.moveTo(0,-H);c.lineTo(s*6,-H*.6);c.lineTo(-s*3,-H*.35);c.lineTo(s*4,0);c.stroke();c.restore()}c.restore()}
    else if(e.k==='fan'){const x=e.x-ox,y=e.y-oy,r=20+90*Math.sqrt(k);c.save();c.globalCompositeOperation='lighter';c.translate(x,y);c.scale(e.face,.5);const g=c.createRadialGradient(0,0,r*.5,0,0,r);g.addColorStop(0,'#ffd06000');g.addColorStop(.85,'#ffd060');g.addColorStop(1,'#ffd06000');c.fillStyle=g;c.globalAlpha=(1-k)*.8;c.beginPath();c.moveTo(0,0);c.arc(0,0,r,-.75,.75);c.closePath();c.fill();c.restore()}
    else if(e.k==='col'){const x=e.x-ox,y=e.y-oy,w=e.w*(1-k);c.save();c.globalCompositeOperation='lighter';c.globalAlpha=1-k;const g=c.createLinearGradient(x-w,0,x+w,0);g.addColorStop(0,e.c+'00');g.addColorStop(.5,'#ffffff');g.addColorStop(1,e.c+'00');c.fillStyle=g;c.fillRect(x-w,y-120,w*2,120);c.restore()}
    else if(e.k==='jgin'){const x=p.x-ox,y=p.y-oy-23,R=28;c.save();c.globalCompositeOperation='lighter';c.shadowColor='#ffc040';
      for(let i=0;i<3;i++){const T0=i*.08,tt=k*1.4-T0;if(tt<=0)continue;const kk=Math.min(1,tt/.45),ease=1-(1-kk)*(1-kk),r=R*(2.1-1.1*ease),hold=Math.max(0,tt-.45),fa=Math.min(1,tt/.06)*Math.max(0,1-hold/(.95-T0));
        for(let j=3;j>=0;j--){const rr=r+j*4*(1-ease)+j*1.5*(1-ease*.6);c.globalAlpha=fa*(j?.28-j*.06:1);c.strokeStyle=j?'#ffc850':(i===1?'#ffffff':'#ffe9a0');c.shadowBlur=j?0:14;c.lineWidth=j?2:(4-i);c.beginPath();c.arc(x,y,rr,0,7);c.stroke()}
        if(!i)for(let q=0;q<8;q++){const a=q/8*6.283+k*4;c.globalAlpha=fa;star(c,x+Math.cos(a)*r,y+Math.sin(a)*r,2.5,'#fff6c8')}}
      c.restore()}
    else if(e.k==='rcres'){const u=Math.min(1,k/.7),x=e.x0+(e.x1-e.x0)*u-ox,y=e.y0+(e.y1-e.y0)*u-oy,f=1-k;c.save();c.globalCompositeOperation='lighter';c.translate(x,y);c.rotate(Math.atan2(e.y1-e.y0,e.x1-e.x0));c.scale(1,1.2);
      for(let j=3;j>=0;j--){c.save();c.translate(-j*9,0);c.globalAlpha=f*(j?.22:.95);c.fillStyle=j?'#a0102a':'#ff4060';c.shadowColor='#ff0030';c.shadowBlur=14;crescent(c,30,.38);c.fill();if(!j){c.fillStyle='#ffd0d8';crescent(c,28,.2);c.fill()}c.restore()}c.restore()}
    else if(e.k==='rcol'){const x=e.x-ox,y=e.y-oy,u=Math.min(1,k/.15),w=(e.w||10)*(k<.15?1:1-(k-.15)/.85);c.save();c.globalCompositeOperation='lighter';c.globalAlpha=1-k*.6;const g=c.createLinearGradient(x-w,0,x+w,0);g.addColorStop(0,'#ff002000');g.addColorStop(.5,e.c||'#ffb0b8');g.addColorStop(1,'#ff002000');c.fillStyle=g;c.fillRect(x-w,y-140*u,w*2,140*u);c.restore()}
    else if(e.k==='rspin'){const x=p.x-ox,y=p.y-oy-12,f=k<.15?k/.15:1-(k-.15)/.85;c.save();c.translate(x,y);c.scale(1,.5);c.globalCompositeOperation='lighter';for(let i=0;i<5;i++){c.save();c.rotate(-t*12*(e.dir||1)+i*1.2566);c.translate(54+10*k,0);c.rotate(Math.PI/2);c.globalAlpha=f*.85;c.fillStyle=i%2?'#ff3040':'#ff8090';c.shadowColor='#ff0020';c.shadowBlur=10;crescent(c,18,.35);c.fill();c.restore()}c.restore()}
    else if(e.k==='bdrop'){const u=Math.min(1,k),x0=e.x0-ox,y0=e.y0-oy,x1=p.x-ox,y1=p.y-oy-22,a=e.a+u*5,r=e.r*(1-u),x=x0+(x1-x0)*u+Math.cos(a)*r,y=y0+(y1-y0)*u+Math.sin(a)*r*.6;c.save();c.globalCompositeOperation='lighter';c.globalAlpha=.9;c.fillStyle='#ff2a40';c.shadowColor='#ff0020';c.shadowBlur=8;c.fillRect(x-2,y-2,4,4);c.restore()}
    else if(e.k==='bellin'){c.save();c.globalCompositeOperation='lighter';c.globalAlpha=1-k;c.strokeStyle='#fff6c8';c.lineWidth=3;c.shadowColor='#ffd060';c.shadowBlur=14;bell(c,p.x-ox,p.y-oy,1.3-.3*k);c.stroke();c.restore()}
    else if(e.k==='pillar'){const x=p.x-ox+W.face*14,y=p.y-oy,f=1-k,w=(e.big?30:20)*(k<.2?k/.2:1)*(1-k*.5);c.save();c.globalCompositeOperation='lighter';c.globalAlpha=f;const g=c.createLinearGradient(x-w,0,x+w,0);g.addColorStop(0,'#ffd06000');g.addColorStop(.5,'#fff8d8');g.addColorStop(1,'#ffd06000');c.fillStyle=g;c.fillRect(x-w,0,w*2,y);
      c.fillStyle='#ffe9a8';c.globalAlpha=f*.8;c.beginPath();c.ellipse(x,y,w*2.2,w*.6,0,0,7);c.fill();c.globalAlpha=f;c.translate(x,y-30-60*(1-Math.min(1,k/.25)));c.rotate(Math.PI/2);c.scale(1.6,1.6);c.fillStyle='#fff0b8';c.shadowColor='#ffc040';c.shadowBlur=16;fistShape(c,0);c.restore()}
    else if(e.k==='star'){c.save();c.globalCompositeOperation='lighter';c.globalAlpha=1-k;c.translate(e.x-ox,e.y-oy);c.rotate(k*2);star(c,0,0,6+10*k,'#fff0a0');c.restore()}
    else if(e.k==='parry'){const x=p.x-ox+W.face*14,y=p.y-oy-26;c.save();c.globalCompositeOperation='lighter';c.globalAlpha=1-k;c.strokeStyle='#fff6c8';c.shadowColor='#ffd060';c.shadowBlur=12;c.lineWidth=3;const r=10+14*k;c.beginPath();c.moveTo(x-r,y-r);c.lineTo(x+r,y+r);c.moveTo(x+r,y-r);c.lineTo(x-r,y+r);c.stroke();c.beginPath();c.arc(x,y,r*1.2,0,7);c.lineWidth=1.5;c.stroke();c.restore()}
    else if(e.k==='clash'){c.save();c.globalCompositeOperation='lighter';c.globalAlpha=1-k;c.translate(e.x-ox,e.y-oy);for(let i=0;i<8;i++){c.rotate(Math.PI/4);c.fillStyle=i%2?'#ffd070':'#fff';c.beginPath();c.moveTo(0,-2);c.lineTo(10+20*k*(i%2?.6:1),0);c.lineTo(0,2);c.fill()}c.restore()}
  }
  // 護盾：金色光球（參考圖：球體＋纏繞光環＋電光）
  {const dt=SAt==null?0:Math.max(0,Math.min(.1,t-SAt));SAt=t;SA=W.shield>0?Math.min(1,SA+dt):Math.max(0,SA-dt)}
  if(SA>0&&J.T<=0&&!(window.__stoneT>0))orb(c,p.x-ox,p.y-oy-23,28,1,t,SA*SA*(3-2*SA));
  if(W.shield>0||J.T>0){const x=p.x-ox,y=p.y-oy-23,big=J.T>0,f=big?Math.min(1,J.T/.4):1;
    if(big)orb(c,x,y,28,2,t,f);
    if(W.shield>0){c.save();
c.font='bold 11px monospace';c.textAlign='center';c.fillStyle='#000';c.fillText('盾 '+Math.round(W.shield),x+1,y-39);c.fillStyle='#ffe080';c.fillText('盾 '+Math.round(W.shield),x,y-40);c.restore()}}
  // 醉酒：粉紫光暈＋酒量條
  if(D.T>0){const x=p.x-ox,y=p.y-oy;c.save();const g=c.createRadialGradient(x,y-20,4,x,y-20,26);g.addColorStop(0,'rgba(255,120,190,.0)');g.addColorStop(1,'rgba(255,120,190,'+(.28+.1*Math.sin(t*4)).toFixed(3)+')');c.fillStyle=g;c.beginPath();c.ellipse(x,y-20,20,27,Math.sin(t*2)*.2,0,7);c.fill();c.restore();
    c.save();const bw=30,by=y+12;c.fillStyle='#000';c.fillRect(x-bw/2-1,by-1,bw+2,5);c.fillStyle='#5a2a5a';c.fillRect(x-bw/2,by,bw,3);c.fillStyle='#c890ff';c.fillRect(x-bw/2,by,bw*Math.min(1,D.T/10),3);
    c.font='bold 10px monospace';c.textAlign='center';c.fillStyle='#000';c.fillText('醉 '+Math.ceil(D.T)+'s 欠 '+Math.round(D.pool),x+1,by+14);c.fillStyle='#ffb0e0';c.fillText('醉 '+Math.ceil(D.T)+'s 欠 '+Math.round(D.pool),x,by+13);c.restore()}
};
let SA=0,SAt=null;
function orb(c,x,y,R,lv,t,f){c.save();
  // 外光暈
  if(lv>1){c.globalCompositeOperation='lighter';const og=c.createRadialGradient(x,y,R*.9,x,y,R*1.45);og.addColorStop(0,'rgba(255,200,80,'+(.45*f).toFixed(3)+')');og.addColorStop(1,'rgba(255,200,80,0)');c.fillStyle=og;c.beginPath();c.arc(x,y,R*1.45,0,7);c.fill();c.globalCompositeOperation='source-over'}
  // 球體：中心淡、邊緣濃，左上亮、右下暗，看得出立體
  const g=c.createRadialGradient(x-R*.35,y-R*.4,R*.1,x,y,R);g.addColorStop(0,'rgba(255,250,225,'+((lv>1?.18:.32)*f).toFixed(3)+')');g.addColorStop(.45,'rgba(255,215,120,'+((lv>1?.05:.16)*f).toFixed(3)+')');g.addColorStop(.85,'rgba(240,170,50,'+((lv>1?.25:.38)*f).toFixed(3)+')');g.addColorStop(1,'rgba(200,130,20,'+(.62*f).toFixed(3)+')');
  c.fillStyle=g;c.beginPath();c.arc(x,y,R,0,7);c.fill();
  c.globalCompositeOperation='lighter';c.globalAlpha=f;c.shadowColor='#ffc040';c.shadowBlur=8;c.strokeStyle='rgba(255,226,140,.75)';c.lineWidth=1.3;c.beginPath();c.arc(x,y,R-1,0,7);c.stroke();c.shadowBlur=0;
  // 反光
  c.fillStyle='rgba(255,255,255,.5)';c.beginPath();c.ellipse(x-R*.42,y-R*.48,R*.13,R*.26,-.7,0,7);c.fill();c.fillStyle='rgba(255,255,255,.25)';c.beginPath();c.ellipse(x+R*.5,y+R*.45,R*.06,R*.14,-.7,0,7);c.fill();
  c.strokeStyle='rgba(255,240,190,.35)';c.lineWidth=1;c.beginPath();c.arc(x,y,R*.82,Math.PI*1.05,Math.PI*1.45);c.stroke();
  if(lv>1){// 六角形貼著球面（正射投影），緩慢自轉
    const S=.46,rot=t*.35,cells=[];for(let q=-5;q<=5;q++)for(let r=-5;r<=5;r++){const u=S*Math.sqrt(3)*(q+r/2),v=S*1.5*r;cells.push([u,v])}
    const P=(u,v)=>{const lon=u+rot,lat=v;const cx3=Math.cos(lat)*Math.sin(lon),cy3=Math.sin(lat),cz=Math.cos(lat)*Math.cos(lon);return[x+cx3*R*.97,y+cy3*R*.97,cz]};
    for(const[u,v]of cells){if(Math.abs(v)>1.5)continue;const ctr=P(u,v);if(ctr[2]<.05)continue;const pts=[];for(let k=0;k<6;k++){const a=k*Math.PI/3+Math.PI/6;pts.push(P(u+Math.cos(a)*S*.92,v+Math.sin(a)*S*.92))}
      const al=Math.min(1,ctr[2]*1.6)*(.45+.55*(1-ctr[2]))*f;c.strokeStyle='rgba(255,236,160,'+(.6*al).toFixed(3)+')';c.lineWidth=1;c.beginPath();pts.forEach((p2,i)=>i?c.lineTo(p2[0],p2[1]):c.moveTo(p2[0],p2[1]));c.closePath();c.stroke();
      const lit=Math.sin(t*3+u*5+v*7);if(lit>.9){c.fillStyle='rgba(255,236,160,'+(.12*al).toFixed(3)+')';c.fill()}}}
  c.restore()}
function star(c,x,y,r,col){c.fillStyle=col;c.shadowColor=col;c.shadowBlur=6;c.beginPath();for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,rr=i%2?r*.45:r;c.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr)}c.closePath();c.fill()}
function fistShape(c,dx){c.beginPath();c.roundRect?c.roundRect(dx-8,-8,16,16,4):c.rect(dx-8,-8,16,16);c.fill();c.fillRect(dx-14,-5,7,10)}
function bell(c,x,y,s){c.beginPath();c.moveTo(x-22*s,y+2);c.quadraticCurveTo(x-20*s,y-30*s,x-12*s,y-44*s);c.quadraticCurveTo(x,y-54*s,x+12*s,y-44*s);c.quadraticCurveTo(x+20*s,y-30*s,x+22*s,y+2);c.closePath()}
window.__sk3={D,J,E,GE,later,ring,flash,burst,txt,hit,alive,midY,headY,knock,dust,hand,beam,star,addShield};
})();

(function(){
/* ===== 靈修：金木水火土＋相生（技能模擬） ===== */
const G=window.__g,W=G.W,SK=G.SKILLS,X=window.__sk3;
const {later,ring,flash,burst,txt,alive,midY,headY,knock,dust,hand,addShield}=X;
const rnd=(a,b)=>a+Math.random()*(b-a),dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const pl=()=>G.pl,lvOf=id=>G.skLv(id);
const proc=p=>window.__pf||Math.random()*100<p;
const def=(id,o)=>{SK[id]=o};
/* ---------- 技能定義 ---------- */





































/* ---------- 相生相剋 ---------- */
const EK={metal:'金',wood:'木',water:'水',fire:'火',earth:'土'};
const KE={金:'木',木:'土',土:'水',水:'火',火:'金'},SHENG={木:'火',火:'土',土:'金',金:'水',水:'木'};
let CUR=null;
const eMul=e=>e&&G.elemDmg?G.elemDmg(e):1;
const elemOf=id=>{const s=(SK[id]||{}).s||'';return s.length===4?s.slice(3):null};
const ELEC={m_ls:1,m_jx:1,m_lh:1,x_tl:1,x_lw:1},EARTH=id=>/^e_/.test(id)||id==='x_th';
const ST=m=>m.s4||(m.s4={});
function tick(m,mult,c,id){if(!alive(m))return;const d=window.__tickDmg(m,mult,id);m.hp-=d;m.hit=.06;G.float(m.x+rnd(-8,8),m.y-40,String(Math.max(1,Math.round(d))),c);if(m.hp<=0)G.killMon(m)}
function dmg(m,mult,id,c){if(!alive(m))return;const s=ST(m);let k=mult*eMul(elemOf(id));
  if(s.frz>0&&lvOf('s_sy')){k*=1.3+.06*lvOf('s_sy');E4.push({k:'shatter',x:m.x,y:midY(m),gy:m.y+2,t:0,life:.95})}
  if(ELEC[id]&&s.iron>0)k*=1.3;
  if(id==='m_jx'&&G.setOn('jx',3))k*=1.25;
  if(!(s.frz>0)&&s.chill>0&&lvOf('s_sy')&&G.setOn('hy',4))k*=1+(.3+.06*lvOf('s_sy'))/2;
  const fc=id==='m_ls'&&P4.dy>=5&&G.setOn('jx',4);if(fc)window.__forceCrit=1;
  if(k<1)tick(m,k,c,id);else X.hit(m,k,c,id);window.__forceCrit=0;
  if(id==='m_ls'&&G.hasUq('jl_ring')&&Math.random()<.15)later(.12,()=>{if(!alive(m))return;E4.push({k:'skybolt',x:m.x,y:m.y,t:0,life:.3,w:3,ng:1,from:{x:m.x,y:headY(m)-62}});X.hit(m,k*.6,'#fff27a',id)});
  if(ELEC[id]&&(s.chill>0||s.frz>0)&&lvOf('x_lj')&&alive(m)){if(!(s.shock>0))txt(m.x,headY(m)-6,'觸電','#fff27a');s.shock=4}
  if(EARTH(id)&&lvOf('x_cs'))s.iron=5}
/* ---------- 狀態 ---------- */
const E4=[],G4=[],PJ=[],FL=[],Z=[];
const CLH=206;const P4={storm:0,stT:0,gq:0,xb:0,gl:0,glT:0,glPool:0,stone:0,dy:0,dyT:0,rain:0,inv:0,tele:null};
const inR=(m,x,y,r)=>alive(m)&&Math.hypot((m.x-x)/1,(m.y-y)/.6)<=r;
const near=(x,y,r)=>W.mons.filter(m=>inR(m,x,y,r));
function addDy(){if(!lvOf('m_dy'))return;P4.dy=Math.min(5,P4.dy+1);P4.dyT=6}
function burn(m){if(alive(m)){const s=ST(m);s.burn=4;s.bt=s.bt||.5}}
function zap(x0,y0,x1,y1,o){o=o||{};E4.push({k:'zap',x0,y0,x1,y1,w:o.w||2,t:-(o.delay||0),life:o.life||.22,c:o.c||'255,226,120',br:o.br||0})}
function shoot(k,tgt,sp,on,o){const h=hand();PJ.push(Object.assign({k,x:h.x+W.face*4,y:h.y-2,x0:h.x,y0:h.y,tgt,tx:tgt.x,ty:midY(tgt),sp,on,t:0},o||{}))}
/* ---------- 施放前檢查 ---------- */
const prevCan=window.__canCast;
window.__canCast=(id,manual)=>{
  const no=s=>{if(manual)G.toast(s);return false};
  if(id==='s_gy'&&!(P4.gl>0))return no('要先施放「甘霖」才能施放歸元泉');
  if(id==='x_tl'&&!W.mons.some(m=>alive(m)&&(ST(m).chill>0||ST(m).frz>0)&&dist(m,pl())<240))return no('附近沒有寒冷或冰凍的敵人（先放寒冰魄或冰封千里）');
  if(id==='x_cy'&&!FL.length&&!Z.some(z=>z.k==='vine'))return no('沒有靈花或藤蔓可以滋養');
  if(id==='x_ly'&&!FL.length&&!Z.some(z=>z.k==='vine'))return no('沒有可以點燃的靈花或藤蔓');
  if(id==='f_ft'&&!W.mons.some(m=>alive(m)&&ST(m).burn>0)&&!(lvOf('x_fd')&&Z.some(z=>z.k==='fog'&&(manual||near(z.x,z.y,z.r).length))))return no(lvOf('x_fd')?'附近沒有燃燒中的敵人，也沒有瘴氣可以引爆':'附近沒有燃燒中的敵人');
  return prevCan?prevCan(id,manual):true};
/* ---------- 主動技能 ---------- */
const prevCast=window.__castExt;
window.__castExt=(id,t,lv)=>{if(prevCast)prevCast(id,t,lv);if(!SK[id]||!/^el_/.test(SK[id].s))return;const p=pl();
  if(!t||!alive(t))t=G.nearestMon(400);if(t)W.face=t.x>=p.x?1:-1;
  if(['m_ls','m_jx','m_ld','m_lh','x_tl','x_lw'].includes(id))addDy();
  const up=()=>({x:p.x+W.face*8,y:p.y-46});
  /* 金 */
  if(id==='m_ls'&&t)later(.24,()=>{shoot('bolt',t,620,()=>{dmg(t,1.6+.2*lv,id,'#fff27a');flash(t.x,midY(t),26,'#ffe680');E4.push({k:'spk',x:t.x,y:midY(t),t:0,life:.35})})});
  if(id==='m_jx'&&t)later(.24,()=>{const h=hand();let prev={x:h.x,y:h.y},cur=t,hitL=[];
    for(let i=0;i<5&&cur;i++){const c0=cur,pr=prev,dl=i*.08;zap(pr.x,pr.y,c0.x,midY(c0),{delay:dl,life:.3,w:1,br:.5});later(dl+.02,()=>{dmg(c0,1.1+.1*lv,id,'#fff27a');flash(c0.x,midY(c0),22,'#ffe680');E4.push({k:'spk',x:c0.x,y:midY(c0),t:0,life:.3})});
      hitL.push(c0);prev={x:c0.x,y:midY(c0)};cur=W.mons.filter(m=>alive(m)&&!hitL.includes(m)&&dist(m,c0)<110).sort((a,b)=>dist(a,c0)-dist(b,c0))[0]}});
  if(id==='m_ld'&&t){const h0={x:p.x,y:p.y},dst={x:t.x-W.face*26,y:t.y};window.__dashing=true;
    E4.push({k:'skybolt',x:h0.x,y:h0.y,t:0,life:.3,w:5});E4.push({k:'ghost',x:h0.x,y:h0.y,face:W.face,fr:window.__foxFrame(),t:0,life:.45});
    later(.06,()=>{zap(h0.x,h0.y-20,dst.x,dst.y-20,{life:.28,w:3});p.x=dst.x;p.y=dst.y;E4.push({k:'skybolt',x:dst.x,y:dst.y,t:0,life:.3,w:5});flash(dst.x,dst.y-20,34,'#fff4a0');P4.inv=1+.1*lv;
      for(let i=0;i<14;i++)E4.push({k:'spkp',x:dst.x,y:dst.y-20,a:rnd(0,6.28),v:rnd(40,120),t:0,life:rnd(.25,.45)})});
    later(.3,()=>{window.__dashing=false})}
  if(id==='m_lh'){later(.2,()=>{P4.storm=10;P4.stT=.55;P4.stLv=lv;P4.stF=0})}
  if(id==='m_gq'){later(.2,()=>{P4.gq=8;P4.gqLv=lv;E4.push({k:'gqin',t:0,life:.6})})}
  /* 木 */
  if(id==='w_hua')later(.22,()=>{const cap=3+(lvOf('x_ss')&&P4.gl>0?1:0);if(FL.length>=cap)FL.shift();
    const slots=[[-26,-18],[-30,16],[-6,30],[-10,-34]];const used=FL.map(f=>f.slot);let si=[0,1,2,3].find(i=>!used.includes(i));if(si==null)si=0;
    const f={slot:si,x:p.x+slots[si][0]*W.face,y:p.y+slots[si][1]*.7,t:0,life:20,cd:.6,lv,pulse:0};FL.push(f);for(let i=0;i<10;i++)W.parts.push({x:f.x+rnd(-8,8),y:f.y-rnd(0,8),vx:rnd(-30,30),vy:rnd(-50,-10),t:0,life:rnd(.4,.7),c:Math.random()<.5?'#9fe08a':'#f0b0e0',s:2})});
  if(id==='w_ye'&&t)later(.24,()=>{shoot('leaf',t,420,()=>{dmg(t,1.4+.15*lv,id,'#a8f070');const s=ST(t);s.psn=5;s.pt=s.pt||.5;E4.push({k:'venom',x:t.x,y:midY(t),gy:t.y+4,t:0,life:1},{k:'leafburst',x:t.x,y:midY(t),t:0,life:.6,n:7})})});
  if(id==='w_zq'&&t)later(.22,()=>{Z.push({k:'fog',x:t.x,y:t.y,r:52,t:0,life:6,tick:.1,lv})});
  if(id==='w_tg'&&t)later(.22,()=>{Z.push({k:'vine',x:t.x,y:t.y,r:46,t:0,life:6+(P4.rain>0?3:0),tick:.2,lv,seed:Math.random()*99})});
  if(id==='w_jj'&&t)later(.24,()=>{shoot('thornp',t,380,()=>{dmg(t,1.2+.1*lv,id,'#b8e070');const s=ST(t);s.thorn=5;s.tt=1;E4.push({k:'leafburst',x:t.x,y:midY(t),t:-.16,life:.75,n:16,sp:36});E4.push({k:'whipout',x:t.x,y:midY(t),t:0,life:.22})})});
  /* 水 */
  if(id==='s_hb'&&t)later(.24,()=>{shoot('ice',t,520,()=>{dmg(t,1.5+.15*lv,id,'#bfeaff');ST(t).chill=4;if(!(ST(t).frz>0&&lvOf('s_sy')))E4.push({k:'icebrst',x:t.x,y:midY(t),gy:t.y+2,t:0,life:.95})})});
  if(id==='s_gl')later(.22,()=>{P4.gl=8;P4.glT=1;P4.glLv=lv});
  if(id==='s_gy'){const left=P4.gl*G.P.hp*(.015+.003*(P4.glLv||5)),mp=Math.round(left*(1+.2*lv)*.2);P4.gl=0;later(.22,()=>{E4.push({k:'spring',t:0,life:1.15});txt(p.x,p.y-66,'靈力 +'+Math.max(1,mp),'#8fd0ff')})}
  if(id==='s_xb')later(.22,()=>{P4.xb=8;P4.xbLv=lv});
  if(id==='s_bf')later(.22,()=>{E4.push({k:'frostwave',x:p.x,y:p.y,t:0,life:1.8});for(const m of near(p.x,p.y,110)){const d=dist(m,p)/110;later(.08+d*.25,()=>{if(!alive(m))return;dmg(m,.8+.1*lv,id,'#d8f4ff');const s=ST(m);s.frz=2+.2*lv;s.chill=Math.max(s.chill||0,4);E4.push({k:'icebrst',x:m.x,y:midY(m),gy:m.y+2,t:0,life:.95})})}});
  /* 火 */
  if(id==='f_hy'&&t)later(.24,()=>{shoot('crow',t,400,()=>{dmg(t,1.5+.15*lv,id,'#ffb070');burn(t);E4.push({k:'fburst',x:t.x,y:midY(t),r:32,t:0,life:.45,lk:1})})});
  if(id==='f_bz'&&t)later(.24,()=>{shoot('fball',t,360,()=>{E4.push({k:'fblast',x:t.x,y:t.y,t:0,life:.95,sd:Math.random()*6});if(G.S.shake)W.shake=.2;for(const m of near(t.x,t.y,58)){dmg(m,1.3+.15*lv,id,'#ffb070');burn(m)}})});
  if(id==='f_cy'&&t){const a=Math.atan2(t.y-p.y,t.x-p.x);later(.24,()=>{P4.flame={t:0,T:2,a,lv,tick:.05}})}
  if(id==='f_ft')later(.22,()=>{E4.push({k:'skyglow',t:0,life:1.3});const bs=W.mons.filter(m=>alive(m)&&ST(m).burn>0);bs.forEach((m,i)=>later(i*.07,()=>{if(!alive(m))return;E4.push({k:'skyfire',x:m.x,y:m.y,t:0,life:1.15,sd:i*1.3,mini:i>2});dmg(m,1.6+.2*lv,id,'#ffb070');for(const o of near(m.x,m.y,46))if(o!==m)dmg(o,.6,id,'#ffb070');if(!G.setOn('cy',4))ST(m).burn=0;if(G.S.shake)W.shake=.12}));
    if(lvOf('x_fd'))Z.filter(z=>z.k==='fog').forEach((z,i)=>later(.1+i*.08,()=>{E4.push({k:'fogboom',x:z.x,y:z.y,r:z.r,t:0,life:1.15});for(const m of near(z.x,z.y,z.r))dmg(m,1+.1*lvOf('x_fd'),'x_fd','#d0ff80');z.t=z.life}))});
  /* 土 */
  if(id==='e_ls'&&t)later(.24,()=>{shoot('rock',t,380,()=>{dmg(t,1.4+.15*lv,id,'#e8c890');knock(t,10,1);dust(t.x,t.y,6);const y0=midY(t);E4.push({k:'dpuff',x:t.x,y:y0,r:24,t:0,life:.6},{k:'rockbrk',x:t.x,y:y0,gy:t.y-y0,t:0,life:.95,n:15,v:85,big:6})})});
  if(id==='e_sb'&&t)later(.24,()=>{const bx=t.x,by=t.y;E4.push({k:'boulder',x:bx,y:by,t:0,life:1});later(.3,()=>{if(G.S.shake)W.shake=.2;dust(bx,by,12);E4.push({k:'quake',x:bx,y:by,r:52,t:0,life:1.7},{k:'dpuff',x:bx,y:by-12,r:34,t:0,life:.6},{k:'rockbrk',x:bx,y:by-10,gy:10,t:0,life:1.1,n:20,v:105,big:9});
    const brn=ST(t).burn>0&&lvOf('x_ml');dmg(t,1.8+.2*lv,id,'#e8c890');knock(t,16,1);for(const m of near(t.x,t.y,44))if(m!==t){dmg(m,.7,id,'#e8c890');knock(m,10,1)}
    if(brn){{const lx=t.x,ly=t.y,lm=midY(t);E4.push({k:'lavashat',x:lx,y:lm,gy:ly-lm,t:0,life:1.05});later(.08,()=>E4.push({k:'fblast',x:lx,y:ly,t:0,life:1,sd:1.1,r:58},{k:'mfire',x:lx,y:ly,t:0,life:1.9}))}txt(t.x,headY(t)-8,'熔裂','#ff9a40');for(const m of near(t.x,t.y,60))if(m!==t)dmg(m,.8+.1*lvOf('x_ml'),'x_ml','#ff9a40')}})});
  if(id==='e_hs'&&t)later(.22,()=>{Z.push({k:'sand',x:t.x,y:t.y,r:60,t:0,life:5,tick:.1,lv})});
  if(id==='e_lx'&&t)later(.22,()=>{const ms=near(t.x,t.y,80),cx=ms.reduce((a,m)=>a+m.x,0)/ms.length||t.x,cy=ms.reduce((a,m)=>a+m.y,0)/ms.length||t.y;Z.push({k:'qs',x:cx,y:cy,r:60,t:0,life:4,tick:.3,lv})});
  if(id==='e_ps')later(.22,()=>{P4.stone=8;window.__stoneT=8;addShield(G.P.hp*(.08+.02*lv),'磐石');E4.push({k:'psin',t:0,life:.6})});
  /* 相生 */
  if(id==='x_tl')later(.22,()=>{const ts=W.mons.filter(m=>alive(m)&&(ST(m).chill>0||ST(m).frz>0)&&dist(m,p)<240).slice(0,3);ts.forEach((m,i)=>{const cl={k:'cloud',x:m.x,y:m.y,t:-i*.06,life:1.05};E4.push(cl);later(.28+i*.06,()=>{const ci=E4.indexOf(cl);if(ci>=0)E4.splice(ci,1);E4.push({k:'bigbolt',x:m.x,y:m.y,t:0,life:.55});if(ci>=0)E4.push(cl);E4.push({k:'icebrst',x:m.x,y:midY(m),gy:m.y+2,t:0,life:.95});dmg(m,3+.3*lv,id,'#fff6a0');if(G.S.shake)W.shake=.22})})});
  if(id==='x_cy')later(.22,()=>{P4.rain=8;P4.rainLv=lv;for(const z of Z)if(z.k==='vine'&&!z.rx){z.life+=3;z.rx=1}E4.push({k:'rainin',t:0,life:.8})});
  if(id==='x_ly')later(.22,()=>{const src=FL.map(f=>({x:f.x,y:f.y,r:44})).concat(Z.filter(z=>z.k==='vine').map(z=>({x:z.x,y:z.y,r:z.r+6})));FL.length=0;for(const z of Z)if(z.k==='vine'){z.burnV=1;z.bT=z.t;z.life=Math.min(z.life,z.t+2.2)}
    src.forEach((s,i)=>later(i*.08,()=>{E4.push({k:'pyre',x:s.x,y:s.y,t:0,life:.8,g:1},{k:'fblast',x:s.x,y:s.y,t:0,life:.95,sd:i*1.3,r:s.r,ring:1});for(const m of near(s.x,s.y,s.r)){dmg(m,1.2+.15*lv,id,'#ffb070');burn(m)}}));if(G.S.shake)W.shake=.15});
  if(id==='x_th'&&t){const tx=t.x,ty=t.y;later(.2,()=>{E4.push({k:'meteor',x:tx,y:ty,t:0,life:.5});later(.45,()=>{E4.push({k:'fblast',x:tx,y:ty,t:0,life:.95,sd:2.2});if(G.S.shake)W.shake=.3;W.hs=Math.max(W.hs,.07);
    for(const m of near(tx,ty,58)){dmg(m,2.5+.3*lv,id,'#ffb070');burn(m)}Z.push({k:'lava',x:tx,y:ty,r:52,t:0,life:5,tick:.3,lv});E4.push({k:'rockbrk',x:tx,y:ty-8,gy:8,t:0,life:1,n:16,v:100,big:7,hot:1})})})}
  if(id==='x_lw'&&t)later(.22,()=>{Z.push({k:'net',x:t.x,y:t.y,r:110,t:0,life:5,tick:.35,lv})});
};
/* ---------- 被動：普攻、受擊 ---------- */
const prevBasic=window.__basicHit;
window.__basicHit=m=>{if(prevBasic)prevBasic(m);const l=lvOf('f_yf');if(l&&alive(m)){later(.03,()=>{dmg(m,.2+.04*l,'f_yf','#ffb070');E4.push({k:'fburst',x:m.x,y:midY(m),r:12,t:0,life:.3});if(proc(15+5*l)){burn(m);txt(m.x,headY(m)-6,'燃燒','#ff9a40')}})}};
const prevHurt=window.__hurt;
window.__hurt=(m,d)=>{const p=pl();
  if(P4.inv>0){txt(p.x,p.y-52,'無敵','#fff27a');return 0}
  if(P4.dy>0&&proc(P4.dy*(2+.6*lvOf('m_dy')))){txt(p.x,p.y-52,'閃避','#fff27a');E4.push({k:'ghost',x:p.x-W.face*8,y:p.y,face:W.face,fr:window.__foxFrame(),t:0,life:.3});return 0}
  if(P4.xb>0&&m&&alive(m)&&proc(10+3*(P4.xbLv||5))){const s=ST(m);s.frz=2;s.chill=Math.max(s.chill||0,3);E4.push({k:'icebrst',x:m.x,y:midY(m),gy:m.y+2,t:0,life:.95});txt(m.x,headY(m)-6,'冰凍','#bfeaff')}
  if(P4.stone>0)d*=.8;
  if(P4.gq>0){const k=.3+.05*(P4.gqLv||5),a=d*k;G.S.mp=Math.max(0,G.S.mp-a);d-=a;E4.push({k:'gqhit',t:0,life:.25});txt(p.x+10,p.y-46,'罡氣 -'+Math.max(1,Math.round(a)),'#ffe69a')}
  return prevHurt?prevHurt(m,d):d};
/* ---------- 每幀 ---------- */
const prevStep=window.__step;
window.__step=dt=>{if(prevStep)prevStep(dt);const p=pl();
  for(const e of E4)e.t+=dt;for(let i=E4.length-1;i>=0;i--)if(E4[i].t>=E4[i].life)E4.splice(i,1);
  for(const e of G4)e.t+=dt;for(let i=G4.length-1;i>=0;i--)if(G4[i].t>=G4[i].life)G4.splice(i,1);
  // 投射物
  for(const q of PJ){q.t+=dt;if(alive(q.tgt)){q.tx=q.tgt.x;q.ty=midY(q.tgt)}const dx=q.tx-q.x,dy=q.ty-q.y,L=Math.hypot(dx,dy),st=q.sp*dt;q.ang=Math.atan2(dy,dx);
    if(L<=st+4){q.done=1;q.on&&q.on()}else{q.x+=dx/L*st;q.y+=dy/L*st}
    q.tr=q.tr||[];q.tr.push({x:q.x,y:q.y});if(q.tr.length>10)q.tr.shift()}
  for(let i=PJ.length-1;i>=0;i--)if(PJ[i].done||PJ[i].t>2)PJ.splice(i,1);
  // 玩家狀態
  if(G.hasUq('fx_lv')){const q=P4.fx||(P4.fx={x:p.x,y:p.y,t:0});q.t-=dt;if(q.t<=0&&Math.hypot(p.x-q.x,p.y-q.y)>6){q.t=.5;for(const m of near(p.x,p.y,40))burn(m);E4.push({k:'fburst',x:p.x,y:p.y-4,r:16,t:0,life:.4})}q.x=p.x;q.y=p.y}
  const st0=P4.stone;for(const k of['storm','gq','xb','gl','stone','rain','inv'])if(P4[k]>0)P4[k]-=dt;
  if(st0>0&&P4.stone<=0)E4.push({k:'rockbrk',x:p.x,y:p.y-22,gy:22,t:0,life:.9,n:12,v:60,big:7,r0:27});
  window.__stoneT=P4.stone;if(P4.dyT>0){P4.dyT-=dt;if(P4.dyT<=0)P4.dy=0}
  if(P4.stF>0)P4.stF=Math.max(0,P4.stF-dt*5);
  if(P4.storm>0){P4.stT-=dt;if(P4.stT<=0){P4.stT=.4;const ms=near(p.x,p.y,130);const m=ms[(Math.random()*ms.length)|0];
    if(m){E4.push({k:'skybolt',x:m.x,y:m.y,t:0,life:.3,w:4,ng:1,px:1,from:{x:p.x+(m.x-p.x)*.8+rnd(-8,8),y:Math.min(headY(m)-26,p.y-CLH+(m.y-p.y)*.75+8)}});later(.04,()=>{dmg(m,.6+.08*(P4.stLv||5),'m_lh','#fff27a');E4.push({k:'spk',x:m.x,y:midY(m),r:17,t:0,life:.38})});P4.stF=1;P4.stX=p.x+(m.x-p.x)*.8;P4.stY=p.y-CLH+(m.y-p.y)*.75;if(Math.random()<.4)addDy()}}}
  if(P4.gl>0){P4.glT-=dt;if(P4.glT<=0){P4.glT=1;const h=G.P.hp*(.015+.003*(P4.glLv||5));G.S.hp=Math.min(G.P.hp,G.S.hp+h);txt(p.x+rnd(-8,8),p.y-50,'+'+Math.max(1,Math.round(h)),'#8fe08f')}}
  if(P4.flame){const f=P4.flame;f.t+=dt;f.tick-=dt;if(f.tick<=0){f.tick=.25;for(const m of W.mons){if(!alive(m))continue;const rx=m.x-p.x,ry=(m.y-p.y),pr=rx*Math.cos(f.a)+ry*Math.sin(f.a),pe=Math.abs(-rx*Math.sin(f.a)+ry*Math.cos(f.a));if(pr>0&&pr<150&&pe<16+pr*.12){dmg(m,.35+.04*f.lv,'f_cy','#ffb070');burn(m)}}}if(f.t>=f.T)P4.flame=null}
  // 靈花
  for(const f of FL){f.t+=dt;f.cd-=dt*(P4.rain>0?2:1);f.pulse=Math.max(0,f.pulse-dt*3);
    if(f.cd<=0){const m=W.mons.filter(o=>alive(o)&&dist(o,f)<220).sort((a,b)=>dist(a,f)-dist(b,f))[0];f.cd=1.2;
      if(m){f.pulse=1;const bonus=P4.rain>0?1+.2+.04*(P4.rainLv||5):1;PJ.push({k:'seed',x:f.x,y:f.y-18,tgt:m,tx:m.x,ty:midY(m),sp:300,t:0,rain:P4.rain>0,on:()=>{dmg(m,(.5+.06*f.lv)*bonus,'w_hua','#c8f0a0');E4.push({k:'leafburst',x:m.x,y:midY(m),t:0,life:.3,c:'#f0b0e0',n:5})}})}}}
  for(let i=FL.length-1;i>=0;i--)if(FL[i].t>=FL[i].life)FL.splice(i,1);
  // 區域
  for(const z of Z){z.t+=dt;z.tick-=dt;if(z.tick>0||z.t>=z.life)continue;
    if(z.k==='fog'){z.tick=.5;for(const m of near(z.x,z.y,z.r)){dmg(m,.2+.03*z.lv,'w_zq','#b0f070');const s=ST(m);s.psn=Math.max(s.psn||0,3);s.pt=s.pt||.5}}
    if(z.k==='vine'){z.tick=1;for(const m of near(z.x,z.y,z.r)){if(z.burnV){dmg(m,.3,'x_ly','#ffb070');burn(m)}else dmg(m,.15+.02*z.lv,'w_tg','#a8e070');ST(m).slow=1.2}}
    if(z.k==='sand'){z.tick=.5;for(const m of near(z.x,z.y,z.r)){dmg(m,.15+.02*z.lv,'e_hs','#e8c890');ST(m).blind=1}}
    if(z.k==='qs'){z.tick=1;for(const m of near(z.x,z.y,z.r+20)){dmg(m,.2+.03*z.lv,'e_lx','#e8c890')}}
    if(z.k==='lava'){z.tick=.5;for(const m of near(z.x,z.y,z.r)){dmg(m,.2,'x_th','#ffb070');burn(m)}}
    if(z.k==='net'){z.tick=.35;for(const m of near(z.x,z.y,z.r)){dmg(m,.35+.05*z.lv,'x_lw','#fff27a');E4.push({k:'spk',x:m.x,y:midY(m),r:12,t:0,life:.28})}}}
  // 流沙：把怪往中心拉
  for(const z of Z)if(z.k==='qs'&&z.t<z.life)for(const m of near(z.x,z.y,z.r+30)){const dx=z.x-m.x,dy=z.y-m.y,L=Math.hypot(dx,dy);if(L>6){m.kx=(m.kx||0)+dx/L*28*dt;m.ky=(m.ky||0)+dy/L*18*dt;m.kret=Math.max(m.kret||0,1.4)}}
  for(let i=Z.length-1;i>=0;i--)if(Z[i].t>=Z[i].life)Z.splice(i,1);
  // 怪物狀態
  for(const m of W.mons){const s=m.s4;if(!s||!alive(m))continue;
    const fz0=s.frz>0;for(const k of['chill','frz','burn','psn','shock','slow','thorn','blind','iron'])if(s[k]>0)s[k]-=dt;
    if(fz0&&!(s.frz>0)&&G.hasUq('hs_wan')){E4.push({k:'icebrst',x:m.x,y:midY(m),gy:m.y+2,t:0,life:.95});dmg(m,(.8+.1*Math.max(1,lvOf('s_bf')))*.5,'s_bf','#bfeaff')}
    if(s.chill>0&&s.chX==null){s.chX=1;s.chill+=G.P.chill||0}if(!(s.chill>0))s.chX=null;
    if(s.burn>0){s.bt-=dt;if(s.bt<=0){s.bt=.5;tick(m,.12*(1+(G.P.burn||0)/100),'#ff9a50','f_hy')}}
    if(s.psn>0){s.pt-=dt;if(s.pt<=0){s.pt=.5;tick(m,.1,'#9fe070')}}
    if(s.thorn>0){s.tt-=dt;if(s.tt<=0){s.tt=.8;tick(m,.12,'#b8d070');m.kx=(m.kx||0)+rnd(-2,2);m.kret=Math.max(m.kret||0,.8)}}
    if(s.shock>0&&Math.random()<dt*1.4){m.stun=Math.max(m.stun||0,.35);txt(m.x,headY(m)-4,'斷','#fff27a');E4.push({k:'spk',x:m.x,y:midY(m),t:0,life:.3})}
    if(s.frz>0)m.stun=Math.max(m.stun||0,.05)}
};
/* ---------- 繪圖工具 ---------- */
let seedT=0;const jag=(x0,y0,x1,y1,n,amp,sd)=>{const pts=[[x0,y0]];let s=sd;const R=()=>{s=(s*9301+49297)%233280;return s/233280-.5};const dx=x1-x0,dy=y1-y0,L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L;
  for(let i=1;i<n;i++){const u=i/n,o=R()*amp*2*Math.sin(Math.PI*u)+R()*amp*.6;pts.push([x0+dx*u+nx*o,y0+dy*u+ny*o])}pts.push([x1,y1]);return pts};
function bolt(c,pts,w,col,al){c.save();c.globalCompositeOperation='lighter';c.lineJoin='round';c.lineCap='round';
  const path=()=>{c.beginPath();pts.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]))};
  c.globalAlpha=al*.35;c.strokeStyle='rgba('+col+',1)';c.lineWidth=w*3.2;c.shadowColor='rgba('+col+',1)';c.shadowBlur=14;path();c.stroke();
  c.globalAlpha=al*.8;c.lineWidth=w*1.4;c.shadowBlur=6;path();c.stroke();
  c.globalAlpha=al;c.strokeStyle='#fffef0';c.lineWidth=Math.max(1,w*.5);c.shadowBlur=0;path();c.stroke();c.restore()}
function boltPx(c,pts,w,col,al){if(al<=.03)return;const P=[];for(let i=1;i<pts.length;i++){const[x0,y0]=pts[i-1],[x1,y1]=pts[i],n=Math.max(1,Math.ceil(Math.max(Math.abs(x1-x0),Math.abs(y1-y0))));for(let j=i>1?1:0;j<=n;j++)P.push(Math.round(x0+(x1-x0)*j/n),Math.round(y0+(y1-y0)*j/n))}
  const core=w<1.1?1:w<3?2:w<7?3:5,rg=col.split(',').map(Number),lay=(d,f,a)=>{const s=core+d*2,o=d+(core>>1);c.globalAlpha=Math.min(1,a);c.fillStyle=f;c.beginPath();for(let i=0;i<P.length;i+=2)c.rect(P[i]-o,P[i+1]-o,s,s);c.fill('nonzero')};
  c.save();c.shadowBlur=0;c.globalCompositeOperation='lighter';lay(w<1.3?2:4,'rgb('+rg.map(v=>Math.round(v*.5))+')',al*.4);c.globalCompositeOperation='source-over';if(w>1.3)lay(2,'rgb('+rg.map((v,i)=>Math.round(v*[.86,.62,.35][rg[2]>200?0:i]))+')',al*.75);lay(1,'rgb('+rg+')',al);lay(0,'#fffff0',al*1.4);c.restore()}
const fl=t=>(Math.floor(t*20)%997)+1;
function iceShard(c,x,y,a,L,w,al){c.save();c.translate(x,y);c.rotate(a);c.globalAlpha=al;c.fillStyle='#e8f8ff';c.strokeStyle='#5ab0e8';c.lineWidth=1;c.beginPath();c.moveTo(L,0);c.lineTo(0,-w);c.lineTo(-L*.4,0);c.lineTo(0,w);c.closePath();c.fill();c.stroke();c.fillStyle='#9fd8ff';c.beginPath();c.moveTo(L,0);c.lineTo(0,w);c.lineTo(-L*.4,0);c.closePath();c.fill();c.restore()}
/* 木系：靈蓮、荊棘藤、樹根 */
function flower(c,x,y,s,t,pulse,burnt,rain){if(s<=0)return;const sw=Math.sin(t*1.8)*1.2,op=.62+.06*Math.sin(t*2.2)+pulse*.5;c.save();c.translate(x,y);c.scale(s,s);c.lineCap='round';c.lineJoin='round';
  // 蓮葉
  for(const[lx,ly,rx,ry,col]of[[-9,-1,8,3,'#2f8a5a'],[9,0,7.5,2.8,'#2a7c52'],[1,2,8,2.8,'#3aa06a']]){c.fillStyle='#123c2a';c.beginPath();c.ellipse(lx,ly+.8,rx+.8,ry+.8,0,0,7);c.fill();c.fillStyle=col;c.beginPath();c.ellipse(lx,ly,rx,ry,0,0,7);c.fill();c.strokeStyle='rgba(170,240,190,.6)';c.lineWidth=.6;c.beginPath();c.moveTo(lx-rx*.7,ly);c.lineTo(lx+rx*.7,ly);c.stroke()}
  // 莖
  c.strokeStyle='#17452c';c.lineWidth=3.6;c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(-4,-8,sw,-15);c.stroke();c.strokeStyle='#56b878';c.lineWidth=1.8;c.stroke();
  c.translate(sw,-16);const b=1+pulse*.16;c.scale(b,b);
  // 光暈
  c.save();c.globalCompositeOperation='lighter';const R=15+pulse*8,g=c.createRadialGradient(0,-6,0,0,-6,R);g.addColorStop(0,rain?'rgba(140,255,190,.6)':'rgba(255,170,215,.45)');g.addColorStop(1,'rgba(255,120,190,0)');c.fillStyle=g;c.beginPath();c.arc(0,-6,R,0,7);c.fill();c.restore();
  // 花瓣：後排→前排
  const petal=(a,L,w,c0,c1)=>{c.save();c.rotate(a);const q=c.createLinearGradient(0,0,0,-L);q.addColorStop(0,c0);q.addColorStop(1,c1);c.fillStyle=q;c.strokeStyle='#8a2a62';c.lineWidth=.8;c.beginPath();c.moveTo(0,1);c.bezierCurveTo(-w,-L*.25,-w*.9,-L*.7,0,-L);c.bezierCurveTo(w*.9,-L*.7,w,-L*.25,0,1);c.closePath();c.fill();c.stroke();c.restore()};
  for(const a of[-.75,.75,0])petal(a*op,16,5,'#e070a8','#ffd0e6');
  c.save();c.globalCompositeOperation='lighter';c.fillStyle='rgba(255,225,130,'+(.7+pulse*.3)+')';c.beginPath();c.arc(0,-7,3.2+pulse*2.5,0,7);c.fill();c.restore();
  for(const a of[-1.5,1.5])petal(a*op,14,4.6,'#f088b8','#ffe4f0');
  for(const a of[-.8,.8])petal(a*op,11,4.6,'#ff9cc8','#fff2f8');petal(0,8.5,4.4,'#ffa8d0','#ffffff');
  c.fillStyle='#2f8a5a';c.beginPath();c.ellipse(0,1.2,4,1.8,0,0,7);c.fill();c.restore();
  // 飄浮靈光
  c.save();c.globalCompositeOperation='lighter';for(let i=0;i<3;i++){const u=(t*.45+i/3)%1;c.globalAlpha=s*Math.sin(Math.PI*u)*.9;c.fillStyle=rain?'#a0ffc8':'#ffd0ea';c.beginPath();c.arc(x+Math.sin(i*2.4+t)*11,y-10-u*24,1.2,0,7);c.fill()}c.restore()}
function thornBind(c,m,s,mx,gy,hy,t,front){const H0=Math.max(22,gy-hy),X0=Math.max(11,H0*.34)*2.6+10;pixDraw(c,mx-X0,gy-H0*1.25-8,mx+X0,gy+14,Math.min(1,s.thorn/.4),g=>thornBind0(g,m,s,mx,gy,hy,t,front))}
function thornBind0(c,m,s,mx,gy,hy,t,front){const H=Math.max(22,gy-hy),w=Math.max(11,H*.34),q0=Math.min(1,(5-s.thorn)/.42),q=q0<.55?Math.pow(1-q0/.55,1.5):-.13*Math.sin((q0-.55)/.45*Math.PI),pull=1.04+q*1.3+.035*Math.sin(t*9),lw=Math.max(3,H*.088),al=1;
  for(let j=0;j<4;j++){const cy=gy-H*(.3+j*.19),sl=(j%2?1:-1)*H*.07,ww=w*pull*(j===3?.8:j===0?.9:1),o=[];
    if(front){for(let i=0;i<=14;i++){const a=Math.PI*(i/14);o.push([mx+Math.cos(a)*ww,cy+Math.cos(a)*sl+Math.sin(a)*H*.09])}thornVine(c,o,lw,al,6)}
    else{c.save();c.globalAlpha=al;c.strokeStyle='#1c3214';c.lineWidth=lw+.8;c.beginPath();for(let i=0;i<=14;i++){const a=Math.PI*(1+i/14),x=mx+Math.cos(a)*ww,y=cy+Math.cos(a)*sl+Math.sin(a)*H*.09;i?c.lineTo(x,y):c.moveTo(x,y)}c.stroke();c.restore()}}
  if(front){const o=[];for(let i=0;i<=16;i++){const u=i/16;o.push([mx+w*pull*(.9-Math.sin(u*2.6)*.35)+u*u*w*.9,gy-H*.3*(1-u)+2+Math.sin(u*5)*1.5])}thornVine(c,o,lw*.85,al,7)}}
const whip=(x0,y0,x1,y1,t)=>{const L=Math.hypot(x1-x0,y1-y0)||1,nx=-(y1-y0)/L,ny=(x1-x0)/L,n=Math.max(4,Math.round(L/4)),o=[];for(let i=0;i<=n;i++){const u=i/n,w=Math.sin(u*L*.13-t*26)*5*Math.sin(Math.PI*u);o.push([x0+(x1-x0)*u+nx*w,y0+(y1-y0)*u+ny*w])}return o};
function thornVine(c,pts,w,al,sp){const path=()=>{c.beginPath();pts.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]))};c.save();c.globalAlpha*=al;c.lineCap='round';c.lineJoin='round';
  let acc=0,sd=1;for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i],dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy)||1;acc+=L;if(acc<sp)continue;acc=0;sd=-sd;const nx=-dy/L*sd,ny=dx/L*sd,ux=dx/L,uy=dy/L,h=w*1.9;
    c.fillStyle='#ff5a5a';c.strokeStyle='#4a0f18';c.lineWidth=.8;c.beginPath();c.moveTo(b[0]-ux*w*.7,b[1]-uy*w*.7);c.lineTo(b[0]+nx*h+ux*1.2,b[1]+ny*h+uy*1.2);c.lineTo(b[0]+ux*w*.7,b[1]+uy*w*.7);c.closePath();c.fill();c.stroke()}
  c.strokeStyle='#14240f';c.lineWidth=w+1.6;path();c.stroke();c.strokeStyle='#3f7a2c';c.lineWidth=w;path();c.stroke();c.strokeStyle='#a4e060';c.lineWidth=w*.32;path();c.stroke();c.restore()}
// 滿地樹根：先畫到離屏圖，再由中心往外長出
function rootImg(z,st){st=st||0;const key='ri'+st;if(z[key])return z[key];const K=3,W0=z.r*2+30,H0=z.r+40,cv=document.createElement('canvas');cv.width=W0*K;cv.height=H0*K;const g=cv.getContext('2d');g.scale(K,K);g.translate(W0/2,H0/2+6);g.lineCap='round';
  let s=Math.floor(z.seed*997)+7;const R=()=>{s=(s*9301+49297)%233280;return s/233280};const roots=[];
  const grow=(x,y,a,L,w,up,dep)=>{const p=[[x,y,w,0]],n=Math.max(5,Math.round(L/4)),ph=R()*6,am=.12+R()*.12;for(let i=1;i<=n;i++){const u=i/n;a+=Math.sin(ph+i*.9)*am;x+=Math.cos(a)*L/n;y+=Math.sin(a)*L/n;p.push([x,y,w*(1-u*.8),up*Math.sin(Math.PI*Math.min(1,u*1.15))]);if(dep&&(i===Math.round(n*.4)||i===Math.round(n*.7)))grow(x,y,a+(R()<.5?-1:1)*(.55+R()*.4),L*(1-u)*.9+7,w*(1-u*.8)*.75,0,dep-1)}roots.push(p)};
  const N=9;for(let i=0;i<N;i++)grow(R()*8-4,R()*8-4,i/N*6.283+R()*.35,z.r*(.75+R()*.27),5.6+R()*2,i%3===0?9:i%3===1?3:0,1);
  for(let i=0;i<4;i++){const q=R()*6.283,d=z.r*(.35+R()*.35);grow(Math.cos(q)*d,Math.sin(q)*d,q+1.3+R()*.5,z.r*.5,3.6,5,0)}
  const col=st===2?['#0c0908','#2c2421','#5c4e48']:st?['#1a0804','#7a2408','#ff9a30']:['#1c1008','#6e4826','#b98a52'];
  const P=(q,o)=>[q[0],q[1]*.5-q[3]+o];
  const seg=(p,dw,c0,o,f)=>{g.strokeStyle=c0;for(let i=1;i<p.length;i++){const a=P(p[i-1],o),b=P(p[i],o);g.lineWidth=Math.max(.5,p[i][2]*f+dw);g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()}};
  // 泥土與影子
  const e=g.createRadialGradient(0,0,0,0,0,z.r);e.addColorStop(0,st===2?'rgba(16,12,10,.7)':st?'rgba(120,40,10,.6)':'rgba(48,32,16,.62)');e.addColorStop(.7,st===2?'rgba(16,12,10,.4)':st?'rgba(90,30,10,.35)':'rgba(48,34,18,.36)');e.addColorStop(1,'rgba(40,28,16,0)');g.save();g.scale(1,.5);g.fillStyle=e;g.beginPath();g.arc(0,0,z.r,0,7);g.fill();g.restore();
  g.globalAlpha=.4;for(const p of roots){g.strokeStyle='#000';for(let i=1;i<p.length;i++){g.lineWidth=p[i][2]+1;g.beginPath();g.moveTo(p[i-1][0],p[i-1][1]*.5+2.2);g.lineTo(p[i][0],p[i][1]*.5+2.2);g.stroke()}}g.globalAlpha=1;
  roots.sort((a,b)=>a[a.length-1][1]-b[b.length-1][1]);
  for(const p of roots){seg(p,1.8,col[0],0,1);seg(p,0,col[1],0,1);seg(p,0,col[2],-.8,.3)}
  if(!st)for(const p of roots)if(R()<.3){const q=P(p[Math.floor(p.length*.65)],-1.5);g.fillStyle='#24521c';g.beginPath();g.ellipse(q[0],q[1],3,1.7,R()*3,0,7);g.fill();g.fillStyle='#7cc850';g.beginPath();g.ellipse(q[0]-.4,q[1]-.5,2.2,1.1,R()*3,0,7);g.fill()}
  return z[key]={cv,w:W0,h:H0,oy:H0/2+6}}
/* 水系：冰晶、雪花、水滴、地面冰霜 */
// 冰晶：第一版柱狀冰晶的畫法，底部加寬（肩寬 S、底寬 B）
function crystal(c,x,y,L,w,ang,al,thin){if(L<=1)return;const S=thin?L*.13:Math.max(w*.8,L*.2),B=thin?L*.2:Math.max(w*1.5,L*.36);c.save();c.translate(x,y);c.rotate(ang);c.globalAlpha*=al;c.lineJoin='round';const n=-L*.72;
  c.fillStyle='#d9f5ff';c.beginPath();c.moveTo(-B,0);c.lineTo(-S,n);c.lineTo(-S*.1,-L);c.lineTo(-B*.2,B*.12);c.closePath();c.fill();
  c.fillStyle='#4aa6e6';c.beginPath();c.moveTo(B,0);c.lineTo(S,n*.92);c.lineTo(-S*.1,-L);c.lineTo(-B*.2,B*.12);c.closePath();c.fill();
  c.fillStyle='#93d6fa';c.beginPath();c.moveTo(-B*.2,B*.12);c.lineTo(-S*.1,-L);c.lineTo(S*.45,n*.85);c.lineTo(B*.42,B*.08);c.closePath();c.fill();
  c.strokeStyle='#1d5f9e';c.lineWidth=.9;c.beginPath();c.moveTo(-B,0);c.lineTo(-S,n);c.lineTo(-S*.1,-L);c.lineTo(S,n*.92);c.lineTo(B,0);c.lineTo(B*.42,B*.08);c.lineTo(-B*.2,B*.12);c.closePath();c.stroke();
  c.strokeStyle='rgba(255,255,255,.95)';c.lineWidth=.9;c.beginPath();c.moveTo(-B*.66,n*.22);c.lineTo(-S*.68,n*.88);c.stroke();c.restore()}
function flake(c,x,y,R,rot,al){c.save();c.translate(x,y);c.rotate(rot);c.globalAlpha*=al;c.strokeStyle='#f2fcff';c.lineWidth=.8;c.beginPath();for(let i=0;i<3;i++){const q=i*1.0472,a=Math.cos(q)*R,b=Math.sin(q)*R;c.moveTo(-a,-b);c.lineTo(a,b)}c.stroke();c.restore()}
// 玄冰甲：四面冰盾繞身飛
function iceShield(c,x,y,h,sq,al){const w=h*.4;c.save();c.translate(x,y);c.scale(sq,1);c.globalAlpha=al;c.lineJoin='round';const O=[[0,-.56],[.55,-.4],[1,-.44],[.92,.08],[.55,.4],[0,.68],[-.55,.4],[-.92,.08],[-1,-.44],[-.55,-.4]],T=(q,k)=>[q[0]*w*k,q[1]*h*k],pth=(p,k)=>{c.beginPath();p.forEach((q,i)=>{const a=T(q,k);i?c.lineTo(a[0],a[1]):c.moveTo(a[0],a[1])});c.closePath()};
  c.fillStyle='#4aa6e6';pth(O,1);c.fill();c.fillStyle='#d9f5ff';pth([O[0],O[9],O[8],O[7],O[6],O[5]],1);c.fill();c.strokeStyle='#1d5f9e';c.lineWidth=1;pth(O,1);c.stroke();
  c.fillStyle='#93d6fa';pth(O,.68);c.fill();c.fillStyle='#bfeaff';pth([O[0],O[9],O[8],O[7],O[6],O[5]],.68);c.fill();c.strokeStyle='rgba(255,255,255,.9)';c.lineWidth=.8;pth(O,.68);c.stroke();flake(c,0,0,h*.2,0,1);c.restore()}
function iceShields(c,px,py,t,a,g,front){pixDraw(c,px-50,py-52,px+50,py+12,a*(front?1:.85),G=>iceShields0(G,px,py,t,1,g,front));
  if(front){pfB(px-52,py-34,px+52,py+16);for(let i=0;i<14;i++){const u=(t*.42+hsh(i,115))%1,q=t*1.9+i*.449;pfA(px+Math.cos(q)*(29+u*5),py-10+Math.sin(q)*7+u*13,7+u*7,3+u*3,3+u*2,.34*Math.sin(Math.PI*u))}mistE(c,t,a*.9,2)}}
function iceShields0(c,px,py,t,a,g,front){const o=[];for(let i=0;i<4;i++){const q=t*1.9+i*1.5708;o.push([Math.cos(q),Math.sin(q),i])}o.sort((A,B)=>A[1]-B[1]);for(const[cs,sn,i]of o){if((sn>0)!==front)continue;iceShield(c,px+cs*29*g,py-23+sn*8+Math.sin(t*2.6+i*1.7)*1.6,(20+sn*2.5)*g,.42+.58*Math.abs(sn),1)}}
// 甘霖三種樣式：0 水蓮台、1 淨瓶甘露、2 靈泉湧氣
/* 甘霖：腳底水紋＋藍色光暈（人物後方） */
function glBack(c,px,py,t,a){const e=1-Math.pow(1-Math.min(1,(8-P4.gl)/.5),3);c.save();
  for(let i=0;i<4;i++){const u=(t*.36+i/4)%1,R=9+u*27,al=a*Math.min(1,u*6)*Math.pow(1-u,1.3);
    c.globalAlpha=al*.16;c.fillStyle='#4aa8ff';c.beginPath();c.ellipse(px,py,R,R*.36,0,0,7);c.fill();
    c.globalAlpha=al*.6;c.strokeStyle='#1c62c0';c.lineWidth=1.5-u*.6;c.beginPath();c.ellipse(px,py+.9,R,R*.36,0,0,7);c.stroke();
    c.globalAlpha=al;c.strokeStyle='#b4e4ff';c.lineWidth=1.3-u*.6;c.beginPath();c.ellipse(px,py,R,R*.36,0,0,7);c.stroke()}
  if(window.__ghost)for(const[d,al,col]of[[2,.1,'#1060ff'],[0,.3,'#2a8cff']])for(let i=0;i<8;i++){const q=i*.785,R=2.2+d+.7*Math.sin(t*3);window.__ghost(c,px+Math.cos(q)*R,py+Math.sin(q)*R,W.face,a*e*al,col,null,null,1)}
  c.restore()}
/* 甘霖：上升的水氣（人物前方） */
function glRise(c,px,py,t,a){c.save();
  for(let i=0;i<9;i++){const v=t*.55+i*.618,u=v%1,n=Math.floor(v),x0=px+Math.sin(i*2.39+n*1.7)*21,H=28+(i%3)*9,al=a*Math.sin(Math.PI*u),y0=py+2-u*32;
    for(const[w0,col,m]of[[3.4,'50,140,255',.75],[1.5,'205,240,255',.95]]){c.beginPath();
      for(let j=0;j<=10;j++){const w=j/10,x=x0+Math.sin(w*4+t*3+i)*3.6*w-(1-w)*w0,y=y0-w*H;j?c.lineTo(x,y):c.moveTo(x,y)}
      for(let j=10;j>=0;j--){const w=j/10,x=x0+Math.sin(w*4+t*3+i)*3.6*w+(1-w)*w0;c.lineTo(x,y0-w*H)}c.closePath();
      const G=c.createLinearGradient(0,y0,0,y0-H);G.addColorStop(0,'rgba('+col+',0)');G.addColorStop(.3,'rgba('+col+','+m+')');G.addColorStop(1,'rgba('+col+',0)');c.globalAlpha=al;c.fillStyle=G;c.fill()}}
  c.restore()}
/* 火系：全部用同一個像素火焰引擎。pfB 設範圍 → pfA 加一團熱、pfC 加一條熱 → pfE 乘上流動雜訊、對色盤、畫出（1 格=1 遊戲像素） */
const hsh=(i,k)=>{const v=Math.sin(i*127.1+k*311.7)*43758.5453;return v-Math.floor(v)};
const FN_=new Float32Array(4096);for(let i=0;i<4096;i++)FN_[i]=hsh(i&63,(i>>6)+11);
function fnz(x,y){const xi=Math.floor(x),yi=Math.floor(y);let u=x-xi,v=y-yi;u=u*u*(3-2*u);v=v*v*(3-2*v);const X=xi&63,X1=(xi+1)&63,Y=(yi&63)<<6,Y1=((yi+1)&63)<<6;return(FN_[Y+X]*(1-u)+FN_[Y+X1]*u)*(1-v)+(FN_[Y1+X]*(1-u)+FN_[Y1+X1]*u)*v}
const PM=384,PH=new Float32Array(PM*PM),FPAL=[[.2,[92,20,14,150]],[.3,[176,34,10,235]],[.42,[232,72,14,255]],[.58,[255,130,26,255]],[.8,[255,190,62,255]],[1.08,[255,236,150,255]],[1.5,[255,252,226,255]]].map(([v,q])=>[v,(q[3]<<24|q[2]<<16|q[1]<<8|q[0])>>>0]);
let PAL=FPAL,PCV=null,PCX,PIM,PD,PX=0,PY=0,PW=0,PT=0;
function pfB(x0,y0,x1,y1){if(!PCV){PCV=document.createElement('canvas');PCV.width=PCV.height=PM;PCX=PCV.getContext('2d',{willReadFrequently:true});PIM=PCX.createImageData(PM,PM);PD=new Uint32Array(PIM.data.buffer)}
  PX=Math.floor(x0);PY=Math.floor(y0);PW=Math.min(PM,Math.ceil(x1-PX));PT=Math.min(PM,Math.ceil(y1-PY));for(let j=0;j<PT;j++)PH.fill(0,j*PM,j*PM+PW)}
function pfA(x,y,r,up,dn,pw){if(r<.4||pw<=0)return;const cx=x-PX,cy=y-PY,x0=Math.max(0,Math.floor(cx-r)),x1=Math.min(PW-1,Math.ceil(cx+r)),y0=Math.max(0,Math.floor(cy-up)),y1=Math.min(PT-1,Math.ceil(cy+dn));
  for(let j=y0;j<=y1;j++){const v=j<cy?(cy-j)/up:(j-cy)/dn,vv=1-v*v;if(vv<=0)continue;for(let i=x0;i<=x1;i++){const u=(i-cx)/r,w=vv-u*u;if(w>0)PH[j*PM+i]+=pw*w*w}}}
function pfC(xa,ya,xb,yb,ra,rb,pw){const n=Math.max(1,Math.ceil(Math.hypot(xb-xa,yb-ya)/Math.max(1.2,Math.min(ra,rb)*.6)));for(let i=0;i<=n;i++){const v=i/n,r=ra+(rb-ra)*v;pfA(xa+(xb-xa)*v,ya+(yb-ya)*v,r,r,r,pw)}}
function pfE(c,t,sd,fx,fy,amp,al,g){const G=g||c,ox=sd*9,T=t*9;for(let j=0;j<PT;j++)for(let i=0;i<PW;i++){const n=j*PM+i;let h=PH[n];if(h<.12){PD[n]=0;continue}
    if(h>1)h=1+(h-1)*.25;const X=i+PX%64,Y=j+PY%64,s=X*-fy+Y*fx,l=-(X*fx+Y*fy),wx=(fnz(s*.06+ox,l*.05+T*.35)-.5)*9,z=fnz((s+wx)*.17+ox,l*.075+T)*.66+fnz((s+wx)*.36,l*.17+T*1.7+7)*.34;h*=1-amp+amp*(.18+1.55*z);
    let o=0;for(const[v,q]of PAL){if(h<v)break;o=q}PD[n]=o}
  PCX.putImageData(PIM,0,0,0,0,PW,PT);const sm=c.imageSmoothingEnabled;c.save();c.imageSmoothingEnabled=false;c.globalCompositeOperation='source-over';c.globalAlpha=al;c.drawImage(PCV,0,0,PW,PT,PX,PY,PW,PT);c.restore();c.imageSmoothingEnabled=sm}
function pfGlow(c,x,y,r,a,col){c.save();c.globalCompositeOperation='lighter';const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'rgba('+(col||'255,150,45')+','+a+')');g.addColorStop(1,'rgba(255,60,10,0)');c.fillStyle=g;c.globalAlpha=1;c.fillRect(x-r,y-r,r*2,r*2);c.restore()}
/* 小火苗（燃燒狀態、著火的藤蔓、燎原）：預先畫好 16 格重複使用 */
const FS={};function flameStrip(H){if(FS[H])return FS[H];const W0=Math.ceil(H*.75)+4,H0=H+6,cv=document.createElement('canvas');cv.width=W0*16;cv.height=H0;const g=cv.getContext('2d');
  for(let f=0;f<16;f++){pfB(0,0,W0,H0);const r=H*.3,sw=Math.sin(f*1.571);pfA(W0/2,H0-r-1,r,r*1.5,r*.9,1.2);for(let i=1;i<6;i++){const v=i/5,w=r*(1-v*.8);pfA(W0/2+sw*v*v*H*.13,H0-r-1-v*H*.62,w,w*1.3,w,.8-.25*v)}const u=(f%8)/8;pfA(W0/2+(f<8?-1:1)*H*.2,H0-H*.35-u*H*.45,H*.11*(1-u*.6),H*.17,H*.1,.8);pfE({save(){},restore(){},drawImage(){g.drawImage(PCV,0,0,W0,H0,f*W0,0,W0,H0)}},f*.075,H*.37,0,-1,.8,1)}
  return FS[H]={cv,W0,H0}}
function flame(c,x,y,h,w,a,t,ph){const H=h<13?14:h<17?18:h<22?22:28,s=flameStrip(H),f=(Math.floor(t*13+ph*2.7)%16+16)%16,sm=c.imageSmoothingEnabled;c.save();c.imageSmoothingEnabled=false;c.globalCompositeOperation='source-over';c.globalAlpha=Math.max(0,Math.min(1,a));c.drawImage(s.cv,f*s.W0,0,s.W0,s.H0,Math.round(x-s.W0/2),Math.round(y-s.H0+2),s.W0,s.H0);c.restore();c.imageSmoothingEnabled=sm}
/* 火鴉：火焰組成的鳥，翅膀拍動、尾巴拖火 */
function fireCrow(c,x,y,a,t,s,tr){const ca=Math.cos(a),sa=Math.sin(a),m=ca<0?-1:1,P=(u,v)=>[x+(ca*u-sa*v*m)*s,y+(sa*u+ca*v*m)*s],cap=(u0,v0,u1,v1,r0,r1,pw)=>{const p=P(u0,v0),q=P(u1,v1);pfC(p[0],p[1],q[0],q[1],r0*s,r1*s,pw)};
  pfGlow(c,x,y,46,.5);const f=Math.sin(t*20),wing=(k,pw)=>{for(let i=0;i<5;i++){const e=i/4,L=25-e*9,an=1.9+e*.62;cap(2-e*4,-2*k,2-e*4+Math.cos(an)*L,-2-Math.sin(an)*L*k,3.4,1.1,pw)}cap(5,-2,-3,-13*k-2,3.6,2.4,pw)};
  let x0=x-44*s,x1=x+44*s,y0=y-44*s,y1=y+44*s;
  pfB(x0,y0,x1,y1);wing(.45-.5*f,.3);pfE(c,t,1,-ca,-sa,.6,.95);
  pfB(x0,y0,x1,y1);for(const[d,L]of[[-3,20],[0,28],[3,19]])cap(-7,d*.5,-7-L,d*1.9+Math.sin(t*15+d)*2.5,3.2,.9,.5);cap(-8,0,5,-.5,4.6,5,.62);cap(5,-1,11,-2,4.8,3.8,.75);cap(13,-1.6,18,0,2.2,.8,1.1);pfE(c,t,2,-ca,-sa,.5,1);
  pfB(x0,y0,x1,y1);wing(.75+.5*f,.42);pfE(c,t,3,-ca,-sa,.55,1);
  const px=(u,v,z,col)=>{const p=P(u,v);c.fillStyle=col;c.fillRect(Math.round(p[0]-z/2),Math.round(p[1]-z/2),z,z)};c.globalAlpha=1;px(10,-2.6,3,'#5a0e04');px(10.4,-2.9,2,'#ffffff')}
/* 赤炎舌：一股火流往前噴，越遠越寬越散 */
function fireBreath(c,hx,hy,f,t,a){const ca=Math.cos(f.a),sa=Math.sin(f.a),R=(u,v)=>[hx+ca*u-sa*v,hy+sa*u+ca*v],front=12+f.t*430,ex=R(150,0);
  pfB(Math.min(hx,ex[0])-46,Math.min(hy,ex[1])-52,Math.max(hx,ex[0])+46,Math.max(hy,ex[1])+46);
  for(let i=0;i<74;i++){const v=t*(1.7+hsh(i,1)*.9)+hsh(i,2),n=Math.floor(v),u=v-n,k=i+n*53,far=112+hsh(k,3)*40,d=6+u*far;if(d>front)continue;const r=(3+u*13)*(.7+hsh(k,4)*.6),y=(hsh(k,5)-.5)*(3+u*44)+Math.sin(t*8+d*.05)*u*4,p=R(d,y);pfA(p[0],p[1]-u*u*7,r,r*1.25,r,(.85-.4*u)*Math.min(1,(1-u)*3.2))}
  const L=Math.min(front,78),q=R(5,0),e=R(L,Math.sin(t*9)*2);pfC(q[0],q[1],e[0],e[1],4,9,.3);
  pfGlow(c,hx+ca*8,hy+sa*8,36,.7*a,'255,220,130');pfE(c,t*1.5,4,ca,sa,.95,a);
  c.save();for(let i=0;i<18;i++){const v=t*(1.1+hsh(i,8))+hsh(i,9),n=Math.floor(v),u=v-n,d=20+u*(120+hsh(i+n*31,1)*46);if(d>front)continue;const p=R(d,(hsh(i+n*31,2)-.5)*(14+u*62));c.globalAlpha=a*(1-u);c.fillStyle=i%3?'#ffb040':'#fff0a0';const z=hsh(i,4)>.6?2:1;c.fillRect(Math.round(p[0]),Math.round(p[1]-u*10),z,z)}c.restore()}
/* 命中火花：小型火團 */
function fireBurst(c,x,y,r,k,t,sd){const e=1-Math.pow(1-k,2.4),R=r*1.5+6;pfB(x-R,y-R-8,x+R,y+R);if(k<.45)pfA(x,y,r*(.45+e*.5),r*(.5+e*.5),r*(.45+e*.4),1.3*(1-k/.45));
  for(let i=0;i<16;i++){const q=i*.3927+hsh(i,5)*.5+sd,d=r*e*(.55+hsh(i,6)*.85),s=r*(.24+hsh(i,7)*.2)*(1-k*.45);pfA(x+Math.cos(q)*d,y+Math.sin(q)*d*.85-k*k*12,s,s*1.5,s,.95*Math.pow(1-k,.7))}
  if(k<.4)pfGlow(c,x,y,r*1.6,.8*(1-k/.4),'255,215,130');pfE(c,t,sd,0,-1,1,1);if(r>20)for(let i=0;i<12;i++){const q=hsh(i,8)*6.283,d=r*1.7*e*(.5+hsh(i,9)*.6);c.save();c.globalAlpha=1-k;c.fillStyle=i%3?'#ffa030':'#fff0a0';c.fillRect(Math.round(x+Math.cos(q)*d),Math.round(y+Math.sin(q)*d*.8),i%2+1,i%2+1);c.restore()}}
/* 爆炎珠爆炸：中央火球＋一圈往外推的火圈。part 0=地面與後半圈、1=前半圈與火星 */
const FBC=[];for(let i=0;i<34;i++)FBC.push({q:hsh(i,1)*6.283,b:hsh(i,2)*.08,l:.3+hsh(i,3)*.2,r:11+hsh(i,4)*8,j:.3+hsh(i,5)*.7,up:14+hsh(i,6)*20});
function fireBlast(c,x,y,k,t,sd,part,Rm,ring){Rm=Rm||60;const rk=Math.min(1,k/.72),R=6+Rm*(1-Math.pow(1-rk,1.9)),al=k>.6?Math.max(0,1-(k-.6)/.38):1;c.save();
  if(!part){c.save();c.translate(x,y);c.scale(1,.6);const g=c.createRadialGradient(0,0,R*.2,0,0,R*1.1);g.addColorStop(0,'rgba(50,14,6,.5)');g.addColorStop(.72,'rgba(120,34,10,.42)');g.addColorStop(.9,'rgba(255,150,46,.6)');g.addColorStop(1,'rgba(255,110,30,0)');c.globalAlpha=al;c.fillStyle=g;c.beginPath();c.arc(0,0,R*1.1,0,7);c.fill();c.restore()}
  pfB(x-Rm-(ring?14:28),y-(ring?(part?24:Rm*.6+34):94),x+Rm+(ring?14:28),y+(ring&&!part?8:Rm*.6+(ring?14:22)));
  if(!ring)for(const p of FBC){const a=(k-p.b)/p.l;if(a<=0||a>=1)continue;const q=p.q+sd,sn=Math.sin(q);if((sn>0)!==!!part)continue;const d=26*(1-Math.pow(1-a,2))*p.j,s=p.r*(.5+.5*Math.min(1,a/.2))*(1-.3*a);pfA(x+Math.cos(q)*d,y+sn*d*.6-10-p.up*a*a,s,s*1.6,s*.8,.8*Math.pow(1-a,.8))}
  // 火圈：緊密的一圈火牆，跟著半徑往外走，後面拖一點餘火
  const N=64;for(let i=0;i<N;i++){const q=(i+hsh(i,11)*.7)/N*6.283,sn=Math.sin(q),cs=Math.cos(q);if((sn>0)!==!!part)continue;const h=(9+hsh(i,12)*11)*(.55+.45*Math.min(1,k/.15))*(.35+.65*al),j=.95+hsh(i,13)*.1,r=5.4*(.5+.5*al);
    pfA(x+cs*R*j,y+sn*R*j*.6-2,r,h,r*.8,1.05*Math.min(1,al*1.5));if(i%2){const b=R*(.8-hsh(i,14)*.12);pfA(x+cs*b,y+sn*b*.6-3,r*.8,h*.7,r*.6,.42*al)}}
  pfE(c,t,sd,0,-1,.9,1);
  if(part){if(k<.3&&!ring)pfGlow(c,x,y-12,54,Math.pow(1-k/.3,2),'255,225,140');for(let i=0;i<26;i++){const q=hsh(i,8)*6.283,v=.5+hsh(i,9)*.65,u=Math.min(1,k*(1+hsh(i,2)*.3)),d=78*v*(1-Math.pow(1-u,2));c.globalAlpha=(1-u)*.95;c.fillStyle=i%3?'#ffa030':'#fff0a0';const z=hsh(i,4)>.55?2:1;c.fillRect(Math.round(x+Math.cos(q)*d),Math.round(y-10+Math.sin(q)*d*.6-u*30*hsh(i,3)),z,z)}}
  c.restore()}
/* 焚天：火柱＋兩道盤旋火龍＋腳下綻開的火圈。part 0=敵人後方、1=前方；mini=燎原用的小火柱 */
function skyfire(c,x,y,k,t,sd,part,mini){const up=1-Math.pow(1-Math.min(1,k/.22),3),out=k>.6?1-(k-.6)/.4:1,H=(mini?62:112)*up,al=Math.min(1,out*1.5);if(al<=0)return;c.save();
  const o=1-Math.pow(1-Math.min(1,Math.max(0,k-.03)/.32),2.4);if(!part)pfGlow(c,x,y-H*.4,mini?46:78,.6*al);
  const bw=mini?32:54;pfB(x-bw,y-H-34,x+bw,y+26);
  if(!part){const n=Math.ceil(H/6),W1=mini?11:17;for(let i=0;i<=n;i++){const v=i/n,w=W1*(1-v*.55)*(.45+.55*out),px=x+Math.sin(v*4-t*9+sd)*v*3;pfA(px,y-3-v*H*.86,w,w*1.5,w,.5*(1-v*.45)*out)}
    for(let i=0;i<(mini?16:34);i++){const v=t*(1.5+hsh(i,21))+hsh(i,22),m=Math.floor(v),u=v-m,j=i+m*37,w=W1*(.3+hsh(j,23)*.34)*(1-u*.55)*(.5+.5*out);pfA(x+(hsh(j,24)-.5)*W1*2.3*(1-u*.55),y-4-u*H*(.75+hsh(j,25)*.45),w,w*2.4,w,.62*(1-u*.5)*out)}}
  else for(let i=0;i<5;i++)pfA(x+(i-2)*7,y-1,6*out,(20+hsh(i,3)*14)*up,4,.6*out);
  for(let i=0;i<22;i++){const q=i/22*6.283+sd,sn=Math.sin(q);if((sn>0)!==!!part)continue;const r=(mini?18:30)*o,h=(12+hsh(i,2)*13)*(.4+.6*out);pfA(x+Math.cos(q)*r,y+sn*r*.45,5.4*(.5+.5*out),h,4,.95*out)}
  pfE(c,t*1.4,sd,0,-1,1,1);
  if(!mini){pfB(x-54,y-H-34,x+54,y+26);for(let j=0;j<2;j++){const hd=Math.min(1.3,Math.max(0,(k-.06)*1.8-j*.1)),TL=.6;for(let i=0;i<=56;i++){const v=i/56,u=hd-TL*(1-v);if(u<0||u>1)continue;const q=u*7.6+j*3.1416+sd,sn=Math.sin(q);if((sn>0)!==!!part)continue;const RR=(29-u*7)*(.55+.45*up),w=(1.4+5.4*Math.pow(v,.8))*(v>.93?(1-v)/.07*.6+.4:1);pfA(x+Math.cos(q)*RR,y-5-u*106+sn*RR*.32,w,w,w,(.36+.42*v)*out);if(i%4===0)pfA(x+Math.cos(q)*RR,y-9-u*106+sn*RR*.32,w*.55,w*1.7,w*.5,.45*out)}}pfE(c,t,sd+3,0,-1,.7,1)}
  if(part){for(let i=0;i<26;i++){const st=hsh(i,1)*.4,u=(k-st)/.6;if(u<=0||u>=1)continue;const s2=i%2?1:-1,px=x+s2*(6+hsh(i,2)*46*Math.sqrt(u))+Math.sin(u*9+i)*4,py=y-20-hsh(i,3)*H*.45-u*60;c.globalAlpha=1-u;c.fillStyle=i%3?'#ff9a30':'#fff0a0';const z=hsh(i,4)>.5?2:1;c.fillRect(Math.round(px),Math.round(py),z,z)}
    if(k<.2)pfGlow(c,x,y-22,46,1-k/.2,'255,235,170')}
  c.restore()}
/* 土系：像素岩石、沙塵、裂痕、流沙 */
const U32=(r,g,b,a)=>((a==null?255:a)<<24|b<<16|g<<8|r)>>>0;
const DPAL=[[.2,U32(112,84,52,80)],[.32,U32(146,112,70,150)],[.48,U32(180,142,90,200)],[.7,U32(210,174,116,222)],[.98,U32(238,212,158,235)]];
function dustE(c,t,sd,fx,fy,amp,al){PAL=DPAL;pfE(c,t,sd,fx,fy,amp,al);PAL=FPAL}
const RPAL=[U32(34,23,16),U32(70,50,35),U32(104,78,54),U32(140,108,74),U32(178,142,98),U32(218,186,136)],HPAL=[U32(24,12,10),U32(48,26,20),U32(74,40,28),U32(100,54,36),U32(128,72,44),U32(160,96,58)];
const RKC={};function rockSpr(R,sd,f,hot){const key=R+'|'+sd+'|'+f+'|'+(hot?1:0);if(RKC[key])return RKC[key];
  const A=f*.3927,ax=.37,ay=.24,az=.9,C=Math.cos(A),S=Math.sin(A),D=1-C,N=[],K=R<6?11:17;
  for(let i=0;i<K;i++){const v=1-2*(i+.5)/K,q=i*2.4+hsh(i,sd)*.9+sd,w=Math.sqrt(1-v*v),x=Math.cos(q)*w,y=Math.sin(q)*w,z=v;
    N.push([(ax*ax*D+C)*x+(ax*ay*D-az*S)*y+(ax*az*D+ay*S)*z,(ay*ax*D+az*S)*x+(ay*ay*D+C)*y+(ay*az*D-ax*S)*z,(az*ax*D-ay*S)*x+(az*ay*D+ax*S)*y+(az*az*D+C)*z,.66+hsh(i,sd+40)*.3])}
  const W0=R*2+5,m=W0/2,cv=document.createElement('canvas');cv.width=cv.height=W0;const g=cv.getContext('2d'),im=g.createImageData(W0,W0),d=new Uint32Array(im.data.buffer),P=hot?HPAL:RPAL;
  for(let j=0;j<W0;j++)for(let i=0;i<W0;i++){const x=(i+.5-m)/R,y=(j+.5-m)/R;let zt=9,z2=9,zb=-9,b=null;for(const n of N){const e=n[3]-n[0]*x-n[1]*y;if(n[2]>.02){const z=e/n[2];if(z<zt){z2=zt;zt=z;b=n}else if(z<z2)z2=z}else if(n[2]<-.02)zb=Math.max(zb,e/n[2]);else if(e<0)zt=-99}
    if(!b||zt<=zb)continue;const L=b[0]*-.5+b[1]*-.72+b[2]*.48;let s=1.7+L*3.1+(hsh(i*3+sd,j*7)-.5)*.9;if(R>5&&z2-zt<.07)s+=L>.1?.9:-.8;
    d[j*W0+i]=hot&&R>3&&z2-zt<.11?(z2-zt<.05?U32(255,206,84):U32(244,104,24)):P[Math.max(1,Math.min(5,Math.round(s)))]}
  const o=d.slice();for(let j=1;j<W0-1;j++)for(let i=1;i<W0-1;i++){const n=j*W0+i;if(!o[n]&&(o[n-1]||o[n+1]||o[n-W0]||o[n+W0]))d[n]=P[0]}
  g.putImageData(im,0,0);return RKC[key]=cv}
function rock(c,x,y,R,a,sd,hot,al){R=Math.max(1,Math.round(R));const f=((Math.round(a/.3927)%16)+16)%16,s=rockSpr(R,sd%5,f,hot),sm=c.imageSmoothingEnabled;c.save();c.imageSmoothingEnabled=false;c.globalCompositeOperation='source-over';c.globalAlpha=al==null?1:Math.max(0,al);c.drawImage(s,Math.round(x-s.width/2),Math.round(y-s.height/2));c.restore();c.imageSmoothingEnabled=sm}
/* 碎石噴飛：落地會彈一下；gy=地面比爆點低多少 */
function rockFly(c,x,y,gy,n,tt,k,v,big,hot,sd,r0){r0=r0||0;const G0=430;for(let i=0;i<n;i++){const q=(i+hsh(i,31+sd)*.8)/n*6.283,sp=v*(.35+hsh(i,32+sd)*.75),vz=70+hsh(i,33+sd)*110,h0=gy;const t1=(vz+Math.sqrt(vz*vz+2*G0*h0))/G0;let h,d=tt;if(tt<t1)h=h0+vz*tt-G0*tt*tt/2;else{const u=tt-t1,w=vz*.38;h=Math.max(0,w*u-G0*u*u/2);d=t1+Math.min(u,2*w/G0)*.6}
    const s=hsh(i,34+sd),R=1+s*s*big;rock(c,x+Math.cos(q)*(r0+sp*d+big*1.6*hsh(i,35)),y+gy+Math.sin(q)*(r0*.35+sp*d*.5+big*.9*hsh(i,35))-h-(hsh(i,36)-.5)*big*2,R,d*(7+s*6)*(Math.cos(q)<0?-1:1)+i,i,hot&&i%3,k>.7?(1-k)/.3:1)}}
function dustPuff(c,x,y,r,k,t,sd){const e=1-Math.pow(1-k,2.6),R=r*1.7+10;pfB(x-R,y-R-8,x+R,y+R);for(let i=0;i<16;i++){const q=i*.3927+hsh(i,5)*.6+sd,d=r*e*(.4+hsh(i,6)*.9),s=r*(.28+hsh(i,7)*.24)*(.6+.6*k);pfA(x+Math.cos(q)*d,y+Math.sin(q)*d*.7-k*9,s,s*1.2,s,.9*Math.pow(1-k,.9))}dustE(c,t*.45,sd,0,-1,.9,1)}
/* 山崩震波：一圈沙塵往外推，留下暗色裂痕（不發光） */
const CRK={};function crackImg(r,sd){const key=r+'|'+sd;if(CRK[key])return CRK[key];const W0=r*2+8,H0=r+10,cv=document.createElement('canvas');cv.width=W0;cv.height=H0;const g=cv.getContext('2d'),L=[];let n=sd*50;const R=()=>hsh(++n,3),walk=(x,y,q,len,w)=>{while(len>0&&w>.5){x+=Math.cos(q)*1.2;y+=Math.sin(q)*.6;L.push([Math.round(x),Math.round(y),Math.ceil(w)]);if(R()<.16)q+=(R()-.5)*1.7;if(R()<.045&&w>1)walk(x,y,q+(R()<.5?-1:1)*(.5+R()*.6),len*.5,w*.6);len-=1.2;w-=.012+R()*.03}};
  for(let i=0;i<8;i++)walk(W0/2+(R()-.5)*8,H0/2+(R()-.5)*4,(i+R()*.75)/8*6.283,r*(.55+R()*.5),2.6+R());
  g.fillStyle='rgba(196,160,110,.55)';for(const[x,y,w]of L)g.fillRect(x,y+1,w,w);g.fillStyle='#1d130b';for(const[x,y,w]of L)g.fillRect(x,y,w,Math.max(1,w-1));for(let i=0;i<70;i++){const q=R()*6.283,d=R()*r*.2;g.fillRect(Math.round(W0/2+Math.cos(q)*d),Math.round(H0/2+Math.sin(q)*d*.5),2,1)}
  return CRK[key]=cv}
function quake(c,x,y,r,k,t,sd,part){const u=Math.min(1,k/.42);if(!part){const im=crackImg(r,1+Math.floor(sd)%3),gr=1-Math.pow(1-Math.min(1,k/.12),2),sm=c.imageSmoothingEnabled;c.save();c.imageSmoothingEnabled=false;c.globalAlpha=k>.55?(1-k)/.45:1;c.beginPath();c.ellipse(x,y,(r+5)*gr,(r*.5+6)*gr,0,0,7);c.clip();c.drawImage(im,Math.round(x-im.width/2),Math.round(y-im.height/2));c.restore();c.imageSmoothingEnabled=sm}
  if(u>=1)return;const R=8+(r+4)*(1-Math.pow(1-u,2.1)),al=Math.pow(1-u,.7);pfB(x-r-26,y-r*.6-46,x+r+26,y+r*.6+18);
  for(let i=0;i<52;i++){const q=(i+hsh(i,11)*.8)/52*6.283,sn=Math.sin(q),cs=Math.cos(q);if((sn>0)!==!!part)continue;const j=.86+hsh(i,13)*.2,s=(6+hsh(i,12)*7)*(.6+.6*u);pfA(x+cs*R*j,y+sn*R*j*.55-3-u*8*hsh(i,14),s,s*1.35,s*.7,.8*al);if(i%2)pfA(x+cs*R*.6,y+sn*R*.33-4-u*12,s,s*1.2,s*.7,.4*al)}
  dustE(c,t*.5,sd,0,-1,.9,1)}
/* 山崩：巨石墜地，周圍跟著掉小石 */
function rockslide(c,x,y,tt,sd){const T0=.3,sh=(px,py,w,a)=>{c.save();c.globalAlpha=a;c.fillStyle='#000';c.beginPath();c.ellipse(px,py,w,w*.36,0,0,7);c.fill();c.restore()};
  const S=[];for(let i=0;i<9;i++){const q=i*2.4+sd,d=18+hsh(i,41)*30;S.push([x+Math.cos(q)*d,y+Math.sin(q)*d*.5,.14+i*.05+hsh(i,42)*.05,4+Math.round(hsh(i,43)*6),i])}S.sort((a,b)=>a[1]-b[1]);
  const fall=(px,py,tl,R,i,H)=>{const u=tt/tl;if(u<1){const w=u*u;sh(px,py,R*(.4+.6*u),.32*u);for(let g=3;g>0;g--){const v=Math.max(0,u-g*.05);rock(c,px-(1-v*v)*H*.16,py-(1-v*v)*H-R*.6,R*(1-g*.12),v*7+i,i,0,.12*(4-g))}rock(c,px-(1-w)*H*.16,py-(1-w)*H-R*.6,R,u*7+i,i)}
    else if(H<200){const b=(tt-tl)/.2,h=b<1?Math.sin(Math.PI*b)*R*.7:0;sh(px,py+1,R*.9,.3*Math.min(1,(1-tt)*4));rock(c,px,py-R*.6-h,R,7+i+Math.min(1,b)*.9,i,0,Math.min(1,(1-tt)*4))}};
  for(const[a,b,l,R,i]of S)if(b<=y)fall(a,b,l,R,i,150);if(tt<T0)fall(x,y,T0,25,2,210);for(const[a,b,l,R,i]of S)if(b>y)fall(a,b,l,R,i,150)}
/* 黃沙蔽日：旋轉的沙牆，part 0=敵人後面、1=前面 */
function sandstorm(c,z,x,y,a,t,part){const f=part?-1:1,g=Math.min(1,z.t/.5),H=64*g;pfB(x-92,y-116,x+92,y+40);
  for(let l=0;l<7;l++){const v=l/6,rr=z.r*(.72+.3*v+.05*Math.sin(t*3+l))*(.5+.5*g),n=11;for(let i=0;i<n;i++){const j=l*17+i,q=(i+hsh(j,1)*.9)/n*6.283+t*(2.7-v*.7+hsh(l,2)*.5)+l*1.3,sn=Math.sin(q);if((sn>0)!==!!part)continue;const s=9+hsh(j,3)*9;pfA(x+Math.cos(q)*rr,y+sn*rr*.42-4-v*H,s*1.5,s*.75,s*.65,(.62+hsh(j,4)*.55)*(1-v*.3))}}
  for(let i=0;i<7;i++){const q=i*.9+t*1.9,sn=Math.sin(q);if((sn>0)!==!!part)continue;pfA(x+Math.cos(q)*z.r*.4,y+sn*z.r*.17-H*.3,20,16,11,.5)}
  dustE(c,t*1.7,2+part,f,0,.95,a*(part?.86:1));
  for(let i=0;i<34;i++){const q=hsh(i,6)*6.283+t*(3+hsh(i,7)*1.6),sn=Math.sin(q);if((sn>0)!==!!part)continue;const rr=z.r*(.55+hsh(i,8)*.6),px=x+Math.cos(q)*rr,py=y+sn*rr*.42-6-hsh(i,9)*H*1.05;if(i<9)rock(c,px,py,2+i%3,t*9+i,i,0,a);else{c.save();c.globalAlpha=a;c.fillStyle=i%3?'#f6e2b0':'#8c6a3e';c.fillRect(Math.round(px),Math.round(py),i%4?2:3,1);c.restore()}}}
/* 流沙陷：沙面漩渦往中心流，邊緣不規則 */
const QP=[U32(38,24,13),U32(70,48,27),U32(106,78,45),U32(144,110,66),U32(184,146,92),U32(220,186,126),U32(242,216,162)];
function quicksand(c,z,x,y,a,t){const r=z.r,g=1-Math.pow(1-Math.min(1,z.t/.4),2),hx=Math.ceil(r*1.2),hy=Math.ceil(r*.62);pfB(x-hx,y-hy,x+hx,y+hy);
  for(let j=0;j<PT;j++)for(let i=0;i<PW;i++){const n=j*PM+i,dx=(i-hx)/r,dy=(j-hy)/(r*.5),d=Math.hypot(dx,dy);PD[n]=0;if(d>1.2)continue;const lim=g*(.86+(fnz(dx*2.6+20,dy*2.6+20)-.5)*.5);if(d>lim)continue;const ed=(lim-d)/.13;if(ed<1&&hsh(i,j)>ed)continue;
    const nz=fnz(dx*7+30,dy*7+30+t*.4),v=.5+.5*Math.sin(3*Math.atan2(dy,dx)+7*Math.log(d+.1)+t*6.5+(nz-.5)*5),s=-.2+d*3.1+v*2.9+(nz-.5)*1.3+dy*.7+(hsh(i,j+90)-.5)*.6;PD[n]=QP[Math.max(0,Math.min(6,Math.round(s)))]}
  PCX.putImageData(PIM,0,0,0,0,PW,PT);const sm=c.imageSmoothingEnabled;c.save();c.imageSmoothingEnabled=false;c.globalAlpha=a;c.drawImage(PCV,0,0,PW,PT,PX,PY,PW,PT);c.restore();c.imageSmoothingEnabled=sm;
  for(let i=0;i<10;i++){const u=(t*(.4+hsh(i,2)*.25)+hsh(i,1))%1,d=r*.85*Math.pow(1-u,.8)*g,q=hsh(i,3)*6.283+u*4.6;rock(c,x+Math.cos(q)*d,y+Math.sin(q)*d*.5-1,(2+i%4)*(1-u*.55),u*12+i,i,0,a*Math.min(1,u*6)*Math.min(1,(1-u)*4))}}
function sandSpout(c,z,x,y,a,t){pfB(x-70,y-40,x+70,y+34);for(let i=0;i<22;i++){const v=t*(1+hsh(i,1)*.7)+hsh(i,2),n=Math.floor(v),u=v-n,j=i+n*29,q=hsh(j,3)*6.283,d=z.r*(.45+hsh(j,4)*.4)*(1-u*.35),s=3+hsh(j,5)*4;pfA(x+Math.cos(q)*d,y+Math.sin(q)*d*.5-Math.sin(Math.PI*u)*13,s,s*1.4,s*.7,.75*Math.sin(Math.PI*u))}dustE(c,t*.7,5,0,-1,.8,a*.85)}
/* 磐石甲：五塊大石繞身；施放時從地面浮起，結束時落地碎開 */
function stoneOrbit(c,px,py,t,left,front){const u=Math.min(1,(8-left)/.55),e=1-Math.pow(1-u,3),O=[];for(let i=0;i<5;i++){const q=t*1.5+i*1.2566;O.push([Math.cos(q),Math.sin(q),i])}O.sort((A,B)=>A[1]-B[1]);
  for(const[cs,sn,i]of O){if((sn>0)!==front)continue;const d=30+(1-e)*16,y=py-22*e+sn*9+Math.sin(t*2.3+i*1.9)*2*e;rock(c,px+cs*d,y,(front?9:8)-(i%2),t*1.3+i*1.7,i,0,Math.min(1,u*4));for(let j=0;j<2;j++){const w=(t*1.6+i*.37+j*.5)%1;c.save();c.globalAlpha=(1-w)*.9;c.fillStyle=j?'#8c6a44':'#c8a070';c.fillRect(Math.round(px+cs*d+(hsh(i,j)-.5)*10),Math.round(y+8+w*9),j+1,j+1);c.restore()}}}
/* 金系：電漿火花、電光矢、雷雲 */
const EPAL=[[.2,U32(150,84,10,110)],[.32,U32(226,146,20,215)],[.5,U32(255,204,54)],[.78,U32(255,238,130)],[1.15,U32(255,255,238)]];
function plasma(c,t,sd,fx,fy,amp,al){PAL=EPAL;pfE(c,t,sd,fx,fy,amp,al);PAL=FPAL}
/* 命中：不規則電漿炸開＋鋸齒電弧＋四散電火花（不畫圓圈） */
function sparkHit(c,x,y,r,k,t,sd){const e=1-Math.pow(1-k,2.6);if(k<.75){const R=r*1.6+8;pfB(x-R,y-R,x+R,y+R);if(k<.4)pfA(x,y,r*.55,r*.5,r*.5,1.5*(1-k/.4));for(let i=0;i<9;i++){const q=i*.698+hsh(i,3)*.6+sd,L=r*(.45+hsh(i,4)*.9)*Math.min(1,e*1.3);pfC(x+Math.cos(q)*L*.25*(1+k*2),y+Math.sin(q)*L*.25*(1+k*2),x+Math.cos(q)*L,y+Math.sin(q)*L*.85,r*.2*(1-k),r*.05+.5,.9*(1-k/.75))}plasma(c,t*2,sd,0,-1,.8,1)}
  const fr=Math.floor(t*22);for(let i=0;i<5;i++){const q=i*1.257+sd+hsh(fr,i)*.7,L=r*(.8+hsh(fr+i,2)*.7)*(.5+.5*e);boltPx(c,jag(x+Math.cos(q)*3,y+Math.sin(q)*3,x+Math.cos(q)*L,y+Math.sin(q)*L*.8,4,3.5,fr*7+i*13+1),.8,'255,214,70',(1-k)*1.1)}
  c.save();for(let i=0;i<14;i++){const q=hsh(i,8)*6.283+sd,d=r*1.9*e*(.4+hsh(i,9)*.7),z=i%3?1:2;c.globalAlpha=Math.min(1,(1-k)*1.5);c.fillStyle=i%2?'#ffe066':'#fffbd8';c.fillRect(Math.round(x+Math.cos(q)*d),Math.round(y+Math.sin(q)*d*.85+k*k*14),z,z)}c.restore()}
/* 雷雲：從兩側飄來聚成一片，劈雷時從裡面亮起來 */
const CPAL=[U32(38,37,54),U32(52,53,75),U32(74,76,102),U32(104,108,138),U32(146,151,180),U32(200,206,226)],LPAL=[U32(58,52,68),U32(92,82,96),U32(146,128,118),U32(214,188,128),U32(255,234,158),U32(255,252,230)],CE=U32(74,77,104,130);
/* 雷海：圓形薄雲，範圍＝技能半徑 130（壓扁成俯視的圓），慢慢旋轉；雲薄處看得到後面 */
let SCV=null,SCK=-1;const SPUF=[];for(let i=0;i<96;i++){const d=Math.sqrt((i+.5)/96);SPUF.push([i*2.39996,d,(17+hsh(i,51)*10)*(1-.3*d*d),hsh(i,52),hsh(i,53)])}
const SA=(p,a)=>((p&0xffffff)|(Math.max(0,Math.min(255,a))<<24))>>>0;
function cloudDisc(c,x,y,g,fade,fl1,sx,sy,t){const RX=138,RY=82,W0=324,H0=208,CX=W0/2,CY=H0/2,key=Math.floor(t*12);if(!SCV){SCV=document.createElement('canvas');SCV.width=W0;SCV.height=H0}
  if(key!==SCK){SCK=key;const e=1-Math.pow(1-Math.min(1,Math.max(0,g)),2.2),B=[];pfB(0,0,W0,H0);
    for(const[q0,d0,r0,h1,h2]of SPUF){const q=q0+t*.13+(1-e)*1.2,d=d0*(.97+.05*Math.sin(t*.8+h1*6))*(.35+.65*e)+(1-e)*.55*h2,r=r0*(.3+.7*e),px=CX+Math.cos(q)*d*(RX-10),py=CY+Math.sin(q)*d*(RY-6)+Math.sin(t*1.1+h2*6)*1.2;pfA(px,py,r*1.35,r*.95,r*.85,.42);B.push([px,py,r])}
    B.sort((a,b)=>a[1]-b[1]);const SH=new Float32Array(PT*PM);for(const[bx,by,br]of B){const rx=br*1.35,ry=br*.85;for(let j=Math.max(0,Math.floor(by-ry));j<Math.min(PT,by+ry);j++)for(let i=Math.max(0,Math.floor(bx-rx));i<Math.min(PW,bx+rx);i++){const u=(i-bx)/rx,v=(j-by)/ry,d=u*u+v*v;if(d<1){const l=2.9-v*1.7-u*.6-(1-Math.sqrt(1-d))*.9,n=j*PM+i,m=Math.min(1,(1-d)*2.6);SH[n]=SH[n]*(1-m)+l*m}}}
    const fx=CX+sx-x,fy=CY+sy-y;
    for(let j=0;j<PT;j++)for(let i=0;i<PW;i++){const n=j*PM+i;let v=PH[n];if(v<.04){PD[n]=0;continue}const X=i-CX,Y=(j-CY)*1.66,rr=Math.hypot(X,Y),sw=t*.22-rr*.006,cs=Math.cos(sw),sn=Math.sin(sw),U=X*cs-Y*sn+200,V=X*sn+Y*cs+200,z=fnz(U*.032,V*.032)*.6+fnz(U*.075+t*.2,V*.075)*.28+fnz(U*.17,V*.17-t*.3)*.12;v=Math.min(1,v)*(.16+1.5*z);if(v<.17+(1-fade)*1.2){PD[n]=0;continue}
      const lit=fl1*(1.2-Math.hypot((i-fx)/50,(j-fy)/27)*1.05)+(z-.5)*.5*fl1,k=Math.max(1,Math.min(5,Math.round(SH[n]*.45+1.3+(z-.42)*7))),al=v<.28?40:v<.42?72:v<.54?104:v<.7?134:160;PD[n]=lit>.16?SA(LPAL[Math.max(1,Math.min(5,Math.round(k*.4+lit*3.6)))],al+50*lit):SA(CPAL[k],al)}
    const G=SCV.getContext('2d');PCX.putImageData(PIM,0,0,0,0,PW,PT);G.clearRect(0,0,W0,H0);G.drawImage(PCV,0,0,W0,H0,0,0,W0,H0)}
  const sm=c.imageSmoothingEnabled;c.save();c.imageSmoothingEnabled=false;c.globalAlpha=1;c.drawImage(SCV,Math.round(x-CX),Math.round(y-CY));c.restore();c.imageSmoothingEnabled=sm}
/* 木系像素版 */
// 把一段向量圖畫在 1 格=1 遊戲像素的小畫布，去掉半透明邊再貼回去
let QV=null,QX;function pixDraw(c,x0,y0,x1,y1,al,fn){if(!QV){QV=document.createElement('canvas');QV.width=QV.height=320;QX=QV.getContext('2d',{willReadFrequently:true})}
  const X=Math.floor(x0),Y=Math.floor(y0),w=Math.min(320,Math.ceil(x1-X)),h=Math.min(320,Math.ceil(y1-Y));if(w<1||h<1||al<=0)return;QX.setTransform(1,0,0,1,0,0);QX.clearRect(0,0,w,h);QX.setTransform(1,0,0,1,-X,-Y);QX.globalAlpha=1;fn(QX);const im=QX.getImageData(0,0,w,h),d=im.data;for(let i=3;i<d.length;i+=4)d[i]=d[i]>105?255:0;QX.putImageData(im,0,0);
  const sm=c.imageSmoothingEnabled;c.save();c.imageSmoothingEnabled=false;c.globalAlpha=Math.min(1,al);c.drawImage(QV,0,0,w,h,X,Y,w,h);c.restore();c.imageSmoothingEnabled=sm}
const VPAL=[[.2,U32(58,20,84,120)],[.31,U32(104,40,146,205)],[.48,U32(84,132,40,245)],[.7,U32(146,210,60)],[1.05,U32(222,255,146)]];
function venomE(c,t,sd,fx,fy,amp,al){PAL=VPAL;pfE(c,t,sd,fx,fy,amp,al);PAL=FPAL}
const FOGC=(()=>{const P=[[86,44,128],[122,70,172],[160,108,208],[206,166,238]],G=[[112,40,116],[156,66,158],[200,108,198],[238,172,232]],o=[];for(let m=0;m<6;m++)for(let k=0;k<4;k++)for(let l=0;l<8;l++){const q=m/5,c=i=>Math.round(P[k][i]+(G[k][i]-P[k][i])*q);o.push(U32(c(0),c(1),c(2),16+l*20))}return o})();
/* 毒霧：一團團半透明的霧從地面升起、變大、飄散；邊緣淡出不描邊。part 0=敵人後面、1=前面 */
function toxFog(c,z,x,y,a,t,part,sc){const r=z.r,g=1-Math.pow(1-Math.min(1,z.t/.6),2.2),S=Math.min(1,r/46),up=44*S,N=part?20:34;pfB(x-r-34,y-r*.6-up-26,x+r+34,y+r*.6+16);
  for(let i=0;i<N;i++){const id=i+(part?60:0),v=t*(.2+hsh(id,21)*.14)+hsh(id,22),m=Math.floor(v),u=v-m,q=hsh(id+m*17,23)*6.283,d=Math.sqrt(hsh(id+m*17,24))*r*.9*g,sn=part?Math.abs(Math.sin(q)):Math.sin(q),s=(9+hsh(id,25)*6+u*11)*(.45+.55*S)*(.5+.5*g);
    pfA(x+Math.cos(q)*d+Math.sin(t*.8+id*1.7)*5*S+u*7*S,y+sn*d*.55-2-u*up*(.5+hsh(id,26)*.6),s*1.45,s,s*.85,(part?.42:.5)*Math.pow(Math.sin(Math.PI*u),.7))}
  const D=Math.max(2,Math.round(5*S));for(let j=0;j<PT;j++)for(let i=0;i<PW;i++){const n=j*PM+i;let h=PH[n];if(h<.03){PD[n]=0;continue}const X=i+PX%64+64,Y=j+PY%64+64,wx=(fnz(X*.04+t*.2,Y*.05+t*.3)-.5)*16,z1=fnz((X+wx)*.055-t*.12,(Y+wx*.4)*.085+t*.5)*.62+fnz((X-wx)*.13+t*.15,Y*.17+t*.8)*.38;
    h=(1-Math.exp(-h*2.3))*Math.max(0,Math.min(1.25,(z1-.16)*2.3))*(sc||1);const l=Math.min(7,Math.floor(h*9.5));if(l<1){PD[n]=0;continue}
    const up1=j>=D?PH[n-D*PM]:0,li=(PH[n]-up1)*1.3+(z1-.5)*2.2+1.5,k=li<.7?0:li<1.5?1:li<2.5?2:3,mx=Math.max(0,Math.min(5,Math.floor((fnz(X*.022+30-t*.08,Y*.035+t*.12)-.4)*10)));PD[n]=FOGC[mx*32+k*8+l]}
  PCX.putImageData(PIM,0,0,0,0,PW,PT);const sm=c.imageSmoothingEnabled;c.save();c.imageSmoothingEnabled=false;c.globalAlpha=a;c.drawImage(PCV,0,0,PW,PT,PX,PY,PW,PT);c.restore();c.imageSmoothingEnabled=sm;
  if(part){c.save();for(let i=0;i<16;i++){const v=t*(.35+hsh(i,23)*.3)+hsh(i,24),m=Math.floor(v),u=v-m,q=hsh(i+m*31,25)*6.283,d=Math.sqrt(hsh(i+m*31,26))*r*.9;c.globalAlpha=a*.8*Math.min(1,u*5)*(1-u);c.fillStyle=i%3?'#c4f08a':'#d3acee';c.fillRect(Math.round(x+Math.cos(q)*d+Math.sin(t*2+i)*4),Math.round(y+Math.sin(q)*d*.55-4-u*46),1,1)}c.restore()}}
/* 毒棘葉 */
function poisonLeaf(c,x,y,a){pixDraw(c,x-28,y-28,x+28,y+28,1,g=>{g.save();g.translate(x,y);g.rotate(a);g.scale(1.35,1.35);const L=[[11.5,0],[6,-3],[5,-5.6],[1.6,-4.2],[-.6,-6],[-3,-3.8],[-5.4,-4.4],[-9,0]];const P=k=>{g.beginPath();L.forEach((q,i)=>i?g.lineTo(q[0],q[1]*k):g.moveTo(q[0],q[1]*k));L.slice().reverse().forEach(q=>g.lineTo(q[0],-q[1]*k));g.closePath()};
  P(1);g.lineJoin='miter';g.strokeStyle='#12300f';g.lineWidth=1.4;g.stroke();g.fillStyle='#4fa030';g.fill();g.save();P(1);g.clip();g.fillStyle='#8bdc4c';g.fillRect(-12,-8,26,8);g.fillStyle='#2f6e22';g.fillRect(-12,3,26,6);g.restore();
  g.strokeStyle='#dcff9c';g.lineWidth=.8;g.beginPath();g.moveTo(-8,0);g.lineTo(7,0);for(const u of[-4,0,4]){g.moveTo(u-1.5,0);g.lineTo(u+1,-3);g.moveTo(u-1.5,0);g.lineTo(u+1,3)}g.stroke();g.fillStyle='#b45cf0';g.beginPath();g.moveTo(13,0);g.lineTo(6.5,-2.4);g.lineTo(6.5,2.4);g.closePath();g.fill();g.fillStyle='#ecc8ff';g.fillRect(8,-.5,3,.9);g.restore()})}
/* 命中：毒液濺開（有重力的液滴）＋一小團毒煙 */
function venomHit(c,x,y,gy,k,t,sd){const u=Math.min(1,k/.55),e=1-Math.pow(1-u,2.6);
  if(k>.12){const z={r:13+k*15,t:1};toxFog(c,z,x,y+5-k*10,Math.min(1,(k-.12)*5)*.8*Math.min(1,(1-k)*2),t+sd,0,1-.75*Math.max(0,k-.25)/.75)}
  if(u<1){pfB(x-46,y-44,x+46,y+44);if(u<.5)pfA(x,y,14,13,12,1.3*(1-u*2));for(let i=0;i<13;i++){const q=i*.4833+hsh(i,31)*.5+sd,d=30*e*(.45+hsh(i,32)*.7),s=(4+hsh(i,33)*4)*(1-u*.6);pfC(x+Math.cos(q)*d*.55,y+Math.sin(q)*d*.45,x+Math.cos(q)*d,y+Math.sin(q)*d*.8+u*u*9,s*.45,s,.75*Math.pow(1-u,.6))}venomE(c,t,sd,0,-1,.6,1)}
  c.save();for(let i=0;i<18;i++){const q=hsh(i,34)*6.283,sp=40+hsh(i,35)*70,tt=k*.95,px=x+Math.cos(q)*sp*Math.min(tt,.5),py=Math.min(gy,y-(40+hsh(i,36)*70)*tt+190*tt*tt+Math.sin(q)*8),s=i%3?2:3;c.globalAlpha=Math.min(1,(1-k)*2.5);c.fillStyle='#24400f';c.fillRect(Math.round(px)-1,Math.round(py)-1,s+2,s+1);c.fillStyle=i%4?'#a4e84a':'#c77cf4';c.fillRect(Math.round(px),Math.round(py)-1,s,s-1)}c.restore()}
/* 碎葉：翻飛的小葉片 */
function leafBits(c,x,y,n,k,cols,sd,sp){c.save();for(let i=0;i<n;i++){const q=(i+hsh(i,41))/n*6.283+sd,d=(sp||24)*(1-Math.pow(1-k,2))*(.5+hsh(i,42)*.8),px=Math.round(x+Math.cos(q)*d+Math.sin(k*8+i)*3),py=Math.round(y+Math.sin(q)*d*.7-10*Math.sin(Math.PI*Math.min(1,k*1.4))*hsh(i,43)+k*k*16),f=Math.floor(k*12+i)%4;c.globalAlpha=Math.min(1,(1-k)*2);const[a,b]=cols[i%cols.length],R=(o,X,Y,w,h)=>{c.fillStyle=o;c.fillRect(px+X,py+Y,w,h)};if(f===0){R(a,-2,0,5,2);R(b,-1,0,3,1)}else if(f===1){R(a,-1,-1,3,3);R(b,0,-1,2,1)}else if(f===2){R(a,0,-2,2,5);R(b,0,-1,1,3)}else{R(a,-1,-1,3,2);R(b,-1,-1,1,2)}}c.restore()}
const LGR=[['#2f6e22','#8bdc4c'],['#4fa030','#dcff9c']],LPK=[['#b04c88','#ffb4dc'],['#d870ac','#ffe4f2']];
/* 纏藤破土：樹根往外竄時翻起的泥土 */
function soilBurst(c,z,x,y){const T=z.t;if(T>1.15)return;for(let i=0;i<44;i++){const q=hsh(i,45)*6.283,d=.25+hsh(i,46)*.8,t0=.55*(1-Math.sqrt(Math.max(0,1-Math.min(1,d)))),u=(T-t0)/(.4+hsh(i,47)*.2);if(u<=0||u>=1)continue;const R=(z.r+8)*d+u*10,h=Math.sin(Math.PI*u)*(9+hsh(i,48)*16),s=i%5?2:3,px=Math.round(x+Math.cos(q)*R),py=Math.round(y+Math.sin(q)*R*.52-h);c.fillStyle='#1e120a';c.fillRect(px-1,py-1,s+2,s+2);c.fillStyle=i%3?'#6e4826':'#94683c';c.fillRect(px,py,s,s);c.fillStyle='#b98a52';c.fillRect(px,py,s-1,1)}}
/* 被纏住：樹根從地面往上捲住腳 */
function rootGrip(c,m,mx,gy,hy,t,al){const H=Math.max(20,Math.min(100,gy-hy)*.72),w=Math.max(10,H*.46),bz=(p,u)=>{const v=1-u,q=k=>v*v*v*p[0][k]+3*v*v*u*p[1][k]+3*v*u*u*p[2][k]+u*u*u*p[3][k];return[q(0),q(1)]};
  const T=[[-1.5,.05,-1.55,-.5,-.55,-.62,.35,-.34],[1.45,.08,1.6,-.42,.7,-.5,-.45,-.16],[-.8,.12,-1.05,-.2,-.2,-.3,.75,-.06]];
  pixDraw(c,mx-w*2-6,gy-H*.95,mx+w*2+6,gy+14,al,g=>{g.lineCap='round';g.lineJoin='round';const lw=Math.max(3,H*.1);T.forEach((p,j)=>{const sw=Math.sin(t*3.2+j*1.9)*.07,P=[[mx+p[0]*w,gy+p[1]*H*.5+3],[mx+p[2]*w,gy+p[3]*H],[mx+(p[4]+sw)*w,gy+p[5]*H],[mx+(p[6]+sw*2)*w,gy+(p[7]+sw*.3)*H]],o=[];for(let i=0;i<=16;i++)o.push(bz(P,i/16));
    const S=(col,k,dx,dy,add)=>{g.strokeStyle=col;for(let i=1;i<o.length;i++){g.lineWidth=Math.max(.9,lw*k*(1.2-.95*i/o.length)+add);g.beginPath();g.moveTo(o[i-1][0]+dx,o[i-1][1]+dy);g.lineTo(o[i][0]+dx,o[i][1]+dy);g.stroke()}};
    const bn=m.s4&&m.s4.burn>0;S('#1c1008',1,0,0,2.2);S(bn?'#5a2210':'#6e4826',1,0,0,0);S(bn?'#ff8a2a':'#b98a52',.34,-lw*.16,-lw*.18,0);if(j!==1&&!bn){const e=o[6+j*2],sg=p[0]<0?-1:1,X=Math.round(e[0]+sg*lw*.6),Y=Math.round(e[1]-3);g.fillStyle='#1d4016';g.fillRect(X-3,Y-1,6,4);g.fillStyle='#7cc850';g.fillRect(X-2,Y,4,2)}
    g.fillStyle='#3a2414';for(let i=0;i<4;i++)g.fillRect(Math.round(P[0][0]+(hsh(i,j+50)-.5)*lw*3),Math.round(P[0][1]+hsh(i,j+54)*3-1),2,2)})})}
/* 水系像素版 */
const ICEC=(()=>{const P=[[78,136,206],[124,186,238],[178,222,252],[238,250,255]],o=[];for(let k=0;k<4;k++)for(let l=0;l<8;l++)o.push(U32(P[k][0],P[k][1],P[k][2],12+l*22));return o})();
// 寒霧：把 pfA 疊好的濃度畫成半透明冷霧（邊緣淡出、不描邊）
function mistE(c,t,al,D){if(al<=0)return;for(let j=0;j<PT;j++)for(let i=0;i<PW;i++){const n=j*PM+i;let h=PH[n];if(h<.03){PD[n]=0;continue}const X=i+PX%64+64,Y=j+PY%64+64,wx=(fnz(X*.05+t*.3,Y*.06)-.5)*14,z=fnz((X+wx)*.07-t*.3,Y*.1+t*.5)*.6+fnz((X-wx)*.16,Y*.2+t*.9)*.4;
    const l=Math.min(7,Math.floor((1-Math.exp(-h*2.2))*Math.max(0,Math.min(1.25,(z-.16)*2.3))*9));if(l<1){PD[n]=0;continue}const li=(h-(j>=D?PH[n-D*PM]:0))*1.4+(z-.5)*2.4+1.8;PD[n]=ICEC[(li<.8?0:li<1.5?1:li<2.3?2:3)*8+l]}
  PCX.putImageData(PIM,0,0,0,0,PW,PT);const sm=c.imageSmoothingEnabled;c.save();c.imageSmoothingEnabled=false;c.globalAlpha=al;c.drawImage(PCV,0,0,PW,PT,PX,PY,PW,PT);c.restore();c.imageSmoothingEnabled=sm}
// 像素雪花
function pfl(c,x,y,big,al){if(al<=0)return;x=Math.round(x);y=Math.round(y);c.save();c.globalAlpha*=Math.min(1,al);c.fillStyle='#f2fcff';if(big){c.fillRect(x-1,y,3,1);c.fillRect(x,y-1,1,3)}else c.fillRect(x,y,1,1);c.restore()}
// 一片不規則碎冰
function iceChip(g,x,y,r,s,i){const K=[[1.15,-.1],[.35,-.75-hsh(i,61)*.3],[-.55,-.6],[-.95-hsh(i,62)*.3,.15],[-.2,.7],[.6,.5]],P=q=>{const a=Math.cos(r),b=Math.sin(r);return[x+(q[0]*a-q[1]*b)*s,y+(q[0]*b+q[1]*a)*s]},pg=(L,col)=>{g.fillStyle=col;g.beginPath();L.forEach((q,j)=>{const v=P(q);j?g.lineTo(v[0],v[1]):g.moveTo(v[0],v[1])});g.closePath();g.fill()};
  pg(K.map(q=>[q[0]*(1+1/s),q[1]*(1+1/s)]),'#1d5f9e');pg(K,'#7cc6f4');pg([K[0],K[1],K[2],[-.1,0]],'#e2f8ff');pg([K[3],K[4],[-.1,0]],'#4aa6e6')}
// 冰屑：噴出後落地
function iceDust(c,x,y,gy,n,T,sd,sp){c.save();for(let i=0;i<n;i++){const q=hsh(i,63)*6.283+sd,v=sp*(.4+hsh(i,64)),tt=T*(.8+hsh(i,65)*.4),px=Math.round(x+Math.cos(q)*v*Math.min(tt,.5)),py=Math.round(Math.min(gy+hsh(i,66)*7,y+Math.sin(q)*v*.45*tt-(30+hsh(i,67)*70)*tt+210*tt*tt)),s=i%4?1:2,a=Math.min(1,(.95-T)*3);if(a<=0)continue;c.globalAlpha=a;if(s>1){c.fillStyle='#2f7cbc';c.fillRect(px-1,py,s+1,s+1)}c.fillStyle=i%3?'#e8f9ff':'#93d6fa';c.fillRect(px,py,s,s)}c.restore()}
/* 冰塊炸碎：up=碎玉（冰塊保持直立） */
function iceBreak(c,x,y,gy,T,t,sd,n,up){if(T<.42){pfB(x-44,y-40,x+44,y+36);for(let i=0;i<9;i++){const q=i*.698+sd,d=(8+22*(1-Math.pow(1-T/.42,2)))*(.6+hsh(i,68)*.5);pfA(x+Math.cos(q)*d,y+Math.sin(q)*d*.75-T*10,9+T*18,8+T*12,8+T*10,.55*(1-T/.42))}mistE(c,t+sd,1,3)}
  const al=Math.min(1,(.85-T)*4);if(al>0)pixDraw(c,x-66,y-60,x+66,Math.max(gy,y)+14,al,g=>{for(let i=0;i<n;i++){const q=(i+hsh(i,69)*.8)/n*6.283+sd,v=80+hsh(i,70)*60,x1=x+Math.cos(q)*(5+v*(.35+hsh(i,76)*.95)*Math.min(T,.4)*(1-T*.5)),fy=y+Math.sin(q)*(4+v*.55*T)-(up?60:95)*T*hsh(i,71)+190*T*T,G=gy+hsh(i,72)*8,ld=fy>G,py=ld?G:fy,s=(2.4+hsh(i,73)*hsh(i,77)*5)*(T>.5?1-(T-.5)*1.1:1);if(up)crystal(g,x1,py+s,s*(i%3?2.6:3.6),2.4,0,1);else iceChip(g,x1,py,ld?hsh(i,74)*6:q+T*(i%2?9:-7),s,i)}});
  iceDust(c,x,y,gy,20,T,sd,95);if(T<.1){c.save();c.globalAlpha=1-T*8;c.fillStyle='#ffffff';for(let i=0;i<10;i++){const q=i*.628+sd,L=7+hsh(i,75)*9;for(let j=2;j<L;j+=2)c.fillRect(Math.round(x+Math.cos(q)*j),Math.round(y+Math.sin(q)*j*.85),2,2)}c.restore()}}
/* 冰封千里：不規則薄霜 */
let FRO=null;function froInit(){const W0=252,H0=142;{const d=new Float32Array(W0*H0),z=new Float32Array(W0*H0),k=new Uint8Array(W0*H0);for(let j=0;j<H0;j++)for(let i=0;i<W0;i++){const n=j*W0+i,X=(i-W0/2)/112,Y=(j-H0/2)/63,wx=(fnz(i*.06,j*.1)-.5)*16;d[n]=Math.hypot(X,Y)+(fnz(i*.045+9,j*.08+3)-.5)*.42+(fnz(i*.16+5,j*.26)-.5)*.2;z[n]=fnz(i*.22+2,j*.36+7)*.6+fnz(i*.08,j*.13+20)*.4;
      const r=Math.abs(fnz((i+wx)*.05+31,(j+wx*.5)*.09+13)-.5);k[n]=r<.015?3:fnz(i*.05+17,j*.09+27)>.56?2:fnz(i*.05+17,j*.09+27)>.4?1:0}FRO={d,z,k}}}
setTimeout(froInit,600);
function frostPix(c,x,y,T){const W0=252,H0=142;if(!FRO)froInit();
  const F=[U32(150,206,244,158),U32(178,222,250,164),U32(206,236,254,172),U32(250,254,255,225)],E=U32(236,250,255,170),gr=1.02*(1-Math.pow(1-Math.min(1,T/.42),1.8)),u=Math.max(0,(T-1.2)/.6);pfB(x-W0/2,y-H0/2,x+W0/2,y+H0/2);
  for(let j=0;j<PT;j++)for(let i=0;i<PW;i++){if(j>=H0||i>=W0){PD[j*PM+i]=0;continue}const n=j*W0+i,v=gr-FRO.d[n];const e=hsh(i+j*.37,j);PD[j*PM+i]=v<=0||(v<.2&&e>v*5.5)||(u>0&&FRO.z[n]*.75+FRO.d[n]*-.25+.22<u)?0:v<.13||e>.985?E:F[FRO.k[n]]}
  PCX.putImageData(PIM,0,0,0,0,PW,PT);const sm=c.imageSmoothingEnabled;c.save();c.imageSmoothingEnabled=false;c.drawImage(PCV,0,0,PW,PT,PX,PY,PW,PT);c.restore();c.imageSmoothingEnabled=sm}
/* 冰封千里：寒霧往外衝＋冰群竄出＋碎裂。front=人物前面那半 */
const ICL=[];{for(let i=0;i<13;i++){const q=i*2.39996+.5,d=.3+.62*Math.sqrt((i+.6)/13),n=2+Math.floor(hsh(i,81)*3.4);for(let j=0;j<n;j++){const big=j===0,x=Math.cos(q)*d+(big?0:(j%2?1:-1)*(.055+.05*j*.6+hsh(i*7+j,82)*.03)),y=Math.sin(q)*d+(big?0:(hsh(i*7+j,83)-.35)*.12);let h=big?23+hsh(i,84)*15:7+hsh(i*7+j,85)*11;if(y>0&&Math.abs(x)<.34)h=Math.min(h,17);ICL.push({x,y,d:Math.min(1,Math.hypot(x,y)),h,sx:.74+hsh(i*7+j,86)*.4,b:1.08+hsh(i*7+j,87)*.22})}}ICL.sort((a,b)=>a.y-b.y)}
function frostBurst(c,x,y,T,t,front){pixDraw(c,x-128,y-104,x+128,y+72,1,g=>{for(const q of ICL){if((q.y>=0)!==front)continue;const u=(T-q.d*.36)/.11;if(u<=0||T>q.b)continue;const h=q.h*(u<1?u:u<2.2?1+.2*Math.sin((u-1)/1.2*Math.PI):1);g.save();g.translate(x+q.x*110,y+q.y*62);g.scale(q.sx,1);crystal(g,0,0,h,3,0,1);if(T>q.b-.1){g.fillStyle='#fff';for(let i=0;i<4;i++)g.fillRect(-2+i,-h*(.2+.18*i),1.6,h*.14)}g.restore()}
    for(let i=0;i<ICL.length;i++){const q=ICL[i];if((q.y>=0)!==front||T<=q.b||T>q.b+.5)continue;const u=T-q.b,m=q.h>20?5:2;for(let j=0;j<m;j++){const X=x+q.x*110+((hsh(i*5+j,88)-.5)*46)*u*1.6+(hsh(i*5+j,91)-.5)*8,G=y+q.y*62+hsh(i*5+j,89)*5,Y=Math.min(G,G-q.h*(.15+.7*j/m)-26*u+210*u*u);iceChip(g,X,Y,hsh(i+j,90)*6+u*(j%2?7:-7),(q.h>20?3.6:2.5)*(1-u*1.3),i*5+j)}}});
  if(T<.95){const u=1-Math.pow(1-Math.min(1,T/.46),1.8),f=T<.46?1:1-(T-.46)/.49;if(front)pfB(x-160,y-42,x+160,y+92);else pfB(x-160,y-128,x+160,y+18);for(let i=0;i<44;i++){const q=i*.1428+hsh(i,92)*.1,s=Math.sin(q);if((s>=0)!==front)continue;const R=108*u*(.86+hsh(i,93)*.24)+(1-f)*12,b=(7+u*8+hsh(i,94)*6)*(1+(1-f)*.5);for(const[w,p]of[[1,.62],[.8,.34],[.58,.16]])pfA(x+Math.cos(q)*R*w,y+s*R*.56*w-3-hsh(i,95)*9-(1-f)*14,b*1.5,b*(w===1?1.25:.8),b*.7,p*f)}mistE(c,t,1,4)}
  if(front){for(const q of ICL)if(T>q.b&&q.h>20)iceDust(c,x+q.x*110,y+q.y*62-q.h*.5,y+q.y*62+2,8,T-q.b,q.x*9,60);for(let i=0;i<22;i++){const u=(T*.8+hsh(i,96))%1,q=hsh(i,97)*6.283,d=Math.sqrt(hsh(i,98))*105*Math.min(1,T/.4);pfl(c,x+Math.cos(q)*d+Math.sin(T*4+i)*3,y+Math.sin(q)*d*.56-6-u*34,i%3===0,Math.sin(Math.PI*u)*Math.min(1,(1.7-T)*2))}}}
/* 歸元泉：兩道水流從腳邊往上繞，帶飛沫，最後收進身體 */
const WPAL=[[.2,U32(18,62,132,150)],[.29,U32(28,108,190,225)],[.44,U32(64,168,236,240)],[.68,U32(136,216,252)],[.98,U32(226,248,255)]];
function springW(c,px,py,k,t,front){const al=Math.min(1,k*6)*Math.min(1,(1-k)*4),head=k*1.75,cl=Math.max(0,(k-.6)/.4),P=(v,ph)=>{const q=v*8.6+ph+k*5.5,R=(27-9*v)*(1-cl*.75);return[px+Math.cos(q)*R,py-1-v*50+Math.sin(q)*R*.32,Math.sin(q),q]};pfB(px-48,py-82,px+48,py+22);
  for(const ph of[0,Math.PI]){for(let i=0;i<=54;i++){const v=i/54;if(v>head||v<head-.9)continue;const a=P(v,ph);if((a[2]>0)!==front)continue;const w=Math.sin(Math.PI*Math.min(1,(head-v)/.9+.08)),z=1-cl*.8;for(let m=0;m<3;m++){const tw=v*19-t*9+m*2.094+ph,o=(1.2+5.5*w)*z,s=(1.5+2.3*w+Math.sin(v*31-t*15+m*2)*.8)*z;pfA(a[0]+Math.cos(a[3])*Math.cos(tw)*o*.6,a[1]+Math.sin(tw)*o,s*1.3,s,s,.3+.1*Math.cos(tw))}}}
  if(front&&k<.34)for(let i=0;i<30;i++){const q=i*.2094,u=k/.34,R=8+22*u,n=.5+hsh(i,101)*.9;pfA(px+Math.cos(q)*R,py+Math.sin(q)*R*.34-Math.sin(Math.PI*u)*3*n,4.2*n,3.6*n*(1-u*.4),2.4,.62*(1-u*u))}
  PAL=WPAL;pfE(c,t,4,.9,-.4,.8,al);PAL=FPAL;
  if(front){c.save();for(let i=0;i<60;i++){const t0=hsh(i,102)*.66,u=(k-t0)/.32;if(u<=0||u>=1)continue;const a=P(Math.min(1,Math.max(0,t0*1.75-hsh(i,103)*.5)),i%2?0:Math.PI),v=14+hsh(i,104)*20,X=Math.round(a[0]+Math.cos(a[3]+.5)*v*u),Y=Math.round(a[1]-12*u+30*u*u),s=i%3?1:2;c.globalAlpha=al*(1-u*u);c.fillStyle='#1c6cbe';c.fillRect(X-1,Y,s+1,s+1);c.fillStyle=i%2?'#e2f8ff':'#88d8fc';c.fillRect(X,Y,s,s)}
    if(cl>0)for(let i=0;i<18;i++){const q=i*.349+k*4,R=34*(1-Math.min(1,cl*1.5-hsh(i,105)*.4));if(R<=2||R>34)continue;c.globalAlpha=.9;c.fillStyle=i%2?'#e2f8ff':'#6cc4f8';c.fillRect(Math.round(px+Math.cos(q)*R),Math.round(py-24+Math.sin(q)*R*.85),2,2)}c.restore()}}
/* 相生技能像素版 */
function pxOut(c,al){PCX.putImageData(PIM,0,0,0,0,PW,PT);const sm=c.imageSmoothingEnabled;c.save();c.imageSmoothingEnabled=false;c.globalAlpha=al;c.globalCompositeOperation='source-over';c.drawImage(PCV,0,0,PW,PT,PX,PY,PW,PT);c.restore();c.imageSmoothingEnabled=sm}
/* 天雷引：敵人頭上聚起的小雷雲 */
const CLB=[U32(70,96,150),U32(104,138,196),U32(150,190,236),U32(196,226,252),U32(232,247,255),U32(255,255,255)];
function miniCloud(c,x,y,T,t,sd){const g=Math.min(1,T/.24),e=1-Math.pow(1-g,2),out=Math.max(0,(T-.7)/.35),fl=T>.26&&T<.5?1-(T-.26)/.24:0;pfB(x-60,y-30,x+60,y+28);
  for(let i=0;i<22;i++){const q=i*2.39996+t*.35+sd,d=Math.sqrt((i+.5)/22),r=(8+hsh(i,121)*6)*(.35+.65*e)*(1-out*.3),k=1+(1-e)*.9+out*.35;pfA(x+Math.cos(q)*d*35*k,y+Math.sin(q)*d*11*k+Math.sin(t*2+i)*1,r*1.35,r,r*.75,.5*(.3+.7*e))}
  for(let j=0;j<PT;j++)for(let i=0;i<PW;i++){const n=j*PM+i;let h=PH[n];if(h<.05){PD[n]=0;continue}const X=i+PX%64+64,Y=j+PY%64+64,z=fnz(X*.09+t*.5,Y*.14)*.6+fnz(X*.2-t*.4,Y*.26+t*.3)*.4;h=Math.min(1,h)*(.25+1.4*z);if(h<.24+out*.8){PD[n]=0;continue}
    const up=j>=4?PH[n-4*PM]:0,dn=j<PT-4?PH[n+4*PM]:0,l=2+(dn-up)*1.5+(z-.5)*3.4,lit=fl*(1.25-Math.hypot(PX+i-x,(PY+j-y-6)*1.8)/42),k=Math.max(0,Math.min(5,Math.round(lit>.1?l*.95+lit*1.9-.2:l)));PD[n]=SA((lit>.1?CLB:CPAL)[k],h<.34?110:h<.46?175:225)}
  pxOut(c,1)}
/* 天雷引：分岔的藍白粗雷，落地後電光貼地竄開 */
function bigBolt(c,x,y,k,t,sd){const n=fl(t)+(Math.abs(x)|0)%50,a=k<.45?1:Math.max(0,1-(k-.45)/.55),y0=y-112,M=jag(x+Math.sin(sd)*8,y0,x,y-3,9,13,n);
  for(let i=0;i<5;i++){const p=M[2+Math.floor(i*1.35)];if(!p)continue;const s=i%2?1:-1,L=16+hsh(n+i,131)*18;boltPx(c,jag(p[0],p[1],p[0]+s*L,p[1]+L*(.55+hsh(n+i,132)*.5),4,5,n+i*17),1.4,'150,205,255',a*.9)}
  boltPx(c,M,10*(1-k*.45),'165,215,255',a);
  const g=1-Math.pow(1-Math.min(1,k*2.2),2);for(let i=0;i<8;i++){if(hsh(n+i,133)<.2)continue;const q=i*.785+hsh(i,134)*.5+sd,R=(24+hsh(i,135)*24)*g,s0=k>.5?.45:.1;boltPx(c,jag(x+Math.cos(q)*R*s0,y+Math.sin(q)*R*s0*.5,x+Math.cos(q)*R,y+Math.sin(q)*R*.5,4,5,n+i*29),1.2,'165,215,255',a*.85)}
  c.save();for(let i=0;i<20;i++){const q=hsh(i,136)*6.283,v=(30+hsh(i,137)*60)*k,X=Math.round(x+Math.cos(q)*v),Y=Math.round(y-Math.sin(Math.PI*Math.min(1,k*1.1))*(8+hsh(i,138)*26)+Math.sin(q)*v*.4),s=i%3?1:2;c.globalAlpha=Math.min(1,(1-k)*2);c.fillStyle=i%2?'#ffffff':'#a8dcff';c.fillRect(X,Y,s,s)}c.restore()}
/* 天羅雷網：破土而出的金屬刺 */
function metalSpike(c,q,i,T,a,t){const[H,w,ln]=NSP[i],u=Math.min(1,Math.max(0,(T-i*.05)/.16)),h=H*(u<1?u:1+.12*Math.max(0,1-(T-i*.05-.16)*6));if(u<=0)return null;const x=q[0],y=q[1];
  pixDraw(c,x-22,y-H-10,x+22,y+7,a,g=>{const S=(X,hh,ww,l)=>{const tx=X+l*hh,ty=y-hh,p=(L,f)=>{g.fillStyle=f;g.beginPath();L.forEach((v,j)=>j?g.lineTo(v[0],v[1]):g.moveTo(v[0],v[1]));g.closePath();g.fill()},m=[X+l*hh*.45,y-hh*.52];
      p([[X-ww-1.2,y+2],[m[0]-ww*.72-1.2,m[1]],[tx,ty-2],[m[0]+ww*.66+1.2,m[1]+3],[X+ww+1.2,y+2]],'#1c2028');p([[X-ww,y+1],[m[0]-ww*.7,m[1]],[tx,ty],[X-ww*.1,y+1]],'#c8d2de');p([[X-ww*.1,y+1],[tx,ty],[m[0]+ww*.62,m[1]+3],[X+ww,y+1]],'#69748a');p([[X-ww*.35,y+1],[m[0]-ww*.25,m[1]],[tx,ty],[X+ww*.15,y+1]],'#96a2b4');g.strokeStyle='#f6fbff';g.lineWidth=1;g.beginPath();g.moveTo(m[0]-ww*.55,m[1]+2);g.lineTo(tx-.5,ty+3);g.stroke();g.fillStyle='#454e60';g.fillRect(m[0]-ww*.1,m[1]+hh*.18,ww*.55,1.4)};
    const s=i%2?1:-1;S(x+s*w*1.15,h*.42,w*.55,s*.3);S(x,h,w,ln);if(i%3===0)S(x-s*w*1.1,h*.3,w*.45,-s*.35);g.fillStyle='#3a2616';for(let j=0;j<7;j++)g.fillRect(Math.round(x-w*1.8+j*w*.6),Math.round(y+hsh(j,141+i)*3),3,2);g.fillStyle='#7a5632';for(let j=0;j<5;j++)g.fillRect(Math.round(x-w*1.5+j*w*.75),Math.round(y-1+hsh(j,151+i)*3),2,1)});
  const v=(T-i*.05)/.5;if(v<1){c.save();for(let j=0;j<9;j++){const qq=j*.7+i,d=(6+hsh(j,143+i)*15)*v,X=Math.round(x+Math.cos(qq)*d),Y=Math.round(y+Math.sin(qq)*d*.4-Math.sin(Math.PI*v)*(8+hsh(j,144+i)*13)),z=j%3?2:3;c.globalAlpha=a;c.fillStyle='#22150b';c.fillRect(X-1,Y-1,z+2,z+2);c.fillStyle=j%2?'#7a5632':'#8f98a6';c.fillRect(X,Y,z,z)}c.restore()}
  return[x+ln*h,y-h]}

/* 天羅雷網：8 根金屬刺圍成一圈，長好後存成圖重複使用 */
const NSP=[[44,8.5,.06],[39,8,-.08],[43,8.5,-.05],[40,8,.07],[46,9,.05],[41,8,-.07],[43,8.5,.06],[38,8,.08]],NPOS=[0,1,2,3,4,5,6,7].map(i=>[Math.cos(i*.7854-1.5708),Math.sin(i*.7854-1.5708)]),NSC=[];
/* 柱子帶電：q 充電量 0~1。輪廓電光一閃一閃、電弧由下往上爬、尖端冒火花、底部漏電 */
const NHC=[];function rodCharge(c,q,i,t,lv,a){const H=NSP[i][0],w=NSP[i][1],v=NSC[i];let g=NHC[i];
  if(!g){g=NHC[i]=document.createElement('canvas');g.width=v.width;g.height=v.height;const k=g.getContext('2d');for(const[d,al]of[[2,.35],[1,1]]){const m=document.createElement('canvas');m.width=v.width;m.height=v.height;const o=m.getContext('2d');for(let X=-d;X<=d;X++)for(let Y=-d;Y<=d;Y++)o.drawImage(v,X,Y);o.globalCompositeOperation='source-in';o.fillStyle=d>1?'#ffb820':'#ffe468';o.fillRect(0,0,m.width,m.height);k.globalAlpha=al;k.drawImage(m,0,0)}
    k.globalAlpha=1;k.globalCompositeOperation='destination-out';k.drawImage(v,0,0);const m=document.createElement('canvas');m.width=v.width;m.height=v.height;const o=m.getContext('2d');o.drawImage(v,0,0);o.globalCompositeOperation='source-in';o.fillStyle='#ffe88a';o.fillRect(0,0,m.width,m.height);k.globalCompositeOperation='source-over';k.globalAlpha=.38;k.drawImage(m,0,0);k.clearRect(0,H+10,g.width,20)}
  const n=Math.floor(t*16)%700+i*37,X0=Math.round(q[0])-23,Y0=Math.round(q[1])-H-11,X=h=>q[0]+NSP[i][2]*h,W=h=>w*(1-h/H)*.95+.6,fk=.8+.2*Math.sin(t*9+i*2.3)*Math.sin(t*23+i)-(hsh(n,371)<.1?.2:0);
  const sm=c.imageSmoothingEnabled;c.save();c.imageSmoothingEnabled=false;c.globalAlpha=Math.max(0,Math.min(1,a*(.6+.4*lv)*fk));c.drawImage(g,X0,Y0);c.restore();c.imageSmoothingEnabled=sm;
  // 爬升電弧：斜繞柱身的短電絲，從底部往尖端走
  for(let m=0;m<(lv>.4?3:2);m++){const u=(t*(.9+m*.23)+hsh(i,372+m))%1,h=u*H*.9+1,s=(Math.floor(t*(.9+m*.23)+hsh(i,372+m))+m)%2?1:-1,h2=Math.min(H,h+7+hsh(n+m,373)*4);thinPx(c,jag(X(h)-s*(W(h)+1),q[1]-h,X(h2)+s*(W(h2)+1),q[1]-h2,3,3,n+m*17),a*(.75+.25*lv)*Math.sin(Math.PI*Math.min(1,u*1.05)),1)}
  // 尖端放電與底部漏電
  if(hsh(n>>1,374+i)<.35+.4*lv){const v2=-1.57+(hsh(n>>1,375+i)-.5)*2.4,L=6+hsh(n>>1,376+i)*7;thinPx(c,jag(X(H),q[1]-H,X(H)+Math.cos(v2)*L,q[1]-H+Math.sin(v2)*L,3,3,n),a*.85)}
  if(hsh(n>>1,377+i)<.3+.4*lv){const s=hsh(n>>1,378+i)<.5?-1:1,L=9+hsh(n>>1,379+i)*9;thinPx(c,jag(q[0]+s*w*.6,q[1]-1,q[0]+s*(w+L),q[1]+1+hsh(n>>1,380)*4,4,3,n+5),a*.8)}
  c.save();for(let m=0;m<5;m++){const u=(t*(1.1+hsh(m,381)*.8)+hsh(m+i*5,382))%1,h=hsh(m+i*5,383)*H,d=(hsh(m+i*7,384)-.5)*2;c.globalAlpha=a*(1-u)*(.5+.5*lv);c.fillStyle=m%2?'#ffe070':'#fffbe0';c.fillRect(Math.round(X(h)+d*(W(h)+2+u*7)),Math.round(q[1]-h-u*13),m%3?1:2,m%3?1:2)}c.restore()}
function netSpike(c,q,i,T,a,t,lv){if(T<i*.05+.75)return metalSpike(c,q,i,T,a,t);const H=NSP[i][0],w=46,h=H+20;let v=NSC[i];
  if(!v){v=NSC[i]=document.createElement('canvas');v.width=w;v.height=h;metalSpike(v.getContext('2d'),[23,H+11],i,9,1,0)}
  const sm=c.imageSmoothingEnabled;c.save();c.imageSmoothingEnabled=false;c.globalAlpha=a;c.drawImage(v,Math.round(q[0])-23,Math.round(q[1])-H-11);c.restore();c.imageSmoothingEnabled=sm;rodCharge(c,q,i,t,lv||0,a*Math.min(1,(T-i*.05-.75)*5))}
/* 第 j 道閃電的下一跳：隨機挑不相鄰、目前沒人走的柱子；三成機會換一根柱子重新起跳 */
function netHop(z,j,at){const o=z.arc[j],R=Math.random,a=o&&R()>.3?o.b:Math.floor(R()*8);let b=0;for(let i=0;i<9;i++){b=(a+2+Math.floor(R()*5))%8;if(!z.arc.some((q,m)=>q&&m!==j&&(q.a===a&&q.b===b||q.a===b&&q.b===a)))break}
  z.arc[j]={a,b,t0:at+(R()<.35?R()*.3:0),d:.3+R()*.34,s:Math.floor(R()*600)}}
/* 細電絲：1 像素亮芯＋淡淡一圈光 */
function thinPx(c,pts,al,main){if(al<=.03)return;const P=[];for(let i=1;i<pts.length;i++){const[x0,y0]=pts[i-1],[x1,y1]=pts[i],n=Math.max(1,Math.ceil(Math.max(Math.abs(x1-x0),Math.abs(y1-y0))));for(let j=i>1?1:0;j<=n;j++)P.push(Math.round(x0+(x1-x0)*j/n),Math.round(y0+(y1-y0)*j/n))}
  const lay=(d,f,a)=>{c.globalAlpha=Math.min(1,a);c.fillStyle=f;c.beginPath();for(let i=0;i<P.length;i+=2)c.rect(P[i]-d,P[i+1]-d,d*2+1,d*2+1);c.fill('nonzero')};
  c.save();c.shadowBlur=0;c.globalCompositeOperation='source-over';if(main)lay(2,'#ffc83c',al*.16);lay(1,'#ffd850',al*(main?.6:.28));lay(0,main?'#fffff0':'#fff0a0',al);c.restore()}
/* 柱子中段接到電：電弧繞著柱身上下竄 */
function rodHit(c,q,i,u,a,n){const H=NSP[i][0],w=NSP[i][1],f=(1-u)*a,X=h=>q[0]+NSP[i][2]*h,m=H*.5,Y=q[1]-m;pfGlow(c,X(m),Y,20,.6*f,'255,225,120');
  for(let g=0;g<2;g++){const h0=m+(hsh(n+g,351+i)-.5)*10,h1=g===0?2:g===1?H*.92:m+(hsh(n+g,352)-.5)*22,s=hsh(n+g,353)<.5?-1:1;thinPx(c,jag(X(h0)-s*w*.7,q[1]-h0,X(h1)+s*w*(h1>H*.8?.1:.7),q[1]-h1,4,4,n+g*19+i),f*.95,g===0)}
  for(let g=0;g<2;g++){const v=hsh(n+g,354+i)*6.283,L=7+hsh(n+g,355)*8;thinPx(c,jag(X(m),Y,X(m)+Math.cos(v)*L*1.3,Y+Math.sin(v)*L,3,4,n+g*23),f*.7)}
  c.save();for(let g=0;g<8;g++){const v=hsh(g,356+i)*6.283,d=4+u*(10+hsh(g,357)*14);c.globalAlpha=f;c.fillStyle=g%2?'#ffe070':'#ffffff';c.fillRect(Math.round(X(m)+Math.cos(v)*d),Math.round(Y+Math.sin(v)*d*.8+u*u*8),g%4?1:2,g%4?1:2)}c.restore()}
/* 一道電：細亮芯＋兩股散開的電絲＋隨機分岔，A→B 之間只畫 s0~s1 */
function arcBundle(c,A,B,s0,s1,al,n){const dx=B[0]-A[0],dy=B[1]-A[1],L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L,N=Math.max(3,Math.round(L*(s1-s0)/9));
  const line=(g,amp,sw)=>{const o=[];for(let i=0;i<=N;i++){const s=s0+(s1-s0)*i/N,e=Math.min(1,Math.min(s,1-s)*7),d=((hsh(n+i,361+g)-.5)*amp+Math.sin(s*L*.07+g*2.1+n*.9)*sw)*e;o.push([A[0]+dx*s+nx*d,A[1]+dy*s+ny*d])}return o};
  thinPx(c,line(1,11,8),al*.8);thinPx(c,line(2,11,8),al*.65);const M=line(0,11,0);thinPx(c,M,al,1);
  for(let g=0;g<2;g++){const i=1+Math.floor(hsh(n+g,364)*(N-1)),p=M[i],s=hsh(n+g,365)<.5?-1:1,l=9+hsh(n+g,366)*10;thinPx(c,jag(p[0],p[1],p[0]+(dx/L*.7+nx*s*.8)*l,p[1]+(dy/L*.7+ny*s*.8)*l,3,4,n+g*29),al*.6)}}
/* part 0=後排柱子、1=閃電（在前排柱子後面）→前排柱子→柱身電光 */
function netDraw(c,z,x,y,a,t,part){const cols=()=>z.sp.map((q,i)=>({y:q[1],i})).filter(o=>part?o.y>=y-1:o.y<y-1).sort((A,B)=>A.y-B.y).forEach(o=>netSpike(c,z.sp[o.i],o.i,z.t,a,t,z.chg?z.chg[o.i]:0));
  if(!part||z.t<.45)return cols();const n=Math.floor(t*18)%700,mid=i=>[z.sp[i][0]+NSP[i][2]*NSP[i][0]*.5,z.sp[i][1]-NSP[i][0]*.5],hit=[0,0,0,0,0,0,0,0];
  if(!z.arc){z.arc=[];for(let j=0;j<8;j++)netHop(z,j,.45+Math.random()*.35)}
  for(let j=0;j<8;j++){if(z.t>=z.arc[j].t0+z.arc[j].d)netHop(z,j,z.t);const q=z.arc[j],u=(z.t-q.t0)/q.d;if(u<0)continue;const ia=q.a,ib=q.b,g=Math.min(1,u/.28),b=u<.6?0:Math.min(1,(u-.6)/.35);
    hit[ia]=Math.max(hit[ia],1-u/.45);if(u>=.28)hit[ib]=Math.max(hit[ib],Math.min(1,(u-.28)*8));
    if(b<1&&g>b)arcBundle(c,mid(ia),mid(ib),b,g,a*(1-b*.4),n+q.s)}
  z.chg=z.chg||hit.map(()=>0);const dq=Math.max(0,Math.min(.1,t-(z.ct||t)));z.ct=t;hit.forEach((h,i)=>{z.chg[i]=Math.max(h,z.chg[i]-dq*1.4)});cols();hit.forEach((h,i)=>{if(h>.05)rodHit(c,z.sp[i],i,1-h,a,n+i*11)})}
/* 熔裂：濺開的熔岩落地後各自燒一下 */
function meltFire(c,x,y,k,t,sd){for(let i=0;i<11;i++){const q=i*.571+sd,d=(i%3?48:26)*(.8+hsh(i,331)*.35),b=.04+hsh(i,332)*.1,u=(k-b)/(1-b);if(u<=0)continue;flame(c,x+Math.cos(q)*d,y+Math.sin(q)*d*.58,(i%3?17:24)*(u>.6?1-(u-.6):1),0,Math.min(1,u*8)*Math.min(1,(1-u)*3),t,i*1.7)}}
/* 春雨：靈雨、濺水、嫩芽 */
function rainSpots(ox,oy){return FL.map((f,i)=>[f.x-ox,f.y-oy,20,62,9,i+1]).concat(Z.filter(z=>z.k==='vine'&&!z.burnV).map((z,i)=>[z.x-ox,z.y-oy,z.r,66,22,i+20]))}
function sprouts(c,x,y,r,sd,T,a,front){for(let i=0;i<(r>30?11:5);i++){const q=i*2.39996+sd,d=(r>30?.45+.6*Math.sqrt(hsh(i,191+sd)):.75+.55*hsh(i,191+sd))*r,sy=Math.sin(q);if((sy>=0)!==front)continue;const u=Math.min(1,Math.max(0,(T-.35-hsh(i,192+sd)*2.2)/.5));if(u<=0)continue;const X=Math.round(x+Math.cos(q)*d),Y=Math.round(y+sy*d*.5),h=Math.round((4+hsh(i,193+sd)*4)*u),R=(f,a0,b,w,hh)=>{c.fillStyle=f;c.fillRect(X+a0,Y+b,w,hh)};c.globalAlpha=a;
    R('#1f4a1a',-1,-h,3,h+1);R('#6ac84a',0,-h,1,h);if(u>.5){R('#1f4a1a',-4,-h-2,4,3);R('#1f4a1a',1,-h-3,4,3);R('#8fe860',-3,-h-1,3,1);R('#c8ff98',2,-h-2,2,1);R('#8fe860',1,-h-1,2,1)}}}
function springRain(c,T,t,a,ox,oy){c.save();for(const[x,y,r,H,n,sd]of rainSpots(ox,oy)){sprouts(c,x,y,r,sd,T,a,true);
    for(let i=0;i<n;i++){const v=T*(.62+hsh(i,195+sd)*.2)+hsh(i,196+sd),m=Math.floor(v),u=v-m;if(m<1&&T<.25)continue;const q=hsh(i+m*13,197+sd)*6.283,d=Math.sqrt(hsh(i+m*13,198+sd))*r,X=Math.round(x+Math.cos(q)*d),G=y+Math.sin(q)*d*.5;
      if(u<.72){const w=u/.72,Y=Math.round(G-H*(1-w*w*.55-w*.45));c.globalAlpha=a*Math.min(1,w*5);c.fillStyle='#3fae6a';c.fillRect(X,Y-7,1,3);c.fillStyle='#8ff0ac';c.fillRect(X,Y-4,1,4);c.fillStyle='#b8ffcc';c.fillRect(X,Y-1,2,3);c.fillStyle='#f4fff6';c.fillRect(X,Y,1,2)}
      else{const w=(u-.72)/.28,b=Math.round(1+w*4),Y=Math.round(G);c.globalAlpha=a*(1-w);c.fillStyle='#d8ffe2';c.fillRect(X-b,Y-Math.round(Math.sin(Math.PI*w)*4),1,1);c.fillRect(X+b,Y-Math.round(Math.sin(Math.PI*w)*5),1,1);c.fillStyle='#8fe8b0';c.fillRect(X-b,Y+1,b,1);c.fillRect(X+1,Y+1,b,1)}}
    for(let i=0;i<(r>30?7:4);i++){const u=(T*.4+hsh(i,199+sd))%1,X=x+(hsh(i,200+sd)-.5)*r*1.7+Math.sin(T*2+i)*3,Y=y-3-u*32;c.globalAlpha=a*Math.sin(Math.PI*u);c.fillStyle=i%2?'#d6ffd0':'#7ff0a0';c.fillRect(Math.round(X),Math.round(Y),i%3?1:2,i%3?1:2)}}c.restore()}
function rainGlow(c,T,a,ox,oy){for(const[x,y,r,H,n,sd]of rainSpots(ox,oy)){c.save();sprouts(c,x,y,r,sd,T,a,false);if(r<30){c.globalCompositeOperation='lighter';const p=.26+.1*Math.sin(T*3+sd),g=c.createRadialGradient(x,y-17,2,x,y-17,27);g.addColorStop(0,'rgba(130,255,170,'+p+')');g.addColorStop(1,'rgba(90,230,140,0)');c.globalAlpha=a;c.fillStyle=g;c.fillRect(x-28,y-45,56,56)}c.restore()}}
/* 天火隕：會流動冒泡的熔岩地 */
const LAV=[U32(34,14,12),U32(62,22,14),U32(112,32,14),U32(186,54,12),U32(240,104,22),U32(255,172,52),U32(255,238,150)];
function lavaPix(c,x,y,r,T,left,t){const g=1-Math.pow(1-Math.min(1,T/.3),2),cool=Math.max(0,1-left/1.1),R=r*1.08;pfB(x-R-6,y-R*.52-6,x+R+6,y+R*.52+6);
  for(let j=0;j<PT;j++)for(let i=0;i<PW;i++){const n=j*PM+i,X=PX+i-x,Y=(PY+j-y)*1.95,d=Math.hypot(X,Y)/R+(fnz(i*.09+3,j*.16+9)-.5)*.34+(fnz(i*.24,j*.4+5)-.5)*.12,e=.94*g-d;if(e<=0){PD[n]=0;continue}
    const wx=(fnz(i*.05+t*.12,j*.09+t*.08)-.5)*20,U=(i+wx)*.075+7,V=(j+wx*.45)*.135-t*.1,m=1-Math.abs(fnz(U,V)-.5)*2,m2=1-Math.abs(fnz(U*2.1+t*.16,V*2.1+4)-.5)*2,p=fnz(i*.06-t*.25,j*.1+t*.2);
    let v=Math.pow(m,5)*3.6+Math.pow(m2,7)*1.7+(p-.4)*5+2-cool*4.8;if(e<.045)v=Math.min(v,.6);else if(e<.1)v=Math.min(v,2);if(cool>.55&&fnz(i*.3,j*.45+11)<(cool-.55)*2.2){PD[n]=0;continue}PD[n]=LAV[Math.max(0,Math.min(6,Math.round(v)))]}
  pxOut(c,1);const h=g*(1-cool);if(h<=0)return;c.save();
  for(let i=0;i<8;i++){const v=t*(.55+hsh(i,211)*.3)+hsh(i,212),m=Math.floor(v),u=v-m,q=hsh(i+m*7,213)*6.283,d=Math.sqrt(hsh(i+m*7,214))*r*.72,X=Math.round(x+Math.cos(q)*d),Y=Math.round(y+Math.sin(q)*d*.5);c.globalAlpha=h;if(u<.6){const s=1+Math.round(u*5);c.fillStyle='#ba360c';c.fillRect(X-s,Y-s+1,s*2+1,s+1);c.fillRect(X-s+1,Y-s,s*2-1,s+2);c.fillStyle='#ffac34';c.fillRect(X-s+1,Y-s+1,s*2-1,s);c.fillStyle='#fff2a8';c.fillRect(X-s+1,Y-s+1,Math.max(1,s-1),1)}else{const w=(u-.6)/.4;c.globalAlpha=h*(1-w);c.fillStyle='#ffd060';for(const o of[-1,0,1])c.fillRect(Math.round(X+o*(2+w*6)),Math.round(Y-4-Math.sin(Math.PI*Math.min(1,w*1.1))*(o?7:11)),2,2)}}
  for(let i=0;i<9;i++){const u=(t*.5+hsh(i,215))%1,q=hsh(i,216)*6.283,d=hsh(i,217)*r*.8;c.globalAlpha=h*(1-u);c.fillStyle=i%2?'#ffb040':'#ff6a1c';c.fillRect(Math.round(x+Math.cos(q)*d+Math.sin(t*3+i)*3),Math.round(y+Math.sin(q)*d*.5-u*34),1,1)}c.restore()}
/* 焚毒：毒霧從中心被點燃，紫綠色的火往上翻 */
const TFP=[[.2,U32(48,12,78,130)],[.3,U32(92,28,140,225)],[.44,U32(146,54,196)],[.62,U32(196,104,226)],[.8,U32(140,214,64)],[1,U32(214,255,110)],[1.3,U32(252,255,214)]];
function toxFire(c,x,y,r,k,t,sd){const al=k>.6?1-(k-.6)/.36:1;if(k>.96)return;if(k<.42)toxFog(c,{r,t:1},x,y,1-k/.42,t,0);const H=1-Math.pow(1-Math.min(1,k/.4),2);pfB(x-r-24,y-r*.6-86,x+r+24,y+r*.6+14);
  for(let i=0;i<44;i++){const d=Math.sqrt((i+.5)/44),q=i*2.39996+sd,u=Math.min(1,Math.max(0,(k-d*.24)/.16)),f=k>.5?Math.max(0,1-(k-.5)/.5*(.7+hsh(i,221)*.6)):1;if(u<=0||f<=0)continue;const s=(7+hsh(i,222)*6)*(.5+.5*u)*(.4+.6*f),up=(20+hsh(i,223)*34)*(1.15-d*.7)*H*f;pfA(x+Math.cos(q)*d*r,y+Math.sin(q)*d*r*.55,s*.85,s+up,s*.6,(.34+.3*(1-d))*u*(.5+.5*f))}
  PAL=TFP;pfE(c,t,6,0,-1,.95,al);PAL=FPAL;
  c.save();for(let i=0;i<26;i++){const q=hsh(i,224)*6.283,d=Math.sqrt(hsh(i,225))*r,u=(k-hsh(i,226)*.4)/.6;if(u<=0||u>=1)continue;c.globalAlpha=1-u;c.fillStyle=i%3?'#c8ff5a':'#c878f4';const s=i%4?1:2;c.fillRect(Math.round(x+Math.cos(q)*d+Math.sin(u*7+i)*4),Math.round(y+Math.sin(q)*d*.5-u*74),s,s)}c.restore()}
/* 燎原：火從中心沿樹根往外燒，燒過的地方變焦黑 */
function burnVine(c,z,x,y,t){const T=z.t-z.bT,u=Math.min(1,T/.85),R=(z.r+17)*u,al=Math.min(1,(z.life-z.t)/.5),D=(im,f)=>{c.save();if(f>0){c.beginPath();c.ellipse(x,y-4,f,f*.62+4,0,0,7);c.clip()}c.drawImage(im.cv,x-im.w/2,y-im.oy,im.w,im.h);c.restore()};c.save();c.globalAlpha=al;if(u<1)D(rootImg(z,0),0);D(rootImg(z,1),u<1?R:0);if(T>.55)D(rootImg(z,2),Math.min(1,(T-.55)/.85)*(z.r+17));c.restore();
  const H=z.r*.62+38;pfB(x-z.r-26,y-H,x+z.r+26,y+z.r*.62+12);if(u<1)for(let i=0;i<30;i++){const q=i*.2094,r2=R*(.9+hsh(i,231)*.16),s=4+hsh(i,232)*3.5;pfA(x+Math.cos(q)*r2,y-2+Math.sin(q)*r2*.56,s*1.1,s+8+hsh(i,233)*13,s*.7,.85)}
  for(let i=0;i<20;i++){const q=i*2.39996+z.seed,d=Math.sqrt((i+.5)/20)*(z.r+4),w=(T-d/(z.r+17)*.85)/(.75+hsh(i,234)*.5);if(w<=0||w>=1)continue;const s=(3.5+hsh(i,235)*3)*Math.sin(Math.PI*Math.min(1,w*1.6+.1)*.5+(w>.6?(w-.6)*3.9:0));if(s>.6)pfA(x+Math.cos(q)*d,y-3+Math.sin(q)*d*.52,s,s+6+hsh(i,236)*9,s*.7,.85)}
  pfE(c,t,8,0,-1,.9,al);if(T>.6){c.save();for(let i=0;i<9;i++){const w=(T*.6+hsh(i,237))%1,q=hsh(i,238)*6.283,d=hsh(i,239)*z.r;c.globalAlpha=al*(1-w)*.6;c.fillStyle=i%3?'#4a4440':'#ff9a40';c.fillRect(Math.round(x+Math.cos(q)*d+Math.sin(T*3+i)*4),Math.round(y+Math.sin(q)*d*.5-8-w*30),i%3?2:1,i%3?2:1)}c.restore()}}
/* ---------- 地面層 ---------- */
const prevGround=window.__drawGround;
window.__drawGround=(c,ox,oy)=>{if(prevGround)prevGround(c,ox,oy);const t=W.t;
  for(const e of E4)if(e.k==='frostwave'&&e.t>=0){frostPix(c,e.x-ox,e.y-oy,e.t);frostBurst(c,e.x-ox,e.y-oy,e.t,t,false)}
  for(const e of E4){if(e.k==='skyglow'){const k=e.t/e.life;c.save();c.globalAlpha=Math.sin(Math.PI*Math.min(1,k*1.15))*.34;c.fillStyle='#7a1600';c.fillRect(0,0,1300,1100);c.restore()}if(e.k==='skyfire')skyfire(c,e.x-ox,e.y-oy,e.t/e.life,t,e.sd,0,e.mini);if(e.k==='fblast')fireBlast(c,e.x-ox,e.y-oy,e.t/e.life,t,e.sd,0,e.r,e.ring);if(e.k==='quake')quake(c,e.x-ox,e.y-oy,e.r,e.t/e.life,t,Math.abs(e.x)%6,0)}
  for(const e of E4)if(e.k==='spring'&&e.t>=0){const p=pl();springW(c,p.x-ox,p.y-oy,e.t/e.life,t,false)}
  if(P4.gl>0){const p=pl(),a=Math.min(1,P4.gl/.5)*Math.min(1,(8-P4.gl)/.3+.05);glBack(c,p.x-ox,p.y-oy,t,a)}
  if(P4.xb>0){const p=pl(),x=p.x-ox,y=p.y-oy,a=Math.min(1,P4.xb/.5),u=Math.min(1,(8-P4.xb)/.35),sh=.5+.5*Math.sin(t*2.4);iceShields(c,x,y,t,a,1-Math.pow(1-u,3),false);
    if(window.__ghost){for(let i=0;i<10;i++){const q=i*.6283;window.__ghost(c,x+Math.cos(q)*3.6,y+Math.sin(q)*3.6,W.face,a*u*(.08+.05*sh),'#2090ff',null,null,1)}for(let i=0;i<10;i++){const q=i*.6283;window.__ghost(c,x+Math.cos(q)*2,y+Math.sin(q)*2,W.face,a*u*.32,'#50b8ff',null,null,1)}}}
  if(P4.stone>0){const p=pl(),x=p.x-ox,y=p.y-oy,a=Math.min(1,P4.stone/.4)*Math.min(1,(8-P4.stone)/.5);if(window.__ghost)for(const[R,al]of[[3.2,.1],[1.7,.26]])for(let i=0;i<10;i++){const q=i*.6283;window.__ghost(c,x+Math.cos(q)*R,y+Math.sin(q)*R,W.face,a*al*(.85+.15*Math.sin(t*3)),'#9a6a3a',null,null,0)}stoneOrbit(c,x,y,t,P4.stone,false)}
  if(P4.gq>0&&window.__ghost){const p=pl(),a=Math.min(1,P4.gq/.5)*Math.min(1,(8-P4.gq)/.3+.05),hit=E4.some(e=>e.k==='gqhit')?1:0,R=1.9+.4*Math.sin(t*3.2)+hit*1.6;
    for(let i=0;i<10;i++){const q=i*.6283;window.__ghost(c,p.x-ox+Math.cos(q)*(R+2),p.y-oy+Math.sin(q)*(R+2),W.face,a*(.1+hit*.1),'#ff7a10',null,null,1)}
    for(let i=0;i<10;i++){const q=i*.6283;window.__ghost(c,p.x-ox+Math.cos(q)*R,p.y-oy+Math.sin(q)*R,W.face,a*(.3+hit*.25),'#ffa828',null,null,1)}}
  for(const z of Z){const k=z.t/z.life,a=Math.min(1,z.t/.25)*Math.min(1,(z.life-z.t)/.5),x=z.x-ox,y=z.y-oy;c.save();
    if(z.k==='fog')toxFog(c,z,x,y,a,t,0);
    if(z.k==='vine'&&z.burnV)burnVine(c,z,x,y,t);else if(z.k==='vine'){const im=rootImg(z),gr=1-Math.pow(1-Math.min(1,z.t/.55),2);c.globalAlpha=Math.min(1,(z.life-z.t)/.5);c.save();if(gr<1){c.beginPath();c.ellipse(x,y-4,(z.r+15)*gr,(z.r*.5+20)*gr,0,0,7);c.clip()}c.drawImage(im.cv,x-im.w/2,y-im.oy,im.w,im.h);c.restore();}
    if(z.k==='sand')sandstorm(c,z,x,y,a,t,0);
    if(z.k==='qs')quicksand(c,z,x,y,a,t);
    if(z.k==='lava')lavaPix(c,x,y,z.r,z.t,z.life-z.t,t);
    if(z.k==='net'){z.sp=NPOS.map(p=>[x+p[0]*z.r,y+p[1]*z.r*.6]);netDraw(c,z,x,y,a,t,0)}
    c.restore()}
  for(const m of W.mons)if(m.s4&&m.s4.thorn>0&&alive(m))thornBind(c,m,m.s4,m.x-ox,m.y-oy,headY(m)-oy,t,0);
  if(P4.rain>0)rainGlow(c,8-P4.rain,Math.min(1,P4.rain/.6),ox,oy);
  for(const f of FL){const s=Math.min(1,f.t/.3)*(f.t>f.life-.4?(f.life-f.t)/.4:1);c.save();c.globalAlpha=.4;c.fillStyle='#000';c.beginPath();c.ellipse(f.x-ox,f.y-oy,7,2.5,0,0,7);c.fill();c.restore()}
  // 甘霖、雷海、磐石 地面光
  const p=pl(),px=p.x-ox,py=p.y-oy;
};
/* ---------- 上層特效 ---------- */
const prevFx=window.__drawFx;
window.__drawFx=(c,ox,oy)=>{const t=W.t,p=pl(),px=p.x-ox,py=p.y-oy;
  // 怪物狀態
  for(const m of W.mons){const s=m.s4;if(!s||!alive(m))continue;const mx=m.x-ox,my=midY(m)-oy,hy=headY(m)-oy;
    if(s.frz>0){const a=Math.min(1,s.frz/.3),gy=m.y-oy,H=Math.max(24,gy-hy),w=Math.max(13,H*.4);c.save();c.globalAlpha=a*.5;const g=c.createLinearGradient(mx-w,hy,mx+w,gy);g.addColorStop(0,'#effcff');g.addColorStop(.5,'#8fd2fa');g.addColorStop(1,'#3f94dc');c.fillStyle=g;const pts=[[-1.34,.05],[-1.18,-.22],[-.96,-.3],[-.82,-.66],[-.5,-.8],[-.22,-1.2],[.12,-1.06],[.5,-.98],[.66,-.6],[1.04,-.5],[1.12,-.16],[1.32,.05]];const P=q=>[mx+q[0]*w,gy+q[1]*H];c.beginPath();pts.forEach((q,i)=>{const v=P(q);i?c.lineTo(v[0],v[1]):c.moveTo(v[0],v[1])});c.closePath();c.fill();
      c.globalAlpha=a*.28;c.fillStyle='#ffffff';c.beginPath();[[-1.34,.05],[-1.18,-.22],[-.96,-.3],[-.82,-.66],[-.5,-.8],[-.3,-.44],[-.55,.04]].forEach((q,i)=>{const v=P(q);i?c.lineTo(v[0],v[1]):c.moveTo(v[0],v[1])});c.fill();c.fillStyle='#1f6cb4';c.beginPath();[[.5,-.98],[.66,-.6],[1.04,-.5],[1.12,-.16],[1.32,.05],[.38,.04],[.24,-.5]].forEach((q,i)=>{const v=P(q);i?c.lineTo(v[0],v[1]):c.moveTo(v[0],v[1])});c.fill();
      c.globalAlpha=a*.85;c.strokeStyle='#f4fdff';c.lineWidth=1;c.beginPath();pts.forEach((q,i)=>{const v=P(q);i?c.lineTo(v[0],v[1]):c.moveTo(v[0],v[1])});c.closePath();for(const[u,v]of[[[-.22,-1.2],[-.3,-.44]],[[-.5,-.8],[-.3,-.44]],[[-.3,-.44],[-.55,.04]],[[-.3,-.44],[.24,-.5]],[[.5,-.98],[.24,-.5]],[[.24,-.5],[.38,.04]],[[.24,-.5],[1.04,-.5]]]){const A=P(u),B=P(v);c.moveTo(A[0],A[1]);c.lineTo(B[0],B[1])}c.stroke();c.globalAlpha=1;
      pixDraw(c,mx-w*2-4,gy-H*.55,mx+w*2+4,gy+10,a,g=>{for(const[u,h]of[[-1.2,.42],[1.15,.34],[-.4,.2],[.5,.27]])crystal(g,mx+u*w,gy+3,H*h,Math.max(2.4,H*.07),0,1)});
      const tw=(t*.9+m.x*.01)%1;c.globalCompositeOperation='lighter';flake(c,mx-w*.4,gy-H*.72,4.5*Math.sin(Math.PI*tw),0,a);c.restore()}
    else if(s.chill>0){const a=Math.min(1,s.chill/.5),gy=m.y-oy;c.save();pixDraw(c,mx-20,gy-14,mx+20,gy+6,a,g=>{for(const[dx,h]of[[-11,10],[-3,6],[11,11],[4,7]])crystal(g,mx+dx,gy+2,h,2.1,0,1)});for(let i=0;i<5;i++){const u=(t*.55+i*.2)%1;pfl(c,mx+Math.sin(i*2.1+t*1.3)*13,hy+4+u*(gy-hy-6),i%2,a*Math.sin(Math.PI*u))}c.restore()}
    if(s.burn>0)for(let i=0;i<3;i++)flame(c,mx+(i-1)*7,m.y-oy-2-(i===1?6:0),12+(i===1?6:0),4,Math.min(1,s.burn)*.9,t,i*2);
    if(s.psn>0){c.save();c.globalAlpha=Math.min(1,s.psn);for(let i=0;i<4;i++){const u=(t*1.1+i*.25)%1;c.fillStyle=i%2?'#9fe060':'#c080e0';const z=u<.6?3:2;c.fillRect(Math.round(mx+Math.sin(i*1.9)*9+Math.sin(t*4+i)*1.5),Math.round(my+6-u*24),z,z)}c.restore()}
    if(s.shock>0&&Math.floor(t*12)%3===0){const pts=jag(mx-10,my-8,mx+10,my+6,5,5,fl(t)+m.x|0);bolt(c,pts,1.2,'255,230,120',.9)}
    if(s.thorn>0)thornBind(c,m,s,mx,m.y-oy,hy,t,1);
    if(s.blind>0){c.save();c.globalAlpha=Math.min(1,s.blind);c.fillStyle='#e8c890';for(let i=0;i<6;i++){const q=t*5+i*1.05;c.fillRect(mx+Math.cos(q)*9,hy+4+Math.sin(q)*3,2,2)}c.restore()}
    if(s.iron>0){c.save();c.globalAlpha=Math.min(1,s.iron)*.9;for(let i=0;i<7;i++){const q=-t*2+i*.9;c.fillStyle=i%2?'#9aa4ae':'#5a6470';c.fillRect(mx+Math.cos(q)*14,m.y-oy-3+Math.sin(q)*4,2,2)}c.restore()}
    if(s.slow>0&&!(s.thorn>0))rootGrip(c,m,mx,m.y-oy,hy,t,Math.min(1,s.slow*2))}
  for(const z of Z){if(z.k==='fog')toxFog(c,z,z.x-ox,z.y-oy,Math.min(1,z.t/.25)*Math.min(1,(z.life-z.t)/.5),t,1);if(z.k==='vine')soilBurst(c,z,z.x-ox,z.y-oy)}
  // 靈花
  for(const f of FL){const s=Math.min(1,f.t/.3)*(f.t>f.life-.4?Math.max(0,(f.life-f.t)/.4):1);flower(c,f.x-ox,f.y-oy,s,t+f.slot,f.pulse,0,P4.rain>0)}
  // 天羅雷網：刺與電弧
  for(const z of Z)if(z.k==='net'&&z.sp){const a=Math.min(1,(z.life-z.t)/.4),x=z.x-ox,y=z.y-oy;netDraw(c,z,x,y,a,t,1)}
  // 玩家光環
  if(P4.gl>0){const a=Math.min(1,P4.gl/.5)*Math.min(1,(8-P4.gl)/.3+.05);glRise(c,px,py,t,a);c.save();
    c.globalCompositeOperation='lighter';for(let i=0;i<7;i++){const u=(t*.6+i/7)%1,x=px+Math.sin(i*2.7+t*.8)*17,y=py-4-u*46;c.globalAlpha=a*Math.sin(Math.PI*u);c.fillStyle='#8dffc4';c.fillRect(x-2.2,y-.6,4.4,1.2);c.fillRect(x-.6,y-2.2,1.2,4.4)}c.restore()}
  if(prevFx)prevFx(c,ox,oy);
  for(const z of Z){const a=Math.min(1,z.t/.25)*Math.min(1,(z.life-z.t)/.5);if(z.k==='sand')sandstorm(c,z,z.x-ox,z.y-oy,a,t,1);if(z.k==='qs')sandSpout(c,z,z.x-ox,z.y-oy,a,t)}
  if(P4.stone>0)stoneOrbit(c,px,py,t,P4.stone,true);
  if(P4.gq>0){const a=Math.min(1,P4.gq/.5)*Math.min(1,(8-P4.gq)/.3+.05);c.save();c.globalCompositeOperation='lighter';c.lineCap='round';
    for(let i=0;i<7;i++){const u=(t*.75+i/7)%1,sd=i*2.4,x=px+Math.sin(sd)*17,y=py-2-u*38;c.globalAlpha=a*Math.sin(Math.PI*u)*.75;c.strokeStyle=i%2?'#ffe9a0':'#ffc840';c.lineWidth=1.3;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+Math.sin(t*4+sd)*4,y-5,x+Math.sin(t*4+sd+1)*3,y-11);c.stroke()}c.restore()}
  if(P4.xb>0){const a=Math.min(1,P4.xb/.5),g=Math.min(1,(8-P4.xb)/.3);if(window.__ghost)window.__ghost(c,px,py,W.face,a*(.16+.07*Math.sin(t*2.4)),'#40a8ff',null,null,1);c.save();
    for(let i=0;i<6;i++){const u=(t*.5+i/6)%1;pfl(c,px+Math.sin(i*2.6+t)*22,py-54+u*52,i%2,a*Math.sin(Math.PI*u))}c.restore();iceShields(c,px,py,t,a,1-Math.pow(1-Math.min(1,(8-P4.xb)/.35),3),true)}
  if(P4.dy>0){c.save();c.globalCompositeOperation='lighter';for(let i=0;i<P4.dy;i++){const q=t*4+i*6.283/P4.dy,x=px+Math.cos(q)*16,y=py-4+Math.sin(q)*5;c.fillStyle='#fff27a';c.shadowColor='#ffe060';c.shadowBlur=8;c.beginPath();c.arc(x,y,2,0,7);c.fill()}c.restore()}
  if(P4.inv>0&&window.__ghost){const a=Math.min(1,P4.inv/.35),n=Math.floor(t*18),jx=((n*29)%7-3)*.9;
    window.__ghost(c,px-5-jx,py,W.face,a*.34,'#3a90ff',null,null,1);window.__ghost(c,px+5+jx,py,W.face,a*.34,'#3a90ff',null,null,1);
    window.__ghost(c,px,py,W.face,a*(.34+.1*Math.sin(t*26)),'#4aa0ff',null,null,1);
    for(let i=0;i<2;i++){const sg=i?1:-1,o=((n*13+i*31)%9)-4;bolt(c,jag(px+sg*(10+o*.5),py-44,px+sg*(13-o*.5),py-3,7,5,n%900+i*47+1),.8,'140,205,255',a*.8)}}
  if(P4.storm>0){const a=Math.min(1,P4.storm/.5),n=Math.floor(t*11);for(let i=0;i<3;i++){const h=((n*7+i*13)*37%101)/101,g=((n*5+i*17)*53%97)/97;if(h<.3)continue;const x=px+(g-.5)*24,y=py-8-h*34,q=(h*9+i*2)%6.28;
    boltPx(c,jag(x,y,x+Math.cos(q)*11,y+Math.sin(q)*9,4,3,n%900+i*31+1),.7,'255,226,110',a*.75)}}
  if(P4.rain>0)springRain(c,8-P4.rain,t,Math.min(1,P4.rain/.6),ox,oy);
  // 火舌
  if(P4.flame){const f=P4.flame,h=hand(),hx=h.x-ox,hy=h.y-oy,a=Math.min(1,f.t/.1)*Math.min(1,(f.T-f.t)/.2);fireBreath(c,hx,hy,f,t,a)}
  // 投射物
  for(const q of PJ){if(!q.tr||!q.tr.length)q.tr=[{x:q.x,y:q.y}];const x=q.x-ox,y=q.y-oy,a=q.ang||0;let lift=0;if(q.arc){const L0=Math.hypot(q.tx-q.x0,q.ty-q.y0)||1,L=Math.hypot(q.tx-q.x,q.ty-q.y),u=1-L/L0;lift=Math.sin(Math.PI*Math.max(0,Math.min(1,u)))*q.arc}
    c.save();
    if(q.k==='bolt'){const bl=Math.min(26,Math.hypot(q.x-q.x0,q.y-q.y0));bolt(c,jag(x-Math.cos(a)*bl,y-Math.sin(a)*bl,x,y,4,3,fl(t)),2,'255,230,120',1);c.globalCompositeOperation='lighter';c.translate(x,y);c.rotate(a);c.fillStyle='#fffbe0';c.shadowColor='#ffe060';c.shadowBlur=12;c.beginPath();c.moveTo(9,0);c.lineTo(-3,-3);c.lineTo(-1,0);c.lineTo(-3,3);c.closePath();c.fill()}
    if(q.k==='leaf'){const n=q.tr.length,ca=Math.cos(a),sa=Math.sin(a);pfB(x-100,y-60,x+40,y+60);if(ca<0)pfB(x-40,y-60,x+100,y+60);for(let i=1;i<n;i++){const p2=q.tr[i],u=i/n,w=Math.sin(t*16+i*1.3)*5*(1-u);pfA(p2.x-ox-ca*8-sa*w,p2.y-oy-sa*8+ca*w,3+u*6,4+u*6,3+u*5,.25+u*.5)}pfC(x-ca*24,y-sa*24,x-ca*5,y-sa*5,2.5,5.5,.4);venomE(c,t,3,-ca,-sa,1,1);poisonLeaf(c,x,y,a)}
    if(q.k==='seed'||q.k==='thornp'){for(let i=0;i<q.tr.length;i++){const p2=q.tr[i];c.globalAlpha=i/q.tr.length*.5;c.fillStyle=q.k==='seed'?'#f0b0e0':'#8ad060';c.beginPath();c.arc(p2.x-ox,p2.y-oy,1.5,0,7);c.fill()}c.globalAlpha=1;c.translate(x,y);
      if(q.k==='seed'){c.rotate(a);c.globalCompositeOperation='lighter';const L=Math.min(24,q.t*300),g=c.createLinearGradient(-L,0,4,0);g.addColorStop(0,'rgba(255,120,190,0)');g.addColorStop(1,q.rain?'rgba(150,255,190,.8)':'rgba(255,160,215,.8)');c.fillStyle=g;c.beginPath();c.moveTo(-L,0);c.quadraticCurveTo(-4,-4.5,4,-2.5);c.lineTo(4,2.5);c.quadraticCurveTo(-4,4.5,-L,0);c.fill();c.globalCompositeOperation='source-over';
        for(const sg of[-1,1]){c.fillStyle='#ffa0cc';c.strokeStyle='#9a2f6c';c.lineWidth=.8;c.beginPath();c.moveTo(-5,sg*.5);c.quadraticCurveTo(-1,sg*6.5,8,sg*1.2);c.quadraticCurveTo(1,sg*1,-5,sg*.5);c.closePath();c.fill();c.stroke()}
        c.fillStyle='#fff2f8';c.strokeStyle='#9a2f6c';c.beginPath();c.moveTo(-4,0);c.quadraticCurveTo(2,-3.4,10,0);c.quadraticCurveTo(2,3.4,-4,0);c.fill();c.stroke();c.fillStyle='#ffe070';c.beginPath();c.arc(1.5,0,1.3,0,7);c.fill()}

      else{c.translate(-x,-y);const h=hand(),hx=h.x-ox,hy=h.y-oy,pts=whip(hx,hy,x,y,t);const xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]);pixDraw(c,Math.min(...xs)-12,Math.min(...ys)-12,Math.max(...xs)+12,Math.max(...ys)+12,1,g=>thornVine(g,pts,3.4,1,9));c.translate(x,y);c.rotate(a);c.fillStyle='#ff5a5a';c.strokeStyle='#4a0f18';c.lineWidth=1;c.beginPath();c.moveTo(10,0);c.lineTo(-2,-4.5);c.lineTo(1,0);c.lineTo(-2,4.5);c.closePath();c.fill();c.stroke()}}
    if(q.k==='ice'){const n=q.tr.length,ca=Math.cos(a),sa=Math.sin(a);if(ca<0)pfB(x-20,y-60,x+110,y+60);else pfB(x-110,y-60,x+20,y+60);for(let i=1;i<n;i++){const p2=q.tr[i],u=i/n;pfA(p2.x-ox-ca*12,p2.y-oy-sa*12+Math.sin(i*1.9+t*9)*3*(1-u),9+(1-u)*4,4+(1-u)*7,4+(1-u)*6,.12+u*.5)}pfC(x-ca*22,y-sa*22,x-ca*8,y-sa*8,6,6,.35);mistE(c,t,1,3);
      for(let i=0;i<16;i++){const j=Math.floor(hsh(i,110)*n),p2=q.tr[j];if(!p2)continue;const u=1-j/n,X=Math.round(p2.x-ox-ca*14+(hsh(i,111)-.5)*6),Y=Math.round(p2.y-oy-sa*14+(hsh(i,112)-.5)*12+u*u*16),z=i%3?1:2;c.globalAlpha=1-u*.8;c.fillStyle=i%3?'#f2fcff':'#7cc6f4';c.fillRect(X,Y,z,z)}c.globalAlpha=1;
      pixDraw(c,x-34,y-34,x+34,y+34,1,g=>{g.translate(x,y);g.rotate(a);for(const sg of[-1,1])crystal(g,-9,sg*(5+Math.sin(t*16+sg)*.8),9,2,1.571,1,1);crystal(g,-10,0,25,4,1.571,1,1)})}
    if(q.k==='crow'){pfB(x-90,y-90,x+90,y+90);const n=q.tr.length;for(let i=1;i<n;i++){const p2=q.tr[i],u=i/n;pfA(p2.x-ox-Math.cos(a)*18,p2.y-oy-Math.sin(a)*18+(hsh(i,1)-.5)*8,2+u*6,3+u*7,2+u*5,u*.5)}pfE(c,t,5,-Math.cos(a),-Math.sin(a),.95,1);fireCrow(c,x,y,a,t,1.5)}
    if(q.k==='fball'){pfGlow(c,x,y,30,.6);pfB(x-80,y-80,x+80,y+80);const n=q.tr.length;for(let i=1;i<n;i++){const p2=q.tr[i],u=i/n;pfA(p2.x-ox,p2.y-oy,2+u*6,2+u*8,2+u*6,u*.55)}pfA(x,y,10,11,10,1.7);pfE(c,t,6,-Math.cos(a),-Math.sin(a),.7,1)}
    if(q.k==='rock'){const n=q.tr.length;pfB(x-90,y-90,x+90,y+90);for(let i=1;i<n;i++){const p2=q.tr[i],u=i/n;pfA(p2.x-ox-Math.cos(a)*7,p2.y-oy-Math.sin(a)*7+(hsh(i,1)-.5)*7,3+u*6,3+u*6,3+u*5,u*.6)}dustE(c,t*.7,5,-Math.cos(a),-Math.sin(a),.95,1);rock(c,x,y,13,t*13*(Math.cos(a)<0?-1:1),1);for(let i=0;i<5;i++){const v=(t*3+i*.2)%1;rock(c,x-Math.cos(a)*(10+v*34)+(hsh(i,1)-.5)*6,y-Math.sin(a)*(10+v*34)+(hsh(i,2)-.5)*16+v*v*10,3-v*2,t*14+i,i,0,1-v)}}
    c.restore()}
  // 一次性特效
  for(const e of E4){if(e.t<0)continue;const k=e.t/e.life;c.save();
    if(e.k==='zap'){bolt(c,jag(e.x0-ox,e.y0-oy,e.x1-ox,e.y1-oy,9,9,fl(t)+(e.x0|0)),e.w,e.c,1-k*k);if(e.br)bolt(c,jag(e.x1-ox,e.y1-oy,e.x1-ox+rnd(-16,16),e.y1-oy+rnd(8,16),4,4,fl(t)+3),e.br,e.c,(1-k)*.7)}
    if(e.k==='skybolt'){const x=e.x-ox,y=e.y-oy,fx=e.from?e.from.x-ox:x+rnd(-8,8),fy=e.from?e.from.y-oy:y-130,a=1-k;(e.px?boltPx:bolt)(c,jag(fx,fy,x,y-2,10,e.big?12:8,fl(t)+(x|0)),e.w*(e.big?1:.6),e.big?'200,235,255':'255,230,120',a);
      if(e.big)for(let j=0;j<2;j++)bolt(c,jag(x+(j?10:-10),y-60,x+(j?24:-24),y-20,4,5,fl(t)+j*9),1.2,'200,235,255',a*.6);
      if(!e.ng){c.globalCompositeOperation='lighter';c.globalAlpha=a*.6;const g=c.createRadialGradient(x,y,0,x,y,e.big?34:20);g.addColorStop(0,'rgba(255,250,220,1)');g.addColorStop(1,'rgba(255,230,120,0)');c.fillStyle=g;c.beginPath();c.ellipse(x,y,e.big?34:20,e.big?12:7,0,0,7);c.fill()}}
    if(e.k==='spk'||e.k==='spkp'){c.globalCompositeOperation='lighter';if(e.k==='spk'&&e.r){c.globalCompositeOperation='source-over';sparkHit(c,e.x-ox,e.y-oy,e.r,k,t,Math.abs(e.x)%6)}else if(e.k==='spk'){for(let i=0;i<4;i++){const q=i*1.57+e.x,x=e.x-ox,y=e.y-oy;bolt(c,jag(x,y,x+Math.cos(q)*14*(1-k*.3),y+Math.sin(q)*10,3,3,fl(t)+i),1,'255,230,120',1-k)}}
      else{const x=e.x-ox+Math.cos(e.a)*e.v*e.t,y=e.y-oy+Math.sin(e.a)*e.v*e.t*.6;c.globalAlpha=1-k;c.fillStyle='#fff6b0';c.fillRect(x,y,2,2)}}
    if(e.k==='ghost'&&window.__ghost){window.__ghost(c,e.x-ox,e.y-oy,e.face,(1-k)*.6,'#fff27a',e.fr.k,e.fr.f,1)}
    if(e.k==='gqin'||e.k==='xbin'||e.k==='glin'){const col={gqin:'255,220,100',xbin:'160,220,255',glin:'140,230,200'}[e.k];
      c.globalCompositeOperation='lighter';for(let i=0;i<3;i++){const kk=Math.max(0,Math.min(1,(k-i*.12)/.7));if(kk<=0||kk>=1)continue;const r=40*(1-kk)+18;c.globalAlpha=(1-kk)*.8;c.strokeStyle='rgba('+col+',1)';c.lineWidth=2.5;c.beginPath();c.ellipse(px,py-22,r,r*1.05,0,0,7);c.stroke()}
      c.globalAlpha=(1-k)*.5;const g=c.createRadialGradient(px,py-22,0,px,py-22,30);g.addColorStop(0,'rgba('+col+',.8)');g.addColorStop(1,'rgba('+col+',0)');c.fillStyle=g;c.beginPath();c.arc(px,py-22,30,0,7);c.fill()}
    if(e.k==='spring'){springW(c,px,py,k,t,true);
      if(k>.55&&window.__ghost){c.globalAlpha=1;window.__ghost(c,px,py,W.face,Math.sin(Math.PI*(k-.55)/.45)*.45,'#40b0ff',null,null,1)}}
    if(e.k==='venom')venomHit(c,e.x-ox,e.y-oy,e.gy-oy,k,t,Math.abs(e.x)%6);
    if(e.k==='whipout'){const h=hand(),hx=h.x-ox,hy=h.y-oy;const pts=whip(hx+(e.x-ox-hx)*k,hy+(e.y-oy-hy)*k,e.x-ox,e.y-oy,t),xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]);pixDraw(c,Math.min(...xs)-12,Math.min(...ys)-12,Math.max(...xs)+12,Math.max(...ys)+12,1-k*k,g=>thornVine(g,pts,3.4,1,9))}
    if(e.k==='leafburst')leafBits(c,e.x-ox,e.y-oy,e.n||9,k,e.c==='#f0b0e0'?LPK:LGR,Math.abs(e.x)%6,e.sp);
    if(e.k==='icebrst')iceBreak(c,e.x-ox,e.y-oy,e.gy-oy,e.t,t,Math.abs(e.x)%6,11,0);
    if(e.k==='shatter'){const x=e.x-ox,y=e.y-oy;iceBreak(c,x,y,e.gy-oy,e.t,t,Math.abs(e.x)%6,10,1);c.globalAlpha=1-k;c.fillStyle='#e8f8ff';c.font='bold 11px sans-serif';c.textAlign='center';c.fillText('碎玉',x,y-24-k*8)}
    if(e.k==='frostwave')frostBurst(c,e.x-ox,e.y-oy,e.t,t,true);

    if(e.k==='fburst')fireBurst(c,e.x-ox,e.y-oy,e.r,k,t,(e.x*7.3)%6);
    if(e.k==='skyfire')skyfire(c,e.x-ox,e.y-oy,k,t,e.sd,1,e.mini);
    if(e.k==='fblast')fireBlast(c,e.x-ox,e.y-oy,k,t,e.sd,1,e.r,e.ring);
    if(e.k==='pyre'){skyfire(c,e.x-ox,e.y-oy,k,t,(e.x*3.1)%6,0,1);skyfire(c,e.x-ox,e.y-oy,k,t,(e.x*3.1)%6,1,1)}
    if(e.k==='rainin'){leafBits(c,px,py-20,12,k,LGR,1,34);for(let i=0;i<22;i++){const q=i*.2856+k*2.4,R=12+hsh(i,241)*22,u=Math.min(1,Math.max(0,k*1.5-hsh(i,242)*.5));if(u<=0||u>=1)continue;c.globalAlpha=Math.sin(Math.PI*u);c.fillStyle=i%2?'#c8ffd4':'#6fe090';const z=i%3?1:2;c.fillRect(Math.round(px+Math.cos(q)*R),Math.round(py-4-u*50+Math.sin(q)*5),z,z+1)}}
    if(e.k==='fogboom')toxFire(c,e.x-ox,e.y-oy,e.r,k,t,Math.abs(e.x)%6);
    if(e.k==='rockbrk')rockFly(c,e.x-ox,e.y-oy,e.gy||0,e.n,e.t,k,e.v||80,e.big||5,e.hot,Math.floor(Math.abs(e.x))%9,e.r0);
    if(e.k==='dpuff')dustPuff(c,e.x-ox,e.y-oy,e.r,k,t,Math.abs(e.x)%6);
    if(e.k==='quake')quake(c,e.x-ox,e.y-oy,e.r,k,t,Math.abs(e.x)%6,1);
    if(e.k==='psin'){dustPuff(c,px,py-6,30,k,t,2);rockFly(c,px,py,0,9,e.t,k,45,4,0,3,20)}
    if(e.k==='boulder')rockslide(c,e.x-ox,e.y-oy,e.t,Math.abs(e.x)%6);
    if(e.k==='lavashat'){if(k<.55)fireBurst(c,e.x-ox,e.y-oy,40,k/.55,t,1);rockFly(c,e.x-ox,e.y-oy,e.gy||0,22,e.t,k,140,8,1,4)}
    if(e.k==='mfire')meltFire(c,e.x-ox,e.y-oy,k,t,Math.abs(e.x)%6);
    if(e.k==='cloud')miniCloud(c,e.x-ox,e.y-oy-116,e.t,t,Math.abs(e.x)%6);
    if(e.k==='bigbolt')bigBolt(c,e.x-ox,e.y-oy,k,t,Math.abs(e.x)%6);
    if(e.k==='meteor'){const x=e.x-ox,y=e.y-oy,u=Math.min(1,k/.9),sx=x-110*(1-u),sy=y-170*(1-u)-10;pfB(sx-80,sy-110,sx+30,sy+30);for(let i=0;i<16;i++){const v=i/16,r=15*(1-v*.7);pfA(sx-v*50,sy-v*78,r,r,r,.6*(1-v*.6))}pfE(c,t,7,-.54,-.84,.9,1);
      c.globalCompositeOperation='source-over';c.globalAlpha=1;rock(c,sx,sy,15,k*8,1,1);pfGlow(c,sx,sy,18,.7)}
    c.restore()}
  if(P4.storm>0){const cy=py-CLH,g=(10-P4.storm)/.8,n=Math.floor(t*12);if(g>.9)for(let i=0;i<2;i++)if(hsh(n,5+i*9)>.55){const q=hsh(n,6+i*9)*6.283,d=.3+hsh(n,9+i*9)*.6,x0=px+Math.cos(q)*d*125,y0=cy+Math.sin(q)*d*72,x1=x0+(hsh(n,7+i*9)-.5)*26;boltPx(c,jag(x0,y0,x1,y0+14+hsh(n,8+i*9)*14,4,4,n+1+i*50),.8,'255,214,70',Math.min(1,P4.storm)*.9)}cloudDisc(c,px,cy,g,Math.min(1,P4.storm/.6),P4.stF||0,(P4.stX||0)-ox,(P4.stY||0)-oy,t)}
};
/* 開工：建靶場 */
window.__autoOK=id=>{const D=X.D,J=X.J;
  if(id==='s_gl')return !(P4.gl>0);if(id==='m_lh')return !(P4.storm>0);if(id==='m_gq')return !(P4.gq>0);if(id==='s_xb')return !(P4.xb>0);
  if(id==='e_ps')return !(P4.stone>0);if(id==='x_cy')return !(P4.rain>0);if(id==='zx')return !(D.T>0);if(id==='jg')return W.shield>0&&!(J.T>0);
  if(id==='kt')return W.shield>0;if(id==='w_hua')return FL.length<3+(lvOf('x_ss')&&P4.gl>0?1:0);return true};
})();
