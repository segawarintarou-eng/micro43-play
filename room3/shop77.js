// (77) 友だち対戦の感想「自分がほしいやつも自分が欲しいで表示欲しいかも」
// → 店の札に、相手の「相手狙い」と対になる印。自分があと1体で★が上がるユニットは金色の「自分が欲しい」、1体持っているだけなら小さく「持ち1」。数は own7（盤＋控え、★2は3体ぶん）。鍵 SHOP77OFF
(function s77(){if(typeof tRender!=='function'||typeof own7!=='function'){setTimeout(s77,300);return}if(tRender._s77)return;
const st=document.createElement('style');st.textContent=`
html body #tshop .tsc>.me77{position:absolute;left:auto;right:38px;top:auto;bottom:7px;z-index:6;font:900 15px/18px 'M PLUS 1p',system-ui,sans-serif;padding:0 6px;border-radius:6px;white-space:nowrap;pointer-events:none}
html body #tshop .tsc>.me77.w{color:#2b1a00;background:#ffd166;box-shadow:0 0 8px #ffd166aa}
html body #tshop .tsc>.me77.h{color:#cfe0ff;background:#1d2a44;border:1px solid #4a6aa0;line-height:16px;font-size:14px}
@media (orientation:landscape) and (max-height:520px){html body #tshop .tsc>.me77{left:auto;right:0;top:0;bottom:auto;translate:none;text-align:center;font-size:0;line-height:17px;height:17px;padding:0 3px;border-radius:0 6px 0 6px;box-shadow:none}html body #tshop .tsc>.me77::before{font-size:11px;letter-spacing:-.5px}html body #tshop .tsc>.me77.w::before{content:'自分狙い'}html body #tshop .tsc>.me77.h{font-size:0}html body #tshop .tsc>.me77.h::before{content:'持ち1';font-size:11px}}
`;document.head.appendChild(st);
function put(){try{if(window.SHOP77OFF||!G||!G.tft)return;for(const c of document.querySelectorAll('#tshop .tsc[data-k]')){const k=c.dataset.k;const o=own7(G,0,k)%3;const want=o===2?'w':o===1?'h':'';let m=c.querySelector(':scope>.me77');
 if(!want){if(m)m.remove();continue}if(!m){m=document.createElement('span');c.appendChild(m)}const cls='me77 '+want;if(m.className!==cls){m.className=cls;m.textContent=want==='w'?'自分が欲しい':'持ち1';m.title=want==='w'?'買うと★が上がる':'1体持っている'}}}catch(e){}}
const _tr=tRender;tRender=function(...a){const r=_tr.apply(this,a);put();return r};tRender._s77=1;setInterval(put,400)})();
