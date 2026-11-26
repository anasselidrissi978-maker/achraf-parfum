"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { useCatalog } from "@/components/catalog/CatalogProvider";
import { hasPrice, specLine } from "@/lib/perfume";
import { getLocaleFromPathname, localePath } from "@/lib/locale";
import type { Product } from "@/lib/types";
import { cx, formatPrice } from "@/lib/utils";
import { Button, ButtonLink } from "@/components/ui/Button";
import { IconArrowLeft, IconArrowRight, IconSpark } from "@/components/ui/Icons";
import { Crown } from "@/components/ui/Logo";

const EASE = [0.16, 1, 0.3, 1] as const;

interface Answer {
  id: string;
  label: string;
  hint?: string;
  /** Poids appliqués au score d'un parfum. */
  score: (p: Product) => number;
}

interface Question {
  id: string;
  kicker: string;
  title: string;
  intro?: string;
  answers: Answer[];
}

const productNotes = (p: Product) =>
  [p.familyLabel, ...p.notes.top, ...p.notes.heart, ...p.notes.base]
    .join(" ")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
const matchesNotes = (p: Product, terms: string[]) =>
  terms.some((term) => productNotes(p).includes(term));

const QUESTIONS: Question[] = [
  {
    id: "pour-qui",
    kicker: "Question 1 sur 3",
    title: "Pour qui cherchez-vous ?",
    answers: [
      { id: "homme", label: "Pour un homme", score: (p) => (p.gender === "homme" ? 8 : p.gender === "mixte" ? 3 : -6) },
      { id: "femme", label: "Pour une femme", score: (p) => (p.gender === "femme" ? 8 : p.gender === "mixte" ? 3 : -6) },
      { id: "peu-importe", label: "Peu importe", hint: "Montrez-moi les plus belles compositions", score: (p) => (p.gender === "mixte" ? 4 : 1) },
    ],
  },
  {
    id: "matiere",
    kicker: "Question 2 sur 3",
    title: "Quelle matière vous attire le plus ?",
    intro: "Fiez-vous à votre première réaction.",
    answers: [
      { id: "bois", label: "Le bois", hint: "Cèdre, santal, vétiver", score: (p) => (matchesNotes(p, ["bois", "oud", "cedre", "santal", "vetiver"]) ? 7 : 0) },
      { id: "fleur", label: "La fleur", hint: "Rose, jasmin, tubéreuse", score: (p) => (matchesNotes(p, ["floral", "rose", "jasmin", "tubereuse"]) ? 7 : 0) },
      { id: "sucre", label: "Le sucré", hint: "Vanille, caramel, praline", score: (p) => (matchesNotes(p, ["gourmand", "vanille", "caramel", "praline"]) ? 7 : 0) },
      { id: "frais", label: "Le frais", hint: "Agrumes, air marin, menthe", score: (p) => (matchesNotes(p, ["aquatique", "aromatique", "agrume", "marine", "menthe"]) ? 7 : 0) },
      { id: "epice", label: "L'épice & l'ambre", hint: "Safran, cannelle, encens", score: (p) => (matchesNotes(p, ["ambre", "epice", "safran", "cannelle", "encens"]) ? 7 : 0) },
      { id: "poudre", label: "Le poudré", hint: "Iris, musc, peau propre", score: (p) => (matchesNotes(p, ["poudre", "iris", "musc"]) ? 7 : 0) },
    ],
  },
  {
    id: "budget",
    kicker: "Question 3 sur 3",
    title: "Quel budget avez-vous en tête ?",
    answers: [
      { id: "b1", label: "Moins de 300 MAD", score: (p) => (hasPrice(p) ? p.price < 300 ? 7 : p.price < 360 ? 2 : -8 : 0) },
      { id: "b2", label: "300 à 450 MAD", score: (p) => (hasPrice(p) ? p.price >= 300 && p.price <= 450 ? 7 : -3 : 0) },
      { id: "b3", label: "Plus de 450 MAD", hint: "Je cherche l'exception", score: (p) => (hasPrice(p) ? p.price > 450 ? 7 : 1 : 0) },
      { id: "b4", label: "Peu importe", score: () => 2 },
    ],
  },
];

