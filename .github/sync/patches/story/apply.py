#!/usr/bin/env python3
"""The "Our story" card (Daniel Tamir's interview, embedded from YouTube) on the home page. Usage: apply.py SITE_DIR
Only adds: never stops the sync. Safe to run twice. Delete this folder once the live app has the card."""
import os, sys
here = os.path.dirname(os.path.abspath(__file__)); p = os.path.join(sys.argv[1], 'index.html')
h = open(p, encoding='utf-8', newline='').read()
if 'id="kd-story-js"' in h: print('already applied'); sys.exit(0)
h = h.replace("'#kdf-ct','#kd-ct'];", "'#kd-story','#kdf-ct','#kd-ct'];", 1)  # place in the home order, above "contact us"
block = open(os.path.join(here, 'block.html'), encoding='utf-8').read()
i = h.rfind('</body>')
h = h[:i] + block + h[i:] if i > 0 else h + '\n' + block
open(p, 'w', encoding='utf-8', newline='').write(h)
print('applied')
