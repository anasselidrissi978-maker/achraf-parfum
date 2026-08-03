import type { Review } from "@/lib/types";

/** Avis vitrine — à remplacer par la source réelle (Judge.me, Loox, avis vérifiés). */
export const featuredReviews: Review[] = [
  {
    id: "r1",
    author: "Yasmine B.",
    city: "Casablanca",
    rating: 5,
    date: "2026-07-12",
    title: "Je ne pensais pas que ça tiendrait autant",
    body: "J'ai acheté Samah Pearl après avoir hésité des semaines. Mise le matin, je la sentais encore le soir en rentrant. Ma sœur m'a demandé la référence trois fois. Le conseil en boutique a fait la différence — on m'a fait essayer trois flacons avant de trancher.",
    verified: true,
  },
  {
    id: "r2",
    author: "Mehdi A.",
    city: "Rabat",
    rating: 5,
    date: "2026-06-28",
    title: "Enfin une alternative honnête",
    body: "Je cherchais quelque chose dans l'esprit d'Aventus sans y mettre 3 000 dirhams. Ana Al Awwal Blanc fait le travail, et la fiche produit était claire sur ce que c'était — pas de promesse exagérée. Livré en 48 h à Rabat.",
    verified: true,
  },
  {
    id: "r3",
    author: "Salma T.",
    city: "Marrakech",
    rating: 4,
    date: "2026-07-03",
    title: "Le coffret était magnifique",
    body: "Commandé pour l'anniversaire de ma mère. L'emballage était soigné, avec un mot écrit à la main. Elle a adoré. Je retire une étoile parce que la livraison a pris un jour de plus que prévu.",
    verified: true,
  },
  {
    id: "r4",
    author: "Omar E.",
    city: "Tanger",
    rating: 5,
    date: "2026-05-19",
    title: "Le quiz m'a bluffé",
    body: "Je n'y croyais pas, mais les trois suggestions correspondaient exactement à ce que j'aime. J'ai pris Imperial Noir. Sillage énorme, un peu trop pour le bureau — à réserver au soir.",
    verified: true,
  },
  {
    id: "r5",
    author: "Nawal K.",
    city: "Fès",
    rating: 5,
    date: "2026-07-21",
    title: "Service client irréprochable",
    body: "Je m'étais trompée de référence. Un message WhatsApp, et l'échange a été réglé en deux jours sans discussion. C'est rare.",
    verified: true,
  },
  {
    id: "r6",
    author: "Karim L.",
    city: "Casablanca",
    rating: 5,
    date: "2026-06-08",
    title: "Ma troisième commande",
    body: "J'y vais maintenant les yeux fermés. Golden Elixir Reserve est devenu ma signature d'hiver. Le fond cognac-vanille est vraiment beau, ça ne sent pas le sucre bon marché.",
    verified: true,
  },
];

export const productReviewPool: Omit<Review, "id">[] = [
  {
    author: "Hind M.",
    city: "Casablanca",
    rating: 5,
    date: "2026-07-15",
    title: "Exactement ce que j'espérais",
    body: "Le départ est franc, puis ça s'adoucit après vingt minutes. Tenue d'environ huit heures sur peau sèche. Rapport qualité-prix imbattable.",
    verified: true,
  },
  {
    author: "Anas R.",
    city: "Agadir",
    rating: 4,
    date: "2026-06-30",
    title: "Très bon, avec une réserve",
    body: "La composition est réussie et le flacon très joli. Sur moi la projection retombe assez vite les deux premières heures, puis se stabilise. Je vaporise trois fois plutôt que deux.",
    verified: true,
  },
  {
    author: "Ghita S.",
    city: "Rabat",
    rating: 5,
    date: "2026-07-08",
    title: "Compliments garantis",
    body: "Trois personnes m'ont demandé ce que je portais la première semaine. C'est le genre de parfum qu'on remarque sans qu'il soit envahissant.",
    verified: true,
  },
  {
    author: "Youssef B.",
    city: "Meknès",
    rating: 5,
    date: "2026-05-27",
    title: "Fidèle à la description",
    body: "J'apprécie que la fiche indique clairement la référence olfactive. On sait ce qu'on achète. Livraison rapide, flacon bien protégé.",
    verified: true,
  },
  {
    author: "Imane D.",
    city: "Tétouan",
    rating: 4,
    date: "2026-07-19",
    title: "Parfait pour la saison",
    body: "Léger sans être fade. Je le porte au bureau tous les jours. Un peu discret pour le soir, mais c'est ce que je cherchais.",
    verified: true,
  },
];

/** Distribution déterministe des avis par produit. */
export function reviewsFor(slug: string, count: number): Review[] {
  let h = 0;
  for (let i = 0; i < slug.length; i++) h = (h * 31 + slug.charCodeAt(i)) >>> 0;
  const n = Math.min(productReviewPool.length, Math.max(2, count % 5 || 3));
  return Array.from({ length: n }, (_, i) => {
    const src = productReviewPool[(h + i) % productReviewPool.length];
    return { ...src, id: `${slug}-${i}` };
  });
}
