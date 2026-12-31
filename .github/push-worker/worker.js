/* Kudsha evening reminder sender (Cloudflare Worker, free plan).
   Stores for each device only: the browser's push address, time zone, hour, Israel/diaspora. No name, gender, wording or learning data.
   Sends an empty push; the words are chosen on the device. Skips Friday night, Shabbat, Saturday night and Yom Tov. */
const HOURS = ['20:00', '21:00', '22:00', '23:00'];
const PUSH_HOSTS = /^(fcm\.googleapis\.com|updates\.push\.services\.mozilla\.com|web\.push\.apple\.com|[a-z0-9-]+\.push\.apple\.com|[a-z0-9.-]+\.notify\.windows\.com)$/;
const BATCH = 40; // free plan: 50 outgoing requests per run
const F = {};
const fmt = tz => F[tz] || (F[tz] = new Intl.DateTimeFormat('en-US', { timeZone: tz, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric' }));
const HEB = new Intl.DateTimeFormat('en-u-ca-hebrew', { timeZone: 'UTC', day: 'numeric', month: 'long' });
const parts = (f, d) => Object.fromEntries(f.formatToParts(d).map(x => [x.type, x.value]));
/* y, m (1-12), d of a civil date */
export function holy(y, m, d, il) {
  const t = new Date(Date.UTC(y, m - 1, d, 12));
  if (t.getUTCDay() === 6) return true;
  const p = parts(HEB, t), A = { Tishri: [1, 2, 10, 15, 22], Nisan: [15, 21], Sivan: [6] }, B = { Tishri: [16, 23], Nisan: [16, 22], Sivan: [7] };
  return (A[p.month] || []).includes(+p.day) || (!il && (B[p.month] || []).includes(+p.day));
}
/* UTC time of a local wall-clock time */
export function utcOf(y, m, d, hh, mm, tz) {
  const want = Date.UTC(y, m - 1, d, hh, mm); let t = want;
  for (let i = 0; i < 2; i++) { const p = parts(fmt(tz), new Date(t)); t += want - Date.UTC(+p.year, p.month - 1, +p.day, +p.hour, +p.minute); }
  return t;
}
export function nextAt(now, tz, h, il) {
  const p = parts(fmt(tz), new Date(now)), [hh, mm] = h.split(':').map(Number);
  for (let i = 0; i < 14; i++) {
    const a = new Date(Date.UTC(+p.year, p.month - 1, +p.day + i)), b = new Date(a.getTime() + 864e5);
    const ymd = x => [x.getUTCFullYear(), x.getUTCMonth() + 1, x.getUTCDate()];
    if (holy(...ymd(a), il) || holy(...ymd(b), il)) continue;
    const t = utcOf(...ymd(a), hh, mm, tz);
    if (t > now) return t;
  }
  return now + 14 * 864e5;
}
const b64u = u => btoa(String.fromCharCode(...new Uint8Array(u))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const enc = s => b64u(new TextEncoder().encode(s));
const jwts = {};
async function jwt(origin, env, now) {
  const c = jwts[origin]; if (c && c.exp - now > 36e5) return c.v;
  const key = await crypto.subtle.importKey('jwk', JSON.parse(env.VAPID_JWK), { name: 'ECDSA', namedCurve: 'P-256' }, false, ['sign']);
  const exp = now + 12 * 36e5, msg = enc('{"typ":"JWT","alg":"ES256"}') + '.' + enc(JSON.stringify({ aud: origin, exp: Math.floor(exp / 1000), sub: env.SITE }));
  const v = msg + '.' + b64u(await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, key, new TextEncoder().encode(msg)));
  jwts[origin] = { v, exp }; return v;
}
function validEndpoint(e) { try { const u = new URL(e); return u.protocol === 'https:' && !u.port && PUSH_HOSTS.test(u.hostname) && e.length < 1000; } catch (x) { return false; } }
export default {
  async fetch(req, env) {
    const u = new URL(req.url), H = { 'access-control-allow-origin': env.SITE, 'access-control-allow-headers': 'content-type', 'access-control-allow-methods': 'GET,POST', vary: 'origin' };
    const out = (b, s = 200) => new Response(b, { status: s, headers: H });
    if (req.method === 'OPTIONS') return out(null, 204);
    if (req.method === 'GET' && u.pathname === '/key') return out(env.VAPID_PUBLIC);
    if (req.method !== 'POST' || req.headers.get('origin') !== env.SITE) return out('no', 403);
    let b; try { const t = await req.text(); if (t.length > 2000) throw 0; b = JSON.parse(t); } catch (e) { return out('bad', 400); }
    if (!b || !validEndpoint(b.endpoint)) return out('bad', 400);
    if (u.pathname === '/unsub') { await env.DB.prepare('DELETE FROM subs WHERE endpoint=?').bind(b.endpoint).run(); return out('ok'); }
    if (u.pathname !== '/sub' || !HOURS.includes(b.h)) return out('bad', 400);
    try { fmt(String(b.tz)); } catch (e) { return out('bad', 400); }
    const il = b.il ? 1 : 0;
    await env.DB.prepare('INSERT INTO subs(endpoint,tz,h,il,next_at) VALUES(?,?,?,?,?) ON CONFLICT(endpoint) DO UPDATE SET tz=excluded.tz,h=excluded.h,il=excluded.il,next_at=excluded.next_at')
      .bind(b.endpoint, b.tz, b.h, il, nextAt(Date.now(), b.tz, b.h, il)).run();
    return out('ok');
  },
  async scheduled(ev, env) {
    const now = Date.now(), { results } = await env.DB.prepare('SELECT endpoint,tz,h,il,next_at FROM subs WHERE next_at<=? ORDER BY next_at LIMIT ?').bind(now, BATCH).all();
    if (!results.length) return;
    /* move the time forward first: a failure may skip one evening but never sends twice */
    await env.DB.batch(results.map(r => env.DB.prepare('UPDATE subs SET next_at=? WHERE endpoint=?').bind(nextAt(now, r.tz, r.h, r.il), r.endpoint)));
    const gone = [];
    await Promise.all(results.map(async r => {
      if (now - r.next_at > 90 * 6e4) return; /* more than 90 minutes late: do not wake anyone */
      try {
        const x = await fetch(r.endpoint, { method: 'POST', headers: { TTL: '3600', Urgency: 'normal', Topic: 'kd-evening', Authorization: 'vapid t=' + await jwt(new URL(r.endpoint).origin, env, now) + ', k=' + env.VAPID_PUBLIC } });
        if (x.status === 404 || x.status === 410) gone.push(r.endpoint);
        else if (!x.ok) console.log('push', x.status, new URL(r.endpoint).hostname);
      } catch (e) { console.log('push failed', String(e)); }
    }));
    if (gone.length) await env.DB.batch(gone.map(e => env.DB.prepare('DELETE FROM subs WHERE endpoint=?').bind(e)));
  }
};
