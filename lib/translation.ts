import { DEFAULT_LOCALE, LocalizedText, Locale } from "./locale";

/* ------------------------------------------------------------------
   Chaînes bilingues FR / AR.
   Source unique : aucun texte d'interface en dur dans les composants.
------------------------------------------------------------------- */

export const translations = {
  header: {
    announcement: {
      fr: "Livraison partout au Maroc · Paiement à la livraison",
      ar: "توصيل إلى جميع مدن المغرب · الدفع عند الاستلام",
    },
    help: { fr: "Aide", ar: "مساعدة" },
    account: { fr: "Mon compte", ar: "حسابي" },
    favorites: { fr: "Mes favoris", ar: "مفضلتي" },
    search: { fr: "Rechercher", ar: "بحث" },
    cart: { fr: "Panier", ar: "عربة التسوق" },
    language: { fr: "FR | العربية", ar: "FR | العربية" },
    skipToContent: { fr: "Aller au contenu", ar: "الانتقال إلى المحتوى" },
    openMenu: { fr: "Ouvrir le menu", ar: "فتح القائمة" },
    closeMenu: { fr: "Fermer le menu", ar: "إغلاق القائمة" },
    viewAll: { fr: "Tout voir", ar: "عرض الكل" },
    whatsapp: { fr: "WhatsApp", ar: "واتساب" },
    whatsappCta: { fr: "Nous écrire sur WhatsApp", ar: "راسلنا على واتساب" },
    nav: {
      Accueil: { fr: "Accueil", ar: "الرئيسية" },
      Boutique: { fr: "Boutique", ar: "المتجر" },
      "Parfums Designer": { fr: "Parfums Designer", ar: "عطور المصممين" },
      "Parfums de Niche": { fr: "Parfums de Niche", ar: "عطور النيش" },
      "Parfums Arabes": { fr: "Parfums Arabes", ar: "العطور العربية" },
      Coffrets: { fr: "Coffrets", ar: "صناديق الهدايا" },
      Marques: { fr: "Marques", ar: "العلامات" },
      IBRAQ: { fr: "IBRAQ", ar: "IBRAQ" },
    },
  },

  /** Barre de service, tout en haut de l'écran. */
  topbar: {
    delivery: { fr: "Livraison partout au Maroc", ar: "توصيل إلى جميع مدن المغرب" },
    cod: { fr: "Paiement à la livraison", ar: "الدفع عند الاستلام" },
    callUs: { fr: "Appelez-nous", ar: "اتصل بنا" },
  },

  hero: {
    tagline: {
      fr: "Votre parfum… la couronne de votre élégance",
      ar: "عطرك… تاج أناقتك",
    },
    subtitle: {
      fr: "Luxe · Élégance · Raffinement",
      ar: "الفخامة · الأناقة · الرقي",
    },
    description: {
      fr: "Une maison casablancaise qui sélectionne, éprouve et défend des fragrances de haute tenue — issues des plus belles maisons orientales.",
      ar: "دار عطور بالدار البيضاء تختار وتختبر وتدافع عن عطريات عالية الثبات — من أجمل الدور الشرقية.",
    },
    primaryCta: { fr: "Découvrir nos parfums", ar: "اكتشف عطورنا" },
    secondaryCta: { fr: "Meilleures ventes", ar: "الأكثر مبيعًا" },
    selection: { fr: "Sélection du mois", ar: "اختيار الشهر" },
    discover: { fr: "Découvrir", ar: "اكتشف" },
    scroll: { fr: "Défiler", ar: "مرّر" },
  },

  /** Bande de confiance, juste sous le hero. */
  trust: {
    delivery: {
      title: { fr: "Livraison partout au Maroc", ar: "توصيل إلى جميع مدن المغرب" },
      body: {
        fr: "Expédition depuis notre boutique de Casablanca, Oulfa.",
        ar: "الشحن من متجرنا بالدار البيضاء، أولفا.",
      },
    },
    cod: {
      title: { fr: "Paiement à la livraison", ar: "الدفع عند الاستلام" },
      body: {
        fr: "Vous ne payez qu'une fois le colis entre vos mains.",
        ar: "لا تدفع إلا عند استلام الطلب بين يديك.",
      },
    },
    authentic: {
      title: { fr: "Produits authentiques", ar: "منتجات أصلية" },
      body: {
        fr: "Directement issus des maisons ou de leurs distributeurs officiels.",
        ar: "مباشرة من الدور أو من موزعيها الرسميين.",
      },
    },
    support: {
      title: { fr: "Service client", ar: "خدمة العملاء" },
      body: {
        fr: "Conseil sur WhatsApp tous les jours, 10h30 – 23h00.",
        ar: "استشارة عبر واتساب كل يوم، من 10:30 إلى 23:00.",
      },
    },
  },

  /** Grille « Nos catégories ». */
  categories: {
    kicker: { fr: "Explorer", ar: "استكشف" },
    lead: { fr: "Nos", ar: "أقسام" },
    accent: { fr: "catégories", ar: "المتجر" },
    intro: {
      fr: "Six portes d'entrée dans notre univers. Chacune ouvre sur une sélection éprouvée, jamais improvisée.",
      ar: "ستة أبواب إلى عالمنا. كل باب يفتح على اختيار مجرَّب، لا على ارتجال.",
    },
    men: { label: { fr: "Pour Homme", ar: "للرجل" }, hint: { fr: "Boisés · Aromatiques", ar: "خشبية · عطرية" } },
    women: { label: { fr: "Pour Femme", ar: "للمرأة" }, hint: { fr: "Florales · Gourmandes", ar: "زهرية · حلوة" } },
    unisex: { label: { fr: "Unisexe", ar: "للجنسين" }, hint: { fr: "Ambres · Oud", ar: "عنبر · عود" } },
    sets: { label: { fr: "Coffrets", ar: "صناديق الهدايا" }, hint: { fr: "L'art d'offrir", ar: "فنّ الإهداء" } },
    fresh: { label: { fr: "Nouveautés", ar: "الجديد" }, hint: { fr: "Derniers arrivages", ar: "أحدث الوصولات" } },
    deals: { label: { fr: "Promotions", ar: "عروض" }, hint: { fr: "Offres limitées", ar: "عروض محدودة" } },
  },

  /** Sections de la page d'accueil. */
  sections: {
    bestSellers: {
      kicker: { fr: "Les incontournables", ar: "لا غنى عنها" },
      lead: { fr: "Meilleures", ar: "الأكثر" },
      accent: { fr: "ventes", ar: "مبيعًا" },
      intro: {
        fr: "Les parfums que nos clients reprennent. Ceux dont on nous demande la référence dans la rue.",
        ar: "العطور التي يعيد زبناؤنا اقتناءها. تلك التي يُسأل عن اسمها في الشارع.",
      },
      cta: { fr: "Tout voir", ar: "عرض الكل" },
    },
    newArrivals: {
      kicker: { fr: "Arrivages", ar: "وصل حديثًا" },
      lead: { fr: "Les", ar: "أحدث" },
      accent: { fr: "nouveautés", ar: "الإصدارات" },
      intro: {
        fr: "Sélectionnées ce mois-ci, éprouvées avant d'être mises en rayon.",
        ar: "مختارة هذا الشهر، ومجرَّبة قبل عرضها.",
      },
      cta: { fr: "Tous les arrivages", ar: "كل الوصولات" },
    },
    women: {
      kicker: { fr: "Pour elle", ar: "لها" },
      lead: { fr: "Collection", ar: "مجموعة" },
      accent: { fr: "Femme", ar: "المرأة" },
      intro: {
        fr: "Florales lumineuses, gourmandes enveloppantes, chyprées qui ne s'excusent pas.",
        ar: "زهرية مشرقة، حلوة دافئة، وشيبر لا يعتذر عن حضوره.",
      },
      cta: { fr: "Voir la collection", ar: "شاهد المجموعة" },
    },
    men: {
      kicker: { fr: "Pour lui", ar: "له" },
      lead: { fr: "Collection", ar: "مجموعة" },
      accent: { fr: "Homme", ar: "الرجل" },
      intro: {
        fr: "Boisés nets, aromatiques lumineux, ambres qui s'installent au creux du soir.",
        ar: "خشبية صافية، عطرية مضيئة، وعنبر يستقرّ مع المساء.",
      },
      cta: { fr: "Voir la collection", ar: "شاهد المجموعة" },
    },
    unisex: {
      kicker: { fr: "Pour tous", ar: "للجميع" },
      lead: { fr: "Collection", ar: "مجموعة" },
      accent: { fr: "Mixte", ar: "للجنسين" },
      intro: {
        fr: "Les plus belles compositions ne demandent pas votre genre. Elles se portent, tout simplement.",
        ar: "أجمل التركيبات لا تسأل عن جنسك. تُلبس، ببساطة.",
      },
      cta: { fr: "Voir la collection", ar: "شاهد المجموعة" },
    },
  },

  /** Pyramide olfactive — fiche produit. */
  scent: {
    title: { fr: "Notes olfactives", ar: "النوتات العطرية" },
    top: { fr: "Notes de tête", ar: "مقدمة العطر" },
    heart: { fr: "Notes de cœur", ar: "قلب العطر" },
    base: { fr: "Notes de fond", ar: "قاعدة العطر" },
    topHint: { fr: "Les 15 premières minutes", ar: "أول 15 دقيقة" },
    heartHint: { fr: "De 1 à 4 heures", ar: "من ساعة إلى أربع ساعات" },
    baseHint: { fr: "Jusqu'à la fin du sillage", ar: "حتى نهاية الأثر" },
    pending: {
      fr: "Notes bientôt disponibles.",
      ar: "سيتم إضافة النوتات العطرية قريبًا.",
    },
  },

  /** Cartes produit & actions catalogue. */
  product: {
    addToCart: { fr: "Ajouter", ar: "أضف" },
    addedToCart: { fr: "Ajouté au panier", ar: "أُضيف إلى السلة" },
    notifyMe: { fr: "Être averti", ar: "أعلمني" },
    quickView: { fr: "Aperçu rapide", ar: "معاينة سريعة" },
    compare: { fr: "Comparer", ar: "مقارنة" },
    addToWishlist: { fr: "Ajouter aux favoris", ar: "أضف إلى المفضلة" },
    removeFromWishlist: { fr: "Retirer des favoris", ar: "إزالة من المفضلة" },
    inspiredBy: { fr: "dans l'esprit de", ar: "مستوحى من" },
    badgeNew: { fr: "Nouveauté", ar: "جديد" },
    badgeBestSeller: { fr: "Best-seller", ar: "الأكثر مبيعًا" },
    badgeLow: { fr: "Dernières pièces", ar: "آخر القطع" },
    badgeSoon: { fr: "Bientôt", ar: "قريبًا" },
    previous: { fr: "Précédent", ar: "السابق" },
    next: { fr: "Suivant", ar: "التالي" },
    limitedOffer: { fr: "Offre limitée", ar: "عرض محدود" },
    fullSheet: { fr: "Fiche complète", ar: "التفاصيل الكاملة" },
    notifyArrival: { fr: "Être averti de son arrivée", ar: "أعلمني عند التوفر" },
    inWishlist: { fr: "Dans vos favoris", ar: "ضمن مفضلتك" },
    intensity: { fr: "Intensité", ar: "الكثافة" },
    longevity: { fr: "Tenue", ar: "الثبات" },
    projection: { fr: "Projection", ar: "الانتشار" },
    intensityHint: {
      marked: { fr: "Très marquée", ar: "قوية جدًا" },
      assertive: { fr: "Affirmée", ar: "واضحة" },
      moderate: { fr: "Mesurée", ar: "معتدلة" },
    },
    longevityHint: {
      long: { fr: "10 h et plus", ar: "10 ساعات وأكثر" },
      medium: { fr: "7 à 9 heures", ar: "من 7 إلى 9 ساعات" },
      short: { fr: "5 à 7 heures", ar: "من 5 إلى 7 ساعات" },
    },
    projectionHint: {
      strong: { fr: "On vous remarque", ar: "يُلاحظ من حولك" },
      medium: { fr: "Bras de distance", ar: "على مسافة الذراع" },
      close: { fr: "Proche de la peau", ar: "قريب من الجلد" },
    },
    family: { fr: "Famille olfactive", ar: "العائلة العطرية" },
    concentration: { fr: "Concentration", ar: "التركيز" },
    volume: { fr: "Contenance", ar: "الحجم" },
    seasonsLabel: { fr: "Saisons", ar: "المواسم" },
    occasionsLabel: { fr: "Occasions", ar: "المناسبات" },
    houseLabel: { fr: "Maison", ar: "الدار" },
  },

  /** Section Localisation — boutique physique. */
  store: {
    kicker: { fr: "Nous trouver", ar: "أين تجدنا" },
    lead: { fr: "La", ar: "المتجر" },
    accent: { fr: "boutique", ar: "لدينا" },
    intro: {
      fr: "Sentez avant d'acheter. Notre équipe vous reçoit tous les jours, sans rendez-vous.",
      ar: "جرّب قبل الشراء. فريقنا يستقبلك كل يوم، دون موعد مسبق.",
    },
    addressTitle: { fr: "Adresse", ar: "العنوان" },
    hoursTitle: { fr: "Horaires", ar: "ساعات العمل" },
    hours: { fr: "Tous les jours · 10h30 – 23h00", ar: "كل يوم · من 10:30 إلى 23:00" },
    contactTitle: { fr: "Contact", ar: "اتصل بنا" },
    maps: { fr: "Ouvrir dans Google Maps", ar: "افتح في خرائط جوجل" },
    pickup: { fr: "Retrait en magasin possible", ar: "إمكانية الاستلام من المتجر" },
  },

  /** Commande, livraison et règlement. */
  order: {
    kicker: { fr: "Commander", ar: "اطلب الآن" },
    lead: { fr: "Comment", ar: "كيف" },
    accent: { fr: "commander", ar: "تطلب" },
    intro: {
      fr: "Envoyez-nous ces quatre informations sur WhatsApp, nous confirmons votre commande et le montant.",
      ar: "أرسل لنا هذه المعلومات الأربع عبر واتساب، ونؤكد لك الطلب والمبلغ.",
    },
    fieldName: { fr: "Nom complet", ar: "الاسم الكامل" },
    fieldPhone: { fr: "Numéro de téléphone", ar: "رقم الهاتف" },
    fieldAddress: { fr: "Adresse complète", ar: "العنوان الكامل" },
    fieldProduct: { fr: "Produit choisi", ar: "المنتج المختار" },
    whatsappCta: { fr: "Commander sur WhatsApp", ar: "اطلب عبر واتساب" },
    callCta: { fr: "Appeler la boutique", ar: "اتصل بالمتجر" },
    paymentTitle: { fr: "Moyens de règlement", ar: "طرق الدفع" },
    cod: { fr: "Paiement à la livraison", ar: "الدفع عند الاستلام" },
    codHint: {
      fr: "Vous réglez au livreur, à réception du colis.",
      ar: "تدفع لعامل التوصيل عند استلام الطلب.",
    },
    pickup: { fr: "Retrait en magasin", ar: "الاستلام من المتجر" },
    pickupHint: {
      fr: "Casablanca, Oulfa — à côté de Cucina Napoli.",
      ar: "الدار البيضاء، أولفا — بجانب Cucina Napoli.",
    },
  },

  /** Fenêtre de recherche. */
  search: {
    placeholder: {
      fr: "Rechercher un parfum, une note, une marque…",
      ar: "ابحث عن عطر، نوتة، أو دار عطور…",
    },
    ariaLabel: { fr: "Rechercher", ar: "بحث" },
    ariaDialog: { fr: "Recherche", ar: "نافذة البحث" },
    close: { fr: "Fermer la recherche", ar: "إغلاق البحث" },
    frequent: { fr: "Recherches fréquentes", ar: "عمليات بحث شائعة" },
    quickAccess: { fr: "Accès rapide", ar: "روابط سريعة" },
    houses: { fr: "Maisons", ar: "دور العطور" },
    designers: { fr: "Marques de créateurs", ar: "علامات المصممين" },
    seeAll: { fr: "Voir tous les résultats", ar: "عرض جميع النتائج" },
    noResults: {
      fr: "Aucun résultat pour « {q} ». Essayez une note (oud, vanille), une maison ou un parfum de créateur.",
      ar: "لا توجد نتائج لـ «{q}». جرّب نوتة عطرية (عود، فانيليا)، دار عطور، أو اسم عطر مستوحى.",
    },
    resultCount: { fr: "parfum", ar: "عطر" },
    resultCountPlural: { fr: "parfums", ar: "عطور" },
    inspiredByShort: { fr: "dans l'esprit de", ar: "مستوحى من" },
    quickLinks: [
      { label: { fr: "Nouveautés", ar: "الجديد" }, href: "/nouveautes" },
      { label: { fr: "Promotions", ar: "عروض" }, href: "/promotions" },
      { label: { fr: "Coffrets cadeaux", ar: "صناديق الهدايا" }, href: "/coffrets" },
      { label: { fr: "Bientôt disponible", ar: "قريبًا" }, href: "/bientot-disponible" },
      { label: { fr: "Quiz olfactif", ar: "اختبار العطر" }, href: "/quiz" },
      { label: { fr: "Toutes les maisons", ar: "كل دور العطور" }, href: "/maisons" },
    ],
  },

  footer: {
    newsletterTitle: { fr: "Le cercle Achraf", ar: "دائرة أشرف" },
    newsletterDesc: {
      fr: "Avant-premières, arrivages confidentiels et conseils de nos parfumeurs.",
      ar: "عروض حصرية، وصولات سرية، ونصائح من خبراء العطور لدينا.",
    },
  },
} as const;

