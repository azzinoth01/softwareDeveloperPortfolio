---
layout: project
ref: SelfLearningAI
project: SelfLearningAI
---
Ein kleines Projekt, das ich umgesetzt habe, um neuronale Netze zu verstehen. Eine KI lernt, eine kleine Rennstrecke zu fahren.
Sie ist ein Feedforward-Netz, das mit einem genetischen Algorithmus trainiert wird.

### Was die KI weiß

Als Eingabe erhält die KI nur die Abstände zu den Wänden in alle Richtungen. Sie weiß nicht, wie die Strecke aussieht.

### Wie sie lernt

Jede KI erhält eine Punktzahl dafür, wie weit sie auf der Strecke gekommen ist. Die KIs mit den höchsten Punktzahlen
werden mit Mutationen in die nächste Generation übernommen. Das wiederholt sich, bis das Training gestoppt wird.
Gespeichert werden nur KIs, die besser abgeschnitten haben als ihre bisher beste Generation.

### Trainingsaufbau

Die Trainingseinstellungen sind in einem ScriptableObject definiert. Ein Basis-Gehirn kann als Ausgangspunkt
festgelegt werden, aus dem sich alle neu erzeugten KIs entwickeln.
