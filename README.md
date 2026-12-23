# herssens.eu — Portfolio v5.8 (Ready to Push)

## Nouveautés de la v5.8
- **Cadrage Bento plein format pour les illustrations Sketchnote** : `.spot-illu` passe en `width: 100%; aspect-ratio: 16 / 9; object-fit: cover;` avec bordure noire franche `#1A1A1A`.
- **Emplacements prêts pour les 9 visuels `.webp` manquants** (auto-masqués avec repli propre sur le SVG tant que les fichiers ne sont pas déposés dans `assets/images/`).
- **Guide `PROMPTS-VISUELS-BENTO.md` inclus** avec les 9 prompts exacts calibrés sur le style de vos `spot-*.webp` existants.
- **Correctif Firefox Mobile renforcé** : `<meta name="color-scheme" content="only light">` + `<meta name="supported-color-schemes" content="light">` + variables CSS `--bg` / `--bg-card` forcées en `#ffffff !important` en Vue Sketchnote.
- **Zéro régression** : toute la base v5.7 (modales plein format SVG néon en Executive / WebP en Sketchnote, timeline `Foundation / Journey / Agile Pivot`, liens directs **COMPASS CDP**, **HMS Academy**, **Ewon Cloud**, CV FR/EN, `localStorage`, Open Graph, barre mobile au pouce) est intégralement préservée.