type Translations = typeof translations;

export const t = <K extends keyof Translations, L extends keyof Translations[K]>(
  section: K,
  key: L,
  locale: Locale,
): string => {
  const sectionValue = translations[section] as Record<string, LocalizedText>;
  const entry = sectionValue[key as string];
  if (!entry) {
    return "";
  }
  const localized = entry as unknown as Partial<Record<Locale, string>>;
  return localized[locale] ?? localized[DEFAULT_LOCALE] ?? "";
};

export const translateNavLabel = (label: string, locale: Locale) => {
  const navLabels = translations.header.nav as Record<string, LocalizedText>;
  return navLabels[label]?.[locale] ?? label;
};

/** Libellés de navigation traduits (colonnes de méga-menu, pied de page). */
export const navColumnTitles: Record<string, LocalizedText> = {
  "Par genre": { fr: "Par genre", ar: "حسب الفئة" },
  "Par univers": { fr: "Par univers", ar: "حسب العالم" },
  "Par famille": { fr: "Par famille", ar: "حسب العائلة" },
  "Nos maisons": { fr: "Nos maisons", ar: "دور العطور لدينا" },
  "Nos marques": { fr: "Nos marques", ar: "علاماتنا" },
  "Marques de créateurs": { fr: "Marques de créateurs", ar: "علامات المصممين" },
  Suite: { fr: "Suite", ar: "المزيد" },
};

