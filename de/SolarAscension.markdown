---
layout: project
ref: SolarAscension
project: SolarAscension
---
Solar Ascension ist ein 3D-City-Builder im Weltraum, entwickelt mit Unity von einem Team aus 14 Personen in acht Wochen.
Ich habe an der Pfadfindung, der Drohnenbewegung, dem Wirtschaftssystem und dem Bausystem gearbeitet.
Mit der Pfadfindung navigieren Drohnen zu Zielen, die mindestens 1000 Knoten entfernt sind.

### Pfadfindung im 3D-Raum

Ein 3D-Pathfinding-System unter Verwendung des A\*-Algorithmus implementiert.
Das System besitzt Kollisionsvermeidung, adaptive Geschwindigkeitsanpassung basierend auf der Anzahl der Gebäude
in der Umgebung sowie eine Deadlock-Auflösung durch automatisierte Selbstzerstörung.

### Wirtschaftssystem

Ein ressourcenbasiertes Wirtschaftssystem entworfen und entwickelt, das Ressourcen dynamisch über miteinander
verbundene Systeme hinweg verwaltet und verteilt. Scriptable Objects für Gebäude-Definitionen genutzt, um
modulare Erweiterbarkeit und effiziente, datengetriebene Workflows zu ermöglichen. Das System unterstützt
mehrere Gebäude-Archetypen wie Produktion, Logistik, Lager und Wohnen.

### Drohnenbewegung

Ein knotenbasiertes Warteschlangensystem entwickelt, um die Drohnenbewegung im 3D-Raum zu koordinieren.
Drohnen reihen sich dynamisch an Knoten ein, warten, bis diese verfügbar sind, und bewegen sich anschließend
zum nächsten Ziel weiter, was eine kollisionsfreie Navigation ohne physikbasierte Simulation ermöglicht. Das
System passt die Bewegungsgeschwindigkeit an den räumlichen Kontext an (langsamer in dicht bebauten Bereichen,
schneller in offenem Raum) und integriert ereignisgesteuerte Logik, um einen effizienten Verkehrsfluss
sicherzustellen und Deadlocks in Echtzeit zu verhindern.

### Modulares Bausystem

Eine skalierbare Architektur für Gebäude mithilfe von Scriptable Objects implementiert,
die Erweiterbarkeit ohne Änderungen am Code ermöglicht. Jeder Gebäudetyp integriert
sich nahtlos in das Wirtschafts- und Pathfinding-System und ermöglicht Modularität und
Wartungsfreundlichkeit.
