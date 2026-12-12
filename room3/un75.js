/* 75 アイテムの外す・分ける（準備中だけ。対人は同じ手を相手側でもやり直す）。鍵 UN75OFF */
(function(){if(window.UN75OFF)return;
function unit75(G,s,m){return m.b!=null?(G.tft.bench[s]||[])[m.b]:(G.cell[m.l]&&G.cell[m.l][m.p])}
function do75(G,s,m){if(!G||!G.tft)return false;const u=unit75(G,s,m);if(!u||u.s!==s||!isMon(u.k)||!u.v7it)return false;const id=u.v7it[m.i];if(!id)return false;
  const inv=inv7(G)[s];if(m.sp){if(!IF7[id])return false;const ab=id.split('+');if(ab.length!==2||!IC7[ab[0]]||!IC7[ab[1]])return false;u.v7it.splice(m.i,1);inv.push(ab[0],ab[1])}
  else{u.v7it.splice(m.i,1);inv.push(id)}return true}
const _pl=place;place=function(G,s,m,live,...a){if(C.TFT&&m&&m.tft==='un75'){if(live)return false;return do75(G,s,m)}return _pl(G,s,m,live,...a)};
const nm=id=>{const f=itInfo7(id);return f?f.n:id};
const _op=openPop;openPop=function(u,pe,...a){const r=_op(u,pe,...a);try{
  if(!C.TFT||phase!=='plan'||!popEl||!u||u.s!==0||!isMon(u.k)||!u.v7it||!u.v7it.length)return r;
  const f=findU(G,u.id);let loc=null;if(f)loc={l:f.l,p:f.p};else{const bi=G.tft.bench[0].indexOf(u);if(bi>=0)loc={b:bi}}if(!loc)return r;
  const d=document.createElement('div');d.className='un75';
  d.innerHTML='<div class="h">持ち物</div>'+u.v7it.map((id,i)=>{const f=itInfo7(id);if(!f)return'';return `<div class="r"><span class="n"><i data-it="${id}" title="${f.n}：${f.tx}"><img class="gi22 it" alt="${f.ic}" src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7"></i>${f.n}</span><button data-u75="${i}" title="道具箱へ戻す">外す</button>${IF7[id]?`<button data-u75="${i}" data-sp="1" title="部品2つに戻して道具箱へ">分ける</button>`:''}</div>`}).join('');
  d.addEventListener('click',e=>{const b=e.target.closest('button[data-u75]');if(!b)return;e.stopPropagation();e.preventDefault();
    const m=Object.assign({tft:'un75',i:+b.dataset.u75},loc);if(b.dataset.sp)m.sp=1;const id=u.v7it[m.i];closePop();
    if(doPlace(m,true)){try{addLog('y',(m.sp?'分けた：':'外した：')+nm(id))}catch(x){}try{sfx('coin')}catch(x){}}
    try{tSig='';renderAll(true)}catch(x){}},true);
  const sb=popEl.querySelector('[data-a="sell"]');if(sb&&sb.nextSibling)popEl.insertBefore(d,sb.nextSibling);else popEl.appendChild(d);
  }catch(e){console.error(e)}return r};
const st=document.createElement('style');st.textContent=`
.pop .un75{flex-basis:100%;width:100%;margin:4px 0 2px;padding:4px 6px;border-top:1px solid #ffffff22;display:flex;flex-wrap:wrap;gap:4px 10px;align-items:center}
.pop .un75 .h{font-size:16px;color:#ffd166;margin-right:4px}
.pop .un75 .r{display:flex;align-items:center;gap:4px}
.pop .un75 .n{font-size:16px;color:#fff;white-space:nowrap;display:flex;align-items:center;gap:4px}
.pop .un75 .n i{font-style:normal;font-size:20px;width:26px;height:26px;display:inline-flex;align-items:center;justify-content:center}
.pop .un75 .n i img{width:26px!important;height:26px!important;image-rendering:pixelated}
.pop .un75 button{font-size:16px!important;padding:2px 10px!important;min-height:0!important;line-height:1.4!important}
`;document.head.appendChild(st);
})();