export const translateColumnTitle = (title: string, locale: Locale) =>
  navColumnTitles[title]?.[locale] ?? title;

/* ------------------------------------------------------------------
   Libellés de liens — navigation, pied de page.

   Dictionnaire indexé sur le libellé français (la clé, telle qu'écrite
   dans `lib/nav.ts`). Évite de dupliquer la structure de navigation.
   Repli contrôlé : un libellé absent s'affiche en français.
------------------------------------------------------------------- */
export const linkLabels: Record<string, LocalizedText> = {
  // Colonnes du pied de page
  Boutique: { fr: "Boutique", ar: "المتجر" },
  Découvrir: { fr: "Découvrir", ar: "استكشف" },
  Maison: { fr: "Maison", ar: "الدار" },
  Informations: { fr: "Informations", ar: "معلومات" },

  // Boutique
  "Tous les parfums": { fr: "Tous les parfums", ar: "كل العطور" },
  Nouveautés: { fr: "Nouveautés", ar: "الجديد" },
  "Meilleures ventes": { fr: "Meilleures ventes", ar: "الأكثر مبيعًا" },
  Promotions: { fr: "Promotions", ar: "عروض" },
  "Bientôt disponible": { fr: "Bientôt disponible", ar: "قريبًا" },
  "Coffrets cadeaux": { fr: "Coffrets cadeaux", ar: "صناديق الهدايا" },

  // Découvrir
  "Nos maisons": { fr: "Nos maisons", ar: "دور العطور لدينا" },
  "Les inspirations": { fr: "Les inspirations", ar: "مصادر الإلهام" },
  "Le quiz olfactif": { fr: "Le quiz olfactif", ar: "اختبار العطر" },
  "Journal du parfum": { fr: "Journal du parfum", ar: "مجلة العطور" },
  Comparateur: { fr: "Comparateur", ar: "المقارنة" },

  // Maison
  "À propos": { fr: "À propos", ar: "من نحن" },
  "Nous contacter": { fr: "Nous contacter", ar: "اتصل بنا" },
  "Questions fréquentes": { fr: "Questions fréquentes", ar: "الأسئلة الشائعة" },
  "Mon compte": { fr: "Mon compte", ar: "حسابي" },
  "Mes favoris": { fr: "Mes favoris", ar: "مفضلتي" },

  // Informations
  "Livraison & délais": { fr: "Livraison & délais", ar: "التوصيل والآجال" },
  "Retours & échanges": { fr: "Retours & échanges", ar: "الإرجاع والاستبدال" },
  "Paiement sécurisé": { fr: "Paiement sécurisé", ar: "دفع آمن" },
  "Conditions générales": { fr: "Conditions générales", ar: "الشروط العامة" },
  Confidentialité: { fr: "Confidentialité", ar: "الخصوصية" },
};

