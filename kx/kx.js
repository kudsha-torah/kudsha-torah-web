/* Kudsha tools module: loaded by the home page after it starts. Needs window.kdX (exposed by the home script) and window.kdShell. */
(function(){
var X=window.kdX;if(!X||window.kdTools)return;
function L(){var l=document.documentElement.lang;return l==='en'||l==='es'?l:'he'}
function t(he,en,es){var l=L();return l==='he'?he:(l==='es'&&es!=null?es:en)}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function ld(k,d){try{var v=localStorage.getItem('kx:'+k);return v?JSON.parse(v):d}catch(e){return d}}
var REF=function(){};
function sv(k,v){var ok=false;try{localStorage.setItem('kx:'+k,JSON.stringify(v));ok=true}catch(e){}try{REF()}catch(e){}return ok}
function posGet(){try{return JSON.parse(localStorage.getItem('kd:pos')||'{}')||{}}catch(e){return {}}}
function dk(d){return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()}
function loc(){return L()==='he'?'he':L()==='es'?'es':'en'}
function sec(id){var m=window.kdShell&&kdShell.map,k;if(!m)return null;for(k in m){if(m[k].n===id||m[k].p==='s/'+id+'/index.html')return m[k]}return null}
function go(id,hash){var s=sec(id);if(s)kdShell.open(s,hash||'')}
/* resume a section at the position saved when it was last closed (kd:pos, written by the shell) */
function hasPos(id){var s=sec(id);return !!(s&&posGet()[s.n||s.u])}
function go2(id){var s=sec(id);if(s){var p=posGet()[s.n||s.u]||{};kdShell.open(s,p.h||'',p.y||0)}}
function ico(p){return '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+p+'"/></svg>'}
function copy(text,btn,okTxt){var done=function(){if(btn){var o=btn.textContent;btn.textContent=okTxt;setTimeout(function(){btn.textContent=o},1800)}};
  try{navigator.clipboard.writeText(text).then(done,function(){fallback()})}catch(e){fallback()}
  function fallback(){var ta=document.createElement('textarea');ta.value=text;document.body.appendChild(ta);ta.select();try{document.execCommand('copy');done()}catch(e){}ta.remove()}}

/* ---------- sheet ---------- */
var root=document.createElement('div');root.id='kx';root.hidden=true;root.setAttribute('role','dialog');
root.innerHTML='<div class="kxbar"><button type="button" id="kx-back"></button><h2 id="kx-t"></h2></div><div class="kxbody"><div class="kxin" id="kx-b"></div></div>';
document.body.appendChild(root);
var B=document.getElementById('kx-b'),cur=null,TOOLS={};
function reg(id,he,en,es,subHe,subEn,subEs,icon,fn){TOOLS[id]={he:he,en:en,es:es,sh:subHe,se:subEn,ss:subEs,ic:icon,fn:fn}}
function openTool(n){cur=n;root.hidden=false;document.documentElement.style.overflow='hidden';draw();var b=root.querySelector('.kxbody');if(b)b.scrollTop=0;try{document.getElementById('kx-back').focus()}catch(e){}}
function closeTool(){root.hidden=true;cur=null;document.documentElement.style.overflow='';home()}
function draw(){if(!cur||!TOOLS[cur])return;var T=TOOLS[cur],l=L();root.dir=l==='he'?'rtl':'ltr';root.lang=l;
  document.getElementById('kx-back').textContent=t('חזרה לדף הבית','Back to home','Volver al inicio');
  document.getElementById('kx-t').textContent=t(T.he,T.en,T.es);var y=root.querySelector('.kxbody').scrollTop;B.innerHTML='';T.fn(B);root.querySelector('.kxbody').scrollTop=y}
document.getElementById('kx-back').addEventListener('click',closeTool);
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!root.hidden&&document.getElementById('shell').hidden)closeTool()});
B.addEventListener('click',function(e){var a=e.target.closest('[data-kgo]');if(a){e.preventDefault();var p=a.dataset.kgo.split('#');go(p[0],p[1]?'#'+p[1]:'');return}
  var o=e.target.closest('[data-ktool]');if(o){openTool(o.dataset.ktool)}});

/* ---------- home block ---------- */
var hb=document.createElement('div');hb.id='kx-home';
function home(){var l=L();hb.dir=l==='he'?'rtl':'ltr';
  hb.innerHTML='<h3>'+t('הכלים שלי','My tools','Mis herramientas')+'</h3><div class="kxg">'+toolKeys().map(function(k){var T=TOOLS[k],c=cont(k);return '<button type="button" class="kxb" data-k="'+k+'">'+ico(T.ic)+'<span>'+esc(t(T.he,T.en,T.es))+'<small>'+esc(c||t(T.sh,T.se,T.ss))+'</small></span>'+(c?'<i class="kxcont" data-kc="'+k+'" role="button">'+t('המשך','Continue','Continuar')+'</i>':'')+'</button>'}).join('')+'</div>'}
/* most useful first: times, learning track, calendar, notes, ask, family, offline */
function toolKeys(){var o=['zmanim','track','calendar','notes','ask','family','offline'],a=o.filter(function(k){return TOOLS[k]});Object.keys(TOOLS).forEach(function(k){if(a.indexOf(k)<0)a.push(k)});return a}
/* status line shown on a tool tile once the user has chosen something in it */
function cont(k){try{if(k==='track'){var s=ld('trk',null);if(!s)return '';var tr=TR.filter(function(x){return x[0]===s.g})[0]||TR[0];return t(tr[1],tr[2],tr[3])+' · '+stk(s.done||[])+' '+t('ימים ברצף','day streak','días seguidos')}
  if(k==='zmanim'){var l=ld('loc',null);if(!l)return '';var c=locObj();return t(c[1],c[2],c[2])}
  if(k==='notes'){var b=ld('bm',[]);return b.length?b.length+' '+t('שמורים','saved','guardados'):''}
  if(k==='family'){return ld('fam',null)?t('הבחירה שלך שמורה','Your choice is saved','Tu selección está guardada'):''}}catch(e){}return ''}
function resume(k){if(k==='track'){var s=ld('trk',null),tr=TR.filter(function(x){return s&&x[0]===s.g})[0]||TR[0];go2(tr[4])}else openTool(k)}
hb.addEventListener('click',function(e){var kc=e.target.closest('[data-kc]');if(kc){e.stopPropagation();resume(kc.dataset.kc);return}var b=e.target.closest('.kxb');if(b)openTool(b.dataset.k)});
var anchor=document.getElementById('rem');if(anchor&&anchor.parentNode)anchor.parentNode.insertBefore(hb,anchor.nextSibling);
new MutationObserver(function(){home();shiur();if(cur)draw()}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});

