// (72)(80)(81) 友だち対戦の感想：「3すくみで何が強いのかどっかに表示ほしい、けせてもいい」「序盤・中盤・終盤に強いシナジーの例」「合体技の仕組み、何個までOKなのか分からなかった」
// → 開けて閉じられる「早見表」1枚にまとめる。開き方：メニュー（≡）の「早見表」、左の「合体」の欄を押す。✕・Esc・窓の外で閉じる。遊び方は変えない。鍵 GD80OFF
// 中身の数字：3すくみ＝版22 の決まり（MU22）、合体技＝CB24（2秒以内・1戦2回・同じ組は1回）と cbFx17、強い組み合わせ＝comp_guide_1213 を V18v3 で測り直した結果（各40戦）
(function g80(){if(window.GD80OFF)return;if(typeof SYN==='undefined'||!document.body){setTimeout(g80,300);return}if(window.__gd80)return;window.__gd80=1;
const st=document.createElement('style');st.textContent=`
#gd80{position:fixed;inset:0;z-index:9000;display:none;align-items:center;justify-content:center;background:#0008}
#gd80.on{display:flex}
#gd80>.w{position:relative;width:min(560px,94vw);max-height:92vh;overflow:auto;box-sizing:border-box;background:#141b2b;border:1px solid #33415c;border-radius:12px;padding:14px 16px 12px;color:#e6ecf7;font:500 16px/1.45 'M PLUS 1p',system-ui,sans-serif;box-shadow:0 10px 40px #000a}
#gd80 h4{margin:0 34px 6px 0;font-size:20px;font-weight:900;color:#ffd166}
#gd80 .x{position:absolute;right:8px;top:8px;width:34px;height:34px;border-radius:8px;border:1px solid #44557a;background:#1d2a44;color:#fff;font-size:18px;cursor:pointer}
#gd80 nav{display:flex;gap:6px;margin:0 0 8px}
#gd80 nav button{flex:1;padding:6px 4px;border-radius:8px;border:1px solid #3a4a6a;background:#1b2436;color:#cfd8ea;font:800 16px/1.2 'M PLUS 1p',system-ui,sans-serif;cursor:pointer}
#gd80 nav button.on{background:#ffd166;color:#2b1a00;border-color:#ffd166}
#gd80 section{display:none}#gd80 section.on{display:block}
#gd80 p{margin:4px 0}
#gd80 .r{display:flex;gap:8px;align-items:baseline;margin:5px 0}
#gd80 .r>b{flex:none;min-width:4.6em;color:#9fdcff;font-weight:900}
#gd80 .r>span{min-width:0}
#gd80 .tri{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:4px 6px;margin:4px 0 8px;font-weight:900;font-size:17px}
#gd80 .tri em{font-style:normal;padding:2px 8px;border-radius:8px;background:#22304c}
#gd80 .tri i{font-style:normal;color:#ffd166}
#gd80 .dim{color:#9aa7bf;font-size:15px}
#gd80 .ng{color:#ff9aa6}
#gd80 .cb{display:grid;grid-template-columns:auto 1fr;gap:2px 10px;margin:6px 0}
#gd80 .cb b{white-space:nowrap}
html body #ord11{cursor:pointer}
#gd80el b{white-space:nowrap}#gd80el .nw{white-space:nowrap}
#gd80cn{margin:6px 0;padding:4px 8px;border-radius:8px;background:#22304c;font-weight:800}
#tri72{position:relative;margin:4px 0;padding:4px 6px 4px 8px;border-radius:8px;background:#141b2bee;border:1px solid #33415c;color:#e6ecf7;font:800 16px/1.3 'M PLUS 1p',system-ui,sans-serif;cursor:pointer;box-sizing:border-box}
#tri72.fx72{position:fixed;z-index:40;margin:0;padding-top:2px;padding-bottom:2px}#tri72.fx72 .h{min-height:0;line-height:20px}#tri72.fx72 .t{line-height:20px}#tri72.fx72 .x{width:22px;height:22px;line-height:20px;font-size:14px;top:2px}
#tri72 .h{color:#ffd166;font-size:14px;display:block;min-height:26px;line-height:26px;padding-right:30px;white-space:nowrap}
#tri72 .t{white-space:nowrap;display:block}
#tri72 i{font-style:normal;color:#ffd166}
#tri72 .x{position:absolute;right:3px;top:3px;width:26px;height:26px;border:1px solid #44557a;border-radius:7px;background:#1d2a44;color:#fff;font-size:15px;line-height:24px;padding:0;cursor:pointer}
@media (orientation:landscape) and (max-height:520px){#tri72{font-size:13px;line-height:18px;padding:1px 24px 1px 6px;margin:0;white-space:nowrap}#tri72 .h{display:inline;font-size:13px;margin-right:6px}#tri72 .t{display:inline}#tri72 .h{min-height:0;line-height:18px;padding-right:0}#tri72 .x{width:22px;height:22px;line-height:20px;font-size:14px;right:1px;top:50%;translate:0 -50%}#tri72 .x{width:18px;height:18px;line-height:18px;font-size:11px}}
@media (orientation:landscape) and (max-height:520px){#gd80>.w{font-size:14px;padding:10px 12px;max-height:96vh}#gd80 h4{font-size:17px;margin-bottom:4px}#gd80 nav button{font-size:14px;padding:4px}#gd80 .tri{font-size:15px}#gd80 .dim{font-size:13px}}
`;document.head.appendChild(st);
const sy=n=>{try{const S=SYN[n];const nm=typeof synNm7==='function'?synNm7(n):n;return S?`<b style="color:${S.c}">${S.ic||''}${nm}</b>`:n}catch(e){return n}};
const d=document.createElement('div');d.id='gd80';
d.innerHTML=`<div class="w"><button class="x" title="閉じる">✕</button><h4>早見表</h4>
<nav><button data-t="a" class="on">3すくみ</button><button data-t="b">強い組み合わせ</button><button data-t="c">合体技</button></nav>
<section data-t="a" class="on">
 <div class="tri"><em>🛡前衛</em><i>→</i><em>🗡アサシン</em><i>→</i><em>🦘跳躍・🏹遠距離</em><i>→</i><em>🛡前衛</em></div>
 <p class="dim">矢印の先に強い（前衛＝タンク・ファイター）</p>
 <div class="r"><b>前衛</b><span>アサシンを受け止める</span></div>
 <div class="r"><b>アサシン</b><span>跳躍・遠距離（後ろの子）を倒す</span></div>
 <div class="r"><b>跳躍・遠距離</b><span>前衛を越えて・遠くから倒す</span></div>
 <p class="dim">ユニットの札の上の「強い」「弱い」が、その子の相手。</p>
 <div class="r"><b>属性</b><span id="gd80el"></span></div>
</section>
<section data-t="b">
 <p class="dim">同じタイプのシナジーを数でそろえるほど強い（目安）。</p>
 <div class="r"><b>序盤</b><span>3〜4体。安い子で同じタイプを2体。${sy('戦士')}2・${sy('覇王')}2・${sy('水')}2（例：バブーム＋ヒエノコ）</span></div>
 <div class="r"><b>中盤</b><span>5〜6体。同じタイプを4体：${sy('猛獣')}・${sy('火')}・${sy('水')}</span></div>
 <div class="r"><b>終盤</b><span>7体〜。同じタイプを6体：${sy('猛獣')}・${sy('覇王')}・${sy('雷')}</span></div>
 <p class="ng">${sy('タンク')}や${sy('支援')}だけで固めると負ける（役のシナジーは添えるだけ）。</p>
 <p class="dim">シナジーに乗せると、その仲間の一覧が出る。</p>
</section>
<section data-t="c">
 <p>味方の別の2体が<b>2秒以内</b>に続けて技を撃ち、属性が次の順なら、2つ目が<b>合体技</b>になる。</p>
 <div class="tri"><em>🌿</em><i>→</i><em>🔥</em><i>→</i><em>⛰️</em><i>→</i><em>⚡</em><i>→</i><em>💧</em><i>→</i><em>🌿</em><span style="width:12px"></span><em>☀️</em><i>⇄</i><em>🌙</em></div>
 <div class="r"><b>何回まで</b><span>1戦で<b>2回</b>まで（同じ合体技は1回）</span></div>
 <div class="r"><b>どこに</b><span>2つ目の子がいる側（盤の上半分か下半分）に効く</span></div>
 <div class="cb"><b>🔥火の海</b><span>敵を燃やす</span><b>⛰️溶岩の壁</b><span>味方に盾</span><b>⚡大地の雷</b><span>敵を止める</span><b>💧雷雨</b><span>味方を回復</span><b>🌿恵みの雨</b><span>味方の攻撃アップ</span><b>☀️🌙日食</b><span>敵にダメージ</span></div>
 <p id="gd80cn"></p>
 <p class="dim">左の「合体」の欄に、今の盤で出せる組が出る。</p>
</section></div>`;
document.body.appendChild(d);
const tab=t=>{for(const e of d.querySelectorAll('nav button,section'))e.classList.toggle('on',e.dataset.t===t)};
d.querySelectorAll('nav button').forEach(b=>b.onclick=ev=>{ev.stopPropagation();tab(b.dataset.t)});
const close=()=>d.classList.remove('on');
window.gd80open=t=>{try{const el=document.getElementById('gd80el');if(el&&!el.dataset.ok){let h='';try{const R=EL24.ring;h=R.map(x=>sy(x)).join(' <i style="font-style:normal;color:#ffd166">›</i> ')+' <i style="font-style:normal;color:#ffd166">›</i> '+sy(R[0])+'　<span class="nw">'+sy('光')+' ⇄ '+sy('闇')+'</span>'}catch(e){}el.innerHTML=h?h+'<br><span class="dim">矢印の先に強い</span>':'';el.dataset.ok=1}}catch(e){}tab(t||'a');d.classList.add('on')};
d.querySelector('.x').onclick=close;d.addEventListener('click',e=>{if(e.target===d)close()});addEventListener('keydown',e=>{if(e.key==='Escape'&&d.classList.contains('on')){close();e.stopPropagation()}},true);
// (81) 今の溜まり：この戦闘で出た回数（各側2回まで）と、2秒の待ち
const now81=()=>{try{const bat=typeof phase!=='undefined'&&phase==='battle'&&typeof B!=='undefined'&&B&&B.G&&!B.done;if(!bat)return '次の戦闘：あなた 0/2回（戦闘が始まると数える）';const c=B.cbc24||[0,0];let t=`この戦闘：あなた ${c[0]}/2回・相手 ${c[1]}/2回`;const p=B.lc24&&B.lc24[0];if(p&&c[0]<2){const r=2-(B.t-p.t);if(r>0){let e='';try{e=sy(p.el)}catch(x){e=p.el}t+=`<br>いま：${e}の技のあと ${r.toFixed(1)}秒以内に次の属性の技で合体`}}return t}catch(e){return ''}};
setInterval(()=>{try{if(d.classList.contains('on')){const e=document.getElementById('gd80cn');if(e){const h=now81();if(e.innerHTML!==h)e.innerHTML=h}}const o=document.getElementById('ord11');if(o){const t='合体技：味方2体が2秒以内に続けて技を撃つと出る\n1戦2回まで（同じ合体技は1回）\n'+now81().replace(/<br>/g,'\n').replace(/<[^>]+>/g,'')+'\n押すと説明';if(o.title!==t)o.title=t}}catch(e){}},300);
// (72) 準備中は左の欄に小さな3すくみの図。✕で閉じると次からも閉じたまま（メニューの「早見表」でいつでも見られる）
const K72='tri72off';const off72=()=>{try{return localStorage.getItem(K72)==='1'}catch(e){return false}};
setInterval(()=>{try{let t=document.getElementById('tri72');const show=!off72()&&typeof phase!=='undefined'&&phase==='plan'&&typeof G!=='undefined'&&G&&G.tft;const o=document.getElementById('ord11');
  if(!t&&show&&o&&o.parentNode){t=document.createElement('div');t.id='tri72';t.title='押すと早見表';t.innerHTML='<span class="h">3すくみ　→の先に強い</span><span class="t">前衛<i>→</i>刺客<i>→</i>後ろ<i>→</i>前衛</span><button class="x" title="閉じる（次も閉じたまま）">✕</button>';
    t.addEventListener('click',e=>{e.stopPropagation();if(e.target.closest('.x')){try{localStorage.setItem(K72,'1')}catch(x){}t.remove();return}gd80open('a')});}
  const mob=innerHeight<=520&&innerWidth>innerHeight;
  if(t&&mob){/* スマホ横：右の欄に入れると下の札を押し下げるので、盤のすぐ下の空きに1行で出す */if(t.parentNode!==document.body)document.body.appendChild(t);const f=document.getElementById('field');t.style.display=show&&f?'':'none';if(show&&f){const r=f.getBoundingClientRect();t.classList.add('fx72');t.style.width='';t.style.left=Math.round(r.left)+'px';t.style.top=Math.round(r.bottom+3)+'px'}return}
  if(t){if(show&&o&&o.parentNode&&t.previousSibling!==o)o.after(t);t.style.display=show&&o&&o.style.display!=='none'?'':'none';
  /* 左の欄が切れていて図が見えない時（1366 など）は、欄のすぐ下に出す */
  if(t.style.display!=='none'){const fx=t.classList.contains('fx72');if(fx){t.classList.remove('fx72');t.style.left=t.style.top=t.style.width=''}let pa=t.parentElement;while(pa&&getComputedStyle(pa).overflow==='visible')pa=pa.parentElement;
   if(pa){const r=t.getBoundingClientRect(),pr=pa.getBoundingClientRect();if(r.bottom>pr.bottom+1){t.classList.add('fx72');t.style.left=Math.round(pr.left)+'px';t.style.width=Math.round(pr.width)+'px';let top=Math.round(pr.bottom+4);t.style.top=top+'px';const h=t.getBoundingClientRect().height;const sp=document.getElementById('tshopp');const st=sp&&sp.getClientRects().length?sp.getBoundingClientRect().top:innerHeight;if(top+h>st-5)top=Math.round(st-5-h);t.style.top=top+'px'}}}}}catch(e){}},400);
// メニューに「早見表」
setInterval(()=>{try{const m=document.getElementById('mp213');if(m&&!m.querySelector('.gd80b')){const b=document.createElement('button');b.className='b213 gd80b';b.textContent='早見表';b.onclick=ev=>{ev.stopPropagation();try{m.classList.remove('on')}catch(e){}gd80open('a')};m.insertBefore(b,m.firstChild)}}catch(e){}},500);
// 左の「合体」の欄を押すと合体技の説明
document.addEventListener('click',e=>{try{const o=e.target.closest&&e.target.closest('#ord11');if(o&&!d.classList.contains('on'))gd80open('c')}catch(x){}},true);
})();