const AR_QUESTIONS: Record<string, { title: string; intro?: string; answers: Record<string, { label: string; hint?: string }> }> = {
  "pour-qui": {
    title: "لمن تبحث عن عطر؟",
    answers: {
      homme: { label: "لرجل" },
      femme: { label: "لامرأة" },
      "peu-importe": { label: "لا يهم", hint: "أرني عطورًا تناسب الجميع" },
    },
  },
  matiere: {
    title: "ما الرائحة التي تفضلها؟",
    intro: "اختر ما يجذبك أولًا.",
    answers: {
      bois: { label: "الأخشاب", hint: "الأرز والصندل ونجيل الهند" },
      fleur: { label: "الأزهار", hint: "الورد والياسمين ومسك الروم" },
      sucre: { label: "الروائح الحلوة", hint: "الفانيليا والكراميل" },
      frais: { label: "الانتعاش", hint: "الحمضيات والروائح البحرية والنعناع" },
      epice: { label: "التوابل والعنبر", hint: "الزعفران والقرفة والبخور" },
      poudre: { label: "الروائح البودَرية", hint: "السوسن والمسك" },
    },
  },
  budget: {
    title: "ما ميزانيتك؟",
    answers: {
      b1: { label: "أقل من 300 درهم" },
      b2: { label: "من 300 إلى 450 درهم" },
      b3: { label: "أكثر من 450 درهم", hint: "أبحث عن عطر مميز" },
      b4: { label: "لا يهم" },
    },
  },
};