/* ---------- 1. personal learning track ---------- */
var TR=[['chok','חוק לישראל','Chok LeYisrael','Chok LeYisrael','chok'],['daily','הלכה יומית','Daily Halacha','Halajá diaria','daily'],['parasha','פרשת השבוע','Weekly Parasha','Parashá semanal','parasha'],['bavli','גמרא','Gemara (Talmud Bavli)','Guemará (Talmud Bavli)','bavli'],['mishnah','משנה','Mishnah','Mishná','mishnah'],['halacha','הלכות מבוארות','Halacha Explained','Halajá explicada','halacha']];
function stk(done){var n=0,d=new Date();if(done.indexOf(dk(d))<0)d.setDate(d.getDate()-1);while(done.indexOf(dk(d))>=0){n++;d.setDate(d.getDate()-1)}return n}
function best(done){var m={},mx=0;done.forEach(function(k){m[k]=1});done.forEach(function(k){var p=k.split('-'),d=new Date(+p[0],+p[1]-1,+p[2]-1);if(!m[dk(d)]){var n=0,e=new Date(+p[0],+p[1]-1,+p[2]);while(m[dk(e)]){n++;e.setDate(e.getDate()+1)}if(n>mx)mx=n}});return mx}
reg('track','מסלול לימוד אישי','My learning track','Mi camino de estudio','בוחרים מטרה ומתקדמים יום אחרי יום','Pick a goal and grow day by day','Elige una meta y avanza día a día','M5 4h14v16H5zM9 9h6M9 13h6',function(el){
  var s=ld('trk',{g:'chok',m:10,done:[]}),tr=TR.filter(function(x){return x[0]===s.g})[0]||TR[0],today=dk(new Date()),isd=s.done.indexOf(today)>=0,sk=stk(s.done),h='';
  var nm=function(x){return t(x[1],x[2],x[3])};
  h+='<div class="kxc"><h3>'+t('המטרה שלי','My goal','Mi meta')+'</h3><div class="kxchips">'+TR.map(function(x){return '<button type="button" data-g="'+x[0]+'" aria-pressed="'+(x[0]===s.g)+'">'+esc(nm(x))+'</button>'}).join('')+'</div>';
  h+='<label>'+t('כמה דקות ביום','Minutes per day','Minutos por día')+'<select id="kt-m">'+[5,10,20,30,60].map(function(m){return '<option'+(m===s.m?' selected':'')+'>'+m+'</option>'}).join('')+'</select></label></div>';
  var par='';if(s.g==='parasha'){var w=X.weekPar();if(w)par='<p>'+esc(t('פרשת '+w.he,'Parashat '+w.en,'Parashá '+w.en))+'</p>'}
  h+='<div class="kxc"><h3>'+t('המנה של היום','Today\'s portion','La porción de hoy')+'</h3><p>'+esc(nm(tr))+' · '+s.m+' '+t('דקות','min','min')+'</p>'+par+'<div class="kxrow"><button type="button" class="kxbtn" id="kt-open">'+(hasPos(tr[4])?t('המשך מהנקודה שעצרת','Continue where you stopped','Continuar donde lo dejaste'):t('לפתוח וללמוד','Open and learn','Abrir y estudiar'))+'</button><button type="button" class="kxbtn s" id="kt-done" aria-pressed="'+isd+'">'+(isd?'✓ '+t('למדתי היום','Learned today','Estudié hoy'):t('סימנתי: למדתי היום','Mark: I learned today','Marcar: estudié hoy'))+'</button></div></div>';
  var wk=[],d=new Date();d.setDate(d.getDate()-6);var dn=t('אבגדהוש'.split('').join('|'),'S|M|T|W|T|F|S','D|L|M|M|J|V|S').split('|');
  for(var i=0;i<7;i++){var k=dk(d);wk.push('<span class="'+(s.done.indexOf(k)>=0?'y ':'')+(i===6?'t':'')+'"><i></i>'+dn[d.getDay()]+'</span>');d.setDate(d.getDate()+1)}
  h+='<div class="kxc"><div class="kxst"><div><b>'+sk+'</b><span>'+t('ימים ברצף','day streak','días seguidos')+'</span></div><div><b>'+best(s.done)+'</b><span>'+t('הרצף הארוך','longest streak','mejor racha')+'</span></div><div><b>'+s.done.length+'</b><span>'+t('ימי לימוד','learning days','días de estudio')+'</span></div></div><div class="kxwk">'+wk.join('')+'</div>'+(sk>=7?'<p>'+t('שבוע שלם ברצף. חזק וברוך!','A full week in a row. Strength and blessing!','Una semana completa. ¡Fuerza y bendición!')+'</p>':'')+'</div>';
  h+='<p class="kxn">'+t('הסימון הוא על מצפונך; הנתונים נשמרים במכשיר הזה בלבד.','Marking is on the honor system; data is kept on this device only.','El marcado es de confianza; los datos se guardan solo en este dispositivo.')+'</p>';
  el.innerHTML=h;
  el.querySelectorAll('[data-g]').forEach(function(b){b.onclick=function(){s.g=b.dataset.g;sv('trk',s);draw()}});
  el.querySelector('#kt-m').onchange=function(){s.m=+this.value;sv('trk',s);draw()};
  el.querySelector('#kt-open').onclick=function(){go2(tr[4])};
  el.querySelector('#kt-done').onclick=function(){var i=s.done.indexOf(today);if(i>=0)s.done.splice(i,1);else s.done.push(today);sv('trk',s);draw()}});

/* ---------- 2. zmanim by location ---------- */
function zcalc(d,c){var s=X.sunUTC(d,c[3],c[4]);if(!s)return null;var sh=(s[1]-s[0])/12,f=function(m){return X.remTime(d,m,c[5])};
  var Z=[['dawn','עלות השחר','Dawn (Alot HaShachar)','Alba (Alot HaShajar)',s[0]-1.2*sh],['rise','הנץ החמה','Sunrise','Salida del sol',s[0]],['shmaM','סוף זמן קריאת שמע (מג״א)','Latest Shema (Magen Avraham)','Último Shemá (Maguén Avraham)',s[0]+2.4*sh],['shma','סוף זמן קריאת שמע (גר״א)','Latest Shema (Gra)','Último Shemá (Gra)',s[0]+3*sh],['shach','סוף זמן תפילה (גר״א)','Latest Shacharit (Gra)','Último Shajarit (Gra)',s[0]+4*sh],['noon','חצות היום','Midday','Mediodía',s[0]+6*sh],['mg','מנחה גדולה','Mincha Gedola','Minjá Guedolá',s[0]+6.5*sh],['mk','מנחה קטנה','Mincha Ketana','Minjá Ketaná',s[0]+9.5*sh],['plag','פלג המנחה','Plag HaMincha','Plag HaMinjá',s[0]+10.75*sh],['set','שקיעה','Sunset','Puesta del sol',Math.floor(s[1])],['tzeit','צאת הכוכבים','Nightfall','Salida de las estrellas',s[1]+.225*sh]];
  return {Z:Z,f:f,sh:sh,s:s}}
