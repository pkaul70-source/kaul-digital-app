// Holt die fest hinterlegten Galerie-Listen aus dem Redesign-Projekt (build.js) als Reserve,
// falls die Live-Abfrage einmal nicht klappt. Aufruf: node werkzeuge/daten-erzeugen.js
const fs = require('fs'), path = require('path');
const src = fs.readFileSync(path.join(__dirname, '..', '..', 'kaul-digital-redesign', 'build.js'), 'utf8');
const block = src.match(/const GAL = \{([\s\S]*?)\n\};/)[1];
const map = { portrait: 'portrait', anlaesse: 'besondere-anlaesse', bw: 'black-white' };
const out = {};
for (const [k, id] of Object.entries(map)) {
  const s = block.match(new RegExp('\\b' + k + ": '([^']+)'"))[1];
  out[id] = s.split(';').map(x => { const [p, w, h] = x.split(','); const [i, v] = p.split('/'); return { p: 'image/' + i + '/version/' + v, w: +w, h: +h }; });
}
const ziel = path.join(__dirname, '..', 'public', 'daten.js');
fs.writeFileSync(ziel, '// Reserve-Bildlisten (erzeugt mit werkzeuge/daten-erzeugen.js)\nwindow.KD_RESERVE=' + JSON.stringify(out) + ';\n');
console.log('geschrieben:', ziel, Object.entries(out).map(([k, v]) => k + '=' + v.length).join(' '));
