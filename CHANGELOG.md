# Änderungen

## 1.31.0 · 2027.01.02

Schneller laden, besser gefunden werden:

- Header-Video zusätzlich als HEVC-Fassung in gleicher Auflösung. Browser, die das nicht können, bekommen weiterhin das bisherige Video.
- Fotos in kleineren Größen. Handys laden nicht mehr die großen Originale.
- Strukturierte Daten für Google: Firma mit Adresse, Brotkrumen und häufige Fragen. Bewertungssterne bewusst nicht, weil Google eigene Sterne auf der eigenen Seite nicht erlaubt.
- Sitemap enthält jetzt auch die englischen Seiten und die aktuellen Angebote aus onOffice.
- Barrierefreiheit: Rezensionen auf dem Handy per Tastatur scrollbar, bessere Kontraste in Preistabelle und Veedel-Vergleich, Karte richtig ausgezeichnet.
- Genauere Beschreibungen für die Google-Ergebnisse auf Startseite und FAQ.

## 1.30.1 · 2026.12.30

Header-Video schärfer: Bewegungsglättung aus 1.30.0 wieder entfernt, Originalbilder mit höherer Datenrate.

## 1.30.0 · 2026.12.30

- Neues Header-Video mit mehr Köln und Fassaden, auf der Startseite (Quer- und Hochformat) und unter „Über uns“. Bewegung auf 30 Bilder pro Sekunde geglättet, ohne Ton.
- Partner-Laufleiste läuft durch: Pause-Button und Stopp beim Überfahren entfernt. Bei „Bewegung reduzieren“ im Betriebssystem steht sie weiterhin still.

## 1.29.1 · 2026.12.22

Weiterleitung der alten Suchservice-Links auf Vercel repariert.

## 1.29.0 · 2026.12.22

Website auf Eigentümer und Verkäufer ausgerichtet:

- Google-Bewertung aus der oberen Leiste entfernt. Telefon und E-Mail stehen jetzt links, Termin und Sprache rechts.
- Suchservice komplett entfernt (Seite, Menü, Startseite, Kontakt, Sitemap, Englisch). Alte Links leiten zu den Angeboten weiter.
- Menü beginnt mit Verkaufen und Bewerten, Immobilien ist nur noch ein direkter Link. Startseite: „Diskret verkaufen“ statt Suchservice, aktuelle Angebote weiter unten.
- Startseite: Vorher-Nachher-Slider ersetzt „Aus einem Plan wird ein Zuhause“.
- Neu: Button „Vertrag widerrufen“ im Footer jeder Seite, Formular unter /widerruf/ mit „Widerruf bestätigen“ und Eingangsbestätigung per E-Mail (§ 356a BGB). Braucht SMTP-Zugangsdaten in Vercel, siehe README. Bis dahin öffnet das Formular eine fertige E-Mail.

## 1.28.2 · 2026.12.16

Startseite: Ablauf „Vom ersten Termin bis zur Übergabe“ neu als große Zeilen auf SAYAN-Grün mit Termin-Button, statt vier kleiner Spalten auf dunklem Grund. Grüner Marker bricht auf dem Desktop nicht mehr mitten im Satzteil um (Safari).

## 1.28.1 · 2026.12.16

Grüner Marker in den Überschriften, hochzählende Zahlen und gestaffeltes Einblenden sind zurück.

## 1.28.0 · 2026.12.16

Baukasten-Look entfernt, auf Deutsch und Englisch:

- Überschriften als normale Sätze, ohne grünen Marker und ohne Punkt am Ende. Nur der Header der Startseite behält die feine grüne Linie.
- Nummern 01, 02, 03 entfernt. Nur echte Abläufe behalten 1, 2, 3.
- Pfeile aus allen Buttons und Links entfernt, Textlinks sind stattdessen unterstrichen. Galerie-Pfeile bleiben.
- Versalien mit Sperrung, Pillen-Labels, Badge auf dem Porträt, Punkte vor Texten und Häkchen-Kreise entfernt.
- Zahlen zählen nicht mehr hoch, Einblenden ist kürzer und ohne Staffelung.
- Startseite, Leistungen, Kontakt und Preise: Texte umformuliert. Die Texte des Kunden (Leistungen, Über uns, 10 gute Gründe) sind im Wortlaut unverändert.

