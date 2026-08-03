# 03 · Personas & parcours utilisateurs

## 3.1 Personas

### P1 — Yasmine, 27 ans · Casablanca · assistante marketing
**Revenu :** 6 500 MAD/mois · **Appareil :** iPhone, Instagram · **Panier cible :** 250 – 400 MAD

> « J'ai vu une fille avec un parfum incroyable au bureau. Elle m'a dit la marque, j'ai regardé le
> prix : 2 800 dirhams. J'ai cherché s'il existait quelque chose qui y ressemblait. »

**Ce qu'elle veut :** l'émotion d'un parfum de créateur à un prix qu'elle peut assumer, sans avoir
l'impression d'acheter une contrefaçon.
**Ce qui la bloque :** la peur d'être arnaquée. Elle a déjà commandé sur Instagram et reçu un flacon
qui ne sentait rien après vingt minutes.
**Ce qui la convertit :** la mention explicite de la référence olfactive, les avis vérifiés, le
paiement à la livraison, la possibilité de retourner.
**Parcours :** Instagram → page Inspirations d'une marque → fiche produit → avis → panier.

---

### P2 — Mehdi, 34 ans · Rabat · ingénieur
**Revenu :** 15 000 MAD/mois · **Appareil :** desktop au bureau · **Panier cible :** 400 – 800 MAD

> « Je connais mes familles olfactives. Je sais que j'aime les boisés fumés. Ce que je veux, c'est
> une fiche technique honnête : pyramide, tenue, projection. Pas du storytelling. »

**Ce qu'il veut :** de la donnée. Il compare, il lit les forums, il connaît les noms de nez.
**Ce qui le bloque :** les fiches produit vides, les descriptions copiées du fournisseur.
**Ce qui le convertit :** la pyramide olfactive complète, les jauges intensité/tenue/projection, le
comparateur, la section « Parlons franchement » qui admet les différences avec l'original.
**Parcours :** recherche Google (« alternative Aventus Maroc ») → page Inspirations Creed →
comparateur → fiche produit → panier.

---

### P3 — Salma, 41 ans · Marrakech · pharmacienne
**Revenu :** 22 000 MAD/mois · **Appareil :** iPad le soir · **Panier cible :** 500 – 900 MAD

> « C'est pour l'anniversaire de ma mère. Je ne connais rien aux parfums. Je veux quelque chose de
> beau, bien emballé, et pouvoir l'échanger si ça ne lui plaît pas. »

**Ce qu'elle veut :** un cadeau qui a l'air cher et qui ne se trompe pas.
**Ce qui la bloque :** l'angoisse du mauvais choix. Le trop grand choix la paralyse.
**Ce qui la convertit :** les coffrets pré-composés, l'emballage offert, le mot écrit à la main, le
prix masqué sur le bon de livraison, la politique d'échange.
**Parcours :** accueil → Coffrets → coffret Découverte → tunnel avec option cadeau.

---

### P4 — Omar, 23 ans · Tanger · étudiant
**Revenu :** allocation familiale · **Appareil :** Android, connexion 4G irrégulière · **Panier :** < 300 MAD

> « Je veux un parfum qui sente bon et qui tienne. Je ne connais pas les marques. Montrez-moi ce qui
> marche. »

**Ce qu'il veut :** être guidé. Il ne sait pas formuler ce qu'il aime.
**Ce qui le bloque :** le prix, et l'impression que ce n'est pas pour lui.
**Ce qui le convertit :** le quiz olfactif, les meilleures ventes, la section Promotions, le
paiement à la livraison, la performance sur connexion lente.
**Parcours :** TikTok → accueil → Quiz → résultat → fiche produit → panier.

---

### P5 — Khadija, 52 ans · Fès · commerçante
**Revenu :** variable · **Appareil :** WhatsApp avant tout · **Panier cible :** 300 – 600 MAD

> « Je préfère parler à quelqu'un. Envoyez-moi les photos sur WhatsApp, je vous dirai. »

**Ce qu'elle veut :** une relation humaine, pas une interface.
**Ce qui la bloque :** créer un compte, saisir une carte bancaire, ne pas pouvoir poser de question.
**Ce qui la convertit :** le bouton WhatsApp présent sur chaque fiche produit, le paiement à la
livraison, la commande sans compte.
**Parcours :** bouche-à-oreille → accueil → WhatsApp direct (le site sert de catalogue, pas de
caisse).

---

## 3.2 Parcours utilisateurs

### PU1 · Recherche d'équivalence (le plus qualifié)

```
Google « alternative Baccarat Rouge 540 Maroc »
  → /inspirations/maison-francis-kurkdjian
      · en-tête sombre + visuel produit
      · recommandation principale mise en avant (visuel comparatif + argumentaire)
      · grille de toutes les interprétations
  → /parfum/samah-ruby
      · encadré doré « Dans l'esprit de Baccarat Rouge 540 »
      · pyramide olfactive + jauges
      · section « Samah Ruby face à Baccarat Rouge 540 » — les 3 différences assumées
      · avis vérifiés
  → Ajout au panier (tiroir latéral, jauge de livraison offerte)
  → /commande — 4 étapes
```

