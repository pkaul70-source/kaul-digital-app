// Liest die Fotos aus den Jimdo-Galerien von kaul-digital.com.
// Wird von werkzeuge/galerien-holen.mjs benutzt (lokal und jede Nacht per GitHub Action).
export const SEITEN = {
  'tierfotografie': 'https://kaul-digital.com/tierfotografie/',
  'portrait': 'https://kaul-digital.com/portrait/',
  'besondere-anlaesse': 'https://kaul-digital.com/besondere-anl%C3%A4sse/',
  'black-white': 'https://kaul-digital.com/black-white/'
};

// Nur <img> innerhalb von Jimdo-Galerien (class="j-gallery ...")
export function galerieBilder(html) {
  const out = [], seen = new Set();
  const bloecke = html.split(/class="[^"]*\bj-module\b/).filter(b => /\bj-gallery\b/.test(b.slice(0, 400)) || /<div[^>]*class="[^"]*\bj-gallery\b/.test(b));
  for (const b of bloecke) {
    for (const m of b.matchAll(/<img\b[^>]*>/gi)) {
      const tag = m[0];
      const src = (tag.match(/\b(?:data-src|src)="([^"]+)"/) || [])[1] || '';
      const p = (src.match(/\/path\/[^/]+\/(image\/[^/]+\/version\/\d+)\/image\.[a-z]+/i) || [])[1];
      if (!p) continue;
      const id = p.split('/')[1];
      if (seen.has(id)) continue;
      seen.add(id);
      const w = +((tag.match(/data-orig-width="(\d+)"/) || [])[1] || 3);
      const h = +((tag.match(/data-orig-height="(\d+)"/) || [])[1] || 2);
      out.push({ p, w, h });
    }
  }
  return out;
}