## 1.27.0 · 2026.12.16

Eyebrows (kleine Versal-Labels mit Strich über den Überschriften) auf allen Seiten entfernt, auch in Mega-Menü, Cookie-Banner und Wertkarte. „Immobilienmakler in Köln“ steht jetzt im Header-Text, das Datum der Richtwerte im Einleitungstext des Preis-Checks. Im Exposé bleiben Kaufen/Mieten, Lage und Reserviert als normale Textzeile.

## 1.26.0 · 2026.11.09

- Neu auf /immobilienpreise-koeln/: interaktive Preiskarte mit allen 86 Kölner Stadtteilen (Wohnung/Haus, Median der amtlichen Richtwerte, Info-Panel mit Trend und Richtwertzonen).
- Neu: Budget-Rechner „Was bekommen Sie für Ihr Geld?“ mit Rangliste aller Lagen nach Quadratmetern.
- Neu: Veedel-Duell zum direkten Vergleich zweier Lagen inklusive Fazit.
- Englische Übersetzungen für alle neuen Texte.
- Geodaten: Stadtteilgrenzen Köln, Offene Daten Köln (dl-de/zero-2-0).

## 1.25.4 · 2026.11.09

Neue Überschriften: Wir kennen jedes Veedel. (Bildstreifen) und Erste Einschätzung in 30 Sekunden. (Preis-Check).

## 1.25.3 · 2026.11.09

Fotografie und Exposé: Fassaden-Video (auf 7 Sekunden gekürzt) statt Foto im Text, startet beim Hineinscrollen.

## 1.25.2 · 2026.11.09

Fotografie und Exposé: Bild im Text ist jetzt eine eigene Aufnahme (Dachgeschoss). Kontaktkarte auf allen Leistungsseiten mit dem neuen Porträt von Candan Sayan.

## 1.25.1 · 2026.11.09

Vorher-Nachher-Slider kompakter: drei nebeneinander auf dem Desktop, zwei auf dem Tablet, einer auf dem Handy. Leistungsseiten: Raster immer vollständig gefüllt, dafür je ein passender zusätzlicher Punkt statt einer gestreckten Karte. Mega-Menü: Spaltenüberschriften als Versal-Label mit grüner Linie.

## 1.25.0 · 2026.11.09

Englische Fassung unter /en/ mit Sprachumschalter DE / EN oben rechts (mobil im Menü). Übersetzt sind Startseite, Über uns, Kontakt, Immobilien, Suchservice, Immobilienpreise und alle Leistungsseiten. Impressum, Datenschutz und Widerruf bleiben deutsch. Neue Texte müssen im Wörterbuch src/i18n/en.json ergänzt werden, sonst erscheinen sie auf Englisch noch deutsch.

## 1.24.4 · 2026.11.09

Korrektorat über alle Seiten: Grammatik, Kommasetzung, Satzbau und einheitliche Schreibweisen (Online-Bewertung, E-Mail, IP-Adresse). Galerie: Bilder vergrößern statt Bilder groß ansehen.

## 1.24.3 · 2026.11.09

Neue Dateinamen für Partnerlogos und Header-Video, damit Browser nicht mehr die alten, zwischengespeicherten Versionen zeigen.

## 1.24.2 · 2026.11.09

Pop-up: Rahmen sitzt direkt auf der Kante, keine Lücke mehr.

## 1.24.1 · 2026.11.09

Pop-up schlummert als dunkler Balken unten rechts und ist immer sichtbar. Ein Klick klappt es auf, Schließen klappt es wieder zum Balken ein.

## 1.24.0 · 2026.11.09

