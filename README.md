# herssens.eu — Portfolio v5.4 (Ready to Push)

## Nouveautés de la v5.4
- **Verrouillage strict du mode jour sur mobile en Vue Sketchnote** :
  - `color-scheme: light only !important` appliqué sur `<html>`, `<body>` et tous les conteneurs principaux.
  - Mise à jour dynamique de `<meta name="color-scheme">` et `<meta name="theme-color">` (`#ffffff` en Sketchnote, `#0b1220` en Executive) pour empêcher l'assombrissement automatique sur iOS/Android.
- **Libellés carrière alignés** : `Foundation • 2009–2013` / `Journey • 2014–2025` / `Agile Pivot • 2026–2027`.
- **Logo `NH` en Vue Executive** : enregistrez votre image `image_cdf9e6.jpg` sous `assets/images/logo-nh.png` (le cadre rond `border-radius: 50%` masque déjà les coins noirs automatiquement).
- **Tout l'existant préservé sans régression** : modales enrichies avec liens directs (**COMPASS CDP**, **HMS Academy**, **Ewon Cloud**), emplacements de captures d'écran (`.webp`), header sticky compact, barre de navigation mobile au pouce (4 sections + `IntersectionObserver`), `localStorage`, CV dynamique FR/EN, Open Graph et bouton « Copier l'email ».
