# Nicolas Herssens — Portfolio (v7.3)
**Guide de référence technique, éditorial et visuel (AI-Ready & Human-Ready)**

Ce document sert de **source de vérité unique** pour maintenir, faire évoluer ou refondre ce site sans jamais casser son identité visuelle, ses deux vues distinctes (**Executive** vs **Sketchnote**), ni ses mécaniques interactives. Toute IA ou développeur intervenant sur `index.html` doit respecter scrupuleusement ces balises.

---

## 1. Concept Fondamental : La Dualité « Executive / Sketchnote »

Le site repose sur un fichier **unique et autonome (`index.html`)** (HTML + CSS + JS inline, zéro framework, zéro build step) qui propose **deux lectures radicalement différentes du même parcours** via l'attribut HTML `<html data-view="executive | sketchnote">` :

1. **Vue Executive (`data-view="executive"`)** — *Par défaut*
   * **Cible :** Recruteurs, Directions Produit, CTO, Comités de direction.
   * **Ambiance :** Dark Slate haute lisibilité, sobre, orientée ROI, gouvernance, réduction du risque et métriques.
   * **Visuels :** Icônes vectorielles monolinéaires teal (`#32bcc7`), schémas SVG vectoriels riches intégrés en inline (tableaux de bord, matrices, courbes).
2. **Vue Sketchnote (`data-view="sketchnote"`)** — *Toujours en mode clair forcé*
   * **Cible :** Équipes terrain, facilitateurs, profils créatifs ou curieux de l'approche pédagogique et visuelle.
   * **Ambiance :** **Neuland Brut** (papier blanc à grille de points `#d5dae0`, encres noires franches `#1A1A1A`, ombres dures décalées, post-its jaunes).
   * **Verrouillage Mode Clair (CRITIQUE) :** La vue Sketchnote intègre des règles `!important` (`color-scheme: only light`, `forced-color-adjust: none`, surcharge `@media (prefers-color-scheme: dark)` et styles JS inline) pour empêcher **Firefox Mobile / Android / iOS** d'inverser les couleurs en mode sombre système. **Ne jamais supprimer ces verrous.**

**Bilinguisme intégré (`html[lang="fr | en"]`) :**
* Tous les textes (et même les titres/sous-titres différenciés par vue) sont stockés dans l'objet JS `i18n`, `platformSlides`, `platformWwhi`, `DELIVERABLES` et `challengeMeta`.
* Préférences persistées dans `localStorage` : `nh_lang` (`"fr"` | `"en"`) et `nh_view` (`"executive"` | `"sketchnote"`).

---

## 2. Charte Graphique & Tokens CSS

### Palette de couleurs (`:root`)
| Token CSS | Valeur | Rôle |
| :--- | :--- | :--- |
| `--navy` | `#204273` | Bleu institutionnel (boutons actifs Exec, CTA & accents Sketch) |
| `--teal` | `#32bcc7` | Couleur signature (halos, bordures actives, badges, titres hero Sketch) |
| `--green` | `#22c55e` | Badge de disponibilité animé (`pulse`) |
| `--ink` | `#1A1A1A` | Encre noire principale en mode Sketchnote (bordures 2px–3px) |
| `--gray-stroke` | `#C4C9D0` | Ombres dures décalées (`box-shadow: 6px 6px 0 var(--gray-stroke)`) |
| **Executive** `--bg` | `#132238` | Fond principal Dark Slate |
| **Executive** `--bg-card` | `#1b304f` | Fond des cartes |
| **Executive** `--text` | `#f4f8fc` | Texte principal clair |
| **Executive** `--muted` | `#b6c7dc` | Texte secondaire |
| **Executive** `--border` | `rgba(50, 188, 199, 0.24)` | Bordure fine |
| **Sketchnote** `--bg` / `--bg-card` | `#ffffff` | Fond papier blanc pur |
| **Sketchnote** `--text` | `#1A1A1A` | Texte principal noir encre |
| **Sketchnote** `--muted` | `#3f4650` | Texte secondaire gris foncé |
| **Sketchnote** `--border` | `#1A1A1A` | Bordure noire franche |
| **Sketchnote Post-it** | `#ffe97d` | Fond des badges `A / B / C` (avec ruban adhésif teal `::before`) |

### Typographie (Google Fonts)
Import obligatoire dans le `<head>` :
```html
<link href="https://fonts.googleapis.com/css2?family=Comic+Neue:wght@700&family=Inter:wght@400;500;600;700;800&family=Patrick+Hand&display=swap" rel="stylesheet">
```
* **Corps de texte (Executive & Sketchnote) & Titres Executive :** `'Inter', system-ui, -apple-system, sans-serif`.
* **Titres Sketchnote (VERROUILLÉ en v7.x) :** `'Comic Neue', 'Patrick Hand', cursive !important; font-weight: 700; letter-spacing: 0.01em;`
  * Appliqué sur : `h1`, `h2`, `h3`, `.sec-title`, `.card h3`, `#modalTitle`, `.nh-badge`, `.step-badge`, `.wwhi-label`, `.carousel-counter`, `.film-num`, `.film-pill-label`.
  * **Hero `h1` en Sketchnote :** taille volontairement contenue (`clamp(1.45rem, 2.8vw, 2.15rem)`), fond `--teal`, rotation `-1deg`, `-webkit-text-stroke: 0.35px var(--ink)`.

