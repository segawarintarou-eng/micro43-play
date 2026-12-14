/* 部屋（番号で入る）を claude.ai の外でも使う：公開の MQTT（保持メッセージ）を「共有のデータ」の代わりにする */
/* 同じサイトの「コード版」(pvp/) と続きの記録が混ざらないよう、この版の記録は名前を分ける */
(function(){try{var P='room15:',S=Storage.prototype,g=S.getItem,st=S.setItem,r=S.removeItem;S.getItem=function(k){return g.call(this,this===window.localStorage?P+k:k)};S.setItem=function(k,v){return st.call(this,this===window.localStorage?P+k:k,v)};S.removeItem=function(k){return r.call(this,this===window.localStorage?P+k:k)}}catch(e){}})();
(function(){
if(window.claude&&window.claude.use)return;
/* 12-14 公開の emqx は保持メッセージを返さなくなった（作った部屋が相手から見えない）→ 保持を返す hivemq を先に、予備は shiftr */
var URLS=window.MQURL?[window.MQURL]:['wss://broker.hivemq.com:8884/mqtt','wss://public:public@public.cloud.shiftr.io'];
var PFX='m43pv/v18z15/';var cli=null,pr=null,store={},subs={},want={};
function par(p){var a=p.split('/');a.pop();return a.join('/')}
function snapOf(c){var d=[];for(var k in store)if(par(k)===c){(function(k){d.push({id:k.split('/').pop(),data:function(){return store[k]}})})(k)}return {docs:d}}
function fire(p){var c=par(p),L=subs[c];if(!L)return;var s=snapOf(c);L.slice().forEach(function(f){try{f(s)}catch(e){console.error(e)}})}
function onMsg(t,b){if(t.indexOf(PFX)!==0)return;var p=t.slice(PFX.length);var s=b&&b.length?String.fromCharCode.apply(null,[]):'';s=new TextDecoder().decode(b);if(!s){delete store[p];return}var o;try{o=JSON.parse(s)}catch(e){return}var old=store[p];if(old&&JSON.stringify(old)===s)return;store[p]=o;fire(p)}
function conn(){if(pr)return pr;pr=new Promise(function(res,rej){var i=0;function go(){if(i>=URLS.length){pr=null;rej(new Error('mq'));return}var u=URLS[i++];var ok=false;var c=mqtt.connect(u,{clientId:'m43_'+Math.random().toString(36).slice(2,12),clean:true,reconnectPeriod:2000,connectTimeout:7000,keepalive:30});
 var tm=setTimeout(function(){if(!ok){try{c.end(true)}catch(e){}go()}},8000);
 c.on('connect',function(){if(!ok){ok=true;clearTimeout(tm);cli=c;window.__mqu=u;res(c)}var w=Object.keys(want);if(w.length)c.subscribe(w,{qos:1})});
 c.on('message',onMsg);c.on('error',function(e){console.log('mq err',e&&e.message)})}go()});return pr}
function sub(top){return conn().then(function(c){if(want[top])return;want[top]=1;return new Promise(function(r){c.subscribe(top,{qos:1},function(){setTimeout(r,600)})})})}
function doc(p){return {
 set:function(o){var s=JSON.stringify(o);if(/^pvpidx\//.test(p)||/^pvp\/_w\//.test(p))return Promise.resolve();store[p]=JSON.parse(s);fire(p);return conn().then(function(c){return new Promise(function(r,j){c.publish(PFX+p,s,{qos:1,retain:true},function(e){e?j(e):r()})})})},
 get:function(){if(/^pvpidx\//.test(p))return Promise.resolve({exists:false,data:function(){}});var f=function(){var v=store[p];return {exists:v!==undefined,data:function(){return v}}};if(store[p]!==undefined)return Promise.resolve(f());var c=par(p);return (want[PFX+c+'/+']?Promise.resolve():sub(PFX+p)).then(function(){return new Promise(function(r){var n=0;(function w(){if(store[p]!==undefined||n++>=20)return r(f());setTimeout(w,125)})()})})}}}
function col(c){return {
 onSnapshot:function(f,err){(subs[c]=subs[c]||[]).push(f);sub(PFX+c+'/+').then(function(){f(snapOf(c))},function(e){err&&err(e)});return function(){var L=subs[c]||[];var i=L.indexOf(f);if(i>=0)L.splice(i,1)}},
 where:function(){return {get:function(){return Promise.resolve({docs:[]})}}},
 get:function(){return Promise.resolve({docs:[]})}}}
var DB={doc:doc,collection:col};
window.claude={use:function(k){if(k!=='db')return Promise.resolve(null);return conn().then(function(){return DB},function(){return null})}};
window.__MQDB=1;
})();
