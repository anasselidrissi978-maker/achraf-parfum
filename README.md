# Achraf Parfum — V2

Site e-commerce premium pour Achraf Parfum, Casablanca.
Next.js 15 · TypeScript · Tailwind CSS v4 · Motion · Zustand.

---

## Lancer le projet

**Première étape obligatoire.** Deux liens symboliques créés pendant le développement pointent vers
un dossier temporaire qui n'existe pas sur votre machine. Supprimez-les avant tout :

```bash
cd achraf-parfum-v2
rm -f node_modules package-lock.json
```

Ensuite :

```bash
npm install
npm run dev
```

Le site est disponible sur **http://localhost:3000**.

Pour une version de production :

```bash
npm run build
npm start
```

Prérequis : Node.js 20 ou supérieur.

---

## Ce qui est livré

**150 pages générées statiquement**, dont :

| Section | Pages |
|---|---:|
| Fiches produit | 77 |
| Univers de maison (ambiance dédiée) | 5 |
| Pages « Dans l'esprit de » par marque de créateur | 33 |
| Collections | 8 |
| Articles du journal | 6 |
| Pages fonctionnelles et institutionnelles | 21 |

**Fonctionnalités**

- Recherche instantanée (nom, maison, note, famille, marque de créateur) avec navigation clavier
- Filtres à compteurs, tri, vue grille/liste, chargement progressif
- Panier persistant, tiroir latéral, jauge de livraison offerte, codes promo
- Tunnel de commande en 4 étapes avec validation (téléphone marocain, e-mail), option cadeau
- Favoris, comparateur 3 produits sur 18 critères, produits récemment vus
- Quiz olfactif en 6 questions pondéré sur les 77 références
- Aperçu rapide, barre d'achat collante, ventes croisées et montée en gamme
- Promotions : offre flash, compte à rebours, packs, codes copiables, déstockage
- Bientôt disponible : précommande, liste d'attente, alerte WhatsApp
- Notifications, squelettes de chargement, états vides soignés
- Schema.org complet, sitemap et robots générés

---

## Structure

```
app/          Routes (App Router)
components/   ui · layout · product · home · shop · house · promo
lib/          catalog · store · nav · types · utils · fonts · covers · data/
public/       img/products (231 fichiers) · img/editorial · fonts (woff2)
data/         Chaîne Python de traitement des visuels
docs/         Analyse · direction artistique · personas & UX · architecture
```

---

## Documentation

| Document | Contenu |
|---|---|
| [`docs/01-analyse.md`](docs/01-analyse.md) | Analyse du catalogue, audit V1, concurrence, positionnement |
| [`docs/02-direction-artistique.md`](docs/02-direction-artistique.md) | Palette, typographie, grille, textures, photographie, mouvement |
| [`docs/03-personas-ux.md`](docs/03-personas-ux.md) | 5 personas, 5 parcours, frictions, sitemap |
| [`docs/04-architecture.md`](docs/04-architecture.md) | Socle, arborescence, CSS, état, données, performance, a11y, SEO |

---

## Données de démonstration

Les éléments suivants sont **générés** et doivent être remplacés par les données réelles :

- prix et prix barrés,
- niveaux de stock et statuts (en stock / dernières pièces / bientôt),
- notes, nombre d'avis et contenu des avis,
- coordonnées de la boutique (`lib/nav.ts` → `CONTACT`),
- mentions légales (RC, identifiant fiscal, hébergeur, directeur de publication).

Les **noms de produits, maisons, familles olfactives et références olfactives** proviennent en
revanche des visuels et catalogues que vous avez fournis.

---

## Éléments à fournir

| Élément | Pourquoi |
|---|---|
| Logo vectoriel (SVG ou AI) | Le logotype est actuellement reconstruit en SVG |
| Photographies de la boutique | Pages À propos et Contact |
| Prix, stocks et coordonnées réels | Mise en production |
| Export des avis clients | Remplacer les avis d'exemple |
| Accès Instagram | Remplacer la grille statique |
