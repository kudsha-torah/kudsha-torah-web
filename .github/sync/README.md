# Sync: live app -> kudshatorah.com

The live Kudsha app (claude.ai artifact 682c47d0, public) is the only source of truth.
This repo is a generated copy. Never edit site files here by hand.

- `.github/workflows/sync.yml` runs every 15 minutes: it asks the artifact host for the
  live version id; if it differs from `.github/sync/version`, it downloads every path in
  `manifest.txt`, strips the host's injected runtime, runs `build.py`, and commits.
- Run it now: Actions tab -> "Sync from live app" -> Run workflow.
- If a thread ADDS a new file path to the app, add that path to `manifest.txt`
  (or regenerate it from list_files), otherwise the new file will be missing here.
- `build.py` adds the web layer: SEO head, social cards, deep links
  (`kudshatorah.com/?a=<section id>`), sitemap, robots, CNAME.

## Live version pin (since 2026-12-22)
The artifact host stopped redirecting old version URLs (they now return 403), so `fetch.py`
can no longer discover the live version by itself. After publishing a new version of the home
app (682c47d0), write its version id to `.github/sync/live` on main: the push triggers a sync.
A manual run can also pass the version as the `version` input of the workflow.

## lib/ (site-only heavy libraries, since 2026-12-24)
`lib/` is NOT part of the app copy and the sync never touches it. `lib/bavli/<tractate>-<chunk>.bin` is the
gzipped woven explanation of a finished tractate (same JSON as the app's uploaded assets listed in
`s/bavli/lib.json`; chunk = amud // 32). Add the files here before publishing a new `s/bavli/lib.json`.

`lib/s/...` holds copies of app files that moved out of the app's file list into app assets
(`/am.json` in the app maps the old path to its asset id). The site reads the same path under `lib/`.
When such a file changes, update the asset id in `am.json` and the copy here together.

## patches/ (changes the live app does not have yet, since 2026-12-27)
Each folder in `.github/sync/patches/` holds an `apply.py DIR` that the sync runs on the built site, right after `build.py`.
Without it, the next sync would bring the old text back. A patch does nothing when the live app already contains the change.
If the app changed and a patch no longer fits, it writes nothing and the sync stops: the site stays as it was until the patch is updated.
Delete the folder once the change is in the live app.
- `shabbat-times`: end of Shabbat (sun 8.5 degrees below the horizon), candle minutes by local custom, more cities, and the Shabbat card on the home page.
- `story`: the "Our story" card with the video of Daniel Tamir, on the home page above "Contact us", and a skip button on the first-visit welcome.
- `birthday`: a surprise card on the Hebrew birthday (the birth date from the welcome steps; not on Shabbat or Yom Tov); the notification words are in `web/sw.js`.
- `yedidya`: "Learn with Yedidya" on the home page (he, en, es): 12 topics with the short films (Hebrew for now). For the app: upload the films as assets, `apply.py --bundle yd.json vids.json`, upload yd.json, then `apply.py DIR data=<asset url>`. It also adds four "break with Yedidya" stops to the journey path in `s/game` (app: upload `j/*.mp4` as assets, then `apply.py --journey <game page> urls.json`).
- `siddur`: translation under the Hebrew (also in the Hebrew view), a calmer prayer page, and a word explanation button in Ashkenaz, Sefard and Chabad. `bx/` maps each line of those rites to the passages explained in the Edot HaMizrach siddur with the same Hebrew words; laws and customs are deliberately left out. Rebuild `bx/` if the siddur texts change.
