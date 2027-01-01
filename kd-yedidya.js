/* kd-yedidya: Yedidya in the app. One file for the home page and for sections (s/<name>/ loads ../../kd-yedidya.js).
   He appears at the entrance, on the closing screen after learning, and in s/maasiyot. Never in prayer, Zohar or Sod.
   Off switch: settings, or the link under a film. Key kd_yd = "off". On fast days and 1-10 Av he rests by himself.
   To add an episode: upload N-he/en/es.mp4 + pN.jpg as app assets, add the ids to B, the same files to lib/yedidya/e/ in kudsha-torah-web, and a line to EP. */
(function(){
if(window.kdYed)return;
var D=document,R=D.documentElement,ME=(D.currentScript&&D.currentScript.src||'').replace(/[^\/]*$/,'');
var APP=/(^|\.)claudeusercontent\.com$/.test(location.hostname);
/* asset ids in the app; the site reads lib/yedidya/e/<name> */
var B=/*IDS*/{"1-he.mp4":"6867ff6d57801536d4024a128fc1d2c5","1-en.mp4":"dc8a70c1917244439feb50376afa1e1c","1-es.mp4":"9069e8fe75fbe6f8ce6a833b099a7c7d","2-he.mp4":"17ddbef73875acc2f16f1907230beefd","2-en.mp4":"6f2112feb7100c07295f58b21cccd705","2-es.mp4":"bbfdcc4befa60d3a61a0ee4e829fc5f4","3-he.mp4":"e20bce09a91e4a87fc822bf736b271cb","3-en.mp4":"61e209a8946b0ac7ae642fc5d3ab6ec3","3-es.mp4":"3617ba7c71773d1e02da447f04a0e12f","4-he.mp4":"f4f64494910842a1bfeedec3bbae451a","4-en.mp4":"6d0cc37b1ac8e0d1dec1a86374d5c309","4-es.mp4":"ab417a6fb410a5e62187e3e5a6d7749d","5-he.mp4":"f7a8b69ee9cf4dc7a6a9ff5ecab8fab3","5-en.mp4":"63b40332356657ed20f0387e18bf935c","5-es.mp4":"75b0048e17c3962b29aff875f77baee6","6-he.mp4":"9cb0305d20f8d5dab26a6dcbc175d514","6-en.mp4":"ff6fab342e587a690af4903bf6c4e510","6-es.mp4":"53233bf5419fdd8e163a5805bdcef255","p1.jpg":"89ed3d4629befb407a7ee1f5b2a6c06f","p2.jpg":"e9ff8825e7cc7cd02d450303bdbb2025","p3.jpg":"817949c4f7551a533d50f1cd8cebdc79","p4.jpg":"ca527dcd4a827f40c149f1515c9ffe7a","p5.jpg":"b26f1eb7ea635daba8443cecbc5cba28","p6.jpg":"2c1ee0d5a89192fa367be689822facc8","face.jpg":"3bc74189cc2aaf317fd7cfc30557c24c","7-he.mp4":"170c99713aa9fd8fe1daf3bc446068d0","7-en.mp4":"e70ddcba862088a23cf5d895bd678ea5","7-es.mp4":"68c9dba222756a5fdc40bf7253e1ab4f","8-he.mp4":"67e50b045d323c48446178a6f8aba799","8-en.mp4":"97ab3423012a1fe2c187f9e1891df3d6","8-es.mp4":"cae64aa2847a03bc0af4b1be903e9e06","9-he.mp4":"087b81e7e951c1d1b1e9e53159e51e74","9-en.mp4":"dda82814535860d2eaa09d3542603157","9-es.mp4":"a34ae11b4439139acaa407c47d080e39","10-he.mp4":"111a2ac2640d20046e2dffb85c429c49","10-en.mp4":"b238bb679446cad4c49aa4b6b96c8058","10-es.mp4":"673c24bd37d80fbbb73276fc8197279e","p7.jpg":"2cdb174e220502fcbfcc0eda555e7e40","p8.jpg":"475116df937e80b24bfc86b08f1b1a98","p9.jpg":"e5a7233dcbc91172427fdb80a972a4f5","p10.jpg":"0c7bd148e1709a81784d6348e7715582"}/*END*/;
var EP=[
{n:1,t:['הפתית האחד־עשר','The Eleventh Crumb','La miga número once'],m:['בדיקת חמץ','Searching for chametz','La búsqueda del jametz'],
 a:['בליל ארבעה עשר בניסן בודקים את החמץ לאור הנר','On the night of the 14th of Nisan we search for chametz by candlelight','La noche del 14 de Nisán se busca el jametz a la luz de una vela'],r:['משנה פסחים א, א','Mishnah Pesachim 1:1','Mishná Pesajim 1:1']},
{n:2,t:['לקום כמו אריה','Up Like a Lion','Levantarse como un león'],m:['השכמת הבוקר','Rising in the morning','Levantarse por la mañana'],
 a:['מתגברים כארי לקום בבוקר לעבודת הבורא','In the morning, rise with the strength of a lion to serve the Creator','Por la mañana, levántate con la fuerza de un león para servir al Creador'],r:['שולחן ערוך, אורח חיים א, א','Shulchan Aruch, Orach Chaim 1:1','Shulján Aruj, Oraj Jaim 1:1']},
{n:3,t:['לקראת האורחים','Running to the Guests','Al encuentro de los invitados'],m:['הכנסת אורחים','Welcoming guests','Recibir invitados'],
 a:['״וירץ לקראתם״\nיוצאים אל האורח בשמחה','“He ran to meet them”\nGo out to your guest with joy','«Corrió a su encuentro»\nSal con alegría a recibir a tu invitado'],r:['בראשית יח, ב','Genesis 18:2','Bereshit 18:2']},
{n:4,t:['שלוש פסיעות','Three Steps Back','Tres pasos atrás'],m:['כבוד המתפלל','Respect for someone praying','Respeto por quien está rezando'],
 a:['לפני שפוסעים לאחור, מביטים מי עומד מאחור\nאם הוא עדיין מתפלל, ממתינים','Before stepping back, see who is behind you\nIf he is still praying, wait','Antes de dar los pasos atrás, mira quién está detrás\nSi todavía está rezando, espera'],r:['שולחן ערוך, אורח חיים קב, ה','Shulchan Aruch, Orach Chaim 102:5','Shulján Aruj, Oraj Jaim 102:5']},
{n:5,t:['ערב שבת','Erev Shabbat','La víspera de Shabat'],m:['ההכנה לשבת','Preparing for Shabbat','Prepararse para Shabat'],
 a:['״מי שטרח בערב שבת\nיאכל בשבת״','“One who prepares on Erev Shabbat\nwill eat on Shabbat”','«Quien se esfuerza en la víspera de Shabat\ncomerá en Shabat»'],r:['עבודה זרה ג ע״א','Avodah Zarah 3a','Avodá Zará 3a']},
{n:6,t:['יד פנויה','A Free Hand','Una mano libre'],m:['גמילות חסדים','Acts of kindness','Actos de bondad'],
 a:['היום נחזיק את הדלת\nלמי שידיו מלאות','Today, hold a door\nfor someone whose hands are full','Hoy, sostén la puerta\na quien tiene las manos ocupadas'],r:['רמב״ם, הלכות אבל יד, א','Rambam, Laws of Mourning 14:1','Rambam, Leyes del duelo 14:1']},
{n:7,t:['הכפפה המנופפת','The Waving Glove','El guante que saluda'],m:['השבת אבדה','Returning a lost item','Devolver un objeto perdido'],
 a:['ראינו למי נפל חפץ?\nנעצור ונחזיר אותו','Did you see who dropped it?\nStop and give it back','¿Viste a quién se le cayó?\nDetente y devuélveselo'],r:['דברים כב, ג','Deuteronomy 22:3','Devarim 22:3']},
{n:8,t:['בפעם הבאה, אורז','Next Time, Rice','La próxima vez, arroz'],m:['צדקה','Tzedakah','Tzedaká'],
 a:['נבדוק מה חסר באיסוף המזון הקהילתי\nונוסיף מצרך אחד','Find out what the community food drive is missing\nand add one item','Averigua qué falta en la colecta de alimentos de la comunidad\ny agrega un producto'],r:['דברים טו, ח','Deuteronomy 15:8','Devarim 15:8']},
{n:9,t:['רק כוס מים','Just a Glass of Water','Solo un vaso de agua'],m:['כיבוד אב ואם','Honoring father and mother','Honrar al padre y a la madre'],
 a:['נשאל את אבא או אמא מה ישמח אותם עכשיו\nונעשה את מה שביקשו','Ask your father or mother what would make them happy now\nand do what they asked','Pregunta a tu padre o a tu madre qué les alegraría ahora\ny haz lo que te pidan'],r:['שולחן ערוך, יורה דעה רמ, ד','Shulchan Aruch, Yoreh Deah 240:4','Shulján Aruj, Yoré Deá 240:4']},
{n:10,t:['החשוד כבר מנקה','The Suspect Is Mopping','El sospechoso ya limpia'],m:['לדון לכף זכות','Judging favorably','Juzgar para bien'],
 a:['לפני שמאשימים\nנעצור ונבדוק מה באמת ראינו','Before you blame anyone\nstop and check what you really saw','Antes de culpar a alguien\ndetente y comprueba qué viste realmente'],r:['פרקי אבות א, ו','Pirkei Avot 1:6','Pirkei Avot 1:6']}];
var TX={
moment:['רגע עם ידידיה','A moment with Yedidya','Un momento con Yedidya'],
strip:['הקצרים של ידידיה','Yedidya’s short films','Los cortos de Yedidya'],
hello:['אני ידידיה\nניפגש כאן, בכניסה','I’m Yedidya\nI’ll meet you here, at the door','Soy Yedidya\nNos vemos aquí, en la entrada'],
play:['לצפייה בסרטון','Watch the film','Ver el video'],doit:['למעשה','In practice','En la práctica'],more:['עוד סרטון','Another film','Otro video'],close:['סגירה','Close','Cerrar'],
hide:['להסתיר את ידידיה','Hide Yedidya','Ocultar a Yedidya'],hid:['ידידיה הוסתר\nאפשר להחזיר אותו בהגדרות','Yedidya is hidden\nYou can bring him back in Settings','Yedidya está oculto\nPuedes volver a mostrarlo en Ajustes'],
err:['הסרטון לא נטען\nבדקו את החיבור ונסו שוב','The film did not load\nCheck your connection and try again','El video no se cargó\nRevisa tu conexión e inténtalo de nuevo'],
setH:['ידידיה','Yedidya','Yedidya'],setT:['להציג את ידידיה באפליקציה','Show Yedidya in the app','Mostrar a Yedidya en la aplicación'],setS:['בכניסה, בסיום הלימוד ובהלכות מעשיות','At the entrance, after learning and in practical halacha','En la entrada, al terminar de estudiar y en halajá práctica'],on:['פעיל','On','Activo'],off:['כבוי','Off','Apagado']};
function lang(){var l=(window.__kd&&window.__kd.L)||R.lang||'he';l=String(l).slice(0,2);return l==='en'?1:l==='es'?2:0}
function T(k,d){return TX[k][lang()].replace('{d}',d)}
function url(f){return APP&&B[f]?'/_blob/'+B[f]:ME+'lib/yedidya/e/'+f}
function isOff(){try{return localStorage.getItem('kd_yd')==='off'}catch(e){return false}}
/* fast days and the first ten days of Av */
function rest(d){try{var p={};new Intl.DateTimeFormat('en-u-ca-hebrew',{day:'numeric',month:'long',timeZone:'UTC'}).formatToParts(new Date(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate(),12))).forEach(function(x){p[x.type]=x.value});
 var m=p.month,n=+p.day,w=d.getDay();
 if(/^Tish/.test(m))return n===10||(n===3&&w!==6)||(n===4&&w===0);
 if(/^Tevet/.test(m))return n===10;
 if(/^Adar( II)?$/.test(m))return (n===13&&w!==6)||(n===11&&w===4);
 if(/^Tam/.test(m))return (n===17&&w!==6)||(n===18&&w===0);
 if(/^Av$/.test(m))return n<=10}catch(e){}return false}
function on(){return !isOff()&&!rest(new Date())}
function cls(){R.classList.toggle('kdt-yoff',!on())}
function set(v){try{v?localStorage.removeItem('kd_yd'):localStorage.setItem('kd_yd','off')}catch(e){}cls()}
/* Friday: Erev Shabbat. The chametz film only from Purim to Pesach. k: 0 entrance, 1 closing screen */
function pick(k){var d=new Date(),h='';if(d.getDay()===5&&!k)return EP[4];try{h=new Intl.DateTimeFormat('en-u-ca-hebrew',{day:'numeric',month:'long'}).format(d)}catch(e){}
 var n=+(/\d+/.exec(h)||[0])[0],pes=/Adar(?! I\b)/.test(h)&&n>14||/Nisan/.test(h)&&n<15,a=EP.filter(function(e){return e.n!==5&&(e.n!==1||pes)}),i=Math.floor((Date.now()-d.getTimezoneOffset()*6e4)/864e5);return a[(i+(k||0)*2)%a.length]}
function el(t,c,x){var e=D.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function lines(p,x){String(x).split('\n').forEach(function(s){p.append(el('span','',s))});return p}
function btn(c,x,f){var b=el('button',c,x);b.type='button';b.onclick=function(e){e.stopPropagation();f(e)};return b}
function img(f,w,h){var i=el('img');i.src=url(f);i.alt='';i.width=w;i.height=h;i.decoding='async';return i}
var TRI='<svg viewBox="0 0 38 38" aria-hidden="true"><circle cx="19" cy="19" r="18" fill="#0E2142" fill-opacity=".82" stroke="#E3BC6A" stroke-width="1.5"/><path d="M15 11.5v15l12-7.5z" fill="#FFF6E2"/></svg>';
var S=el('style');S.id='kd-yedidya-css';S.textContent=`
html.kdt-yoff #kd-yd.kd-yd,html.kdt-yoff #kd-yd,html.kdt-yoff .yedi,html.kdt-yoff .kdt-ystrip,html.kdt-yoff .kdyj{display:none!important}
.kdt-say img.kdt-yface{width:104px;height:104px;object-fit:cover;margin:0 0 18px}
#kd-tut-e button.kdt-yrow{display:grid;grid-template-columns:54px 1fr 36px;gap:11px;align-items:center;width:100%;max-width:440px;margin:18px auto 0;padding:9px 12px;border:1px solid var(--fr);border-radius:18px;background:rgba(var(--veil),.72);color:var(--ink);text-align:start;opacity:0;animation:kdtw .8s forwards}
html[data-theme=light] #kd-tut-e button.kdt-yrow{border-color:#A87A22}
#kd-tut-e .kdt-yrow img{width:54px;height:54px;margin:0;border:1.5px solid var(--gold);border-radius:50%;object-fit:cover}
.kdt-yrow b{display:block;font:700 16.5px/1.3 "Frank Ruhl Libre",serif;color:var(--gold)}
.kdt-yrow small{display:block;margin-top:2px;font:400 16px/1.35 Heebo,Arial,sans-serif;color:var(--ink)}
.kdt-yrow svg{display:block;width:36px;height:36px}
#kd-tut-e[data-at=h] button.kdt-yrow{grid-template-columns:42px 1fr 32px;margin-top:12px;padding:5px 12px}#kd-tut-e[data-at=h] .kdt-yrow img{width:42px;height:42px}#kd-tut-e[data-at=h] .kdt-yrow svg{width:32px;height:32px}#kd-tut-e[data-at=h] .kdt-yrow small{display:none}
@media(max-height:900px){#kd-tut-e[data-at=h] .kdt-beat{padding:74px 30px 26px}#kd-tut-e[data-at=h] .kdt-say{padding:0 0 12px}#kd-tut-e[data-at=h] .kdt-sum{margin-top:6px}#kd-tut-e[data-at=h] .kdt-say p{margin-bottom:.3em}#kd-tut-e[data-at=h] .kdt-chl{margin-top:12px}#kd-tut-e[data-at=h] .kdt-q0{margin-top:12px}}
@media(max-height:720px){#kd-tut-e[data-at=h] .kdt-beat{padding:70px 26px 20px}#kd-tut-e[data-at=h] .kdt-led{padding:5px 14px}#kd-tut-e[data-at=h] .kdt-led dt{font-size:16px}#kd-tut-e[data-at=h] button.kdt-yrow{margin-top:8px;padding:3px 10px}#kd-tut-e[data-at=h] .kdt-chl{margin-top:6px}#kd-tut-e[data-at=h] .kdt-chl span{line-height:1.25}#kd-tut-e[data-at=h] .kdt-opt{gap:7px}}
@media(max-height:720px){.kdt-say img.kdt-yface{width:72px;height:72px;margin-bottom:10px}#kd-tut-e button.kdt-yrow{grid-template-columns:42px 1fr 34px;gap:10px;margin-top:8px;padding:5px 10px}#kd-tut-e .kdt-yrow img{width:42px;height:42px}.kdt-yrow svg{width:34px;height:34px}.kdt-yrow small{font-size:15px}}
#kdt-yp.kdt-yo{position:fixed;inset:0;z-index:2147483000;box-sizing:border-box;display:flex;overflow-y:auto;overscroll-behavior:contain;padding:calc(14px + env(safe-area-inset-top,0px)) 16px calc(14px + env(safe-area-inset-bottom,0px));background:#081022;color:#FFF9EA;text-align:center;font:400 17px/1.5 Heebo,Arial,sans-serif}
#kdt-yp.kdt-yo *{box-sizing:border-box}
#kdt-yp.kdt-yo .kdt-yin{margin:auto;width:100%;max-width:440px;display:grid;justify-items:center;gap:10px}
#kdt-yp.kdt-yo h2::before,#kdt-yp.kdt-yo h2::after{content:none}
#kdt-yp.kdt-yo h2{display:block;margin:0;padding:0;border:0;font:700 26px/1.25 "Frank Ruhl Libre",serif;color:#F0C868;text-wrap:balance}
#kdt-yp.kdt-yo h2 small{display:block;font:400 16px/1.4 Heebo,Arial,sans-serif;color:#DDE3F2}
#kdt-yp.kdt-yo video{display:block;height:min(52vh,600px);height:min(52dvh,600px);aspect-ratio:9/16;max-width:100%;border:1px solid #C9A24E;border-radius:16px;background:#000;object-fit:cover}
#kdt-yp.kdt-yo p{margin:0}#kdt-yp.kdt-yo p span{display:block}
#kdt-yp.kdt-yo .kdt-yact{font:700 19px/1.4 "Frank Ruhl Libre",serif;text-wrap:balance}
#kdt-yp.kdt-yo .kdt-ysrc{font-size:15px;color:#DDE3F2}
#kdt-yp.kdt-yo .kdt-ybs{display:grid;grid-template-columns:1fr 1fr;gap:10px;width:100%;margin-top:4px}
#kdt-yp.kdt-yo button{margin:0;min-height:50px;padding:6px 14px;border:1.5px solid #E3BC6A;border-radius:25px;background:linear-gradient(#1E4676,#0E2142);color:#FFF9EA;font:700 18px/1.2 "Frank Ruhl Libre",serif;cursor:pointer;-webkit-appearance:none;appearance:none;box-shadow:none}
#kdt-yp.kdt-yo button.kdt-ymain{min-width:150px;background:linear-gradient(#FBE7AB,#E8BF63 55%,#CFA147);border-color:#8A6414;color:#2A1C05}
#kdt-yp.kdt-yo button.kdt-yhide{min-height:44px;border:0;background:none;color:#DDE3F2;font:400 16px/1.3 Heebo,Arial,sans-serif;text-decoration:underline;text-underline-offset:4px}
#kdt-yp.kdt-yo button:focus-visible,.kdt-ystrip button:focus-visible{outline:3px solid #F0C868;outline-offset:3px}
.kdt-ystrip{margin:18px 0 6px}
.kdt-ystrip h2{margin:0 0 10px;font-size:1.25rem}
.kdt-ystrip div{display:flex;align-items:flex-start;gap:12px;overflow-x:auto;padding:2px 2px 10px;scroll-snap-type:x proximity;-webkit-overflow-scrolling:touch}
.kdt-ystrip button{flex:0 0 132px;margin:0;padding:0;border:0;background:none;color:inherit;text-align:start;cursor:pointer;scroll-snap-align:start;font:inherit;box-shadow:none}
.kdt-ystrip i{position:relative;display:block;border:1px solid var(--gold,#C9A24E);border-radius:14px;overflow:hidden;line-height:0}
.kdt-ystrip i img{display:block;width:100%;height:auto;aspect-ratio:3/4;object-fit:cover;object-position:50% 30%}
.kdt-ystrip i svg{position:absolute;inset-inline-end:8px;bottom:8px;width:36px;height:36px}
.kdt-ystrip b{display:block;margin-top:8px;font-family:"Frank Ruhl Libre",serif;font-weight:700;font-size:1.08rem;line-height:1.25}
.kdt-ystrip small{display:block;margin-top:2px;font-size:.92rem;line-height:1.35;color:var(--muted,inherit)}
@media(max-height:700px){#kdt-yp.kdt-yo .kdt-yin{gap:6px}#kdt-yp.kdt-yo video{height:min(42vh,600px)}#kdt-yp.kdt-yo h2{font-size:22px}#kdt-yp.kdt-yo .kdt-yact{font-size:17px;line-height:1.3}}
@media(min-width:900px){#kdt-yp.kdt-yo video{height:min(48vh,640px)}.kdt-ystrip button{flex-basis:142px}.kdt-ystrip div{justify-content:safe center}.kdt-ystrip h2{text-align:center}}
@media(prefers-reduced-motion:reduce){#kd-tut-e button.kdt-yrow{opacity:1}}`;
D.head.appendChild(S);
/* the nigun waits while he speaks */
function nig(){var d=D;try{if(!d.getElementById('nigfab')&&parent!==window)d=parent.document}catch(e){}var f=d.getElementById('nigfab'),p=d.getElementById('nig-p');return f&&p?{on:function(){return f.classList.contains('on')},go:function(){p.click()}}:null}
/* iPhone cannot stream an app asset: it is fetched whole, then played */
function src(v,u,no){var ios='GestureEvent' in window||/iP(ad|hone|od)/.test(navigator.userAgent);if(u.indexOf('/_blob/')||!ios){v.src=u;return}
 fetch(u).then(function(r){if(!r.ok)throw 0;return r.arrayBuffer()}).then(function(a){if(!v.isConnected)return;v.src=v.kdu=URL.createObjectURL(new Blob([a],{type:'video/mp4'}));var p=v.play();if(p)p.catch(function(){})}).catch(no)}
var O=null;
function play(e){if(O)return;var from=D.activeElement,n=nig(),was=!!(n&&n.on()),v,host=D.getElementById('kd-tut-e')||D.body,ov=D.documentElement.style.overflow;
 if(was)n.go();
 O=el('div');O.id='kdt-yp';O.className='kdt-yo';O.setAttribute('role','dialog');O.setAttribute('aria-modal','true');O.dir=lang()?'ltr':'rtl';O.lang=['he','en','es'][lang()];
 O.addEventListener('click',function(x){x.stopPropagation();if(x.target===O)shut()});
 var w=el('div','kdt-yin');O.append(w);host.append(O);R.style.overflow='hidden';
 function stop(){if(v){v.pause();if(v.kdu)URL.revokeObjectURL(v.kdu);v.removeAttribute('src')}}
 function shut(){stop();O.remove();O=null;removeEventListener('keydown',key,true);R.style.overflow=ov;if(was&&!n.on())n.go();if(from&&from.focus&&from.isConnected)from.focus({preventScroll:true})}
 function key(x){if(x.key==='Escape'){x.stopPropagation();x.preventDefault();shut()}else if(x.key==='Tab'){var a=[].slice.call(O.querySelectorAll('button,video')),i=a.indexOf(D.activeElement);x.stopPropagation();x.preventDefault();a[(i+(x.shiftKey?-1:1)+a.length)%a.length].focus()}}
 function show(e){stop();w.replaceChildren();var L=lang();O.setAttribute('aria-label',e.t[L]);
  var h=el('h2',null,e.t[L]);h.append(el('small',null,e.m[L]));v=el('video');v.controls=true;v.playsInline=true;v.setAttribute('playsinline','');v.preload='auto';v.poster=url('p'+e.n+'.jpg');v.setAttribute('aria-label',e.t[L]);
  var bad=function(){if(v.isConnected&&!w.querySelector('.kdt-yerr'))v.after(lines(el('p','kdt-yerr'),T('err')))},me=v;v.addEventListener('error',function(){if(me===v&&v.getAttribute('src'))bad()});
  var g=el('div','kdt-ybs');g.append(btn('kdt-ymain',T('close'),shut),btn('',T('more'),function(){show(EP[(EP.indexOf(e)+1)%EP.length])}));
  w.append(h,v,lines(el('p','kdt-yact'),e.a[L]),el('p','kdt-ysrc',e.r[L]),g,btn('kdt-yhide',T('hide'),function(){stop();set(false);w.replaceChildren(lines(el('p','kdt-yact'),T('hid')),btn('kdt-ymain',T('close'),shut));w.lastChild.focus();D.querySelectorAll('.kdt-yrow,.kdt-yface').forEach(function(x){x.remove()});sw()}));
  O.scrollTop=0;src(v,url(e.n+'-'+['he','en','es'][L]+'.mp4'),bad);var p=v.play();if(p)p.catch(function(){});g.firstChild.focus({preventScroll:true})}
 addEventListener('keydown',key,true);show(e)}
/* a row for the welcome and closing screens */
function row(k){if(!on())return null;var e=pick(k),L=lang(),b=btn('kdt-yrow',null,function(){play(e)}),t=el('span');t.append(el('b',null,T('moment')),el('small',null,e.t[L]));b.append(img('face.jpg',60,60),t);b.insertAdjacentHTML('beforeend',TRI);return b}
function face(){if(!on())return null;var i=img('face.jpg',104,104);i.className='kdt-yface';i.alt=T('setH');return i}
/* the films in s/maasiyot; the ones that fit the open guide come first */
/* always in episode order, 1-10 */
function strip(box){if(!box)return;var L=lang(),a=EP;
 box.className='kdt-ystrip';var h=el('h2',null,T('strip')),d=el('div');a.forEach(function(e){var b=btn('',null,function(){play(e)}),i=el('i'),p=img('p'+e.n+'.jpg',360,640);p.loading='lazy';i.append(p);i.insertAdjacentHTML('beforeend',TRI);b.append(i,el('b',null,e.t[L]),el('small',null,e.m[L]));d.append(b)});box.replaceChildren(h,d)}
/* settings */
function setHtml(){var o=!isOff();return '<section data-kdyd-s><h2>'+T('setH')+'</h2><div class="tg"><span>'+T('setT')+'</span><button type="button" data-kdyd aria-pressed="'+o+'">'+T(o?'on':'off')+'</button></div><small>'+T('setS')+'</small></section>'}
function sw(){var b=D.querySelector('[data-kdyd]');if(b){var o=!isOff();b.setAttribute('aria-pressed',o);b.textContent=T(o?'on':'off')}}
D.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('[data-kdyd]')){set(isOff());sw()}});
addEventListener('storage',function(e){if(e.key==='kd_yd'){cls();sw()}});
cls();
window.kdYed={on:on,set:set,play:function(n){var e=EP.filter(function(x){return x.n===n})[0];if(e)play(e)},row:row,face:face,hello:function(){return T('hello')},strip:strip,setHtml:setHtml,rest:rest,pick:pick};
})();
