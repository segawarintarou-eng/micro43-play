// 育成のお試し：公開中のファームの保存（/userfs）には書かず、別の箱（/userfs_sodate）を使う。
// はじめて開いた時だけ、今のファームの保存を読んで写す。
(() => {
  const LIVE = '/userfs', BOX = '/userfs_sodate', STORE = 'FILE_DATA', VER = 21;
  const open = IDBFactory.prototype.open;
  IDBFactory.prototype.open = function (name, ...rest) { return open.call(this, name === LIVE ? BOX : name, ...rest); };
  const ask = r => new Promise((ok, no) => { r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
  async function peek(name) {               // 無ければ作らずに null
    const r = open.call(indexedDB, name);
    r.onupgradeneeded = () => r.transaction.abort();
    try {
      const db = await ask(r);
      if (db.objectStoreNames.contains(STORE)) return db;
      db.close();
    } catch {}
    return null;
  }
  async function rows(db) {
    const s = db.transaction(STORE, 'readonly').objectStore(STORE);
    const [keys, vals] = await Promise.all([ask(s.getAllKeys()), ask(s.getAll())]);
    return keys.map((k, i) => [k, vals[i]]);
  }
  async function copy() {
    const mine = await peek(BOX);
    if (mine) { mine.close(); return; }
    const live = await peek(LIVE);
    if (!live) return;
    const all = (await rows(live)).filter(([k, v]) => !v.contents || /\/web_nouen\.json|prefs/.test(k));
    live.close();
    const r = open.call(indexedDB, BOX, VER);
    r.onupgradeneeded = () => {
      const s = r.result.createObjectStore(STORE);
      s.createIndex('timestamp', 'timestamp', { unique: false });
      for (const [k, v] of all) s.put(v, k);
    };
    (await ask(r)).close();
  }
  window.sodateReady = copy().catch(e => console.warn('sodate copy', e));
  async function saved(file, mark) {        // ブラウザの中にしまわれたか
    const db = await peek(BOX);
    if (!db) return false;
    try {
      const row = (await rows(db)).find(([k, v]) => k.endsWith('/' + file) && v.contents);
      return !!row && new TextDecoder().decode(row[1].contents).includes('"' + mark + '"');
    } finally { db.close(); }
  }
  let going = false;
  window.sodateGo = async (page, file, mark) => {
    if (going) return;
    going = true;
    const cover = document.createElement('div');
    cover.style.cssText = 'position:fixed;inset:0;z-index:20;display:grid;place-content:center;justify-items:center;gap:16px;background:#23361f;text-align:center';
    cover.innerHTML = '<p>' + (page === 'taisen' ? '対戦へ' : 'ファームへ') + '</p>';
    document.body.appendChild(cover);
    const files = !file ? [] : page === 'taisen' ? [file, 'web_nouen.json'] : [file];
    const go = () => location.assign('../' + page + '/' + location.hash);
    const from = performance.now();
    let told = false;
    for (;;) {
      const ok = (await Promise.all(files.map(f => saved(f, mark).catch(() => false)))).every(Boolean);
      if (ok) return go();
      if (!told && performance.now() - from > 8000) {
        told = true;
        cover.firstChild.textContent = '保存に時間がかかっています';
        const b = document.createElement('button');
        b.textContent = 'このまま進む'; b.onclick = go; cover.appendChild(b);
      }
      await new Promise(r => setTimeout(r, 120));
    }
  };
})();
