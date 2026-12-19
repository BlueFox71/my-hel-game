# CLAUDE.md

## Le Grenier — rapport de mise à jour

Ce jeu est distribué par **Le Grenier** (launcher `BlueFox71/le-grenier`). La section
« Actualités » de sa fiche affiche les **notes des releases GitHub** de ce dépôt : une
release sans notes n'y apparaît pas, et rien ne signale l'oubli.

**À chaque montée de version, réécris `RELEASE_NOTES.md`** et fais-le valider par
l'utilisateur avant la publication :

- première ligne : `<!-- version: X.Y.Z -->`, la nouvelle version (celle de `package.json`) ;
- en Markdown, écrit pour le joueur : ce qui change pour lui, pas le détail technique ;
- sections `### Nouveautés`, `### Améliorations`, `### Corrections` — seulement celles
  qui ont du contenu ;
- il couvre tout ce qui a changé depuis la release précédente (`git log v<précédente>..HEAD`).

`npm run publier` (avec `GH_TOKEN`) construit l'exe portable, crée la release et enchaîne
`scripts/publish-notes.mjs`, qui refuse si le marqueur ne correspond pas à la version.

## Le jeu

- Tout le jeu est dans `index.html` (HTML, CSS et JS d'un seul tenant) ; `electron/main.cjs`
  ne fait que l'ouvrir dans une fenêtre. Les sauvegardes sont en `localStorage` : index des MMO `mmo-dir-index`, une partie par MMO `mmo-dir-g:<id>` (auto), sauvegardes manuelles `mmo-dir-m:<id>`. L'ancienne clé unique `mmo-dir-v1` est migrée au lancement.
- L'exe distribué doit rester **portable** (jamais un installeur) et son nom doit porter
  la version : `My-Hel-Game-<version>.exe`, motif du catalogue du Grenier.
