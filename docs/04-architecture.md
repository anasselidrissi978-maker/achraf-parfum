# 04 · Architecture technique

## 4.1 Socle

| Élément | Choix | Motif |
|---|---|---|
| Framework | **Next.js 15.5** (App Router) | Génération statique de 150 pages, streaming, `generateStaticParams` |
| Langage | **TypeScript** strict | Catalogue typé de bout en bout |
| Styles | **Tailwind CSS v4** (CSS-first `@theme`) | Les jetons de design sont de vraies variables CSS, réutilisables hors Tailwind |
| Animation | **Motion 12** (`motion/react`) | `whileInView`, `useScroll`, `AnimatePresence`, `layoutId` |
| État client | **Zustand 5** + `persist` | Panier, favoris, comparateur, récemment vus, alertes, UI |
| Défilement | **Lenis 1.3** | Inertie douce, désactivée si `prefers-reduced-motion` |
| Polices | **`next/font/local`** (woff2) | Auto-hébergées — aucune requête tierce |
| Utilitaire | `clsx` | Composition de classes |

**Aucune dépendance UI tierce.** Boutons, champs, modales, tiroirs, accordéons, onglets, toasts,
squelettes, icônes : tout est écrit pour ce projet.

Poids du JS partagé : **102 Ko** (gzip). Page la plus lourde : fiche produit, **192 Ko** au premier
chargement.

---

## 4.2 Arborescence

```
achraf-parfum-v2/
├── app/
│   ├── layout.tsx              Coquille, polices, JSON-LD Store, overlays globaux
│   ├── page.tsx                Accueil
│   ├── globals.css             Jetons, reset, utilitaires, animations
│   ├── not-found.tsx           404 éditoriale
│   ├── sitemap.ts / robots.ts  Générés
│   ├── boutique/               Catalogue
│   ├── parfum/[slug]/          77 fiches (SSG)
│   ├── maisons/[slug]/         5 univers (SSG)
│   ├── inspirations/[slug]/    33 pages d'équivalence (SSG)
│   ├── collections/[slug]/     8 collections (SSG)
│   ├── journal/[slug]/         6 articles (SSG)
│   ├── nouveautes/ promotions/ bientot-disponible/ coffrets/
│   ├── quiz/ comparateur/ favoris/
│   ├── panier/ commande/ commande/confirmation/
│   └── compte/ contact/ faq/ a-propos/ mentions-legales/
│
├── components/
│   ├── ui/          Design system — 10 fichiers
│   │   ├── Icons.tsx        30 pictogrammes SVG sur mesure
│   │   ├── Button.tsx       Button · ButtonLink · IconButton (6 variantes × 3 tailles)
│   │   ├── primitives.tsx   Badge · Tag · Price · Rating · Skeleton · Meter · Diamond · RuleGold
│   │   ├── Field.tsx        Input · Textarea · Select · Checkbox · Radio · Quantity
│   │   ├── Overlay.tsx      Modal · Drawer (piège de focus, verrou de défilement, Échap)
│   │   ├── Accordion.tsx    Accordion · Tabs
│   │   ├── Toaster.tsx      Notifications empilées, auto-dismiss 4,2 s
│   │   ├── Reveal.tsx       Reveal · Stagger · TextReveal · Parallax · ParallaxMedia · CountUp
│   │   ├── misc.tsx         Countdown · Marquee · SectionHeading · Breadcrumbs · ScrollCue · EmptyState
│   │   └── Logo.tsx         Logo · Crown
│   │
│   ├── layout/      Header · MobileNav · Footer · CartDrawer · SearchOverlay · SmoothScroll
│   ├── product/     ProductCard · ProductGrid · ProductRail · Gallery · Notes · BuyBox
│   │                StickyBuy · QuickView · CompareBar · RecentlyViewed
│   ├── home/        Hero · Categories · Houses · PromoWeek · Inspirations · WhyUs
│   │                Testimonials · Instagram
│   ├── shop/        ShopClient (filtres, tri, vues, pagination)
│   ├── house/       HouseHero
│   └── promo/       PromoBlocks (FlashDeal · PackCard · PromoCodeCard) · ComingSoonCard
│
├── lib/
│   ├── data/catalog.json   Source de vérité — 77 produits, 5 maisons, 33 créateurs, 37 familles
│   ├── data/journal.ts     6 articles
│   ├── data/faq.ts         12 questions
│   ├── data/reviews.ts     Avis vitrine + distribution déterministe par produit
│   ├── catalog.ts          Couche typée, index, sélections, produits liés, cross-sell, up-sell
│   ├── types.ts            Product · House · Designer · Family · Review · CartLine
│   ├── store.ts            6 stores Zustand
│   ├── nav.ts              Navigation, coordonnées, constantes du site
│   ├── covers.ts           Visuels d'ambiance par maison et collection
│   ├── fonts.ts            Déclaration next/font/local
│   └── utils.ts            cx · formatPrice · fold · slugify · clamp · isDarkHex
│
├── public/
│   ├── img/products/[slug]/  hero.jpg · card.jpg · compare.jpg  (77 × 3 = 231 fichiers, 38 Mo)
│   ├── img/editorial/        4 visuels éditoriaux
│   └── fonts/                10 woff2 (324 Ko)
│
├── data/                   Chaîne de traitement des images (Python)
│   ├── mapping.py          Table produit → visuel, recadrage, famille, référence olfactive
│   └── process_images.py   Recadrage · 3 dérivés · extraction chromatique
│
└── docs/                   Ces documents
```

