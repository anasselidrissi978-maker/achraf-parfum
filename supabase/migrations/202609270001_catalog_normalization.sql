-- Normalisation du catalogue parfums (audit du 2026-09-27).
-- Généré depuis backups/products-20260927-224016.json — aucune valeur inventée :
--   * notes : découpage des saisies en bloc (emoji, puces, doubles espaces) ;
--   * concentration : « EDP » → « Eau de Parfum » ; les durées (« 8 h », « 3 jours »)
--     quittent ce champ pour `longevity` ; concentration reprise de la description
--     seulement quand elle y est écrite ;
--   * famille olfactive : reprise mot pour mot de la description ;
--   * genre : 3 corrections (description FR + AR et Fragrantica concordantes) ;
--   * contenus décalés : musk-al-layl / musk-blueberry récupèrent leur propre texte,
--     musk-cardamom et imperial-royal-collection sont vidés (texte d'un autre parfum).
-- Rollback : backups/rollback-20260927.sql

alter table public.products add column if not exists olfactory_family text;
alter table public.products add column if not exists longevity text;

update public.products set
  concentration = 'Eau de Parfum',
  olfactory_family = 'Gourmande',
  updated_at = now()
where slug = 'noor';

update public.products set
  concentration = 'Eau de Parfum',
  olfactory_family = 'Florale orientale',
  updated_at = now()
where slug = 'taif';

update public.products set
  concentration = 'Eau de Parfum',
  updated_at = now()
where slug = 'fleurie-emerald-green';

update public.products set
  concentration = 'Eau de Parfum',
  updated_at = now()
where slug = 'fleurie-violette';

update public.products set
  concentration = 'Eau de Parfum',
  updated_at = now()
where slug = 'portofino-noir';

update public.products set
  olfactory_family = 'Orientale',
  updated_at = now()
where slug = 'areebah';

update public.products set
  concentration = 'Eau de Parfum',
  olfactory_family = 'Florale',
  updated_at = now()
where slug = 'abeer';

update public.products set
  concentration = 'Eau de Parfum',
  updated_at = now()
where slug = 'bella-rouge-intenso';

update public.products set
  concentration = 'Eau de Parfum',
  olfactory_family = 'Aromatique',
  updated_at = now()
where slug = 'cafe-noir';

update public.products set
  concentration = 'Eau de Parfum',
  updated_at = now()
where slug = 'hoor';

update public.products set
  concentration = 'Eau de Parfum',
  olfactory_family = 'Fruitée florale',
  updated_at = now()
where slug = 'hulm';

update public.products set
  concentration = 'Eau de Parfum',
  updated_at = now()
where slug = 'inspiro-men';

update public.products set
  concentration = 'Eau de Parfum',
  updated_at = now()
where slug = 'inspiro-women';

update public.products set
  concentration = 'Eau de Parfum',
  updated_at = now()
where slug = 'shanaya';

update public.products set
  concentration = 'Eau de Parfum',
  updated_at = now()
where slug = 'freeze';

update public.products set
  concentration = 'Eau de Parfum',
  updated_at = now()
where slug = 'el-capitan-elixir';

update public.products set
  concentration = 'Eau de Parfum',
  olfactory_family = 'Épicée florale',
  updated_at = now()
where slug = 'el-capitan';

update public.products set
  concentration = 'Eau de Parfum',
  olfactory_family = 'Gourmande',
  updated_at = now()
where slug = 'bonbon-boom';

update public.products set
  concentration = 'Eau de Parfum',
  olfactory_family = 'Fruitée',
  updated_at = now()
where slug = 'strawberry-pop';

update public.products set
  concentration = 'Eau de Parfum',
  olfactory_family = 'Orientale',
  updated_at = now()
where slug = 'mohra';

update public.products set
  concentration = 'Eau de Parfum',
  updated_at = now()
where slug = 'aseel';

update public.products set
  concentration = 'Eau de Parfum',
  updated_at = now()
where slug = 'leo';

update public.products set
  concentration = 'Eau de Parfum',
  updated_at = now()
where slug = 'rey';

update public.products set
  notes_top = array['Accords d''agrumes frais', 'Notes aromatiques']::text[],
  notes_heart = array['Notes de cuir', 'Accords épicés doux']::text[],
  notes_base = array['Notes boisées', 'Musc', 'Ambre clair']::text[],
  concentration = null,
  longevity = '8 h',
  updated_at = now()
where slug = 'fresh-leather';

update public.products set
  notes_top = array['Pêche', 'Accord d''agrumes', 'Fruits rouges']::text[],
  notes_heart = array['Rose', 'Jasmin', 'Amande', 'Héliotrope']::text[],
  notes_base = array['Vanille', 'Musc', 'Ambre', 'Santal', 'Fève tonka']::text[],
  concentration = null,
  longevity = '8 h',
  updated_at = now()
where slug = 'juicy-peach';

update public.products set
  notes_top = array['Poivre du Sichuan', 'Curcuma']::text[],
  notes_heart = array['Rose de mai', 'Rose bulgare', 'Rose turque']::text[],
  notes_base = array['Patchouli', 'Fève tonka']::text[],
  concentration = null,
  longevity = '8 h',
  updated_at = now()
where slug = 'rose-romance';

update public.products set
  notes_top = array['Cerise', 'Fruits rouges', 'Accord d''agrumes']::text[],
  notes_heart = array['Rose', 'Jasmin', 'Amande', 'Héliotrope']::text[],
  notes_base = array['Vanille', 'Musc', 'Ambre', 'Santal', 'Fève tonka']::text[],
  concentration = null,
  longevity = '8 h',
  updated_at = now()
where slug = 'cherry-vibe';

update public.products set
  notes_top = array['Feuille de tabac', 'Épices']::text[],
  concentration = null,
  longevity = '8 h',
  olfactory_family = 'Orientale épicée gourmande',
  updated_at = now()
where slug = 'smoky-vanilla';

update public.products set
  concentration = 'Eau de Parfum',
  longevity = '8 h',
  olfactory_family = 'Florale fraîche',
  updated_at = now()
where slug = 'exotic-neroli';

update public.products set
  concentration = null,
  longevity = '8 h',
  updated_at = now()
where slug = 'fantastic';

update public.products set
  concentration = 'Eau de Parfum',
  longevity = '8 h',
  gender = 'unisexe',
  category_id = (select id from public.categories where slug = 'unisexe'),
  updated_at = now()
where slug = 'rose';

update public.products set
  concentration = null,
  longevity = '8 h',
  updated_at = now()
where slug = 'silver-elixir';

update public.products set
  notes_top = array['Bergamote', 'Citron', 'Ananas', 'Lavande', 'Élémi']::text[],
  notes_heart = array['Bois de cèdre', 'Patchouli', 'Géranium', 'Muguet']::text[],
  notes_base = array['Caramel', 'Musc', 'Fève tonka', 'Vanille']::text[],
  concentration = null,
  longevity = '8 h',
  olfactory_family = 'Orientale fougère',
  updated_at = now()
where slug = 'hunter';

update public.products set
  notes_top = array['Lavande', 'Menthe', 'Bergamote', 'Zeste de citron']::text[],
  notes_heart = array['Cannelle', 'Sauge sclarée']::text[],
  notes_base = array['Patchouli', 'Vanille', 'Ambre', 'Cèdre']::text[],
  concentration = null,
  longevity = '8 h',
  olfactory_family = 'Orientale boisée',
  updated_at = now()
where slug = 'el-captain-extreme';

update public.products set
  notes_top = array['Cassis', 'Safran']::text[],
  notes_heart = array['Rose']::text[],
  notes_base = array['Patchouli', 'Ambre']::text[],
  concentration = null,
  longevity = '3 jours',
  olfactory_family = 'Orientale boisée',
  updated_at = now()
where slug = 'hudson-valley';

update public.products set
  notes_top = array['Citron de Sorrente', 'Notes marines', 'Gingembre bleu']::text[],
  notes_heart = array['Bois de santal', 'Pomme', 'Patchouli']::text[],
  notes_base = array['Encens de Somalie', 'Ambre sec', 'Vétiver d''Haïti']::text[],
  concentration = null,
  longevity = '3 jours',
  updated_at = now()
where slug = 'capri';

update public.products set
  notes_top = array['Bergamote', 'Framboise', 'Romarin']::text[],
  notes_heart = array['Caramel', 'Osmanthus', 'Jasmin']::text[],
  notes_base = array['Patchouli', 'Bois de cèdre', 'Cuir']::text[],
  concentration = 'Eau de Parfum',
  longevity = '3 jours',
  olfactory_family = 'Florale orientale',
  updated_at = now()
where slug = 'siena-valley';

update public.products set
  notes_top = array['Bergamote', 'Romarin', 'Lavande']::text[],
  notes_heart = array['Cyprès', 'Vétiver']::text[],
  notes_base = array['Patchouli', 'Bois de cèdre']::text[],
  concentration = null,
  longevity = '3 jours',
  olfactory_family = 'Fougère aromatique',
  gender = 'homme',
  category_id = (select id from public.categories where slug = 'homme'),
  updated_at = now()
where slug = 'volt';

update public.products set
  notes_top = array['Bergamote', 'Fruit de la passion', 'Pêche']::text[],
  notes_heart = array['Jasmin', 'Géranium', 'Caramel']::text[],
  notes_base = array['Patchouli de Madagascar', 'Ambre gris', 'Musc blanc']::text[],
  concentration = null,
  longevity = '3 jours',
  olfactory_family = 'Florale fruitée gourmande',
  updated_at = now()
where slug = 'one-only';

update public.products set
  notes_top = array['Bergamote', 'Pamplemousse', 'Citron', 'Poivre rose']::text[],
  notes_heart = array['Praliné', 'Safran']::text[],
  notes_base = array['Bois de cèdre', 'Patchouli', 'Fève tonka']::text[],
  concentration = null,
  longevity = '3 jours',
  olfactory_family = 'Hespéridée sucrée',
  updated_at = now()
where slug = 'mavro';

update public.products set
  concentration = null,
  longevity = '3 jours',
  olfactory_family = 'Hespéridée sucrée',
  updated_at = now()
where slug = 'mavro-50-ml';

update public.products set
  notes_top = array['Noix de coco', 'Lavande', 'Muguet']::text[],
  notes_heart = array['Fève tonka', 'Jasmin', 'Rose', 'Patchouli']::text[],
  notes_base = array['Vanille', 'Ambre', 'Musc']::text[],
  concentration = 'Eau de Parfum',
  longevity = '8 h',
  updated_at = now()
where slug = 'vanilla-addiction';

update public.products set
  notes_top = array['Cerise', 'Framboise', 'Bergamote']::text[],
  notes_heart = array['Héliotrope', 'Rose', 'Vétiver']::text[],
  notes_base = array['Vanille', 'Fève tonka', 'Musc', 'Bois de santal']::text[],
  concentration = null,
  longevity = '3 jours',
  olfactory_family = 'Fruitée florale gourmande',
  category_id = (select id from public.categories where slug = 'femme'),
  updated_at = now()
where slug = 'sweet-cherry-kiss';

update public.products set
  notes_top = array['Rhum', 'Orchidée', 'Vanille', 'Jasmin']::text[],
  notes_heart = array['Vanille', 'Crème brûlée', 'Notes épicées', 'Fève tonka', 'Rose', 'Cuir']::text[],
  notes_base = array['Cassonade', 'Sucre', 'Ambre', 'Musc', 'Patchouli', 'Oud']::text[],
  concentration = null,
  longevity = '8 h',
  olfactory_family = 'Gourmande florale',
  updated_at = now()
where slug = 'sweet-like-candy';

update public.products set
  notes_top = array['Litchi', 'Cerise', 'Pomme', 'Accord fruité']::text[],
  notes_heart = array['Violette', 'Rose', 'Ananas']::text[],
  notes_base = array['Framboise', 'Vanille', 'Musc', 'Bois de cèdre']::text[],
  concentration = null,
  longevity = '8 h',
  olfactory_family = 'Fruitée florale gourmande',
  updated_at = now()
where slug = 'heavenly-lychee';

update public.products set
  notes_top = array['Fraise', 'Framboise', 'Citron', 'Sucre']::text[],
  notes_heart = array['Fleur d’oranger', 'Crème fouettée', 'Vanille', 'Noix de coco']::text[],
  notes_base = array['Marshmallow', 'Vanille', 'Musc']::text[],
  olfactory_family = 'Gourmande fruitée',
  updated_at = now()
where slug = 'pink-marshmallow';

update public.products set
  notes_top = array['Notes aquatiques', 'Notes métalliques', 'Sel']::text[],
  notes_heart = array['Rose', 'Notes sucrées']::text[],
  notes_base = array['Vanille', 'Ambroxan', 'Bois secs']::text[],
  concentration = null,
  longevity = '8 h',
  updated_at = now()
where slug = 'maison-asrar-treasure-royal-collection';

update public.products set
  concentration = null,
  longevity = '8 h',
  updated_at = now()
where slug = 'legacy';

update public.products set
  notes_top = '{}'::text[],
  notes_heart = '{}'::text[],
  notes_base = '{}'::text[],
  description = null,
  description_ar = null,
  concentration = null,
  longevity = '8 h',
  updated_at = now()
where slug = 'imperial-royal-collection';

update public.products set
  olfactory_family = 'Orientale boisée',
  updated_at = now()
where slug = 'gentle-oud';

update public.products set
  concentration = null,
  longevity = '8 h',
  updated_at = now()
where slug = 'joy';

update public.products set
  notes_top = array['Accords frais et aromatiques']::text[],
  notes_heart = array['Nuances florales et épicées']::text[],
  notes_base = array['Bois chaleureux', 'Ambre et accords musqués']::text[],
  concentration = null,
  longevity = '8 h',
  olfactory_family = 'Boisée',
  updated_at = now()
where slug = 'wood-intense';

update public.products set
  concentration = null,
  longevity = '8 h',
  olfactory_family = 'Florale fruitée',
  updated_at = now()
where slug = 'luna';

update public.products set
  notes_top = array['Framboise', 'Safran', 'Thym']::text[],
  notes_heart = array['Oliban / Encens', 'Jasmin']::text[],
  notes_base = array['Cuir', 'Oud', 'Ambre gris']::text[],
  concentration = null,
  longevity = '8 h',
  olfactory_family = 'Boisée cuirée',
  updated_at = now()
where slug = 'italien-leader';

update public.products set
  concentration = null,
  longevity = '8 h',
  olfactory_family = 'Orientale gourmande',
  updated_at = now()
where slug = 'sweet-heaven-cherry';

update public.products set
  notes_top = array['Cacao', 'Noisette', 'Orange']::text[],
  notes_heart = array['Ambre', 'Bois de cachemire', 'Myrrhe']::text[],
  notes_base = array['Vanille', 'Fève tonka', 'Bois de santal', 'Musc']::text[],
  concentration = null,
  longevity = '8 h',
  olfactory_family = 'Boisée gourmande',
  updated_at = now()
where slug = 'sweet-heaven';

update public.products set
  notes_top = array['Fraise', 'Fruits rouges', 'Bergamote', 'Poivre rose']::text[],
  notes_heart = array['Jasmin', 'Pêche blanche', 'Muguet', 'Accords gourmands / guimauve']::text[],
  notes_base = array['Vanille', 'Musc', 'Bois de santal']::text[],
  concentration = null,
  longevity = '8 h',
  olfactory_family = 'Fruitée gourmande',
  updated_at = now()
where slug = 'stawbae';

update public.products set
  notes_top = array['Agrumes', 'Baies de genièvre', 'Poivre rose']::text[],
  notes_heart = array['Notes herbacées', 'Gingembre', 'Iris']::text[],
  notes_base = array['Cuir', 'Bois de bouleau', 'Ambre', 'Fève tonka']::text[],
  concentration = null,
  longevity = '3 jours',
  olfactory_family = 'Cuirée boisée aromatique',
  updated_at = now()
where slug = 'sapphire-leather';

update public.products set
  notes_top = array['Pivoine', 'Fleur d’oranger', 'Mandarine']::text[],
  notes_heart = array['Rose', 'Lys', 'Fleur de cerisier (Sakura)']::text[],
  notes_base = array['Bois de santal', 'Musc blanc', 'Ambre']::text[],
  concentration = null,
  longevity = '3 jours',
  olfactory_family = 'Florale',
  updated_at = now()
where slug = 'pink-diamond-sakura';

update public.products set
  notes_top = array['Notes aquatiques', 'Cassis', 'Bouleau']::text[],
  notes_heart = array['Encens', 'Bois de santal', 'Vanille']::text[],
  notes_base = array['Ambre', 'Cuir', 'Fumée', 'Oud']::text[],
  concentration = null,
  longevity = '3 jours',
  olfactory_family = 'Orientale boisée',
  updated_at = now()
where slug = 'black-diamond-incense';

update public.products set
  notes_top = array['Ananas', 'Pamplemousse']::text[],
  notes_heart = array['Bergamote', 'Jasmin', 'Patchouli']::text[],
  notes_base = array['Bois de cèdre', 'Mousse de chêne', 'Pin', 'Iris']::text[],
  concentration = null,
  longevity = '3 jours',
  olfactory_family = 'Fruitée florale boisée',
  updated_at = now()
where slug = 'cullinan-diamond-iris';

update public.products set
  notes_top = array['Pomme', 'Cardamome', 'Sauge sclarée']::text[],
  notes_heart = array['Accords aquatiques', 'Jasmin', 'Muguet']::text[],
  notes_base = array['Ambre', 'Bois de cèdre', 'Cuir']::text[],
  concentration = null,
  longevity = '8 h',
  olfactory_family = 'Fougère marine',
  category_id = (select id from public.categories where slug = 'homme'),
  updated_at = now()
where slug = 'icon';

update public.products set
  notes_top = array['Fruit de la passion', 'Pêche', 'Safran']::text[],
  notes_heart = array['Jasmin', 'Violette', 'Ylang-ylang']::text[],
  notes_base = array['Vanille', 'Bois de cèdre', 'Ambroxan']::text[],
  concentration = null,
  longevity = '8 h',
  olfactory_family = 'Florale fruitée orientale',
  gender = 'unisexe',
  category_id = (select id from public.categories where slug = 'unisexe'),
  updated_at = now()
where slug = 'riwaya-chapter-2';

update public.products set
  concentration = null,
  longevity = '8 h',
  olfactory_family = 'Orientale épicée gourmande',
  updated_at = now()
where slug = 'riwaya-chapter-1';

update public.products set
  notes_top = array['Pamplemousse', 'Poivre rose', 'Notes épicées']::text[],
  notes_heart = array['Bois de cachemire', 'Rose', 'Notes fumées']::text[],
  notes_base = array['Ambre', 'Musc', 'Vétiver', 'Notes sucrées', 'Mousse']::text[],
  concentration = null,
  longevity = '8 h',
  olfactory_family = 'Boisée orientale',
  updated_at = now()
where slug = 'riwaya';

update public.products set
  notes_top = array['Pamplemousse', 'Mandarine', 'Poivre rose']::text[],
  notes_heart = array['Notes aquatiques', 'Cashmeran', 'Fougère']::text[],
  notes_base = array['Cuir', 'Musc', 'Patchouli']::text[],
  concentration = null,
  longevity = '8 h',
  olfactory_family = 'Orientale fraîche boisée',
  updated_at = now()
where slug = 'desire';

update public.products set
  notes_top = array['Fruits rouges', 'Cassis', 'Orange']::text[],
  notes_heart = array['Rose', 'Encens', 'Jasmin']::text[],
  notes_base = array['Oud', 'Vanille', 'Ambre']::text[],
  concentration = null,
  longevity = '8 h',
  olfactory_family = 'Ambrée boisée',
  updated_at = now()
where slug = 'hikma';

update public.products set
  notes_top = array['Bergamote', 'Citron', 'Thé']::text[],
  notes_heart = array['Gingembre', 'Néroli', 'Rose']::text[],
  notes_base = array['Ambre gris', 'Encens', 'Musc']::text[],
  concentration = null,
  longevity = '8 h',
  updated_at = now()
where slug = 'awham';

update public.products set
  notes_top = array['Ananas', 'Noix de coco']::text[],
  notes_heart = array['Sauge sclarée', 'Lavande']::text[],
  notes_base = array['Fève tonka', 'Vanille', 'Patchouli']::text[],
  concentration = null,
  longevity = '8 h',
  olfactory_family = 'Fougère musquée',
  updated_at = now()
where slug = 'wadi';

update public.products set
  notes_top = array['Citron', 'Melon', 'Gingembre']::text[],
  notes_heart = array['Lavande', 'Pomme', 'Accords marins', 'Bois secs']::text[],
  notes_base = array['Bois de santal', 'Patchouli', 'Ambre', 'Musc']::text[],
  concentration = null,
  longevity = '8 h',
  olfactory_family = 'Marine aromatique',
  updated_at = now()
where slug = 'cascade';

update public.products set
  notes_top = array['Orange', 'Mandarine', 'Bergamote', 'Thé']::text[],
  notes_heart = array['Pamplemousse', 'Gingembre']::text[],
  notes_base = array['Muguet', 'Musc']::text[],
  concentration = null,
  longevity = '8 h',
  olfactory_family = 'Hespéridée aromatique',
  updated_at = now()
where slug = 'mawj';

update public.products set
  notes_top = array['Gingembre', 'Citron', 'Ananas']::text[],
  notes_heart = array['Lavandin', 'Accord marin', 'Bois de santal']::text[],
  notes_base = array['Bois blanc', 'Mousse', 'Accord cuiré']::text[],
  concentration = null,
  longevity = '8 h',
  olfactory_family = 'Fougère boisée épicée',
  updated_at = now()
where slug = 'omsiah';

update public.products set
  notes_top = array['Agrumes', 'Bergamote', 'Bois de cachemire']::text[],
  notes_heart = array['Lavande', 'Patchouli', 'Notes balsamiques']::text[],
  notes_base = array['Vétiver', 'Mousse de chêne', 'Ambre gris']::text[],
  concentration = null,
  longevity = '8 h',
  olfactory_family = 'Boisée orientale',
  updated_at = now()
where slug = 'nobilty';

update public.products set
  notes_top = array['Fruit de la passion', 'Framboise', 'Safran']::text[],
  notes_heart = array['Rose', 'Café', 'Encens']::text[],
  notes_base = array['Oud', 'Cuir', 'Vanille']::text[],
  concentration = null,
  longevity = '8 h',
  olfactory_family = 'Boisée fruitée',
  updated_at = now()
where slug = 'exotic-oud';

update public.products set
  notes_top = array['Citron', 'Mandarine', 'Pamplemousse', 'Bergamote']::text[],
  notes_heart = array['Caramel', 'Jasmin', 'Bois de cèdre']::text[],
  notes_base = array['Vanille', 'Ambre', 'Musc', 'Bois de santal']::text[],
  concentration = null,
  longevity = '8 h',
  olfactory_family = 'Hespéridée gourmande',
  updated_at = now()
where slug = 'creme-caramel';

update public.products set
  notes_top = array['Mangue', 'Gingembre', 'Citron', 'Rhubarbe']::text[],
  notes_heart = array['Jasmin', 'Violette', 'Praliné', 'Poivre rose']::text[],
  notes_base = array['Bois de cèdre', 'Ambre gris', 'Fève tonka', 'Mousse']::text[],
  concentration = null,
  longevity = '8 h',
  olfactory_family = 'Fruitée florale ambrée',
  updated_at = now()
where slug = 'mango-ice';

update public.products set
  notes_top = array['Café', 'Pomme']::text[],
  notes_heart = array['Jasmin', 'Lavande', 'Accord lacté']::text[],
  notes_base = array['Bois de santal', 'Vanille', 'Musc']::text[],
  concentration = null,
  longevity = '8 h',
  olfactory_family = 'Orientale gourmande',
  updated_at = now()
where slug = 'coffee-note';

update public.products set
  notes_top = array['Bergamote']::text[],
  notes_heart = array['Encens', 'Labdanum', 'Violette']::text[],
  notes_base = array['Cuir', 'Miel', 'Vanille']::text[],
  concentration = null,
  longevity = '8 h',
  olfactory_family = 'Orientale fraîche',
  updated_at = now()
where slug = 'yacht-club';

update public.products set
  notes_top = array['Pomme', 'Notes aquatiques', 'Bergamote']::text[],
  notes_heart = array['Gingembre', 'Menthe verte', 'Vétiver']::text[],
  notes_base = array['Bois de cèdre', 'Mousse de chêne', 'Musc']::text[],
  concentration = null,
  longevity = '8 h',
  olfactory_family = 'Boisée aromatique',
  updated_at = now()
where slug = 'al-qasr';

update public.products set
  notes_top = array['Notes boisées']::text[],
  notes_heart = array['Fleurs blanches', 'Benjoin']::text[],
  notes_base = array['Musc']::text[],
  concentration = null,
  longevity = '8 h',
  olfactory_family = 'Florale épicée',
  updated_at = now()
where slug = 'hamsat-ishq';

update public.products set
  notes_top = array['Rose', 'Fleur de mandarinier', 'Orange']::text[],
  notes_heart = array['Orchidée', 'Freesia', 'Pivoine']::text[],
  notes_base = array['Vanille', 'Musc', 'Bois d’ébène']::text[],
  concentration = null,
  longevity = '8 h',
  olfactory_family = 'Florale fruitée musquée',
  updated_at = now()
where slug = 'hamsat-hob';

update public.products set
  name = 'VANILLA VOYAGE',
  notes_top = array['Caramel', 'Beurre']::text[],
  notes_heart = array['Jasmin', 'Fève tonka', 'Miel']::text[],
  notes_base = array['Vanille', 'Ambre', 'Musc']::text[],
  concentration = null,
  longevity = '8 h',
  olfactory_family = 'Gourmande',
  updated_at = now()
where slug = 'vanilla-voyage';

update public.products set
  notes_top = array['Café', 'Amande douce', 'Lait']::text[],
  notes_heart = array['Réglisse', 'Ambre', 'Fleurs blanches']::text[],
  notes_base = array['Vanille', 'Caramel', 'Notes de noix', 'Musc']::text[],
  concentration = null,
  longevity = '8 h',
  olfactory_family = 'Gourmande',
  updated_at = now()
where slug = 'coffee-blond';

update public.products set
  concentration = null,
  longevity = '8 h',
  olfactory_family = 'Orientale boisée',
  updated_at = now()
where slug = 'al-qasr-gold';

update public.products set
  notes_top = array['Citron', 'Bergamote de Calabre', 'Orange de Sicile']::text[],
  notes_heart = array['Gingembre du Nigeria', 'Néroli de Tunisie', 'Cannelle de Ceylan']::text[],
  notes_base = array['Thé noir de Chine', 'Ambroxan', 'Oliban', 'Bois de gaïac']::text[],
  concentration = null,
  longevity = '8 h',
  olfactory_family = 'Hespéridée aromatique boisée',
  updated_at = now()
where slug = 'celesito-turquoise';

update public.products set
  notes_top = array['Poire', 'Cascalone', 'Ambrette']::text[],
  notes_heart = array['Jasmin égyptien', 'Narcisse', 'Ylang-ylang']::text[],
  notes_base = array['Mousse', 'Patchouli']::text[],
  concentration = null,
  longevity = '8 h',
  olfactory_family = 'Florale fruitée aquatique musquée',
  updated_at = now()
where slug = 'celesto-intense';

update public.products set
  notes_top = array['Mandarine', 'Cassis', 'Cyclamen']::text[],
  notes_heart = array['Poire', 'Cassis', 'Violette']::text[],
  notes_base = array['Musc', 'Vanille de Madagascar', 'Bois de santal']::text[],
  concentration = null,
  longevity = '8 h',
  olfactory_family = 'Florale fruitée',
  updated_at = now()
where slug = 'warda';

update public.products set
  notes_top = array['Zeste de citron', 'Pamplemousse', 'Poivre rose']::text[],
  notes_heart = array['Cèdre', 'Sauge sclarée', 'Gingembre']::text[],
  notes_base = array['Bois de santal', 'Labdanum', 'Ambre', 'Résines']::text[],
  concentration = null,
  longevity = '8 h',
  olfactory_family = 'Hespéridée aromatique boisée',
  updated_at = now()
where slug = 'drift';

update public.products set
  concentration = null,
  longevity = '8 h',
  updated_at = now()
where slug = 'ateeq';

update public.products set
  concentration = null,
  longevity = '3 jours',
  olfactory_family = 'Gourmande',
  updated_at = now()
where slug = 'gissah-marnitique';

update public.products set
  concentration = null,
  longevity = '3 jours',
  updated_at = now()
where slug = 'akoya';

update public.products set
  concentration = null,
  longevity = '3 jours',
  updated_at = now()
where slug = 'beyond-me';

update public.products set
  concentration = null,
  longevity = '3 jours',
  updated_at = now()
where slug = 'helen-legacy';

update public.products set
  concentration = null,
  longevity = '3 jours',
  updated_at = now()
where slug = 'hudson-amora';

update public.products set
  concentration = null,
  longevity = '3 jours',
  updated_at = now()
where slug = 'la-luna-valley';

update public.products set
  concentration = null,
  longevity = '3 jours',
  updated_at = now()
where slug = 'vanilla-latte';

update public.products set
  concentration = null,
  longevity = '3 jours',
  updated_at = now()
where slug = 'brazilian-tobacco';

update public.products set
  concentration = null,
  longevity = '3 jours',
  updated_at = now()
where slug = 'mexican-tobacco';

update public.products set
  concentration = null,
  longevity = '3 jours',
  category_id = (select id from public.categories where slug = 'unisexe'),
  updated_at = now()
where slug = 'jamaican-tobacco';

update public.products set
  concentration = null,
  longevity = '3 jours',
  updated_at = now()
where slug = 'tobacco';

update public.products set
  notes_top = array['Accords doux et frais']::text[],
  notes_heart = array['Musc blanc et nuances florales']::text[],
  notes_base = array['Musc', 'Ambre et accords boisés']::text[],
  concentration = null,
  longevity = '3 jours',
  updated_at = now()
where slug = 'musk-al-qamar';

update public.products set
  notes_top = array['Cannelle', 'Cardamome', 'Fleur d’oranger', 'Bergamote']::text[],
  notes_heart = array['Bourbon', 'Élémi', 'Vanille']::text[],
  notes_base = array['Amande douce', 'Musc', 'Ambroxan', 'Bois de gaïac']::text[],
  concentration = null,
  longevity = '3 jours',
  updated_at = now()
where slug = 'musk-al-shams';

update public.products set
  notes_top = array['Jasmin', 'Ylang-ylang', 'Rose']::text[],
  notes_heart = array['Bois de cèdre', 'Iris', 'Ambre']::text[],
  notes_base = array['Musc', 'Vanille', 'Fève tonka', 'Notes poudrées']::text[],
  concentration = null,
  longevity = '3 jours',
  updated_at = now()
where slug = 'musk-powder';

update public.products set
  notes_top = array['Calypsone', 'Baies rouges', 'Bergamote']::text[],
  notes_heart = array['Lys', 'Ylang-ylang', 'Jasmin']::text[],
  notes_base = array['Meringue', 'Musc', 'Patchouli']::text[],
  concentration = null,
  longevity = '3 jours',
  updated_at = now()
where slug = 'musk-al-fajr';

update public.products set
  notes_top = array['Musc', 'Ambre', 'Fleur de bouleau']::text[],
  notes_heart = array['Daim', 'Lys']::text[],
  notes_base = array['Rose', 'Fève tonka']::text[],
  concentration = null,
  longevity = '3 jours',
  olfactory_family = 'Musquée',
  updated_at = now()
where slug = 'musk-special';

update public.products set
  notes_top = array['Framboise', 'Fleurs d’iris']::text[],
  notes_heart = array['Vanille', 'Fruits rouges']::text[],
  notes_base = array['Musc', 'Notes fruitées']::text[],
  concentration = null,
  longevity = '3 jours',
  olfactory_family = 'Fruitée florale musquée',
  updated_at = now()
where slug = 'musk-raspberry';

update public.products set
  notes_top = array['Lavande', 'Musc']::text[],
  notes_heart = array['Myrrhe']::text[],
  notes_base = array['Fève tonka', 'Vanille', 'Amande']::text[],
  description = 'Musk Al Layl d’Ibraq est un parfum oriental, doux et chaleureux, inspiré par l’atmosphère mystérieuse de la nuit. Il s’ouvre sur une association élégante de lavande et de musc, apportant une sensation douce et apaisante. Son cœur révèle la myrrhe, qui apporte profondeur et caractère à la composition. Enfin, la fève tonka, la vanille et l’amande créent un fond crémeux, légèrement gourmand et enveloppant.',
  description_ar = 'مسك الليل من إبراق هو عطر شرقي ناعم ودافئ، مستوحى من أجواء الليل الهادئة والغامضة. تبدأ تركيبته بمزيج أنيق من الخزامى والمسك، ليمنح إحساسًا ناعمًا ومريحًا. وفي القلب تظهر رائحة المرّ لتضيف عمقًا وشخصية مميزة للعطر. أما القاعدة فتجمع بين حبوب التونكا والفانيليا واللوز، لتمنح العطر لمسة كريمية وحلوة ودافئة.',
  concentration = null,
  longevity = '3 jours',
  olfactory_family = 'Orientale',
  category_id = (select id from public.categories where slug = 'unisexe'),
  updated_at = now()
where slug = 'musk-al-layl';

update public.products set
  notes_top = array['Myrtilles', 'Jasmin']::text[],
  notes_heart = array['Accords fruités', 'Bois de cèdre']::text[],
  notes_base = array['Musc', 'Bois de cachemire']::text[],
  description = 'Musk Blueberry d’Ibraq est un parfum fruité, frais et musqué, qui associe la douceur juteuse de la myrtille à l’élégance du jasmin. Son cœur dévoile de délicats accords fruités accompagnés par le bois de cèdre, apportant une touche chaleureuse et raffinée. En fond, le musc et le bois de cachemire enveloppent la peau d’un sillage doux, propre et sophistiqué.',
  description_ar = 'مسك بلوبيري من إبراق هو عطر فاكهي ومنعش ومسكي، يجمع بين حلاوة التوت الأزرق ورقة الياسمين. يكشف قلب العطر عن نفحات فاكهية ناعمة تمتزج مع خشب الأرز لتمنحه لمسة دافئة وأنيقة. وفي القاعدة، يتناغم المسك مع خشب الكشمير ليترك أثراً عطرياً ناعماً ونظيفاً وراقياً.',
  concentration = null,
  longevity = '3 jours',
  olfactory_family = 'Fruitée musquée',
  updated_at = now()
where slug = 'musk-blueberry';

update public.products set
  notes_top = '{}'::text[],
  notes_heart = '{}'::text[],
  notes_base = '{}'::text[],
  description = null,
  description_ar = null,
  concentration = null,
  longevity = '3 jours',
  updated_at = now()
where slug = 'musk-cardamom';

update public.products set
  notes_top = array['Bois de santal', 'Thé', 'Figue', 'Cardamome']::text[],
  notes_heart = array['Iris', 'Vétiver']::text[],
  notes_base = array['Vanille', 'Fève tonka', 'Patchouli']::text[],
  concentration = 'Eau de Parfum',
  longevity = '3 jours',
  updated_at = now()
where slug = 'white-recent-diamond';

update public.products set
  notes_top = array['Bergamote', 'Mandarine', 'Musc blanc']::text[],
  notes_heart = array['Épices fraîches', 'Citron']::text[],
  notes_base = array['Vanille', 'Ambre']::text[],
  concentration = null,
  longevity = '3 jours',
  updated_at = now()
where slug = 'emerald-soul-diamond';

update public.products set
  notes_top = array['Bergamote', 'Pomme', 'Safran']::text[],
  notes_heart = array['Fleur d’oranger', 'Noix de coco', 'Bois de gaïac']::text[],
  notes_base = array['Vanille', 'Ambre', 'Cashmeran']::text[],
  concentration = 'Eau de Parfum',
  longevity = '3 jours',
  updated_at = now()
where slug = 'nude-coral-diamond';

update public.products set
  notes_top = array['Fleur d’oranger', 'Poire', 'Vanille']::text[],
  notes_heart = array['Poivre rose', 'Jasmin', 'Amande']::text[],
  notes_base = array['Bois de cachemire', 'Bois de cèdre', 'Patchouli']::text[],
  concentration = 'Eau de Parfum',
  longevity = '3 jours',
  updated_at = now()
where slug = 'purple-heart-diamond';

update public.products set
  notes_top = array['Notes aquatiques', 'Cranberry', 'Résine']::text[],
  notes_heart = array['Jasmin', 'Rose', 'Patchouli']::text[],
  notes_base = array['Oud', 'Encens', 'Épices']::text[],
  concentration = null,
  longevity = '3 jours',
  olfactory_family = 'Florale aquatique orientale',
  updated_at = now()
where slug = 'grey-pearl-diamond';

update public.products set
  name = 'BLACK CARBON DIAMOND',
  notes_top = array['Bergamote', 'Safran']::text[],
  notes_heart = array['Rose', 'Pomme', 'Patchouli']::text[],
  notes_base = array['Encens', 'Bois de santal', 'Musc', 'Oud']::text[],
  concentration = 'Eau de Parfum',
  longevity = '3 jours',
  olfactory_family = 'Orientale boisée',
  updated_at = now()
where slug = 'black-carbon-diamond';

update public.products set
  notes_top = array['Bergamote', 'Citron', 'Muguet']::text[],
  notes_heart = array['Vanille', 'Caramel', 'Chocolat']::text[],
  notes_base = array['Vanille', 'Ambre', 'Bois de santal', 'Fève tonka']::text[],
  concentration = null,
  longevity = '8 h',
  olfactory_family = 'Gourmande',
  updated_at = now()
where slug = 'vanilla-aura';

update public.products set
  concentration = null,
  longevity = '8 h',
  updated_at = now()
where slug = 'momento';

update public.products set
  concentration = null,
  longevity = '8 h',
  olfactory_family = 'Boisée aromatique',
  updated_at = now()
where slug = 'atlantic';

update public.products set
  notes_heart = array['Fleurs délicates', 'Notes poudrées']::text[],
  notes_base = array['Musc', 'Bois doux et notes ambrées']::text[],
  concentration = null,
  longevity = '3 jours',
  olfactory_family = 'Florale',
  updated_at = now()
where slug = 'balas-rose';

update public.products set
  notes_top = array['Accords aquatiques', 'Agrumes et notes fraîches']::text[],
  notes_heart = array['Notes aromatiques', 'Fleurs fraîches']::text[],
  notes_base = array['Musc', 'Bois et ambre']::text[],
  concentration = null,
  longevity = '3 jours',
  updated_at = now()
where slug = 'blue-diamond-aqua';

update public.products set
  notes_heart = array['Encens (Luban)', 'Notes résineuses et florales']::text[],
  notes_base = array['Musc', 'Bois précieux et ambre']::text[],
  concentration = null,
  longevity = '8 h',
  olfactory_family = 'Musquée résineuse',
  updated_at = now()
where slug = 'musk-luban';
