/* 対戦中に「遊び方」を開くと、閉じるボタンが無く部屋へ戻れなかった → 対戦中は「対戦に戻る」を出す（Esc・窓の外を押しても戻る） */
(function(){
function back(){var i=document.getElementById('intro');if(i)i.classList.add('hidden')}
function inMatch(){try{return !!(PV&&PV.on)}catch(e){return false}}
function add(){var i=document.getElementById('intro');if(!i||i.classList.contains('hidden')||!inMatch())return;var bx=i.querySelector('.box')||i;var b=document.getElementById('pvback43');
 if(!b){b=document.createElement('button');b.id='pvback43';b.className='';b.textContent='▶ 対戦に戻る';b.style.cssText='display:block!important;width:100%!important;margin:0 0 10px!important;background:#f5c542!important;color:#222!important;border:0!important;font-weight:800!important;font-size:18px!important;padding:10px!important;border-radius:10px!important;cursor:pointer!important';b.onclick=function(e){e.stopPropagation();back()};bx.insertBefore(b,bx.firstChild)}
 b.style.display=''}
setInterval(function(){var b=document.getElementById('pvback43');if(b&&!inMatch())b.style.display='none';add()},300);
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&inMatch())back()});
document.addEventListener('click',function(e){var i=document.getElementById('intro');if(i&&e.target===i&&inMatch())back()});
})();
