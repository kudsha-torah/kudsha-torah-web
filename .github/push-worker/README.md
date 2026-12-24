# Evening reminder sender (not deployed yet)

A Cloudflare Worker that wakes the phones of people who turned on the evening reminder at kudshatorah.com.
It keeps only the push address, time zone, hour and Israel/diaspora. The push is empty; the words are chosen on the device by `sw.js`.

Deploy: create the D1 database, run `schema.sql`, create a VAPID key pair, put the public key and database id in
`wrangler.toml`, save the private key with `wrangler secret put VAPID_JWK`, then `wrangler deploy`.
Then put the worker address in `PUSH` inside `kd-prog` in the home page of the app.

Test: `node test.mjs`. Free plan: 40 devices a minute, so about 2,400 devices per hour slot.
