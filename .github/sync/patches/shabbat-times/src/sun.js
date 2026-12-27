/* Sun times (NOAA equations, sea level, standard refraction). z = distance of the sun from the zenith: 90.833 for sunrise and sunset, 98.5 for the end of Shabbat.
   Solved at the moment of the event itself, not at 00:00 UTC (that was up to a minute off in America). Returns minutes after 00:00 UTC. */
function sunUTC(d,lat,lon,z){var r=Math.PI/180,day=Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5+2440587.5;
  function pos(min){var t=(day+min/1440-2451545)/36525,l0=(280.46646+t*(36000.76983+t*.0003032))%360,m=357.52911+t*(35999.05029-.0001537*t),e=.016708634-t*(.000042037+.0000001267*t),
    c=Math.sin(m*r)*(1.914602-t*(.004817+.000014*t))+Math.sin(2*m*r)*(.019993-.000101*t)+Math.sin(3*m*r)*.000289,lam=l0+c-.00569-.00478*Math.sin((125.04-1934.136*t)*r),
    ob=23+(26+(21.448-t*(46.815+t*(.00059-t*.001813)))/60)/60+.00256*Math.cos((125.04-1934.136*t)*r),dec=Math.asin(Math.sin(ob*r)*Math.sin(lam*r)),y=Math.tan(ob*r/2);y*=y;
    return [dec,4/r*(y*Math.sin(2*l0*r)-2*e*Math.sin(m*r)+4*e*y*Math.sin(m*r)*Math.cos(2*l0*r)-.5*y*y*Math.sin(4*l0*r)-1.25*e*e*Math.sin(2*m*r))]}
  function ev(s){var x=720-4*lon+s*360,p,ch,i;for(i=0;i<4;i++){p=pos(x);ch=Math.cos((z||90.833)*r)/(Math.cos(lat*r)*Math.cos(p[0]))-Math.tan(lat*r)*Math.tan(p[0]);if(ch>1||ch<-1)return null;x=720-4*lon-p[1]+s*4*Math.acos(ch)/r}return x}
  var a=ev(-1),b=ev(1);return a===null||b===null?null:[a,b]}
/* minutes before sunset for the candles: the person's own choice, else the custom of the city, else 20 in Israel and 18 abroad */
function candleMin(c){var v=0;try{v=+localStorage.getItem('kd_cm')}catch(e){}return v>=10&&v<=60?v:c[7]||(c[6]?20:18)}
/* the place used for all times: own coordinates from the times screen (until another city is chosen), else the chosen city */
function kdLoc(){try{var s=JSON.parse(localStorage.getItem('kx:loc')||'null');if(s&&s.id==='custom'&&isFinite(s.lat)&&isFinite(s.lon)&&(s.lat||s.lon)&&(s.mc===undefined||s.mc===(P.me&&P.me.city||'')))return ['custom',s.name||'המיקום שלי',s.name||'My location',+s.lat,+s.lon,s.tz||'UTC',s.tz==='Asia/Jerusalem'?1:0]}catch(e){}return remCity()}
/* Shabbat of the week of day d (local calendar date; on Shabbat itself, that Shabbat). Safe rounding: candles and sunset down, the end up.
   fr, sa = the two dates; cin, set in minutes after 00:00 UTC of fr; out, rt of sa. End = sun 8.5 degrees below the horizon, as in the printed calendars; rt = Rabbeinu Tam, the later of 72 plain minutes and 72 proportional minutes (a tenth of the day) after sunset; in Israel after the sunset seen from the height of the city (last number in CITIES, metres), as in the local calendars. */
function shabTimes(d,c){var fr=new Date(d.getFullYear(),d.getMonth(),d.getDate(),12);fr.setDate(fr.getDate()+(fr.getDay()===6?-1:5-fr.getDay()));var sa=new Date(fr);sa.setDate(sa.getDate()+1);
  var a=sunUTC(fr,c[3],c[4]),b=sunUTC(sa,c[3],c[4]);if(!a||!b)return null;var e=sunUTC(sa,c[3],c[4],98.5),cm=candleMin(c),hi=c[8]?sunUTC(sa,c[3],c[4],90.833+.0321*Math.sqrt(c[8])):b,rt;hi=hi||b;rt=Math.ceil(hi[1]+Math.max(72,(hi[1]-hi[0])/10));
  return {fr:fr,sa:sa,cm:cm,cin:Math.floor(a[1]-cm),set:Math.floor(a[1]),out:e?Math.ceil(e[1]):rt,rt:e?Math.max(rt,Math.ceil(e[1])):rt}}