export const translateLinkLabel = (label: string, locale: Locale) =>
  linkLabels[label]?.[locale] ?? label;

/** Page Contact. */
export const contactCopy = {
  kicker: { fr: "Parlons-en", ar: "تواصل معنا" },
  lead: { fr: "Nous", ar: "راسلنا" },
  accent: { fr: "écrire", ar: "" },
  intro: {
    fr: "Une question sur un parfum, une commande, un conseil ? Nous répondons nous-mêmes — pas de service client externalisé, pas de réponse automatique.",
    ar: "سؤال عن عطر، طلب، أو نصيحة؟ نجيبك نحن بشخصنا — لا مراكز اتصال خارجية، لا ردود آلية.",
  },
  subjectLabel: { fr: "Sujet", ar: "الموضوع" },
  subjects: {
    conseil: { fr: "Conseil pour choisir un parfum", ar: "نصيحة لاختيار عطر" },
    commande: { fr: "Suivi de commande", ar: "متابعة الطلب" },
    retour: { fr: "Retour ou échange", ar: "إرجاع أو استبدال" },
    dispo: { fr: "Disponibilité d'une référence", ar: "توفر منتج" },
    pro: { fr: "Commande professionnelle / entreprise", ar: "طلب مهني / شركة" },
    autre: { fr: "Autre", ar: "أخرى" },
  },
  nameLabel: { fr: "Votre nom", ar: "اسمك" },
  emailLabel: { fr: "Votre e-mail", ar: "بريدك الإلكتروني" },
  messageLabel: { fr: "Votre message", ar: "رسالتك" },
  messageHint: {
    fr: "Plus vous êtes précis, plus notre réponse sera utile.",
    ar: "كلما كنت أكثر دقة، كانت إجابتنا أكثر فائدة.",
  },
  send: { fr: "Envoyer le message", ar: "إرسال الرسالة" },
  privacy: {
    fr: "Vos données servent uniquement à vous répondre. Elles ne sont ni revendues ni utilisées à des fins publicitaires.",
    ar: "بياناتك تُستخدم فقط للرد عليك. لا تُباع ولا تُستخدم لأغراض إعلانية.",
  },
  sentTitle: { fr: "Message bien reçu", ar: "تم استلام رسالتك" },
  sentBody: {
    fr: "Nous vous répondons sous 24 heures ouvrées. Pour une réponse immédiate, WhatsApp reste le plus rapide.",
    ar: "سنرد عليك خلال 24 ساعة عمل. للرد الفوري، واتساب هو الأسرع.",
  },
  openWhatsapp: { fr: "Ouvrir WhatsApp", ar: "فتح واتساب" },
  writeAnother: { fr: "Écrire un autre message", ar: "إرسال رسالة أخرى" },
  storeTitle: { fr: "La boutique", ar: "المتجر" },
  addressLabel: { fr: "Adresse", ar: "العنوان" },
  hoursLabel: { fr: "Horaires", ar: "ساعات العمل" },
  phoneLabel: { fr: "Téléphone", ar: "الهاتف" },
  emailContactLabel: { fr: "E-mail", ar: "البريد الإلكتروني" },
  writeWhatsapp: { fr: "Écrire sur WhatsApp", ar: "راسلنا على واتساب" },
  replyTime: { fr: "Réponse sous une heure en journée", ar: "رد خلال ساعة خلال النهار" },
  findUs: { fr: "Nous trouver", ar: "أين تجدنا" },
  openMaps: { fr: "Ouvrir dans Google Maps →", ar: "افتح في خرائط جوجل ←" },
  pickupNote: { fr: "✦ Retrait de commande possible en magasin", ar: "✦ إمكانية الاستلام من المتجر" },
  errName: { fr: "Votre nom, s'il vous plaît", ar: "اسمك من فضلك" },
  errEmail: { fr: "E-mail invalide", ar: "بريد إلكتروني غير صالح" },
  errMessage: { fr: "Quelques mots de plus nous aideraient", ar: "بضع كلمات إضافية ستساعدنا" },
  toastError: { fr: "Vérifiez le formulaire", ar: "تحقق من النموذج" },
  toastSuccess: { fr: "Message envoyé", ar: "تم إرسال الرسالة" },
  toastSuccessBody: { fr: "Nous répondons sous 24 h ouvrées.", ar: "سنرد خلال 24 ساعة عمل." },
} as const;