**Point de friction traité :** la peur de la contrefaçon. Répondue trois fois — encadré référence,
section comparaison, note de bas de page.

---

### PU2 · Découverte guidée (client indécis)

```
/ (accueil)
  → « Six questions, trois parfums faits pour vous »
  → /quiz — 6 écrans, une réponse par écran, progression visible
      Q1 genre · Q2 matière · Q3 moment · Q4 saison · Q5 présence · Q6 budget
  → Résultat : 3 parfums classés par affinité
      · le premier mis en avant (encadré doré, « votre meilleure correspondance »)
      · notes de tête/cœur/fond affichées pour chacun
  → /parfum/[slug]
```

Le quiz est **sans inscription et sans collecte**. Le score est calculé côté client par pondération
sur les 77 références.

---

### PU3 · Achat cadeau

```
/ → /coffrets
  → 6 coffrets pré-composés (2 ou 3 flacons, économie affichée)
  → « Ajouter le pack » → les articles entrent individuellement au panier
  → /commande
      étape 2 : case « C'est un cadeau »
        · emballage offert
        · champ de message calligraphié (220 caractères)
        · prix masqué sur le bon de livraison
  → /commande/confirmation
```

---

### PU4 · Exploration d'univers (client de marque)

```
/ → section « Cinq maisons, une même exigence » (sélecteur au survol)
  → /maisons/riiffs
      · hero pleine hauteur, ambiance noire, parallaxe
      · récit de la maison, signature, chiffres
      · rail « Par où commencer »
      · catalogue complet filtrable, maison verrouillée
  → /parfum/[slug]
```

---

### PU5 · Retour et fidélisation

```
/promotions
  · offre flash du jour (compte à rebours, stock restant)
  · promotions de la semaine (compte à rebours hebdomadaire)
  · packs exclusifs
  · codes promo (clic = copie presse-papiers)
  · déstockage « dernières pièces »
→ /bientot-disponible
  · date d'arrivée estimée, file d'attente, précommande, alerte WhatsApp
```

---

## 3.3 Points de friction identifiés et traitements

| Friction | Traitement |
|---|---|
| « Est-ce une contrefaçon ? » | Encadré référence olfactive + section comparaison + note en pied de page + page /inspirations dédiée à la position |
| « Est-ce que ça va tenir ? » | Jauges intensité/tenue/projection mesurées en interne + article de journal dédié |
| « Et si ça ne me plaît pas ? » | Retour 14 jours flacon scellé, énoncé sur la fiche produit, dans le panier et au tunnel |
| « Je ne veux pas payer en ligne » | Paiement à la livraison en premier choix du tunnel |
| « Je ne veux pas créer de compte » | Commande invité, aucun compte requis |
| « Je préfère parler » | WhatsApp sur chaque fiche, dans le pied de page, sur mobile et au tunnel |
| Trop de choix | Quiz, coffrets, meilleures ventes, filtres à compteurs |
| Connexion lente | 82 images optimisées, `lazy` par défaut, polices auto-hébergées, JS partagé de 102 Ko |

---

## 3.4 Sitemap

```
/                                   Accueil
├── /boutique                       Catalogue complet · filtres · tri · grille/liste
├── /parfum/[slug]                  77 fiches produit
├── /maisons                        Index des 5 maisons
│   └── /maisons/[slug]             5 univers immersifs
├── /inspirations                   Index des 33 marques de créateurs
│   └── /inspirations/[slug]        33 pages d'équivalence
├── /collections                    Index des 8 collections
│   └── /collections/[slug]         homme · femme · unisexe · orientale
│                                   niche · luxe · été · hiver
├── /nouveautes                     Derniers arrivages + coup de cœur du mois
├── /promotions                     Flash · semaine · packs · codes · déstockage
├── /bientot-disponible             Précommande · liste d'attente · alerte WhatsApp
├── /coffrets                       6 coffrets + composition libre + carte cadeau
├── /journal                        Index éditorial
│   └── /journal/[slug]             6 articles
├── /quiz                           Quiz olfactif en 6 questions
├── /comparateur                    Comparaison de 3 parfums, 18 critères
├── /favoris                        Liste de souhaits
├── /a-propos                       Histoire · valeurs · mission · vision · boutique
├── /contact                        Formulaire · coordonnées · carte
├── /faq                            12 questions, 6 groupes
├── /panier                         Panier détaillé + suggestions
├── /commande                       Tunnel 4 étapes
│   └── /commande/confirmation      Confirmation
├── /compte                         Connexion · inscription · commandes · adresses · alertes
├── /mentions-legales               Mentions · CGV · confidentialité · cookies
├── /sitemap.xml                    Généré (150 URL)
└── /robots.txt                     Généré
```

**150 pages** générées statiquement au build.
