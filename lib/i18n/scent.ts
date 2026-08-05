import type { Locale } from "../locale";

/* ------------------------------------------------------------------
   Vocabulaire olfactif — français / arabe.

   Le catalogue (`lib/data/catalog.json`) stocke ses termes en français :
   c'est la clé. Ce module les traduit à l'affichage, sans dupliquer la
   base produit et sans toucher aux données.

   Repli contrôlé : un terme absent du dictionnaire s'affiche tel quel
   (jamais de texte faux, jamais de trou). `missingScentTerms()` liste
   ce qui reste à traduire.
------------------------------------------------------------------- */

type Dict = Record<string, string>;

/** Les 110 matières présentes dans le catalogue. */
export const NOTE_AR: Dict = {
  Agrumes: "الحمضيات",
  Aldéhydes: "الألدهيدات",
  Amande: "اللوز",
  Ambre: "العنبر",
  "Ambre blanc": "العنبر الأبيض",
  "Ambre gris": "العنبر الرمادي",
  Ambrette: "المسك النباتي",
  Ambroxan: "الأمبروكسان",
  Ananas: "الأناناس",
  Basilic: "الريحان",
  Bergamote: "البرغموت",
  "Bergamote de Calabre": "برغموت كالابريا",
  "Bois ambrés": "الأخشاب العنبرية",
  "Bois blonds": "الأخشاب الفاتحة",
  "Bois de cèdre": "خشب الأرز",
  "Bois de chêne": "خشب البلوط",
  "Bois de gaïac": "خشب الغاياك",
  "Bois de oud": "خشب العود",
  "Bois de santal": "خشب الصندل",
  "Bois secs": "الأخشاب الجافة",
  Bouleau: "خشب البتولا",
  Cacao: "الكاكاو",
  Cachemire: "الكشمير",
  Café: "القهوة",
  Cannelle: "القرفة",
  Caramel: "الكراميل",
  Cardamome: "الهيل",
  Cassis: "الكشمش الأسود",
  Cèdre: "الأرز",
  "Cèdre blanc": "الأرز الأبيض",
  Châtaigne: "الكستناء",
  Citron: "الليمون",
  Cognac: "الكونياك",
  Coriandre: "الكزبرة",
  Cuir: "الجلد",
  Élémi: "الإيليمي",
  Encens: "البخور",
  Épices: "التوابل",
  "Fève tonka": "حبة التونكا",
  Figue: "التين",
  "Fleur d'oranger": "زهر البرتقال",
  Freesia: "الفريزيا",
  "Fruits exotiques": "الفواكه الاستوائية",
  "Fruits rouges": "الفواكه الحمراء",
  Genévrier: "العرعر",
  Géranium: "إبرة الراعي",
  Gingembre: "الزنجبيل",
  Héliotrope: "الهليوتروب",
  Hibiscus: "الكركديه",
  Iris: "السوسن",
  Jasmin: "الياسمين",
  "Jasmin d'Égypte": "الياسمين المصري",
  "Jasmin sambac": "الياسمين السامباك",
  Lait: "الحليب",
  Lavande: "الخزامى",
  Lavandin: "اللافندين",
  Litchi: "الليتشي",
  Magnolia: "الماغنوليا",
  Mandarine: "اليوسفي",
  "Mandarine verte": "اليوسفي الأخضر",
  Menthe: "النعناع",
  Miel: "العسل",
  "Mousse de chêne": "طحلب البلوط",
  Musc: "المسك",
  "Musc blanc": "المسك الأبيض",
  Muscade: "جوز الطيب",
  "Muscs blancs": "المسك الأبيض",
  Narcisse: "النرجس",
  "Notes fruitées": "نفحات فاكهية",
  "Notes marines": "نفحات بحرية",
  Orange: "البرتقال",
  "Orange sanguine": "البرتقال الأحمر",
  Oud: "العود",
  Pamplemousse: "الجريب فروت",
  Papyrus: "البردي",
  Patchouli: "الباتشولي",
  "Petit grain": "البتيتغرين",
  Pistache: "الفستق",
  Pivoine: "الفاوانيا",
  Poire: "الكمثرى",
  Poivre: "الفلفل",
  "Poivre de Sichuan": "فلفل سيتشوان",
  "Poivre noir": "الفلفل الأسود",
  "Poivre rose": "الفلفل الوردي",
  Pomme: "التفاح",
  Praline: "البرالين",
  Réglisse: "عرق السوس",
  Résine: "الراتنج",
  Rhubarbe: "الراوند",
  Romarin: "إكليل الجبل",
  Rose: "الورد",
  "Rose bulgare": "الوردة البلغارية",
  "Rose de Damas": "الوردة الدمشقية",
  "Rose de mai": "وردة مايو",
  "Rose de Taïf": "وردة الطائف",
  "Rose turque": "الوردة التركية",
  Safran: "الزعفران",
  Santal: "الصندل",
  "Sauge sclarée": "المريمية",
  Souci: "القطيفة",
  Tabac: "التبغ",
  "Tabac blond": "التبغ الأشقر",
  Tonka: "التونكا",
  Tubéreuse: "مسك الليل",
  Vanille: "الفانيليا",
  "Vanille bourbon": "فانيليا بوربون",
  "Vanille de Madagascar": "فانيليا مدغشقر",
  Vétiver: "الفيتيفر",
  Violette: "البنفسج",
  "Ylang-ylang": "الإيلنغ إيلنغ",
};

