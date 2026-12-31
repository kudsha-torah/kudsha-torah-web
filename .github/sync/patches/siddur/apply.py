#!/usr/bin/env python3
"""Siddur: translation under the Hebrew in every language view, word explanations in Ashkenaz,
Sefard and Chabad (matched by text to the passages explained in the Edot HaMizrach siddur), and a
step by step tallit and tefillin guide with pictures.
Usage: apply.py SITE_DIR. Replaces an earlier version of itself; stops if the page no longer fits."""
import os, re, sys, shutil, json
D = sys.argv[1]
HERE = os.path.dirname(os.path.abspath(__file__))
page = os.path.join(D, 's/siddur/index.html')
t = open(page, encoding='utf-8').read()
# drop an earlier copy of this layer
for pat in [r'<style id="kd-siddur">.*?<script id="kd-siddur-js">.*?</script>\n?', r'<style id="kd-guide-css">.*?<script id="kd-guide-js">.*?</script>\n?']:
    t = re.sub(pat, '', t, flags=re.S)
for hook in ['function prayHTML(id,text,pi)', 'function renderNFlow(n,k)', 'function render(keep)', 'id="nusach"', 'const TRD={}', 'const DATA = ']:
    if hook not in t:
        sys.exit('siddur patch no longer fits: missing ' + hook)
shutil.copytree(os.path.join(HERE, 'bx'), os.path.join(D, 's/siddur/bx'), dirs_exist_ok=True)
read = lambda n: open(os.path.join(HERE, n), encoding='utf-8').read()
layer = read('layer.html') + read('guide.html').replace('__SAY__', json.dumps(json.loads(read('say.json')), ensure_ascii=False))
i = t.rfind('</body>')
t = t[:i] + layer + t[i:] if i > 0 else t + layer
open(page, 'w', encoding='utf-8').write(t)
print('siddur patch applied')
