# SAYAN Immobilien Köln

Lokale Astro-Testseite nach dem bestätigten SAYAN-Designsystem.

## Entwicklung

```bash
npm install
npm run dev
```

Die lokale Angebotsvorschau läuft unter `http://localhost:4322`.

## Prüfung

Die Objektbilder öffnen sich als Großansicht auf derselben Seite. Vor-/Zurück-Pfeile und die Pfeiltasten wechseln das Bild; Schließen oder Escape führt zurück zum angeklickten Bild. Bei nur einem Bild werden die Navigationspfeile ausgeblendet.

```bash
npm run check
npm test
npm run build
```

## onOffice auf Vercel

Für den Serverbetrieb wurde Astro auf 7.3.5 und der Vercel-Adapter auf 11.0.11 aktualisiert. Die indirekte Routing-Abhängigkeit `path-to-regexp` ist auf die gepatchte 6.3.0 festgelegt. Der vorherige Git-Stand bleibt als Rückweg erhalten; keine CRM-Daten werden verändert.

Die Startseite, Angebotsübersicht und Objektseiten werden serverseitig auf Vercel mit aktuellen onOffice-Daten gerendert. Keine API-Zugangsdaten gelangen in Browser-JavaScript.

Im Vercel-Projekt `sayan-immobilien` müssen die beiden Secrets `ONOFFICE_API_TOKEN` und `ONOFFICE_API_SECRET` für **Production** gesetzt sein. Kein `PUBLIC_`-Präfix verwenden. Preview benötigt separate, bewusst freigegebene Secrets; ohne Zugangsdaten erscheinen dort keine Angebote.

Der Production-Build prüft die echte Verbindung einschließlich Objekt- und Bildabruf, bevor das bisherige Deployment ersetzt wird. Ein Fehler stoppt den Build; die bisherige Website bleibt online. Änderungen der Umgebungsvariablen benötigen ein neues Deployment. Die Prüfung protokolliert nur Angebotsanzahl oder Fehlercode, niemals Zugangsdaten oder Objektdaten.

Veröffentlicht werden ausschließlich aktive, für die eigene Homepage freigegebene Objekte, keine verkauften/vermieteten oder Referenzobjekte. In onOffice unter **Vermarktung → Eigene Internetseite** veröffentlichen. Fotos/Grundrisse brauchen unter **Dateien → Veröffentlichung** die Freigabe **eigene Homepage / API**. Der API-Benutzer benötigt Leserechte für diese Objekte; Schreib- oder Administratorrechte sind nicht erforderlich.

Die Angebotsdaten werden kurz zwischengespeichert; Änderungen sind normalerweise innerhalb von etwa zwei Minuten sichtbar. Leere Bestände und API-Ausfälle haben getrennte Anzeigen; Einzelangebote liefern bei fehlender Freigabe 404 und bei API-Ausfall 503. Angefragt werden nur freigegebene öffentliche Objektfelder, keine Eigentümer-, Interessenten- oder internen Daten.

Kontakt zum Objekt erfolgt vorerst per E-Mail/Telefon. Formulare übertragen keine Daten an onOffice; das ist nicht Teil dieser Anbindung. Das bestehende Bewertungstool bleibt unverändert.

Protokollquellen: [Authentifizierung](https://apidoc.onoffice.de/erste-schritte/), [Objekte](https://apidoc.onoffice.de/actions/datensatz-lesen/objekte/), [Homepage-Bilder](https://apidoc.onoffice.de/actions/informationen-abfragen/auf-homepage-veroeffentlichte-objektbilder/), [Feldkonfiguration](https://apidoc.onoffice.de/actions/informationen-abfragen/feldkonfiguration/).

Die Angebotsvorschau ist bis zur ausdrücklichen Produktionsfreigabe für Suchmaschinen auf `noindex` gesetzt.

## Widerrufsfunktion

`/widerruf/` nimmt Name, Vertrag und E-Mail-Adresse entgegen, schickt den Widerruf an SAYAN und eine Eingangsbestätigung mit Datum und Uhrzeit an den Verbraucher. Dafür in Vercel für **Production** setzen und neu deployen:

| Variable | Inhalt |
| --- | --- |
| `SMTP_HOST` | Postausgangsserver |
| `SMTP_PORT` | optional, Standard 465 |
| `SMTP_USER` | Benutzername des Postfachs |
| `SMTP_PASS` | Passwort des Postfachs |
| `SMTP_FROM` | optional, Absenderadresse, Standard ist `SMTP_USER` |
| `WIDERRUF_EMPFAENGER` | optional, Standard `info@sayan-immo.de` |

Fehlen Host, Benutzer oder Passwort, öffnet das Formular stattdessen eine vorausgefüllte E-Mail. Eine automatische Eingangsbestätigung gibt es dann nicht.

## Redaktionelle Fotos (21. Oktober 2026)

Sechs der 15 bereitgestellten Fotos werden als redaktionelle Bilder verwendet.
Das Titelbild der Startseite bleibt unverändert; aktuelle Objektangebote erhalten weiterhin ausschließlich ihre eigenen onOffice-Bilder.

| Original | WebP-Basisname | Einsatz |
| --- | --- | --- |
| IMG_1334.JPG | sayan-persoenlich | Unternehmensbereich auf der Startseite |
| IMG_1335.JPG | sayan-besichtigung | Verkauf und Besichtigungen |
| IMG_1344.JPG | sayan-vermietung | Vermietung |
| IMG_1342.JPG | sayan-beratung | Bewertung, Marktpreisanalyse und diskrete Vermarktung |
| IMG_1340.JPG | sayan-unterlagen | Unterlagen, Interessentenprüfung, Abwicklung und Finanzierung |
| IMG_1345.JPG | sayan-kontakt | Kontaktseite |

Die Dateien unter `public/images/` sind auf 640 beziehungsweise 1440 Pixel Breite optimiert.
`src/data/editorial-images.ts` bündelt Auswahl, Alternativtexte und Bildpositionen; `EditorialPhoto.astro` setzt Bildgrößen, `srcset`, `sizes` und Lazy Loading.
Die neun übrigen Originale werden nicht in das Repository aufgenommen.

## Meeting-Überarbeitung (27. Oktober 2026)

Version 1.17: Der Hauptbutton im Hero öffnet die Bewertungsauswahl. Online führt zum bestehenden Bewertungsformular, vor Ort zur Terminsektion. Der Erfahrungsnachweis „Seit 1999“ und das Pop-up erscheinen auf der Startseite nach zwei Sekunden. Das Pop-up wird direkt im HTML ausgegeben und hängt nicht von einem Sitzungsmerker, dem Datenschutzhinweis oder einer Scroll-Bibliothek ab.

Leistungen sind direkt über die Navigation und über Icon-Karten erreichbar. Die Startseite enthält einen eigenen Fotografie-Bereich. Abschnittsabstände, Seitenköpfe, Kontaktkarten und Footer wurden kompakter abgestimmt.

Die sieben Partnerbilder in `public/partners/` sind Originaldateien der bisherigen SAYAN-Website (https://www.sayan-immo.de/). Der historische ImmoScout24-Badge bleibt ausdrücklich als Premium Partner 2016 bezeichnet. Die Laufleiste kann pausiert werden und wird bei reduzierter Bewegung als statische Liste ausgegeben.