function locObj(){if(X.loc){var a=X.loc();if(a[0]==='custom'&&!a[2])a[1]=a[2]=t('מיקום שלי','My location','Mi ubicación');var s=ld('loc',null);if(s&&s.id==='custom'&&!s.lat&&!s.lon&&a[0]!=='custom')return ['custom','','',0,0,s.tz||'UTC',0];return a}return X.remCity()}
var zday=0;
reg('zmanim','זמני היום לפי מיקום','Times by location','Horarios por ubicación','זמני תפילה ושבת, ומצוות היום לפי השעה','Prayer and Shabbat times, and what fits this hour','Horarios de tefilá y Shabat, y lo que corresponde a esta hora','M12 7v5l3 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18',function(el){
  var gOn=!!window.kdGeo&&kdGeo.on(),c=locObj(),d=new Date();try{var pz={};new Intl.DateTimeFormat('en-US',{timeZone:c[5],year:'numeric',month:'numeric',day:'numeric'}).formatToParts(d).forEach(function(p){pz[p.type]=+p.value});d=new Date(pz.year,pz.month-1,pz.day)}catch(e){}d.setHours(12,0,0,0);d.setDate(d.getDate()+zday);var r=zcalc(d,c),h='',isT=zday===0;
  h+='<div class="kxc"><label>'+t('מיקום','Location','Ubicación')+'<select id="kz-c">'+(gOn&&c[0]==='custom'?'<option value="" selected>'+esc(t('המיקום שלי','My location','Mi ubicación'))+'</option>':'')+X.CITIES.map(function(x){return '<option value="'+x[0]+'"'+(x[0]===c[0]?' selected':'')+'>'+esc(t(x[1],x[2],x[2]))+'</option>'}).join('')+'<option value="custom"'+(c[0]==='custom'&&!gOn?' selected':'')+'>'+t('מיקום אחר (קואורדינטות)','Other location (coordinates)','Otra ubicación (coordenadas)')+'</option></select></label>'+(window.kdGeo?kdGeo.row(1):'');
  if(c[0]==='custom'&&!gOn)h+='<div class="kxrow"><input id="kz-n" placeholder="'+t('שם','Name','Nombre')+'" value="'+esc(c[1]==='My location'?'':c[1])+'" style="width:130px"><input id="kz-la" type="number" step="0.001" placeholder="lat" value="'+c[3]+'" style="width:110px"><input id="kz-lo" type="number" step="0.001" placeholder="lon" value="'+c[4]+'" style="width:110px"><input id="kz-tz" placeholder="timezone" value="'+esc(c[5])+'" style="width:190px" dir="ltr"><button type="button" class="kxbtn s" id="kz-ok">OK</button></div>';
  h+='<div class="kxrow"><button type="button" class="kxbtn s" id="kz-p">‹</button><b id="kz-d"></b><button type="button" class="kxbtn s" id="kz-nx">›</button>'+(zday?'<button type="button" class="kxbtn s" id="kz-t">'+t('היום','Today','Hoy')+'</button>':'')+'</div></div>';
  if(!r){el.innerHTML=h+'<div class="kxc"><p>'+t('אין זריחה או שקיעה רגילה במיקום ובתאריך הזה.','No regular sunrise or sunset at this place and date.','No hay salida o puesta de sol regular en este lugar y fecha.')+'</p></div>';wire(el,d);return}
  var nowm=(Date.now()-Date.UTC(d.getFullYear(),d.getMonth(),d.getDate()))/6e4,Z=r.Z,
   idx=function(k){return Z.filter(function(z){return z[0]===k})[0][4]};
  if(isT){var st,ms=[];
    if(nowm<idx('dawn'))st=t('לפני עלות השחר.','Before dawn.','Antes del amanecer.');
    else if(nowm<idx('rise'))st=t('בין עלות השחר להנץ: זמן קריאת שמע ותפילה בדיעבד; לכתחילה מתפללים אחרי הנץ.','Between dawn and sunrise.','Entre el alba y la salida del sol.');
    else if(nowm<idx('shma'))st=t('זמן קריאת שמע של שחרית ותפילת שחרית.','Time for Shema and Shacharit.','Tiempo de Shemá y Shajarit.');
    else if(nowm<idx('shach'))st=t('עבר זמן קריאת שמע לגר״א (עדיין בזמן למג״א אם לפני '+r.f(idx('shmaM'))+'). עדיין זמן תפילת שחרית.','Latest Shema (Gra) has passed; Shacharit is still in time.','Pasó el último Shemá (Gra); Shajarit sigue a tiempo.');
    else if(nowm<idx('noon'))st=t('עבר זמן תפילה לכתחילה; שחרית בדיעבד עד חצות.','Preferred Shacharit time has passed; Shacharit after the fact until midday.','Pasó el tiempo preferente de Shajarit; hasta el mediodía b\'dieved.');
    else if(nowm<idx('mg'))st=t('חצות היום. עוד לא זמן מנחה.','Midday. Not yet Mincha time.','Mediodía. Aún no es hora de Minjá.');
    else if(nowm<idx('set'))st=t('זמן תפילת מנחה (מנחה קטנה מ-'+r.f(idx('mk'))+').','Mincha time (Mincha Ketana from '+r.f(idx('mk'))+').','Hora de Minjá (Minjá Ketaná desde '+r.f(idx('mk'))+').');
    else if(nowm<idx('tzeit'))st=t('בין השמשות.','Bein hashmashot (twilight).','Bein hashmashot (crepúsculo).');
    else st=t('זמן ערבית וקריאת שמע של ערבית.','Time for Arvit and the evening Shema.','Hora de Arvit y del Shemá de la noche.');
    var hp=X.hebP(new Date()),dow=new Date().getDay(),ex=[];
    if(dow===1||dow===4)ex.push(t('יום קריאה בתורה (שני וחמישי).','A Torah reading day (Monday and Thursday).','Día de lectura de la Torá (lunes y jueves).'));
    if(dow===5)ex.push(t('ערב שבת: הכנות לשבת והדלקת נרות בזמן (למטה).','Erev Shabbat: prepare for Shabbat; candle lighting time below.','Víspera de Shabat: preparativos; hora de velas abajo.'));
    if(dow===6)ex.push(t('שבת קודש.','Shabbat.','Shabat.'));
    if(hp&&(hp.d===1||hp.d===30))ex.push(t('ראש חודש: יעלה ויבוא והלל.','Rosh Chodesh: Ya\'aleh VeYavo and Hallel.','Rosh Jodesh: Ya\'aleh VeYavo y Halel.'));
    h+='<div class="kxc"><h3>'+t('עכשיו','Right now','Ahora')+'</h3><p>'+esc(st)+'</p>'+ex.map(function(x){return '<p>'+esc(x)+'</p>'}).join('')+'<div class="kxlk"><button type="button" data-kgo="siddur">'+t('לסידור','Open siddur','Abrir sidur')+'</button><button type="button" data-kgo="bircat">'+t('ברכת המזון','Birkat HaMazon','Birkat HaMazón')+'</button></div></div>'}
  var nxt=isT?Z.filter(function(z){return z[4]>nowm})[0]:null;
  h+='<div class="kxc"><h3>'+t('זמני היום','Daily times','Horarios del día')+' · '+esc(t(c[1],c[2],c[2]))+'</h3><dl class="kxz">'+Z.map(function(z){return '<div'+(nxt&&nxt[0]===z[0]?' class="now"':'')+'><dt>'+esc(t(z[1],z[2],z[3]))+'</dt><dd>'+r.f(z[4])+'</dd></div>'}).join('')+'</dl><p class="kxn">'+t('שיטת עדות המזרח לפי הרב עובדיה יוסף: עלות 72 דקות זמניות לפני הנץ; צאת הכוכבים 13.5 דקות זמניות אחרי השקיעה. חישוב אסטרונומי בגובה פני הים, עשוי לסטות בדקה או שתיים מלוח מקומי. החישוב מתבצע במכשיר, בלי קריאה לרשת.','Edot HaMizrach method per Rav Ovadia Yosef: dawn 72 proportional minutes before sunrise; nightfall 13.5 proportional minutes after sunset. Astronomical, sea level; may differ a minute or two from a local luach. Computed on this device with no network call.','Método de Edot HaMizraj según Rav Ovadia Yosef: alba 72 minutos proporcionales antes de la salida; salida de estrellas 13,5 minutos proporcionales tras la puesta. Cálculo astronómico a nivel del mar, calculado en el dispositivo.')+'</p></div>';
  /* Shabbat */
  var sb=X.shabTimes?X.shabTimes(d,c):null;
  if(sb){var f1=function(m){return X.remTime(sb.fr,m,c[5])},f2=function(m){return X.remTime(sb.sa,m,c[5])},own=0,row=function(a,b){return '<div><dt>'+a+'</dt><dd>'+b+'</dd></div>'};try{own=+localStorage.getItem('kd_cm')||0}catch(e){}
    h+='<div class="kxc"><h3>'+t('שבת','Shabbat','Shabat')+' · '+new Intl.DateTimeFormat(loc(),{day:'numeric',month:'short'}).format(sb.fr)+'</h3><dl class="kxz">'
     +row(t('הדלקת נרות ('+sb.cm+' דקות לפני השקיעה)','Candle lighting ('+sb.cm+' min before sunset)','Velas ('+sb.cm+' min antes de la puesta)'),f1(sb.cin))
     +row(t('שקיעה, ערב שבת','Sunset, Friday','Puesta, viernes'),f1(sb.set))
     +row(t('צאת השבת','Shabbat ends','Fin de Shabat'),f2(sb.out))
     +row(t('צאת השבת לרבנו תם','Shabbat ends, Rabbeinu Tam','Fin de Shabat, Rabenu Tam'),f2(sb.rt))
     +'</dl><label style="display:block;margin-top:12px">'+t('כמה דקות לפני השקיעה מדליקים אצלכם','Minutes before sunset, by your custom','Minutos antes de la puesta, según tu costumbre')+'<select id="kz-m"><option value="0">'+t('לפי מנהג המקום','By local custom','Según la costumbre local')+'</option>'+[15,18,20,22,24,30,40].map(function(n){return '<option value="'+n+'"'+(n===own?' selected':'')+'>'+n+'</option>'}).join('')+'</select></label>'
     +'<p class="kxn">'+t('צאת השבת: כשהשמש 8.5 מעלות מתחת לאופק, כמקובל בלוחות. רבנו תם: 72 דקות אחרי השקיעה, רגילות או זמניות, המאוחר מביניהן. זמן צאת הכוכבים שברשימה למעלה אינו צאת השבת. ההדלקה לפי מנהג המקום: ירושלים ופתח תקווה 40, חיפה והצפון 30, תל אביב והמרכז 22, חוץ לארץ 18. החישוב בגובה פני הים, ויש להעדיף את לוח הקהילה.','Shabbat ends when the sun is 8.5 degrees below the horizon, as in the printed calendars. Rabbeinu Tam: 72 minutes after sunset, plain or proportional, whichever is later. The nightfall in the list above is not the end of Shabbat. Candles follow local custom: Jerusalem and Petah Tikva 40, Haifa and the north 30, Tel Aviv area 22, outside Israel 18. Computed at sea level; your community calendar comes first.','Shabat termina cuando el sol está 8,5 grados bajo el horizonte, como en los calendarios impresos. Rabenu Tam: 72 minutos después de la puesta, fijos o proporcionales, lo que sea más tarde. La salida de las estrellas de la lista de arriba no es el fin de Shabat. Las velas siguen la costumbre local: Jerusalén y Petaj Tikva 40, Haifa y el norte 30, zona de Tel Aviv 22, fuera de Israel 18. Cálculo a nivel del mar; el calendario de tu comunidad tiene prioridad.')+'</p></div>'}
  el.innerHTML=h;wire(el,d)});
