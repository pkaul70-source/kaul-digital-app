// Holt die aktuellen Fotolisten aller Galerien von kaul-digital.com und schreibt public/galerien.json.
// Aufruf: node werkzeuge/galerien-holen.mjs
// Klappt eine Seite nicht (oder ist sie leer), bleibt die bisherige Liste dieser Galerie erhalten.
import { readFile, writeFile } from 'node:fs/promises';
import { SEITEN, galerieBilder } from './galerie-parser.mjs';

const ziel = new URL('../public/galerien.json', import.meta.url);
let alt = { galerien: {} };
try { alt = JSON.parse(await readFile(ziel, 'utf8')); } catch {}

const galerien = {};
let fehler = 0;
for (const [id, url] of Object.entries(SEITEN)) {
  try {
    const r = await fetch(url, { headers: { 'user-agent': 'KaulDigitalApp/1.0' } });
    if (!r.ok) throw new Error('HTTP ' + r.status);
    const bilder = galerieBilder(await r.text());
    if (!bilder.length) throw new Error('keine Fotos gefunden');
    galerien[id] = bilder;
    console.log(id + ': ' + bilder.length + ' Fotos');
  } catch (e) {
    fehler++;
    galerien[id] = (alt.galerien && alt.galerien[id]) || [];
    console.warn(id + ': ' + e.message + ' – behalte bisherige Liste (' + galerien[id].length + ')');
  }
}
await writeFile(ziel, JSON.stringify({ stand: new Date().toISOString(), galerien }) + '\n');
console.log('geschrieben: public/galerien.json' + (fehler ? ' (' + fehler + ' Seite(n) nicht erreichbar)' : ''));