---

## 3. Architecture des Sections & Comportements UI

1. **Barre de progression de lecture (`.progress-bar`) :** fixe tout en haut (`3px` dégradé en Exec, `4px` teal + bordure encre en Sketch).
2. **Header sticky à deux niveaux :**
   * *Niveau 1 (`.header-top`) :* Logo (`logo-nh.png` rond en Exec / badge carré incliné `.nh-badge` en Sketch), navigation desktop (masquée `< 768px`), switch bilingue `FR / EN`.
   * *Niveau 2 (`.header-sub`) :* Switch de vue centré `Vue Executive | Vue Sketchnote`.
3. **Hero (`#top`) :** Double badge (rôle + statut disponible avec point vert pulsant), titre adapté par vue, paragraphe de proposition de valeur, 2 CTA (`Voir mes 3 plateformes` / `Me contacter`).
4. **KPI (`.grid-4`) :** 4 cartes centrées (`11+ ans`, `3 plateformes`, `11 000+`, `MVP → Live`).
5. **Quel est votre défi ? (`#defi`) :**
   * 3 onglets (`mvp`, `struct`, `adopt`) affichant 3 cartes étapes (`A`, `B`, `C`).
   * **Position des badges `A / B / C` (RÈGLE STRICTE) :**
     * **Desktop (`> 768px`) :** **en haut à gauche** (`left: 14px` en Exec, post-it jaune `#ffe97d` incliné `-3deg` à `left: 12px` en Sketch).
     * **Mobile (`<= 768px`) :** **en haut à droite** (`right: 14px` en Exec, `right: 12px` incliné `+3deg` en Sketch) pour la lisibilité au scroll.
   * Bouton `#openDeliverableBtn` ouvrant la **Modale Livrable** (voir §4).
6. **Trajectoire & Temps forts (`#parcours`) :**
   * 3 chapitres (`2009–2013`, `2014–2025`, `2026–2027`).
   * **Ligne de temps (Option 1 — CSS pur, zéro SVG étiré) :**
     * **Desktop :** `.tl-desktop-rail` horizontal (`● ──────▸ ● ──────▸ ●`) aligné en flex avec chevrons CSS triangulaires (`.tl-seg-chev`). **Ne jamais utiliser un SVG en `preserveAspectRatio="none"`** qui déforme les flèches.
     * **Mobile (`<= 768px`) :** rail vertical à gauche (`.timeline-rail`), points sur chaque carte (`.tl-item::before`) et chevrons descendants (`.tl-mob-chev`).
   * **Titre validé de la carte 2 en Sketchnote :** *« Du hardware industriel au SaaS mondial »* (EN: *"From industrial hardware to global SaaS"*).
7. **3 Plateformes phares (`#projets`) :**
   * Cartes cliquables (`data-proj="compass | elearning | saas"`) ouvrant la **Modale Plateforme** (voir §4).
8. **Footer (`#contact`) & Mobile Bottom Nav (`.bottom-nav`) :**
   * Copie de l'email (`nicolas@herssens.eu`) en 1 clic avec notification `.toast`.
   * Navigation mobile fixe en bas (4 icônes) avec détection de section active via `IntersectionObserver`.

---

## 4. Séparation STRICTE des Modales (NE JAMAIS MÉLANGER)

Une seule `<div class="modal-backdrop">` est utilisée, mais elle bascule entre **deux modes CSS mutuellement exclusifs** :

### A. Mode Plateforme (`.modal-layout.is-platform-modal`)
Déclenché par un clic sur une carte `[data-proj]` :
* **Navigation carrousel complète :** 4 écrans par plateforme, flèches latérales `‹ / ›` superposées sur `.modal-stage`, compteur `1/4`, légende synchronisée, raccourcis clavier (`←`, `→`, `Escape`).
* **Différence Executive vs Sketchnote :**
  * **Executive :** grille **2 colonnes** sur desktop (`>= 820px`) — à gauche le stage média `16/10` + filmstrip de **4 vignettes miniatures cliquables** ; à droite le titre (`padding-right: 40px` pour ne pas toucher la croix `×`), les **4 lignes horizontales épurées** (`WHAT / WHY / HOW / IMPACT` avec bordure gauche teal, sans boîtes lourdes) et le bouton CTA. La ligne `modalMeta` est masquée pour éviter le doublon avec `IMPACT`.
  * **Sketchnote :** modale plus compacte (`max-width: 820px`), stage `16/9` (`max-height: 30vh`), **pastilles textuelles** `① Écran 1 … ④ Écran 4` (pas de miniatures images) et **retour aux 4 cartes encadrées 2×2** (`QUOI ? / POURQUOI ? / COMMENT ? / L'IMPACT`).

