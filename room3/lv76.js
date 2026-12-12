// (76) 友だち対戦の感想「levelのゲージの溜まり方が反映されてないかも、わかりにくい」
// → 左下の「Lv2 ━━」のゲージの右に「2/4」をいつも出す（::after で出す＝文字を読む他の層に混ざらない）。レベルが上がった時は、ゲージが金色で満タンまで走ってから次のレベルの溜まりに戻る。鍵 LV76OFF
(function l76(){if(window.LV76OFF)return;
const st=document.createElement('style');st.textContent=`
html body #mo213 .b>i{position:relative!important;min-width:36px}
html body #mo213 .b[data-n76]::after{content:attr(data-n76);flex:none;font-size:.78em;color:#9fdcff;white-space:nowrap;font-variant-numeric:tabular-nums}
html body #mo213 .b.lu76[data-n76]::after{color:#ffd166}
html body #mo213 .b>i.lu76::after{content:"";position:absolute;inset:0;border-radius:inherit;background:linear-gradient(90deg,#ffb400,#fff2a8);transform-origin:0 50%;animation:lu76 1.1s ease-out forwards}
@keyframes lu76{0%{transform:scaleX(var(--f76,0));opacity:1}35%{transform:scaleX(1);opacity:1}75%{transform:scaleX(1);opacity:1}100%{transform:scaleX(1);opacity:0}}
@media (orientation:landscape) and (max-height:520px){html body #mo213 .b>i{min-width:24px}html body #mo213 .b[data-n76]::after{font-size:.7em}}
`;document.head.appendChild(st);
let last=null;
function tick(){try{const xb=document.querySelector('#tlvG .xp15 b');const m=xb?xb.textContent.match(/(\d+)\s*\/\s*(\d+)/):null;const box=document.querySelector('#mo213 .b');if(!m||!box)return;
 const bar=box.querySelector(':scope>i');const t=m[1]+'/'+m[2];if(box.dataset.n76!==t)box.dataset.n76=t;
 let lv=null;try{lv=G.tft.plv[0]}catch(e){}const key=lv!=null?+lv:+m[2];
 if(last&&key>last.k&&bar){const f=Math.min(1,last.a/Math.max(1,last.d));const until=performance.now()+1100;
   const keep=()=>{const b1=document.querySelector('#mo213 .b');const b2=b1&&b1.querySelector(':scope>i');if(performance.now()<until){if(b2&&!b2.classList.contains('lu76')){b2.style.setProperty('--f76',b2===bar?f:1);b2.classList.add('lu76');b1.classList.add('lu76')}requestAnimationFrame(keep)}else{document.querySelectorAll('#mo213 .lu76').forEach(e=>e.classList.remove('lu76'))}};keep()}
 last={k:key,a:+m[1],d:+m[2]};
 // ラウンドの「+2」は数字に重ねず、ゲージの真ん中の上へ
 if(bar)for(const e of document.querySelectorAll('body>.xp81.xp614f')){if(e._l76)continue;const r=e.getBoundingClientRect(),q=bar.getBoundingClientRect();if(!r.width||!q.width)continue;e._l76=1;e.style.translate=Math.round(q.left+q.width/2-(r.left+r.width/2))+'px '+Math.round(q.top-r.bottom+2)+'px'}
 }catch(e){}}
setInterval(tick,120)})();
