# Dashboard administrateur V1

## Installation

1. Copier `.env.example` vers `.env.local` et renseigner l’URL ainsi que la clé anonyme Supabase.
2. Exécuter `supabase/migrations/202608060001_admin_dashboard_v1.sql` dans le SQL Editor Supabase.
3. Créer le premier utilisateur depuis **Authentication > Users**.
4. Promouvoir cet utilisateur administrateur :

```sql
update public.profiles
set role = 'admin'
where id = '<USER_UUID>';
```

Le dashboard est ensuite accessible sur `/admin`. Toutes les données sont protégées par RLS et les images produit sont stockées dans le bucket public `product-images`, avec écriture réservée aux administrateurs.

