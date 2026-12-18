/* ---------- KAUL DIGITAL · App ----------
   Seiten: #/ (Start), #/galerien, #/galerie/<id>, #/kontakt, #/mehr, #/ueber-mich
   Fotos kommen live aus den Jimdo-Galerien (über /api/galerie), Reserve in daten.js. */
(function () {
  'use strict';
  var VERSION = '1.1.0';
  var J = 'https://image.jimcdn.com/app/cms/image/transf/dimension=Wx10000:format=jpg/path/sc9cc8bc3e2c83521/';
  function bild(p, w) { return J.replace('W', w) + p + '/image.jpg'; }
  var RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var RES = window.KD_RESERVE || {};
  var WEB = 'https://kaul-digital.com';
  var BASIS = location.href.split('#')[0].split('?')[0].replace(/[^/]*$/, ''); // Adresse der App (auch im Unterordner)
  var MAIL = 'info@kaul-digital.eu';

  var GALERIEN = [
    { id: 'tierfotografie', name: 'Tierfotografie', titel: 'Tier<em class="g">fotografie</em>', sub: 'Tempo, Fell & Federn', seite: '/tierfotografie/',
      lead: 'Ob Gorilla, Gepard oder der Hund von nebenan: Tiere halten nicht still – genau das macht den Reiz aus. Momente voller Kraft, Tempo und Charakter.',
      cover: 'backgroundarea/iaa00b8af890024a7/version/1796507545' },
    { id: 'portrait', name: 'Portrait', titel: '<em class="g">Portrait</em>', sub: 'Charakter im Fokus', seite: '/portrait/',
      lead: 'Ein gutes Portrait zeigt mehr als ein Gesicht. Es fängt Ausdruck, Stimmung und Persönlichkeit ein – mal ruhig und natürlich, mal kreativ und farbstark.', coverNr: 28 },
    { id: 'besondere-anlaesse', name: 'Besondere Anlässe', titel: 'Besondere <em class="g">Anlässe</em>', sub: 'Momente, die bleiben', seite: '/besondere-anl%C3%A4sse/',
      lead: 'Hochzeiten, Feiern, Konzerte und Events: Momente, die nur einmal passieren, verdienen Bilder, die bleiben.', coverNr: 1 },
    { id: 'black-white', name: 'Black & White', titel: 'Black <em class="g">&amp;</em> White', sub: 'Licht, Schatten, Kontrast', seite: '/black-white/', sw: true,
      lead: 'Ohne Farbe bleibt das Wesentliche: Licht, Schatten, Formen und Kontraste. Schwarzweiß lenkt den Blick auf das, was ein Bild wirklich trägt.', coverNr: 3 }
  ];
  GALERIEN.forEach(function (g) { if (!g.cover && RES[g.id] && RES[g.id][g.coverNr]) g.cover = RES[g.id][g.coverNr].p; });

  var HERO = [
    ['backgroundarea/iaa00b8af890024a7/version/1796507545', 'Windhund in Aktion'],
    ['backgroundarea/i0827021fc21ed3e2/version/1796507383', 'Motocross'],
    ['backgroundarea/i3235a0418ac452d3/version/1796506773', 'Pavillon am See'],
    ['backgroundarea/i7b33aae33ebe397b/version/1796507729', 'Wakeboard'],
    ['backgroundarea/i56d93064bbb1c4db/version/1796507545', 'Steinerne Kraft']
  ];

  var LINKS = [
    ['Projekte', [
      { n: 'Peter Kaul Fine Art', s: 'Meine neue Fine-Art-Website', u: 'https://pkaul70-source.github.io/peter-kaul-fine-art/', ic: '🎨', c1: '#d9577a', c2: '#3b1a52' },
      { n: 'HandwerkerPilot', s: 'Die Handwerker-App ohne Abo', u: 'https://stebe242.github.io/handwerkerpilot-app/website/', ic: '🛠️', c1: '#f5a524', c2: '#0f5c6b' }
    ]],
    ['Shops', [
      { n: 'Redbubble', s: 'Poster, Sticker, Shirts & Tassen', u: 'https://www.redbubble.com/de/people/PeterKaul/shop', ic: '🛍️', c1: '#ff2d55', c2: '#8a0a2b' },
      { n: 'Spreadshop', s: 'T-Shirts, Hoodies & Poster', u: 'https://peter-kaul.myspreadshop.de/', ic: '👕', c1: '#14c8b8', c2: '#1f3a8a' }
    ]],
    ['Social', [
      { n: 'Instagram', s: 'Neue Motive zuerst sehen', u: 'https://instagram.com/kaulpeter', ic: '📷', c1: '#f77737', c2: '#833ab4' },
      { n: 'YouTube', s: 'Kaul-Digital auf YouTube', u: 'https://www.youtube.com/@kaul-digital', ic: '▶', c1: '#ff3b30', c2: '#5a0a12' },
      { n: 'Webseite', s: 'kaul-digital.com', u: WEB + '/', ic: '🌐', c1: '#7c6bff', c2: '#1d2a6e' }
    ]]
  ];

  var WEG = [
    ['Schon immer', 'Maler & Lackierer', 'Mein Beruf und mein Fundament: Farbe, Flächen und saubere Handarbeit.'],
    ['Seit über 20 Jahren', 'Fotografie', 'Die Kamera ist immer dabei – Tiere in Aktion, Menschen, Feste und Momente in Schwarzweiß.'],
    ['Seit 10 Jahren', 'Photoshop – mit voller Hingabe', 'Bildbearbeitung wird zur Leidenschaft: Licht, Farbe und Stimmung bis ins letzte Detail.'],
    ['Seit 2 Jahren', 'Künstliche Intelligenz', 'KI eröffnet mir komplett neue Möglichkeiten – für Bilder, Designs und eigene Projekte.'],
    ['2026', 'Neustart & 347 Designs', 'Neue Energie, klarer Fokus auf die Fotografie – und aus vielen Ideen sind 347 Designs geworden.'],
    ['Dezember 2026', 'Neuer Look & eigene App', 'Kaul Digital im neuen Design, frische Tiergalerie – und jetzt auch als App.']
  ];

  /* ---------- Helfer ---------- */
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var view = $('#view'), top = $('#top'), titelEl = $('#titel'), zurueck = $('#zurueck');
  var toastT;
  function say(t) { var el = $('#toast'); el.textContent = t; el.classList.add('an'); clearTimeout(toastT); toastT = setTimeout(function () { el.classList.remove('an'); }, 2600); }
  function blitz() { if (RM) return; var b = $('#blitz'); b.classList.remove('an'); void b.offsetWidth; b.classList.add('an'); }
  function ext(u) { return ' href="' + esc(u) + '" target="_blank" rel="noopener"'; }
  function karte(l) {
    return '<a class="karte"' + ext(l.u) + ' style="--c1:' + l.c1 + ';--c2:' + l.c2 + '"><span class="ic" aria-hidden="true">' + l.ic + '</span><div><strong>' + esc(l.n) + '</strong><small>' + esc(l.s) + '</small></div><span class="pf" aria-hidden="true">&#8599;</span></a>';
  }
  var aufraeumen = [];
  function weg() { aufraeumen.forEach(function (f) { try { f(); } catch (e) {} }); aufraeumen = []; }

  /* ---------- Galerie-Daten (live mit Zwischenspeicher) ---------- */
  // galerien.json wird jede Nacht frisch von kaul-digital.com geholt (GitHub Action)
  var alle = null;
  function ladeAlle() {
    if (!alle) alle = fetch('galerien.json', { cache: 'no-cache' })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .catch(function () { alle = null; return null; });
    return alle;
  }
  function ladeGalerie(id) {
    return ladeAlle().then(function (d) {
      var b = d && d.galerien && d.galerien[id];
      if (b && b.length) return { bilder: b, live: true };
      return { bilder: RES[id] || [], live: false };
    });
  }

  /* ---------- Installieren ---------- */
  var installEvent = null;
  var istApp = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  var istIOS = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); installEvent = e; var b = $('#install'); if (b) b.hidden = false; });
  addEventListener('appinstalled', function () { installEvent = null; var b = $('#install'); if (b) b.hidden = true; say('🎉 Installiert! Du findest Kaul Digital jetzt auf deinem Homescreen.'); });
  function installBox() {
    if (istApp || localStorage.getItem('kd-install-weg')) return '';
    var sichtbar = installEvent || istIOS;
    var txt = istIOS && !installEvent ? 'Tippe auf <b>Teilen</b> &#8679; und dann <b>„Zum Home-Bildschirm“</b>.' : 'Kaul Digital als App auf deinem Gerät – mit Offline-Galerie.';
    return '<section class="sec" style="padding:24px 0 0"><div class="install" id="install"' + (sichtbar ? '' : ' hidden') + '><img src="icons/icon-192.png" alt=""><div><strong>App installieren</strong><small>' + txt + '</small></div>' +
      (installEvent || !istIOS ? '<button class="btn btn-p" type="button" data-install>Installieren</button>' : '') +
      '<button class="install-x" type="button" aria-label="Hinweis ausblenden" data-install-x>&times;</button></div></section>';
  }
  document.addEventListener('click', function (e) {
    if (e.target.closest('[data-install]') && installEvent) {
      installEvent.prompt();
      installEvent.userChoice.then(function () { installEvent = null; var b = $('#install'); if (b) b.hidden = true; });
    }
    if (e.target.closest('[data-install-x]')) { localStorage.setItem('kd-install-weg', '1'); var b = $('#install'); if (b) b.closest('section').remove(); }
  });

  /* ---------- Ansichten ---------- */
  function welten() {
    return '<div class="welten">' + GALERIEN.map(function (g) {
      return '<a class="welt' + (g.sw ? ' sw' : '') + '" href="#/galerie/' + g.id + '"><img src="' + bild(g.cover, 600) + '" alt="" loading="lazy"><span class="anz" data-anz="' + g.id + '">GALERIE</span><strong>' + esc(g.name) + '</strong><small>' + esc(g.sub) + ' &rarr;</small></a>';
    }).join('') + '</div>';
  }
  function zahlenNachladen() {
    GALERIEN.forEach(function (g) {
      ladeGalerie(g.id).then(function (d) { $$('[data-anz="' + g.id + '"]').forEach(function (el) { if (d.bilder.length) el.textContent = d.bilder.length + ' FOTOS'; }); });
    });
  }

  function start() {
    view.innerHTML =
      '<section class="hero" id="hero">' + HERO.map(function (h, i) { return '<div class="hero-slide' + (i ? '' : ' an') + '" style="background-image:url(\'' + bild(h[0], 1400) + '\')"></div>'; }).join('') +
      '<div class="sucher" aria-hidden="true"><i></i><i></i><i></i><i></i><span><b>&#9679;</b> REC · ISO 200 · 1/1000</span></div>' +
      '<div class="hero-in"><p class="kicker">Peter Kaul · Düren · NRW</p><h1>Fotografie der<br>besonderen <em class="g">ART</em></h1>' +
      '<p class="lead">Tiere in Aktion, Menschen mit Charakter, Momente, die bleiben – und Licht &amp; Schatten in Schwarzweiß.</p>' +
      '<div class="btns"><a class="btn btn-p" href="#/galerien">Galerien ansehen</a><a class="btn btn-g" href="#/kontakt">Kontakt</a></div>' +
      '<p class="hero-titel" id="hero-titel">' + esc(HERO[0][1]) + '</p><p class="tipp">Tipp: Tippe aufs Bild zum Auslösen 📸</p></div></section>' +
      installBox() +
      '<section class="sec"><div class="wrap"><p class="kicker">Bildwelten</p><h2 class="h2">Was ich <em class="g">fotografiere</em></h2>' + welten() + '</div></section>' +
      '<section class="sec" style="padding-top:0"><div class="wrap"><div class="kontakt-box"><p class="kicker">Gefällt dir, was du siehst?</p><h2 class="h2">Lass uns zusammen etwas Besonderes schaffen.</h2>' +
      '<p>Fragen zu Shootings, Bildbearbeitung oder einem Design? Schreib mir einfach.</p><div class="btns" style="justify-content:center"><a class="btn btn-p" href="#/kontakt">Kontakt aufnehmen</a></div></div>' +
      fuss() + '</div></section>';
    view.classList.add('ohne-kopf');
    zahlenNachladen();
    // Diashow im Titelbild + Klick = Ausloesen
    var slides = $$('.hero-slide'), i = 0, tEl = $('#hero-titel');
    function weiter() { slides[i].classList.remove('an'); i = (i + 1) % slides.length; slides[i].classList.add('an'); tEl.textContent = HERO[i][1]; }
    var iv = RM ? 0 : setInterval(weiter, 5500);
    $('#hero').addEventListener('click', function (e) {
      if (e.target.closest('a,button')) return;
      blitz(); weiter(); clearInterval(iv); if (!RM) iv = setInterval(weiter, 5500);
    });
    // Kopfleiste ueber dem Titelbild durchsichtig
    function scroll() { top.classList.toggle('klar', scrollY < 40); }
    scroll(); addEventListener('scroll', scroll, { passive: true });
    aufraeumen.push(function () { clearInterval(iv); removeEventListener('scroll', scroll); top.classList.remove('klar'); });
  }

  function galerienSeite() {
    view.innerHTML = '<section class="sec"><div class="wrap"><p class="kicker">Galerien</p><h1 class="h2">Alle <em class="g">Bildwelten</em></h1>' +
      '<p>Wähle eine Galerie. Neue Fotos erscheinen hier automatisch, sobald sie auf der Webseite sind.</p>' + welten() + '</div></section>';
    zahlenNachladen();
  }

  function galerie(id) {
    var g = GALERIEN.filter(function (x) { return x.id === id; })[0];
    if (!g) return nichtGefunden();
    titelEl.textContent = g.name;
    view.innerHTML = '<div class="' + (g.sw ? 'sw' : '') + '"><div class="wrap g-kopf"><p class="kicker">Galerie · <b id="anz">…</b> Aufnahmen</p><h1>' + g.titel + '</h1><p>' + esc(g.lead) + '</p></div>' +
      '<div class="leiste"><div class="leiste-in"><span class="leiste-t"><b id="anz2">…</b> Fotos</span>' +
      '<button class="tool" type="button" id="dicht">&#9638; Kompakt</button><button class="tool" type="button" id="mix">&#127922;</button><button class="tool tool-p" type="button" id="show">&#9654; Diashow</button></div></div>' +
      '<div class="wrap"><div class="mason" id="mason"><p class="lade">Fotos werden geladen …</p></div><p class="hinweis" id="quelle"></p></div></div>';
    var mason = $('#mason'), liste = [];
    ladeGalerie(id).then(function (d) {
      if (!document.body.contains(mason)) return;
      liste = d.bilder.slice();
      $('#anz').textContent = $('#anz2').textContent = liste.length;
      $('#quelle').textContent = d.live ? '' : (navigator.onLine ? 'Hinweis: Die Webseite war gerade nicht erreichbar – du siehst eine gespeicherte Auswahl.' : 'Offline – du siehst die zuletzt gespeicherten Fotos.');
      if (!liste.length) { mason.innerHTML = '<p class="leer">Hier entstehen gerade neue Bilder – schau bald wieder vorbei!</p>'; return; }
      zeichnen();
    });
    var io = ('IntersectionObserver' in window && !RM) ? new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        if (!en.isIntersecting) return; var t = en.target, im = t.firstChild; io.unobserve(t);
        function los() { setTimeout(function () { t.classList.add('ent'); }, 60 + Math.random() * 300); }
        if (im.complete) los(); else { im.addEventListener('load', los); im.addEventListener('error', los); }
      });
    }, { rootMargin: '0px 0px -40px 0px' }) : null;
    aufraeumen.push(function () { if (io) io.disconnect(); });
    function zeichnen() {
      mason.innerHTML = '';
      liste.forEach(function (b, n) {
        var k = document.createElement('button'); k.type = 'button'; k.className = 'kachel'; k.style.aspectRatio = b.w + ' / ' + b.h;
        k.setAttribute('aria-label', g.name + ' – Bild ' + (n + 1) + ' vergrößern'); k._n = n;
        k.innerHTML = '<img loading="lazy" decoding="async" alt="' + esc(g.name) + ' – Bild ' + (n + 1) + '" src="' + bild(b.p, 600) + '">';
        k.firstChild.addEventListener('error', function () { k.remove(); });
        mason.appendChild(k); if (io) io.observe(k); else k.classList.add('ent');
      });
    }
    function items() { return $$('.kachel', mason).map(function (k) { return { s: bild(liste[k._n].p, 1800), c: g.name, id: g.id }; }); }
    mason.addEventListener('click', function (e) { var k = e.target.closest('.kachel'); if (!k) return; var all = $$('.kachel', mason); LB.auf(items(), all.indexOf(k)); });
    $('#show').addEventListener('click', function () { if (liste.length) LB.auf(items(), 0, true); });
    $('#dicht').addEventListener('click', function () { var an = mason.classList.toggle('dicht'); this.classList.toggle('an', an); this.innerHTML = an ? '&#9638; Groß' : '&#9638; Kompakt'; });
    $('#mix').addEventListener('click', function () {
      mason.classList.add('mischen');
      setTimeout(function () {
        var a = $$('.kachel', mason); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; }
        a.forEach(function (k) { mason.appendChild(k); }); mason.classList.remove('mischen');
      }, RM ? 0 : 300);
      say('🎲 Neu gemischt – entdecke die Galerie mal anders.');
    });
  }

  function kontakt() {
    view.innerHTML = '<section class="sec"><div class="wrap"><div class="kontakt-box"><p class="kicker">Kontakt</p><h1>Schreib mir <em class="g">einfach.</em></h1>' +
      '<p>Shooting-Anfrage, Bildbearbeitung oder eine Idee für ein Design? Ich freue mich auf deine Nachricht.</p>' +
      '<a class="mail" href="mailto:' + MAIL + '">' + MAIL + '</a>' +
      '<div class="btns" style="justify-content:center"><a class="btn btn-p" href="mailto:' + MAIL + '?subject=' + encodeURIComponent('Anfrage über die Kaul-Digital-App') + '">&#9993; E-Mail schreiben</a>' +
      '<button class="btn btn-g" type="button" id="kopie">Adresse kopieren</button></div></div>' +
      '<p class="gruppe">Weitere Wege</p>' +
      karte({ n: 'Kontaktformular', s: 'Direkt auf meiner Webseite', u: WEB + '/kontakt/', ic: '📝', c1: '#ff6b8b', c2: '#5b1d6e' }) +
      karte({ n: 'Instagram', s: '@kaulpeter', u: 'https://instagram.com/kaulpeter', ic: '📷', c1: '#f77737', c2: '#833ab4' }) +
      '<p class="gruppe">Weitersagen</p><button class="btn btn-g btn-block" type="button" id="teilen">&#8679; App mit Freunden teilen</button>' +
      fuss() + '</div></section>';
    $('#kopie').addEventListener('click', function () {
      (navigator.clipboard ? navigator.clipboard.writeText(MAIL) : Promise.reject()).then(function () { say('📋 E-Mail-Adresse kopiert!'); }, function () { say(MAIL); });
    });
    $('#teilen').addEventListener('click', function () { teilen('Kaul Digital – Fotografie der besonderen ART', BASIS); });
  }

  function mehr() {
    view.innerHTML = '<section class="sec"><div class="wrap"><p class="kicker">Mehr</p><h1 class="h2">Alles von <em class="g">Kaul Digital</em></h1>' +
      '<a class="karte" href="#/ueber-mich" style="--c1:#ff6b8b;--c2:#5b1d6e"><span class="ic" style="font:italic 20px/1 var(--serif)">PK</span><div><strong>Über mich</strong><small>Vom Pinsel zur KI – mein Weg</small></div><span class="pf">&rsaquo;</span></a>' +
      LINKS.map(function (gr) { return '<p class="gruppe">' + gr[0] + '</p>' + gr[1].map(karte).join(''); }).join('') +
      '<p class="gruppe">App</p>' +
      '<button class="karte" type="button" id="leeren" style="width:100%;text-align:left;cursor:pointer;color:inherit;font:inherit" ><span class="ic" style="--c1:#3a3a48;--c2:#1b1b22">&#8635;</span><div><strong>Fotos neu laden</strong><small>Gespeicherte Bilder löschen und frisch holen</small></div></button>' +
      fuss() + '</div></section>';
    $('#leeren').addEventListener('click', function () {
      alle = null;
      var p = window.caches ? caches.keys().then(function (k) { return Promise.all(k.filter(function (n) { return /bilder|api/.test(n); }).map(function (n) { return caches.delete(n); })); }) : Promise.resolve();
      p.then(function () { say('✨ Erledigt – die Fotos werden frisch geladen.'); });
    });
  }

  function ueber() {
    titelEl.textContent = 'Über mich';
    view.innerHTML = '<section class="sec"><div class="wrap"><div class="ich"><span class="ich-mono">PK</span><div><p class="kicker">Über mich</p><h1>Hi, ich bin <em class="g">Peter.</em></h1></div></div>' +
      '<p>Von Beruf Maler und Lackierer aus Düren in NRW. Seit über 20 Jahren fotografiere ich, seit zehn Jahren lebe ich mich in Photoshop aus, und seit zwei Jahren eröffnet mir KI ganz neue Möglichkeiten. Kurz gesagt: Ich mache Ideen sichtbar.</p>' +
      '<p class="gruppe">Mein Weg</p><ol class="weg">' + WEG.map(function (w) { return '<li><small>' + esc(w[0]) + '</small><h3>' + esc(w[1]) + '</h3><p>' + esc(w[2]) + '</p></li>'; }).join('') + '</ol>' +
      '<div class="btns"><a class="btn btn-p" href="#/kontakt">Schreib mir</a><a class="btn btn-g"' + ext(WEB + '/über-mich/') + '>Mehr auf der Webseite</a></div>' + fuss() + '</div></section>';
  }

  function nichtGefunden() { view.innerHTML = '<section class="sec"><div class="wrap"><h1 class="h2">Hoppla.</h1><p>Diese Seite gibt es nicht.</p><a class="btn btn-p" href="#/">Zur Startseite</a></div></section>'; }

  function fuss() {
    return '<p class="fuss">Alle Fotos &copy; Peter Kaul · <a' + ext(WEB + '/about/') + '>Impressum</a> · <a' + ext(WEB + '/j/privacy') + '>Datenschutz</a><br>App-Version ' + VERSION + ' · Psst: tippe mal „cheese“ 📸</p>';
  }

  function teilen(titel, url) {
    if (navigator.share) navigator.share({ title: titel, url: url }).catch(function () {});
    else if (navigator.clipboard) navigator.clipboard.writeText(url).then(function () { say('🔗 Link kopiert!'); });
    else say(url);
  }

  /* ---------- Router ---------- */
  var ROUTEN = { '': start, 'galerien': galerienSeite, 'kontakt': kontakt, 'mehr': mehr, 'ueber-mich': ueber };
  var TAB = { '': 'start', 'galerien': 'galerien', 'galerie': 'galerien', 'kontakt': 'kontakt', 'mehr': 'mehr', 'ueber-mich': 'mehr' };
  var tiefe = 0;
  function route() {
    weg(); LB.zu(true);
    var teile = location.hash.replace(/^#\/?/, '').split('/'), r = decodeURIComponent(teile[0] || '');
    view.classList.remove('ohne-kopf'); titelEl.textContent = '';
    zurueck.hidden = !(r === 'galerie' || r === 'ueber-mich');
    $$('.tabs a').forEach(function (a) { var an = a.getAttribute('data-tab') === TAB[r]; a.classList.toggle('an', an); if (an) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    if (r === 'galerie') galerie(teile[1]); else (ROUTEN[r] || nichtGefunden)();
    view.classList.remove('view-in'); void view.offsetWidth; view.classList.add('view-in');
    scrollTo(0, 0);
  }
  addEventListener('hashchange', function () { tiefe++; route(); });
  zurueck.addEventListener('click', function () {
    if (tiefe > 0) history.back();
    else location.hash = location.hash.indexOf('galerie/') >= 0 ? '#/galerien' : '#/mehr';
  });

  /* ---------- Grossansicht mit Wischen ---------- */
  var LB = (function () {
    var el = $('#lb'), img = $('#lb-img'), zahl = $('#lb-zahl'), it = [], pos = 0, play = null, offen = false;
    function zeig(n, richtung) {
      pos = (n + it.length) % it.length;
      img.classList.add('weg');
      var neu = new Image(); neu.src = it[pos].s;
      var fertig = function () { img.src = it[pos].s; img.alt = it[pos].c + ' – Bild ' + (pos + 1); img.style.transform = ''; img.classList.remove('weg'); };
      if (neu.complete) fertig(); else { neu.onload = neu.onerror = fertig; }
      zahl.textContent = ('0' + (pos + 1)).slice(-2) + ' / ' + it.length + ' · ' + it[pos].c.toUpperCase();
      // naechstes Bild vorladen
      if (it.length > 1) { var v = new Image(); v.src = it[(pos + (richtung || 1) + it.length) % it.length].s; }
      if (play) { el.classList.remove('spielt'); void el.offsetWidth; el.classList.add('spielt'); }
    }
    function stopp() { clearInterval(play); play = null; el.classList.remove('spielt'); $('#lb-play').innerHTML = '&#9654;'; $('#lb-play').setAttribute('aria-label', 'Diashow starten'); }
    function start() { stopp(); play = setInterval(function () { zeig(pos + 1); }, 4000); $('#lb-play').innerHTML = '&#10074;&#10074;'; $('#lb-play').setAttribute('aria-label', 'Diashow pausieren'); el.classList.add('spielt'); }
    function auf(items, n, p) {
      it = items; if (!it.length) return; offen = true; el.hidden = false; requestAnimationFrame(function () { el.classList.add('auf'); });
      document.body.style.overflow = 'hidden'; zeig(n || 0); if (p) start(); $('#lb-x').focus();
      history.pushState({ lb: 1 }, '');
    }
    function zu(still) {
      if (!offen) return; offen = false; stopp(); el.classList.remove('auf'); document.body.style.overflow = '';
      setTimeout(function () { if (!offen) el.hidden = true; }, 250);
      if (!still && history.state && history.state.lb) history.back();
    }
    // Zurueck-Taste am Handy schliesst die Grossansicht statt die Seite zu verlassen
    addEventListener('popstate', function () { if (offen) zu(true); });
    $('#lb-x').addEventListener('click', function () { zu(); });
    $('#lb-prev').addEventListener('click', function () { stopp(); zeig(pos - 1, -1); });
    $('#lb-next').addEventListener('click', function () { stopp(); zeig(pos + 1); });
    $('#lb-play').addEventListener('click', function () { play ? stopp() : start(); });
    $('#lb-teilen').addEventListener('click', function () { teilen('Foto von Peter Kaul – ' + it[pos].c, BASIS + '#/galerie/' + it[pos].id); });
    document.addEventListener('keydown', function (e) {
      if (!offen) return;
      if (e.key === 'Escape') zu(); else if (e.key === 'ArrowRight') { stopp(); zeig(pos + 1); } else if (e.key === 'ArrowLeft') { stopp(); zeig(pos - 1, -1); }
      else if (e.key === ' ') { e.preventDefault(); play ? stopp() : start(); }
    });
    var x0 = null, y0 = 0, dx = 0;
    var b = $('#lb-buehne');
    b.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; dx = 0; img.style.transition = 'none'; }, { passive: true });
    b.addEventListener('touchmove', function (e) { if (x0 === null) return; dx = e.touches[0].clientX - x0; var dy = e.touches[0].clientY - y0; img.style.transform = Math.abs(dy) > Math.abs(dx) && dy > 0 ? 'translateY(' + dy + 'px) scale(' + Math.max(.8, 1 - dy / 1200) + ')' : 'translateX(' + dx + 'px)'; }, { passive: true });
    b.addEventListener('touchend', function (e) {
      img.style.transition = ''; var dy = e.changedTouches[0].clientY - y0;
      if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy)) { stopp(); dx < 0 ? zeig(pos + 1) : zeig(pos - 1, -1); }
      else if (dy > 120) zu(); else img.style.transform = '';
      x0 = null;
    });
    b.addEventListener('click', function (e) { if (e.target === b) zu(); });
    return { auf: auf, zu: zu };
  })();

  /* ---------- Easter Egg: "cheese" tippen ---------- */
  var tipp = '';
  document.addEventListener('keydown', function (e) {
    tipp = (tipp + (e.key || '')).slice(-6).toLowerCase();
    if (tipp.slice(-6) === 'cheese') { tipp = ''; blitz(); regen(); say('📸 Cheeeese! Danke fürs Lächeln.'); }
  });
  var tippen = 0, tippT;
  $('.top-logo').addEventListener('click', function () { tippen++; clearTimeout(tippT); tippT = setTimeout(function () { tippen = 0; }, 700); if (tippen >= 5) { tippen = 0; blitz(); regen(); say('📸 Cheeeese! Du hast das Geheimnis gefunden.'); } });
  function regen() {
    if (RM) return;
    for (var i = 0; i < 22; i++) (function (i) {
      var s = document.createElement('span'); s.textContent = '📷'; s.setAttribute('aria-hidden', 'true');
      s.style.cssText = 'position:fixed;top:-50px;left:' + Math.random() * 100 + 'vw;font-size:' + (20 + Math.random() * 22) + 'px;z-index:140;pointer-events:none;transition:transform ' + (2 + Math.random() * 2) + 's linear,opacity .5s;';
      document.body.appendChild(s);
      setTimeout(function () { s.style.transform = 'translateY(' + (innerHeight + 120) + 'px) rotate(' + (Math.random() * 720 - 360) + 'deg)'; }, 30 + i * 70);
      setTimeout(function () { s.remove(); }, 4800);
    })(i);
  }

  /* ---------- Online / Offline ---------- */
  addEventListener('offline', function () { say('📴 Offline – gespeicherte Fotos bleiben verfügbar.'); });
  addEventListener('online', function () { alle = null; say('📶 Wieder online.'); });

  /* ---------- Service Worker (Offline & Installierbarkeit) ---------- */
  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').then(function (reg) {
        reg.addEventListener('updatefound', function () {
          var w = reg.installing; if (!w) return;
          w.addEventListener('statechange', function () { if (w.state === 'installed' && navigator.serviceWorker.controller) say('✨ Neue Version geladen – beim nächsten Start aktiv.'); });
        });
      }).catch(function () {});
    });
  }

  route();
})();
