// (71)(74) 友だち対戦の感想「射程の表示」「スキルとかも範囲が出た方がいい」：ユニットに乗せる・つかんで動かす時に、届くマス（射程）を金色で塗る。
// 前からある射程の円（#rng）は今の盤の座標とずれて画面の外に出ていた。マスの距離は戦闘と同じ dd9（縦横斜めの大きい方）、射程は rg9。アサシン（跳びこむ）は塗らない。
// (74) 同時に、技の範囲（めやす）を紫の枠で出す。形は技の文（横一列・縦一列・3×3・十字・全員・一番後ろ・自分）から。狙いは一番近い敵、いなければ相手の陣の一番前。鍵 SK74OFF
(function r71(){if(window.RG71OFF)return;if(typeof rg9!=='function'||typeof cellAt!=='function'||!document.getElementById('field')){setTimeout(r71,300);return}if(window.__rg71)return;window.__rg71=1;
const st=document.createElement('style');st.textContent=`
html body #field#field#field .cell.cell.cell[data-rg71]{box-shadow:inset 0 0 0 999px #ffd16638,inset 0 0 0 2px #ffd166c0!important;background-color:#ffd16622!important}
html body #field#field#field .cell.cell.cell[data-rg71="c"]{box-shadow:inset 0 0 0 999px #ffd16655,inset 0 0 0 3px #ffd166!important}
html body #field#field#field .cell.cell.cell[data-sk74]{box-shadow:inset 0 0 0 999px #a565ff55,inset 0 0 0 3px #d2a6ff!important}
`;document.head.appendChild(st);
let last='',raf=0,px=0,py=0,tgt=null;
function area74(u,l,p){try{if(window.SK74OFF)return [];const S=tSkOf(u);const tx=(S&&S.tx)||'';if(!tx)return [];const s=u.s,GG=(typeof phase!=='undefined'&&phase==='battle'&&typeof B!=='undefined'&&B&&B.G)||G;
  const eF=s===0?C.P-C.OWN:C.OWN-1,eB=s===0?C.P-1:0,eLo=s===0?C.P-C.OWN:0,eHi=s===0?C.P-1:C.OWN-1,aLo=s===0?0:C.P-C.OWN,aHi=s===0?C.OWN-1:C.P-1;
  let t=null,bd=99;each(GG,(v,l2,p2)=>{if(v.s===s||!isMon(v.k)||v.hp<=0)return;const d=Math.max(Math.abs(l2-l),Math.abs(p2-p));if(d<bd){bd=d;t=[l2,p2]}});if(!t)t=[l,eF];
  const out=[];const add=(a,b)=>{if(a>=0&&a<C.L&&b>=0&&b<C.P)out.push([a,b])};const cols=(lo,hi,f)=>{for(let b=lo;b<=hi;b++)f(b)};
  if(/^自分/.test(tx)){add(l,p);return out}
  if(/全員/.test(tx)){if(/敵全員/.test(tx))for(let a=0;a<C.L;a++)cols(eLo,eHi,b=>add(a,b));if(/味方全員/.test(tx))for(let a=0;a<C.L;a++)cols(aLo,aHi,b=>add(a,b));return out}
  if(/横一列の一番後ろ/.test(tx)){let bb=null;each(GG,(v,l2,p2)=>{if(v.s===s||!isMon(v.k)||v.hp<=0||l2!==l)return;if(bb==null||(s===0?p2>bb:p2<bb))bb=p2});add(l,bb==null?eB:bb);return out}
  if(/一番奥/.test(tx)){add(t[0],eB);return out}
  if(/横一列の味方/.test(tx)){cols(aLo,aHi,b=>add(l,b));return out}
  if(/横一列の敵/.test(tx)){cols(eLo,eHi,b=>add(l,b));return out}
  if(/縦一列/.test(tx)){for(let a=0;a<C.L;a++)add(a,t[1]);return out}
  if(/3×3/.test(tx)){for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)add(t[0]+a,t[1]+b);return out}
  if(/十字/.test(tx)){add(t[0],t[1]);add(t[0]-1,t[1]);add(t[0]+1,t[1]);add(t[0],t[1]-1);add(t[0],t[1]+1);return out}
  add(t[0],t[1]);return out}catch(e){return []}}
function apply(key,l,p,r,u){if(key===last)return;last=key;for(const e of document.querySelectorAll('#field .cell[data-rg71],#field .cell[data-sk74]')){e.removeAttribute('data-rg71');e.removeAttribute('data-sk74')}if(l==null)return;
 if(u)for(const [a,b] of area74(u,l,p)){const e=document.getElementById(`c${a}_${b}`);if(e)e.setAttribute('data-sk74','1')}if(!(r>=1&&r<50))return;
 for(let a=0;a<C.L;a++)for(let b=0;b<C.P;b++){const d=Math.max(Math.abs(a-l),Math.abs(b-p));if(d>r)continue;const e=document.getElementById(`c${a}_${b}`);if(e)e.setAttribute('data-rg71',d===0?'c':'1')}}
function unitAt(){try{const GG=(typeof phase!=='undefined'&&phase==='battle'&&typeof B!=='undefined'&&B&&B.G)||G;
  if(typeof gdrag!=='undefined'&&gdrag&&gdrag.u&&isMon(gdrag.u.k)){const c=cellAt(px,py)||gdrag.a;return {u:gdrag.u,l:c[0],p:c[1]}}
  if(typeof drag!=='undefined'&&drag&&drag.it&&drag.it.src==='bench'&&drag.moved){const u=G.tft&&G.tft.bench[0][drag.it.i];const c=cellAt(px,py);if(u&&c&&isMon(u.k))return {u,l:c[0],p:c[1]}}
  const pe=tgt&&tgt.closest&&tgt.closest('#pcs .pc');if(pe){const f=findU(GG,+pe.dataset.id);if(f&&isMon(f.u.k))return {u:f.u,l:f.l,p:f.p}}}catch(e){}return null}
function tick(){raf=0;try{if(window.RG71OFF)return apply('',null);const x=unitAt();if(!x)return apply('',null);const r=rg9(x.u);apply(x.u.id+':'+x.l+':'+x.p+':'+r,x.l,x.p,r,x.u)}catch(e){}}
addEventListener('pointermove',e=>{px=e.clientX;py=e.clientY;tgt=e.target;if(!raf)raf=requestAnimationFrame(tick)},{passive:true,capture:true});
addEventListener('pointerup',()=>{setTimeout(()=>{tgt=document.elementFromPoint(px,py);tick()},30)},{passive:true,capture:true});
// 戦闘中は子が歩くので、乗せたままでも位置を追う
setInterval(()=>{if(last&&!raf)raf=requestAnimationFrame(tick)},250);
})();