function wire(el,d){var q=function(i){return el.querySelector(i)};
  q('#kz-d').textContent=new Intl.DateTimeFormat(loc(),{weekday:'long',day:'numeric',month:'long'}).format(d)+' · '+(function(){try{return new Intl.DateTimeFormat((L()==='he'?'he':loc())+'-u-ca-hebrew',{day:'numeric',month:'long'}).format(d)}catch(e){return ''}})();
  q('#kz-p').onclick=function(){zday--;draw()};q('#kz-nx').onclick=function(){zday++;draw()};if(q('#kz-t'))q('#kz-t').onclick=function(){zday=0;draw()};
  if(q('#kz-m'))q('#kz-m').onchange=function(){try{if(+this.value)localStorage.setItem('kd_cm',this.value);else localStorage.removeItem('kd_cm')}catch(e){}draw()};
  q('#kz-c').onchange=function(){var v=this.value,kd=window.__kd,ct=X.CITIES.filter(function(x){return x[0]===v})[0];if(ct&&kd){kd.P.me.city=v;kd.stg().il=ct[6]?'il':'di';kd.save();setTimeout(function(){kd.render()},0)}sv('loc',v==='custom'?{id:'custom',name:'',lat:0,lon:0,tz:Intl.DateTimeFormat().resolvedOptions().timeZone}:{id:v});draw()};
  if(q('#kz-ok'))q('#kz-ok').onclick=function(){var la=+q('#kz-la').value,lo=+q('#kz-lo').value,tz=q('#kz-tz').value.trim();try{new Intl.DateTimeFormat('en',{timeZone:tz})}catch(e){tz=Intl.DateTimeFormat().resolvedOptions().timeZone}
    if(Math.abs(la)>66||Math.abs(lo)>180){return}sv('loc',{id:'custom',name:q('#kz-n').value.trim(),lat:la,lon:lo,tz:tz,mc:(window.__kd&&__kd.P.me&&__kd.P.me.city)||''});draw()}}

/* ---------- 3. smart Jewish calendar ---------- */
var MP=[['maasiyot','shofar','שופר','Shofar','Shofar'],['maasiyot','sukkah','בניית סוכה','Building a sukkah','Construir la sucá'],['maasiyot','arbaminim','ארבעת המינים','The four species','Las cuatro especies'],['maasiyot','chanukah','הדלקת נר חנוכה','Chanukah candles','Velas de Janucá'],['maasiyot','chametz','בדיקת חמץ','Searching for chametz','Búsqueda del jametz'],['maasiyot','matzah','מצה לפסח','Matzah for Pesach','Matzá de Pésaj']];
function ml(n){return MP[n]}
var EV=[ /* months, day, type, he, en, es, links, learn */
[['Tishri'],1,'chag','ראש השנה','Rosh Hashanah','Rosh Hashaná',[ml(0)]],
[['Tishri'],3,'fast','צום גדליה','Fast of Gedaliah','Ayuno de Guedalías',[],1],
[['Tishri'],10,'fast','יום הכיפורים','Yom Kippur','Yom Kipur',[]],
[['Tishri'],15,'chag','סוכות','Sukkot','Sucot',[ml(1),ml(2)]],
[['Tishri'],21,'chag','הושענא רבה','Hoshana Rabbah','Hoshaná Rabá',[ml(2)]],
[['Tishri'],22,'chag','שמיני עצרת (ושמחת תורה בארץ ישראל)','Shemini Atzeret (and Simchat Torah in Israel)','Shemini Atzeret (y Simjat Torá en Israel)',[]],
[['Kislev'],25,'chag','חנוכה','Chanukah','Janucá',[ml(3)]],
[['Tevet'],10,'fast','עשרה בטבת','Fast of 10 Tevet','Ayuno del 10 de Tevet',[]],
[['Shevat'],15,'chag','ט״ו בשבט','Tu BiShvat','Tu Bishvat',[]],
[['Adar','Adar II'],13,'fast','תענית אסתר','Fast of Esther','Ayuno de Ester',[]],
[['Adar','Adar II'],14,'chag','פורים','Purim','Purim',[]],
[['Nisan'],15,'chag','פסח','Pesach','Pésaj',[ml(4),ml(5)]],
[['Nisan'],21,'chag','שביעי של פסח','Seventh day of Pesach','Séptimo día de Pésaj',[]],
[['Iyar'],18,'chag','ל״ג בעומר','Lag BaOmer','Lag BaOmer',[]],
[['Sivan'],6,'chag','שבועות','Shavuot','Shavuot',[]],
[['Tamuz'],17,'fast','שבעה עשר בתמוז','Fast of 17 Tammuz','Ayuno del 17 de Tamuz',[],1],
[['Av'],9,'fast','תשעה באב','Tisha B\'Av','Tishá BeAv',[],1],
[['Av'],15,'chag','ט״ו באב','Tu B\'Av','Tu BeAv',[]]];
var HM={tishrei:['Tishri'],cheshvan:['Heshvan'],kislev:['Kislev'],tevet:['Tevet'],shevat:['Shevat'],adar:['Adar','Adar II'],nisan:['Nisan'],iyar:['Iyar'],sivan:['Sivan'],tamuz:['Tamuz'],av:['Av'],elul:['Elul']};
var HILL=null,hillLoading=false,calCache=null,cf='all',cdays=60;
function loadHill(cb){if(HILL)return cb();if(hillLoading)return;hillLoading=true;
  fetch('kx/kx-hill.json').then(function(r){return r.json()}).then(function(j){HILL=j;cb()}).catch(function(){HILL=[];cb()})}
function calList(){var key=dk(new Date());if(calCache&&calCache.k===key)return calCache.l;var out=[],now=new Date();
  var hm={};if(HILL)HILL.forEach(function(e){(HM[e[0]]||[]).forEach(function(m){var k=m+'|'+e[1];(hm[k]=hm[k]||[]).push(e)})});
  for(var i=0;i<400;i++){var d=new Date(now.getFullYear(),now.getMonth(),now.getDate()+i,12),h=X.hebP(d);if(!h)break;var dow=d.getDay();
    if(h.d===1||h.d===30)out.push({i:i,d:d,h:h,type:'rc',he:'ראש חודש',en:'Rosh Chodesh',es:'Rosh Jodesh',links:[]});
    EV.forEach(function(x){if(x[0].indexOf(h.m)<0)return;var hit=false,mv=false;
      if(x[3]===undefined){}
      if(x[7]){ /* fast postponed from Shabbat to Sunday */ if(h.d===x[1]&&dow!==6)hit=true;if(h.d===x[1]+1&&dow===0){hit=true;mv=true}}
      else if(x[1]===13&&x[2]==='fast'){ if(h.d===13&&dow!==6)hit=true; if(h.d===11&&dow===4){hit=true;mv=true}}
      else if(h.d===x[1])hit=true;
      if(hit)out.push({i:i,d:d,h:h,type:x[2],he:x[3],en:x[4],es:x[5],links:x[6],mv:mv})});
    var hh=hm[h.m+'|'+h.d];if(hh)out.push({i:i,d:d,h:h,type:'hillula',list:hh,links:[]})}
  calCache={k:key,l:out};return out}