/** Page FAQ. */
export const faqCopy = {
  kicker: { fr: "Aide", ar: "مساعدة" },
  lead: { fr: "Questions", ar: "الأسئلة" },
  accent: { fr: "fréquentes", ar: "الشائعة" },
  intro: {
    fr: "Les questions que l'on nous pose vraiment, avec des réponses complètes. Si la vôtre n'y est pas, écrivez-nous — nous l'ajouterons.",
    ar: "الأسئلة التي يطرحها زبناؤنا فعلًا، مع إجابات وافية. إن لم تجد سؤالك، راسلنا — سنضيفه.",
  },
  tableOfContents: { fr: "Sommaire", ar: "الفهرس" },
  notFound: { fr: "Vous ne trouvez pas ?", ar: "لم تجد ما تبحث عنه؟" },
  notFoundBody: {
    fr: "Notre équipe répond tous les jours, sous une heure en journée.",
    ar: "فريقنا يجيب كل يوم، خلال ساعة في النهار.",
  },
  groups: {
    "Nos produits": { fr: "Nos produits", ar: "منتجاتنا" },
    Livraison: { fr: "Livraison", ar: "التوصيل" },
    Paiement: { fr: "Paiement", ar: "الدفع" },
    Retours: { fr: "Retours", ar: "الإرجاع" },
    Conseils: { fr: "Conseils", ar: "نصائح" },
    Commande: { fr: "Commande", ar: "الطلب" },
  },
  helpLinks: {
    quiz: { title: { fr: "Le quiz olfactif", ar: "اختبار العطر" }, body: { fr: "Trouvez votre parfum en six questions.", ar: "اعثر على عطرك في ست أسئلة." } },
    journal: { title: { fr: "Le journal", ar: "المجلة" }, body: { fr: "Conseils, guides et tendances par notre équipe.", ar: "نصائح وأدلة وصيحات من فريقنا." } },
    contact: { title: { fr: "Nous contacter", ar: "اتصل بنا" }, body: { fr: "Une question précise ? Écrivez-nous.", ar: "سؤال محدد؟ راسلنا." } },
    discover: { fr: "Découvrir", ar: "اكتشف" },
  },
} as const;

