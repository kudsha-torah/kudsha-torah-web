import W, { nextAt, holy } from './worker.js';
import { webcrypto as c } from 'node:crypto';
import assert from 'node:assert/strict';
const at = (s, tz, h, il) => new Date(nextAt(Date.parse(s), tz, h, il)).toISOString();
assert.equal(at('2026-12-24T10:00Z', 'Asia/Jerusalem', '21:00', 1), '2026-12-24T19:00:00.000Z'); // Thursday
assert.equal(at('2026-12-24T19:00Z', 'Asia/Jerusalem', '21:00', 1), '2026-12-27T19:00:00.000Z'); // skips Fri and Sat
assert.equal(at('2027-04-20T19:00Z', 'Asia/Jerusalem', '21:00', 1), '2027-04-25T18:00:00.000Z'); // Pesach eve, Pesach, Fri, Shabbat
assert.equal(at('2027-04-26T12:00Z', 'America/New_York', '21:00', 0), '2027-04-27T01:00:00.000Z'); // chol hamoed: Monday is allowed
assert.equal(at('2027-04-27T12:00Z', 'America/New_York', '21:00', 0), '2027-05-03T01:00:00.000Z'); // eve of the 7th day is not
assert.equal(at('2027-04-28T02:00Z', 'America/New_York', '21:00', 0), '2027-05-03T01:00:00.000Z'); // 7th and 8th day, Shabbat
assert.equal(at('2027-03-13T12:00Z', 'America/New_York', '21:00', 0), '2027-03-15T01:00:00.000Z'); // the night clocks change
assert.ok(holy(2027, 10, 2, 1) && holy(2027, 10, 11, 1)); // Rosh Hashanah 5788, Yom Kippur 5788
const k = await c.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign', 'verify']);
const pub = Buffer.from(await c.subtle.exportKey('raw', k.publicKey)).toString('base64url');
const T = new Map(), sql = q => ({ bind: (...a) => ({ q, a, run: async () => ex(q, a), all: async () => ({ results: ex(q, a) }) }) });
function ex(q, a) {
  if (q.startsWith('INSERT')) T.set(a[0], { endpoint: a[0], tz: a[1], h: a[2], il: a[3], next_at: a[4] });
  else if (q.startsWith('DELETE')) T.delete(a[0]);
  else if (q.startsWith('UPDATE')) T.get(a[1]).next_at = a[0];
  else return [...T.values()].filter(r => r.next_at <= a[0]).slice(0, a[1]).map(r => ({ ...r }));
}
const env = { SITE: 'https://kudshatorah.com', VAPID_PUBLIC: pub, VAPID_JWK: JSON.stringify(await c.subtle.exportKey('jwk', k.privateKey)), DB: { prepare: sql, batch: async l => { for (const s of l) ex(s.q, s.a); } } };
const post = (p, b, o = env.SITE) => W.fetch(new Request('https://w.example' + p, { method: 'POST', headers: { origin: o }, body: JSON.stringify(b) }), env);
const E1 = 'https://fcm.googleapis.com/fcm/send/a', E2 = 'https://web.push.apple.com/b', S = { tz: 'Asia/Jerusalem', h: '21:00', il: 1 };
assert.equal((await post('/sub', { endpoint: E1, ...S })).status, 200);
assert.equal((await post('/sub', { endpoint: E2, ...S })).status, 200);
assert.equal((await post('/sub', { endpoint: 'https://evil.example/x', ...S })).status, 400);
assert.equal((await post('/sub', { endpoint: E1, ...S, tz: 'No/Where' })).status, 400);
assert.equal((await post('/sub', { endpoint: E1, ...S }, 'https://other.example')).status, 403);
let sent = []; globalThis.fetch = async (u, o) => { sent.push([u, o]); return new Response(null, { status: u === E2 ? 410 : 201 }); };
await W.scheduled({}, env); assert.equal(sent.length, 0);
for (const r of T.values()) r.next_at = Date.now() - 6e4;
await W.scheduled({}, env); assert.equal(sent.length, 2); assert.ok(!T.has(E2)); assert.ok(T.get(E1).next_at > Date.now());
await W.scheduled({}, env); assert.equal(sent.length, 2); // never twice
const [h, p, s] = sent.find(x => x[0] === E1)[1].headers.Authorization.match(/t=([^,]+)/)[1].split('.');
assert.ok(await c.subtle.verify({ name: 'ECDSA', hash: 'SHA-256' }, k.publicKey, Buffer.from(s, 'base64url'), Buffer.from(h + '.' + p)));
assert.equal(JSON.parse(Buffer.from(p, 'base64url')).aud, 'https://fcm.googleapis.com');
T.get(E1).next_at = Date.now() - 3 * 36e5; await W.scheduled({}, env); assert.equal(sent.length, 2); // too late: skipped
await post('/unsub', { endpoint: E1 }); assert.equal(T.size, 0);
console.log('all passed');
