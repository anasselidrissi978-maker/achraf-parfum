# Reprise du site Achraf Parfum

## Ce qui est dans ce dépôt

- Application Next.js, composants, styles, images et polices utilisés par le site.
- `package-lock.json` pour une installation reproductible avec `npm ci` (Node.js 20+).
- `supabase/migrations/` et `lib/supabase/database.types.ts` pour le schéma de données.
- Trois photos originales du magasin dans `assets/store/` : façade, rayons et comptoir. Elles ne sont pas encore intégrées aux pages.
- `data/content/products.ts` est un contenu historique ; le catalogue visible sur le site est maintenant lu depuis Supabase.

## Démarrer

1. Cloner le dépôt et partir de `main`, sauf si la modification concerne une branche de travail précise.
2. Copier `.env.example` en `.env.local` et renseigner `NEXT_PUBLIC_SUPABASE_URL` et `NEXT_PUBLIC_SUPABASE_ANON_KEY` pour l'environnement Supabase autorisé.
3. Lancer `npm ci`, puis `npm run dev`.
4. Créer une branche pour les modifications et ouvrir une pull request vers `main`.

Sans configuration Supabase, les pages de structure peuvent être travaillées, mais le catalogue réel ne s'affichera pas. Les données et images de produits du catalogue vivant se trouvent dans Supabase Storage / la base ; les migrations et les images de produit historiques sont déjà dans Git.

Pour modifier le catalogue, les prix, le stock, les commandes ou l'administration, demander un **accès Supabase de test adapté au travail**. Ne pas utiliser la base de production pour les essais d'écriture. Les variables Vercel, les jetons, les mots de passe et les données clients ne doivent pas être ajoutés au dépôt ni à une pull request.

La branche `seo/brand-local-pages` contient du travail de pages de marques en cours. Le dépôt `kairox-seo-agent` est un projet séparé ; il n'est pas requis pour les modifications du site. Des travaux de catalogue existent aussi localement et ne sont pas encore intégrés à `main` : se coordonner avant de modifier ces fichiers.
