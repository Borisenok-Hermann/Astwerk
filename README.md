<img src="icons/icon-512.png" width="110" alt="Astwerk-Icon">

# Astwerk

Stammbaum-App fürs iPhone und den Browser: kostenlos, ohne Werbung, ohne Konto.

- Glasdesign mit Morgenhimmel im Hellmodus und Abendhimmel im Dunkelmodus
- Baum mit Fotos zum Schieben und Zoomen, bis zu vier Generationen hoch und runter
- Verwandtschaft wird automatisch benannt (Großonkel, Cousine 2. Grades …)
- Fotos groß ansehen und zoomen, Ausschnitt fürs runde Bild frei wählbar
- Geburts- und Todestage im Überblick
- Sucht auf Wunsch im Hintergrund in der [Offenen Liste](https://ru.openlist.wiki/); Treffer erscheinen als Zahl an der Person
- Anfrage ans Archiv auf Russisch, Links zu Archiven in Kasachstan und Deutschland
- Ortsvorschläge beim Tippen (Open-Meteo, Ortsdaten von [GeoNames](https://www.geonames.org/), CC BY 4.0); verschickt wird nur der getippte Ort
- GEDCOM lesen und schreiben, vollständige Sicherung mit Fotos
- Läuft nach dem ersten Öffnen auch offline

## Daten

Alle Eingaben bleiben im Browser des jeweiligen Geräts, es gibt keinen eigenen Server.

Wer will, richtet unter **Mehr → Automatisches Backup und Sync** ein eigenes **privates** GitHub-Repo ein. Dann wird jede Änderung dort als Commit gesichert, mehrere Geräte bleiben auf demselben Stand und frühere Stände lassen sich zurückholen. Öffentliche Repos lehnt die App ab. Nötig ist ein Fine-grained Token nur für dieses Repo mit „Contents: Read and write“.

Sicherungen und GEDCOM-Dateien gehören nicht in dieses öffentliche Repo.

## Technik

Eine einzige `index.html` ohne Build-Schritt, dazu Manifest, Service Worker, Icons und die Schrift Inter (SIL Open Font License).

[Kaffee spendieren](https://buymeacoffee.com/borisenok)

Vor jeder Veröffentlichung `VER` in `index.html` ändern: Daran erkennen offene Apps, dass es ein Update gibt.

## Sprachen

Deutsch und Russisch, umschaltbar unter „Mehr“. Deutsche Texte sind die Schlüssel in `RU`; neue Texte immer mit `tr('…')` einbauen und dort übersetzen.

## Rechte

© 2026 Dennis Hermann. Alle Rechte vorbehalten. Siehe [LICENSE](LICENSE). Die Schrift Inter steht unter der SIL Open Font License, die Ortsdaten von GeoNames unter CC BY 4.0.
