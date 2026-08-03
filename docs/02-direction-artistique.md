# 02 · Direction artistique

## 2.1 Le principe : une coquille neutre, des univers immersifs

Le problème posé par les visuels fournisseurs : ils sont somptueux mais saturés (fonds rouges,
dorés, noirs profonds). Les poser tels quels dans une interface *quiet luxury* beige et sauge
produirait un bruit visuel permanent.

**La solution retenue** — et c'est la décision structurante de tout le projet :

| Zone | Traitement |
|---|---|
| **Coquille du site** (accueil, boutique, panier, tunnel, journal) | Blanc ivoire · vert forêt · or champagne. Silencieux, respirant, éditorial. |
| **Univers de maison** (`/maisons/[slug]`) | L'ambiance propre à chaque maison prend le dessus : fond, texte, accent. RiiFFS est presque noir, Nusuk est sable, Gulf Orchid est rosé. |
| **Pages Inspirations et Collections** | Hero teinté par la marque ou la collection, retour à la coquille neutre dès le catalogue. |

Le visiteur circule dans une galerie blanche, et chaque salle qu'il ouvre a sa propre lumière.
Techniquement, c'est un jeu de variables CSS (`--amb-bg`, `--amb-fg`, `--amb-accent`) surchargées au
niveau de la section. Aucun duplicata de composant.

---

## 2.2 Palette

### Coquille

| Rôle | Nom | Valeur | Usage |
|---|---|---|---|
| Fond principal | `ivory` | `#faf8f3` | Corps du site |
| Fond secondaire | `cream` | `#f3eee4` | Alternance de sections |
| Fond tertiaire | `stone` | `#e4dccf` | Squelettes, séparateurs pleins |
| Surface pure | `paper` | `#ffffff` | Cartes, modales |
| Marque | `forest` | `#13392c` | Boutons, liens actifs |
| Marque profonde | `forest-deep` | `#0b241c` | Titres, pied de page, hero sombres |
| Marque claire | `forest-soft` | `#2a5344` | Survols |
| Végétal | `sage` | `#97a891` | Barres de défilement, aplats doux |
| Végétal pâle | `sage-tint` | `#f0f3ee` | Sections « Pourquoi nous » |
| Accent | `gold` | `#be9f60` | Filets, losanges, suréligne |
| Accent clair | `gold-light` | `#e0cb99` | Sur fonds sombres uniquement |
| Accent foncé | `gold-dark` | `#96793f` | Texte accent sur fond clair (contraste AA) |
| Accent pâle | `gold-pale` | `#f2e9d5` | Encadrés « référence olfactive » |
| Alerte / promo | `wine` | `#6d2233` | Prix barrés, remises, urgence |
| Texte | `ink` `#17201b` · `ink-soft` `#3d443e` · `muted` `#6f736c` · `faint` `#9a9d96` | | Hiérarchie sur quatre niveaux |

**Règle de l'or :** l'or n'est jamais une surface. Il est un filet, un losange de 5 px, une
suréligne, un bouton unique par écran. Jamais un fond de section, jamais un dégradé.

### Ambiances par maison

| Maison | Fond | Texte | Accent | Registre |
|---|---|---|---|---|
| RiiFFS | `#0d0b09` | `#f0e7d8` | `#c8a464` | Nuit, cuir, or chaud |
| Nusuk | `#faf6ef` | `#2b2016` | `#a8834a` | Sable, calligraphie, lumière basse |
| Riviera de Milán | `#f7f4ee` | `#1b2a3a` | `#b08d52` | Bleu marine, soleil, côte |
| Gulf Orchid | `#fdf7f7` | `#3a1f28` | `#b07a80` | Rose poudré, féminité assumée |
| Maison Asrar | `#f6f4f0` | `#20241f` | `#8f7a4e` | Neutre, discret, secret |

---

## 2.3 Typographie

**Cormorant Garamond** (titres) — 300 à 600, romain et italique
**Inter** (texte) — variable 100–900

Les deux polices sont **auto-hébergées en woff2** (`public/fonts/`, 324 Ko au total). Aucun appel
à Google Fonts : meilleure LCP, aucune fuite de données vers un tiers, fonctionnement hors ligne.

### Échelle fluide

| Jeton | `clamp()` | Emploi |
|---|---|---|
| `text-d1` | 2.75 → 7.5 rem | Hero, H1 de page |
| `text-d2` | 2.25 → 5 rem | H1 secondaires, H2 majeurs |
| `text-d3` | 1.875 → 3.5 rem | H2 de section |
| `text-d4` | 1.5 → 2.5 rem | H2 mineurs, H3 |
| `text-d5` | 1.25 → 1.75 rem | H3, titres de bloc |
| `text-lg` | 1.0625 rem | Chapô, corps long |
| `text-base` | 0.9375 rem | Corps |
| `text-sm` | 0.8125 rem | Secondaire |
| `text-xs` / `text-2xs` | 0.75 / 0.6875 rem | Métadonnées, suréligne |

### Règles de composition

- Titres : `font-weight: 300`, `line-height: 1.04`, `letter-spacing: -0.015em`, `text-wrap: balance`.
- Un mot par titre est mis en **italique or** (`.display-italic text-gold-dark`). Un seul. C'est la
  signature typographique du site.
