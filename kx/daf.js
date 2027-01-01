/* kd-daf: the Daf Yomi. One calendar for the home card, "where to?" and the Bavli section.
   Worldwide calendar, 2,711 days a cycle; the 14th began on 5 January 2020. Checked against the Sefaria calendar, with Shekalim (Yerushalmi), Kinnim and Middot (Mishnah).
   Source: /mnt/project-files/homefix/daf/daf.js */
(function(){
var W=window,D=document;if(W.kdDaf)return;
/* Bavli: [index in the tractate list, first daf, last daf]; S, K, M = Shekalim, Kinnim, Middot */
var SEQ=[[0,2,64],[1,2,157],[2,2,105],[3,2,121],'S',[5,2,88],[6,2,56],[7,2,40],[4,2,35],[8,2,31],[9,2,32],[10,2,29],[11,2,27],[12,2,122],[13,2,112],[14,2,91],[15,2,66],[16,2,49],[17,2,90],[18,2,82],[19,2,119],[20,2,119],[21,2,176],[22,2,113],[23,2,24],[24,2,49],[25,2,76],[26,2,14],[27,2,120],[28,2,110],[29,2,142],[30,2,61],[31,2,34],[32,2,34],[33,2,28],[34,2,21],'K',[35,26,33],'M',[36,2,73]];
var SH=[1,1,1,1,2,2,3,3,4,4,4,4,5,5,6,6,6,6,7,7,8],KI=[[1,'1:1-4'],[2,'2:1-3:1'],[3,'3:1-5'],[3,'3:5-6']],MI=[[1,'1:1-2:2'],[2,'2:3-3:2'],[3,'3:3-4:2'],[4,'4:3-5:4']];
/* a part of a day: [book, tractate, daf or chapter, mishnayot]. A day has one part, or two where a tractate ends and the next begins on the same daf */
var DAYS=[],AT={};
SEQ.forEach(function(s){var d;if(s==='S')SH.forEach(function(c,j){DAYS.push([['yerushalmi',15,c,j+2]])});
 else if(s==='K')KI.forEach(function(c,j){var p=['mishnah',50,c[0],c[1]];DAYS.push(j===0?[['bavli',34,22],p]:j===3?[p,['bavli',35,25]]:[p])});
 else if(s==='M')MI.forEach(function(c){DAYS.push([['mishnah',49,c[0],c[1]]])});
 else for(d=s[1];d<=s[2];d++)DAYS.push([['bavli',s[0],d]])});
var N=DAYS.length;DAYS.forEach(function(x,n){x.forEach(function(p){if(p[0]==='bavli')AT[p[1]+'.'+p[2]]=n})});
function no(t){t=t||new Date();return Math.round((Date.UTC(t.getFullYear(),t.getMonth(),t.getDate())-Date.UTC(2020,0,5))/864e5)}
function of(n){return DAYS[((n%N)+N)%N]}
function date(n){return new Date(2020,0,5+n)}
/* the day, nearest to today, on which a page is learned */
function when(i,daf){var a=AT[i+'.'+daf];if(a===undefined)return null;var t=no();return a+N*Math.round((t-a)/N)}
var NM={he:{},en:{},es:{}};'ברכות|שבת|עירובין|פסחים|ראש השנה|יומא|סוכה|ביצה|תענית|מגילה|מועד קטן|חגיגה|יבמות|כתובות|נדרים|נזיר|סוטה|גיטין|קידושין|בבא קמא|בבא מציעא|בבא בתרא|סנהדרין|מכות|שבועות|עבודה זרה|הוריות|זבחים|מנחות|חולין|בכורות|ערכין|תמורה|כריתות|מעילה|תמיד|נדה'.split('|').forEach(function(x,i){NM.he[i]=x});
'Berakhot|Shabbat|Eruvin|Pesachim|Rosh Hashanah|Yoma|Sukkah|Beitzah|Taanit|Megillah|Moed Katan|Chagigah|Yevamot|Ketubot|Nedarim|Nazir|Sotah|Gittin|Kiddushin|Bava Kamma|Bava Metzia|Bava Batra|Sanhedrin|Makkot|Shevuot|Avodah Zarah|Horayot|Zevachim|Menachot|Chullin|Bekhorot|Arakhin|Temurah|Keritot|Meilah|Tamid|Niddah'.split('|').forEach(function(x,i){NM.en[i]=x});
'Berajot|Shabat|Eruvin|Pesajim|Rosh Hashaná|Yomá|Sucá|Beitzá|Taanit|Meguilá|Moed Katán|Jaguigá|Yevamot|Ketubot|Nedarim|Nazir|Sotá|Guitin|Kidushin|Bava Kama|Bava Metzia|Bava Batra|Sanhedrín|Makot|Shevuot|Avodá Zará|Horayot|Zevajim|Menajot|Julin|Bejorot|Arajin|Temurá|Keritot|Meilá|Tamid|Nidá'.split('|').forEach(function(x,i){NM.es[i]=x});
var MN={50:['קינים','Kinnim','Kinim'],49:['מדות','Middot','Midot']},LI={he:0,en:1,es:2};
function gem(n){var o='',t=['','י','כ','ל','מ','נ','ס','ע','פ','צ'],u=['','א','ב','ג','ד','ה','ו','ז','ח','ט'];if(n>=100){o='ק';n-=100}o+=n===15?'טו':n===16?'טז':t[Math.floor(n/10)]+u[n%10];return o.length>1?o.slice(0,-1)+'״'+o.slice(-1):o+'׳'}
function pname(p,l){var i=LI[l]||0;if(p[0]==='bavli')return NM[l][p[1]]+' '+(i?p[2]:gem(p[2]));
 if(p[0]==='yerushalmi')return ['שקלים ','Shekalim ','Shekalim '][i]+(i?p[3]:gem(p[3]));
 return MN[p[1]][i]+' '+(i?p[3]:p[3].split('-').map(function(r){return r.split(':').map(function(x){return gem(+x)}).join(', ')}).join(' – '))}
function name(n,l){return of(n).map(function(p){return pname(p,l)}).join(' · ')}
function day(n,l){var t=date(n);if(l!=='he')return t.toLocaleDateString(l==='es'?'es':'en-US',{weekday:'long',day:'numeric',month:'long'});
 var w=t.toLocaleDateString('he',{weekday:'long'});try{var d=0,m='';new Intl.DateTimeFormat('he-u-ca-hebrew-nu-latn',{day:'numeric',month:'long'}).formatToParts(t).forEach(function(x){if(x.type==='day')d=parseInt(x.value,10);if(x.type==='month')m=x.value});if(d&&m)return w+', '+gem(d)+' ב'+m.replace(/^ב(?=ניסן|אייר|סיוון|תמוז|אב|אלול|תשרי|חשוון|כסלו|טבת|שבט|אדר)/,'')}catch(e){}return w}
/* opening a part in its own section, at the page */
function go(p){var G=W.kdGo;if(!G||!p)return;if(p[0]==='bavli')G.to('bavli',p[1],p[1]===35&&p[2]===25?49:(p[2]-1)*2);else G.to(p[0],p[1],p[2]-1)}
function learned(n){var s;try{s=JSON.parse(localStorage.getItem('bavli1'))||{}}catch(e){s={}}var d=s.done||{},b=of(n).filter(function(p){return p[0]==='bavli'});if(!b.length)return false;
 /* the last daf of a tractate may have one side only */
 return b.every(function(p){var a=(p[2]-1)*2,k=p[1]+':';if(p[1]===35&&p[2]===25)return d[k+49];return d[k+a]&&(d[k+(a+1)]||LAST[p[1]]===a)})}
var LAST=[126,313,208,241,68,174,111,79,60,62,56,52,243,223,181,131,97,179,163,237,236,351,225,47,97,151,26,239,218,282,120,66,66,55,42,65,144];
W.kdDaf={no:no,of:of,date:date,when:when,name:name,pname:pname,day:day,go:go,learned:learned,N:N};
/* ---- the card on the home page, first under "My day" ---- */
var b=null;
function card(){if(D.hidden&&b)return;var l=D.documentElement.lang;if(!LI[l])l='he';var n=no(),i=LI[l];
 if(!b){b=D.createElement('button');b.type='button';b.id='kdf-daf';b.className='kdf kdf-t kdf-go';b.addEventListener('click',function(){var d=of(no());go(d.length>1&&d[1][0]==='bavli'?d[1]:d[0])})}
 if(!b.isConnected){var h=D.getElementById('kdg-today')||D.getElementById('kdf-dh');if(!h)return;h.parentNode.insertBefore(b,h.id==='kdg-today'?h.nextSibling:h)}
 b.dir=i?'ltr':'rtl';b.style.setProperty('--im','url("pic/k-gemara.jpg")');
 var x='<i><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.800" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 6.500C10 5 7 4.500 3.500 5v13c3.500-.5 6.500 0 8.500 1.500 2-1.500 5-2 8.500-1.500V5C17 4.500 14 5 12 6.500zM12 6.500v13"/></svg></i><span><small>'+['דף יומי','Daf Yomi','Daf Yomi'][i]+(learned(n)?' · '+['נלמד היום','Learned today','Estudiado hoy'][i]:'')+'</small><b>'+name(n,l)+'</b></span><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+(i?'M9 6l6 6-6 6':'M15 6l-6 6 6 6')+'"/></svg>';
 if(b.__h!==x){b.__h=x;b.innerHTML=x}}
function start(){if(!D.querySelector('#v-home .pad'))return;card();var t=0,go1=function(){clearTimeout(t);t=setTimeout(card,120)};
 new MutationObserver(go1).observe(D.documentElement,{attributes:true,attributeFilter:['lang']});new MutationObserver(go1).observe(D.body,{attributes:true,attributeFilter:['class']});
 new MutationObserver(go1).observe(D.querySelector('#v-home .pad'),{childList:true});D.addEventListener('visibilitychange',go1);setInterval(card,60000)}
if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',start);else start();
})();
