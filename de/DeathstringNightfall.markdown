---
layout: project
ref: DeathstringNightfall
project: DeathstringNightfall
---
### Modulares Pfadsystem

Ich habe ein splinebasiertes Pfadsystem für die Gegnerbewegung implementiert. Anstatt
jede mögliche Route vorher manuell festzulegen, habe ich ein Laufzeitsystem entworfen,
das Raum-zu-Raum-Splines zu vollständigen Pfaden kombiniert. Dieser Ansatz reduziert den
manuellen Aufwand, skaliert effizient mit der Levelkomplexität und passt sich dynamisch an
vom Spieler beeinflusste Wegentscheidungen an.

### Projektilsystem

Ein modulares Projektil-Framework entwickelt, das mehrere Projektiltypen und Spezialeffekte unterstützt.
Implementierte Projektile mit Kettenzielerfassung, Verlangsamungseffekten, Schaden-über-Zeit (Burn) und
Flächenschaden. Das System wurde für einfache Erweiterbarkeit ausgelegt und ermöglicht schnelles Prototyping
neuer Mechaniken, während es zugleich ein konsistentes Verhalten über Türme, Spieler und Gegner hinweg sicherstellt.

### Online-Highscore-Liste

Eine Online-Highscore-Liste erstellt, die Leistungsmetriken der Spieler erfasst (Punkte, Kills, Überlebenszeit, Wellenanzahl).
Ein Übermittlungs- und Abrufsystem entwickelt, um Top-Spieler nachzuverfolgen, den Wiederspielwert zu erhöhen und durch
persistente, serverseitige Daten zusätzliche Wettbewerbsmotivation zu schaffen.

### Eingabesystem

Vollständige Gamepad-Unterstützung mithilfe des Enhanced Input Systems von Unreal Engine 5 integriert. Eingabeaktionen so konfiguriert,
dass sowohl Tastatur als auch Gamepad nahtlos unterstützt werden, um Zugänglichkeit, Flexibilität und skalierbares Eingabemanagement
für verschiedene Steuerungsarten sicherzustellen.

### Tag-und-Nacht-Zyklus

Einen vollständig funktionalen Tag-Nacht-Zyklus mit Lichtübergängen und phasenabhängigen Gameplay-Regeln implementiert. Beispielsweise
ist der Zugang zu Türen bei Nacht eingeschränkt, was zusätzliche strategische Tiefe schafft. Das System demonstriert Kompetenz in
Echtzeit-Zustandsverwaltung, ereignisgesteuertem Design und der visuellen Integration ins Gameplay.
