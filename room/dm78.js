// (78) 友だち対戦の感想「ユニットごとのダメージ量ほしい、タンク量」「回復量、シールド量」
// → いまの「ダメージ」の表（与ダメの順）に、切り替えの札「与ダメ・受けた・回復・盾」を足す。表は今までどおり開け閉めできる。
// 数え方：受けた＝今の st.taken。回復・盾は、技を撃った子（tCast の間）と、となりへ配る固有（adj7 の間）の子に、味方の HP・盾の増えた分を付ける。
// ほかの回復・盾（シナジー・増援・合体技など）は側ごとの「そのほか」。戦闘の中身は読むだけで変えない（対人の同期に触らない）。鍵 DM78OFF
(function d78(){if(window.DM78OFF)return;if(typeof tCast!=='function'||typeof tSummary!=='function'||typeof tDmgHTML!=='function'||typeof stepTurn!=='function'||typeof adj7!=='function'){setTimeout(d78,300);return}if(window.__dm78)return;window.__dm78=1;
window.DM78='d';
const ST=B=>{const st=(typeof tSt==='function')?tSt(B):B.st;if(!st)return null;if(!st.h78){st.h78={};st.s78={};st.hr78=[0,0];st.sr78=[0,0];st.hg78=[0,0];st.sg78=[0,0]}return st};
const snap=(G,s)=>{const m=new Map();each(G,u=>{if(isMon(u.k)&&(s==null||u.s===s))m.set(u,[u.hp,u.sh||0])});return m};
function credit(B,actor,before){try{const st=ST(B);if(!st)return;let h=0,sh=0;for(const [u,[hp,s0]] of before){if(u.s!==actor.s)continue;const dh=u.hp-hp,ds=(u.sh||0)-s0;if(dh>0)h+=dh;if(ds>0)sh+=ds}
  if(h>0){st.h78[actor.id]=(st.h78[actor.id]||0)+h;st.hg78[actor.s]+=h}if(sh>0){st.s78[actor.id]=(st.s78[actor.id]||0)+sh;st.sg78[actor.s]+=sh}if(h>0||sh>0)tReg(st,actor)}catch(e){}}
let depth=0;
const _tc=tCast;tCast=function(B,f){if(!B||!B.G||!f||!f.u||depth)return _tc.apply(this,arguments);const b=snap(B.G,f.u.s);depth++;try{return _tc.apply(this,arguments)}finally{depth--;credit(B,f.u,b)}};
const _ad=adj7;adj7=function(G,u,l,p,fn){const B_=(typeof B!=='undefined')?B:null;if(depth||!B_||B_.G!==G||!u||!isMon(u.k))return _ad.apply(this,arguments);const b=snap(G,u.s);depth++;try{return _ad.apply(this,arguments)}finally{depth--;credit(B_,u,b)}};
// 側ごとの合計（受け取った量）：1手ごとの増えた分
const _sp=stepTurn;stepTurn=function(B,dt){if(!B||!B.G||B.done)return _sp.apply(this,arguments);const b=snap(B.G,null);const r=_sp.apply(this,arguments);try{const st=ST(B);/*戦闘の終わりの手（勝って残った子の HP の戻り）は数えない*/if(st&&!B.done)for(const [u,[hp,s0]] of b){const dh=u.hp-hp,ds=(u.sh||0)-s0;if(dh>0&&hp>0)st.hr78[u.s]+=dh;if(ds>0)st.sr78[u.s]+=ds}}catch(e){}return r};
const _su=tSummary;tSummary=function(B,G){const R=_su.apply(this,arguments);try{const st=B&&B.st;if(R&&st&&st.h78){for(const s of [0,1])for(const x of R.S[s]){x.h78=st.h78[x.id]||0;x.s78=st.s78[x.id]||0}
  R.o78={h:[0,1].map(s=>Math.max(0,st.hr78[s]-st.hg78[s])),s:[0,1].map(s=>Math.max(0,st.sr78[s]-st.sg78[s]))};
  // まだ記録にない子（与ダメ0で回復だけ）も出す
  for(const id in st.h78)if(!R.S.some(a=>a.some(x=>String(x.id)===id))&&st.u[id]){const u=st.u[id];R.S[u.s].push({id:+id,...u,d:0,kills:0,taken:0,h78:st.h78[id]||0,s78:st.s78[id]||0})}
  for(const id in st.s78)if(!R.S.some(a=>a.some(x=>String(x.id)===id))&&st.u[id]){const u=st.u[id];R.S[u.s].push({id:+id,...u,d:0,kills:0,taken:0,h78:0,s78:st.s78[id]||0})}}}catch(e){}return R};
// 札を切り替えても表の大きさが変わらないように、そのラウンドで一番大きかった幅・高さを下限にする
function lock78(){try{const el=document.getElementById('tdmg');if(!el)return;const k=(typeof G!=='undefined'&&G)?G.turn:0;if(el._k78!==k){el._k78=k;el._w78=0;el._h78=0;el.style.minWidth='';el.style.minHeight=''}
  const r=el.getBoundingClientRect();if(!r.width)return;const cs=getComputedStyle(el);const px=v=>parseFloat(v)||0;const cb=cs.boxSizing!=='border-box';const ew=cb?px(cs.paddingLeft)+px(cs.paddingRight)+px(cs.borderLeftWidth)+px(cs.borderRightWidth):0,eh=cb?px(cs.paddingTop)+px(cs.paddingBottom)+px(cs.borderTopWidth)+px(cs.borderBottomWidth):0;el._w78=Math.max(el._w78||0,Math.floor(r.width-ew));el._h78=Math.max(el._h78||0,Math.floor(r.height-eh));el.style.minWidth=el._w78+'px';el.style.minHeight=el._h78+'px'}catch(e){}}
// スマホ横：表を開いている間は「ラウンドNの結果」の帯（表の頭に同じ中身がある）を隠し、上の「ごほうび」の帯の下から表を始める
setInterval(()=>{try{const el=document.getElementById('tdmg');if(!el)return;const mob=innerHeight<=520&&innerWidth>innerHeight;const on=mob&&document.body.classList.contains('tdmgopen')&&el.getClientRects().length;
  if(!on){if(el.style.top){el.style.removeProperty('top')}return}const g=document.getElementById('lt659m');let t='';if(g&&g.getClientRects().length&&getComputedStyle(g).visibility!=='hidden'&&getComputedStyle(g).display!=='none'){const b=g.getBoundingClientRect().bottom+2;const cur=el.style.getPropertyValue('top');el.style.removeProperty('top');const t0=el.getBoundingClientRect().top;if(b>t0)t=Math.ceil(b)+'px';if(cur&&cur===t){el.style.setProperty('top',t,'important');return}}if(t)el.style.setProperty('top',t,'important');else el.style.removeProperty('top')}catch(e){}},200);
const LAB={d:'与ダメ',t:'受けた',h:'回復',s:'盾'};
const _dh=tDmgHTML;tDmgHTML=function(R,live){const m=window.DM78||'d';let h;
  if(m==='d'||!R||!R.S)h=_dh.apply(this,arguments);
  else{try{const key=m==='t'?'taken':m==='h'?'h78':'s78';const R2=Object.assign({},R);R2.S=[0,1].map(s=>R.S[s].map(x=>Object.assign({},x,{d:x[key]||0,kills:0})).sort((a,b)=>b.d-a.d));R2.ult=[null,null];
    const o=m==='h'?(R.o78&&R.o78.h):m==='s'?(R.o78&&R.o78.s):null;R2.tot=[0,1].map(s=>R2.S[s].reduce((a,x)=>a+x.d,0)+(o?o[s]:0));h=_dh.call(this,R2,live);
    h=h.replace('与ダメージ（戦闘中）',LAB[m]+'（戦闘中）');
    if(o)h=h.replace(/(<div class="tcol s(\d)">[\s\S]*?)(<\/div>)(?=<div class="tcol|<\/div>$)/g,(all,a,s,c)=>o[+s]>0?a+`<div class="tr o78"><span class="nm" title="シナジー・合体技・増援などの分">その他</span><span class="n">${o[+s]}</span></div>`+c:all);
    h=h.replace(/<i>MVP<\/i>/g,'')}catch(e){h=_dh.apply(this,arguments)}}
  const tabs=`<div class="m78">${Object.keys(LAB).map(k=>`<button data-m78="${k}" class="${k===m?'on':''}">${LAB[k]}</button>`).join('')}</div>`;
  return tabs+h};
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#tdmg .m78 button');if(!b)return;e.stopPropagation();e.preventDefault();window.DM78=b.dataset.m78;lock78();try{tDmgSig='';tDmgRender(typeof phase!=='undefined'&&phase==='battle'&&B&&!B.done)}catch(x){}},true);
const st=document.createElement('style');st.textContent=`
@media (orientation:landscape) and (max-height:520px){body.tdmgopen #mures22{visibility:hidden!important}}
@media (orientation:landscape) and (max-height:520px){html body #tdmg .tr.mvp .nm>i{display:none!important}html body #tdmg .tr.mvp .nm{color:#ffd166!important}html body #tdmg .tr.mvp .fc{box-shadow:0 0 0 2px #ffd166;border-radius:6px}
html body #tdmg .tr .k{margin-left:2px}html body #tdmg .tr{grid-template-columns:22px minmax(0,1fr) 14px 36px 32px!important;gap:4px!important}html body #tdmg .tr .k{white-space:nowrap!important;overflow:hidden}html body #tdmg .tr{min-height:0!important;padding-top:0!important;padding-bottom:0!important;height:25px!important;line-height:25px!important}html body #tdmg .tr .fc{width:22px!important;height:22px!important}html body #tdmg .tr .fc .fi{width:22px!important;height:22px!important;background-size:contain!important}
html body #tdmg .m78{margin-bottom:2px}html body #tdmg .m78 button{font-size:13px!important;padding:1px 2px!important}}
html body #tdmg .m78{display:flex;gap:4px;margin:0 0 4px}
html body #tdmg .m78 button{flex:1;min-width:0;padding:3px 2px;border-radius:6px;border:1px solid #3a4a6a;background:#1b2436;color:#cfd8ea;font:800 15px/1.2 'M PLUS 1p',system-ui,sans-serif;cursor:pointer;white-space:nowrap}
html body #tdmg .m78 button.on{background:#ffd166;color:#2b1a00;border-color:#ffd166}
html body #tdmg .tr.o78{opacity:.8}html body #tdmg .tr.o78 .nm{flex:1;font-size:.85em}
@media (orientation:landscape) and (max-height:520px){html body #tdmg .m78 button{font-size:12px;padding:2px 1px}}
`;document.head.appendChild(st)})();
