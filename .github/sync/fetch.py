#!/usr/bin/env python3
"""Download the LIVE version of the Kudsha home app (public claude.ai artifact) into RAW_DIR.
Usage: fetch.py RAW_DIR [MANIFEST] ; prints the live version id.
       fetch.py --version ; only prints the live version id.
The artifact host redirects any old version URL to the live one, so the live version is
found without an account. MANIFEST lists every file path (one per line); threads that add
files to the app should add them here (or run with list_files output)."""
import os, re, sys, urllib.parse, concurrent.futures as cf
HOST = 'https://682c47d0-0e5b-4413-a3ae-1b6d23251cc1.frame.claudeusercontent.com'
OLD = '/_f/1796942463-372c/'
RAW = sys.argv[1]
MAN = sys.argv[2] if len(sys.argv) > 2 else os.path.join(os.path.dirname(__file__), 'manifest.txt')
import subprocess
def curl(*a): return subprocess.run(['curl', '-sS', '--fail', '--retry', '3', *a], capture_output=True)
loc = curl('-o', os.devnull, '-w', '%{redirect_url}', HOST + OLD + 'index.html').stdout.decode()
m = re.search(r'/_f/([0-9a-z-]+)/', loc)
if m: ver = m.group(1)
else:
    # Since 18.12 the host no longer redirects old version URLs (403). Fall back to the
    # version pinned by whoever published last: env LIVE_VERSION or .github/sync/live.
    pin = os.environ.get('LIVE_VERSION', '').strip()
    pf = os.path.join(os.path.dirname(__file__), 'live')
    if not pin and os.path.exists(pf): pin = open(pf).read().strip()
    if not re.fullmatch(r'[0-9]+-[0-9a-z]+', pin or ''): sys.exit('no live version in redirect: %r and no pin' % loc)
    ver = pin
if RAW == '--version': print(ver); sys.exit(0)
paths = [p.strip() for p in open(MAN, encoding='utf-8') if p.strip()]
RT = re.compile(rb'<!-- frame-runtime -->.*?<!-- /frame-runtime -->', re.S)
def get(p):
    url = HOST + '/_f/' + ver + '/' + urllib.parse.quote(p)
    r = curl('--max-time', '300', url)
    if r.returncode:
        err = r.stderr.decode()[:200]
        if ' 404' in err: return p, 'GONE'   # removed from the live app: skip
        return p, err
    b = r.stdout
    if p.endswith('.html'): b = RT.sub(b'', b, count=1)
    d = os.path.join(RAW, p); os.makedirs(os.path.dirname(d), exist_ok=True); open(d, 'wb').write(b)
    return p, None
with cf.ThreadPoolExecutor(12) as ex:
    res = list(ex.map(get, paths))
# Discover literal relative file paths in the fetched pages/scripts that the manifest lacks.
EXT = rb'(?:jpg|jpeg|png|webp|gif|svg|wasm|json|js|css|mp3|mp4|woff2?|html)'
REF = re.compile(rb'["\'(]((?:\.\./)*[A-Za-z0-9_][A-Za-z0-9_\-/.]*\.' + EXT + rb')(?:\?[^"\')]*)?["\')]')
have = set(paths); extra = set()
for p, e in res:
    if e or not p.endswith(('.html', '.js', '.css')): continue
    for m in REF.finditer(open(os.path.join(RAW, p), 'rb').read()):
        q = os.path.normpath(os.path.join(os.path.dirname(p), m.group(1).decode())).replace(os.sep, '/')
        if not q.startswith('..') and '//' not in q and q not in have: extra.add(q)
with cf.ThreadPoolExecutor(12) as ex:
    found = [p for p, e in ex.map(get, sorted(extra)) if not e]
for p in found: print('DISCOVERED', p, file=sys.stderr)
for p, e in res:
    if e == 'GONE': print('GONE', p, file=sys.stderr)
bad = [(p, e) for p, e in res if e and e != 'GONE']
for p, e in bad: print('FAILED', p, e, file=sys.stderr)
if bad: sys.exit(1)
print(ver)
