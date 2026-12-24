# Evening reminder sender

A Cloudflare Worker that wakes the phones of people who turned on the evening reminder at kudshatorah.com.
It keeps only the push address, time zone, hour and Israel/diaspora. The push is empty; the words are chosen on the device by `sw.js`.

Deployed 2026-12-24 as `kudsha-evening` at https://kudsha-evening.kudsha.workers.dev, with the D1 database `kudsha-evening`.
The private key exists only as the Worker secret `VAPID_JWK`. When you deploy again, keep that secret: with a new key pair
every phone has to turn the reminder on again. The address is set in `PUSH` inside `kd-prog` in the home page of the app.

Test: `node test.mjs`. Free plan: 40 devices a minute, so about 2,400 devices per hour slot.