/** Page Boutique / ShopClient. */
export const shopCopy = {
  title: { fr: "La boutique", ar: "المتجر" },
  intro: {
    fr: "Fragrances orientales sélectionnées et éprouvées. Filtrez par famille, par saison, ou par le parfum de créateur que vous cherchez à retrouver.",
    ar: "عطريات شرقية مختارة ومجرَّبة. صفّي حسب العائلة، الموسم، أو العطر المستوحى.",
  },
  sorts: {
    pertinence: { fr: "Pertinence", ar: "الأنسب" },
    populaire: { fr: "Les plus populaires", ar: "الأكثر شعبية" },
    nouveau: { fr: "Nouveautés d'abord", ar: "الأحدث أولًا" },
    "prix-asc": { fr: "Prix croissant", ar: "السعر تصاعديًا" },
    "prix-desc": { fr: "Prix décroissant", ar: "السعر تنازليًا" },
    note: { fr: "Mieux notés", ar: "الأعلى تقييمًا" },
  },
  filters: { fr: "Filtres", ar: "تصفية" },
  filterBy: { fr: "Filtrer", ar: "تصفية" },
  sortBy: { fr: "Trier", ar: "ترتيب" },
  resetFilters: { fr: "Réinitialiser", ar: "إعادة تعيين" },
  allFilters: { fr: "Tous les filtres", ar: "كل الفلاتر" },
  closeFilters: { fr: "Fermer", ar: "إغلاق" },
  searchPlaceholder: { fr: "Rechercher…", ar: "بحث…" },
  priceLabel: { fr: "Prix", ar: "السعر" },
  genderLabel: { fr: "Genre", ar: "الفئة" },
  familyLabel: { fr: "Famille olfactive", ar: "العائلة العطرية" },
  houseLabel: { fr: "Maison", ar: "الدار" },
  designerLabel: { fr: "Dans l'esprit de", ar: "مستوحى من" },
  seasonLabel: { fr: "Saison", ar: "الموسم" },
  concentrationLabel: { fr: "Concentration", ar: "التركيز" },
  promoLabel: { fr: "Promotion", ar: "عرض خاص" },
  promoOnly: { fr: "Articles en promotion uniquement", ar: "عروض خاصة فقط" },
  resultUnit: { fr: "parfum", ar: "عطر" },
  noResult: { fr: "Aucun parfum ne correspond à votre sélection.", ar: "لا توجد عطور تطابق اختيارك." },
  noResultHint: { fr: "Essayez de modifier vos critères ou réinitialisez les filtres.", ar: "جرّب تغيير معايير البحث أو أعد تعيين الفلاتر." },
  priceBands: {
    "0-300": { fr: "Moins de 300 MAD", ar: "أقل من 300 درهم" },
    "300-400": { fr: "300 – 400 MAD", ar: "300 – 400 درهم" },
    "400-500": { fr: "400 – 500 MAD", ar: "400 – 500 درهم" },
    "500+": { fr: "Plus de 500 MAD", ar: "أكثر من 500 درهم" },
  },
  genders: {
    homme: { fr: "Pour homme", ar: "للرجل" },
    femme: { fr: "Pour femme", ar: "للمرأة" },
    mixte: { fr: "Unisexe", ar: "للجنسين" },
  },
  seasons: {
    Printemps: { fr: "Printemps", ar: "الربيع" },
    Été: { fr: "Été", ar: "الصيف" },
    Automne: { fr: "Automne", ar: "الخريف" },
    Hiver: { fr: "Hiver", ar: "الشتاء" },
  },
  concentrations: {
    extrait: { fr: "Extrait de Parfum", ar: "مستخلص العطر" },
    edp: { fr: "Eau de Parfum", ar: "ماء العطر" },
  },
  gridView: { fr: "Vue grille", ar: "عرض شبكي" },
  listView: { fr: "Vue liste", ar: "عرض قائمة" },
} as const;

