# Supabase — procédure finale (lecture seule préparatoire)

Le projet Supabase actuel est conservé. La recette locale `achraf_pr6_recette` est l’environnement de test utilisé pour les migrations et RPC ; aucun deuxième projet hébergé n’est requis.

## Avant migration (à exécuter par un opérateur autorisé)

1. Geler les commandes et annoncer une fenêtre de maintenance.
2. Exporter le schéma et les données avec `supabase db dump --project-ref <PROJECT_REF> --file backup-<date>.sql` ou l’outil de sauvegarde officiel déjà approuvé.
3. Vérifier le checksum, le stockage chiffré et la possibilité de restauration sur la recette locale.
4. Capturer les volumes `orders`, `order_items`, `order_status_history`, `products`, `categories`, `store_settings` et les privilèges RPC.
5. Faire relire le plan et obtenir le GO CEO avant toute commande d’écriture.

## Migration finale

- Appliquer les fichiers Supabase dans l’ordre du dépôt avec `supabase db push --project-ref <PROJECT_REF>` après validation du diff.
- Contrôler les fonctions `create_order_once`, `get_delivery_terms`, les contraintes domicile/COD, les droits RLS et le calcul des frais 20/35 MAD.
- Exécuter les tests idempotence, total falsifié, panier mixte décant/non-décant et intégrité de l’historique.
- Vérifier qu’aucune commande historique n’a été modifiée.

## Retour arrière

1. Stopper les écritures checkout.
2. Restaurer le dernier backup vérifié sur le même projet, ou appliquer le script de rollback préparé et relu pour la migration concernée.
3. Rejouer les contrôles RLS/RPC et comparer les comptes de lignes et checksums.
4. Rouvrir les commandes uniquement après validation technique et GO CEO.

Ce document ne déclenche aucune écriture et ne remplace pas une sauvegarde opérée par le propriétaire du projet.