- Suréligne (`.eyebrow`) : Inter 500, 0.6875 rem, `letter-spacing: 0.24em`, majuscules, or foncé.
- Corps : `line-height: 1.65`, `text-wrap: pretty`.
- Chiffres : `font-variant-numeric: tabular-nums` sur tous les prix (`.tnum`).

---

## 2.4 Grille & rythme

- Conteneur principal `--container-shell` : 96 rem (1536 px)
- Conteneur large : 120 rem
- Gouttière fluide `--spacing-gutter` : `clamp(1.25rem, 0.5rem + 3vw, 4.5rem)`
- Rythme vertical `--spacing-section` : `clamp(4.5rem, 3rem + 7vw, 10rem)`
- Grille produit : 2 colonnes (mobile) → 3 (md) → 4 (lg)
- Ratio des visuels produit : **4:5** (`.ratio-bottle`). Éditorial : 3:4. Bannières : 16:9 et 21:9.

**Beaucoup d'espace** est un choix explicite : sur desktop, la marge latérale atteint 4.5 rem et les
sections sont séparées de 10 rem. Le vide est le principal signal de prix élevé.

---

## 2.5 Formes, textures, iconographie

- **Rayons :** 1 à 4 px maximum (`--radius-xs` à `--radius-lg`). Le luxe a des arêtes nettes. Seuls
  les jetons de filtre et les pastilles de compteur sont en `pill`.
- **Ombres :** quatre niveaux, tous très diffus et faiblement opaques (`--shadow-whisper` à
  `--shadow-deep`). Aucune ombre portée dure.
- **Grain :** texture de bruit SVG en `mix-blend-mode: multiply` à 3,5 % d'opacité (`.grain`),
  appliquée au pied de page et aux grands aplats sombres. Elle casse le côté « écran » des fonds unis.
- **Filet doré :** dégradé horizontal transparent → or → transparent, 1 px (`.rule-gold`).
- **Losange :** carré de 5 px pivoté à 45°, en or. Séparateur récurrent, dérivé de la pointe de la
  couronne du logo.
- **Icônes :** jeu sur mesure de 30 pictogrammes, tracé 1.25 px, `stroke-linecap: round`. Aucune
  bibliothèque tierce. Les logos sociaux sont en aplat, le reste en trait.
- **Couronne :** extraite du logo, réutilisée seule comme monogramme (favicon, séparateur, page 404,
  confirmation de commande).

---

## 2.6 Photographie

### Traitement appliqué aux 82 visuels fournis

Chaîne automatisée (`data/process_images.py`) :

1. **Recadrage** — suppression du volet « parfum de créateur » sur les visuels comparatifs
   (fraction variable par produit, 0.42 à 0.55) pour isoler le produit Achraf dans son ambiance.
2. **Trois dérivés par référence :**
   - `hero.jpg` — 1000 px de large, ambiance complète, fiche produit et bannières
   - `card.jpg` — 800 × 1000 (4:5), recadrage biaisé à droite pour cadrer le flacon
   - `compare.jpg` — 1400 px, visuel comparatif intégral, section « Parlons franchement »
3. **Extraction chromatique** — 5 couleurs dominantes par produit, stockées dans le catalogue
   (`colors[]`), réutilisables pour du theming ultérieur.

### Brief pour la prochaine série photo (à confier à un photographe)

- Fonds : plâtre beige, pierre brute, lin froissé, marbre veiné crème. Jamais de fond noir.
- Lumière : latérale, dure, ombres portées longues et nettes (soleil d'après-midi).
- Trois plans par référence : produit isolé (4:5), détail macro du flacon, mise en situation.
- Deux plans de boutique en 21:9 pour les pages À propos et Contact.
- Aucun retouchage cosmétique du flacon : les défauts de fabrication du verre font partie du réel.

---

## 2.7 Mouvement

| Type | Durée | Courbe | Emploi |
|---|---|---|---|
| Micro-interaction | 300 – 400 ms | `--ease-expo` | Survol de bouton, coche |
| Transition d'état | 400 – 700 ms | `--ease-expo` | Ouverture d'accordéon, onglets |
| Apparition au défilement | 800 – 1000 ms | `--ease-expo` | `Reveal`, `Stagger` |
| Révélation de titre | 1150 ms | `--ease-expo` | `TextReveal` (masque vertical) |
| Zoom d'image au survol | 1400 – 1800 ms | `--ease-expo` | Cartes produit, vignettes |
| Parallaxe | liée au défilement | — | Hero, images pleine largeur |

`--ease-expo` = `cubic-bezier(0.16, 1, 0.3, 1)` — départ rapide, arrivée très longue. C'est ce qui
donne la sensation de lenteur maîtrisée plutôt que de lourdeur.

**Aucune animation agressive :** pas de rebond, pas de rotation, pas de translation supérieure à
26 px, pas de `scale` au-delà de 1.08. `prefers-reduced-motion` désactive tout.

---

## 2.8 Moodboard — références

Le registre visé, pour situer :

- **Aesop** — la rigueur typographique, la densité du texte, l'absence de promesse marketing.
- **Le Labo** — l'assumé brut, le catalogue traité comme un inventaire.
- **Officine Universelle Buly** — l'érudition, le vocabulaire, l'ornement contrôlé.
- **Byredo** — la grille, le vide, l'échelle des images.
- **Diptyque** — l'or utilisé comme filet et jamais comme surface.

Ce que le projet ne fait **pas** : dorures pleines, ombres dures, dégradés violets, curseurs
personnalisés, animations d'entrée sur chaque élément, fonds vidéo.
