/* Kudsha notifications. No page caching here on purpose: the site must always show the latest version.
   The push itself is empty. The words are chosen on the device (saved by kd-prog), so no server ever sees them. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
async function prefs() {
  try { const r = await (await caches.open('kd-prefs')).match('/__kd/evening'); return r ? await r.json() : null; } catch (e) { return null; }
}
self.addEventListener('push', e => e.waitUntil((async () => {
  const p = await prefs(), d = new Date(), day = d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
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