- Pop-up: Schließen pausiert nur für den aktuellen Besuch. Danach bleibt unten rechts ein kleiner Button zum erneuten Öffnen. Erscheint auch direkt nach der Entscheidung im Datenschutz-Banner. Zum Testen: ?popup an die Adresse hängen.
- Mega-Menü kompakt und zentriert, jeder Link mit kurzer Erklärung.
- Leistungsseiten: lange Titel laufen nicht mehr unter das Bild; keine einzelne Karte mehr in der letzten Reihe.
- Blocksatz nur noch für Fließtexte, nicht in Karten und Listen.
- Über uns: Porträt im Werdegang, Bildergalerie und Videoband mit Domblick.

## 1.23.0 · 2026.11.09

- Neue Navigation nach Absicht: Immobilien, Verkaufen, Bewerten als Menüs; Preise Köln, Über uns und Kontakt als direkte Links. Alle Menübilder im gleichen Format.
- Datenschutz-Banner mit echter Auswahl: Alle akzeptieren, Nur notwendige, Einstellungen. BOTTIMMO wird erst nach Zustimmung geladen, sonst mit Button zum Laden. Änderbar über Datenschutzeinstellungen im Footer.
- Videos: Standbild liegt sofort sichtbar unter dem Video, kein schwarzer Moment mehr. Jedes Videoband verlinkt auf die passende Unterseite.
- FAQ klappt weich auf und zu.
- Pop-up: erscheint nach 20 Sekunden und 30 Prozent Scrollen, nie gleichzeitig mit dem Datenschutz-Banner, nach dem Schließen 24 Stunden Pause statt 30 Tage.

## 1.22.2 · 2026.11.09

Header: Wir kümmern uns. Seit 1998 an Ihrer Seite. Videoband: Aus einem Plan wird ein Zuhause.

## 1.22.1 · 2026.11.09

Inhabergeführt erscheint nur noch auf der Seite Über uns. Überall sonst stehen Seit 1998 in Köln oder Über 500 Verkäufe.

## 1.22.0 · 2026.11.09

- Header: Gut beraten verkaufen. Seit 1998 an Ihrer Seite. Kürzerer Einleitungstext.
- Die drei Videos stehen jetzt einzeln als dunkle Bänder über die Startseite verteilt: nach den Leistungen, nach den Angeboten und nach der diskreten Vermarktung.
- Neue Fotos von Candan Sayan in Werdegang und diskreter Vermarktung.

## 1.21.1 · 2026.11.09

Neue Header-Überschrift auf der Startseite: Ihr Makler in Köln. Seit 1998 an Ihrer Seite.

## 1.21.0 · 2026.11.09

- Neuer Startseitenbereich mit drei Videos: Grundriss und Raumgefühl, Lage und Umgebung, Architektur im Detail. Die Videos laufen nur, solange sie sichtbar sind.
- Fotografie und Exposé: drei Vorher-Nachher-Vergleiche mit Schieberegler (Maus, Finger und Tastatur).
- Partnerleiste mit neuen Logos: ImmoScout24, immowelt, onOffice, McGrundriss und BVFI. Alte Logos entfernt.
- Alle Jahresangaben einheitlich auf seit 1998, 28 Jahre Erfahrung.
- Formulierungen entfernt, die als Seitenhieb gegen andere Makler gelesen werden konnten. Candan Sayan wird stattdessen persönlich hervorgehoben.
- Fließtexte seitenweit im Blocksatz mit Silbentrennung.

## 1.20.1 · 2026.11.09

Header-Video deutlich schärfer: höhere Bitrate, volle 1080p-Auflösung, auf Smartphones ein nativer Hochformat-Ausschnitt statt hochskaliertem 720p. Das Video wird im Hero nicht mehr zusätzlich vergrößert.

## 1.20.0 · 2026.11.09

Header-Video auf der Startseite: Blick über Köln mit Dom, stumm und in Schleife. Mobil lädt eine leichtere 720p-Fassung, bis zum Start steht ein Standbild. Bei aktivierter Einstellung „Bewegung reduzieren“ bleibt das Standbild stehen.