export default function QuizPage() {
  const locale = getLocaleFromPathname(usePathname());
  const { products } = useCatalog();
  const [step, setStep] = useState(-1);
  const [picks, setPicks] = useState<Record<string, string>>({});

  const results = useMemo(() => {
    if (Object.keys(picks).length < QUESTIONS.length) return [];
    const scored = products
      .filter((p) => p.status !== "soon")
      .map((p) => {
        let s = 0;
        for (const q of QUESTIONS) {
          const a = q.answers.find((x) => x.id === picks[q.id]);
          if (a) s += a.score(p);
        }
        if (p.isBestSeller) s += 1.5;
        return { p, s };
      })
      .sort((a, b) => b.s - a.s);
    return scored.slice(0, 3);
  }, [picks, products]);

  const done = step >= QUESTIONS.length;
  const q = QUESTIONS[step];
  const arQuestion = q && AR_QUESTIONS[q.id];
  const progress = ((step + 1) / QUESTIONS.length) * 100;

  /* ------------------------------ Intro ------------------------------ */
  if (step === -1) {
    return (
      <section className="relative flex min-h-[80dvh] items-center overflow-hidden bg-forest-deep text-cream">
        <Image
          src="/img/products/ateeq/hero.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-linear-to-r from-forest-deep via-forest-deep/88 to-forest-deep/50" />

        <div className="shell relative py-20">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE }}
            className="max-w-2xl"
          >
            <Crown className="h-5" />
            <p className="eyebrow mt-7 text-gold-light">{locale === "ar" ? "اختبار العطور" : "Le quiz olfactif"}</p>
            <h1 className="mt-5 text-d1 leading-[0.94] text-cream">
              {locale === "ar" ? "ثلاثة أسئلة،" : "Trois questions,"}
              <br />
              <span className="display-italic text-gold-light">{locale === "ar" ? "ثلاثة عطور" : "trois parfums"}</span>
            </h1>
            <p className="mt-8 text-lg leading-relaxed text-cream/62">
              {locale === "ar"
                ? `نقارن إجاباتك مع ${products.length} عطرًا متوفرًا حسب الفئة والنوتات العطرية والميزانية لنقترح ما يناسبك.`
                : `Nous croisons vos réponses avec les ${products.length} références du catalogue — genre, notes olfactives et budget — pour ne vous proposer que ce qui vous correspond vraiment.`}
            </p>
            <p className="mt-4 text-sm text-cream/40">
              {locale === "ar" ? "دقيقتان · بدون تسجيل · لا تُحفظ إجاباتك" : "Deux minutes · aucune inscription · aucune donnée conservée"}
            </p>
            <Button
              size="lg"
              variant="gold"
              className="mt-10"
              icon={<IconArrowRight width={16} height={16} />}
              onClick={() => setStep(0)}
            >
              {locale === "ar" ? "ابدأ" : "Commencer"}
            </Button>
          </motion.div>
        </div>
      </section>
    );
  }

  /* ----------------------------- Résultats ----------------------------- */
  if (done) {
    return (
      <>
        <section className="overflow-x-clip bg-forest-deep py-16 text-center text-cream lg:py-24">
          <div className="shell">
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, ease: EASE }}
              className="flex justify-center"
            >
              <IconSpark width={30} height={30} className="text-gold" />
            </motion.div>
            <p className="eyebrow mt-7 text-gold-light">{locale === "ar" ? "ملفك العطري" : "Votre profil olfactif"}</p>
            <h1 className="mx-auto mt-4 max-w-3xl text-d2 text-cream">
              {locale === "ar" ? "عطور نقترحها عليك" : <>Voici ce que nous vous{" "}<span className="display-italic text-gold-light">recommandons</span></>}
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-cream/60">
              {locale === "ar"
                ? "ثلاثة عطور مرتبة حسب تفضيلاتك. افتح بطاقة كل عطر لمعرفة تفاصيله."
                : "Trois parfums classés par affinité avec vos réponses. Le premier est celui que nous vous ferions sentir en premier en boutique."}
            </p>
          </div>
        </section>

        <section className="section bg-ivory">
          <div className="shell space-y-10">
            {results.map(({ p }, i) => (
              <motion.article
                key={p.slug}
                initial={{ opacity: 0, y: 26 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.85, delay: i * 0.14, ease: EASE }}
                className={cx(
                  "grid gap-8 border p-6 lg:grid-cols-[18rem_1fr] lg:gap-12 lg:p-10",
                  i === 0 ? "border-gold/45 bg-gold-pale/25" : "border-forest/12",
                )}
              >
                <Link href={localePath(locale, `/parfum/${p.slug}`)} className="group block overflow-hidden bg-cream">
                  <Image
                    src={p.images.card}
                    alt={p.name}
                    width={600}
                    height={750}
                    sizes="(max-width: 1024px) 100vw, 18rem"
                    className="ratio-bottle w-full object-cover transition-transform duration-[1.5s] ease-[var(--ease-expo)] group-hover:scale-105"
                  />
                </Link>

                <div className="flex flex-col justify-center">
                  <div className="flex flex-wrap items-center gap-3">
                    <span
                      className={cx(
                        "px-2.5 py-1 text-2xs font-medium uppercase tracking-[0.16em]",
                        i === 0 ? "bg-gold text-forest-deep" : "bg-forest-tint text-forest",
                      )}
                    >
                      {locale === "ar"
                        ? i === 0 ? "الأقرب إلى تفضيلاتك" : `اقتراح ${i + 1}`
                        : i === 0 ? "Votre meilleure correspondance" : `Alternative ${i + 1}`}
                    </span>
                    <span className="text-2xs uppercase tracking-[0.18em] text-gold-dark">
                      {p.brandName}
                    </span>
                  </div>

                  <h2 className="mt-4 text-d4">
                    <Link href={localePath(locale, `/parfum/${p.slug}`)} className="link-underline">
                      {p.name}
                    </Link>
                  </h2>

                  <p className="mt-2 text-sm text-muted">
                    {[p.familyLabel, specLine(p)].filter(Boolean).join(" · ")}
                  </p>

                  <p className="mt-5 max-w-xl text-base leading-relaxed text-muted">
                    {locale === "ar" ? p.descriptionAr || p.familyDesc : p.familyDesc}
                  </p>

                  {p.inspiredBy && (
                    <p className="mt-3 text-sm italic text-muted">
                      Dans l&apos;esprit de {p.inspiredBy} — {p.inspiredHouse}
                    </p>
                  )}

                  <dl className="mt-6 flex flex-wrap gap-x-8 gap-y-3 text-2xs">
                    {[
                      [locale === "ar" ? "المقدمة" : "Tête", p.notes.top.slice(0, 2).join(", ")],
                      [locale === "ar" ? "القلب" : "Cœur", p.notes.heart.slice(0, 2).join(", ")],
                      [locale === "ar" ? "القاعدة" : "Fond", p.notes.base.slice(0, 2).join(", ")],
                    ].filter(([, value]) => value).map(([k, v]) => (
                      <div key={k}>
                        <dt className="uppercase tracking-[0.16em] text-faint">{k}</dt>
                        <dd className="mt-0.5 text-ink-soft">{v}</dd>
                      </div>
                    ))}
                  </dl>

                  <div className="mt-8 flex flex-wrap items-center gap-5">
                    {hasPrice(p) && <span className="tnum font-display text-[1.85rem] leading-none text-forest">{formatPrice(p.price)}</span>}
                    <ButtonLink
                      href={localePath(locale, `/parfum/${p.slug}`)}
                      variant={i === 0 ? "solid" : "outline"}
                      icon={<IconArrowRight width={15} height={15} />}
                    >
                      {locale === "ar" ? "عرض العطر" : "Voir la fiche"}
                    </ButtonLink>
                  </div>
                </div>
              </motion.article>
            ))}

            <div className="flex flex-wrap justify-center gap-3 pt-6">
              <Button
                variant="outline"
                onClick={() => {
                  setPicks({});
                  setStep(-1);
                }}
              >
                {locale === "ar" ? "إعادة الاختبار" : "Refaire le quiz"}
              </Button>
              <ButtonLink href={localePath(locale, "/boutique")} variant="ghost">
                {locale === "ar" ? "تصفح جميع العطور" : "Explorer tout le catalogue"}
              </ButtonLink>
            </div>
          </div>
        </section>
      </>
    );
  }

  /* ----------------------------- Questions ----------------------------- */
  return (
    <section className="flex min-h-[80dvh] flex-col bg-ivory">
      {/* Progression */}
      <div className="sticky top-[5.5rem] z-30 h-px w-full bg-forest/10 lg:top-[6.5rem]">
        <motion.div
          className="h-px bg-gold"
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.6, ease: EASE }}
        />
      </div>

      <div className="shell flex flex-1 items-center py-16 lg:py-24">
        <AnimatePresence mode="wait">
          <motion.div
            key={q.id}
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="w-full max-w-3xl"
          >
            <p className="eyebrow">{locale === "ar" ? `السؤال ${step + 1} من ${QUESTIONS.length}` : q.kicker}</p>
            <h1 className="mt-4 text-d2">{locale === "ar" ? arQuestion.title : q.title}</h1>
            {(locale === "ar" ? arQuestion.intro : q.intro) && <p className="mt-4 text-base text-muted">{locale === "ar" ? arQuestion.intro : q.intro}</p>}

            <ul className="mt-12 grid gap-3 sm:grid-cols-2">
              {q.answers.map((a) => {
                const active = picks[q.id] === a.id;
                return (
                  <li key={a.id}>
                    <button
                      onClick={() => {
                        setPicks((s) => ({ ...s, [q.id]: a.id }));
                        setTimeout(() => setStep((s) => s + 1), 260);
                      }}
                      className={cx(
                        "group flex w-full items-start gap-4 border p-5 text-left transition-all duration-400",
                        active
                          ? "border-forest bg-forest text-cream"
                          : "border-forest/15 hover:border-forest/45 hover:bg-cream/50",
                      )}
                    >
                      <span
                        className={cx(
                          "mt-1.5 size-2 shrink-0 rotate-45 transition-colors duration-400",
                          active ? "bg-gold" : "bg-forest/25 group-hover:bg-gold",
                        )}
                      />
                      <span>
                        <span className="block font-display text-[1.3rem] font-light leading-tight">
                          {locale === "ar" ? arQuestion.answers[a.id].label : a.label}
                        </span>
                        {a.hint && (
                          <span
                            className={cx(
                              "mt-1 block text-2xs",
                              active ? "text-cream/60" : "text-muted",
                            )}
                          >
                            {locale === "ar" ? arQuestion.answers[a.id].hint : a.hint}
                          </span>
                        )}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>

            <div className="mt-12 flex items-center gap-4">
              <button
                onClick={() => setStep((s) => s - 1)}
                className="inline-flex items-center gap-2 text-2xs uppercase tracking-[0.16em] text-muted transition-colors hover:text-forest"
              >
                <IconArrowLeft width={15} height={15} />
                {locale === "ar" ? step === 0 ? "خروج" : "السؤال السابق" : step === 0 ? "Quitter" : "Question précédente"}
              </button>
              {picks[q.id] && step < QUESTIONS.length - 1 && (
                <button
                  onClick={() => setStep((s) => s + 1)}
                  className="ml-auto inline-flex items-center gap-2 text-2xs uppercase tracking-[0.16em] text-forest link-underline"
                >
                  {locale === "ar" ? "التالي" : "Suivant"}
                  <IconArrowRight width={15} height={15} />
                </button>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