/** Page À propos. */
export const aboutCopy = {
  since: { fr: "Depuis 2019 · Casablanca", ar: "منذ 2019 · الدار البيضاء" },
  manifestLead: { fr: "Le parfum ne se vend pas.", ar: "العطر لا يُباع." },
  manifestAccent: { fr: "Il se transmet.", ar: "بل يُنقل." },
  manifestBody: {
    fr: "Nous avons commencé avec dix flacons et un carnet de notes. Aujourd'hui,",
    ar: "بدأنا بعشرة فلاكون ودفتر ملاحظات. اليوم،",
  },
  manifestBodyEnd: {
    fr: "références et cinq maisons partenaires — mais la méthode n'a pas changé : on sent, on discute, on conseille. Le reste suit.",
    ar: "مرجعًا وخمس دور شريكة — لكن المنهج لم يتغير: نشم، نناقش، ننصح. والباقي يتبع.",
  },
  counters: {
    refs: { fr: "références au catalogue", ar: "مرجعًا في الكتالوج" },
    houses: { fr: "maisons partenaires", ar: "دور شريكة" },
    orders: { fr: "commandes livrées", ar: "طلب تم توصيله" },
    years: { fr: "de sélection", ar: "من الاختيار" },
  },
  historyKicker: { fr: "Notre histoire", ar: "قصتنا" },
  historyLead: { fr: "Sept ans, cinq", ar: "سبع سنوات، خمس" },
  historyAccent: { fr: "étapes", ar: "مراحل" },
  historyBody: {
    fr: "Rien de spectaculaire — juste une accumulation lente d'essais, de conversations et de flacons qu'on a refusé de référencer.",
    ar: "لا شيء مذهل — مجرد تراكم بطيء من التجارب والمحادثات والفلاكون التي رفضنا إدراجها.",
  },
  timeline: [
    {
      year: "2019",
      title: { fr: "Une passion, un carnet", ar: "شغف ودفتر" },
      body: {
        fr: "Achraf commence à importer quelques flacons pour ses proches. Le carnet de notes olfactives qui deviendra notre base de données existe déjà.",
        ar: "يبدأ أشرف في استيراد بعض الفلاكون لأقاربه. دفتر الملاحظات العطرية الذي سيصبح قاعدة بياناتنا موجود بالفعل.",
      },
    },
    {
      year: "2021",
      title: { fr: "La première boutique", ar: "المتجر الأول" },
      body: {
        fr: "Ouverture de notre boutique à Oulfa, Casablanca. On y sent avant d'acheter — c'était l'idée fondatrice, elle n'a pas bougé.",
        ar: "افتتاح متجرنا بأولفا، الدار البيضاء. يُجرَّب العطر قبل الشراء — كانت هذه الفكرة الأساسية، ولم تتغير.",
      },
    },
    {
      year: "2023",
      title: { fr: "Cinq maisons partenaires", ar: "خمس دور شريكة" },
      body: {
        fr: "Accords directs avec RiiFFS, Nusuk et Riviera de Milán. Fin des intermédiaires, début de la traçabilité complète.",
        ar: "اتفاقيات مباشرة مع RiiFFS و Nusuk و Riviera de Milán. نهاية الوسطاء، وبداية التتبع الكامل.",
      },
    },
    {
      year: "2025",
      title: { fr: "La livraison partout au Maroc", ar: "التوصيل في جميع أنحاء المغرب" },
      body: {
        fr: "Casablanca, Rabat, Marrakech, Tanger, Fès… le catalogue devient accessible dans tout le pays sous 72 heures.",
        ar: "الدار البيضاء، الرباط، مراكش، طنجة، فاس… أصبح الكتالوج متاحًا في جميع أنحاء البلاد خلال 72 ساعة.",
      },
    },
    {
      year: "2026",
      title: { fr: "Le catalogue en ligne", ar: "الكتالوج الرقمي" },
      body: {
        fr: "Ce site. Toutes les fiches, toutes les références olfactives, tous les avis — la boutique, sans les murs.",
        ar: "هذا الموقع. جميع الفيش، جميع المراجع العطرية، جميع الآراء — المتجر، بدون جدران.",
      },
    },
  ],
  valuesKicker: { fr: "Nos valeurs", ar: "قيمنا" },
  valuesLead: { fr: "Trois règles qu'on ne", ar: "ثلاث قواعد لا" },
  valuesAccent: { fr: "négocie pas", ar: "نتنازل عنها" },
  values: [
    {
      title: { fr: "La transparence avant la vente", ar: "الشفافية قبل البيع" },
      body: {
        fr: "Nous indiquons qui a créé chaque parfum et à quoi il se rapproche. Nous ne laissons jamais croire qu'un flacon est ce qu'il n'est pas. C'est plus lent à vendre, mais on ne le vend qu'une fois pour de mauvaises raisons.",
        ar: "نوضح من صنع كل عطر وما يشبهه. لا ندع أحدًا يعتقد أن الفلاكون شيء لا يكونه. البيع يكون أبطأ، لكننا لا نبيع لأسباب خاطئة.",
      },
    },
    {
      title: { fr: "Testé, pas seulement acheté", ar: "مجرَّب، لا مجرد مشترى" },
      body: {
        fr: "Chaque référence est portée une semaine complète par un membre de l'équipe avant d'entrer au catalogue. Les notes de tenue et de projection que vous lisez sont les nôtres, pas celles du fournisseur.",
        ar: "يُلبَس كل مرجع أسبوعًا كاملًا من قِبل أحد أفراد الفريق قبل إدراجه في الكتالوج. ملاحظات الثبات والانتشار التي تقرأها هي ملاحظاتنا، لا ملاحظات المورد.",
      },
    },
    {
      title: { fr: "Le conseil plutôt que le volume", ar: "النصيحة فوق الكمية" },
      body: {
        fr: "Si un parfum ne vous correspond pas, nous vous le disons — quitte à ne rien vendre ce jour-là. Notre chiffre d'affaires vient des clients qui reviennent, pas de ceux qui passent une fois.",
        ar: "إن لم يناسبك العطر، نخبرك بذلك — حتى لو لم نبع شيئًا في ذلك اليوم. رقم أعمالنا يأتي من الزبناء العائدين، لا المارين.",
      },
    },
  ],
  missionKicker: { fr: "Notre mission", ar: "مهمتنا" },
  missionTitle: {
    fr: "Rendre la belle parfumerie accessible — sans mentir sur ce qu'elle est",
    ar: "جعل العطور الراقية في متناول الجميع — دون الكذب على ما هي عليه",
  },
  missionBody: {
    fr: "Un parfum de créateur coûte entre 1 500 et 4 000 dirhams au Maroc. Pour beaucoup, c'est un budget qu'on ne met pas dans un flacon. Les maisons orientales proposent des compositions d'une qualité réelle à un cinquième du prix. Notre travail, c'est de trier — et de le dire honnêtement.",
    ar: "يكلف عطر المصمم بين 1500 و4000 درهم بالمغرب. للكثيرين، هذا مبلغ لا يُوضع في فلاكون. الدور الشرقية تقدم تركيبات ذات جودة حقيقية بخمس الثمن. عملنا هو الانتقاء — وقول ذلك بصدق.",
  },
  visionKicker: { fr: "Notre vision", ar: "رؤيتنا" },
  visionTitle: {
    fr: "Que « parfum oriental » cesse d'être un second choix",
    ar: "أن يتوقف «العطر الشرقي» عن كونه خيارًا ثانيًا",
  },
  visionBody: {
    fr: "La parfumerie du Golfe a mille ans d'avance sur l'Occident en matière d'oud, d'ambre et de résines. Elle mérite d'être présentée comme telle : pas comme une alternative bon marché, mais comme une tradition qui a ses propres chefs-d'œuvre.",
    ar: "عطور الخليج لها ألف عام من التقدم على الغرب في العود والعنبر والراتنجات. تستحق أن تُقدَّم على هذا النحو: لا كبديل رخيص، بل كتقليد له روائعه الخاصة.",
  },
  partnersKicker: { fr: "Nos partenaires", ar: "شركاؤنا" },
  partnersLead: { fr: "Les maisons que nous", ar: "الدور التي" },
  partnersAccent: { fr: "représentons", ar: "نمثّلها" },
  storeKicker: { fr: "La boutique", ar: "المتجر" },
  storeLead: { fr: "Venez", ar: "تعال" },
  storeAccent: { fr: "sentir", ar: "وشمّ" },
  storeBody: {
    fr: "Tout notre catalogue est disponible à l'essai. Prenez le temps : le parfum change en trente minutes, et c'est à ce moment-là qu'on sait vraiment. Nous n'avons jamais pressé personne.",
    ar: "الكتالوج كاملًا متاح للتجربة. خذ وقتك: يتغير العطر في ثلاثين دقيقة، وهذه هي اللحظة التي نعرف فيها حقًا. لم نستعجل أحدًا قط.",
  },
  visitUs: { fr: "Nous rendre visite", ar: "زيارتنا" },
  seeCatalog: { fr: "Voir le catalogue", ar: "مشاهدة الكتالوج" },
} as const;

