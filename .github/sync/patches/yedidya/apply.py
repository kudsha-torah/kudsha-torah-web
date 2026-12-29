#!/usr/bin/env python3
"""The "Learn with Yedidya" card and library on the home page. Usage: apply.py SITE_DIR [data=URL]
data=URL: for the app, the address of an uploaded asset made with `apply.py --bundle FILE` (topics and pictures in one file).
Only adds: never stops the sync. Safe to run twice. Delete this folder once the live app has it."""
import base64, json, os, shutil, sys
here = os.path.dirname(os.path.abspath(__file__))
pics = [f for f in os.listdir(here) if f.endswith('.jpg')]
if sys.argv[1] == '--bundle':
    d = json.load(open(os.path.join(here, 'topics.json'), encoding='utf-8'))
    d['pics'] = {f[:-4]: 'data:image/jpeg;base64,' + base64.b64encode(open(os.path.join(here, f), 'rb').read()).decode() for f in pics}
    json.dump(d, open(sys.argv[2], 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':')); sys.exit(0)
site = sys.argv[1]; p = os.path.join(site, 'index.html')
h = open(p, encoding='utf-8', newline='').read()
url = next((a[5:] for a in sys.argv[2:] if a.startswith('data=')), None)
if 'id="kd-yd-js"' in h: print('already applied')
else:
    h = h.replace("'#kdf-hil','#kd-hil',", "'#kd-yd','#kdf-hil','#kd-hil',", 1)  # place in the home order
    block = open(os.path.join(here, 'block.html'), encoding='utf-8').read()
    if url: block = block.replace("DATA_URL='s/yedidya/topics.json'", 'DATA_URL=' + json.dumps(url), 1)
    i = h.rfind('</body>')
    h = h[:i] + block + h[i:] if i > 0 else h + '\n' + block
    open(p, 'w', encoding='utf-8', newline='').write(h)
    print('applied')
if not url:
    os.makedirs(os.path.join(site, 's', 'yedidya'), exist_ok=True); os.makedirs(os.path.join(site, 'pic', 'yedidya'), exist_ok=True)
    shutil.copyfile(os.path.join(here, 'topics.json'), os.path.join(site, 's', 'yedidya', 'topics.json'))
    for f in pics: shutil.copyfile(os.path.join(here, f), os.path.join(site, 'pic', 'yedidya', f))
