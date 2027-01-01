/* "Torah of Kudsha" (s/dkudsha) and "The Work Within" (s/pnimi): one reader, texts in d.json.
   Source: /mnt/project-files/dkudsha (he.txt, en.txt, es.txt, sources.py, build.py). */
(function(){'use strict';
var IN=/\/pnimi\//.test(location.pathname),B='../dkudsha/',D=null,L='he',cur=0,app=document.getElementById('app'),PAR='C5KqhocDRPDwrELtd27kTc',SID='QT7DFMgmRfoHTgCbPixtSe',BAV='46AP8JTWUKNpq4EgzRJ1gT';
try{L=localStorage.getItem('lang')||'he'}catch(e){}var qs=/[?&]lang=(he|en|es)/.exec(location.search);if(qs)L=qs[1];if(!/^(he|en|es)$/.test(L))L='he';
var I=function(){return{he:0,en:1,es:2}[L]},T=function(a){return a[I()]};
var fem=false;try{var hp=JSON.parse(localStorage.getItem('home:p')||'{}');fem=!!(hp.me&&hp.me.g==='f')}catch(e){}
var U={ttl:IN?['עבודה פנימית','The Work Within','El trabajo de adentro']:['תורה דקודשא','Torah of Kudsha','Torá de Kudsha'],
sub:IN?['שלושה עשר מסעות, מתוך הדרך','Thirteen journeys, from inside the road','Trece caminos, desde adentro']:['תורות קצרות לפרשה, למועדים ולתפילה','Short teachings on the parasha, the festivals and prayer','Enseñanzas breves sobre la parashá, las fiestas y la tefilá'],
by:['מאת דניאל תמיר','By Daniel Tamir','Por Daniel Tamir'],sg:['דניאל תמיר','Daniel Tamir','Daniel Tamir'],
g1:['מועדים, פרשיות ותפילה','Festivals, parashiyot and prayer','Fiestas, parashiot y tefilá'],g2:['שמענו מרבנים','Heard from our rabbis','Lo que escuchamos de rabanim'],g3:['המסעות','The journeys','Los caminos'],
bk:['לכל התורות','All the teachings','Todas las enseñanzas'],bki:['לכל המסעות','All the journeys','Todos los caminos'],
k:['לקחת להיום','To take with you today','Para llevar hoy'],src:['מקורות','Sources','Fuentes'],
Q:['השאלה','The question','La pregunta'],W:['איפה זה פוגש אותנו','Where it meets us','Dónde nos encuentra'],P:['מה התברר בתהליך','What became clear along the way','Lo que se fue aclarando'],S:['מהמקורות','From the sources','De las fuentes'],l:['כלים','Tools','Herramientas'],
pa:['ללמוד את הפרשה','Study the parasha','Estudiar la parashá'],si:['לפתוח את הסידור','Open the siddur','Abrir el sidur'],ot:IN?['תורה דקודשא','Torah of Kudsha','Torá de Kudsha']:['עבודה פנימית','The Work Within','El trabajo de adentro'],
nx:['הבא','Next','Siguiente'],pv:['הקודם','Previous','Anterior'],
err:['התורות לא נטענו. בדקו את החיבור ונסו שוב.','The teachings did not load. Check your connection and try again.','Las enseñanzas no se cargaron. Revisa tu conexión e intenta de nuevo.'],rt:['לנסות שוב','Try again','Intentar de nuevo']};
var u=function(k){return T(U[k])};
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function tx(s){return esc(s).replace(/\{([^|{}]*)\|([^{}]*)\}/g,fem?'$2':'$1').replace(/\*\*([^*]+)\*\*/g,'<b>$1</b>')}
function ps(a){return a.map(function(x){return '<p>'+tx(x)+'</p>'}).join('')}
function im(p){var v="url('../../"+p+".jpg')";return '--im:'+v+';--kd-img:'+v+';background-image:'+v}
function hero(p,t,s,b){return '<header class="hero" style="'+im(p)+'">'+(b?'<button type="button" class="bk" data-back="1" data-go="0">'+u(IN?'bki':'bk')+'</button>':'')+'<button type="button" class="lg" id="lg" aria-label="'+T(['שפה','Language','Idioma'])+'">'+(L==='he'?'EN':L==='en'?'ES':'עב')+'</button><div><h1>'+esc(t)+'</h1><p>'+esc(s)+'</p></div></header>'}
var ids=function(){var a=[],i;for(i=IN?13:1;i<=(IN?25:12);i++)a.push(i);return a};
function row(n){var o=D.x[L][n];return '<button type="button" class="tk" data-go="'+n+'" data-p="'+D.p[n][1]+'"><b>'+esc(o.t)+'</b><small>'+tx(IN?o.q.Q[0]:o.w)+'</small></button>'}
function rows(a){return '<div class="tks">'+a.map(row).join('')+'</div>'}
function list(){var z=D.x[L][0].p,h=hero(IN?'pic/tzfat':'pic/notes',u('ttl'),u('sub'),0)+'<main class="w">';
 if(IN)h+='<div class="pn kd-panel in"><p>'+tx(z[0])+'</p><p class="help">'+tx(z[1])+'</p><p class="sg">'+u('sg')+'</p></div><h2>'+u('g3')+'</h2>'+rows(ids());
 else h+='<p class="by">'+u('by')+'</p><h2>'+u('g1')+'</h2>'+rows([1,2,3,4,5,6,7,8])+'<h2>'+u('g2')+'</h2>'+rows([9,10,11,12]);
 return h+'<div class="act"><button type="button" class="btn kd-btn2" data-open="'+(IN?'kd-dkudsha':'kd-pnimi')+'">'+u('ot')+'</button></div></main>'}
function srcs(n){return '<section class="sr"><h3>'+u('src')+'</h3><p>'+D.s[n].map(function(s){var t='<span dir="auto">'+esc(s[I()])+'</span>';return s[3]?'<a href="../bavli/index.html#g%3D'+encodeURIComponent(s[3])+'" data-open="'+BAV+'" data-h="#g%3D'+encodeURIComponent(s[3])+'">'+t+'</a>':t}).join('<i> · </i>')+'</p></section>'}
function one(n){var o=D.x[L][n],p=D.p[n],a=ids(),i=a.indexOf(n),h=hero(p[0],o.t,IN?u('ttl'):o.w,1)+'<main class="w"><article class="les">';
 if(IN){var q=o.q;h+='<section class="ask"><h2>'+u('Q')+'</h2>'+ps(q.Q)+'</section><div class="pn kd-panel">'+['W','P','S'].map(function(k){return '<section><h2>'+u(k)+'</h2>'+ps(q[k])+'</section>'}).join('')+'</div><section class="tl kd-panel pn"><h2>'+u('l')+'</h2>'+(q.T?ps(q.T):'')+'<ul>'+o.l.map(function(x){return '<li>'+tx(x)+'</li>'}).join('')+'</ul></section>'}
 else h+='<div class="pn kd-panel">'+ps(o.p)+'<p class="sg">'+u('sg')+'</p></div><section class="ask"><h2>'+u('k')+'</h2><p>'+tx(o.k)+'</p></section>';
 h+=srcs(n)+(IN?'<p class="help">'+tx(D.x[L][0].p[1].split(/(?<=[.?]) /).slice(1).join(' '))+'</p>':'')+'<div class="act">';
 if(!IN&&p[2]>=0)h+='<button type="button" class="btn kd-btn" data-open="'+PAR+'" data-h="#p'+p[2]+'">'+u('pa')+'</button>';if(n===8)h+='<button type="button" class="btn kd-btn" data-open="'+SID+'">'+u('si')+'</button>';
 h+='</div><nav class="nv">'+[[a[i-1],'pv'],[a[i+1],'nx']].map(function(x){return x[0]?'<button type="button" class="nb kd-btn2" data-go="'+x[0]+'"><small>'+u(x[1])+'</small><b>'+esc(D.x[L][x[0]].t)+'</b></button>':'<span></span>'}).join('')+'</nav>';
 return h+'</article></main>'}
function draw(top){var r=document.documentElement;r.lang=L;r.dir=L==='he'?'rtl':'ltr';document.title=u('ttl');if(!D)return;app.innerHTML=cur?one(cur):list();if(top)window.scrollTo(0,0)}
function fromHash(){var m=/^#t(\d+)$/.exec(location.hash),n=m?+m[1]:0;return ids().indexOf(n)>=0?n:0}
var ly=0;
function go(n){if(!cur)ly=window.scrollY;var was=cur;cur=n;try{history.replaceState(null,'',n?'#t'+n:location.pathname+location.search)}catch(e){}draw(1);if(!n){window.scrollTo(0,ly);var b=app.querySelector('[data-go="'+was+'"]');if(b)b.focus({preventScroll:true})}}
function open(id,h){try{if(parent!==window){parent.postMessage({kd:'open',id:id,hash:h||''},'*');return}}catch(e){}
 location.href=(id===PAR?'../parasha/index.html':id===SID?'../siddur/index.html':id===BAV?'../bavli/index.html':id==='kd-pnimi'?'../pnimi/index.html':'../dkudsha/index.html')+(h||'')}
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-go],[data-open],#lg,#rt');if(!b)return;
 if(b.id==='lg'){L=L==='he'?'en':L==='en'?'es':'he';try{localStorage.setItem('lang',L)}catch(x){}draw();return}
 if(b.id==='rt'){load();return}
 if(b.dataset.open){e.preventDefault();open(b.dataset.open,b.dataset.h);return}go(+b.dataset.go)});
window.addEventListener('hashchange',function(){var n=fromHash();if(n!==cur){cur=n;draw(1)}});
function load(){fetch(B+'d.json').then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(d){D=d;cur=fromHash();draw(1)}).catch(function(){app.innerHTML='<main class="w"><p class="by">'+u('err')+'</p><div class="act"><button type="button" class="btn kd-btn" id="rt">'+u('rt')+'</button></div></main>'})}
draw();load();
})();
