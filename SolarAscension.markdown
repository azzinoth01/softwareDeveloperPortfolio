---
layout: project
ref: SolarAscension
project: SolarAscension
---
Solar Ascension is a 3D city builder set in space, built with Unity by a team of 14 in eight weeks.
I worked on the pathfinding, the drone movement, the economy and the building system.
The pathfinding lets drones navigate to positions that are at least 1000 nodes away.

### Pathfinding in 3D space

Implemented a custom 3D pathfinding system using the A* algorithm. The solution incorporates collision avoidance,
adaptive speed scaling based on spatial density, and deadlock resolution logic through automated self-destruction
events. This demonstrates expertise in algorithm design, optimization, and robust fail-safe mechanisms for autonomous
agents.

### Economy system

Designed and developed a resource-driven economy framework that dynamically manages and distributes resources across
interconnected systems. Leveraged scriptable objects for building definitions, enabling modular expansion and streamlined
data-driven workflows. The system supports multiple building archetypes (production, logistics, storage, housing) and
ensures balanced gameplay through centralized distribution logic.

### Drone movement

Developed a node-based queueing system to coordinate drone movement in 3D space. Drones dynamically queue for nodes,
wait until they are available, and then advance to the next target, ensuring collision-free navigation without relying
on physics simulation. The system adapts movement speed based on spatial context (slower in dense areas, faster in
open space) and integrates event-driven logic to maintain efficient traffic flow and prevent deadlocks in real time.

### Modular building system

Implemented a scalable architecture for buildings using scriptable objects, allowing for extensibility without
codebase rewrites. Each building type integrates seamlessly with the economy and pathfinding systems, showcasing
strong system design, modularity, and maintainability.
