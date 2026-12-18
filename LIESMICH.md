# Kaul Digital – Web-App (PWA)

Installierbare App zu kaul-digital.com: Start, 4 Galerien, Kontakt, Über mich, Links.
Läuft im Browser und lässt sich aufs Handy oder den PC installieren. Kein App Store nötig.
Veröffentlicht über **GitHub Pages** (kostenlos).

## Ordner
| Datei | Wofür |
|---|---|
| `public/index.html`, `app.css`, `app.js` | die App selbst |
| `public/sw.js` | Offline-Speicher (Service Worker) |
| `public/manifest.webmanifest`, `public/icons/` | App-Name, Farben, Icons |
| `public/galerien.json` | aktuelle Fotolisten aller Galerien (wird jede Nacht neu geholt) |
| `public/daten.js` | Reserve-Bildlisten, falls galerien.json fehlt |
| `.github/workflows/pages.yml` | veröffentlicht die App und holt jede Nacht die Fotos |
| `werkzeuge/galerien-holen.mjs` | liest die Fotos aus deinen Jimdo-Galerien |
| `server.js` | lokaler Testserver |

## Wie kommen neue Fotos in die App?
Jede Nacht gegen 4 Uhr holt GitHub die Fotolisten von deinen Jimdo-Seiten und veröffentlicht die App neu.
**Neue Fotos lädst du also wie gewohnt in Jimdo hoch** – am nächsten Morgen sind sie in der App.
Sofort aktualisieren: auf GitHub im Repository unter **Actions → App veröffentlichen → Run workflow**.
Galerie-Elemente in Jimdo **nie löschen**.

**Wichtig:** GitHub pausiert nächtliche Abläufe, wenn 60 Tage lang nichts am Repository geändert wurde.
Du bekommst dann eine E-Mail von GitHub – ein Klick auf „Enable workflow“ (oder eine kleine Änderung) reicht.

## Lokal testen
```
node werkzeuge/galerien-holen.mjs
node server.js
```
Dann http://localhost:8790/kaul-digital-app/ im Browser öffnen.

## Nach Änderungen
- In `public/sw.js` die `VERSION` hochzählen, sonst sehen installierte Apps die alte Version.
- In `public/app.js` die `VERSION` (unten in der App angezeigt) gleich mitziehen.
- Neue Icons: `powershell -File werkzeuge/icons-erzeugen.ps1`
- Alle Pfade in der App sind relativ (die App liegt bei GitHub in einem Unterordner).

## Installieren (für Besucher)
- **Android / Chrome / Edge:** In der App auf „Installieren“ tippen (oder Browser-Menü → „App installieren“).
- **iPhone / iPad (Safari):** Teilen ⇧ → „Zum Home-Bildschirm“.
- **Windows-PC:** In Chrome/Edge rechts in der Adressleiste auf das Installieren-Symbol klicken.

## Bekannte Grenzen
- Das Kontaktformular öffnet die Jimdo-Seite im Browser (Jimdo-Formulare lassen sich nicht in eine fremde App einbauen).
- Offline gibt es nur Fotos, die vorher einmal angesehen wurden (max. 250 werden gespeichert).
- Ein bei Netlify angelegtes, leeres Projekt „kaul-digital“ wird nicht mehr gebraucht.
