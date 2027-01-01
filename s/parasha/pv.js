/* Parasha section: videos that start at once inside the app, and the PaRDeS tab.
   Data: b/v<book>.json = {"<parasha>":{he:{rabbi:[[id,title,min]]},en:{},es:{},g:{rabbi:[[id,title,min,lang]]}}} (g = general lessons)
         ../../pd/<book>.json = PaRDeS studies, drawn by ../../kd-pardes.js */
(function(){
var N={"ybiderman": ["הרב יוסף ירחמיאל בידרמן", "Rabbi Yosef Yerachmiel Biderman", "Rab Yosef Yerajmiel Biderman"], "chalban": ["החלבן", "The Chalban", "El Jalbán"], "ovadia": ["הרב עובדיה יוסף", "Rabbi Ovadia Yosef", "Rab Ovadia Yosef"], "fanger": ["הרב פנגר", "Rabbi Yitzchak Fanger", "Rab Yitzjak Fanger"], "zamir": ["הרב זמיר כהן", "Rabbi Zamir Cohen", "Rab Zamir Cohen"], "abuchatzeira": ["הרב רפאל אבוחצירא", "Rabbi Refael Abuchatzeira", "Rab Refael Abujatzeira"], "atari": ["הרב שי עטרי", "Rabbi Shai Atari", "Rab Shai Atari"], "yigal": ["הרב יגאל כהן", "Rabbi Yigal Cohen", "Rab Yigal Cohen"], "gueta": ["הרב שניר גואטה", "Rabbi Snir Gueta", "Rab Snir Gueta"], "weinberger": ["הרב משה ויינברגר", "Rabbi Moshe Weinberger", "Rab Moshe Weinberger"], "mutzafi": ["הרב מוצפי", "Rabbi Ben Zion Mutzafi", "Rab Ben Tzión Mutzafi"], "amnon": ["הרב אמנון יצחק", "Rabbi Amnon Yitzhak", "Rab Amnon Yitzjak"], "shmueli": ["הרב בניהו שמואלי", "Rabbi Benayahu Shmueli", "Rab Benayahu Shmueli"], "erez": ["הרב עופר ארז", "Rabbi Ofer Erez", "Rab Ofer Erez"], "pinto": ["הרב יאשיהו פינטו", "Rabbi Yoshiyahu Pinto", "Rab Yoshiyahu Pinto"], "yanuka": ["הרב הינוקא", "The Yanuka, Rabbi Shlomo Yehuda", "El Yanuka, Rab Shlomo Yehuda"], "amrami": ["הרב אייל עמרמי", "Rabbi Eyal Amrami", "Rab Eyal Amrami"], "rebbe": ["הרבי מליובאוויטש", "The Lubavitcher Rebbe", "El Rebe de Lubavitch"], "yitzchak": ["הרב יצחק יוסף", "Rabbi Yitzchak Yosef", "Rab Yitzjak Yosef"], "arush": ["הרב שלום ארוש", "Rabbi Shalom Arush", "Rab Shalom Arush"], "ginsburgh": ["הרב יצחק גינזבורג", "Rabbi Yitzchak Ginsburgh", "Rab Yitzjak Ginsburgh"], "sacks": ["הרב יונתן זקס", "Rabbi Jonathan Sacks", "Rab Jonathan Sacks"], "yy": ["הרב יוסף יצחק ג׳ייקובסון", "Rabbi YY Jacobson", "Rab YY Jacobson"], "taub": ["הרב שייס טאוב", "Rabbi Shais Taub", "Rab Shais Taub"], "krohn": ["הרב פייסח קרון", "Rabbi Paysach Krohn", "Rab Paysach Krohn"], "wolbe": ["הרב אריה וולבה", "Rabbi Aryeh Wolbe", "Rab Aryeh Wolbe"], "breitowitz": ["הרב יצחק ברייטוביץ", "Rabbi Yitzchak Breitowitz", "Rab Yitzjak Breitowitz"], "leff": ["הרב זאב לף", "Rabbi Zev Leff", "Rab Zev Leff"], "kalatsky": ["הרב מרדכי קלצקי", "Rabbi Mordechai Kalatsky", "Rab Mordejai Kalatsky"], "galed": ["הרב יונתן גלעד", "Rabbi Yonatan Galed", "Rab Yonatán Galed"], "anidjar": ["הרב עמרם אנידג׳ר", "Rabbi Amram Anidjar", "Rab Amram Anidjar"], "chicurel": ["הרב משה צ׳יקורל", "Rabbi Moisés Chicurel", "Rab Moisés Chicurel"], "kanner": ["הרב ארתורו קנר", "Rabbi Arturo Kanner", "Rab Arturo Kanner"], "maleh": ["הרב שאול מאלה", "Rabbi Shaul Maleh", "Rab Shaul Maleh"], "shemtov": ["הרב אליעזר שמטוב", "Rabbi Eliezer Shemtov", "Rab Eliezer Shemtov"]};
var ESN=["Bereshit", "Nóaj", "Lej Lejá", "Vayerá", "Jayei Sará", "Toldot", "Vayetzé", "Vayishlaj", "Vayéshev", "Miketz", "Vayigash", "Vayejí", "Shemot", "Vaerá", "Bo", "Beshalaj", "Itró", "Mishpatim", "Terumá", "Tetzavé", "Ki Tisá", "Vayakhel", "Pekudei", "Vayikrá", "Tzav", "Sheminí", "Tazría", "Metzorá", "Ajarei Mot", "Kedoshim", "Emor", "Behar", "Bejukotai", "Bamidbar", "Nasó", "Behaalotejá", "Shelaj Lejá", "Kóraj", "Jukat", "Balak", "Pinjás", "Matot", "Masei", "Devarim", "Vaetjanán", "Ékev", "Reé", "Shoftim", "Ki Tetzé", "Ki Tavó", "Nitzavim", "Vayélej", "Haazinu", "Vezot Haberajá"];
var LG=function(){return ESL()?'es':L==='en'?'en':'he'};
var T=function(a){return a[{he:0,en:1,es:2}[LG()]]};
var E=function(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
var bk=function(p){return p<12?1:p<23?2:p<33?3:p<43?4:5};
var $1=function(s){return document.querySelector(s)};
var pname=function(){return LG()==='he'?'פרשת '+PIDX[PI][0]:LG()==='es'?'Parashá '+ESN[PI]:'Parashat '+PEN[PI]};
var C={};function get(u){return C[u]||(C[u]=fetch(u).then(function(r){if(!r.ok)throw r.status;return r.json()}).catch(function(e){delete C[u];throw e}))}

/* ---------- player ---------- */
var st=document.createElement('style');st.textContent=`
.kv-h{font:900 1.35rem/1.25 "Frank Ruhl Libre",serif;color:var(--kd-goldt,var(--accent));margin:22px 0 10px;display:flex;align-items:center;gap:12px}
.kv-h::after{content:"";flex:1;height:1px;background:linear-gradient(to left,transparent,var(--kd-gold,var(--gold)))}[dir=ltr] .kv-h::after{background:linear-gradient(to right,transparent,var(--kd-gold,var(--gold)))}
.kv-h:first-child{margin-top:4px}
.kv-g{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}@media(max-width:1000px){.kv-g{grid-template-columns:1fr 1fr}}@media(max-width:640px){.kv-g{grid-template-columns:1fr;gap:10px}}
#vids .kv-b{all:unset;box-sizing:border-box;display:flex;align-items:center;gap:14px;min-height:78px;padding:12px 14px;border-radius:18px;border:1.5px solid var(--kd-gold,var(--gold));background:var(--kd-pan,var(--paper));color:var(--kd-ink,var(--ink));cursor:pointer;box-shadow:0 8px 18px -12px rgba(0,0,0,.5);transition:transform .15s;-webkit-tap-highlight-color:transparent}
#vids .kv-st{all:unset;box-sizing:border-box;width:100%;min-height:64px;padding:8px 20px;margin:4px 0 6px;border-radius:32px;display:flex;align-items:center;justify-content:center;text-align:center;cursor:pointer;border:1.5px solid #8A6414;color:#2A1C05;background:linear-gradient(100deg,#D9A94A,#FBE7AB 30%,#E3BC6A 55%,#FBE7AB 78%,#C9993A)}#vids .kv-st b{display:block;font:700 1.15rem/1.25 "Frank Ruhl Libre",serif;color:inherit}#vids .kv-st small{display:block;font-size:.92rem;color:inherit}#vids .kv-st:focus-visible{outline:3px solid #2F7BD0;outline-offset:2px}
#vids .kv-b:hover{transform:translateY(-2px)}#vids .kv-b:active{transform:translateY(1px)}#vids .kv-b:focus-visible,.kvo button:focus-visible,.kvo a:focus-visible{outline:3px solid #2F7BD0;outline-offset:2px}
.kv-p{flex:none;width:52px;height:52px;border-radius:50%;display:grid;place-items:center;background:linear-gradient(120deg,#D9A94A,#FBE7AB 45%,#C9993A);box-shadow:inset 0 0 0 2px rgba(255,255,255,.4),0 0 0 1.5px #8A6414}
.kv-p svg{width:22px;height:22px;fill:#2A1C05;margin-left:3px}
.kv-b>span:last-child{min-width:0;flex:1}
.kv-b b{display:block;font:700 1.2rem/1.25 "Frank Ruhl Libre",serif;color:var(--kd-goldt,var(--accent))}
.kv-b small{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;font-size:.92rem;line-height:1.4;color:var(--kd-ink,var(--ink));margin-top:2px}
.kv-b em{display:block;font-style:normal;font-size:.86rem;color:var(--kd-mut,var(--muted));margin-top:3px}
.kvo{position:fixed;inset:0;z-index:100000;background:#070D18;color:#F6EEDB;display:flex;flex-direction:column;align-items:center;overflow:auto;-webkit-overflow-scrolling:touch;font-family:Heebo,"Segoe UI",Arial,sans-serif}
.kvo.off{visibility:hidden;pointer-events:none;opacity:0}
.kvo-w{width:min(1080px,100%);flex:none;padding:0 0 28px;box-sizing:border-box}
.kvo-t{display:flex;align-items:center;gap:12px;padding:12px 14px;min-height:60px;box-sizing:border-box}
.kvo-t h3{flex:1;min-width:0;margin:0;font:900 1.3rem/1.25 "Frank Ruhl Libre",serif;color:#F3D58C}
.kvo button{all:unset;box-sizing:border-box;cursor:pointer;-webkit-tap-highlight-color:transparent}
.kvo .kvx{flex:none;width:48px;height:48px;border-radius:50%;border:1.5px solid #E3BC6A;color:#FBE7AB;display:grid;place-items:center;font:700 21px/1 Heebo,sans-serif;background:#101B30}
.kvs{position:relative;width:100%;aspect-ratio:16/9;max-height:72vh;background:#000}
.kvs iframe{position:absolute;inset:0;width:100%;height:100%;border:0}
.kvl{position:absolute;inset:0;display:grid;place-items:center;background:#000;color:#F3D58C;font:700 1.15rem/1.5 "Frank Ruhl Libre",serif;text-align:center;pointer-events:none;transition:opacity .25s}.kvl.no{opacity:0}
.kvl i{display:block;width:46px;height:46px;margin:0 auto 12px;border-radius:50%;border:3px solid rgba(227,188,106,.3);border-top-color:#F3D58C;animation:kvr 1s linear infinite}@keyframes kvr{to{transform:rotate(360deg)}}
.kvo .kvm{position:absolute;inset-inline:0;bottom:16px;margin:auto;width:max-content;max-width:92%;min-height:56px;padding:0 24px;border-radius:28px;display:flex;align-items:center;justify-content:center;font:700 1.15rem/1.2 "Frank Ruhl Libre",serif;color:#2A1C05;background:linear-gradient(100deg,#D9A94A,#FBE7AB 40%,#E3BC6A);box-shadow:0 6px 22px rgba(0,0,0,.6)}
.kvo [hidden]{display:none!important}
.kvi{padding:14px 16px 0}.kvi h4{margin:0;font:700 1.18rem/1.45 "Frank Ruhl Libre",serif;color:#FFF7E4}.kvi p{margin:4px 0 0;color:#D8CDB4;font-size:.95rem}
.kvn{margin:18px 16px 0}.kvn>b{display:block;font:700 1.08rem/1.3 "Frank Ruhl Libre",serif;color:#F3D58C;margin:0 0 8px}
.kvo .kvn button{display:flex;align-items:center;gap:12px;width:100%;min-height:56px;padding:9px 14px;margin:0 0 8px;border-radius:14px;border:1px solid rgba(227,188,106,.55);background:#101B30;color:#F6EEDB;font-size:1rem;line-height:1.4}
.kvo .kvn button::before{content:"";flex:none;border-style:solid;border-width:8px 0 8px 13px;border-color:transparent transparent transparent #E3BC6A}
.kvo .kvn button[aria-current=true]{background:#24324F;border-color:#F3D58C;font-weight:700}
.kvn span{flex:1;min-width:0}.kvn small{flex:none;color:#D8CDB4;font-size:.88rem;font-weight:400}
.kvf{display:flex;flex-wrap:wrap;gap:10px;margin:16px 16px 0}
.kvo .kvf button,.kvo .kvf a{box-sizing:border-box;flex:1 1 160px;min-height:50px;padding:6px 16px;border-radius:25px;border:1.5px solid #E3BC6A;color:#FBE7AB;display:flex;align-items:center;justify-content:center;text-align:center;font:700 1rem/1.25 Heebo,sans-serif;text-decoration:none}
@media(min-width:900px){.kvo-w{padding-top:10px}.kvs{border-radius:16px;overflow:hidden}}
@media(max-height:480px) and (orientation:landscape){.kvs{max-height:none;height:100vh}.kvo-t{position:absolute;z-index:2;width:100%;pointer-events:none}.kvo-t h3{visibility:hidden}.kvo .kvx{pointer-events:auto}}
@media(prefers-reduced-motion:reduce){.kvl i{animation:none}#vids .kv-b{transition:none}}`;
document.head.appendChild(st);
var O=document.createElement('div');O.className='kvo off';O.setAttribute('role','dialog');O.setAttribute('aria-modal','true');O.setAttribute('aria-hidden','true');O.setAttribute('data-kd-skip','1');
O.innerHTML='<div class="kvo-w"><div class="kvo-t"><h3></h3><button type="button" class="kvx">✕</button></div><div class="kvs"><div class="kvh"></div><div class="kvl"><span><i></i><span class="kvlt"></span></span></div><button type="button" class="kvm" hidden></button></div><div class="kvi"><h4></h4><p></p></div><div class="kvn"></div><div class="kvf"><button type="button" class="kvsy"></button><button type="button" class="kvnx"></button><a class="kvy" target="_blank" rel="noopener"></a></div></div>';
document.body.appendChild(O);
var o=function(s){return O.querySelector(s)},F=null,ready=0,pend=null,P=null,tm=0,to=0,back=null,muted=0,dead={};
/* dead ids skip straight to the rabbi's next lesson */
function say(f,a){try{F.contentWindow.postMessage(JSON.stringify({event:'command',func:f,args:a||[],id:1,channel:'widget'}),'*')}catch(e){}}
function mk(id,auto){ready=0;F=document.createElement('iframe');F.title='YouTube';F.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';F.allowFullscreen=true;F.referrerPolicy='strict-origin-when-cross-origin';
 F.src='https://www.youtube-nocookie.com/embed/'+id+'?enablejsapi=1&playsinline=1&rel=0&hl='+LG()+(auto?'&autoplay=1':'');
 var f=F,n=0;F.onload=function(){(function hi(){if(F!==f||ready||n++>40)return;try{f.contentWindow.postMessage(JSON.stringify({event:'listening',id:1,channel:'widget'}),'*')}catch(e){}setTimeout(hi,150)})()};
 var h=o('.kvh');h.innerHTML='';h.appendChild(F)}
function warm(id){if(!F&&id)mk(id,0)}
function load(on){o('.kvl').classList.toggle('no',!on)}
addEventListener('message',function(e){if(!F||e.source!==F.contentWindow)return;var d;try{d=typeof e.data==='string'?JSON.parse(e.data):e.data}catch(x){return}if(!d||!d.event)return;
 if(!ready){ready=1;['onStateChange','onError','onAutoplayBlocked'].forEach(function(n){say('addEventListener',[n])});if(pend){var p=pend;pend=null;say('loadVideoById',[p])}}
 var s=d.event==='onStateChange'?d.info:d.info&&typeof d.info==='object'?d.info.playerState:undefined;
 if(typeof s==='number'&&P){P.s=s;if(s===1||s===3||s===2)load(0);if(s===1){P.ok=1;clearTimeout(tm)}if(s===0&&P.ok&&d.event==='onStateChange')next(1)}
 if(d.event==='onAutoplayBlocked')quiet();
 if(d.event==='onError'&&P){dead[P.l[P.i][0]]=1;next(0)}});
/* the device refused sound without a tap on the video: play silently at once and offer sound */
function quiet(){if(!P||muted||P.ok)return;muted=1;say('mute');say('playVideo');var b=o('.kvm');b.textContent=T(['🔊 הקישו להפעלת הקול','🔊 Tap for sound','🔊 Toca para oír']);b.hidden=false;load(0)}
o('.kvm').onclick=function(){say('unMute');say('setVolume',[100]);say('playVideo');this.hidden=true;muted=0};
function next(end){if(!P)return;for(var i=P.i+1;i<P.l.length;i++)if(!dead[P.l[i][0]]){go(i);return}
 if(end)return;load(0);o('.kvi p').textContent=T(['השיעור הזה אינו זמין כרגע. אפשר לבחור שיעור אחר.','This lesson is not available right now. Please choose another.','Esta clase no está disponible ahora. Puedes elegir otra.'])}
function go(i){P.i=i;P.ok=0;P.s=-1;var v=P.l[i],id=v[0];load(1);clearTimeout(tm);o('.kvm').hidden=true;
 if(muted){say('unMute');muted=0}
 if(F&&ready)say('loadVideoById',[id]);else if(F)pend=id;else mk(id,1);
 tm=setTimeout(function(){load(0);if(P&&!P.ok&&P.s!==3)quiet()},5000);
 o('.kvo-t h3').textContent=P.n;o('.kvi h4').textContent=v[1];
 o('.kvi p').textContent=(P.g?T(['שיעור כללי של הרב','A general lesson by the rabbi','Una clase general del rabino']):pname())+(v[2]?' · '+v[2]+T([' דקות',' min',' min']):'');
 o('.kvi h4').dir=/[א-ת]/.test(v[1])?'rtl':'ltr';
 var n=o('.kvn');n.innerHTML=P.l.length>1?'<b>'+T(['עוד שיעורים של הרב','More from this rabbi','Más clases del rabino'])+'</b>'+P.l.map(function(x,j){return '<button type="button" data-i="'+j+'" aria-current="'+(j===i)+'"><span dir="'+(/[א-ת]/.test(x[1])?'rtl':'ltr')+'">'+E(x[1])+'</span>'+(x[2]?'<small>'+x[2]+T([' דק׳',' min',' min'])+'</small>':'')+'</button>'}).join(''):'';
 o('.kvsy').textContent=T(['ללמוד את הפרשה','Study the parasha','Estudiar la parashá']);o('.kvnx').textContent=T(['לרב הבא','Next rabbi','Siguiente rabino']);var y=o('.kvy');y.textContent=T(['לפתוח ב־YouTube','Open in YouTube','Abrir en YouTube']);y.href='https://www.youtube.com/watch?v='+id}
o('.kvn').addEventListener('click',function(e){var b=e.target.closest('button');if(b){go(+b.dataset.i);O.scrollTo(0,0)}});
function open(b){var k=b.dataset.k,g=b.dataset.g,l=D[g][k];P={l:l,i:0,n:nm(k),g:g==='g',b:b,ok:0};O.dir=LG()==='he'?'rtl':'ltr';O.lang=LG();
 o('.kvlt').textContent=T(['השיעור עולה','Starting the lesson','Comienza la clase']);o('.kvx').setAttribute('aria-label',T(['סגירה','Close','Cerrar']));
 O.classList.remove('off');O.removeAttribute('aria-hidden');O.scrollTo(0,0);document.documentElement.style.overflow='hidden';back=b;
 var i=0;while(i<l.length-1&&dead[l[i][0]])i++;go(i);o('.kvx').focus({preventScroll:true})}
function close(){if(O.classList.contains('off'))return;clearTimeout(tm);say('stopVideo');P=null;pend=null;O.classList.add('off');O.setAttribute('aria-hidden','true');document.documentElement.style.overflow='';if(!ready){F=null;o('.kvh').innerHTML=''}if(back)back.focus({preventScroll:true})}
o('.kvx').onclick=close;addEventListener('keydown',function(e){if(e.key==='Escape')close()});
o('.kvnx').onclick=function(){var a=[].slice.call(document.querySelectorAll('#vids .kv-b')),i=a.indexOf(P&&P.b);if(a.length)open(a[(i+1)%a.length])};
window.kdVideoClose=close;

/* ---------- list ---------- */
var ZS={"39":[["Z02",1800550800000,["הילד מפקיעין","The Boy from Peki'in","El niño de Pekiín"],["רבי יוסי נפטר, ובנו הקטן אינו נפרד ממנו ומתפלל.","Rabbi Yosei has passed away, and his small son will not part from him, and prays.","Rabí Yosei ha fallecido, y su pequeño hijo no se separa de él, y reza."]],["Z04",1801760400000,["הציפור של בלק","Balak's Bird","El ave de Balak"],["בלק שולח ציפור מופלאה, והיא חוזרת כשאש רודפת אחריה.","Balak sends out a wondrous bird, and it returns with fire chasing behind.","Balak envía un ave maravillosa, y regresa perseguida por el fuego."]]],"23":[["Z03",1801155600000,["היישוב שמתחת לים","The Settlement Beneath the Sea","El poblado bajo el mar"],["הספינה אובדת, ורבי נהוראי סבא מגיע למקום שבו בריות קטנות עומדות ומתפללות.","The ship is lost, and Rabbi Nehorai the Elder reaches a place where small creatures stand in prayer.","El barco se pierde, y Rabí Nehorai el Anciano llega a un lugar donde pequeñas criaturas están rezando."]]],"11":[["Z05",1802365200000,["הערב","The Guarantor","El garante"],["רבי יצחק אינו רואה את צילו על הקיר. חברו הולך איתו אל רבי שמעון.","Rabbi Yitzchak does not see his shadow on the wall. His friend walks with him to Rabbi Shimon.","Rabí Yitzjak no ve su sombra en la pared. Su amigo va con él a ver a Rabí Shimón."]]],"3":[["Z06",1802970000000,["ארבע פינות העיר","The Four Corners of the Town","Las cuatro esquinas del pueblo"],["מגפה בכפר. רבי אחא מבקש ארבעים אנשים, ושולח אותם לארבע הפינות.","A plague in the village. Rabbi Acha asks for forty people and sends them to its four corners.","Una plaga en la aldea. Rabí Ajá pide cuarenta personas y las envía a las cuatro esquinas."]]],"4":[["Z07",1803574800000,["האור במערת המכפלה","The Light in the Cave of Machpelah","La luz en la cueva de Majpelá"],["עפרון רואה במערה חושך. אברהם אבינו רואה בה אור.","In the cave Ephron sees darkness. Abraham our father sees light.","En la cueva Efrón ve oscuridad. Abraham nuestro padre ve luz."]]],"36":[["Z08",1804179600000,["הנשר שבפתח המערה","The Eagle at the Mouth of the Cave","El águila en la entrada de la cueva"],["פתח המערה נעלם, ביד נשאר ורד, והנשר יודע את הדרך.","The mouth of the cave is gone, a rose remains in hand, and the eagle knows the way.","La entrada de la cueva desaparece, queda una rosa en la mano, y el águila conoce el camino."]]],"52":[["Z10",1805389200000,["המילה האחרונה","The Last Word","La última palabra"],["היום האחרון של רבי שמעון בר יוחאי. רבי אבא כותב, וממתין למילה הבאה.","The last day of Rabbi Shimon bar Yochai. Rabbi Abba writes, and waits for the next word.","El último día de Rabí Shimón bar Yojai. Rabí Aba escribe y espera la palabra siguiente."]]]};
var D=null,ord={};Object.keys(N).forEach(function(k,i){ord[k]=i});
function nm(k){return T(N[k]||[k,k,k])}
var PLAY='<span class="kv-p" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 3v18l16-9z"/></svg></span>';
function paint(){var el=$1('#vids');D=null;var p=PI;
 get('b/v'+bk(p)+'.json').then(function(j){if(PI!==p)return;D=j[p]||{};var lg=LG(),seq=lg==='he'?['he','en','es']:lg==='en'?['en','he','es']:['es','en','he'];
  var H={he:['שיעורים בעברית','Lessons in Hebrew','Clases en hebreo'],en:['שיעורים באנגלית','Lessons in English','Clases en inglés'],es:['שיעורים בספרדית','Lessons in Spanish','Clases en español'],g:['שיעורים כלליים של רבנים נוספים','General lessons from more rabbis','Clases generales de otros rabinos']};
  el.className='';el.innerHTML=stb()+seq.concat('g').filter(function(g){return D[g]&&Object.keys(D[g]).length}).map(function(g){
   return '<h3 class="kv-h">'+T(H[g])+'</h3><div class="kv-g">'+Object.keys(D[g]).sort(function(a,b){return ord[a]-ord[b]}).map(function(k){var l=D[g][k],v=l[0],m=l.length-1;
    return '<button type="button" class="kv-b" data-g="'+g+'" data-k="'+k+'">'+PLAY+'<span><b>'+E(nm(k))+'</b><small dir="'+(/[א-ת]/.test(v[1])?'rtl':'ltr')+'">'+E(v[1])+'</small><em>'+[v[2]?v[2]+T([' דקות',' min',' min']):'',m>0?(m===1?T(['ועוד שיעור','one more lesson','una clase más']):T(['ועוד '+m+' שיעורים',m+' more lessons',m+' clases más'])):''].filter(Boolean).join(' · ')+'</em></span></button>'}).join('')+'</div>'}).join('');
  var f=el.querySelector('.kv-b');if(f&&TAB==='vid')setTimeout(function(){warm(D[f.dataset.g][f.dataset.k][0][0])},200)
 }).catch(function(){el.innerHTML='<p>'+T(['השיעורים לא נטענו. בדקו את החיבור לאינטרנט ונסו שוב.','The lessons did not load. Check your connection and try again.','Las clases no se cargaron. Revisa la conexión e inténtalo de nuevo.'])+'</p>'})}
/* from a lesson straight to the ready study of the same parasha */
function stb(){return '<button type="button" class="kv-st"><span><b>'+T(['ללמוד את הפרשה','Study the parasha','Estudiar la parashá'])+'</b><small>'+T(['הסיפור, המסרים ופרד״ס','The story, the messages and Pardes','El relato, los mensajes y Pardés'])+'</small></span></button>'}
function toS(){close();tab('intro');scrollTo(0,$1('.tabs').getBoundingClientRect().top+scrollY-6)}
o('.kvsy').onclick=toS;
$1('#vids').addEventListener('click',function(e){if(e.target.closest('.kv-st')){toS();return}var b=e.target.closest('.kv-b');if(b&&D)open(b)});

/* ---------- PaRDeS ---------- */
var lvl=null;
function pard(){var el=$1('#p-pardes'),p=PI,key=p+LG();if(el.dataset.k===key)return;
 get('../../pd/'+bk(p)+'.json').catch(function(e){if(e===404||e===403)return {};throw e}).then(function(j){if(PI!==p||!window.kdPardes)return;
  if(!j[p]){el.innerHTML='<div class="lesson">'+T(['לימוד הפרד״ס לפרשה זו נכתב בימים אלה ויעלה בקרוב.','The Pardes study for this parasha is being written now and will be added soon.','El estudio de Pardés de esta parashá se está escribiendo y se añadirá pronto.'])+'</div>';el.dataset.k='';return}
  el.dataset.k=key;kdPardes(el,j[p],{lang:LG(),name:pname(),level:lvl,onlevel:function(k){lvl=k}})
 }).catch(function(){el.innerHTML='<div class="lesson">'+T(['הלימוד לא נטען. בדקו את החיבור לאינטרנט ונסו שוב.','The study did not load. Check your connection and try again.','El estudio no se cargó. Revisa la conexión e inténtalo de nuevo.'])+'</div>'})}
var lp=null;
window.kdPV=function(){var k=PI+LG();if(k!==lp){lp=k;$1('#vids').innerHTML='';D=null}
 if(TAB==='vid'){if(!D)paint();else if(!F){var f=$1('#vids .kv-b');if(f)warm(D[f.dataset.g][f.dataset.k][0][0])}}if(TAB==='pardes')pard();intr()};

/* ---------- opening: what this parasha is about (hero + first tab) ----------
   pd/<book>.json["<parasha>"].i = {r:[range x3], o:[plain opening x3], a:[[aliyah title he,en,es, range he, range]x7], h:[lines x3], s:[story x3], m:[{h:[3],x:[3]}], l:[3], n:[3]} */
var INC=document.createElement('style');INC.textContent=`
@media(min-width:1000px){.tabs.tabs{max-width:1120px!important}}
.pick.kin label+label{display:none}
/* a short cover, so the opening is on the first screen */
.ark.ark{--ct:112px!important}
@media(min-width:1000px){.kin-r{display:grid;grid-template-columns:1fr 1fr;gap:14px;align-items:stretch;max-width:1120px;margin:14px auto}.kin-r>.wk.wk,.kin-r>.pick.pick{margin:0!important;max-width:none!important;width:auto!important}.kin-r>.wk[hidden]+.pick{grid-column:1/-1}}
.pick.pick label{font-size:0!important}.pick.pick select{font-size:1.05rem;margin:0!important}.pick.pick{padding:8px 10px!important}
@media(max-width:640px){.ark.ark{--ct:88px!important}.ark.ark h1{font-size:2.1rem}.ark.ark h1::before{height:28px;margin-bottom:2px}.ark.ark h1::after{margin-top:4px}
.wk.wk{padding:4px 12px!important;gap:2px 10px!important;margin:8px 0!important}.pick.pick{margin:8px 0!important}.tabs.tabs{gap:7px!important;margin:10px 0!important}}
.ark .lead[hidden]{display:none!important}
.kinx section.kin-o p{font-size:1.28rem;line-height:1.8}.kinx section.kin-o p:last-child{margin-bottom:8px}
@media(max-width:640px){.kinx{margin-top:12px}.kinx section{padding-top:18px}.kinx section.kin-o p{font-size:1.22rem;line-height:1.75}}
.kinx{max-width:860px;margin:18px auto 0;color:var(--kd-ink,var(--ink))}
.kinx section{border:1.5px solid var(--kd-gold,#A67A1E);border-radius:20px;background:var(--kd-pan,var(--paper));box-shadow:0 14px 28px -14px rgba(0,0,0,.45);padding:22px clamp(18px,4vw,36px) 14px;margin:0 0 18px}
.kinx h2{font:900 clamp(1.45rem,5vw,1.8rem)/1.25 "Frank Ruhl Libre",serif;color:var(--kd-goldt,var(--accent));margin:0 0 12px;text-wrap:balance}
.kinx h2::after{content:"";display:block;width:64px;height:2px;margin-top:8px;background:var(--kd-gold,#A67A1E)}
.kinx h3{font:900 1.26rem/1.35 "Frank Ruhl Libre",serif;color:var(--kd-goldt,var(--accent));margin:0 0 4px;text-wrap:balance}
.kinx p{margin:0 0 14px;font:400 1.17rem/1.85 "Frank Ruhl Libre","Times New Roman",serif}
.kinx p b{font-weight:700;color:var(--kd-goldt,var(--accent))}
.kinx ol{list-style:none;margin:0;padding:0;display:grid;gap:0}
.kinx li{padding:14px 0 2px;border-top:1px solid var(--kd-line,var(--rule))}.kinx li:first-child{border:0;padding-top:2px}
.kinx .two{display:grid;gap:18px}.kinx .two section{margin:0}
@media(min-width:900px){.kinx .two{grid-template-columns:1fr 1fr}}
.kin-all{all:unset;box-sizing:border-box;display:flex;align-items:center;gap:14px;width:100%;min-height:72px;margin:0 0 18px;padding:12px 20px;border-radius:20px;cursor:pointer;border:1.5px solid #8A6414;color:#2A1C05;background:linear-gradient(100deg,#E3BC6A,#FBE7AB 45%,#E3BC6A);-webkit-tap-highlight-color:transparent}
.kin-all span{flex:1;min-width:0}.kin-all b{display:block;font:900 1.24rem/1.3 "Frank Ruhl Libre",serif}.kin-all small{display:block;font:500 1rem/1.4 "Frank Ruhl Libre",serif;margin-top:2px}
.kin-all i,.kin-al summary i{flex:none;width:11px;height:11px;border:solid currentColor;border-width:0 2.5px 2.5px 0;transform:translateY(-3px) rotate(45deg);transition:transform .2s}.kin-all[aria-expanded=true] i,.kin-al[open]>summary i{transform:translateY(3px) rotate(225deg)}
.kin-all:focus-visible,.kin-al summary:focus-visible,.kin-al button:focus-visible{outline:3px solid #2F7BD0;outline-offset:2px}
.kin-as{margin:0 0 18px}.kin-as[hidden]{display:none}
.kin-al{border:1.5px solid var(--kd-gold,#A67A1E);border-radius:16px;background:var(--kd-pan,var(--paper));margin:0 0 10px;overflow:hidden}
.kin-al summary{list-style:none;display:flex;align-items:center;gap:14px;min-height:64px;padding:10px 18px;box-sizing:border-box;cursor:pointer;color:var(--kd-goldt,var(--accent))}.kin-al summary::-webkit-details-marker{display:none}
.kin-al summary span{flex:1;min-width:0}.kin-al summary small{display:block;font:500 .95rem/1.4 "Frank Ruhl Libre",serif;color:var(--kd-mut,var(--muted))}.kin-al summary b{display:block;font:700 1.2rem/1.35 "Frank Ruhl Libre",serif;text-wrap:balance}
.kin-al .bd{padding:4px 18px 16px}.kin-al .bd p{font-size:1.16rem;line-height:1.85}
.kin-al .bd button{all:unset;cursor:pointer;font:700 1.05rem/1.3 "Frank Ruhl Libre",serif;color:var(--kd-goldt,var(--accent));border-bottom:1.5px solid var(--kd-gold,#A67A1E);padding:10px 0 4px}
.kin-z a{display:flex;align-items:center;gap:14px;margin-top:10px;padding:12px 14px;min-height:64px;border-radius:18px;border:1.5px solid var(--kd-gold,var(--gold));background:var(--kd-pan,var(--paper));color:var(--kd-ink,var(--ink));text-decoration:none}.kin-z a b{display:block;font:700 1.15rem/1.3 "Frank Ruhl Libre",serif}.kin-z a small{display:block;font-size:.95rem}
.kin-go{display:flex;flex-wrap:wrap;gap:12px;margin:18px 0 6px}
.kinx .kin-go button{all:unset;box-sizing:border-box;flex:1 1 150px;min-height:54px;padding:6px 18px;border-radius:27px;display:flex;align-items:center;justify-content:center;text-align:center;cursor:pointer;font:700 1.1rem/1.2 "Frank Ruhl Libre",serif;border:1.5px solid #8A6414;color:#2A1C05;background:linear-gradient(100deg,#D9A94A,#FBE7AB 30%,#E3BC6A 55%,#FBE7AB 78%,#C9993A)}
.kinx .kin-go button:focus-visible{outline:3px solid #2F7BD0;outline-offset:2px}
.kin-f{text-align:center;font:400 .88rem/1.6 Heebo,Arial,sans-serif!important;color:var(--kd-mut,var(--muted))}`;
document.head.appendChild(INC);
var HK='';
(function(){var w=document.createElement('div'),k=$1('#wk');w.className='kin-r';k.parentNode.insertBefore(w,k);w.appendChild(k);w.appendChild($1('.pick'))})();
function wv(x){return E(x).split('\n').map(function(p){return '<p>'+p.replace(/\*\*([^*]+)\*\*/g,'<b>$1</b>')+'</p>'}).join('')}
function hero(d){var c=$1('.ark .crumbs'),h=$1('.ark h1'),l=$1('.ark .lead'),he=LG()==='he';
 h.textContent=pname();c.style.visibility='';l.hidden=!!d;if(!c.dataset.he)c.dataset.he=c.textContent;
 if(!d){c.textContent=he?c.dataset.he:c.dataset.en;l.classList.remove('kin');l.textContent=he?l.dataset.he||(l.dataset.he=l.textContent):l.dataset.en;return}
 c.textContent=T(d.r)}
/* the whole parasha in plain words, aliyah by aliyah. Titles: d.a = [[he,en,es,range he,range]x7]; explanations: x/<idx>.json, the same ones the verses tab shows */
var ALLO=false,ORD=[['ראשון','שני','שלישי','רביעי','חמישי','שישי','שביעי'],['First aliyah','Second aliyah','Third aliyah','Fourth aliyah','Fifth aliyah','Sixth aliyah','Seventh aliyah'],['Primera aliyá','Segunda aliyá','Tercera aliyá','Cuarta aliyá','Quinta aliyá','Sexta aliyá','Séptima aliyá']];
var NM={Moshe:'Moses',Aharon:'Aaron',Yaakov:'Jacob',Yosef:'Joseph',Avraham:'Abraham',Avram:'Abram',Yitzchak:'Isaac',Rivka:'Rebecca',Esav:'Esau',Lavan:'Laban',Yehuda:'Judah',Binyamin:'Benjamin',Reuven:'Reuben',Shimon:'Simeon',Menashe:'Manasseh',Efrayim:'Ephraim',Naftali:'Naphtali',Yissachar:'Issachar',Yehoshua:'Joshua',Calev:'Caleb',Noach:'Noah',Kayin:'Cain',Hevel:'Abel',Yishmael:'Ishmael',Avimelech:'Abimelech',Yitro:'Jethro',Bilam:'Balaam',Moav:'Moab',Midyan:'Midian',Sichon:'Sihon',Datan:'Dathan',Aviram:'Abiram',Betzalel:'Bezalel',Tzelofchad:'Zelophehad',Pesach:'Passover',Choreiv:'Horeb',Chevron:'Hebron',Charan:'Haran'};
function plain(t){var l=LG();
 /* Hebrew stays as written: the few אלהים left there are idols or judges */
 t=l==='he'?t:l==='es'?t.replace(/\bDios\b/g,'D-os'):t.replace(/\bGod\b/g,'G-d').replace(/\b[A-Z][a-z]+\b/g,function(w){return NM.hasOwnProperty(w)?NM[w]:w});
 var out=[],b='';t.split(/\s+/).forEach(function(w){b+=(b?' ':'')+w;if(b.length<230||!/[.?!][״”"»)]*$/.test(w)||/\.\.\.[״”"»]*$/.test(w))return;
  var q=l==='es'?(b.split('«').length-b.split('»').length):l==='en'?(b.split('"').length-1)%2:(b.replace(/[א-ת]״(?=[א-ת](?![א-ת]))/g,'').split('״').length-1)%2;
  if(!q||b.length>520){out.push(b);b=''}});
 if(b){if(b.length<90&&out.length)out[out.length-1]+=' '+b;else out.push(b)}
 return out.map(function(x){return '<p>'+E(x)+'</p>'}).join('')}
function aliy(d){if(!d.a)return '';var i=['he','en','es'].indexOf(LG());
 return '<button type="button" class="kin-all" aria-expanded="'+ALLO+'"><span><b>'+T(['להבין את כל הפרשה','Understand the whole parasha','Entender toda la parashá'])+'</b><small>'+T(['עלייה אחר עלייה, בפשטות','Aliyah by aliyah, in plain words','Aliyá por aliyá, en palabras sencillas'])+'</small></span><i></i></button><div class="kin-as"'+(ALLO?'':' hidden')+'>'
  +d.a.map(function(a,n){return '<details class="kin-al" data-a="'+n+'"><summary><span><small>'+ORD[i][n]+' · '+E(a[i?4:3])+'</small><b>'+E(a[i])+'</b></span><i></i></summary><div class="bd"></div></details>'}).join('')+'</div>'}
function fillA(x){var p=PI,l=LG(),n=+x.dataset.a,bd=x.querySelector('.bd');if(!x.open||bd.dataset.k)return;bd.dataset.k=1;bd.innerHTML='<p>'+T(['טוען…','Loading…','Cargando…'])+'</p>';
 get('x/'+p+'.json').then(function(j){if(PI!==p||LG()!==l)return;bd.innerHTML=plain((j[l]||j.he)[n])+'<button type="button" data-v="'+n+'">'+T(['לפסוקים של העלייה','To the verses of this aliyah','A los versículos de esta aliyá'])+'</button>'})
 .catch(function(){bd.dataset.k='';bd.innerHTML='<p>'+T(['ההסבר לא נטען. בדקו את החיבור לאינטרנט ונסו שוב.','The explanation did not load. Check your connection and try again.','La explicación no se cargó. Revisa la conexión e inténtalo de nuevo.'])+'</p>'})}
$1('#p-intro').addEventListener('toggle',function(e){if(e.target.classList.contains('kin-al'))fillA(e.target)},true);
$1('#p-intro').addEventListener('click',function(e){var b=e.target.closest('.kin-all'),v=e.target.closest('[data-v]');
 if(b){ALLO=!ALLO;b.setAttribute('aria-expanded',ALLO);b.nextElementSibling.hidden=!ALLO}
 if(v){var s=$1('#al');s.value=v.dataset.v;s.dispatchEvent(new Event('change',{bubbles:true}));tab('smot');scrollTo(0,$1('.tabs').getBoundingClientRect().top+scrollY-6)}});
function intr(){var el=$1('#p-intro'),p=PI,key=p+LG();$1('.pick').classList.toggle('kin',TAB==='intro');
 /* the name and the week row never wait for the texts to arrive */
 if(HK!==key){HK=key;$1('.ark h1').textContent=pname();$1('.ark .crumbs').style.visibility='hidden';$1('.ark .lead').hidden=true;wkBar()}
 get('../../pd/'+bk(p)+'.json').then(function(j){if(PI!==p||key!==PI+LG())return;var d=j[p]&&j[p].i;hero(d);if(el.dataset.k===key)return;
  if(!d){el.innerHTML='';el.dataset.k='';if(TAB==='intro'&&!intr.t){intr.t=1;document.querySelector('[data-tab=smot]').click();intr.t=0}return}
  el.dataset.k=key;var B=function(t,x){return '<section><h2>'+t+'</h2>'+x+'</section>'};
  el.innerHTML='<div class="kinx" dir="'+(LG()==='he'?'rtl':'ltr')+'" lang="'+LG()+'">'+(d.o?'<section class="kin-o"><h2>'+T(['על מה הפרשה?','What is this parasha about?','¿De qué trata esta parashá?'])+'</h2>'+wv(T(d.o))+'</section>'+aliy(d):'')
   +B(T(['הסיפור בלשון התורה','The story in the words of the Torah','El relato en palabras de la Torá']),wv(T(d.s)))
   +B(T(['המסרים המרכזיים','The central messages','Los mensajes centrales']),'<ol>'+d.m.map(function(m){return '<li><h3>'+E(T(m.h))+'</h3>'+wv(T(m.x))+'</li>'}).join('')+'</ol>')
   +'<div class="two">'+B(T(['מה אפשר ללמוד','What we can learn','Qué podemos aprender']),wv(T(d.l)))+B(T(['ואצלנו היום','In our lives today','En nuestra vida hoy']),wv(T(d.n)))+'</div>'
   +'<div class="kin-go"><button type="button" data-go="smot">'+T(['לשניים מקרא','To Shnayim Mikra','A Shnayim Mikrá'])+'</button><button type="button" data-go="pardes">'+T(['ללימוד הפרד״ס','To the Pardes study','Al estudio de Pardés'])+'</button></div>'
   +zst(p)+'<p class="kin-f">'+T(['לשון התורה מודגשת, ולצידה ביאור פשוט לפי דברי המפרשים','The words of the Torah are in bold, with a plain explanation following the commentators','Las palabras de la Torá están en negrita, con una explicación sencilla según los comentaristas'])+'</p></div>'
 }).catch(function(){if(PI===p&&key===PI+LG()&&el.dataset.k!==key)hero();if(PI===p&&!el.dataset.k)el.innerHTML='<div class="lesson">'+T(['הלימוד לא נטען. בדקו את החיבור לאינטרנט ונסו שוב.','The study did not load. Check your connection and try again.','El estudio no se cargó. Revisa la conexión e inténtalo de nuevo.'])+'</div>'})}
window.kdIN=intr;
/* a Zohar story on this parasha, film and study in the Agadta section (Ta Chazi). Shown from the day the film opens */
function zst(p){var pv=false;try{pv=localStorage.getItem('agadta-pv')==='1'}catch(e){}var a=(ZS[p]||[]).filter(function(z){return pv||Date.now()>=z[1]});
 return a.length?'<section class="kin-z"><h2>'+T(['סיפור מן הזוהר על הפרשה','A story from the Zohar on this parasha','Un relato del Zóhar sobre esta parashá'])+'</h2>'+a.map(function(z){return '<a href="../agadta/index.html#'+z[0]+'" data-z="'+z[0]+'">'+PLAY+'<span><b>'+E(T(z[2]))+'</b><small>'+E(T(z[3]))+'</small></span></a>'}).join('')+'</section>':''}
$1('#p-intro').addEventListener('click',function(e){var a=e.target.closest('[data-z]');if(!a||e.ctrlKey||e.metaKey)return;try{if(parent!==window&&parent.kdShell){parent.postMessage({kd:'open',id:'kd-agadta',hash:'#'+a.dataset.z},location.origin);e.preventDefault()}}catch(x){}});
function tab(t){document.querySelector('.tabs [data-tab='+t+']').click()}
$1('#p-intro').addEventListener('click',function(e){var b=e.target.closest('[data-go]');if(!b)return;tab(b.dataset.go);scrollTo(0,$1('.tabs').getBoundingClientRect().top+scrollY-6)});
/* "continue where you stopped" leads to the verses, and the first look at the verses opens at the next unread one */
$1('#wk').addEventListener('click',function(e){var b=e.target.closest('[data-wk=res]');if(b)tab('smot')},true);

kdPV();
})();
