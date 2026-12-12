// (79) 友だち対戦の感想「スキルのeffectとキャラのカードとキャラが全画面で被ってる」
// 原因：PC でユニットに乗せた時の性能カードは、前は左の列（#tsynp）にぴったり出していた（㊷）が、今の並び（ph213）では #tsynp の幅が0で、カードがユニットの横＝盤の上に出て、子や技の効果を隠していた。
// → PC では盤の左の端より左（左の列）に出す：左4px・幅＝盤の左端−8px（最小240px）・上4px・高さは開戦ボタンの上まで。スマホはそのまま。鍵 TC79OFF
(function t79(){if(typeof tCardShow!=='function'||!document.getElementById('field')){setTimeout(t79,300);return}if(tCardShow._t79)return;
const pcm=()=>matchMedia('(min-width:900px) and (min-height:521px)').matches;
const st=document.createElement('style');st.textContent=`@media (min-width:900px) and (min-height:521px){html body #tcard.dk79{box-sizing:border-box!important;overflow-y:auto!important;overflow-x:hidden!important;scrollbar-width:thin;padding:8px 10px!important;background:#151b2b!important;z-index:80}html body #tcard.dk79 .mu22t{flex-direction:column!important;gap:4px!important}html body #tcard.dk79 .mu22t>span{flex:none!important}html body #tcard.dk79 .tac *{line-height:1.25!important}html body #tcard.dk79 .tac>*{margin-top:2px!important;margin-bottom:2px!important}html body #tcard.dk79 .s73>p{display:block!important}html body #tcard.dk79 .s73>p>b{margin-right:6px}html body #tcard.dk79 .s73>p>x-t{display:inline!important}}`;document.head.appendChild(st);
function dock(touch){try{if(window.TC79OFF)return;const c=document.getElementById('tcard');if(!c||c.style.display==='none')return;
 if(!pcm()||touch){if(c.classList.contains('dk79')){c.classList.remove('dk79');['width','max-width','max-height','left','top'].forEach(k=>c.style.removeProperty(k))}return}
 if(c.classList.contains('dk42')){const w=parseFloat(c.style.width)||0;if(w>=200)return}// 前の置き方が効いている時はそのまま
 const fr=document.getElementById('field').getBoundingClientRect();if(!fr.width)return;const w=Math.max(240,Math.round(fr.left-8));
 c.classList.add('dk79');c.style.setProperty('width',w+'px','important');c.style.setProperty('max-width',w+'px','important');c.style.setProperty('left','4px','important');c.style.setProperty('top','4px','important');
 const g=document.getElementById('gob');let mh=innerHeight-8;if(g){const gt=g.getBoundingClientRect().top;if(gt>200)mh=Math.round(gt-12)}c.style.setProperty('max-height',mh+'px','important')}catch(x){}}
const _s=tCardShow;tCardShow=function(h,el,touch){const v=_s.apply(this,arguments);dock(touch);return v};tCardShow._t79=1;for(const k in _s)try{tCardShow[k]=_s[k]}catch(e){}})();
