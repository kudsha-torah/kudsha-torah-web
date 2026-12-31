/* Writes web/cal/*.ics: the evening reminder as a repeating phone-calendar event (floating local time).
   Sunday-Thursday, without the evenings of Yom Tov and its eve. Run again every year or two: node .github/sync/cal.mjs
   The words are the first message of each style in kd-prog (MS) in the app; keep them the same. */
import { writeFileSync, readFileSync } from 'node:fs';
const src = readFileSync(new URL('../push-worker/worker.js', import.meta.url), 'utf8');
const { holy } = await import('data:text/javascript;base64,' + Buffer.from(src).toString('base64'));
const START = [2026, 12, 27], END = [2028, 12, 31], HOURS = ['2000', '2100', '2200', '2300'];
const W = {
  soft: { he: { m: ['דקה של תורה לפני השינה', 'הרצף שלך מחכה. בוא ללמוד.'], f: ['דקה של תורה לפני השינה', 'הרצף שלך מחכה. בואי ללמוד.'] },
    en: ['A minute of Torah before sleep', 'Your streak is waiting. Come and learn.'], es: ['Un minuto de Torá antes de dormir', 'Tu racha te espera. Ven a estudiar.'] },
  dir: { he: { m: ['אל תיפול לתאווה. משכהו לבית המדרש', 'בוא ללמוד עכשיו, אפילו דקה אחת.'], f: ['אל תיפלי לתאווה. משכי אותו לבית המדרש', 'בואי ללמוד עכשיו, אפילו דקה אחת.'] },
    en: ["Don't fall to desire. Pull it into the study hall", 'Come and learn now, even for one minute.'], es: ['No caigas en el deseo. Llévalo a la casa de estudio', 'Ven a estudiar ahora, aunque sea un minuto.'] } };
const p2 = n => String(n).padStart(2, '0'), ymd = d => d.getUTCFullYear() + p2(d.getUTCMonth() + 1) + p2(d.getUTCDate()), a3 = d => [d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate()];
const U = a => new Date(Date.UTC(a[0], a[1] - 1, a[2])), ex = [];
for (let d = U(START); d <= U(END); d = new Date(d.getTime() + 864e5)) if (d.getUTCDay() < 5 && (holy(...a3(d), 0) || holy(...a3(new Date(d.getTime() + 864e5)), 0))) ex.push(ymd(d));
const T = s => s.replace(/([\\;,])/g, '\\$1');
/* lines of at most 75 bytes, without cutting a letter */
const fold = l => { let o = '', n = 0; for (const c of l) { const b = Buffer.byteLength(c); if (n + b > 73) { o += '\r\n '; n = 1; } o += c; n += b; } return o; };
let n = 0;
for (const st of ['soft', 'dir']) for (const lang of ['he', 'en', 'es']) for (const g of ['m', 'f']) for (const h of HOURS) {
  const w = lang === 'he' ? W[st].he[g] : W[st][lang];
  const L = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Kudsha//Evening//HE', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', 'BEGIN:VEVENT', 'UID:kudsha-evening@kudshatorah.com', 'DTSTAMP:20261224T000000Z',
    `DTSTART:${ymd(U(START))}T${h}00`, 'DURATION:PT10M', `RRULE:FREQ=WEEKLY;BYDAY=SU,MO,TU,WE,TH;WKST=SU;UNTIL=${ymd(U(END))}T235900`, 'EXDATE:' + ex.map(x => `${x}T${h}00`).join(','),
    'SUMMARY:' + T(w[0]), 'DESCRIPTION:' + T(w[1]) + '\\nhttps://kudshatorah.com/', 'URL:https://kudshatorah.com/', 'TRANSP:TRANSPARENT', 'BEGIN:VALARM', 'ACTION:DISPLAY', 'TRIGGER:PT0S', 'DESCRIPTION:' + T(w[0]), 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'];
  writeFileSync(new URL(`web/cal/${lang}-${g}-${st}-${h}.ics`, import.meta.url), L.map(fold).join('\r\n') + '\r\n'); n++;
}
console.log(n, 'files,', ex.length, 'evenings left out');
