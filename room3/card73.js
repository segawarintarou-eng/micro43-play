// (73) 友だち対戦の感想「スキルのできること・パッシブがどれか、説明が長すぎて分かりにくい」
// → 性能カードの「固有・技・後ろ横に置くと・★得意」を、見出し「スキル」「パッシブ」に分けて1つ1行に並べ直す。中身の数字・言葉は変えない。鍵 C73OFF
(function c73(){if(typeof tAbil!=='function'){setTimeout(c73,300);return}if(tAbil._c73)return;const _t=tAbil;
const st=document.createElement('style');st.textContent=`
html body .tac .s73{display:block!important;width:100%!important;box-sizing:border-box!important;flex:none!important;grid-column:1/-1!important;align-self:stretch!important;margin:6px 0 2px!important;padding:0!important;background:none!important;border:0!important;position:static!important}
html body .tac .s73>.h73{width:auto!important}
html body .tac .s73>.h73{text-align:left!important;display:block;margin:0 0 2px!important;font-size:14px!important;font-weight:800!important;letter-spacing:.08em;color:#9fb0cc!important;border-bottom:1px solid #ffffff22;padding-bottom:1px}
html body .tac .s73.k73>.h73{color:#ffd166!important}
html body .tac .s73>p{text-align:left!important;margin:2px 0!important;font-size:16px!important;line-height:1.35!important;display:flex!important;gap:6px;align-items:baseline;width:auto!important}
html body .tac .s73>p>b{flex:none;white-space:nowrap;font-weight:800}
html body .tac .s73.k73>p>b{color:#ffd166}
html body .tac .s73.p73>p>b{color:#8fe3c0}
html body .tac .s73>p>x-t{min-width:0;flex:1;display:block;position:static;background:none}
html body .tac .s73>p>x-t small{color:#aab6cc;font-size:14px}
`;document.head.appendChild(st);
const txt=(p,b)=>{const c=p.cloneNode(true);const bb=c.querySelector(':scope>b');if(bb)bb.remove();return c.innerHTML.trim()};
tAbil=function(){let h=_t.apply(this,arguments);try{if(window.C73OFF||!h)return h;const d=document.createElement('div');d.innerHTML=h;const r=d.firstElementChild;if(!r||!r.classList.contains('tac'))return h;
 const P=[...r.children].filter(e=>e.tagName==='P');const by=c=>P.find(e=>e.querySelector(':scope>b.'+c));
 const rp=by('rp'),rk=by('rk'),rs=by('rs');const sp=r.querySelector('.u22l.sp22l');
 if(!rk&&!rp)return h;
 const sk=document.createElement('div');sk.className='s73 k73';sk.innerHTML='<div class="h73">スキル</div>';
 if(rk){const m=(rk.querySelector(':scope>b').textContent||'').match(/^\s*(\S+)\s*技「(.+)」\s*$/);const nm=m?`${m[1]} ${m[2]}`:rk.querySelector(':scope>b').textContent;sk.insertAdjacentHTML('beforeend',`<p><b>${nm}</b><x-t>${txt(rk)}</x-t></p>`)}
 const ps=document.createElement('div');ps.className='s73 p73';ps.innerHTML='<div class="h73">パッシブ</div>';
 if(rp){const m=(rp.querySelector(':scope>b').textContent||'').match(/「(.+)」/);ps.insertAdjacentHTML('beforeend',`<p><b>${m?m[1]:'固有'}</b><x-t>${txt(rp)}</x-t></p>`)}
 if(sp){let t=txt(sp).replace(/\s*後ろに置くと、[\s\S]*$/,'');const also=/後ろに置くと、/.test(sp.innerHTML);ps.insertAdjacentHTML('beforeend',`<p><b>★得意</b><x-t>${t}${also?' <small>（後ろに置くと前の味方も）</small>':''}</x-t></p>`);sp.remove()}
 if(rs){ps.insertAdjacentHTML('beforeend',`<p><b>後ろ・横に置く</b><x-t>${txt(rs)}</x-t></p>`)}
 const at=rk||rp;at.before(sk);sk.after(ps);for(const e of [rp,rk,rs])if(e)e.remove();
 return d.innerHTML}catch(e){return h}};tAbil._c73=1;for(const k in _t)try{tAbil[k]=_t[k]}catch(e){}})();