/** Pied de page — bloc lettre d'information, mentions, réassurance. */
export const footerCopy = {
  about: {
    fr: "Maison de parfums à Casablanca. Nous sélectionnons, éprouvons et défendons des fragrances de haute tenue issues des meilleures maisons orientales.",
    ar: "دار عطور بالدار البيضاء. نختار ونختبر وندافع عن عطريات عالية الثبات من أفضل الدور الشرقية.",
  },
  circleTitle: { fr: "Le cercle", ar: "دائرة" },
  circleAccent: { fr: "Achraf", ar: "أشرف" },
  circleBody: {
    fr: "Avant-premières, arrivages confidentiels et conseils de nos parfumeurs. Une lettre par mois, jamais plus.",
    ar: "عروض حصرية، وصولات خاصة، ونصائح من خبراء العطور لدينا. رسالة واحدة شهريًا، لا أكثر.",
  },
  emailLabel: { fr: "Votre adresse e-mail", ar: "بريدك الإلكتروني" },
  emailPlaceholder: { fr: "votre@email.com", ar: "بريدك@مثال.com" },
  submit: { fr: "Je m'inscris", ar: "اشترك" },
  privacy: {
    fr: "Désinscription en un clic. Vos données restent chez nous.",
    ar: "إلغاء الاشتراك بنقرة واحدة. بياناتك تبقى لدينا.",
  },
  invalidEmail: { fr: "Adresse e-mail invalide", ar: "بريد إلكتروني غير صالح" },
  welcomeTitle: { fr: "Bienvenue dans le cercle", ar: "مرحبًا بك في الدائرة" },
  thanks: { fr: "Merci, vous y êtes.", ar: "شكرًا لك، أنت الآن معنا." },
  confirmed: {
    fr: "Votre inscription est confirmée.",
    ar: "تم تأكيد اشتراكك.",
  },
  openDaily: { fr: "Ouvert tous les jours", ar: "مفتوح كل يوم" },
  ourHouses: { fr: "Nos maisons", ar: "دور العطور لدينا" },
  rights: { fr: "Tous droits réservés.", ar: "جميع الحقوق محفوظة." },
  disclaimer: {
    fr: "Les noms de marques de créateurs cités le sont à titre de référence olfactive. Achraf Parfum n'est affilié à aucune de ces maisons.",
    ar: "أسماء علامات المصممين المذكورة ترد كمرجع عطري فقط. أشرف بارفان غير تابع لأي من هذه الدور.",
  },
} as const;