---

## 4.3 Architecture CSS

### Couche 1 — Jetons (`@theme`)
Toutes les valeurs de design sont des variables CSS natives. Elles sont donc disponibles :
- comme classes Tailwind (`bg-forest`, `text-d2`, `shadow-lift`)
- en CSS pur (`var(--color-forest)`)
- en style inline React (theming par maison)

### Couche 2 — Base (`@layer base`)
Reset, typographie native, sélection, focus visible, barre de défilement, `prefers-reduced-motion`.

### Couche 3 — Utilitaires (`@layer utilities`)
`.shell` · `.section` · `.eyebrow` · `.rule-gold` · `.grain` · `.link-underline` · `.tnum` ·
`.ratio-*` · `.rail` · `.display-italic`

### Couche 4 — Ambiance
```css
[data-ambience] {
  --amb-bg: var(--color-ivory);
  --amb-fg: var(--color-forest-deep);
  --amb-accent: var(--color-gold);
  --amb-muted: color-mix(in oklab, var(--amb-fg) 62%, transparent);
  --amb-line:  color-mix(in oklab, var(--amb-fg) 14%, transparent);
}
```
Une section de maison surcharge ces cinq variables en style inline. Tous les composants enfants
s'adaptent sans être dupliqués. `color-mix()` calcule automatiquement les gris et les filets
cohérents avec la couleur de texte de l'ambiance.

### Couche 5 — Animations
Six `@keyframes` + `@view-transition` pour les transitions de navigation natives.

---

## 4.4 Architecture JS / état

Six stores Zustand, tous persistés en `localStorage` sauf l'UI :

| Store | Clé | Contenu |
|---|---|---|
| `useCart` | `ap-cart` | Lignes `{slug, qty}` + code promo |
| `useWishlist` | `ap-wishlist` | Slugs favoris |
| `useCompare` | `ap-compare` | 3 slugs maximum (FIFO) |
| `useRecent` | `ap-recent` | 8 derniers produits consultés |
| `useAlerts` | `ap-alerts` | Alertes de réapprovisionnement |
| `useUI` | — | Tiroirs, recherche, aperçu rapide, notifications |

**Le panier ne stocke que `{slug, qty}`.** Les prix, visuels et libellés sont toujours relus depuis
le catalogue. Un changement de prix ou de nom se propage instantanément sans invalider les paniers
existants.

