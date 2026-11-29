---
layout: project
ref: Minesweeper
project: Minesweeper
---
Minesweeper für Windows, geschrieben in C++ ohne Game Engine.
Das Spiel zeichnet alles mit einem eigenen kleinen Direct3D-11-Renderer.

### Renderer

Der Renderer kapselt die benötigten Direct3D-11-Objekte in eigenen Klassen: Device, Buffer, Vertex- und Pixel-Shader,
Texturen, Sampler States und Materialien. Ein Sprite-Renderer zeichnet texturierte 2D-Bilder wie die Felder und den
Reset-Button. Die Shader sind in HLSL geschrieben.

### Speicher und GPU-Ressourcen

Ein Smart-Pointer-Template für COM-Objekte zählt Referenzen und gibt die Direct3D-Ressourcen frei, sobald sie nicht
mehr verwendet werden.

### Fenster und Eingabe

Die Anwendung erstellt ihr Fenster mit der Win32-API und betreibt eine eigene Message Loop. Mausklicks werden von
Fensterkoordinaten in Felder umgerechnet.

### Spiellogik

Das Spielfeld hat 10 mal 10 Felder und 10 Minen. Die Minen werden beim ersten Klick verteilt, sodass das erste Feld
nie eine Mine ist. Wird ein Feld ohne benachbarte Minen aufgedeckt, werden auch die umliegenden Felder aufgedeckt.
Ein Rechtsklick setzt oder entfernt eine Flagge, und ein Button setzt das Spiel zurück.