function evName(e){return e.type==='hillula'?t('הילולות','Hillulot','Hilulot'):t(e.he,e.en,e.es)}
reg('calendar','לוח יהודי חכם','Smart Jewish calendar','Calendario judío inteligente','חגים, צומות והילולות קרובים, עם הלכות ולימוד','Upcoming holidays, fasts and hillulot, with halacha and learning','Fiestas, ayunos y hilulot próximos, con halajá y estudio','M4 6h16v14H4zM4 10h16M8 3v4M16 3v4',function(el){
  if(!HILL){el.innerHTML='<p>…</p>';loadHill(draw);return}
  var l=calList().filter(function(e){return e.i<=cdays&&(cf==='all'||cf===e.type||(cf==='chag'&&(e.type==='chag')))}),h='';
  var fl=[['all','הכול','All','Todo'],['chag','חגים','Holidays','Fiestas'],['fast','צומות','Fasts','Ayunos'],['hillula','הילולות','Hillulot','Hilulot'],['rc','ראש חודש','Rosh Chodesh','Rosh Jodesh']];
  h+='<div class="kxc"><div class="kxchips">'+fl.map(function(f){return '<button type="button" data-f="'+f[0]+'" aria-pressed="'+(cf===f[0])+'">'+esc(t(f[1],f[2],f[3]))+'</button>'}).join('')+'</div><div class="kxchips">'+[30,60,120,365].map(function(n){return '<button type="button" data-n="'+n+'" aria-pressed="'+(cdays===n)+'">'+n+' '+t('ימים','days','días')+'</button>'}).join('')+'</div></div>';
  if(!l.length)h+='<div class="kxc"><p>'+t('אין אירועים בטווח הזה.','No events in this range.','No hay eventos en este rango.')+'</p></div>';
  l.forEach(function(e){var gd=new Intl.DateTimeFormat(loc(),{weekday:'short',day:'numeric',month:'short'}).format(e.d),hd='';
    try{hd=new Intl.DateTimeFormat((L()==='he'?'he':loc())+'-u-ca-hebrew',{day:'numeric',month:'long'}).format(e.d)}catch(x){}
    var dist=e.i===0?t('היום','Today','Hoy'):e.i===1?t('מחר','Tomorrow','Mañana'):t('בעוד '+e.i+' ימים','In '+e.i+' days','En '+e.i+' días');
    var body='',lk='';
    if(e.type==='hillula'){body='<p>'+e.list.slice(0,4).map(function(x){return esc(t(x[3].he,x[3].en,x[3].es))+' <span class="kxn">'+esc(t(x[4].he,x[4].en,x[4].es))+'</span>'}).join('<br>')+(e.list.length>4?'<br><span class="kxn">+'+(e.list.length-4)+'</span>':'')+'</p>';lk='<button type="button" data-kgo="hillula">'+t('לימי הילולה','Hillula days','Días de hilulá')+'</button>'}
    else{if(e.mv)body='<p class="kxn">'+t('נדחה ממועדו (שבת).','Moved from its date because of Shabbat.','Movido por Shabat.')+'</p>';
      if(e.type==='fast')body+='<p class="kxn">'+t('צום: ללמוד הלכות תענית ותפילות היום.','A fast day: learn its halachot and prayers.','Día de ayuno: estudia sus halajot y tefilot.')+'</p>';
      e.links.forEach(function(k){lk+='<button type="button" data-kgo="'+k[0]+'#'+k[1]+'">'+esc(t(k[2],k[3],k[4]))+'</button>'});
      lk+='<button type="button" data-kgo="halacha">'+t('הלכות מבוארות','Halacha explained','Halajá explicada')+'</button><button type="button" data-kgo="daily">'+t('הלכה יומית','Daily halacha','Halajá diaria')+'</button>'}
    h+='<div class="kxc kxev"><div class="dd"><b>'+e.d.getDate()+'</b>'+esc(gd.split(' ').slice(-1)[0]||'')+'</div><div><h4>'+esc(evName(e))+'</h4><div class="kxn">'+esc(hd)+' · '+esc(gd)+' · '+esc(dist)+'</div>'+body+'<div class="kxlk">'+lk+'</div></div></div>'});
  h+='<p class="kxn">'+t('התאריכים מחושבים במכשיר לפי הלוח העברי. כשחל צום בשבת הוא נדחה ליום ראשון, ותענית אסתר מוקדמת ליום חמישי. פירוט הלכות בקישורים הוא מתוך מדורי האפליקציה.','Dates are computed on this device from the Hebrew calendar. A fast falling on Shabbat is moved to Sunday; the Fast of Esther moves to Thursday. Halachic detail is in the linked app sections.','Las fechas se calculan en el dispositivo según el calendario hebreo. Un ayuno en Shabat pasa al domingo; el ayuno de Ester al jueves. El detalle halájico está en las secciones enlazadas.')+'</p>';
  el.innerHTML=h;
  el.querySelectorAll('[data-f]').forEach(function(b){b.onclick=function(){cf=b.dataset.f;draw()}});
  el.querySelectorAll('[data-n]').forEach(function(b){b.onclick=function(){cdays=+b.dataset.n;draw()}})});

/* ---------- 4. ask the rabbi ---------- */
var askPre='';
reg('ask','שאלו את הרב','Ask the rabbi','Pregunta al rabino','כשהחיפוש לא מוצא תשובה, שולחים שאלה','When search finds no answer, send a question','Cuando la búsqueda no halla respuesta, envía una pregunta','M4 5h16v11H9l-5 4zM9 9h6M9 12h4',function(el){
  var l=ld('ask',[]),h='';
  h+='<div class="kxc"><h3>'+t('השאלה שלי','My question','Mi pregunta')+'</h3><label>'+t('נושא','Topic','Tema')+'<select id="ka-tp"><option value="h">'+t('הלכה למעשה','Practical halacha','Halajá práctica')+'</option><option value="p">'+t('פרשה ולימוד','Parasha and learning','Parashá y estudio')+'</option><option value="o">'+t('אחר','Other','Otro')+'</option></select></label><label>'+t('השאלה','Question','Pregunta')+'<textarea id="ka-q" maxlength="1500">'+esc(askPre)+'</textarea></label><label>'+t('שם ודרך חזרה (לא חובה)','Name and a way to reach you (optional)','Nombre y contacto (opcional)')+'<input id="ka-n" maxlength="120"></label><div class="kxrow"><button type="button" class="kxbtn" id="ka-s">'+t('שמור את השאלה','Save the question','Guardar la pregunta')+'</button></div><p class="kxn">'+t('שאלה הלכתית מעשית נשאלת לרב מוסמך. האפליקציה אינה פוסקת. השאלה נשמרת במכשיר שלך, ובכפתורים שלמטה אפשר להעביר אותה בוואטסאפ או להעתיק ולשלוח לרב שלך.','A practical halachic question belongs with an authorized rabbi; the app does not rule. The question is saved on your device, and the buttons below let you pass it on by WhatsApp or copy it for your rabbi.','Una pregunta práctica va a un rabino autorizado; la app no dictamina. La pregunta se guarda en tu dispositivo y con los botones puedes enviarla por WhatsApp o copiarla.')+'</p></div>';
  if(l.length)h+='<div class="kxc"><h3>'+t('השאלות ששמרתי','My saved questions','Mis preguntas guardadas')+'</h3>'+l.map(function(x,i){var tx=(x.n?x.n+': ':'')+x.q;return '<div class="kxc"><p>'+esc(x.q)+'</p><div class="kxn">'+new Date(x.ts).toLocaleDateString(loc())+'</div><div class="kxrow"><a class="kxbtn s" target="_blank" rel="noopener" href="https://wa.me/?text='+encodeURIComponent(tx)+'">WhatsApp</a><button type="button" class="kxbtn s" data-c="'+i+'">'+t('העתק','Copy','Copiar')+'</button><button type="button" class="kxbtn s" data-x="'+i+'">'+t('מחק','Delete','Borrar')+'</button></div></div>'}).join('')+'</div>';
  h+='<div class="kxc"><span class="kxrev">'+t('הערה','Note','Nota')+'</span><p class="kxn">'+t('תיבת שאלות משותפת שהרב יענה בה ישירות תדרוש שמירת נתונים בשרת, שזמינה רק באפליקציה פרטית (לא ציבורית). זו החלטה של הרב דניאל.','A shared inbox the rabbi answers directly needs server storage, which is only available for a non-public app. That is the rabbi\'s decision.','Un buzón compartido requiere almacenamiento en servidor, disponible solo en una app no pública. Es decisión del rabino.')+'</p></div>';
  el.innerHTML=h;askPre='';
  el.querySelector('#ka-s').onclick=function(){var q=el.querySelector('#ka-q').value.trim();if(!q)return;l.unshift({q:q,n:el.querySelector('#ka-n').value.trim(),tp:el.querySelector('#ka-tp').value,ts:Date.now()});sv('ask',l);draw()};
  el.querySelectorAll('[data-x]').forEach(function(b){b.onclick=function(){l.splice(+b.dataset.x,1);sv('ask',l);draw()}});
  el.querySelectorAll('[data-c]').forEach(function(b){b.onclick=function(){var x=l[+b.dataset.c];copy((x.n?x.n+': ':'')+x.q,b,t('הועתק','Copied','Copiado'))}})});
