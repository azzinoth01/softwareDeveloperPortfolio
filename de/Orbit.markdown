---
layout: project
ref: Orbit
project: Orbit
---
### Skillsystem

Ein modulares Bullet-Skill-System entworfen, bei dem Skills als Prefabs definiert sind, die konfigurierbare
Projektilsequenzen enthalten. Jeder Skill legt fest, welche Bullet-Prefabs, Spawn-Rotationen und Flugbahnen die
Projektile haben. Diese können rotiert und kombiniert werden, um vielfältige Angriffsmuster zu erzeugen.
Das System unterstützt sowohl Spielerwaffen als auch die Skill-Abfolgen von Gegnern und demonstriert hohe
Flexibilität und Wiederverwendbarkeit im Gameplay-Design.

### Gegner-KI

Eine flexible Gegner-KI implementiert, die mehrere Verhaltensmodi unterstützt: knotenbasiertes Pathfinding,
achsenbasierte Bewegung in Richtung des Spielers und Drehen zum Spieler. Pfade werden als Sequenzen von Knoten definiert,
und Gegner können nach Abschluss eines Pfads entweder stoppen oder ihn in einer Schleife wiederholen. Diese modulare
KI-Struktur ermöglicht eine einfache Anpassung von Bewegungsmustern.

### Object Pooling

Bullet-intensives Gameplay durch ein Object-Pooling-System optimiert, um teure Spawn- und
Despawn-Operationen zu minimieren. Inaktive Projektile werden in einem Pool gespeichert, zurückgesetzt und
bei Bedarf wiederverwendet. Neue Projektile werden nur dann instanziiert, wenn der Pool leer ist, und eine
regelmäßige Bereinigung verhindert übermäßige Speichernutzung. Dieses System reduziert die Laufzeitkosten
in einer Bullet-Hell-Umgebung erheblich.

### Raumschiff-Editor

Einen In-Game-Editor entwickelt, der zugleich als Shop dient und es den Spielern ermöglicht,
Waffen zu kaufen und auszurüsten. Ausgerüstete Loadouts werden gespeichert, sodass die Einstellungen
zwischen den Spielsessions erhalten bleiben und nicht erneut im Menü vorgenommen werden müssen.

### Steuerung anpassen

Das neue Input System von Unity integriert, um eine flexible Neubelegung der Steuerung zu ermöglichen.
Spieler können Eingaben für Tastatur und Controller ganz einfach neu definieren, was die Barrierefreiheit
und das Nutzererlebnis verbessert.