**Hydratation :** tout composant lisant un store persisté attend `mounted` avant de rendre les
valeurs, afin d'éviter les divergences serveur/client.

---

## 4.5 Chaîne de données

```
82 visuels WhatsApp + 2 catalogues PDF
        │
        ├─ data/mapping.py        table manuelle : slug, nom, maison, référence olfactive,
        │                          genre, famille, fraction de recadrage
        │
        ├─ data/process_images.py recadrage → hero/card/compare + palette dominante
        │
        └─ gen/build_data.py      enrichissement : pyramide olfactive par famille, prix,
                                   concentration, saisons, occasions, intensité/tenue/projection,
                                   note, stock, statut, nouveauté, meilleure vente
                                        │
                                        ▼
                             lib/data/catalog.json   (84 Ko)
                                        │
                                        ▼
                             lib/catalog.ts          couche typée + index + sélections
```

Les valeurs dérivées (prix, notes, stocks) sont générées **de façon déterministe** par hachage du
slug : elles sont stables entre deux builds. Elles sont destinées à être remplacées par les données
réelles du client.

---

## 4.6 Performance

- **Statique intégral.** Aucune page n'est rendue à la demande.
- **Images :** `next/image` avec AVIF et WebP, `sizes` renseigné partout, `priority` uniquement sur
  les 4 premières cartes et le hero.
- **Polices :** auto-hébergées, `display: swap`, `preload`, `adjustFontFallback` pour supprimer le
  décalage de mise en page.
- **JS :** `optimizePackageImports` sur `motion`. Les composants lourds (`ShopClient`, `QuickView`)
  sont derrière un `Suspense`.
- **Le catalogue est importé au build**, pas chargé à l'exécution.

---

## 4.7 Accessibilité

- Navigation clavier complète, `:focus-visible` doré à 2 px sur tout le site.
- Lien d'évitement vers le contenu principal.
- Modales et tiroirs : `role="dialog"`, `aria-modal`, piège de focus, fermeture Échap, verrou du
  défilement avec compensation de la barre.
- Structure de titres respectée (un seul `h1` par page).
- Toutes les images décoratives en `alt=""`, les images informatives décrites.
- Les jauges utilisent `role="meter"` avec `aria-valuenow`.
- Notifications en `aria-live="polite"`.
- Contrastes : le texte accent utilise `gold-dark` (#96793f) sur fond clair — ratio AA. `gold-light`
  est réservé aux fonds sombres.
- `prefers-reduced-motion` neutralise parallaxe, révélations et défilement inertiel.

---

## 4.8 SEO

- Métadonnées par page, `canonical` systématique, Open Graph et Twitter Card.
- **JSON-LD :** `Store` (global), `WebSite` + `SearchAction`, `Product` avec `offers`,
  `aggregateRating` et `review` (fiche produit), `Brand` (maison), `ItemList` (inspirations,
  promotions), `CollectionPage`, `BlogPosting`, `FAQPage`.
- `sitemap.xml` généré avec priorités et fréquences différenciées ; `robots.txt` excluant panier,
  tunnel et compte.
- URL en français, sans paramètre : `/parfum/samah-ruby`, `/inspirations/maison-francis-kurkdjian`.
- Les filtres de la boutique passent par des paramètres de recherche non indexés.

---

## 4.9 Ce qu'il reste à brancher avant production

| Domaine | Action |
|---|---|
| Catalogue | Remplacer `lib/data/catalog.json` par un flux CMS ou une base (les prix et stocks sont actuellement générés) |
| Paiement | Intégrer CMI (3D Secure) sur l'étape 3 du tunnel |
| Commandes | Route API de création de commande + e-mail transactionnel |
| Compte | Authentification réelle (actuellement une démonstration locale) |
| Avis | Connecter une solution d'avis vérifiés |
| Instagram | Remplacer la grille statique par l'API Basic Display |
| Analytique | Ajouter une mesure d'audience respectueuse + bandeau si cookies |
| Mentions légales | Compléter RC, IF, hébergeur, directeur de publication |