var qr=document.getElementById('qr'),busy=false;
if(qr)new MutationObserver(function(){if(busy||qr.hidden)return;busy=true;if(!qr.querySelector('.kxask')){var b=document.createElement('button');b.type='button';b.className='kxask';b.textContent='✦ '+t('לא מצאת תשובה? שאל את הרב','No answer? Ask the rabbi','¿Sin respuesta? Pregunta al rabino');b.onclick=function(){askPre=(document.getElementById('q')||{}).value||'';openTool('ask')};qr.appendChild(b)}busy=false}).observe(qr,{childList:true});

/* ---------- 5. family mode ---------- */
var AG=[['a','3–5'],['b','6–9'],['c','10–13'],['d','14+']];
var FQ={a:[['מי היה בסיפור של השבוע?','Who was in this week\'s story?','¿Quién estaba en la historia de esta semana?'],['מה אהבת הכי הרבה בסיפור?','What did you like most in the story?','¿Qué fue lo que más te gustó?'],['איך אפשר לעשות השבוע מצווה כמו בפרשה?','How can we do a mitzvah this week like in the parasha?','¿Cómo hacemos esta semana una mitzvá como en la parashá?']],
b:[['מה קרה בפרשה? כל אחד מספר משפט אחד וממשיך הלאה.','What happened in the parasha? Each person adds one sentence.','¿Qué pasó en la parashá? Cada uno añade una frase.'],['מי עשה משהו טוב, ומה אפשר ללמוד ממנו?','Who did something good, and what can we learn?','¿Quién hizo algo bueno y qué aprendemos?'],['האם יש בפרשה מצווה? איזו?','Is there a mitzvah in the parasha? Which one?','¿Hay una mitzvá en la parashá? ¿Cuál?'],['איזו שאלה היית שואל את הדמות הראשית?','What question would you ask the main character?','¿Qué pregunta le harías al personaje principal?']],
c:[['בחרו פסוק אחד ובדקו מה מפרש עליו רש״י (באפליקציה: פרשת השבוע).','Pick one verse and check what Rashi says on it (in the app: Weekly Parasha).','Elige un versículo y mira qué dice Rashi (en la app: Parashá semanal).'],['איפה בפרשה רואים מידה טובה או חיסרון? תנו דוגמה.','Where in the parasha do we see a good trait or a flaw? Give an example.','¿Dónde se ve una buena cualidad o un defecto? Da un ejemplo.'],['מה לא הבנתם? כתבו שאלה אחת ונסו לענות יחד.','What did you not understand? Write one question and try answering together.','¿Qué no entendiste? Escribe una pregunta y respondan juntos.']],
d:[['מהי שאלה אחת שעולה מהפרשה, ואיזה מפרש עונה עליה לטעמכם?','What is one question the parasha raises, and which commentator answers it best, in your view?','¿Qué pregunta plantea la parashá y qué comentarista responde mejor?'],['איך הפרשה קשורה לחג או לתקופה הקרובה?','How does the parasha connect to the coming holiday or season?','¿Cómo se relaciona la parashá con la fiesta o época próxima?'],['איזו הלכה למעשה אפשר ללמוד מהפרשה?','What practical halacha can be learned from the parasha?','¿Qué halajá práctica se puede aprender de la parashá?']]};
var FA={a:[['stories','סיפור קצר מסיפורי צדיקים לפני השינה','A short tzaddik story at bedtime','Una historia corta de tzadikim antes de dormir'],['parasha','להורה: לספר את הסיפור העיקרי של הפרשה בשלושה משפטים','Parent: tell the parasha\'s main story in three sentences','Padre: contar la historia principal en tres frases']],
b:[['stories','סיפור על צדיק, והילד מספר אותו לאחיו','A tzaddik story the child retells to a sibling','Una historia que el niño cuenta a su hermano'],['parasha','לקרוא יחד פסוקים מהפרשה','Read verses of the parasha together','Leer juntos versículos de la parashá']],
c:[['parasha','פסוק עם פירוש רש״י','A verse with Rashi\'s commentary','Un versículo con Rashi'],['middot','מידה אחת לעבוד עליה השבוע','One trait to work on this week','Una cualidad para trabajar esta semana']],
d:[['daily','הלכה יומית','Daily halacha','Halajá diaria'],['halacha','הלכות מבוארות','Halacha explained','Halajá explicada']]};
var fq=0;
reg('family','מצב משפחה','Family mode','Modo familia','לימוד לפי גיל, ושאלות לשולחן שבת','Learning by age and Shabbat-table questions','Estudio por edad y preguntas para la mesa de Shabat','M7 8a3 3 0 1 0 0-.1M17 9a2.5 2.5 0 1 0 0-.1M2 20c0-4 3-6 5-6s5 2 5 6M13 20c0-3 2-5 4-5s5 2 5 5',function(el){
  var s=ld('fam',{a:'b'}),w=X.weekPar(),qs=FQ[s.a],q=qs[fq%qs.length],h='';
  h+='<div class="kxc"><h3>'+t('גיל הילד','Child\'s age','Edad del niño')+'</h3><div class="kxchips">'+AG.map(function(a){return '<button type="button" data-a="'+a[0]+'" aria-pressed="'+(s.a===a[0])+'">'+a[1]+'</button>'}).join('')+'</div></div>';
  h+='<div class="kxc"><h3>'+t('שאלה לשולחן שבת','A Shabbat table question','Pregunta para la mesa de Shabat')+(w?' · '+esc(t('פרשת '+w.he,'Parashat '+w.en,'Parashá '+w.en)):'')+'</h3><div class="kxq">'+esc(t(q[0],q[1],q[2]))+'</div><div class="kxrow"><button type="button" class="kxbtn" id="kf-n">'+t('שאלה אחרת','Another question','Otra pregunta')+'</button><button type="button" class="kxbtn s" data-kgo="parasha">'+t('לפרשת השבוע','Weekly Parasha','Parashá semanal')+'</button></div><span class="kxrev">'+t('תבנית שאלות כלליות, לבדיקת הרב','General question template, for rabbi review','Plantilla general, para revisión del rabino')+'</span></div>';
  h+='<div class="kxc"><h3>'+t('פעילות לימוד לגיל הזה','Learning for this age','Estudio para esta edad')+'</h3><div class="kxlk">'+FA[s.a].map(function(x){return '<button type="button" data-kgo="'+x[0]+'">'+esc(t(x[1],x[2],x[3]))+'</button>'}).join('')+'</div></div>';
  h+='<div class="kxc"><h3>'+t('להורים','For parents','Para los padres')+'</h3><div class="kxlk"><button type="button" data-kgo="chinuch">'+t('חינוך ילדים: שמונה יסודות','Raising children: eight foundations','Educar a los hijos: ocho fundamentos')+'</button><button type="button" data-kgo="shalom">'+t('שלום בית','Shalom Bayit','Shalom Bayit')+'</button></div></div>';
  el.innerHTML=h;
  el.querySelectorAll('[data-a]').forEach(function(b){b.onclick=function(){s.a=b.dataset.a;fq=0;sv('fam',s);draw()}});
  el.querySelector('#kf-n').onclick=function(){fq++;draw()}});

