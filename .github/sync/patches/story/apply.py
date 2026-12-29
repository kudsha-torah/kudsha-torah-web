#!/usr/bin/env python3
"""Daniel Tamir's story (interview embedded from YouTube) on the home page, and a skip button on the first-visit welcome. Usage: apply.py SITE_DIR
Only adds: never stops the sync. Safe to run twice. Delete this folder once the live app has the card."""
import os, shutil, sys
here = os.path.dirname(os.path.abspath(__file__)); p = os.path.join(sys.argv[1], 'index.html')
h = open(p, encoding='utf-8', newline='').read()
if 'id="kd-story-js"' in h: print('already applied'); sys.exit(0)
h = h.replace("'#kdf-ct','#kd-ct'];", "'#kd-story','#kdf-ct','#kd-ct'];", 1)  # place in the home order, above "contact us"
block = open(os.path.join(here, 'block.html'), encoding='utf-8').read()
i = h.rfind('</body>')
h = h[:i] + block + h[i:] if i > 0 else h + '\n' + block
open(p, 'w', encoding='utf-8', newline='').write(h)
os.makedirs(os.path.join(sys.argv[1], 'ft'), exist_ok=True)
for f in ('BonaNova-700.ttf', 'Cinzel-600.ttf'): shutil.copyfile(os.path.join(here, f), os.path.join(sys.argv[1], 'ft', f))
print('applied')
