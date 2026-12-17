# `mon-morceau-morceau.js`

Dans le fichier **`mon-morceau-morceau.js`**, voilà comment j'ai construit le morceau :

- Je crée une **fonction pour chaque type d'instrument** (kick, snare...).
- À l'intérieur de chaque fonction, j'**initialise un tableau** avec une liste d'enchaînements (motifs rythmiques ou mélodiques).
- Ensuite, j'initialise une **variable qui parcourt le tableau et en choisit un au hasard**.
- Puis je **retourne la partition choisie** avec le bon **`s(...)`** (pour les sons/percussions) ou **`note(...).s(...)`** (pour les notes et instruments mélodiques).
- En dehors des fonctions, j'initialise des **variables qui appellent chaque fonction**.
- Enfin, dans le **`stack(...)`**, j'appelle toutes ces variables pour actionner les fonctions et jouer l'ensemble du morceau en même temps.
