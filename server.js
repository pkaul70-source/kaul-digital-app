// Lokaler Testserver. Zeigt die App wie auf GitHub Pages in einem Unterordner:
//   http://localhost:8790/kaul-digital-app/
// Aufruf: node server.js   (vorher einmal: node werkzeuge/galerien-holen.mjs)
const http = require('http'), fs = require('fs'), path = require('path');
const PUB = path.join(__dirname, 'public'), PORT = +process.env.PORT || 8790, PRE = '/kaul-digital-app';
const TYP = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.json': 'application/json', '.svg': 'image/svg+xml' };
http.createServer((q, r) => {
  const u = new URL(q.url, 'http://localhost');
  if (u.pathname === '/' || u.pathname === PRE) { r.writeHead(302, { location: PRE + '/' }); return r.end(); }
  if (!u.pathname.startsWith(PRE + '/')) { r.writeHead(404); return r.end('404'); }
  let p = path.normalize(path.join(PUB, decodeURIComponent(u.pathname.slice(PRE.length))));
  if (!p.startsWith(PUB)) { r.writeHead(403); return r.end(); }
  if (fs.existsSync(p) && fs.statSync(p).isDirectory()) p = path.join(p, 'index.html');
  fs.readFile(p, (e, d) => {
    if (e) { r.writeHead(404); return r.end('404'); }
    r.writeHead(200, { 'content-type': TYP[path.extname(p)] || 'application/octet-stream', 'cache-control': 'no-cache' });
    r.end(d);
  });
}).listen(PORT, '127.0.0.1', () => console.log('App läuft: http://localhost:' + PORT + PRE + '/'));
