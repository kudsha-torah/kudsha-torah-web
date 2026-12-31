#!/usr/bin/env python3
"""Siddur: translation under the Hebrew in every language view, and word explanations in Ashkenaz,
Sefard and Chabad (matched by text to the passages explained in the Edot HaMizrach siddur).
Usage: apply.py SITE_DIR. Does nothing when already applied; stops if the page no longer fits."""
import os, sys, shutil
D = sys.argv[1]
HERE = os.path.dirname(os.path.abspath(__file__))
page = os.path.join(D, 's/siddur/index.html')
t = open(page, encoding='utf-8').read()
if 'id="kd-siddur-js"' in t:
    sys.exit(0)
for hook in ['function prayHTML(id,text,pi)', 'function renderNFlow(n,k)', 'function render(keep)', 'id="nusach"', 'const TRD={}', 'const DATA = ']:
    if hook not in t:
        sys.exit('siddur patch no longer fits: missing ' + hook)
shutil.copytree(os.path.join(HERE, 'bx'), os.path.join(D, 's/siddur/bx'), dirs_exist_ok=True)
layer = open(os.path.join(HERE, 'layer.html'), encoding='utf-8').read()
i = t.rfind('</body>')
t = t[:i] + layer + t[i:] if i > 0 else t + '\n' + layer
open(page, 'w', encoding='utf-8').write(t)
print('siddur patch applied')
