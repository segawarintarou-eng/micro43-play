// (83) 戦闘中、盤の一番上の段の子の HP 帯・頭が上で切れる。
// 原因：(657) が盤の外枠を上の帯の後ろへ出さないよう、#field を .main の上の線（上の HP の帯 w163 の下から 7px ほど下）で切っていて、
// 上の段の HP 帯の上半分や跳ねた頭も一緒に消えていた（1918×858・1920 など 11列の PC の並べ方）。
// → 切る線を上の帯のすぐ下（帯の下 +1px）まで上げる。外枠は上の帯の後ろへは出ない。盤・子の場所と大きさは変えない。鍵 TOP83OFF
(function t83(){if(window.TOP83OFF)return;if(!document.getElementById('field')){setTimeout(t83,300);return}if(window.__t83)return;window.__t83=1;
const vis=e=>{if(!e||!e.getClientRects().length)return null;const cs=getComputedStyle(e);if(cs.visibility==='hidden'||cs.display==='none'||+cs.opacity===0)return null;const r=e.getBoundingClientRect();return r.width&&r.height?r:null};
function tick(){try{const f=document.getElementById('field');if(!f)return;const cp=f.style.getPropertyValue('clip-path');const m=cp&&cp.match(/^inset\(([^)]+)\)$/);if(!m)return;
  let hb=0;for(const id of ['w163_0','w163_1']){const r=vis(document.getElementById(id));if(r&&r.top<innerHeight*.2)hb=Math.max(hb,r.bottom)}if(!hb)return;
  const a=m[1].trim().split(/\s+/);const i=a.findIndex(x=>x!=='-4000px');if(i<0)return;const fr=f.getBoundingClientRect();
  const want=(-Math.max(0,fr.top-(hb+1))).toFixed(2)+'px';if(a[i]!==want&&parseFloat(want)<parseFloat(a[i])){a[i]=want;f.style.setProperty('clip-path','inset('+a.join(' ')+')','important')}}catch(x){}}
setInterval(tick,150);tick()})();