/* ---------- 6. offline ---------- */
reg('offline','מצב אופליין','Offline mode','Modo sin conexión','מה עובד בלי אינטרנט ומה לא','What works without internet and what does not','Qué funciona sin internet y qué no','M3 9a14 14 0 0 1 18 0M6 13a9 9 0 0 1 12 0M12 18h.01M4 4l16 16',function(el){
  var on=navigator.onLine!==false,h='';
  h+='<div class="kxc"><h3>'+(on?'<span class="kxok">●</span> '+t('מחובר לרשת','Online','En línea'):'<span class="kxno">●</span> '+t('אין חיבור','Offline','Sin conexión'))+'</h3>';
  h+='<p>'+t('לאחר שהאפליקציה נטענה, הכלים האלה פועלים גם בלי אינטרנט, כי כל החישובים והנתונים הם במכשיר:','Once the app has loaded, these tools keep working without internet, because everything is computed and stored on the device:','Una vez cargada la app, estas herramientas funcionan sin internet, porque todo se calcula y guarda en el dispositivo:')+'</p><p>✓ '+t('מסלול הלימוד והרצף','Learning track and streak','Camino de estudio y racha')+'<br>✓ '+t('זמני היום ושבת','Daily and Shabbat times','Horarios del día y de Shabat')+'<br>✓ '+t('לוח השנה (ללא רשימת ההילולות אם לא נטענה)','Calendar (hillula list only if already loaded)','Calendario (hilulot solo si ya se cargaron)')+'<br>✓ '+t('מצב משפחה','Family mode','Modo familia')+'<br>✓ '+t('סימניות והערות','Bookmarks and notes','Marcadores y notas')+'</p></div>';
  h+='<div class="kxc"><h3>'+t('מה לא ניתן באופליין','What cannot work offline','Lo que no funciona sin conexión')+'</h3><p>'+t('הסידור, ברכת המזון וההלכות נפתחים כדפים נפרדים מהשרת, ולכן דורשים חיבור. התקנה לשימוש מלא ללא רשת (service worker) חסומה בסביבת האפליקציות הזו, ולכן לא בניתי הורדה מדומה שלא הייתה עובדת. למעשה, כדי שהסידור יהיה זמין תמיד בלי רשת, צריך להעביר את האפליקציה לאתר או לאפליקציה רגילה.','The siddur, Birkat HaMazon and halacha open as separate pages from the server and therefore need a connection. Installing for full offline use (a service worker) is blocked in this app environment, so I did not build a fake download that would not work. For an always-available siddur, the app would need to move to a regular website or app.','El sidur, Birkat HaMazón y la halajá se abren como páginas del servidor y requieren conexión. La instalación offline (service worker) está bloqueada en este entorno, así que no hice una descarga falsa. Para tener el sidur siempre disponible, la app tendría que pasar a un sitio o app normal.')+'</p></div>';
  el.innerHTML=h});
window.addEventListener('online',function(){if(cur==='offline')draw()});window.addEventListener('offline',function(){if(cur==='offline')draw()});

/* ---------- 7. bookmarks and notes ---------- */
function secByPath(p){var m=window.kdShell&&kdShell.map,k;if(!m)return null;for(k in m)if(m[k].p===p)return m[k];return null}
reg('notes','סימניות והערות','Bookmarks and notes','Marcadores y notas','לשמור קטעים ולכתוב הערות אישיות','Save passages and write personal notes','Guardar pasajes y escribir notas personales','M6 3h12v18l-6-4-6 4zM9 8h6',function(el){
  var l=ld('bm',[]),h='';
  h+='<div class="kxc"><h3>'+t('הערה חדשה','New note','Nueva nota')+'</h3><textarea id="kn-t" maxlength="2000" placeholder="'+t('כתוב כאן הערה אישית','Write a personal note','Escribe una nota personal')+'"></textarea><div class="kxrow"><button type="button" class="kxbtn" id="kn-a">'+t('שמור','Save','Guardar')+'</button></div><p class="kxn">'+t('כדי לשמור סימנייה בתוך מדור, פותחים אותו ולוחצים על ☆ בסרגל העליון.','To bookmark inside a section, open it and press ☆ in the top bar.','Para marcar dentro de una sección, ábrela y pulsa ☆ en la barra superior.')+'</p></div>';
  if(!l.length)h+='<div class="kxc"><p>'+t('אין עדיין סימניות או הערות.','No bookmarks or notes yet.','Aún no hay marcadores ni notas.')+'</p></div>';
  l.forEach(function(x,i){h+='<div class="kxc"><h3>'+(x.p?'☆ '+esc(x.t):'✎ '+t('הערה','Note','Nota'))+'</h3><textarea data-i="'+i+'" maxlength="2000" placeholder="'+t('הערה אישית','Personal note','Nota personal')+'">'+esc(x.note||'')+'</textarea><div class="kxrow">'+(x.p&&secByPath(x.p)?'<button type="button" class="kxbtn" data-o="'+i+'">'+t('לפתוח','Open','Abrir')+'</button>':'')+'<button type="button" class="kxbtn s" data-d="'+i+'">'+t('מחק','Delete','Borrar')+'</button><span class="kxn">'+new Date(x.ts).toLocaleDateString(loc())+'</span></div></div>'});
  if(l.length)h+='<div class="kxrow"><button type="button" class="kxbtn s" id="kn-c">'+t('העתק הכול','Copy all','Copiar todo')+'</button></div>';
  el.innerHTML=h;
  el.querySelector('#kn-a').onclick=function(){var v=el.querySelector('#kn-t').value.trim();if(!v)return;l.unshift({note:v,ts:Date.now()});sv('bm',l);draw()};
  el.querySelectorAll('textarea[data-i]').forEach(function(a){a.onchange=function(){l[+a.dataset.i].note=a.value;sv('bm',l)}});
  el.querySelectorAll('[data-d]').forEach(function(b){b.onclick=function(){l.splice(+b.dataset.d,1);sv('bm',l);draw()}});
  el.querySelectorAll('[data-o]').forEach(function(b){b.onclick=function(){var x=l[+b.dataset.o],s=secByPath(x.p);if(s)kdShell.open(s,x.h||'')}});
  var c=el.querySelector('#kn-c');if(c)c.onclick=function(){copy(l.map(function(x){return (x.p?x.t+(x.h||'')+'\n':'')+(x.note||'')}).join('\n\n'),c,t('הועתק','Copied','Copiado'))}});
