/* Kudsha service worker: notifications, and reading without a connection.
   The network always comes first, so whoever is online sees the latest version. A saved copy is used only when the network fails
   (or does not answer for 9 seconds). Saved: the pages and files this person opened, and, for returning users, the siddur, Birkat HaMazon and Tehillim.
   The push itself is empty. The words are chosen on the device (saved by kd-prog), so no server ever sees them. */
const PAGES = 'kd-pages-1', MAX = 500, BASE = self.registration.scope;
const CORE = ['s/siddur/index.html', 's/siddur/tr.json', 's/siddur/b/index.json', 's/siddur/b/0.wasm', 's/siddur/b/1.wasm', 's/siddur/b/2.wasm', 's/siddur/b/3.wasm', 's/siddur/bx/all.json', 's/siddur/il.json', 's/bircat/index.html', 's/tehillim/index.html'];
const key = r => r.mode === 'navigate' ? r.url.split(/[?#]/)[0].replace(/\/index\.html$/, '/') : r.url.split('#')[0];
const plain = u => u.split(/[?#]/)[0].replace(/\/index\.html$/, '/');
const media = u => /\.(mp4|m4a|mp3|webm|mov|ics)(\?|$)/.test(u);
async function keep(k, res) {
  if (!res || res.status !== 200 || res.type !== 'basic' || +res.headers.get('content-length') > 9e6) return;
  try {
    const c = await caches.open(PAGES); await c.put(k, res);
    const all = await c.keys(); for (const old of all.slice(0, Math.max(0, all.length - MAX))) await c.delete(old);
  } catch (e) { /* no room on the device: the app simply stays online only */ }
}
const NO = '<!doctype html><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><title>Kudsha</title><style>body{margin:0;min-height:100vh;display:grid;place-content:center;gap:14px;text-align:center;background:#0C1626;color:var(--kd-ink,#F1EADB);font:1.15rem/1.5 "Frank Ruhl Libre",Georgia,serif;padding:24px}b{color:var(--kd-goldt,#F2D08A);font-size:1.4rem}button{justify-self:center;min-height:48px;padding:8px 26px;font:inherit;color:#0C1626;background:#E3BC6A;border:0;border-radius:9px}</style><b></b><span></span><button onclick="location.reload()"></button><script>var l=localStorage.getItem("lang")||"he",x={he:["אין חיבור לאינטרנט","מה שכבר פתחת במכשיר הזה נשאר זמין","לנסות שוב"],en:["No connection","What you already opened on this device is still available","Try again"],es:["Sin conexión","Lo que ya abriste en este dispositivo sigue disponible","Reintentar"]}[l]||[];document.documentElement.lang=l;document.dir=l=="he"?"rtl":"ltr";document.querySelector("b").textContent=x[0];document.querySelector("span").textContent=x[1];document.querySelector("button").textContent=x[2]</script>';
async function answer(e) {
  const r = e.request, k = key(r), saved = () => caches.open(PAGES).then(c => c.match(k)).catch(() => null);
  const net = fetch(r).then(res => {
    /* a page may read a long file as a stream and stop in the middle (daily halacha at home), so html is saved only when it is opened */
    if (r.mode === 'navigate' || !/\.html(\?|$)/.test(r.url)) e.waitUntil(keep(k, res.clone()));
    return res;
  });
  const slow = new Promise(ok => setTimeout(ok, 9000)).then(saved).then(x => x || net);
  try { return await Promise.race([net, slow]); }
  catch (x) {
    const c = await saved() || (r.mode !== 'navigate' && /\.html$/.test(k) ? await caches.open(PAGES).then(c => c.match(plain(k))) : null);
    if (c) return c;
    if (r.mode === 'navigate') return new Response(NO, { status: 503, headers: { 'content-type': 'text/html;charset=utf-8' } });
    throw x;
  }
}
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || !r.url.startsWith(BASE) || r.headers.has('range') || media(r.url) || /\/sw\.js/.test(r.url)) return;
  e.respondWith(answer(e));
});
/* the page tells which files it already loaded before this worker existed, and whether this is a returning user */
self.addEventListener('message', e => {
  const m = e.data || {}; if (m.kd !== 'keep') return;
  e.waitUntil((async () => {
    const c = await caches.open(PAGES), list = [BASE].concat((m.urls || []).filter(u => u.startsWith(BASE) && !media(u) && !/\.html(\?|$)/.test(u)), m.core ? CORE.map(u => BASE + u) : []);
    for (const u of list) { const k = /\.html$/.test(u) ? plain(u) : u; if (await c.match(k)) continue; try { await keep(k, await fetch(u)); } catch (x) { return; } }
  })());
});
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
async function prefs() {
  try { const r = await (await caches.open('kd-prefs')).match('/__kd/evening'); return r ? await r.json() : null; } catch (e) { return null; }
}
/* birthday: once a year the evening push says that a surprise is waiting (days and words saved by kd-bday) */
async function birthday(day) {
  try {
    const c = await caches.open('kd-prefs'), r = await c.match('/__kd/bday'); if (!r) return null;
    const b = await r.json(); if (!b.days.includes(day)) return null;
    const s = await c.match('/__kd/bday-sent'); if (s && await s.text() === String(b.y)) return null;
    await c.put('/__kd/bday-sent', new Response(String(b.y)));
    return b;
  } catch (e) { return null; }
}
self.addEventListener('push', e => e.waitUntil((async () => {
  const p = await prefs(), d = new Date(), day = d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
  const b = await birthday(day);
  if (b) return self.registration.showNotification(b.title, { body: b.body, dir: b.dir, lang: b.lang, tag: 'kd-evening', icon: 'pwa/192.png', badge: 'pwa/badge.png' });
  let title = 'קודשא', body = 'דקה של תורה לפני השינה', dir = 'rtl', lang = 'he';
  if (p && p.w && p.w.length) {
    dir = p.rtl ? 'rtl' : 'ltr'; lang = p.lang;
    if (p.done === day) { title = p.title; body = p.ok; }
    else [title, body] = p.w[d.getDate() % p.w.length];
  }
  await self.registration.showNotification(title, { body, dir, lang, tag: 'kd-evening', icon: 'pwa/192.png', badge: 'pwa/badge.png' });
})()));
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil((async () => {
    const a = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    if (a[0]) return a[0].focus();
    return self.clients.openWindow('./');
  })());
});
