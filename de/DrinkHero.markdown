---
layout: project
ref: DrinkHero
project: DrinkHero
---
Drink Hero ist ein Card Battler im Anime-Stil für PC und Android, entwickelt mit Unity von einem Team aus sieben Personen in acht Wochen.
Ich habe die Serverseite umgesetzt: den Server, die Datenbank und die Kommunikation zwischen Spiel und Server.

### Server- und Datenbankverwaltung

Einen Linux-basierten Server mit einer Datenbank-Backend-Struktur bereitgestellt und konfiguriert, um
sowohl Spieldaten als auch Informationen der Spieler zu speichern und zu verwalten. Diese Architektur ermöglichte es,
Spielparameter serverseitig zu aktualisieren, ohne dass Client-Updates erforderlich waren.

### Serveranwendung

Eine serverseitige Anwendung entwickelt, die Client-Anfragen verarbeitet, mit der Datenbank kommuniziert
und die benötigten Spieldaten zurückliefert. Diese Service-Schicht gewährleistete eine zuverlässige und effiziente
Kommunikation zwischen Client und Server.

### Netzwerksystem

Ein Netzwerksystem entworfen und implementiert, das die Kommunikation zwischen Client und Server übernimmt.
Ein schlankes Anfrage-Antwort-Modell für die Übertragung von Spieldaten entwickelt, das eine zuverlässige
Synchronisation von Spieleraktionen und serverseitiger Logik sicherstellt.

### So ist es aufgebaut

- Der Server ist eine C#-Konsolenanwendung auf .NET 6. Er nimmt die Spiel-Clients über TCP-Sockets an und hält die
  Verbindungen mit einem Heartbeat aufrecht.
- Eine Anfrage nennt eine Serverfunktion. Serverfunktionen sind mit einem eigenen Attribut markiert und werden per
  Reflection gefunden, sodass eine neue Funktion ohne Änderung am Dispatch-Code verfügbar ist.
- Eine kleine Mapping-Schicht liest Tabellen-, Spalten- und Primärschlüssel-Attribute aus C#-Klassen und erzeugt die
  SQL-Anweisungen, die Zeilen in der MySQL-Datenbank lesen, einfügen und aktualisieren.
- Client und Server kompilieren dieselben Datenklassen und denselben Protokollcode, sodass beide Seiten immer
  dasselbe Datenformat verwenden.
