#!/usr/bin/env python3
"""The birthday surprise on the home page. Usage: apply.py SITE_DIR [he_m=URL he_f=URL en=URL es=URL]
Only adds: never stops the sync. Safe to run twice. Delete this folder once the live app has it."""
import json, os, re, sys
here = os.path.dirname(os.path.abspath(__file__)); p = os.path.join(sys.argv[1], 'index.html')
h = open(p, encoding='utf-8', newline='').read()
if 'id="kd-bday-js"' in h: print('already applied'); sys.exit(0)
block = open(os.path.join(here, 'block.html'), encoding='utf-8').read()
for arg in sys.argv[2:]:
    k, url = arg.split('=', 1)
    block, n = re.subn(r"(VID=\{[^}]*?\b%s:)'[^']*'" % re.escape(k), lambda m: m.group(1) + json.dumps(url), block, count=1)
    if n != 1: sys.exit('unknown video key: ' + k)
i = h.rfind('</body>')
h = h[:i] + block + h[i:] if i > 0 else h + '\n' + block
open(p, 'w', encoding='utf-8', newline='').write(h)
print('applied')
# the videos that sit beside the patch go to the site (the app gets them as assets, passed as arguments above)
import shutil
for f in os.listdir(here):
    if f.endswith('.mp4'):
        os.makedirs(os.path.join(sys.argv[1], 'pic'), exist_ok=True); shutil.copyfile(os.path.join(here, f), os.path.join(sys.argv[1], 'pic', f))
