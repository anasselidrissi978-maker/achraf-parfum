export interface Article {
  slug: string;
  category: "Conseils" | "Guides" | "Tendances" | "Coulisses";
  title: string;
  excerpt: string;
  date: string;
  readTime: number;
  cover: string;
  author: string;
  /** Corps en blocs simples — rendu par le composant Article. */
  body: ({ h?: string; p?: string; quote?: string; list?: string[] })[];
}

export const articles: Article[] = [
  {
    slug: "faire-tenir-son-parfum",
    category: "Conseils",
    title: "Pourquoi votre parfum ne tient pas — et comment y remédier",
    excerpt:
      "Ce n'est presque jamais la faute du parfum. Sept gestes qui changent tout, testés en boutique sur des centaines de clients.",
    date: "2026-07-18",
    readTime: 6,
    cover: "/img/products/prive-gold/hero.jpg",
    author: "L'équipe Achraf Parfum",
    body: [
      {
        p: "« Il ne tient pas sur moi. » C'est la phrase que nous entendons le plus souvent. Dans neuf cas sur dix, le parfum n'est pas en cause : c'est la manière dont il est porté.",
      },
      { h: "1. Une peau sèche ne retient rien" },
      {
        p: "Le parfum a besoin de gras pour s'accrocher. Sur une peau déshydratée, les molécules s'évaporent presque aussitôt. Appliquez une crème neutre — non parfumée — sur les zones où vous vaporisez, cinq minutes avant. Vous gagnerez facilement deux heures de tenue.",
      },
      { h: "2. Vous frottez vos poignets" },
      {
        p: "Le geste est presque universel, et il est contre-productif. La friction chauffe et casse les notes de tête, qui disparaissent alors en quelques minutes au lieu de se déployer. Vaporisez, puis laissez sécher à l'air.",
      },
      { h: "3. Vous vaporisez trop près" },
      {
        p: "À moins de dix centimètres, le parfum se dépose en gouttelettes concentrées au lieu de se diffuser en voile. Tenez le flacon à quinze ou vingt centimètres.",
      },
      { h: "4. Vous oubliez les vêtements" },
      {
        p: "Les fibres retiennent le parfum bien plus longtemps que la peau. Une vaporisation sur le col ou l'écharpe et votre sillage traverse la journée. Prudence toutefois avec la soie et les tissus clairs : certains fonds ambrés peuvent tacher.",
      },
      { h: "5. Vous vous êtes habitué·e" },
      {
        p: "L'anosmie de familiarité : votre cerveau filtre les odeurs constantes. Vous ne sentez plus votre parfum alors que les autres, eux, le sentent parfaitement. Demandez à quelqu'un avant de conclure qu'il a disparu.",
      },
      { h: "6. La concentration ne correspond pas à votre attente" },
      {
        p: "Une eau de toilette tient trois à cinq heures. Une eau de parfum, six à huit. Un extrait, huit à douze. Si vous attendez une tenue de soirée, prenez un extrait — cela coûte plus cher au flacon, mais moins cher à l'usage.",
      },
      { h: "7. Vous conservez mal vos flacons" },
      {
        p: "La salle de bain est le pire endroit possible : chaleur, humidité, variations de température. Un parfum bien conservé — armoire fermée, à l'abri de la lumière — tient plusieurs années. Mal conservé, il tourne en six mois.",
      },
      {
        quote:
          "Le meilleur parfum du monde mal appliqué tiendra moins qu'un parfum correct bien appliqué.",
      },
      {
        p: "Un dernier point : la chimie de peau existe vraiment. Un parfum qui tient dix heures sur votre ami peut en tenir quatre sur vous. C'est pour cela que nous faisons essayer avant d'acheter, et que nous glissons un échantillon dans chaque commande.",
      },
    ],
  },
  {
    slug: "comprendre-familles-olfactives",
    category: "Guides",
    title: "Les familles olfactives, expliquées simplement",
    excerpt:
      "Boisé, chypré, fougère, oriental : le vocabulaire de la parfumerie n'est pas fait pour vous exclure. Voici la carte.",
    date: "2026-06-24",
    readTime: 8,
    cover: "/img/products/goodness-oud-greatness/hero.jpg",
    author: "L'équipe Achraf Parfum",
    body: [
      {
        p: "Comprendre les familles olfactives, c'est passer de « j'aime bien celui-là » à « je sais ce que j'aime ». C'est aussi le meilleur moyen d'éviter les achats regrettés.",
      },
      { h: "Les florales" },
      {
        p: "La famille la plus vaste. Une florale peut être solaire (fleur d'oranger, tubéreuse), verte (muguet, jacinthe) ou poudrée (iris, violette). Si l'on vous dit qu'un parfum sent « la fleur », demandez laquelle : l'écart entre une rose et une tubéreuse est immense.",
      },
      { h: "Les boisées" },
      {
        p: "Cèdre, santal, vétiver, patchouli. Longtemps considérées comme masculines, elles sont aujourd'hui parmi les plus portées par tous. Le bois apporte de la structure : c'est souvent lui qui reste en fin de journée.",
      },
      { h: "Les orientales ou ambrées" },
      {
        p: "Vanille, benjoin, encens, épices, résines. C'est la signature de la parfumerie du Golfe — chaleureuse, enveloppante, faite pour durer. La plupart des parfums de nos maisons appartiennent à cette famille ou la croisent.",
      },
      { h: "Les chyprées" },
      {
        p: "Une structure inventée par Coty en 1917 : agrumes en tête, fleurs au cœur, mousse de chêne et patchouli au fond. C'est l'élégance un peu sévère, celle qui ne cherche pas à plaire immédiatement.",
      },
      { h: "Les fougères" },
      {
        p: "Lavande, coumarine, mousse. Le socle de la parfumerie masculine classique. Curieusement, la fougère ne sent pas la fougère : la plante est inodore.",
      },
      { h: "Les gourmandes" },
      {
        p: "Apparues dans les années 1990. Vanille, caramel, praline, café. Le risque est l'écœurement — les meilleures gourmandes gardent toujours une amertume ou un bois en contrepoint.",
      },
      { h: "Les aquatiques et aromatiques" },
      {
        p: "Notes marines, agrumes, menthe, romarin. Les parfums de l'été et du quotidien. Leur défaut : ils tiennent rarement plus de quatre heures sans un fond boisé pour les ancrer.",
      },
      {
        quote:
          "Personne n'aime une famille entière. On aime des accords précis, à l'intérieur de familles différentes.",
      },
      {
        p: "Notre conseil : notez les trois parfums que vous avez le plus aimés dans votre vie, regardez leur famille sur leur fiche. Le motif apparaît presque toujours.",
      },
    ],
  },
  {
    slug: "parfum-alternatif-ce-qu-il-faut-savoir",
    category: "Guides",
    title: "Parfums alternatifs : ce qu'il faut savoir avant d'acheter",
    excerpt:
      "Contrefaçon, dupe, inspiration, création originale : quatre choses très différentes que le marché confond volontiers.",
    date: "2026-05-30",
    readTime: 7,
    cover: "/img/products/ana-al-awwal-blanc/hero.jpg",
    author: "L'équipe Achraf Parfum",
    body: [
      {
        p: "Le marché marocain du parfum est plein de vocabulaire flou. Clarifions, parce que la différence est importante — pour votre argent comme pour votre peau.",
      },
      { h: "La contrefaçon" },
      {
        p: "Un flacon qui imite l'emballage, le logo et le nom d'une marque de créateur. C'est illégal, et souvent dangereux : les contrefacteurs n'ont aucune obligation de respecter les normes IFRA sur les allergènes. Nous n'en vendons pas, et nous vous déconseillons formellement d'en acheter.",
      },
      { h: "Le dupe" },
      {
        p: "Un parfum qui cherche à reproduire une formule existante, souvent vendu sous une référence numérotée sans nom propre. Ce n'est pas illégal — une formule de parfum n'est pas brevetable — mais la qualité est très variable et la marque n'a généralement aucune identité.",
      },
      { h: "La création originale à référence olfactive" },
      {
        p: "C'est ce que nous vendons. Des maisons comme RiiFFS ou Nusuk créent leurs propres parfums, avec leurs propres noms, flacons et formules. Certains accords évoquent des créations connues — c'est assumé et c'est ce que nous indiquons sur chaque fiche.",
      },
      { h: "La création originale sans référence" },
      {
        p: "Des parfums qui ne cherchent à ressembler à rien. Aswaad, Malika, Hulm : ils existent pour eux-mêmes. Ce sont souvent les plus intéressants pour un nez qui commence à savoir ce qu'il aime.",
      },
      {
        quote:
          "Une formule de parfum n'est pas protégeable. C'est le nom, le flacon et l'emballage qui le sont — et c'est là que passe la ligne entre l'inspiration et la contrefaçon.",
      },
      { h: "Comment reconnaître un vendeur sérieux" },
      {
        list: [
          "Il nomme la maison qui a créé le parfum, pas seulement la référence dont il s'inspire.",
          "Il ne prétend jamais vendre l'original à prix cassé.",
          "Il vous laisse sentir avant d'acheter, ou vous envoie un échantillon.",
          "Il accepte les retours sur les flacons scellés.",
          "Il peut vous montrer une facture d'achat auprès du distributeur.",
        ],
      },
      {
        p: "Si un vendeur coche ces cinq cases, vous pouvez lui faire confiance. Sinon, passez votre chemin — le parfum est un produit qui touche la peau, ce n'est pas le domaine où faire des économies douteuses.",
      },
    ],
  },
  {
    slug: "offrir-un-parfum-sans-se-tromper",
    category: "Conseils",
    title: "Offrir un parfum sans se tromper",
    excerpt:
      "Le cadeau le plus personnel qui soit — et le plus risqué. Notre méthode en cinq questions.",
    date: "2026-07-02",
    readTime: 5,
    cover: "/img/products/samah-royale/hero.jpg",
    author: "L'équipe Achraf Parfum",
    body: [
      {
        p: "Offrir un parfum, c'est offrir une idée de quelqu'un. C'est précisément ce qui rend le geste beau — et périlleux. Voici comment nous procédons en boutique quand quelqu'un arrive sans idée.",
      },
      { h: "1. Que porte-t-elle ou porte-t-il déjà ?" },
      {
        p: "La question la plus utile. Prenez une photo du flacon, ou notez le nom. Nous retrouvons la famille olfactive et proposons quelque chose de la même veine — ou son opposé assumé si la personne aime changer.",
      },
      { h: "2. Comment s'habille cette personne ?" },
      {
        p: "Les préférences vestimentaires et olfactives se recoupent plus souvent qu'on ne croit. Quelqu'un qui porte du lin beige et des coupes simples ira rarement vers une tubéreuse opulente.",
      },
      { h: "3. Quel moment de la journée ?" },
      {
        p: "Un parfum de bureau et un parfum de soirée ne se choisissent pas de la même manière. Si vous ne savez pas, prenez quelque chose de portable en journée : le risque est plus faible.",
      },
      { h: "4. Quel niveau de risque acceptez-vous ?" },
      {
        p: "Un coffret découverte ou un pack de plusieurs contenances réduit le risque : la personne trouvera au moins un flacon qui lui plaît. Un flacon unique, c'est plus beau à offrir, mais plus engageant.",
      },
      { h: "5. La personne pourra-t-elle échanger ?" },
      {
        p: "Chez nous, oui, tant que le flacon est scellé — et nous ne facturons pas l'échange. Précisez-le à la personne : cela enlève toute gêne.",
      },
      {
        quote:
          "Le meilleur cadeau parfum n'est pas celui qui surprend le plus. C'est celui que la personne finit son flacon.",
      },
      {
        p: "Nous emballons gratuitement, masquons le prix sur le bon de livraison et joignons un mot écrit à la main si vous le souhaitez. Il suffit de le préciser au moment de la commande.",
      },
    ],
  },
  {
    slug: "tendances-parfum-2026",
    category: "Tendances",
    title: "Ce que sentent les Marocains en 2026",
    excerpt:
      "Ce que nos ventes disent des goûts qui changent : le retour du oud chez les jeunes, la percée des gourmands salés, la fin du tout-frais.",
    date: "2026-07-25",
    readTime: 6,
    cover: "/img/products/samah-onyx/hero.jpg",
    author: "L'équipe Achraf Parfum",
    body: [
      {
        p: "Nous vendons du parfum à Casablanca depuis assez longtemps pour voir les cycles. Voici ce que nos chiffres et nos conversations en boutique racontent de cette année.",
      },
      { h: "Le oud revient — mais pas comme avant" },
      {
        p: "Pendant quinze ans, le oud était le parfum des générations précédentes : dense, fumé, réservé aux grandes occasions. Il revient chez les vingt-cinq / trente-cinq ans, mais dans des versions allégées, croisées avec de la rose ou du fruit. C'est notre catégorie qui progresse le plus vite.",
      },
      { h: "Le gourmand salé s'installe" },
      {
        p: "Vanille + sel, caramel + amande amère, pistache. Ce que la parfumerie de niche a lancé il y a trois ans arrive maintenant en volume. Les clientes de moins de trente ans le demandent nommément.",
      },
      { h: "Le tout-frais recule" },
      {
        p: "Les aquatiques purs se vendent moins qu'il y a cinq ans, sauf en plein été. La clientèle veut de la tenue — et un aquatique sans fond boisé ne tient pas.",
      },
      { h: "L'unisexe devient la norme" },
      {
        p: "Un tiers de nos ventes concerne des références que nous classons unisexe. Les clients ne demandent presque plus « un parfum pour homme » : ils demandent un parfum qui leur plaît.",
      },
      { h: "La transparence devient un argument d'achat" },
      {
        p: "C'est le changement le plus net. Il y a trois ans, les clients ne posaient pas de questions sur l'origine. Aujourd'hui, ils demandent qui a fabriqué le parfum, où, et par rapport à quoi il se situe. C'est une bonne nouvelle pour tout le monde.",
      },
      {
        quote:
          "Un client informé achète moins souvent, mais il revient. C'est exactement ce que nous voulons.",
      },
    ],
  },
  {
    slug: "conserver-ses-parfums",
    category: "Conseils",
    title: "Conserver ses parfums : la salle de bain est votre ennemie",
    excerpt:
      "Un flacon bien conservé tient dix ans. Mal conservé, il tourne en six mois. Cinq règles simples.",
    date: "2026-06-11",
    readTime: 4,
    cover: "/img/products/elyssia-scarlet/hero.jpg",
    author: "L'équipe Achraf Parfum",
    body: [
      {
        p: "Le parfum est une solution alcoolique instable. Trois facteurs le dégradent : la lumière, la chaleur et l'oxygène. Voici comment les tenir à distance.",
      },
      { h: "La lumière" },
      {
        p: "Les UV cassent les molécules aromatiques. Un flacon posé sur un rebord de fenêtre perd sa tête en quelques semaines et vire au brun. Rangez vos parfums dans un placard fermé — ou gardez la boîte d'origine, elle est faite pour ça.",
      },
      { h: "La chaleur" },
      {
        p: "L'idéal se situe entre quinze et vingt degrés, avec le moins de variation possible. C'est exactement ce que la salle de bain n'offre pas : douches chaudes, humidité, écarts de vingt degrés par jour.",
      },
      { h: "L'oxygène" },
      {
        p: "Chaque ouverture fait entrer de l'air. Les flacons à vaporisateur sont bien mieux protégés que les flacons à bouchon. Évitez surtout de transvaser dans un contenant de voyage non hermétique — vous oxydez le parfum en quelques jours.",
      },
      { h: "Le mouvement" },
      {
        p: "Un flacon secoué en permanence — dans un sac, une voiture — vieillit plus vite. Si vous emportez un parfum, prenez un vaporisateur de voyage rempli à ras bord et utilisé rapidement.",
      },
      { h: "Le réfrigérateur ?" },
      {
        p: "L'idée circule beaucoup. En pratique, c'est inutile et parfois contre-productif : les variations de température à chaque ouverture de porte annulent le bénéfice. Un placard sombre à température stable fait mieux.",
      },
      {
        quote:
          "Si votre parfum a changé de couleur ou sent le vernis à l'ouverture, il a tourné. Ce n'est pas récupérable.",
      },
    ],
  },
];

export const journalCategories = [...new Set(articles.map((a) => a.category))];

export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);
