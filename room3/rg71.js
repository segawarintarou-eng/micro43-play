// (71) 友だち対戦の感想「射程の表示」：ユニットに乗せる・つかんで動かす時に、届くマス（射程）を金色で塗る。
// 前からある射程の円（#rng）は今の盤の座標とずれて画面の外に出ていた。マスの距離は戦闘と同じ dd9（縦横斜めの大きい方）、射程は rg9。アサシン（跳びこむ）は塗らない。鍵 RG71OFF
(function r71(){if(window.RG71OFF)return;if(typeof rg9!=='function'||typeof cellAt!=='function'||!document.getElementById('field')){setTimeout(r71,300);return}if(window.__rg71)return;window.__rg71=1;
const st=document.createElement('style');st.textContent=`
html body #field#field#field .cell.cell.cell[data-rg71]{box-shadow:inset 0 0 0 999px #ffd16638,inset 0 0 0 2px #ffd166c0!important;background-color:#ffd16622!important}
html body #field#field#field .cell.cell.cell[data-rg71="c"]{box-shadow:inset 0 0 0 999px #ffd16655,inset 0 0 0 3px #ffd166!important}
`;document.head.appendChild(st);
let last='',raf=0,px=0,py=0,tgt=null;
function apply(key,l,p,r){if(key===last)return;last=key;for(const e of document.querySelectorAll('#field .cell[data-rg71]'))e.removeAttribute('data-rg71');if(l==null)return;
 for(let a=0;a<C.L;a++)for(let b=0;b<C.P;b++){const d=Math.max(Math.abs(a-l),Math.abs(b-p));if(d>r)continue;const e=document.getElementById(`c${a}_${b}`);if(e)e.setAttribute('data-rg71',d===0?'c':'1')}}
function unitAt(){try{const GG=(typeof phase!=='undefined'&&phase==='battle'&&typeof B!=='undefined'&&B&&B.G)||G;
  if(typeof gdrag!=='undefined'&&gdrag&&gdrag.u&&isMon(gdrag.u.k)){const c=cellAt(px,py)||gdrag.a;return {u:gdrag.u,l:c[0],p:c[1]}}
  if(typeof drag!=='undefined'&&drag&&drag.it&&drag.it.src==='bench'&&drag.moved){const u=G.tft&&G.tft.bench[0][drag.it.i];const c=cellAt(px,py);if(u&&c&&isMon(u.k))return {u,l:c[0],p:c[1]}}
  const pe=tgt&&tgt.closest&&tgt.closest('#pcs .pc');if(pe){const f=findU(GG,+pe.dataset.id);if(f&&isMon(f.u.k))return {u:f.u,l:f.l,p:f.p}}}catch(e){}return null}
function tick(){raf=0;try{if(window.RG71OFF)return apply('',null);const x=unitAt();if(!x)return apply('',null);const r=rg9(x.u);if(!(r>=1&&r<50))return apply('',null);apply(x.u.id+':'+x.l+':'+x.p+':'+r,x.l,x.p,r)}catch(e){}}
addEventListener('pointermove',e=>{px=e.clientX;py=e.clientY;tgt=e.target;if(!raf)raf=requestAnimationFrame(tick)},{passive:true,capture:true});
addEventListener('pointerup',()=>{setTimeout(()=>{tgt=document.elementFromPoint(px,py);tick()},30)},{passive:true,capture:true});
// 戦闘中は子が歩くので、乗せたままでも位置を追う
setInterval(()=>{if(last&&!raf)raf=requestAnimationFrame(tick)},250);
})();