/* star button in the section bar */
var bar=document.querySelector('#shell .sh-bar');
if(bar){var sb=document.createElement('button');sb.type='button';sb.className='sh-bm';bar.appendChild(sb);
  var lab=function(){sb.textContent='☆ '+t('סימנייה','Bookmark','Marcador');sb.setAttribute('aria-label',t('שמור סימנייה','Save bookmark','Guardar marcador'))};lab();
  new MutationObserver(lab).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  sb.onclick=function(){var f=document.getElementById('shell-f');if(!f)return;var p='',hs='';try{var u=new URL(f.src);p=u.pathname.replace(/^.*\/(s\/[^/]+\/index\.html)$/,'$1');hs=u.hash}catch(e){}
    try{hs=f.contentWindow.location.hash||hs}catch(e){}
    if(!/^s\/[^/]+\/index\.html$/.test(p))return;var l=ld('bm',[]),ti=document.getElementById('shell-t').textContent;
    l=l.filter(function(x){return !(x.p===p&&(x.h||'')===hs)});l.unshift({p:p,h:hs,t:ti,ts:Date.now(),note:''});sv('bm',l);
    sb.textContent='★ '+t('נשמר','Saved','Guardado');setTimeout(lab,1800)}}
/* feedback button in the section bar: opens WhatsApp prefilled with the section name. FB_WA = the rabbi's number in international form (digits only); empty = the tester picks the chat */
var FB_WA='';
if(bar){var fbb=document.createElement('a');fbb.className='sh-bm sh-fb';fbb.target='_blank';fbb.rel='noopener';fbb.style.textDecoration='none';fbb.style.display='inline-flex';fbb.style.alignItems='center';bar.appendChild(fbb);
  var fbl=function(){fbb.textContent='✎ '+t('הערה','Comment','Comentario');fbb.setAttribute('aria-label',t('שלח הערה על המדור','Send a comment on this section','Enviar un comentario sobre esta sección'))};fbl();
  new MutationObserver(fbl).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  var fbu=function(){var ti=(document.getElementById('shell-t')||{}).textContent||'',hs='';var f=document.getElementById('shell-f');try{hs=f.contentWindow.location.hash||''}catch(e){try{hs=new URL(f.src).hash}catch(x){}}
    var tx=t('הערה על אפליקציית קודשא','Comment on the Kudsha app','Comentario sobre la app Kudsha')+'\n'+t('מדור','Section','Sección')+': '+ti+(hs?' ('+decodeURIComponent(hs)+')':'')+'\n'+t('ההערה','Comment','Comentario')+': ';
    return 'https://wa.me/'+FB_WA+'?text='+encodeURIComponent(tx)};
  fbb.href=fbu();fbb.addEventListener('pointerdown',function(){fbb.href=fbu()});fbb.addEventListener('focus',function(){fbb.href=fbu()})}

/* ---------- shiurim ticker (under the times of day) ---------- */
/* PLACEHOLDER DATA: every entry below is a labelled sample, not a real shiur. Replace SHI with a real feed keyed by city id; '*' is the fallback for any other place. */
var SHI={
 jer:[['20:30','דף יומי','Daf Yomi'],['21:00','שיעור הלכה בשולחן ערוך','Halacha shiur'],['22:00','שיעור בחסידות','Chassidut shiur']],
 tlv:[['20:15','שיעור פרשת השבוע','Weekly parasha shiur'],['21:00','דף יומי','Daf Yomi'],['21:30','שיעור משנה','Mishnah shiur']],
 hfa:[['20:30','דף יומי','Daf Yomi'],['21:15','שיעור מוסר','Mussar shiur']],
 bsh:[['20:45','שיעור הלכה','Halacha shiur'],['21:30','דף יומי','Daf Yomi']],
 nyc:[['7:30 PM','דף יומי','Daf Yomi'],['8:30 PM','שיעור בפרשת השבוע','Parasha shiur'],['9:00 PM','שיעור באנגלית','Shiur in English']],
 la:[['7:00 PM','דף יומי','Daf Yomi'],['8:15 PM','שיעור הלכה','Halacha shiur']],
 lon:[['8:00 PM','דף יומי','Daf Yomi'],['9:00 PM','שיעור משנה','Mishnah shiur']],
 par:[['20:30','שיעור בצרפתית','Shiur in French'],['21:15','דף יומי','Daf Yomi']],
 '*':[['20:30','דף יומי','Daf Yomi'],['21:00','שיעור הלכה','Halacha shiur'],['21:30','שיעור בפרשת השבוע','Parasha shiur']]};
var sb2=document.createElement('div');sb2.id='kx-shiur';
if(anchor&&anchor.parentNode)anchor.parentNode.insertBefore(sb2,anchor.nextSibling);
var shPaused=false;
function shiur(){var l=L();sb2.dir=l==='he'?'rtl':'ltr';sb2.innerHTML='<div class="kxs-h"><b>'+t('מצאו שיעור תורה באזורכם','Find a Torah class near you','Encuentra una clase de Torá cerca de ti')+'</b></div><p class="kxs-p">'+t('אלה מאגרים אמיתיים של שיעורים קבועים, לפי עיר:','Real directories of regular classes, by city:','Directorios reales de clases regulares, por ciudad:')+'</p><div class="kxs-a"><a href="https://www.chabad.org/centers/events/default_cdo/jewish/event-directory.htm" target="_blank" rel="noopener">'+t('מדריך השיעורים העולמי של Chabad.org','Chabad.org worldwide class directory','Directorio mundial de clases de Chabad.org')+'</a><a href="https://apps.apple.com/app/id1584118517" target="_blank" rel="noopener">'+t('TorahNearU: מפת שיעורי תורה (אייפון)','TorahNearU: map of Torah classes (iPhone)','TorahNearU: mapa de clases de Torá (iPhone)')+'</a></div>';return;
  var item=function(x,d){return '<span class="kxs-i'+(d?' dup':'')+'"'+(d?' aria-hidden="true"':'')+'><em>'+t('דוגמה','Sample','Ejemplo')+'</em><b>'+esc(x[0])+'</b>'+esc(l==='he'?x[1]:x[2])+'<u aria-hidden="true">◆</u></span>'};
  sb2.innerHTML='<div class="kxs-h"><b>'+t('מבזק שיעורי תורה לידך','Torah shiurim near you','Shiurim de Torá cerca de ti')+'</b><span>'+esc(loc2)+'</span><button type="button" data-near>'+t('באזורי','Use my location','Mi ubicación')+'</button></div><div class="kxs-v'+(shPaused?' p':'')+'" tabindex="0" role="group" aria-label="'+t('מבזק שיעורים, לחיצה מעצירה','Shiurim ticker, tap to pause','Aviso de shiurim, toca para pausar')+'"><div class="kxs-t" style="--kd:'+Math.max(18,lst.length*9)+'s">'+lst.map(function(x){return item(x,0)}).join('')+lst.map(function(x){return item(x,1)}).join('')+'</div></div><small>'+t('נתוני דוגמה בלבד, לקראת חיבור לשיעורים אמיתיים.','Sample data only, until real shiurim are connected.','Solo datos de ejemplo, hasta conectar shiurim reales.')+'</small>'}
function nearest(la,lo){var b=null,bd=1e9;X.CITIES.forEach(function(c){var dy=(c[3]-la)*111,dx=(c[4]-lo)*111*Math.cos(la*Math.PI/180),d=Math.sqrt(dx*dx+dy*dy);if(d<bd){bd=d;b=c}});return bd<80?b:null}
sb2.addEventListener('click',function(e){var n=e.target.closest('[data-near]');if(n){if(!navigator.geolocation){return}n.disabled=true;navigator.geolocation.getCurrentPosition(function(p){var la=p.coords.latitude,lo=p.coords.longitude,c=nearest(la,lo);sv('loc',{id:'custom',name:c?c[2]:'',lat:Math.round(la*1000)/1000,lon:Math.round(lo*1000)/1000,tz:Intl.DateTimeFormat().resolvedOptions().timeZone,near:c?c[0]:''})},function(){n.disabled=false},{timeout:8000,maximumAge:6e5});return}
  var v=e.target.closest('.kxs-v');if(v){shPaused=!shPaused;v.classList.toggle('p',shPaused)}});
/* the home page times-of-day city selector also sets the location */
document.addEventListener('change',function(e){if(e.target&&e.target.id==='rem-city')sv('loc',{id:e.target.value})});
REF=function(){home();shiur()};
window.kdTools={open:openTool,refresh:REF};
document.addEventListener('kdloc',function(){home();if(cur==='zmanim')draw()});
home();shiur();
})();
