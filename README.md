# herssens.eu — Portfolio v5.7 (Ready to Push)

## Correctifs A, B et C appliqués sans régression
- **A. Illustrations WebP en Vue Sketchnote** : les 4 cartes KPI affichent désormais les vraies illustrations `spot-strategy.webp`, `spot-teams.webp`, `spot-users.webp` et `spot-ttm.webp` en mode **Sketchnote**, tout en gardant les icônes minimalistes monoline teal en mode **Executive**.
- **B. Modale livrable plein format** : élargie à `max-width: 960px` avec `object-fit: contain; height: auto; max-height: 70vh;` pour que les planches ne soient plus jamais rognées sur PC ni sur mobile.
- **C. Deux approches distinctes pour le même défi** :
  - **Vue Executive** : le bouton *« Voir la planche livrable ↗ »* affiche le **schéma SVG couleur néon** (`Build–Measure–Learn`, `Muda/Flux`, `PDCA/Kaizen`).
  - **Vue Sketchnote** : le même bouton affiche la **planche narrative WebP** (`sketchnote-mvp`, `sketchnote-bloat`, `sketchnote-change`) dans la langue active (FR/EN).
