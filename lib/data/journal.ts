import type { Locale } from "../locale";
import { journalAr } from "./journal-ar";

export interface Article {
  slug: string;
  category: "Conseils" | "Guides" | "Tendances" | "Coulisses";
  title: string;
  excerpt: string;
  date: string;
  modified?: string;
  readTime: number;
  cover: string;
  author: string;
  body: ({ h?: string; p?: string; quote?: string; list?: string[] })[];
}

/** Original guides. Commercial claims are limited to the current public catalog. */
export const articles = [
  {
    slug: "choisir-parfum-gissah-maroc" as const, category: "Guides", title: "Parfums GISSAH au Maroc : comment comparer les références ?",
    excerpt: "Un guide pour choisir un parfum GISSAH selon ses notes, son format et les informations de sa fiche avant de commander au Maroc.",
    date: "2026-12-05", readTime: 4, cover: "https://mvcmlaxgzbabueakbdga.supabase.co/storage/v1/object/public/product-images/akoya/78b84555-a545-4b8e-857e-48882707008f.webp", author: "Achraf Parfum",
    body: [
      { p: "Pour choisir un parfum GISSAH, partez d'une référence précise plutôt que du seul nom de la maison. Les fiches publiées chez Achraf Parfum permettent de comparer les informations disponibles pour chaque flacon. La sélection, les formats et les prix peuvent évoluer : vérifiez toujours la fiche actuelle avant de commander." },
      { h: "Commencer par les notes que vous aimez" }, { p: "L'ouverture donne la première impression, le cœur révèle le caractère et le fond accompagne la fin de l'évolution. Sur la fiche d'AKOYA, par exemple, la framboise, l'orange et la bergamote apparaissent en tête ; le caramel, la lavande et le jasmin au cœur ; le patchouli, le santal et le cuir au fond. Cette combinaison peut vous servir de repère pour comparer une autre référence GISSAH, sans supposer que deux parfums de la même maison sentent pareil." },
      { h: "Comparer le produit réellement proposé" }, { p: "Lisez le nom complet, la contenance et les photos de chaque fiche. Un même nom peut exister en plusieurs formats chez différents vendeurs : comparez le volume affiché avant de comparer les prix. Si une donnée manque, demandez une précision à la boutique au lieu de déduire la contenance ou la concentration d'une autre offre." },
      { h: "Vérifier le prix et la commande au Maroc" }, { p: "Le prix à retenir est celui de la fiche au moment de la commande. Vérifiez aussi la disponibilité et les frais indiqués dans le récapitulatif. Achraf Parfum propose le paiement à la livraison ; les modalités détaillées figurent sur les pages de livraison et de retour du site." },
      { h: "Choisir avec un conseil personnalisé" }, { p: "Si vous hésitez entre deux GISSAH, envoyez leurs noms ou leurs liens à la boutique et précisez les notes que vous aimez, votre usage et le format recherché. Vous pouvez également demander conseil à la parfumerie Achraf Parfum à Oulfa, Casablanca, avant votre visite." },
    ],
  },
  {
    slug: "choisir-parfum-arabe-maroc" as const, category: "Guides", title: "Comment choisir un parfum arabe au Maroc ?",
    excerpt: "Notes, format, prix et disponibilité : une méthode concrète pour comparer les parfums arabes avant de commander au Maroc.",
    date: "2026-12-04", readTime: 5, cover: "/img/products/ateeq/hero.jpg", author: "Achraf Parfum",
    body: [
      { p: "Un parfum arabe ne correspond pas à une seule odeur. Le catalogue réunit des compositions fraîches, florales, boisées, ambrées ou gourmandes. Commencez par ce que vous aimez porter, puis comparez des références précises au lieu de choisir uniquement selon une étiquette." },
      { h: "Partir de vos habitudes" }, { p: "Notez deux parfums que vous appréciez et ce qui vous plaît en eux : une ouverture fraîche, un cœur floral, un fond boisé ou une douceur vanillée. Sur les fiches des produits, regardez les notes réellement renseignées. Si elles manquent, demandez conseil plutôt que de supposer la composition." },
      { h: "Comparer marque, format et concentration" }, { p: "Vérifiez le nom exact du produit et de sa marque, puis la contenance indiquée en millilitres. Eau de parfum et extrait désignent des catégories de concentration, mais ne garantissent pas une durée de tenue identique sur toutes les peaux." },
      { h: "Vérifier les conditions de commande" }, { p: "Consultez le prix et la disponibilité affichés sur chaque fiche avant de commander. Chez Achraf Parfum, le paiement se fait à la livraison. Les frais et délais dépendent de la destination et du nombre d'articles éligibles ; le récapitulatif de commande affiche les frais applicables." },
      { h: "Comparer plusieurs maisons" }, { p: "Parcourez les collections IBRAQ, Maison Asrar, Riiffs, GISSAH et Gulf Orchid présentes dans la boutique. Ouvrez deux ou trois fiches, comparez leurs informations et contactez l'équipe si une caractéristique essentielle n'est pas renseignée." },
    ],
  },
  {
    slug: "reconnaitre-parfum-original-maroc" as const, category: "Guides", title: "Reconnaître un parfum original au Maroc : les vérifications utiles",
    excerpt: "Identité de la marque, flacon, fiche produit et vendeur : les points à vérifier sans se fier à un seul détail.",
    date: "2026-12-04", readTime: 5, cover: "/img/products/areebah/hero.jpg", author: "Achraf Parfum",
    body: [
      { p: "Aucun signe isolé ne prouve à lui seul l'authenticité d'un parfum. Un emballage différent ou une variation de couleur peut avoir plusieurs explications. Pour acheter avec plus de confiance, comparez les informations du vendeur et celles de la référence réellement proposée." },
      { h: "Identifier la référence exacte" }, { p: "Relevez le nom du parfum, sa marque, sa contenance et sa concentration. Vérifiez que ces informations correspondent à la fiche et aux photos du flacon. Une mention de ressemblance olfactive ne signifie pas que le produit est fabriqué par la marque citée en comparaison." },
      { h: "Examiner les informations commerciales" }, { p: "Un vendeur doit pouvoir préciser le prix, la disponibilité, les conditions de livraison et la procédure à suivre en cas de produit incorrect ou défectueux. Avant de commander, lisez aussi les conditions de retour publiées sur le site." },
      { h: "Ne pas surinterpréter un code" }, { p: "Un code-barres ou un numéro de lot peut aider à identifier une référence, mais son absence sur une photo ou sa présence sur un emballage ne constitue pas une preuve suffisante. Si vous avez un doute, demandez des photos complémentaires du produit proposé." },
      { h: "Conserver les preuves de commande" }, { p: "Gardez la confirmation de commande et photographiez le produit reçu avant de l'ouvrir si vous constatez une anomalie. Contactez rapidement la boutique avec la référence et des images pour que le cas soit examiné." },
    ],
  },
  {
    slug: "faire-tenir-son-parfum" as const, category: "Conseils", title: "Comment faire tenir son parfum plus longtemps ?",
    excerpt: "Peau, application et conservation : des gestes simples pour mieux profiter d’une fragrance, sans promesse de durée universelle.",
    date: "2026-07-18", modified: "2026-11-29", readTime: 4, cover: "/img/products/prive-noir/hero.jpg", author: "Achraf Parfum",
    body: [
      { p: "La tenue d’un parfum varie selon la formule, la peau, la météo et les habitudes d’application. Une fragrance discrète sur une personne peut être plus présente sur une autre. Il est donc plus utile d’observer son évolution que de se fier à une durée annoncée comme universelle." },
      { h: "Préparer la peau" }, { p: "Une peau propre et hydratée offre une base régulière. Une crème non parfumée peut éviter que ses propres notes ne se mélangent à celles du parfum. Laissez-la pénétrer avant de vaporiser." },
      { h: "Appliquer sans saturer" }, { p: "Vaporisez sur une ou deux zones, puis laissez sécher. Évitez de frotter les poignets : ce geste modifie surtout la façon dont l’ouverture est perçue. Si vous parfumez un vêtement, testez d’abord une zone peu visible pour éviter une tache." },
      { h: "Observer le fond" }, { p: "Les notes de tête s’estompent généralement avant les notes de fond. Revenez au parfum après plusieurs heures pour juger ce qui reste réellement. Notre guide des familles olfactives vous aide à reconnaître les accords qui vous plaisent." },
      { h: "Conserver le flacon" }, { p: "Rangez-le fermé, à l’abri de la lumière directe et des fortes variations de température. Pour comparer plusieurs concentrations ou formats, consultez les fiches des parfums disponibles dans la boutique." },
    ],
  },
  {
    slug: "comprendre-familles-olfactives" as const, category: "Guides", title: "Comprendre les familles olfactives pour choisir un parfum",
    excerpt: "Florales, boisées, ambrées, fraîches : un vocabulaire simple pour lire les fiches parfum et comparer les compositions.",
    date: "2026-06-24", modified: "2026-11-29", readTime: 5, cover: "/img/products/ateeq/hero.jpg", author: "Achraf Parfum",
    body: [
      { p: "Une famille olfactive décrit le caractère dominant d’un parfum. Ce n’est pas une règle stricte : une même fragrance peut associer des fleurs, des bois et des épices. Ces familles servent de point de départ pour explorer le catalogue." },
      { h: "Florales et fruitées" }, { p: "Rose, jasmin, fleur d’oranger ou fruits peuvent être lumineux, poudrés, frais ou gourmands selon les notes qui les entourent. Regardez le cœur et le fond avant de conclure qu’un parfum floral ressemble à un autre." },
      { h: "Boisées et aromatiques" }, { p: "Cèdre, santal, vétiver, herbes et épices apportent des impressions très différentes. Un bois sec peut rester discret ; un accord boisé ambré peut paraître plus enveloppant." },
      { h: "Ambrées, musquées et gourmandes" }, { p: "Vanille, résines, muscs ou notes sucrées donnent souvent une sensation de chaleur ou de douceur. La présence d’agrumes ou de fleurs peut alléger l’ensemble." },
      { h: "Comparer concrètement" }, { p: "Choisissez deux parfums d’une même famille dans la boutique et lisez leurs notes de tête, de cœur et de fond. Vous verrez vite ce qui les rapproche et ce qui change sur la peau." },
    ],
  },
  {
    slug: "parfum-alternatif-ce-qu-il-faut-savoir" as const, category: "Guides", title: "Parfum alternatif : comprendre la marque et la référence olfactive",
    excerpt: "Comment distinguer le produit vendu d’une comparaison de senteur et lire une fiche parfum sans confusion.",
    date: "2026-05-30", modified: "2026-11-29", readTime: 4, cover: "/img/products/areebah/hero.jpg", author: "Achraf Parfum",
    body: [
      { p: "Certaines fiches mentionnent une création connue pour aider à situer un accord olfactif. Cette comparaison ne désigne pas le fabricant du produit proposé. La marque, le nom du parfum et son flacon sont indiqués séparément." },
      { h: "Commencer par la marque du produit" }, { p: "Vérifiez le nom de la maison, la contenance et les photos de la référence que vous recevrez. Ces informations sont plus utiles qu’une comparaison approximative pour identifier le produit." },
      { h: "Lire les notes comme des repères" }, { p: "Deux parfums peuvent partager une famille ambrée ou boisée sans évoluer de la même façon. La concentration, les matières, la peau et l’intensité modifient l’expérience. Une mention « dans l’esprit de » ne promet donc pas une copie exacte." },
      { h: "Demander avant de commander" }, { p: "Si le nom d’une marque ou l’origine d’une référence n’est pas clair, écrivez à Achraf Parfum avec le lien de la fiche. Nous pouvons vous orienter vers les produits actuellement disponibles." },
    ],
  },
  {
    slug: "offrir-un-parfum-sans-se-tromper" as const, category: "Conseils", title: "Comment choisir un parfum à offrir ?",
    excerpt: "Un guide pratique pour choisir un parfum cadeau à partir des goûts de la personne, de l’occasion et du format souhaité.",
    date: "2026-07-02", modified: "2026-11-29", readTime: 4, cover: "/img/products/warda/hero.jpg", author: "Achraf Parfum",
    body: [
      { p: "Offrir un parfum est plus simple lorsqu’on part d’un indice concret. Une photo d’un flacon déjà aimé, le nom d’une note appréciée ou une préférence entre frais et chaleureux donnent une direction plus fiable qu’une catégorie « homme » ou « femme » seule." },
      { h: "Identifier un favori" }, { p: "Relevez le nom de la marque et du parfum que la personne porte souvent. Comparez ensuite sa famille olfactive à celles des références disponibles. Un accord proche offre une découverte mesurée ; un accord contrasté sera plus audacieux." },
      { h: "Penser à l’usage" }, { p: "Pour une utilisation quotidienne, demandez si la personne aime les sillages discrets ou marqués. Pour une occasion particulière, un accord plus enveloppant peut convenir, mais le goût personnel reste le meilleur guide." },
      { h: "Vérifier le format" }, { p: "Consultez la contenance et la présentation sur la fiche. Ne supposez pas qu’un coffret ou un décant est disponible : seuls les produits publiés dans la boutique peuvent être commandés sur le site." },
      { h: "Poser la question du retour" }, { p: "Avant d’acheter un cadeau, contactez la boutique pour connaître les conditions de retour ou d’échange applicables à la référence choisie." },
    ],
  },
  {
    slug: "tendances-parfum-2026" as const, category: "Tendances", title: "Parfum en 2026 : comment explorer au-delà des étiquettes",
    excerpt: "Parfums mixtes, muscs, bois et accords gourmands : des pistes de découverte sans chiffres de vente inventés.",
    date: "2026-07-25", modified: "2026-11-29", readTime: 4, cover: "/img/products/hulm/hero.jpg", author: "Achraf Parfum",
    body: [
      { p: "Les goûts changent et les catégories traditionnelles disent peu de choses sur l’odeur réelle. Pour choisir en 2026, il est plus utile de regarder les notes et la concentration que de suivre une tendance annoncée sans contexte." },
      { h: "Les parfums mixtes" }, { p: "Le catalogue Achraf Parfum comprend des références classées mixtes. Cela signifie simplement qu’elles peuvent être découvertes sans se limiter à une étiquette de genre. Comparez leurs notes : certaines sont fraîches, d’autres boisées ou ambrées." },
      { h: "Musc, bois et gourmand" }, { p: "Ces mots recouvrent des styles variés. Un musc peut paraître propre ou poudré ; un bois, sec ou crémeux ; un gourmand, léger ou intense. Les accords associés comptent autant que la note mise en avant." },
      { h: "Faire son propre choix" }, { p: "Utilisez les filtres de la boutique pour sélectionner une marque ou une famille, puis lisez plusieurs fiches. Demandez conseil si vous souhaitez comparer deux références précises." },
    ],
  },
  {
    slug: "conserver-ses-parfums" as const, category: "Conseils", title: "Comment conserver ses parfums ?",
    excerpt: "Lumière, chaleur et fermeture du flacon : les principaux réflexes pour préserver une fragrance.",
    date: "2026-06-11", modified: "2026-11-29", readTime: 3, cover: "/img/products/elyssia-scarlet/hero.jpg", author: "Achraf Parfum",
    body: [
      { p: "Un parfum évolue au fil du temps. La lumière directe, la chaleur et les variations répétées de température peuvent accélérer cette évolution. Quelques habitudes simples permettent de limiter ces facteurs." },
      { h: "Choisir un endroit stable" }, { p: "Un placard fermé dans une pièce tempérée est généralement préférable à une fenêtre ou à une salle de bain chaude. Garder la boîte d’origine peut aussi protéger le flacon de la lumière." },
      { h: "Bien refermer" }, { p: "Replacez le capuchon et évitez de laisser le flacon ouvert. Si vous utilisez un petit format de voyage, choisissez un contenant propre et adapté au parfum." },
      { h: "Surveiller les changements" }, { p: "Une modification marquée de couleur ou d’odeur mérite d’être vérifiée avant application. La durée de conservation varie selon la formule et les conditions de stockage ; aucun nombre d’années ne vaut pour tous les parfums." },
    ],
  },
  {
    slug: "parfum-mixte-comment-choisir" as const, category: "Guides", title: "Parfum mixte : comment choisir selon les notes ?",
    excerpt: "Un parfum mixte ne décrit pas une seule odeur. Découvrez comment comparer son ouverture, son cœur et son fond.",
    date: "2026-11-29", readTime: 4, cover: "/img/products/ateeq/hero.jpg", author: "Achraf Parfum",
    body: [
      { p: "Le mot « mixte » décrit une façon de classer le parfum, pas sa senteur. Deux références mixtes peuvent être très différentes : l’une fraîche et aromatique, l’autre ambrée et douce. La bonne question est donc : quelles notes avez-vous envie de porter ?" },
      { h: "Lire les trois temps" }, { p: "La tête donne la première impression, le cœur développe le caractère, et le fond reste souvent le plus longtemps perceptible. Si vous aimez l’ouverture mais pas le fond, la fragrance risque de moins vous convenir au quotidien." },
      { h: "Comparer des accords" }, { p: "Dans la collection mixte d’Achraf Parfum, comparez deux références par leurs notes dominantes, leur concentration et leur format. Les photos et la marque de chaque produit sont indiquées sur sa fiche." },
      { h: "Tester ou demander conseil" }, { p: "Si vous avez déjà un favori, transmettez son nom sur WhatsApp. Une comparaison par notes permet de trouver une piste parmi les références disponibles, sans promettre une équivalence parfaite." },
    ],
  },
  {
    slug: "eau-de-parfum-ou-extrait" as const, category: "Guides", title: "Eau de parfum ou extrait : que signifie l’étiquette ?",
    excerpt: "Concentration, volume et notes : trois informations différentes à lire avant de choisir un parfum.",
    date: "2026-11-29", readTime: 4, cover: "/img/products/prive-blue/hero.jpg", author: "Achraf Parfum",
    body: [
      { p: "Les termes eau de parfum et extrait renvoient à des catégories de concentration. Ils ne donnent pas, à eux seuls, le pourcentage exact de chaque flacon ni une durée de tenue garantie. La formule complète compte autant que l’étiquette." },
      { h: "La concentration n’est pas le volume" }, { p: "Une indication en millilitres précise la quantité dans le flacon. Une mention EDP ou extrait décrit plutôt le type de composition. Comparez ces informations séparément pour éviter de confondre intensité et taille." },
      { h: "Observer la composition" }, { p: "Les notes de tête, de cœur et de fond vous disent davantage sur le profil olfactif. Deux extraits peuvent sentir totalement différemment, et une eau de parfum peut être plus présente qu’un autre extrait selon la formule." },
      { h: "Choisir selon l’usage" }, { p: "Lisez la fiche du produit et demandez une précision si la concentration n’y est pas indiquée. Pour une utilisation quotidienne, votre préférence personnelle reste plus importante qu’une catégorie seule." },
    ],
  },
  {
    slug: "tester-un-parfum-sur-peau" as const, category: "Conseils", title: "Tester un parfum sur papier puis sur peau",
    excerpt: "Comment passer de la première impression à un choix plus sûr avant d’acheter une fragrance.",
    date: "2026-11-29", readTime: 4, cover: "/img/products/majestic-rose/hero.jpg", author: "Achraf Parfum",
    body: [
      { p: "Une touche de papier permet de comparer plusieurs parfums rapidement. Elle ne remplace pas un essai sur peau, où la perception et l’évolution peuvent être différentes." },
      { h: "Première sélection sur papier" }, { p: "Notez le nom de chaque parfum sur sa touche et sentez-les à quelques minutes d’intervalle. Écartez ceux dont l’ouverture ne vous plaît pas, puis revenez aux autres après un moment." },
      { h: "Essai sur peau" }, { p: "Testez une ou deux références retenues sur des zones distinctes. Laissez sécher et observez le cœur puis le fond avant de décider. Évitez de superposer plusieurs parfums au même endroit." },
      { h: "Comparer chez Achraf Parfum" }, { p: "Vérifiez les références disponibles dans la boutique et contactez-nous pour toute question sur un produit précis ou sur les possibilités d’essai en magasin." },
    ],
  },
  {
    slug: "lire-les-notes-d-un-parfum" as const, category: "Guides", title: "Comment lire les notes d’un parfum ?",
    excerpt: "Agrumes au départ, fleurs au cœur, bois au fond : comprendre l’évolution d’une fragrance dans le temps.",
    date: "2026-11-29", readTime: 4, cover: "/img/products/imperial-blue/hero.jpg", author: "Achraf Parfum",
    body: [
      { p: "Une pyramide olfactive organise les notes en tête, cœur et fond. Elle sert de guide pour anticiper le style d’un parfum, sans reproduire exactement l’expérience sur votre peau." },
      { h: "Notes de tête" }, { p: "Elles forment souvent la première impression. Les agrumes, les herbes ou certaines épices y apportent de la vivacité. Leur présence ne signifie pas que le parfum restera frais tout au long de la journée." },
      { h: "Notes de cœur" }, { p: "Elles donnent une grande partie du caractère de la fragrance après l’ouverture. Les fleurs, les fruits ou les épices peuvent y prendre une place plus nette." },
      { h: "Notes de fond" }, { p: "Bois, résines, muscs ou vanille peuvent structurer la fin de l’évolution. Un parfum ouvert sur les agrumes peut donc devenir chaud ou doux ensuite. Comparez les trois niveaux sur les fiches des produits disponibles." },
    ],
  },
] satisfies readonly Article[];

export const journalCategories = [...new Set(articles.map((article) => article.category))];
export type ArticleSlug = (typeof articles)[number]["slug"];

export function getArticle(slug: string, locale: Locale = "fr"): Article | undefined {
  const article = articles.find((item) => item.slug === slug);
  if (!article) return undefined;
  return locale === "ar" ? { ...article, ...journalAr[article.slug], author: "أشرف بارفان" } : article;
}

export const articleCategory = (category: Article["category"], locale: Locale) =>
  locale === "fr" ? category : ({
    Conseils: "نصائح", Guides: "أدلة", Tendances: "اتجاهات", Coulisses: "من داخل المتجر",
  })[category];
