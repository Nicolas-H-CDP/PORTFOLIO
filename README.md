# herssens.eu — Portfolio v6 (Ready to Push)

## Nouveautés de la v6
- **Option 1 appliquée : Palette Sketchnote 100 % alignée Teal (`#32bcc7`) & Navy (`#204273`)** — suppression totale de l'orange (`#FF9F1C`) et du vert lime (`#8CE01A`).
- **Suppression de `PROMPTS-VISUELS-BENTO.md`** (inutile pour le déploiement).
- **Toutes les tuiles en Vue Sketchnote** affichent en priorité les visuels `.webp` plein format (`16:9`, `object-fit: cover`), avec des icônes SVG de repli désormais harmonisées en **Teal & Navy**.
- **Zéro régression** : correctif Firefox Mobile (`only light`), 13 tuiles centrées harmonisées, modales plein format (**SVG néon** en Executive / **planches `.webp`** en Sketchnote), timeline `Foundation / Journey / Agile Pivot`, liens directs (**COMPASS CDP**, **HMS Academy**, **Ewon Cloud**), CV FR/EN, `localStorage`, Open Graph, bouton « Copier l'email », barre de progression et navigation mobile au pouce.

## Fichiers `.webp` à placer dans `assets/images/`
Pour que les 9 tuiles hors KPI affichent les illustrations générées à la place des SVG de repli :
- Timeline : `spot-foundation.webp`, `spot-journey.webp`, `spot-agile-pivot.webp`
- Plateformes : `spot-compass.webp`, `spot-academy.webp`, `spot-cloud.webp`
- Défi (3 étapes) : `spot-step-1.webp`, `spot-step-2.webp`, `spot-step-3.webp`
