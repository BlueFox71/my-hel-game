# My Hel Game

Jeu de gestion : tu es le directeur de jeu de **Royaumes d'Ardent**, un MMORPG fantasy.
Classes, sorts et talents, races et factions, raids, leveling, production de contenu,
Atelier de classes, patchs et forum. Tout le jeu tient dans `index.html`.

Distribué par **Le Grenier** (`BlueFox71/le-grenier`) sous forme d'exécutable autonome.

## Développer

```bash
npm install
npm start            # le jeu dans sa fenêtre Electron
npm run build        # → dist/My-Hel-Game-<version>.exe (portable)
npm run visuals      # régénère build/icon.png et les captures build/screenshot*.png
```

`index.html` s'ouvre aussi tel quel dans un navigateur. Les polices (Cinzel, Inter, licence
SIL OFL 1.1) sont embarquées dans `fonts/` pour jouer hors ligne (`npm run fonts`).

Les icônes de sorts et de talents sont des bandes `icons/pN.jpg` (cellules de 96 px),
découpées depuis les planches brutes du dossier `Icone/` (non versionné, ≈120 Mo).

## Publier une version

1. Monter `version` dans `package.json`.
2. Réécrire `RELEASE_NOTES.md` (voir `CLAUDE.md`).
3. `GH_TOKEN=<jeton écriture> npm run publier` : construit l'exe, crée la release
   `v<version>` avec l'exe joint, puis y pose les notes. Le Grenier propose ensuite la
   mise à jour.
