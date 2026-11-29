---
layout: project
ref: Minesweeper
project: Minesweeper
---
Minesweeper for Windows, written in C++ without a game engine.
The game draws everything with its own small Direct3D 11 renderer.

### Renderer

The renderer wraps the Direct3D 11 objects it needs in its own classes: device, buffers, vertex and pixel shaders,
textures, sampler states and materials. A sprite renderer draws textured 2D images such as the tiles and the reset
button. The shaders are written in HLSL.

### Memory and GPU resources

A smart pointer template for COM objects counts references and releases the Direct3D resources when they are no
longer used.

### Window and input

The application creates its window with the Win32 API and runs its own message loop. Mouse clicks are converted
from window coordinates to tiles.

### Game logic

The field has 10 by 10 tiles and 10 mines. The mines are placed on the first click, so the first tile is never a mine.
Uncovering a tile without neighbouring mines also uncovers the tiles around it. A right click sets or removes a flag,
and a button resets the game.