### B. Mode Livrable (`.modal-layout.is-deliverable-modal`)
Déclenché par `#openDeliverableBtn` :
* **1 seul visuel** en colonne unique centrée.
* **Sont OBLIGATOIREMENT masqués :** `#carouselBar`, `#prevSlide`, `#nextSlide`, `#modalFilmstrip` (sans classe `.open`), `#modalWwhi` (sans classe `.open`), `#modalActions`.
* **Contenu différencié par vue et par langue (FR/EN) :**
  * **Executive :** **1 diagramme SVG vectoriel riche intégré inline** dans `DELIVERABLES[key].svg[lang]` (aucun fichier `.webp` requis) :
    * `mvp` : *Value-to-Market Matrix & Gateways* (3 colonnes + courbe de réduction du risque `S1–S6` / `W1–W6`).
    * `bloat` : *WIP & Muda Telemetry Board* (avant/après `-35 % WIP` + barre *On Track*).
    * `change` : *Adoption Funnel & PDCA Cadence* (boucle Kaizen + courbe d'adoption `T0`, `T+30j`, `T+90j`).
  * **Sketchnote :** **1 image `.webp` unique** (`sketchnote-mvp-fr/en.webp`, `sketchnote-bloat-fr/en.webp`, `sketchnote-change-fr/en.webp`) + 1 phrase narrative courte.

---

## 5. Arborescence & Conventions de Nommage des Assets

> **Attention à la casse (Linux / GitHub Pages) :** Les noms de fichiers doivent correspondre **au caractère près** (majuscules/minuscules) aux chemins dans `index.html`.

```text
/
├── index.html                  # Fichier principal autonome (v7.3)
├── README.md                   # Présent document de référence
└── assets/
    ├── cv/
    │   ├── CV_Nicolas_Herssens_EN.pdf
    │   └── CV_Nicolas_Herssens_FR.pdf
    └── images/
        ├── logo-nh.png                     # Logo rond header (Executive)
        │
        ├── # Vignettes de cartes (Vue Sketchnote uniquement)
        ├── spot-strategy.webp
        ├── spot-teams.webp
        ├── spot-users.webp
        ├── spot-ttm.webp
        ├── spot-step-1.webp / 2 / 3
        ├── spot-foundation.webp
        ├── spot-journey.webp
        ├── spot-agile-pivot.webp
        ├── spot-compass.webp
        ├── spot-academy.webp
        ├── spot-cloud.webp
        │
        ├── # Planches livrables uniques (Vue Sketchnote uniquement)
        ├── sketchnote-mvp-fr.webp / -en.webp
        ├── sketchnote-bloat-fr.webp / -en.webp
        ├── sketchnote-change-fr.webp / -en.webp
        │
        ├── # Fallbacks plateformes
        ├── compass-cdp.webp
        ├── hms-academy.webp
        ├── ewon-cloud.webp
        │
        └── # Carrousels plateformes (4 écrans chacun)
            ├── compass-cdp-1.webp ... compass-cdp-4.webp
            ├── HMS-Academy-1.webp ... HMS-Academy-4.webp   # ⚠️ Majuscules H, M, S, A
            └── ewon-cloud-1.webp  ... ewon-cloud-4.webp
```

---

## 6. Checklist avant déploiement / Règles pour futures IA

* [ ] **Single-File Mandate :** Garder tout le HTML, CSS et JS dans un seul `index.html`.
* [ ] **Ne pas casser le Mode Clair Sketchnote :** Conserver les blocs `color-scheme: only light`, `forced-color-adjust: none` et le `setView()` JS.
* [ ] **Vérifier le Google Fonts `<link>` :** Ne jamais tronquer ou supprimer `Comic Neue:wght@700` ni `Inter` ni `Patrick Hand`.
* [ ] **Tester la séparation des modales :** Ouvrir une *Plateforme*, puis la fermer et ouvrir un *Livrable* (en Exec puis en Sketch) pour s'assurer qu'aucune pastille `Écran 1..4` ni aucun cadre `WHAT/WHY/HOW/IMPACT` ne déborde dans le livrable.
* [ ] **Tester la casse des images (`F12` → Network) :** Vérifier que `HMS-Academy-1..4.webp` (avec majuscules) et `compass-cdp-1..4.webp` renvoient `200 OK`.
* [ ] **Tester le responsive (`<= 768px`) :** Vérifier que les badges `A/B/C` passent bien de gauche (PC) à droite (mobile) et que la timeline bascule en rail vertical avec chevrons descendants.