/** Concentrations. */
export const CONCENTRATION_AR: Dict = {
  "Eau de Parfum": "أو دو بارفان",
  "Extrait de Parfum": "مستخلص العطر",
  "Eau de Toilette": "أو دو تواليت",
};

/** Genres — clés telles que stockées dans le catalogue. */
export const GENDER_AR: Dict = {
  homme: "للرجل",
  femme: "للمرأة",
  mixte: "للجنسين",
};

/** Saisons. */
export const SEASON_AR: Dict = {
  Printemps: "الربيع",
  Été: "الصيف",
  Automne: "الخريف",
  Hiver: "الشتاء",
};

/** Occasions de port. */
export const OCCASION_AR: Dict = {
  Quotidien: "الاستعمال اليومي",
  Journée: "النهار",
  Bureau: "العمل",
  Dîner: "العشاء",
  Soirée: "السهرة",
  "Occasions spéciales": "المناسبات الخاصة",
};

/** Familles olfactives — les 37 libellés du catalogue. */
export const FAMILY_AR: Dict = {
  "Ambrée Boisée": "عنبرية خشبية",
  "Ambrée Épicée": "عنبرية حارة",
  "Ambrée Gourmande": "عنبرية حلوة",
  "Ambrée Musquée": "عنبرية مسكية",
  "Ambrée Oud": "عنبرية بالعود",
  "Ambrée Safranée": "عنبرية بالزعفران",
  "Ambrée Tabac": "عنبرية بالتبغ",
  "Ambrée Vanillée": "عنبرية بالفانيليا",
  "Aquatique Boisée": "مائية خشبية",
  "Aquatique Fraîche": "مائية منعشة",
  "Aromatique Fougère": "عطرية سرخسية",
  "Aromatique Fraîche": "عطرية منعشة",
  "Aromatique Gourmande": "عطرية حلوة",
  "Boisée Aromatique": "خشبية عطرية",
  "Boisée Orientale": "خشبية شرقية",
  "Chyprée Florale": "شيبر زهرية",
  "Chyprée Fruitée": "شيبر فاكهية",
  "Épicée Boisée": "حارة خشبية",
  "Épicée Cuirée": "حارة جلدية",
  "Florale Ambrée": "زهرية عنبرية",
  "Florale Blanche": "زهرية بيضاء",
  "Florale Boisée": "زهرية خشبية",
  "Florale Fruitée": "زهرية فاكهية",
  "Florale Gourmande": "زهرية حلوة",
  "Florale Lavandée": "زهرية بالخزامى",
  "Florale Orientale": "زهرية شرقية",
  "Florale Rosée": "زهرية وردية",
  "Fruitée Ambrée": "فاكهية عنبرية",
  "Fruitée Boisée": "فاكهية خشبية",
  "Gourmande Boisée": "حلوة خشبية",
  "Gourmande Florale": "حلوة زهرية",
  "Gourmande Lactée": "حلوة لبنية",
  "Gourmande Tabac": "حلوة بالتبغ",
  "Gourmande Vanillée": "حلوة بالفانيليا",
  "Musquée Poudrée": "مسكية بودرية",
  "Oud Boisée": "عودية خشبية",
  "Poudrée Musquée": "بودرية مسكية",
};

const DICTS: Record<string, Dict> = {
  note: NOTE_AR,
  concentration: CONCENTRATION_AR,
  gender: GENDER_AR,
  season: SEASON_AR,
  occasion: OCCASION_AR,
  family: FAMILY_AR,
};

export type ScentDict = keyof typeof DICTS;

/**
 * Traduit un terme du catalogue.
 * En français, la valeur stockée est déjà la bonne. En arabe, on cherche
 * la traduction ; à défaut on renvoie le terme d'origine (repli contrôlé).
 */
export const term = (dict: ScentDict, value: string, locale: Locale): string => {
  if (locale === "fr") return value;
  return DICTS[dict][value] ?? value;
};

/** Traduit une liste de termes (notes, saisons, occasions). */
export const terms = (dict: ScentDict, values: string[], locale: Locale): string[] =>
  values.map((v) => term(dict, v, locale));

/** Termes encore non traduits — utilisé par le script d'audit i18n. */
export const missingScentTerms = (dict: ScentDict, values: string[]): string[] =>
  values.filter((v) => !DICTS[dict][v]);
