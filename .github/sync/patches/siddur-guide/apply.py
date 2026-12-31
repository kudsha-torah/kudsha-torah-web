#!/usr/bin/env python3
"""Siddur: step by step tallit and tefillin guide with pictures.
Usage: apply.py SITE_DIR. Replaces an earlier version of itself; stops if the page no longer fits."""
import os, re, sys, json
D = sys.argv[1]
HERE = os.path.dirname(os.path.abspath(__file__))
page = os.path.join(D, 's/siddur/index.html')
t = open(page, encoding='utf-8').read()
t = re.sub(r'<style id="kd-guide-css">.*?<script id="kd-guide-js">.*?</script>\n?', '', t, flags=re.S)
for hook in ['function prayHTML(id,text,pi)', 'function render(keep)', 'id="kd-siddur-js"']:
    if hook not in t:
        sys.exit('siddur guide patch no longer fits: missing ' + hook)
read = lambda n: open(os.path.join(HERE, n), encoding='utf-8').read()
layer = read('guide.html').replace('__SAY__', json.dumps(json.loads(read('say.json')), ensure_ascii=False))
i = t.rfind('</body>')
t = t[:i] + layer + t[i:] if i > 0 else t + layer
open(page, 'w', encoding='utf-8').write(t)
print('siddur guide patch applied')
