---
layout: project
ref: SelfLearningAI
project: SelfLearningAI
---
A small project I made in order to understand neural networks. An AI learns to drive a small race track.
It is a feedforward neural network that is trained with a genetic algorithm.

### What the AI knows

The only input the AI gets is the distance to the walls in all directions. It does not know what the track looks like.

### How it learns

Each AI gets a score based on how far it got on the track. The AIs with the highest scores are carried over into the
next generation with mutations. This repeats until the training is stopped. Only AIs that performed better than their
previous best generation are saved.

### Training setup

The training settings are defined in one ScriptableObject. A base brain can be set as the starting point that all
newly created AIs evolve from.