## 1.19.1 · 2026.10.27

Neue persönliche Überschrift auf der Startseite. Direkter Zugang zu allen Leistungen bleibt zusätzlich in der Hauptnavigation erhalten.

## 1.19.0 · 2026.10.27

Alle 19 Leistungsseiten erhalten ein großes thematisch passendes Bild direkt am Einstieg und bebilderte Verweise zu weiteren Leistungen. Alle Leistungen ist oben in jedem Mega Menü und an erster Stelle im mobilen Menü erreichbar. Dekorative Pfeile wurden aus Links und Karten entfernt.

## 1.18.1 – 2026-10-27

Wir sprechen Besucher in den redaktionellen Texten konsequent als Team an. Persönliche Namensnennungen wurden aus Marketingtexten und Bildbeschreibungen entfernt. Formulierungen mit Bindezeichen und Gedankenstrichen wurden ausgeschrieben.

## 1.18 – 2026-10-27

- Großes Desktop-Mega-Menü mit breiter Fläche, großen Icon-Links, klaren Spalten, Bildkachel und schließbarem Hintergrund.
- Großflächigen Hero mit dem bisherigen Titelbild, abgerundeten Ecken und Text auf dem Bild wiederhergestellt.
- Partnerlogos wieder in Originalfarben, ohne sichtbare schwarze oder weiße Hintergrundkästen und ohne Zellrahmen.
- Aktionsbuttons wieder pillenförmig; dekorative Pfeile aus Buttons und der Bewertungsauswahl entfernt.
- Bewertungs-Hauptbutton und Erfahrungsnachweis seit 1999 bleiben im Hero.

## 1.17 – 2026-10-27

