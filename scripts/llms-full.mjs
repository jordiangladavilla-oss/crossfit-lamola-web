// 1) Omple les seccions automàtiques dels llms*.txt (classes per dia des de src/data/schedule.ts i
//    propers events des de src/data/agenda.ts) entre els marcadors <!-- auto:xxx --> ... <!-- /auto:xxx -->,
//    i posa la data d'avui a la línia "Última actualització".
// 2) Genera public/llms-full.txt (convenció llmstxt.org) concatenant els tres fitxers per idioma.
// Executar abans de cada commit que toqui pàgines, horari o agenda:  npm run llms   (Node >= 22.18: importa .ts directament)
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';

const mod = (p) => import(pathToFileURL(p).href);
const { buildWeek } = await mod('src/data/schedule.ts');
const { getUpcomingEvents, getEventName, getEventPlace } = await mod('src/data/agenda.ts');
const today = new Date().toISOString().slice(0, 10);

const L = {
  ca: {
    file: 'llms.txt', updated: /^Última actualització: .*$/m, updatedTxt: `Última actualització: ${today}`,
    classesH: '## Classes amb coach per dia (setmana tipus)',
    total: (n) => `Total: ${n} classes amb coach a la setmana. L'Open (entrenament lliure, sala interior i zona exterior) està disponible a totes les franges d'obertura. Reserva per l'app Aimharder.`,
    onlyOpen: 'només Open (sense classe amb coach)',
    agendaH: (d) => `Propers esdeveniments (actualitzat ${d}):`, none: '- Cap esdeveniment programat ara mateix.',
  },
  es: {
    file: 'llms-es.txt', updated: /^Última actualización: .*$/m, updatedTxt: `Última actualización: ${today}`,
    classesH: '## Clases con coach por día (semana tipo)',
    total: (n) => `Total: ${n} clases con coach a la semana. El Open (entrenamiento libre, sala interior y zona exterior) está disponible en todas las franjas de apertura. Reserva por la app Aimharder.`,
    onlyOpen: 'solo Open (sin clase con coach)',
    agendaH: (d) => `Próximos eventos (actualizado ${d}):`, none: '- Ningún evento programado ahora mismo.',
  },
  en: {
    file: 'llms-en.txt', updated: /^Last updated: .*$/m, updatedTxt: `Last updated: ${today}`,
    classesH: '## Coached classes by day (typical week)',
    total: (n) => `Total: ${n} coached classes a week. Open gym (free training, indoor room and outdoor area) is available in every opening slot. Booking via the Aimharder app.`,
    onlyOpen: 'Open gym only (no coached class)',
    agendaH: (d) => `Upcoming events (updated ${d}):`, none: '- No events scheduled right now.',
  },
};

const fmtDate = (iso) => iso.split('-').reverse().join('/');
const setBlock = (txt, key, body) => {
  const re = new RegExp(`<!-- auto:${key} -->[\\s\\S]*?<!-- /auto:${key} -->`);
  if (!re.test(txt)) throw new Error(`Falta el marcador auto:${key}`);
  return txt.replace(re, `<!-- auto:${key} -->\n${body}\n<!-- /auto:${key} -->`);
};

for (const [lang, t] of Object.entries(L)) {
  const path = 'public/' + t.file;
  let txt = fs.readFileSync(path, 'utf8');
  const week = buildWeek(lang);
  const days = week.days.map((d) => {
    const byTime = new Map();
    for (const s of d.slots.filter((s) => !s.openOnly)) {
      const k = s.time.replace('-', '–');
      byTime.set(k, [...(byTime.get(k) || []), s.label.replace(/^(.+?) · (.+)$/, '$1 ($2)')]);
    }
    const list = [...byTime].map(([time, labels]) => `${time} ${labels.join(' + ')}`).join('; ');
    return `- ${d.name}: ${list || t.onlyOpen}`;
  });
  txt = setBlock(txt, 'classes', [t.classesH, t.total(week.counts.all), ...days].join('\n'));
  const events = getUpcomingEvents(12).map((e) => {
    const when = e.start === e.end ? fmtDate(e.start) : `${fmtDate(e.start)}–${fmtDate(e.end)}`;
    return `- ${when} · ${getEventName(e, lang)} — ${getEventPlace(e, lang)}`;
  });
  txt = setBlock(txt, 'agenda', [t.agendaH(today), ...(events.length ? events : [t.none])].join('\n'));
  txt = txt.replace(t.updated, t.updatedTxt);
  fs.writeFileSync(path, txt, 'utf8');
}

const parts = [['llms.txt', 'CATALÀ'], ['llms-es.txt', 'ESPAÑOL'], ['llms-en.txt', 'ENGLISH']]
  .map(([f, l]) => `# ===== ${l} · https://crossfitlamola.com/${f} =====\n\n${fs.readFileSync('public/' + f, 'utf8').trim()}\n`);
const head = `# CrossFit La Mola — llms-full.txt (CA · ES · EN)\n# Terrassa, Barcelona · https://crossfitlamola.com · Generat ${today}\n\n`;
fs.writeFileSync('public/llms-full.txt', head + parts.join('\n'), 'utf8');
console.log('llms*.txt actualitzats · llms-full.txt:', fs.statSync('public/llms-full.txt').size, 'bytes');
