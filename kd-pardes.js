/* kdPardes: PaRDeS study (peshat, remez, derash, sod). One renderer for every section.
   kdPardes(el, data, {lang:'he'|'en'|'es', name:'...', level:'p'|'r'|'d'|'s'})
   data = {t:[he,en,es], l:{p:[unit],r:[..],d:[..],s:[..]}, k:[he,en,es]}
   unit = {h:[3], src:[3], x:[3]}  x: paragraphs split by \n, source words between ** **. Optional v:[3] = the verse. */
(function(){
var me=document.currentScript&&document.currentScript.src||location.href,PD=new URL('pd/',me).href;
var LV=[['p','פ','P',['פשט','Peshat','Peshat'],['המשמעות הפשוטה','The plain meaning','El sentido literal'],'pshat'],
['r','ר','R',['רמז','Remez','Rémez'],['מה שמרומז באותיות','What the letters hint at','Lo que insinúan las letras'],'remez'],
['d','ד','D',['דרש','Derash','Derash'],['מדרשי חכמים','The teachings of the Sages','Palabras de los Sabios'],'drash'],
['s','ס','S',['סוד','Sod','Sod'],['הפנימיות','The inner dimension','La dimensión interior'],'sod']];
var CSS=`.kpd{font-family:Heebo,"Segoe UI",Arial,sans-serif;color:var(--kd-ink,var(--ink));max-width:860px;margin:18px auto 0}
.kpd-h{text-align:center;margin:0 0 16px}
.kpd-h small{display:block;font-size:.95rem;color:var(--kd-mut,var(--muted))}
.kpd-h h2{font:900 clamp(1.5rem,5.4vw,2.1rem)/1.2 "Frank Ruhl Libre",serif;color:var(--kd-goldt,var(--accent));margin:2px 0 0;text-wrap:balance}
.kpd-g{display:grid;grid-template-columns:repeat(4,1fr);gap:12px}
@media(max-width:640px){.kpd-g{grid-template-columns:1fr 1fr;gap:10px}}
.kpd .kpd-c{all:unset;box-sizing:border-box;position:relative;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;text-align:center;min-height:150px;padding:66px 8px 12px;border-radius:18px;border:1.5px solid var(--kd-gold,#A67A1E);cursor:pointer;overflow:hidden;color:#FFF3D2;background:linear-gradient(to top,rgba(10,18,32,.95) 34%,rgba(10,18,32,.5) 64%,rgba(10,18,32,.08)),var(--im) center/cover;box-shadow:inset 0 0 0 4px rgba(10,18,32,.45),inset 0 0 0 5px rgba(227,188,106,.55),0 8px 18px -8px rgba(0,0,0,.45);-webkit-tap-highlight-color:transparent}
@media(max-width:640px){.kpd .kpd-c{min-height:132px;padding-top:58px}}
.kpd .kpd-c i{position:absolute;top:10px;inset-inline:0;margin:auto;width:42px;height:42px;border-radius:50%;display:grid;place-items:center;font:900 1.5rem/1 "Frank Ruhl Libre",serif;color:#2A1C05;background:linear-gradient(120deg,#D9A94A,#FBE7AB 45%,#C9993A);box-shadow:0 0 0 2px rgba(10,18,32,.55),0 0 0 3px #E3BC6A;transition:transform .25s}
.kpd .kpd-c b{font:900 1.35rem/1.15 "Frank Ruhl Libre",serif;color:#FFF3D2}
.kpd .kpd-c span{font-size:.86rem;line-height:1.35;color:#F1EADB}
.kpd .kpd-c[aria-selected=true]{outline:3px solid var(--kd-gold,#A67A1E);outline-offset:2px}
.kpd .kpd-c[aria-selected=true] i{transform:scale(1.14)}
.kpd .kpd-c:focus-visible{outline:3px solid #2F7BD0;outline-offset:2px}
.kpd-b{margin-top:16px;border:1.5px solid var(--kd-gold,#A67A1E);border-radius:20px;overflow:hidden;background:var(--kd-pan,var(--paper));box-shadow:0 14px 28px -14px rgba(0,0,0,.45);scroll-margin-top:14px}
.kpd-t{min-height:88px;display:flex;align-items:center;gap:14px;padding:14px 20px;background:linear-gradient(rgba(10,18,32,.74),rgba(10,18,32,.82)),var(--im) center/cover;border-bottom:1.5px solid var(--kd-gold,#A67A1E)}
.kpd-t i{flex:none;width:52px;height:52px;border-radius:50%;display:grid;place-items:center;font:900 1.9rem/1 "Frank Ruhl Libre",serif;color:#2A1C05;background:linear-gradient(120deg,#D9A94A,#FBE7AB 45%,#C9993A)}
.kpd-t b{display:block;font:900 1.5rem/1.15 "Frank Ruhl Libre",serif;color:#FFF3D2}.kpd-t span{color:#F1EADB;font-size:.95rem}
.kpd-x{padding:20px clamp(16px,4vw,34px) 24px}
.kpd-x article+article{margin-top:26px;padding-top:24px;border-top:1px solid var(--kd-line,var(--rule))}
.kpd-x h3{font:900 1.35rem/1.3 "Frank Ruhl Libre",serif;color:var(--kd-goldt,var(--accent));margin:0 0 4px;text-wrap:balance}
.kpd-x cite{display:block;font-style:normal;font-weight:600;font-size:.92rem;color:var(--kd-mut,var(--muted));margin:0 0 12px}
.kpd-x p{margin:0 0 12px;font:400 1.17rem/1.85 "Frank Ruhl Libre","Times New Roman",serif;color:var(--kd-ink,var(--ink))}
.kpd-x p b{font-weight:700;color:var(--kd-goldt,var(--accent))}
.kpd-x .only{font-size:1.24rem}
.kpd .kpd-o{all:unset;box-sizing:border-box;display:inline-flex;align-items:center;min-height:44px;padding:0 14px;border-radius:22px;border:1.5px solid var(--kd-gold,#A67A1E);font-weight:700;font-size:.92rem;color:var(--kd-goldt,var(--accent));cursor:pointer}
.kpd .kpd-o:focus-visible,.kpd .kpd-n button:focus-visible{outline:3px solid #2F7BD0;outline-offset:2px}
.kpd-n{display:flex;justify-content:space-between;gap:10px;padding:0 clamp(16px,4vw,34px) 22px}
.kpd .kpd-n button{all:unset;box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;min-height:50px;padding:0 20px;border-radius:25px;font:700 1.05rem/1.2 "Frank Ruhl Libre",serif;cursor:pointer;border:1.5px solid #8A6414;color:#2A1C05;background:linear-gradient(100deg,#D9A94A,#FBE7AB 30%,#E3BC6A 55%,#FBE7AB 78%,#C9993A);margin-inline-start:auto}
.kpd .kpd-n button.bk{margin:0;background:none;color:var(--kd-goldt,var(--accent));border-color:var(--kd-gold,#A67A1E)}
.kpd-k{margin:16px 0 0;padding:16px 20px;border-radius:18px;border:1px solid var(--kd-gold,#A67A1E);background:var(--kd-card2,var(--wash));text-align:center;font:500 1.12rem/1.7 "Frank Ruhl Libre",serif;color:var(--kd-ink,var(--ink))}
.kpd-k b{display:block;font-weight:900;color:var(--kd-goldt,var(--accent))}
.kpd-f{text-align:center;font-size:.88rem;color:var(--kd-mut,var(--muted));margin:12px 0 0}
@media(prefers-reduced-motion:no-preference){.kpd-b.in .kpd-x{animation:kpd .35s ease both}@keyframes kpd{from{opacity:.25;transform:translateY(8px)}}}`;
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
function wov(x){return esc(x).split('\n').map(function(p){return '<p>'+p.replace(/\*\*([^*]+)\*\*/g,'<b>$1</b>')+'</p>'}).join('')}
function only(x){var a=String(x).match(/\*\*([^*]+)\*\*/g)||[];return a.map(function(s){return esc(s.slice(2,-2))}).join(' … ')}
window.kdPardes=function(el,data,o){
 o=o||{};var i={he:0,en:1,es:2}[o.lang]||0,T=function(a){return a[i]||a[1]||a[0]},rtl=i===0;
 if(!document.getElementById('kpd-css')){var s=document.createElement('style');s.id='kpd-css';s.textContent=CSS;document.head.appendChild(s)}
 var lv=LV.filter(function(l){return data.l[l[0]]&&data.l[l[0]].length}),cur=o.level&&lv.some(function(l){return l[0]===o.level})?o.level:lv[0][0];
 var im=function(l,b){return "--im:url('"+PD+l[5]+(b?'':'-s')+".jpg')"};
 el.innerHTML='<div class="kpd" dir="'+(rtl?'rtl':'ltr')+'" lang="'+(o.lang||'he')+'"><div class="kpd-h"><small>'+esc((rtl?'פרד״ס':i===2?'Pardés':'Pardes')+(o.name?' · '+o.name:''))+'</small><h2>'+esc(T(data.t))+'</h2></div><div class="kpd-g" role="tablist">'+lv.map(function(l){return '<button type="button" class="kpd-c" role="tab" data-l="'+l[0]+'" style="'+im(l)+'"><i aria-hidden="true">'+(rtl?l[1]:l[2])+'</i><b>'+T(l[3])+'</b><span>'+T(l[4])+'</span></button>'}).join('')+'</div><div class="kpd-b" role="tabpanel"></div>'+(data.k?'<div class="kpd-k"><b>'+T(['החוט שמחבר','The thread that ties them','El hilo que los une'])+'</b>'+esc(T(data.k))+'</div>':'')+'<p class="kpd-f">'+T(['דברי המקור מודגשים, והביאור הפשוט ביניהם לפי דברי המפרשים.','The words of the source are in bold; the plain explanation between them follows the commentators.','Las palabras de la fuente están en negrita; la explicación sencilla entre ellas sigue a los comentaristas.'])+'</p></div>';
 var B=el.querySelector('.kpd-b');
 function show(k,go){cur=k;var n=0;lv.forEach(function(l,j){if(l[0]===k)n=j});var l=lv[n],nx=lv[n+1],pv=lv[n-1];
  el.querySelectorAll('.kpd-c').forEach(function(b){b.setAttribute('aria-selected',b.dataset.l===k)});
  B.classList.remove('in');
  B.innerHTML='<div class="kpd-t" style="'+im(l,1)+'"><i aria-hidden="true">'+(rtl?l[1]:l[2])+'</i><div><b>'+T(l[3])+'</b><span>'+T(l[4])+'</span></div></div><div class="kpd-x">'+data.l[k].map(function(u,j){return '<article data-j="'+j+'"><h3>'+esc(T(u.h))+'</h3><cite>'+esc(T(u.src))+'</cite><div class="tx">'+wov(T(u.x))+'</div><button type="button" class="kpd-o" aria-pressed="false">'+T(['המקור בלבד','Source only','Solo la fuente'])+'</button></article>'}).join('')+'</div><div class="kpd-n">'+(pv?'<button type="button" class="bk" data-l="'+pv[0]+'">'+T(['חזרה ל','Back to ','Volver a '])+T(pv[3])+'</button>':'')+(nx?'<button type="button" data-l="'+nx[0]+'">'+T(['ממשיכים ל','On to ','Seguir a '])+T(nx[3])+'</button>':'')+'</div>';
  void B.offsetWidth;B.classList.add('in');
  if(go)B.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});if(o.onlevel)o.onlevel(k)}
 el.querySelector('.kpd').addEventListener('click',function(e){var b=e.target.closest('[data-l]');if(b){show(b.dataset.l,1);return}
  var q=e.target.closest('.kpd-o');if(!q)return;var a=q.closest('article'),u=data.l[cur][+a.dataset.j],on=q.getAttribute('aria-pressed')!=='true',tx=a.querySelector('.tx');
  q.setAttribute('aria-pressed',on);q.textContent=on?T(['חזרה לביאור','Back to the explanation','Volver a la explicación']):T(['המקור בלבד','Source only','Solo la fuente']);
  tx.innerHTML=on?'<p class="only">'+only(T(u.x))+'</p>':wov(T(u.x))});
 show(cur)};
})();