- Warmer Offwhite-Grundton (#F6F3EB), ruhigere Satzschreibung und Schriftgewichte, weniger Pillen-Labels und weichere Kontraste. Hero als klarer Text-/Bild-Einstieg mit unverändertem Titelmotiv.

- Kompakteres Layout über Startseite, Leistungen, Exposés, Kontakt und Bewertungsformular: kleinere Abschnittsabstände, breitere Inhaltsflächen und deutlich kürzerer Footer.
- Hero mit Bewertungs-Hauptbutton, Positionierung für Immobilienverkauf in Köln und sichtbar einschiebendem Erfahrungsnachweis „Seit 1999“.
- Zwei Bewertungskarten: online oder persönlich vor Ort; auch im automatisch von rechts unten erscheinenden Pop-up.
- Eigener Startseitenbereich für professionelle Immobilienfotografie und direkte Einstiege in Verkauf, Vermietung, Bewertung und Fotografie.
- Direkter Navigationslink zu allen Leistungen, Icons für die Leistungsübersicht und Unterseiten, verbesserte Tastaturbedienung des mobilen Menüs.
- Laufende Partnerleiste mit sieben Originaldateien der bisherigen SAYAN-Seite; historische ImmoScout24-Auszeichnung als 2016 gekennzeichnet.
- Inhalte bleiben auch ohne Scroll-Skript sichtbar; auf Mobilgeräten und bei reduzierter Bewegung angepasste Darstellung.

## 1.16 – 2026-10-27

- Eigenständige Positionierung „Persönlich betreut. Sorgfältig vermittelt.“ auf Startseite und im Footer.
- SAYAN-Grün behutsam von #ADCA06 auf das ruhigere #A6BF36 abgestimmt.
- Beratungs-Pop-up gleitet auf der Startseite unmittelbar von rechts unten ein, bei jedem Aufruf und ohne Klick oder Sitzungsmerker; Gespräch und Wertermittlung führen zu bestehenden Angeboten.
- Schließen per Button und Escape; Datenschutzhinweis bleibt oberhalb des Pop-ups sichtbar. Reduzierte Bewegung wird berücksichtigt.
- Jederzeit erneut über „Termin vereinbaren“ oder den direkten Link /#beratung aufrufbar, auch nach vorherigem Schließen.
- Titelbild, redaktionelle Fotos und onOffice-Angebote bleiben erhalten.

## 1.15 – 2026-10-21

- Sechs ausgewählte neue Fotos auf Startseite, Leistungsübersicht, passenden Leistungsunterseiten und Kontaktseite eingebunden.
- Bildauswahl nach Motiv: persönliche Betreuung, Besichtigung, Vermietung, Beratung und Unterlagen.
- WebP-Dateien in zwei Größen mit responsiver Auslieferung, passenden Ausschnitten und verzögertem Laden.
- Das bestehende Titelbild und die Angebotsbilder aus onOffice bleiben erhalten.

## 1.14 – 2026-10-06

- Detailseiten starten direkt mit der großen Galerie links und einer kompakten Übersicht mit Titel, Preis und Kontakt rechts.
- Beschreibung, Ausstattung, Lage und weitere Informationen sind durch klare Abstände getrennt; auf dem Handy erscheint das Objektbild zuerst.

## 1.13 – 2026-10-06

- Die Galerie-Pfeile bleiben beim Durchblättern an festen Positionen, unabhängig von der Länge der Bildbeschriftung.

## 1.12 – 2026-10-06

- Inseratbilder lassen sich auf derselben Seite groß öffnen und durchblättern, auch auf dem Handy.
- Galerie mit Bildzähler, Tastaturbedienung und Rückkehr zum angeklickten Bild beim Schließen.

## 1.9 — 29. September 2026

- Die häufigen Fragen als aufklappbaren Bereich auf die Startseite gesetzt.
- FAQ-Links in Navigation und Footer führen direkt zu diesem Bereich.

## 1.8 — 29. September 2026

- Die bisher lange Leistungsseite in eine kurze Übersicht mit 19 eigenen Unterseiten umgebaut.
- Häufige Fragen auf eine eigene Seite verschoben.
- Navigation, Footer und Startseite mit den neuen Leistungsseiten verknüpft.

## 1.7 — 29. September 2026

- Texte auf Start-, Leistungs- und Kontaktseite an die konkrete Arbeit von SAYAN Immobilien angepasst.
- Leistungen für Verkäufer und Vermieter sowie Fotografie, 360-Grad-Besichtigungen, Home Staging, Bauträger- und Portfoliovertrieb ergänzt.
- Marketingtexte in eine einheitliche Wir-Ansprache gebracht; Name des Inhabers bleibt in den rechtlichen Angaben.
- Beispielobjekte auf der Startseite bis zur onOffice-Anbindung ausdrücklich als Beispiele gekennzeichnet.

## 1.6 — 29. September 2026

- Den FAQ-Bereich auf der Leistungsseite hell gestaltet, damit er sich vom dunklen Abschnitt darüber abhebt.

## 1.5 — 29. September 2026

- Die sechs Kacheln unter „Typische Anlässe“ wieder sichtbar gemacht.

## 1.4 — 29. September 2026

- Den neuen Glaseffekt der Buttons zurückgenommen.
- Schrift auf grünen Buttons und aktiven Filtern wieder dunkel dargestellt.

## 1.3 — 29. September 2026

- Button-Schrift ohne Schatten oder Kontur; Buttons mit dezentem Glaseffekt.
- Kontaktbereich und Slider auf das kräftige SAYAN-Grün umgestellt.
- Texte im dunklen Navigationskasten durchgehend weiß und besser lesbar.

## 1.2 — 29. September 2026

- Grüne Akzente vereinheitlicht und den Ansprechpartner-Bereich als grüne Fläche gestaltet.
- Grüne Buttons mit weißer Schrift versehen.
- Versionsnummer im Footer sichtbar gemacht.

## 1.1 — 29. September 2026

- SAYAN-Grün auf der Website stärker hervorgehoben, besonders bei wichtigen Buttons und ausgewählten Abschnitten.
- Suchservice von der Startseite auf eine eigene Seite verschoben; das Bewertungstool bleibt unverändert.
- Gewünschte Bilder für den Ansprechpartner-Bereich und den Footer eingesetzt.
