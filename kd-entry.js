/* kd-entry: the welcome. First visit: language, name, feeling, rite and city, three pictures that teach the app, then learning.
   Later visits: one short greeting a day, then learning. After learning: one closing screen a day.
   Everything is scripted and stays on the device. Keys: kd_tut (first visit done), kd_ent {v:last visit, f:last closing, step:{k,d}}, kd_sec (today by section).
   Hooks in home: __kdTut (trap, rite, open section), __kd, kdProg, kdHoly, kdLine. */
(function(){
if(window.kdEntry)return;
var D=document,R=D.documentElement,LS=['he','en','es'],calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* tone: /project design VOICE.md. A new line in a text is a new floating line on the screen, with no full stops.
   a pair [masculine, feminine] is resolved by the reader's form of address; {n} name, {g} greeting, {s} section, {d} day count */
var TX={
he:{mon:'ניגון',moff:'שקט',day:'מצב יום',night:'מצב לילה',skip:'דילוג',home:'לדף הבית',next:'הלאה',dlg:'שיחת הכניסה',
 gr:['בוקר טוב','צהריים טובים','ערב טוב'],
 n1:'ברוכים הבאים לקודשא',n2:'מקום ללמוד תורה\nלהתפלל\nולהתקדם בקצב שלך',n3:'איך קוראים לך?',nph:'השם שלך',ng:['אני בן','אני בת'],
 hi:'נעים להכיר {n}',f:['איך אתה מרגיש היום?','איך את מרגישה היום?'],fo:['טוב, ברוך ה׳','צריך חיזוק','עייף היום','רוצה להתפלל'],fof:['טוב, ברוך ה׳','צריכה חיזוק','עייפה היום','רוצה להתפלל'],
 fr:[['ברוך ה׳\nטוב לשמוע\nבוא נמשיך עם הכוח הזה','ברוך ה׳\nטוב לשמוע\nבואי נמשיך עם הכוח הזה'],'יש ימים כאלה\nטוב שבאת דווקא היום','אז היום ניקח את זה בנחת\nנלמד קצת יותר בקצרה','יפה\nנתחיל בתפילה'],
 fs:['החוק של היום מחכה לך','כמה שורות מחזקות\nמספרי החסידות','סיפור קצר אחד על צדיק\nוזה לגמרי מספיק','הסידור פתוח לפניך'],
 nus:['באיזה נוסח אתה מתפלל?','באיזה נוסח את מתפללת?'],nus2:'הסידור, הברכות וההלכות\nייפתחו לפי הנוסח שלך',city:'העיר שלי לזמני היום',nu:['עדות המזרח','אשכנז','ספרד (חסידי)','חב״ד','אבחר אחר כך'],
 g:[['התפילה והברכות\nממש למעלה','לחיצה אחת ונכנסים\nומתחת מחכה הלימוד של היום'],['כל המדורים\nבארבעה שערים','פשט רמז דרש וסוד\nבוחרים שער ומתחילים ללמוד'],['הלכת לאיבוד?\nלא נורא',['לחץ על ״תפריט״\nוהוא יחזיר אותך למקום הנכון','לחצי על ״תפריט״\nוהוא יחזיר אותך למקום הנכון']]],
 start:'מתחילים: {s}',back:'{g} {n}\nטוב לראות אותך שוב',back0:'{g}\nטוב לראות אותך שוב',step:'בפעם הקודמת לקחת על עצמך',how:'איך היה?',yo:['הצלחתי','היה קשה','שכחתי'],
 yr:['יפה מאוד\nככה זה נבנה, יום אחרי יום','זה באמת לא פשוט\nעצם זה שניסית\nכבר שווה הרבה','קורה לכולנו\nאפשר לנסות שוב היום'],
 cnt:'זה כבר היום ה־{d} שלך עם התורה',place:'המקום שבו עצרת מחכה לך',cont:'ממשיכים: {s}',
 w1:'שלום {n}\nטוב שחזרת',w0:'שלום\nטוב שחזרת',w2:'{d} ימי הלימוד שלך שמורים\nוגם המקום שבו עצרת',w3:'מה שלמדת נשאר איתך\nוממשיכים מכאן',
 e1:'{n}, יישר כוחך',e0:'יישר כוחך',e2:'סיכום הלימוד',tm:'זמן הלימוד היום',m1:'דקה אחת',mm:'{d} דקות',un:'הושלמו היום',u1:'יחידה אחת',uu:'{d} יחידות',ld:'ימי לימוד עד כה',
 q:'״תלמוד גדול, שהתלמוד מביא לידי מעשה״',qs:'קידושין מ ע״ב',e3:'האתגר עד הלימוד הבא',ta:['אני לוקח על עצמי, בלי נדר','אני לוקחת על עצמי, בלי נדר'],ot:'אתגר אחר',ek:'סיום'},
en:{mon:'Nigun',moff:'Silence',day:'Day mode',night:'Night mode',skip:'Skip',home:'To the home page',next:'Next',dlg:'Welcome',
 gr:['Good morning','Good afternoon','Good evening'],
 n1:'Welcome to Kudsha',n2:'A place to learn Torah\nto pray\nand to grow at your own pace',n3:'What is your name?',nph:'Your name',ng:['I’m a man','I’m a woman'],
 hi:'Good to meet you {n}',f:'How do you feel today?',fo:['Good, thank G-d','I need strength','Tired today','I want to pray'],
 fr:['Thank G-d\nGood to hear\nLet’s build on that','Some days are like that\nIt’s good you came today','Then let’s take it gently\nWe’ll learn a little less today','Good\nWe begin with prayer'],
 fs:['Today’s portion is waiting for you','A few lines of strength\nfrom the Chassidic books','One short story of a tzaddik\nand that is plenty','The siddur is open before you'],
 nus:'Which rite do you pray?',nus2:'The siddur, blessings and halacha\nwill open in your rite',city:'My city for the daily times',nu:['Edot HaMizrach','Ashkenaz','Sefard (Chassidic)','Chabad','Choose later'],
 g:[['Prayer and blessings\nright at the top','One tap and you are in\nToday’s learning waits just below'],['Every section\nin four gates','Pshat Remez Drash and Sod\nChoose a gate and start learning'],['Lost your way?\nNo worries','Tap “Menu”\nand it will bring you back']],
 start:'Begin: {s}',back:'{g} {n}\nGood to see you again',back0:'{g}\nGood to see you again',step:'Last time you took on',how:'How did it go?',yo:['I managed','It was hard','I forgot'],
 yr:['Well done\nThis is how it is built, day after day','It really isn’t easy\nThe fact that you tried\nalready counts for a lot','It happens to all of us\nYou can try again today'],
 cnt:'This is already your day {d} with the Torah',place:'Your place is waiting for you',cont:'Continue: {s}',
 w1:'Shalom {n}\nGood to have you back',w0:'Shalom\nGood to have you back',w2:'Your {d} days of learning are kept\nand so is your place',w3:'What you learned stays with you\nWe go on from here',
 e1:'Well done, {n}',e0:'Well done',e2:'Today’s learning',tm:'Time learned today',m1:'1 minute',mm:'{d} minutes',un:'Completed today',u1:'1 unit',uu:'{d} units',ld:'Days of learning so far',
 q:'“Great is learning, for learning leads to action”',qs:'Kiddushin 40b',e3:'The challenge until next time',ta:'I take it on, bli neder',ot:'A different challenge',ek:'Finish'},
es:{mon:'Nigún',moff:'Silencio',day:'Modo día',night:'Modo noche',skip:'Saltar',home:'A la página de inicio',next:'Siguiente',dlg:'Bienvenida',
 gr:['Buenos días','Buenas tardes','Buenas noches'],
 n1:'Te damos la bienvenida a Kudsha',n2:'Un lugar para estudiar Torá\nrezar\ny avanzar a tu ritmo',n3:'¿Cómo te llamas?',nph:'Tu nombre',ng:['Soy hombre','Soy mujer'],
 hi:'Mucho gusto {n}',f:'¿Cómo te sientes hoy?',fo:['Bien, gracias a D-os','Necesito fuerza','Cansado hoy','Quiero rezar'],fof:['Bien, gracias a D-os','Necesito fuerza','Cansada hoy','Quiero rezar'],
 fr:['Gracias a D-os\nQué bueno oírlo\nSigamos con esa fuerza','Hay días así\nQué bueno que viniste justo hoy','Entonces vamos con calma\nHoy algo más corto','Bien\nEmpezamos con la oración'],
 fs:['La porción de hoy te espera','Unas líneas de aliento\nde los libros jasídicos','Una historia corta de un tzadik\ny con eso basta','El sidur está abierto ante ti'],
 nus:'¿En qué rito rezas?',nus2:'El sidur, las bendiciones y la halajá\nse abrirán en tu rito',city:'Mi ciudad para los horarios del día',nu:['Edot Hamizraj','Ashkenaz','Sefarad (jasídico)','Jabad','Lo elijo después'],
 g:[['Oración y bendiciones\njusto arriba','Un toque y entras\nDebajo te espera el estudio de hoy'],['Todas las secciones\nen cuatro puertas','Pshat Remez Drash y Sod\nElige una puerta y empieza a estudiar'],['¿Te perdiste?\nNo pasa nada','Toca «Menú»\ny volverás a tu lugar']],
 start:'Empezar: {s}',back:'{g} {n}\nQué bueno verte de nuevo',back0:'{g}\nQué bueno verte de nuevo',step:'La última vez te propusiste',how:'¿Cómo te fue?',yo:['Lo logré','Fue difícil','Se me olvidó'],
 yr:['Muy bien\nAsí se construye, día tras día','De verdad no es fácil\nHaberlo intentado\nya vale mucho','Nos pasa a todos\nPuedes intentarlo otra vez hoy'],
 cnt:'Ya es tu día {d} con la Torá',place:'Tu lugar te está esperando',cont:'Continuar: {s}',
 w1:'Shalom {n}\nQué bueno que volviste',w0:'Shalom\nQué bueno que volviste',w2:'Tus {d} días de estudio están guardados\ny también tu lugar',w3:'Lo que estudiaste se queda contigo\nSeguimos desde aquí',
 e1:'Muy bien, {n}',e0:'Muy bien',e2:'El estudio de hoy',tm:'Tiempo de estudio hoy',m1:'1 minuto',mm:'{d} minutos',un:'Completado hoy',u1:'1 unidad',uu:'{d} unidades',ld:'Días de estudio hasta ahora',
 q:'«Grande es el estudio, porque el estudio lleva a la acción»',qs:'Kidushín 40b',e3:'El desafío hasta la próxima vez',ta:'Lo asumo, bli néder',ot:'Otro desafío',ek:'Terminar'}};
/* flags are drawn, because Windows shows no flag emoji */
var st='';for(var y=0;y<5;y++)for(var x=0;x<6;x++)st+='<circle cx="'+(1.3+x*1.9)+'" cy="'+(1.3+y*2)+'" r=".55" fill="#fff"/>';
var str='';for(var q=0;q<7;q++)str+='<path fill="#B22234" d="M0 '+(q*2.86).toFixed(2)+'h30v1.430H0z"/>';
var FL={
 en:'<path fill="#fff" d="M0 0h30v20H0z"/>'+str+'<path fill="#3C3B6E" d="M0 0h12.500v10.700H0z"/>'+st,es:'<path fill="#AA151B" d="M0 0h30v20H0z"/><path fill="#F1BF00" d="M0 5h30v10H0z"/>'};
FL.he='<path fill="#fff" d="M0 0h30v20H0z"/><path fill="#0038B8" d="M0 1.800h30v3H0zM0 15.200h30v3H0z"/><path fill="none" stroke="#0038B8" stroke-width=".9" d="M15 6.200l3.300 5.700h-6.600zM15 13.800l-3.300-5.700h6.600z"/>';
function flag(l){return '<svg class="kdt-fl" viewBox="0 0 30 20" width="30" height="20" aria-hidden="true">'+FL[l]+'</svg>'}
var css=D.createElement('style');css.id='kd-line-entry';css.textContent=`
#kd-tut-e{--veil:8,14,34;--ink:#FFF9EA;--mut:#DDE3F2;--gold:#F0C868;--fr:#E3BC6A;--b1:#1E4676;--b2:#0E2142;--k:url(bg/kotel.jpg);--h:url(bg/hills-night.jpg);--ser:"Frank Ruhl Libre",serif;--san:Heebo,Arial,sans-serif;position:fixed;inset:0;z-index:9000;overflow:hidden;background:rgb(var(--veil));color:var(--ink);font:400 18px/1.55 var(--san);transition:opacity .4s;-webkit-tap-highlight-color:transparent}
body[data-g=f] #kd-tut-e{--veil:38,12,30;--fr:#F3CBA5;--b1:#7A2F59;--b2:#421430}
html[data-theme=light] #kd-tut-e{--veil:255,247,228;--ink:#1B2347;--mut:#454560;--gold:#6B4A08;--k:url(bg/hills.jpg);--h:url(bg/hills.jpg)}
html[data-theme=light] body[data-g=f] #kd-tut-e{--veil:255,241,243;--ink:#43142F;--mut:#6A4257;--gold:#86402A}
#kd-tut-e.bye{opacity:0}#kd-tut-e *{box-sizing:border-box;min-width:0}#kd-tut-e [hidden]{display:none!important}
#kd-tut-e button{font:inherit;cursor:pointer;margin:0;-webkit-appearance:none;appearance:none}
#kd-tut-e button:focus-visible,#kd-tut-e input:focus-visible,#kd-tut-e select:focus-visible{outline:3px solid var(--gold);outline-offset:3px}
.kdt-sky{position:absolute;inset:0;background:center/cover;transition:opacity 1.2s}
.kdt-sky::before{content:"";position:absolute;inset:0;background:linear-gradient(rgba(var(--veil),.68),rgba(var(--veil),.6) 50%,rgba(var(--veil),.86))}
html[data-theme=light] .kdt-sky::before{background:linear-gradient(rgba(var(--veil),.66),rgba(var(--veil),.76) 50%,rgba(var(--veil),.6))}
.kdt-sky.kdt-yk{background-image:var(--k);animation:kdtz 50s ease-in-out infinite alternate}.kdt-sky.kdt-yh{background-image:var(--h)}.kdt-sky.kdt-ym,.kdt-sky.kdt-yh{opacity:0}
@keyframes kdtz{to{transform:scale(1.1)}}
#kd-tut-e[data-at=m] .kdt-ym,#kd-tut-e[data-at=h] .kdt-yh{opacity:1}#kd-tut-e[data-at=m] .kdt-yk,#kd-tut-e[data-at=h] .kdt-yk{opacity:0}
html[data-theme=dark] .kdt-sky.kdt-ym{background-color:#5C64A0;background-blend-mode:multiply}
.kdt-fr{position:absolute;inset:9px;border:1px solid var(--fr);outline:1px solid var(--fr);outline-offset:-5px;border-radius:28px;pointer-events:none;opacity:.75;z-index:4}
html[data-theme=light] .kdt-fr{border-color:#A87A22;outline-color:#A87A22}
.kdt-col{position:absolute;inset:env(safe-area-inset-top,0px) 0 env(safe-area-inset-bottom,0px);max-width:560px;margin:0 auto}
.kdt-bar{position:absolute;inset:22px 24px auto;display:flex;gap:8px;z-index:3}
#kd-tut-e .kdt-bar button{min-height:44px;min-width:44px;border-radius:22px;padding:0 13px;background:linear-gradient(var(--b1),var(--b2));border:1px solid var(--fr);color:#FFF6E2;font-size:15px;display:flex;align-items:center;justify-content:center;gap:8px}
#kd-tut-e .kdt-bar .kdt-sk{margin-inline-start:auto}.kdt-bar svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.kdt-beat{position:absolute;inset:0;padding:84px 30px 34px;display:flex;flex-direction:column;overflow-y:auto;overscroll-behavior:contain;transition:opacity .35s}
.kdt-beat.kdt-ou{opacity:0}
.kdt-say{margin:auto 0;padding:14px 0 24px;outline:0!important;box-shadow:none!important}.kdt-say.kdt-c0{text-align:center}
.kdt-say p{margin:0 0 .6em;font:700 27px/1.38 var(--ser);text-wrap:balance;color:var(--ink)}
.kdt-say p.kdt-s0{font:500 18px/1.55 var(--san);color:var(--mut)}.kdt-say p.kdt-m0{font:500 17px/1.4 var(--san);color:var(--gold);margin-bottom:20px}
.kdt-say p.kdt-b0{font-size:42px;font-weight:900;line-height:1.12;color:var(--gold)}
.kdt-say p.kdt-j{margin-bottom:.12em}
.kdt-say img{width:112px;height:112px;border-radius:50%;border:2px solid var(--gold);background:#0B1438;display:block;margin:0 auto 24px}
.kdt-shot{width:100%;height:auto;aspect-ratio:36/29;max-height:38vh;border-radius:20px;border:2px solid #C9A24E;box-shadow:0 0 0 3px var(--b2),0 0 0 4px #C9A24E,0 14px 28px -8px rgba(0,0,0,.5);margin:4px 0 26px;background-repeat:no-repeat}
.kdt-sum{opacity:0;animation:kdtw .8s forwards;width:100%;max-width:440px;margin:18px auto 0}
.kdt-led{margin:0;padding:14px 20px;border:1px solid var(--gold);outline:1px solid var(--gold);outline-offset:-5px;border-radius:6px;background:rgba(var(--veil),.62)}
.kdt-led>div{display:flex;align-items:baseline;justify-content:space-between;gap:16px;padding:7px 0}.kdt-led dt{font:700 19px/1.3 var(--ser);text-align:start}.kdt-led dt small{display:block;font:400 15px/1.35 var(--san);color:var(--mut)}
.kdt-led dd{margin:0;font:500 16px/1.3 var(--san);white-space:nowrap;font-variant-numeric:tabular-nums}.kdt-led .kdt-tot:not(:first-child){border-top:1px solid var(--gold);margin-top:5px;padding-top:11px}.kdt-led .kdt-tot,.kdt-led .kdt-tot~div{color:var(--ink)}.kdt-led .kdt-tot dt,.kdt-led .kdt-tot~div dt{font:500 16px/1.3 var(--san)}.kdt-led .kdt-tot dd{font-weight:700}
.kdt-say p.kdt-q0{font:500 18px/1.45 var(--ser);margin:20px 0 0}.kdt-q0 small{display:block;font:400 14px/1.5 var(--san);color:var(--mut)}
.kdt-chl{margin-top:20px;display:grid;gap:2px;text-wrap:balance}.kdt-chl b{font:500 16px/1.4 var(--san);color:var(--gold);margin-bottom:4px}.kdt-chl span{font:700 22px/1.35 var(--ser)}
#kd-tut-e[data-at=h] .kdt-say p.kdt-b0{font-size:34px}
.kdt-d3{display:flex;gap:8px;margin-top:16px}.kdt-d3 b{width:9px;height:9px;border-radius:50%;border:1.5px solid var(--gold)}.kdt-d3 b.on{background:var(--gold)}
.kdt-say i{font-style:normal;opacity:0;animation:kdtw .6s forwards}@keyframes kdtw{from{opacity:0;filter:blur(4px)}to{opacity:1;filter:none}}
.kdt-opt{display:grid;gap:10px;opacity:0;visibility:hidden;transition:opacity .5s}.kdt-opt.kdt-on{opacity:1;visibility:visible}
.kdt-opt.kdt-t0{grid-template-columns:1fr 1fr}
#kd-tut-e .kdt-opt button{min-height:56px;border-radius:28px;border:1.5px solid var(--fr);padding:8px 24px;color:#FFF9EA;font:700 18px/1.25 var(--ser);position:relative;background:linear-gradient(rgba(255,255,255,.16),rgba(255,255,255,0) 45%),linear-gradient(var(--b1),var(--b2));box-shadow:inset 0 0 0 3px var(--b2),inset 0 0 0 4px var(--fr),0 3px 0 #6E5010}
#kd-tut-e .kdt-opt button:not(.kdt-pi,.kdt-p0)::before,#kd-tut-e .kdt-opt button:not(.kdt-pi,.kdt-p0)::after{content:"";position:absolute;top:calc(50% - 2.5px);left:12px;width:5px;height:5px;background:#E3BC6A;transform:rotate(45deg)}#kd-tut-e .kdt-opt button:not(.kdt-pi,.kdt-p0)::after{left:auto;right:12px}
#kd-tut-e .kdt-opt button:hover{filter:brightness(1.1)}#kd-tut-e .kdt-opt button:active{transform:translateY(2px)}
#kd-tut-e .kdt-opt button.kdt-p0{border-color:#8A6414;color:#2A1C05;font-size:20px;background:linear-gradient(rgba(255,255,255,.2),rgba(255,255,255,0) 45%),linear-gradient(#FBE7AB,#E8BF63 50%,#C9993A);box-shadow:inset 0 0 0 3px #F3D88E,inset 0 0 0 4px rgba(122,90,18,.6),0 3px 0 #7A5A12}
#kd-tut-e .kdt-opt button.kdt-pi{min-height:86px;border-radius:20px;padding:10px 12px;display:grid;align-items:end;text-align:center;text-shadow:0 1px 4px #000;background:linear-gradient(rgba(8,12,28,0) 25%,rgba(8,12,28,.8)),var(--im) var(--ps,50% 45%)/cover;box-shadow:inset 0 0 0 3px rgba(8,12,28,.55),inset 0 0 0 4px var(--fr),0 3px 0 #6E5010}
#kd-tut-e .kdt-opt button.kdt-l0{min-height:68px;font-size:22px;display:flex;align-items:center;justify-content:center;gap:16px}#kd-tut-e .kdt-l0 .kdt-fl{width:42px;height:28px}
.kdt-fl{flex:none;border-radius:3px;box-shadow:0 0 0 1px rgba(0,0,0,.35);vertical-align:-4px}
#kd-tut-e .kdt-nm,#kd-tut-e .kdt-ci{grid-column:1/-1;width:100%;min-height:54px;border-radius:18px;border:1.5px solid var(--fr);background-color:var(--b2);color:#FFF6E2;padding:10px 16px;font:500 18px var(--san);color-scheme:dark;margin:0}
#kd-tut-e .kdt-nm::placeholder{color:#D9DDEA;opacity:1}
.kdt-geo{grid-column:1/-1}#kd-tut-e .kdt-gp{grid-column:1/-1;margin:0;font:500 15px var(--san);color:var(--ink);text-align:center}#kd-tut-e .kdt-gp:empty{display:none}
.kdt-la{grid-column:1/-1;font:500 16px var(--san);color:var(--ink);margin-bottom:-4px}
button[data-lang] .kdt-fl,[data-st^="lang:"] .kdt-fl{width:24px;height:16px;margin-inline-end:7px;vertical-align:-2px}
html[data-theme=light] #kd-tut,html[data-theme=light] #kd-favs,html[data-theme=light] #kd-cam{--kg:#7A5712!important;--kb1:#FFFBF1!important;--kb2:#F3E7CB!important;--kink:#1B2347!important;--kmut:#454560!important;--kline:#C2A264!important;--kcard:#FFFCF4!important}
html[data-theme=light] body[data-g=f] #kd-tut,html[data-theme=light] body[data-g=f] #kd-favs,html[data-theme=light] body[data-g=f] #kd-cam{--kg:#86402A!important;--kb1:#FFF8FA!important;--kb2:#FBE3EA!important;--kink:#43142F!important;--kmut:#6A4257!important;--kline:#D393AB!important;--kcard:#FFF8FA!important}
html[data-theme=light] #kd-tut .kdt-h,html[data-theme=light] :is(#kd-favs,#kd-cam) h2{color:var(--kink)!important}html[data-theme=light] #kd-tut :is(.kdt-box,input,select){background-color:var(--kcard)!important;color:var(--kink)!important;color-scheme:light}html[data-theme=light] #kd-tut .kdt-dots i:not(.on,.cur){background:#D3BC86}
@media(max-height:720px){.kdt-sum{margin-top:8px}.kdt-led{padding:9px 16px}.kdt-led>div{padding:3px 0}.kdt-led dt{font-size:17px}.kdt-say p.kdt-q0{display:none}.kdt-chl{margin-top:12px}.kdt-chl span{font-size:18px}#kd-tut-e[data-at=h] .kdt-say p.kdt-b0{font-size:27px}.kdt-beat{padding:76px 26px 24px}.kdt-say{padding:4px 0 12px}.kdt-say p{font-size:22px;line-height:1.32;margin-bottom:.45em}.kdt-say p.kdt-s0,.kdt-say p.kdt-m0{font-size:16px;line-height:1.42;margin-bottom:9px}.kdt-say p.kdt-j{margin-bottom:.12em}.kdt-say p.kdt-b0{font-size:32px}.kdt-say img{width:80px;height:80px;margin-bottom:12px}.kdt-shot{max-height:28vh;margin-bottom:16px}.kdt-opt{gap:8px}#kd-tut-e .kdt-opt button{min-height:48px}#kd-tut-e .kdt-opt button.kdt-pi{min-height:62px}#kd-tut-e .kdt-nm,#kd-tut-e .kdt-ci{min-height:48px}}
@media(prefers-reduced-motion:reduce){#kd-tut-e,#kd-tut-e *{animation:none!important;transition:none!important}.kdt-say i{opacity:1}}`;
D.head.appendChild(css);

function K(){return window.__kd}function H(){return window.__kdTut||{}}
function L(){var l=K()&&K().L;return TX[l]?l:'he'}function li(){return LS.indexOf(L())}
function me(){var p=K().P;return p.me||(p.me={n:'',a:'study',m:-1})}function fem(){return me().g==='f'}
function jl(k,d){try{var v=JSON.parse(localStorage.getItem(k)||'null');return v&&typeof v==='object'?v:d}catch(e){return d}}
function js(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function dk(d){return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()}function today(){return dk(new Date())}
function holy(){try{return !!(window.kdHoly&&kdHoly(new Date()))}catch(e){return false}}
function nb(s){return String(s).replace(/\bGod\b/g,'G-d').replace(/\bDios\b/g,'D-os').replace(/\b([GD])-(d|os)\b/g,'$1\u2011$2')}
function pk(v){return Array.isArray(v)?(v[fem()?1:0]):v}
function fill(s,o){o=o||{};var h=new Date().getHours(),g=TX[L()].gr[h<4||h>=17?2:h<12?0:1];return nb(s).replace(/\{(\w)\}/g,function(m,k){return k==='n'?(me().n||''):k==='g'?g:o[k]!=null?o[k]:m})}
function T(k,o){return fill(pk(TX[L()][k]),o)}
function sname(id){var s=K().byId(id);if(!s)return '';return String(K().T(s[2],s[3]))}
function save(){var k=K();k.save();try{k.applySet()}catch(e){}try{k.render()}catch(e){}}

/* ---------- music: the app's own player ---------- */
function fab(){return D.getElementById('nigfab')}function playing(){var f=fab();return !!f&&f.classList.contains('on')}
var quiet=false,tried=false;
function toggle(){var b=D.getElementById('nig-p');if(b)b.click()}
function silenced(){var n=jl('kd_ng',null);return !!(n&&n.w===0&&n.t>0)}/* the person stopped the music in the past */
function music(){if(tried||quiet||holy()||silenced())return;tried=true;if(!playing())toggle();setTimeout(bar,700)}

/* ---------- the stage ---------- */
var E=null,run=0,hurry=null,fab0=null;
var P={moon:'M20 14.5A8.500 8.500 0 0 1 9.500 4 8.500 8.500 0 1 0 20 14.500z',sun:'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.400 1.400M17.600 17.600 19 19M19 5l-1.400 1.400M6.400 17.600 5 19',spk:'M4 10v4h4l5 4V6L8 10z',wv:'M16.500 9a4 4 0 0 1 0 6M19 6.500a8 8 0 0 1 0 11'};
function $(s){return E.querySelector(s)}
function light(){return R.dataset.theme==='light'}
function bar(){if(!E)return;var on=playing()||!quiet&&(tried||!silenced()&&!holy());$('.kdt-mu').innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+P.spk+(on?P.wv:'')+'"/></svg><span>'+T(on?'mon':'moff')+'</span>';$('.kdt-mu').setAttribute('aria-pressed',on);
 var d=$('.kdt-dn'),t=T(light()?'night':'day');d.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+(light()?P.moon:P.sun)+'"/></svg>';d.setAttribute('aria-label',t);d.title=t;d.hidden=!window.kdLine;$('.kdt-sk').textContent=T(E.dataset.at==='h'?'ek':'skip');
 E.dir=L()==='he'?'rtl':'ltr';E.lang=L();E.setAttribute('aria-label',T('dlg'))}
function open(at){if(E)return;E=D.createElement('div');E.id='kd-tut-e';E.setAttribute('role','dialog');E.setAttribute('aria-modal','true');
 E.innerHTML='<div class="kdt-sky kdt-yk"></div><div class="kdt-sky kdt-ym"></div><div class="kdt-sky kdt-yh"></div><div class="kdt-col"><div class="kdt-bar"><button type="button" class="kdt-mu"></button><button type="button" class="kdt-dn"></button><button type="button" class="kdt-sk"></button></div><div class="kdt-beat"><div class="kdt-say" tabindex="-1" aria-live="polite"></div><div class="kdt-opt"></div></div><div class="kdt-fr"></div></div>';
 E.dataset.at=at;D.body.appendChild(E);if(H().trapOn)H().trapOn(E,function(){if(!$('.kdt-sk').hidden)$('.kdt-sk').click()});
 $('.kdt-mu').onclick=function(e){e.stopPropagation();if(playing()){quiet=true;toggle()}else if(quiet||!tried&&(silenced()||holy())){quiet=false;tried=true;toggle()}else{quiet=true;/* still loading: stop it once it starts */[400,1200,3000].forEach(function(d){setTimeout(function(){if(quiet&&playing())toggle();bar()},d)})}setTimeout(bar,60);setTimeout(bar,900)};
 $('.kdt-dn').onclick=function(e){e.stopPropagation();kdLine.set(light()?'night':'day');bar()};
 E.addEventListener('click',function(e){if(!e.target.closest('.kdt-mu'))music();if(!e.target.closest('button,input,select,label')&&hurry&&!$('.kdt-beat').classList.contains('kdt-ou'))hurry()});
 bar()}
function close(){run++;if(hurry)hurry();if(!E)return;var e=E;E=null;if(H().trapOff)H().trapOff(e);e.classList.add('bye');setTimeout(function(){e.remove()},calm?0:420)}
function wait(ms,id){return new Promise(function(ok,no){var t,end=function(){clearTimeout(t);hurry=null;id===run?ok():no('stop')};t=setTimeout(end,calm?0:ms);hurry=end})}
var POS={lamp:'50% 100%',hills:'50% 68%',kotel:'50% 42%'};
/* one screen: lines appear word by word, then the answers. A touch shows everything at once. */
async function beat(id,lines,opts,o){o=o||{};var B=$('.kdt-beat'),say=$('.kdt-say'),op=$('.kdt-opt');B.classList.add('kdt-ou');op.classList.remove('kdt-on');await wait(say.childNodes.length?340:60,id);
 say.replaceChildren();op.replaceChildren();op.className='kdt-opt'+(o.two?' kdt-t0':'');say.className='kdt-say'+(o.center?' kdt-c0':'');B.scrollTop=0;$('.kdt-sk').hidden=!!o.must;
 if(o.logo){var m=new Image;m.src='pic/s/logo.webp';m.alt='Kudsha';say.append(m)}
 if(o.yed&&window.kdYed){var yf=kdYed.face();if(yf)say.append(yf)}
 if(o.shot!=null){var s=D.createElement('div');s.className='kdt-shot';s.style.backgroundImage='url(pic/guide-'+L()+'.webp)';s.style.backgroundSize='400% auto';s.style.backgroundPosition=((light()?0:1)+(fem()?2:0))*100/3+'% '+o.shot*50+'%';say.append(s)}
 var at=120;lines.reduce(function(a,x){if(!Array.isArray(x))x=[x,''];var q=String(x[0]).split('\n').filter(Boolean);return a.concat(q.map(function(t,i){return [t,x[1],x[2],i<q.length-1]}))},[]).forEach(function(x){var p=D.createElement('p');p.className=x[1]?{s:'kdt-s0',me:'kdt-m0',big:'kdt-b0'}[x[1]]:'';if(x[3])p.classList.add('kdt-j');if(x[2]){p.lang=x[2];p.dir=x[2]==='he'?'rtl':'ltr'}String(x[0]).split(/(\s+)/).forEach(function(w){if(!w.trim()){p.append(w);return}var i=D.createElement('i');i.textContent=nb(w);i.style.animationDelay=at+'ms';at+=60;p.append(i)});at+=240;say.append(p)});
 if(o.shot!=null){var d=D.createElement('div');d.className='kdt-d3';d.innerHTML=[0,1,2].map(function(k){return '<b'+(k===o.shot?' class="on"':'')+'></b>'}).join('');say.append(d)}
 if(o.node){o.node.style.animationDelay=at+'ms';say.append(o.node);at+=300}
 var res,got=new Promise(function(r){res=r}),f,c;
 if(o.field){f=D.createElement('input');f.className='kdt-nm';f.placeholder=o.field;f.setAttribute('aria-label',o.field);f.maxLength=30;f.autocomplete='given-name';f.value=me().n||'';op.append(f)}
 if(o.city){var l=D.createElement('label');l.className='kdt-la';l.htmlFor='kdt-ci';l.textContent=T('city');c=D.createElement('select');c.className='kdt-ci';c.id='kdt-ci';(kdX.CITIES||[]).forEach(function(x){var e=D.createElement('option');e.value=x[0];e.textContent=K().T(x[1],x[2]);c.append(e)});c.value=o.city;op.append(l,c);if(window.kdGeo&&kdGeo.can()){var gb=D.createElement('button');gb.type='button';gb.className='kdt-geo';gb.textContent=kdGeo.label();var gp=D.createElement('p');gp.className='kdt-gp';gp.setAttribute('role','status');op.append(gb,gp);gb.onclick=function(){gb.disabled=true;gp.textContent='';kdGeo.ask(function(ok){var z=kdX.loc();gb.disabled=false;gb.setAttribute('aria-pressed',!!ok);gb.textContent=kdGeo.label()+(ok?' ✓':'');gp.textContent=ok?'':kdGeo.say();if(ok){if(z[0]==='custom'&&!c.querySelector('[value=custom]')){var e=D.createElement('option');e.value='custom';e.textContent=K().T(z[1],z[2]);c.prepend(e)}c.value=z[0]}});gb.textContent=kdGeo.label()};c.onchange=function(){gb.setAttribute('aria-pressed','false');gb.textContent=kdGeo.label()}}}
 opts.forEach(function(t,i){var b=D.createElement('button');b.type='button';if(o.flags){b.className='kdt-l0';b.innerHTML=flag(LS[i])+'<span></span>';b.lastChild.textContent=t;b.lang=LS[i]}else b.textContent=nb(t);
  if(o.flags){}else if(opts.length===1||(o.lead&&!i))b.className='kdt-p0';if(o.pics){b.className='kdt-pi';b.style.setProperty('--im','url(pic/'+o.pics[i]+'.jpg)');b.style.setProperty('--ps',POS[o.pics[i]]||'50% 45%')}
  b.onclick=function(){if(o.on&&o.on(i))return;if(f&&!f.value.trim()){f.focus();return}res({i:i,v:f?f.value.trim():c?c.value:''})};op.append(b)});
 B.classList.remove('kdt-ou');try{say.focus({preventScroll:true})}catch(e){}await wait(at,id);say.querySelectorAll('i').forEach(function(i){i.style.animationDelay='0ms'});if(o.node)o.node.style.animationDelay='0ms';op.classList.add('kdt-on');
 var v=await got;if(id!==run)throw 'stop';return v}
function go(f,at){var id=++run;open(at);$('.kdt-sk').onclick=function(){close()};f(id).catch(function(e){if(e!=='stop'){close();throw e}})}

/* ---------- the four answers of the home page ("how are you today") ---------- */
var MO=['chok','chassidut','stories','siddur'],PI=['hills','stairs','lamp','kotel'];
function moods(){var q=TX[L()];return fem()&&q.fof||q.fo}
async function feel(id,pre,yed){var m=(await beat(id,pre.concat([T('f')]),moods(),{two:1,pics:PI,yed:yed})).i;K().P.mood={d:today(),k:m};save();if(E){var s=$('.kdt-sky.kdt-ym');s.style.backgroundImage='url(pic/'+PI[m]+'.jpg)';s.style.backgroundPosition=PI[m]==='lamp'?'42% 100%':'center';E.dataset.at='m'}return m}
function enter(sec){close();if(sec)setTimeout(function(){var b=window.kdProg&&kdProg.get(sec),k=K(),x=k.byId(sec),m=window.kdShell&&kdShell.map[x&&x[1]],P=k.P,t=today(),l;if(b){kdProg.resume(sec);return}if(!m){H().openSec(sec);return}
 P.seen[sec]=(P.seen[sec]||0)+1;P.last=sec;P.log=P.log||{};l=P.log[sec]||(P.log[sec]=[]);if(l.indexOf(t)<0)l.push(t);k.save();kdShell.open(m,'')},60)}
function ent(){return jl('kd_ent',{})}function put(k,v){var e=ent();e[k]=v;js('kd_ent',e)}

/* a step from learn.json as floating lines */
function airy(t){return String(t||'').replace(/[.]\s*$/,'').replace(/[,:.]\s+/g,'\n').replace(/"([^"]*)"/g,L()==='es'?'«$1»':'“$1”')}
/* ---------- 1. first visit ---------- */
function city0(){var m=me(),z='',a=kdX.CITIES||[],i;if(m.city)return m.city;try{z=Intl.DateTimeFormat().resolvedOptions().timeZone}catch(e){}for(i=0;i<a.length;i++)if(a[i][5]===z)return a[i][0];try{var q=K().city()[0];return q==='custom'?'jer':q}catch(e){return 'jer'}}
function done(){js('kd_tut',{done:Date.now(),v:2});js('kd_ob',{done:1});put('v',today());try{scrollTo(0,0)}catch(e){}}
async function first(id){
 /* skipping before a choice: the language of the device, not Hebrew for everyone */
 var had=0;try{had=localStorage.getItem('lang')}catch(e){}var sk=$('.kdt-sk');if(!had&&sk)sk.addEventListener('click',function(){var z=0;try{z=localStorage.getItem('kd_lc')}catch(e){}if(z)return;var n=String(navigator.language||'he').slice(0,2);K().setLang(n==='he'||n==='iw'?'he':n==='es'?'es':'en')},true);
 var a=await beat(id,[['באיזו שפה נלמד?','','he'],['Choose your language','s','en'],['Elige tu idioma','s','es']],['עברית','English','Español'],{logo:1,center:1,flags:1,must:1});
 if(L()!==LS[a.i]||!localStorage.getItem('lang'))K().setLang(LS[a.i]);try{localStorage.setItem('kd_lc','1')}catch(e){}bar();
 a=await beat(id,[T('n1'),[T('n2'),'s'],T('n3')],TX[L()].ng,{field:T('nph'),two:1,must:1});
 me().n=a.v.slice(0,30);me().g=a.i?'f':'m';save();
 var m=await feel(id,[T('hi')].concat(window.kdYed&&kdYed.on()?[[kdYed.hello(),'s']]:[]),1);
 a=await beat(id,[[moods()[m],'me'],fill(pk(TX[L()].fr[m])),T('nus'),[T('nus2'),'s']],TX[L()].nu,{two:1,city:city0(),must:1});
 var n=['em','ash','sf','chabad','em'][a.i],c=(kdX.CITIES||[]).filter(function(x){return x[0]===a.v})[0];me().nu=n;me().eda=n==='em'?'s':'a';if(c){me().city=c[0];K().stg().il=c[6]?'il':'di'}else if(a.v==='custom')K().stg().il=kdX.loc()[6]?'il':'di';save();if(H().sync)H().sync();
 $('.kdt-sk').onclick=function(){done();close()};
 for(var k=0;k<3;k++){var g=TX[L()].g[k];a=await beat(id,[g[0],[fill(pk(g[1])),'s']],k<2?[T('next')]:[T('start',{s:sname(MO[m])}),T('home')],{shot:k,lead:1})}
 done();enter(a.i?null:MO[m])}

/* ---------- 2. coming back ---------- */
function place(){var a=jl('kd_pos',{});return Object.keys(a).filter(function(k){return K().byId(k)&&window.kdProg&&kdProg.get(k)}).sort(function(x,y){return a[y].t-a[x].t})[0]}
/* Yedidya (kd-yedidya.js): a face on the first visit, a short film on the return and closing screens */
function yed(k){return window.kdYed?kdYed.row(k):null}
var LE=null;function learn(){return LE||(LE=fetch('kx/learn.json').then(function(r){return r.json()}).catch(function(){LE=null;return {}}))}
function days(){return K().P.days||[]}
function gap(){var m=0;days().forEach(function(k){var a=k.split('-'),t=new Date(+a[0],a[1]-1,+a[2]).getTime();if(t>m)m=t});return m?Math.round((new Date().setHours(0,0,0,0)-m)/864e5):-1}
async function back(id){var q=TX[L()],n=me().n,N=days().length,p=place(),sec=p||'chok',a,s=ent().step,pre=[];
 if(gap()>=7){put('step',null);var m=await feel(id,[n?T('w1'):T('w0'),[N>1&&p?T('w2',{d:N}):T('w3'),'s']]);
  a=await beat(id,[[moods()[m],'me'],fill(pk(q.fr[m])),[q.fs[m],'s']],[T('start',{s:sname(MO[m])}),T('home')],{lead:1,node:m===3?null:yed(0)});return enter(a.i?null:MO[m])}
 var tx='';if(s){var J=await learn();tx=J[s.k]&&J[s.k].d&&J[s.k].d[li()]||''}
 var hi=n?T('back'):T('back0');
 if(tx){a=await beat(id,[hi,[T('step'),'s'],airy(tx),T('how')],q.yo);put('step',null);pre=[[q.yo[a.i],'me'],fill(pk(q.yr[a.i]))]}else pre=[hi];
 a=await beat(id,pre.concat([[(N>0?T('cnt',{d:N+1})+'\n':'')+(p?T('place'):''),'s']]),[T(p?'cont':'start',{s:sname(sec)}),T('home')],{lead:1,node:yed(0)});enter(a.i?null:sec)}

/* ---------- 3. after learning: one screen, no questions ---------- */
var ROT=['m6','m4','shalom','m5','tehillim','m0','siddur'];
function stepKey(J){var mw=jl('kd_mw',{}).m||[],g=(me().goals2||[]).map(function(x){return x.id}),c=mw.map(function(i){return 'm'+i}).concat(g).filter(function(k){return J[k]&&J[k].d&&k!=='einayim'&&k!=='teshuva'});if(!c.length)c=ROT;return c[Math.floor(Date.now()/864e5)%c.length]}
/* what was learned today: seconds per section, taken from the app's own learning clock, and units marked as completed.
   kd_sec {d:day, t:clock at last look, k:section, s:{section:seconds}, b:completed units at the start of the day} */
var UN=[['basis-done'],['shabbat-done'],['chinuch1','done'],['sb-done'],['chok-done'],['mish1','done'],['bavli1','done'],['yeru1','done'],['ch-done'],['anc-done'],['dh-done'],['tales-done'],['tales-biur'],['kd_ts','done'],['kd_journey','done']];
function units(){return UN.reduce(function(n,x){var o=jl(x[0],null);if(o&&x[1])o=o[x[1]];return n+(o&&typeof o==='object'?Object.keys(o).length:0)},0)}
function folder(u){var m=/(?:^|\/)s\/([^\/?#]+)\/([^\/?#]*)(?:\?[^#]*)?(#\w+)?/.exec(u||'');return m?m[1]==='derech'&&m[3]?m[1]+m[3]:m[1]:''}
function clock(){return (jl('kd_tm',{}).d||{})[today()]||0}
function track(){var o=jl('kd_sec',{}),t=today(),c=clock(),f=D.getElementById('shell-f'),k=f?folder(f.getAttribute('src')):'',ch=false;
 if(o.d!==t){o={d:t,t:c,k:k,s:{},b:units()};ch=true}
 if(c>o.t){var w=o.k||k;if(w)o.s[w]=(o.s[w]||0)+c-o.t;o.t=c;ch=true}
 if(k&&k!==o.k){o.k=k;ch=true}if(ch)js('kd_sec',o)}
function fname(k){var M=window.kdShell&&kdShell.map||{},a=K().S||[],i,m;for(i=0;i<a.length;i++){m=M[a[i][1]];if(m&&folder(m.p)===k)return String(K().T(a[i][2],a[i][3]))}for(i in M)if(folder(M[i].p)===k){m=M[i];return [m.t,m.te||m.t,m.ts||m.te||m.t][li()]}return ''}
function mins(n){return n===1?T('m1'):T('mm',{d:n})}
/* no Yedidya right after prayer, Zohar, Sod, mourning or healing */
var NOY=/^(siddur|bircat|tehillim|sod|ancient|aveilut|heal|derech.*)$/;
var JK={gem:'gemara',bavli:'gemara',yerushalmi:'gemara',middot:'middah','derech#hitbodedut':'hitbodedut'};
async function finish(id){track();var J=await learn(),o=jl('kd_sec',{}),t=today(),S=o.d===t?o.s:{},ks=Object.keys(S).filter(function(k){return S[k]>=60&&fname(k)}).sort(function(a,b){return S[b]-S[a]}),pos=jl('kd_pos',{}),un=o.d===t?units()-o.b:0;
 var node=D.createElement('div'),dl=D.createElement('dl');node.className='kdt-sum';dl.className='kdt-led';
 function row(a,b,c,sm){var w=D.createElement('div'),x=D.createElement('dt'),y=D.createElement('dd');if(c)w.className=c;x.textContent=nb(a);if(sm){var e=D.createElement('small');e.dir='auto';e.textContent=sm;x.append(e)}y.textContent=b;w.append(x,y);dl.append(w)}
 ks.slice(0,3).forEach(function(k){var b=pos[k];row(fname(k),mins(Math.floor(S[k]/60)),'',b&&b.l&&dk(new Date(b.t))===t?b.l:'')});
 row(T('tm'),mins(Math.max(1,Math.floor(clock()/60))),'kdt-tot');if(un>0)row(T('un'),un===1?T('u1'):T('uu',{d:un}));row(T('ld'),String(days().length));node.append(dl);
 var q=D.createElement('p');q.className='kdt-q0';q.textContent=T('q');var qs=D.createElement('small');qs.textContent=T('qs');q.append(qs);node.append(q);
 var c=ks.map(function(k){return JK[k]||k}).concat(stepKey(J),ROT).filter(function(k,i,a){return k!=='chok'&&J[k]&&J[k].d&&a.indexOf(k)===i})/* the chok step speaks to someone who has not started yet */,n=0,ch=D.createElement('div');ch.className='kdt-chl';
 function put1(){ch.replaceChildren();var h=D.createElement('b');h.textContent=T('e3');ch.append(h);airy(J[c[n]].d[li()]).split('\n').forEach(function(x){var e=D.createElement('span');e.textContent=nb(x);ch.append(e)})}
 var on=c.length>0;if(on){ch.setAttribute('aria-live','polite');put1();node.append(ch)}
 var yr=NOY.test(o.k||'')?null:yed(1);if(yr)node.append(yr);
 await beat(id,[[T('e2'),'big'],[me().n?T('e1'):T('e0'),'s']],on?[T('ta'),T('ot')]:[T('ek')],{center:1,lead:1,node:node,on:function(i){if(!on||!i)return false;n=(n+1)%c.length;put1();return true}});
 if(on)put('step',{k:c[n],d:t});close()}

/* ---------- when ---------- */
var open0=false;
function deep(){return H().deep&&H().deep()}
function tick(){if(!K()||!H().atHome)return;track();var sh=D.body.classList.contains('sh-open')||!!D.getElementById('shell-f');if(E||!(jl('kd_tut',{}).done)){open0=sh;return}
 var e=ent(),t=today();
 if(sh){if(e.v!==t)put('v',t);open0=true;return}
 if(!H().atHome()||D.hidden)return;
 if(open0){open0=false;var s=(jl('kd_tm',{}).d||{})[t]||0;if(e.f!==t&&s>=180&&days().indexOf(t)>=0&&!holy()){put('f',t);go(finish,'h')}return}
 if(e.v!==t){put('v',t);if(holy()||deep()||gap()<1)return;go(back,'k')}}
window.kdEntry={first:function(){if(!E)go(first,'k')},back:function(){if(!E)go(back,'k')},finish:function(){if(!E)go(finish,'h')},flag:flag,busy:function(){return !!E}};

/* ---------- flags on the language buttons of home and settings ---------- */
var LBL={EN:'en',ES:'es','עב':'he'};
function flags(){D.querySelectorAll('#app button[data-lang],button.lang[data-lang]').forEach(function(b){var l=LBL[b.textContent.trim()];if(l&&!b.querySelector('.kdt-fl'))b.insertAdjacentHTML('afterbegin',flag(l))});
 D.querySelectorAll('#set [data-st^="lang:"]').forEach(function(b){var l=b.dataset.st.split(':').pop();if(FL[l]&&!b.querySelector('.kdt-fl'))b.insertAdjacentHTML('afterbegin',flag(l))})}
function boot(){if(!K()||!window.__kdTut){setTimeout(boot,200);return}flags();new MutationObserver(function(){flags();if(E)bar()}).observe(R,{attributes:true,attributeFilter:['lang','data-theme']});var s=D.getElementById('set');if(s)new MutationObserver(flags).observe(s,{childList:true,subtree:true});
 setTimeout(function(){tick();setInterval(tick,1200)},deep()?2600:600)}
boot();
})();
