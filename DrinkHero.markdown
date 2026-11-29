---
layout: project
ref: DrinkHero
project: DrinkHero
---
Drink Hero is an anime-styled card battler for PC and Android, built with Unity by a team of seven in eight weeks.
I built the server side: the server, its database and the communication between the game and the server.

### Server and database management

Deployed and configured a Linux-based server with a database backend to store and manage both game data and player data.
This architecture allowed game parameters to be updated server-side without requiring client updates.

### Server application

Built a custom server-side application to handle client requests, interface with the database, and return the necessary
game data. This service layer ensured reliable and efficient communication between client and server.

### Networking system

Designed and implemented a custom networking system to handle the communication between client and server.
Built a lightweight request and response model for transmitting game data, enabling reliable synchronization of player
actions and server-side logic.

### How it is built

- The server is a C# console application on .NET 6. It accepts the game clients over TCP sockets and keeps the
  connections alive with a heartbeat.
- A request names a server function. Server functions are marked with a custom attribute and found through reflection,
  so a new function is available without changing the dispatch code.
- A small mapping layer reads table, column and primary key attributes from C# classes and builds the SQL statements
  that read, insert and update rows in the MySQL database.
- Client and server compile the same data classes and protocol code, so both sides always use the same data format.
