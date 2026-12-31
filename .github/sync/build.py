#!/usr/bin/env python3
"""Turn a raw mirror of the live Kudsha app (claude.ai artifact 682c47d0) into the
static web site. Usage: build.py RAW_DIR OUT_DIR SITE_URL
- strips the artifact host's injected frame-runtime block (if present)
- rewrites https://claude.ai/artifact/<key> -> SITE_URL/?a=<key> (same key, so the
  in-app shell still recognises every link and opens the section inside the site)
- adds a web <head> (title, description, social cards, icons) and the web layer
  script (deep links ?a=<section>, shareable URLs, notification worker) to the home page
- copies web/ (install manifest, icons, sw.js, cal/) to the site root
- writes CNAME, robots.txt, sitemap.xml, 404.html, .nojekyll
"""
import os, re, sys, shutil, json, html

RAW, OUT, SITE = sys.argv[1], sys.argv[2], sys.argv[3].rstrip('/')
TEXT = ('.html', '.js', '.css', '.json', '.txt', '.svg')
RT = re.compile(rb'<!-- frame-runtime -->.*?<!-- /frame-runtime -->', re.S)
ART = re.compile(rb'https://claude\.ai/(?:public/)?artifacts?/')

HEAD = '''<meta charset=utf8>
<title>קודשא · Kudsha: סידור, פרשה, גמרא והלכה בביאור פשוט</title>
<meta name="description" content="קודשא: לימוד תורה בעברית, אנגלית וספרדית. סידור, פרשת השבוע, חוק לישראל, הלכה, משנה וגמרא בביאור משולב, חסידות, מוסר וסיפורי צדיקים. Kudsha: Torah learning in Hebrew, English and Spanish.">
<meta name="theme-color" content="#0C1626">
<link rel="icon" type="image/png" href="brand/icon.png">
<link rel="apple-touch-icon" href="pwa/192.png">
<link rel="manifest" href="manifest.webmanifest">
<script>/* the site can send reminders (sw.js, cal/) */window.KD_SITE=1</script>
<link rel="canonical" href="{site}/">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Kudsha · קודשא">
<meta property="og:title" content="קודשא · Kudsha">
<meta property="og:description" content="סידור, פרשה, גמרא והלכה, והביאור הפשוט שזור בתוך הדברים · Siddur, parasha, Gemara and halacha, with a plain explanation woven in">
<meta property="og:image" content="{site}/pwa/share.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Kudsha · קודשא">
<meta property="og:url" content="{site}/">
<meta name="twitter:card" content="summary_large_image">
'''

LAYER = r'''<script id="kd-web">/* kd-web: web-site layer (deep links + shareable section URLs). Added by the site build, not part of the app. */
(function(){
 if('serviceWorker' in navigator)addEventListener('load',function(){navigator.serviceWorker.register('sw.js').catch(function(){});
  /* reading without a connection: keep what was opened; for a returning or installed user also the siddur, bentching and Tehillim */
  setTimeout(function(){navigator.serviceWorker.ready.then(function(r){var d=0,n=navigator.connection||{};try{d=(JSON.parse(localStorage.getItem('home:p')||'{}').days||[]).length}catch(e){}
   r.active.postMessage({kd:'keep',urls:performance.getEntriesByType('resource').map(function(x){return x.name}),core:!n.saveData&&(d>1||matchMedia('(display-mode:standalone)').matches)})})},9000)});
 var H=history,ps=H.pushState.bind(H),rs=H.replaceState.bind(H),base=location.pathname;
 function M(){return window.kdShell&&kdShell.map}
 function keyFor(src){var m=M(),k;if(!m||!src)return null;src=src.split('#')[0].replace(/^.*?\/(s\/)/,'$1');
  for(k in m){var p=(m[k].p||'').split('?')[0];if(p&&src.split('?')[0]===p)return m[k].u||k}return null}
 H.pushState=function(st,t,u){if(st&&st.kdshell&&(u===''||u==null)){try{var f=document.getElementById('shell-f'),k=f&&keyFor(f.getAttribute('src'));if(k){var h=(f.getAttribute('src').split('#')[1]||'');u=base+'?a='+encodeURIComponent(k)+(h?'#'+h:'')}}catch(e){}}return ps(st,t,u)};
 window.addEventListener('popstate',function(){setTimeout(function(){if(!document.getElementById('shell-f')&&location.search)rs(null,'',base)},0)});
 var q=new URLSearchParams(location.search).get('a');if(!q)return;
 var h=location.hash,n=0;rs(null,'',base);
 (function go(){var m=M();if(!m){if(++n<100)setTimeout(go,100);return}
  var s=m[q];if(!s){for(var k in m){if(m[k].n===q||k==='kd-'+q){s=m[k];break}}}
  if(s)kdShell.open(s,/^#[\w\-%.=]*$/.test(h)?h:'')})();
})();</script>
'''

