#!/usr/bin/env python3
"""Accurate Shabbat times + Shabbat reminder for the Kudsha home app.
Usage: apply.py APP_DIR   (APP_DIR holds the LIVE index.html and kx/kx.js; both are edited in place)
Every edit must match exactly once, otherwise nothing is written. No file is added to the app. Safe to run twice."""
import os, re, sys
here = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'src'); app = sys.argv[1]
src = lambda n: open(os.path.join(here, n), encoding='utf-8').read().rstrip('\n')
rd = lambda p: open(os.path.join(app, p), encoding='utf-8', newline='').read()
h, k = rd('index.html'), rd('kx/kx.js')
if 'id="kd-shabbat"' in h: print('already applied'); sys.exit(0)
def one(t, a, b, what):
    if t.count(a) != 1: sys.exit('STOP, nothing written: %s found %d times' % (what, t.count(a)))
    return t.replace(a, b)
def cut(t, a, z, b, what):
    if t.count(a) != 1: sys.exit('STOP, nothing written: %s found %d times' % (what, t.count(a)))
    i = t.index(a); j = t.index(z, i); return t[:i] + b + t[j:]
# --- index.html ---
h = one(h, "'Africa/Johannesburg',0]];\nfunction remCity", "'Africa/Johannesburg',0]\n" + src('cities.js') + "];\nfunction remCity", 'city list')
h = one(h, "['jer','ירושלים','Jerusalem',31.778,35.235,'Asia/Jerusalem',1]", "['jer','ירושלים','Jerusalem',31.78,35.17,'Asia/Jerusalem',1,40,830]", 'Jerusalem')
h = one(h, "['tlv','תל אביב','Tel Aviv',32.08,34.78,'Asia/Jerusalem',1]", "['tlv','תל אביב','Tel Aviv',32.08,34.78,'Asia/Jerusalem',1,22,60]", 'Tel Aviv')
h = one(h, "['hfa','חיפה','Haifa',32.794,34.99,'Asia/Jerusalem',1]", "['hfa','חיפה','Haifa',32.794,34.99,'Asia/Jerusalem',1,30,450]", 'Haifa')
h = one(h, "34.791,'Asia/Jerusalem',1]", "34.791,'Asia/Jerusalem',1,22,320]", "Be'er Sheva")
# a time zone that is not in the list: the city with the same clock, not Jerusalem
h = one(h, "c=CITIES.filter(function(x){return x[5]===tz})[0]||CITIES[0]}return c}", "c=CITIES.filter(function(x){return x[5]===tz})[0];if(!c)try{var n=new Date(),q=function(z){return n.toLocaleString('en-GB',{timeZone:z})},w=n.toLocaleString('en-GB');c=CITIES.filter(function(x){return q(x[5])===w})[0]}catch(e){}c=c||CITIES[0]}return c}", 'remCity')
h = cut(h, "/* Sunrise and sunset, NOAA solar equations", "function remTime(", src('sun.js') + '\n', 'sunUTC')
h = one(h, "sunUTC:sunUTC,weekPar:weekPar};", "sunUTC:sunUTC,weekPar:weekPar,loc:kdLoc,shabTimes:shabTimes,candleMin:candleMin};", 'kdX')
h = one(h, "[T('שקיעה','Sunset'),s[1]],", "[T('שקיעה','Sunset'),Math.floor(s[1])],", 'home sunset')
h = one(h, "[T('צאת הכוכבים','Nightfall'),s[1]+0.225*sh]];h+='<dl>'", "[T('צאת הכוכבים','Nightfall'),s[1]+0.225*sh]],dw=d.getDay(),sb=dw>4?shabTimes(d,c):null;if(sb&&dw===5)z.splice(9,0,[T('הדלקת נרות שבת','Shabbat candle lighting'),sb.cin]);if(sb&&dw===6)z.push([T('צאת השבת','Shabbat ends'),sb.out],[T('צאת השבת לרבנו תם','Shabbat ends, Rabbeinu Tam'),sb.rt]);h+='<dl>'", 'home times list')
h = one(h, '"Nightfall": "Salida de las estrellas",', '"Nightfall": "Salida de las estrellas", "Shabbat candle lighting": "Velas de Shabat", "Shabbat ends": "Fin de Shabat", "Shabbat ends, Rabbeinu Tam": "Fin de Shabat, Rabenu Tam",', 'Spanish words')
h = one(h, "tg('nl','הדלקת נרות ושבת','Candle lighting and Shabbat')", "'<div class=\"tg\"><span>'+esc(T('הדלקת נרות ושבת','Candle lighting and Shabbat'))+'</span><button type=\"button\" data-st=\"s:nl:'+(st.nl===false?'1':'')+'\" aria-pressed=\"'+(st.nl!==false)+'\">'+(st.nl===false?T('כבוי','Off'):T('פעיל','On'))+'</button></div>'", 'settings switch')
h = one(h, "var L=['.top','#kd-fav',", "var L=['.top','#kd-shab','#kd-fav',", 'home order')
h = one(h, "jnb:'Africa/Johannesburg'};", "jnb:'Africa/Johannesburg'};((window.kdX&&kdX.CITIES)||[]).forEach(function(x){CTZ[x[0]]=x[5]});", 'city clocks')
h = one(h, '<script src="kx/guide.js" id="kd-guide-js"></script>', src('shabbat.html') + '\n<script src="kx/guide.js" id="kd-guide-js"></script>', 'place of the new block')
# --- kx/kx.js, the "Times by location" screen ---
k = cut(k, "function locObj(){", "var zday=0;", """function locObj(){if(X.loc){var a=X.loc();if(a[0]==='custom'&&!a[2])a[1]=a[2]=t('מיקום שלי','My location','Mi ubicación');var s=ld('loc',null);if(s&&s.id==='custom'&&!s.lat&&!s.lon&&a[0]!=='custom')return ['custom','','',0,0,s.tz||'UTC',0];return a}return X.remCity()}
""", 'locObj')
k = one(k, "'Puesta del sol',s[1]],", "'Puesta del sol',Math.floor(s[1])],", 'sunset row')
k = one(k, "c=locObj(),d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()+zday);", "c=locObj(),d=new Date();try{var pz={};new Intl.DateTimeFormat('en-US',{timeZone:c[5],year:'numeric',month:'numeric',day:'numeric'}).formatToParts(d).forEach(function(p){pz[p.type]=+p.value});d=new Date(pz.year,pz.month-1,pz.day)}catch(e){}d.setHours(12,0,0,0);d.setDate(d.getDate()+zday);", 'date at the place')
i = k.index("  /* Shabbat */\n"); j = k.index("  el.innerHTML=h;wire(el,d)});", i)
k = k[:i] + src('kx-shabbat.js') + '\n' + k[j:]
k = one(k, "q('#kz-c').onchange=function(){var v=this.value;", "if(q('#kz-m'))q('#kz-m').onchange=function(){try{if(+this.value)localStorage.setItem('kd_cm',this.value);else localStorage.removeItem('kd_cm')}catch(e){}draw()};\n  q('#kz-c').onchange=function(){var v=this.value,kd=window.__kd,ct=X.CITIES.filter(function(x){return x[0]===v})[0];if(ct&&kd){kd.P.me.city=v;kd.stg().il=ct[6]?'il':'di';kd.save();setTimeout(function(){kd.render()},0)}", 'city choice')
k = one(k, "lat:la,lon:lo,tz:tz});draw()}}", "lat:la,lon:lo,tz:tz,mc:(window.__kd&&__kd.P.me&&__kd.P.me.city)||''});draw()}}", 'own location')
for p, t in (('index.html', h), ('kx/kx.js', k)): open(os.path.join(app, p), 'w', encoding='utf-8', newline='').write(t)
print('applied')
