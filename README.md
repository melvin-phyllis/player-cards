# Cartes de joueurs FIFA - Projet GoMyCode



## Présentation

Ce dépôt contient une mini-application React réalisée dans le cadre d'un exo GoMyCode. L'objectif etait de générer des cartes react-bootstrap pour plusieurs joueurs FIFA à partir d'un jeu de données statique.

## Structure principale

```

player-cards/

├─ src/

│  ├─ components/

│  │  ├─ Player.jsx       # Composant carte individuel

│  │  └─ PlayerList.jsx   # Grille responsive de cartes

│  ├─ controllers/

│  │  └─ players.js       # Tableau d objets representant les joueurs

│  ├─ css/

│  │  └─ style.css        # Styles additionnels

│  ├─ App.jsx             # Rendu racine

│  └─ main.jsx            # Point d entree Vite + Bootstrap

└─ public/                # Assets statiques Vite

```




## Fonctionnalités clés

– Lecture d'une liste de joueurs depuis `src/controllers/players.js`.

– Déconstruction des propriétés dans `Player.jsx` et affichage d'une carte react-bootstrap pour chaque joueur.

– Mise en page responsive via une grille Bootstrap dans `PlayerList.jsx`.

– Propriété par défaut sur `Player` pour couvrir les cas où une information manquerait.


## Prise en main

1. Installer les dépendances :

   ```bash

   npm install

   ```

2. Lancer le serveur de développement :

   ```bash

   npm run dev

   ```

   Ouvrir ensuite l URL indiquee par Vite (par defaut `http://localhost:5173`).