# a link that was shared or found in a search opens a section before the welcome: use the reader's own language, not always Hebrew
LANG = b"<script>try{if(self===top&&%s!localStorage.getItem('lang')){var l=(navigator.language||'').slice(0,2);l=l==='es'?'es':l==='he'||l==='iw'?'he':'en';['lang','m39-lang','kash-lang','dh-lang'].forEach(function(k){localStorage.setItem(k,l)})}}catch(e){}</script>"
VIEW = b'<meta name="viewport" content="width=device-width,initial-scale=1">'
CHARSET = re.compile(rb'<meta charset=[^>]*>', re.I)
def section(b):
    add = LANG % b'' + (b'' if re.search(rb'name="?viewport', b[:200000], re.I) else VIEW)
    return CHARSET.sub(lambda m: m.group(0) + add, b, count=1) if CHARSET.search(b[:4000]) else b

def rewrite(b):
    b = RT.sub(b'', b, count=1)
    return ART.sub((SITE + '/?a=').encode(), b)

os.makedirs(OUT, exist_ok=True)
pages = []
for root, _, files in os.walk(RAW):
    for fn in files:
        src = os.path.join(root, fn); rel = os.path.relpath(src, RAW)
        dst = os.path.join(OUT, rel); os.makedirs(os.path.dirname(dst), exist_ok=True)
        if fn.endswith(TEXT):
            b = rewrite(open(src, 'rb').read())
            if rel == 'index.html':
                t = b.decode('utf-8')
                t = t.replace('<html>', '<html lang="he">', 1)
                t = t.replace('<meta charset=utf8>', HEAD.format(site=SITE) + (LANG % b"/[?&]a=/.test(location.search)&&").decode(), 1)
                t = t.replace('\n<title>קודשא</title>', '', 1)
                i = t.rfind('</body>')
                t = t[:i] + LAYER + t[i:] if i > 0 else t + '\n' + LAYER
                b = t.encode('utf-8')
            elif fn == 'index.html' and rel.startswith('s/'):
                b = section(b)
            open(dst, 'wb').write(b)
            if fn == 'index.html' and rel.startswith('s/'): pages.append(rel)
        else:
            shutil.copyfile(src, dst)

# files that exist only on the site: install manifest, icons, notification worker, reminder calendars
shutil.copytree(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'web'), OUT, dirs_exist_ok=True)

host = SITE.split('://', 1)[1].split('/')[0]
if not host.endswith('github.io'): open(os.path.join(OUT, 'CNAME'), 'w').write(host + '\n')
open(os.path.join(OUT, '.nojekyll'), 'w').write('')
open(os.path.join(OUT, 'robots.txt'), 'w').write('User-agent: *\nAllow: /\nSitemap: %s/sitemap.xml\n' % SITE)
urls = [SITE + '/'] + [SITE + '/' + p for p in sorted(pages)]
open(os.path.join(OUT, 'sitemap.xml'), 'w').write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + ''.join('<url><loc>%s</loc></url>\n' % html.escape(u) for u in urls) + '</urlset>\n')
open(os.path.join(OUT, '404.html'), 'w').write('<!doctype html><meta charset=utf-8><title>קודשא</title><meta http-equiv="refresh" content="0;url=%s/"><a href="%s/">קודשא · Kudsha</a>\n' % (SITE, SITE))
print('built', OUT, len(pages), 'section pages')
