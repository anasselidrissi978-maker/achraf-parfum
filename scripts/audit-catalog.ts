/**
 * Audit qualité du catalogue parfums — lecture seule.
 *
 *   npm run audit:catalog                 # base Supabase (clé publique, produits visibles)
 *   npm run audit:catalog -- --file x.json  # export JSON de la table products
 *   npm run audit:catalog -- --json out.json
 *
 * Aucun produit n'est modifié ni supprimé : le script signale, l'humain décide.
 */
import { readFileSync, writeFileSync } from "node:fs";
import {
  cleanText, completeness, looksLikeLongevity, normalizeConcentration, normalizeGender, normalizeNotes,
} from "../lib/perfume.ts";

type Row = {
  id: string; slug: string; name: string; description: string | null; description_ar: string | null;
  price: number | string; gender: string | null; concentration: string | null; size_ml: number | null;
  olfactory_family?: string | null; notes_top: string[]; notes_heart: string[]; notes_base: string[];
  image_url: string | null; gallery: string[]; brand_id: string | null; category_id: string | null;
  brands?: { name: string; slug: string } | null; categories?: { name: string; slug: string } | null;
};

const args = process.argv.slice(2);
const argValue = (flag: string) => {
  const i = args.indexOf(flag);
  return i >= 0 ? args[i + 1] : undefined;
};

async function loadRows(): Promise<Row[]> {
  const file = argValue("--file");
  if (file) return JSON.parse(readFileSync(file, "utf8"));
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) throw new Error("NEXT_PUBLIC_SUPABASE_URL / NEXT_PUBLIC_SUPABASE_ANON_KEY manquants (.env.local).");
  const res = await fetch(`${url}/rest/v1/products?select=*,brands(name,slug),categories(name,slug)&order=created_at`, {
    headers: { apikey: key, Authorization: `Bearer ${key}` },
  });
  if (!res.ok) throw new Error(`Lecture Supabase impossible : ${res.status} ${await res.text()}`);
  return res.json();
}

const fold = (v: string) => v.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/\s+/g, " ").trim();

/** Genre annoncé par la description elle-même (FR + AR). */
function genderStatedInDescription(fr: string | null, ar: string | null) {
  const t = fold(fr ?? "");
  const a = ar ?? "";
  if (/\b(mixte|unisexe|unisex)\b|hommes? et (les )?femmes?|femmes? comme aux hommes|celles et ceux/.test(t) || /للجنسين|للنساء والرجال|للرجال والنساء/.test(a)) return "mixte";
  if (/\b(masculin|pour hommes?)\b/.test(t) || /رجالي/.test(a)) return "homme";
  if (/\b(feminin|pour femmes?)\b/.test(t) || /نسائي/.test(a)) return "femme";
  return null;
}

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/** HEAD avec relance : un 429 du stockage est une limite de débit, pas une image cassée. */
async function checkImage(url: string) {
  for (let attempt = 0; attempt < 4; attempt++) {
    try {
      const res = await fetch(url, { method: "HEAD" });
      if (res.ok) return null;
      if (res.status !== 429 && res.status < 500) return `HTTP ${res.status}`;
    } catch (err) {
      if (attempt === 3) return (err as Error).message;
    }
    await sleep(1000 * 2 ** attempt);
  }
  return "injoignable après 4 tentatives";
}

/** Exécute les tâches avec au plus `limit` requêtes simultanées. */
async function pool<T>(items: T[], limit: number, task: (item: T) => Promise<void>) {
  let next = 0;
  await Promise.all(Array.from({ length: limit }, async () => {
    while (next < items.length) await task(items[next++]);
  }));
}

async function main() {
  const rows = await loadRows();
  const issues: Record<string, { slug: string; name: string; detail: string }[]> = {
    "1. Sans genre": [], "2. Sans marque": [], "3. Sans prix": [], "4. Sans image": [], "5. Image cassée": [],
    "6. Slug dupliqué": [], "7. Nom dupliqué": [], "8. Genre incohérent": [], "9. Champ mal formaté": [],
    "10. Informations détaillées insuffisantes": [],
  };
  const push = (k: string, r: Row, detail = "") => issues[k].push({ slug: r.slug, name: r.name, detail });

  // Doublons
  const bySlug = new Map<string, Row[]>();
  const byName = new Map<string, Row[]>();
  const byDescription = new Map<string, Row[]>();
  for (const r of rows) {
    bySlug.set(r.slug, [...(bySlug.get(r.slug) ?? []), r]);
    byName.set(fold(r.name), [...(byName.get(fold(r.name)) ?? []), r]);
    if (r.description) byDescription.set(fold(r.description), [...(byDescription.get(fold(r.description)) ?? []), r]);
  }
  for (const group of bySlug.values()) if (group.length > 1) group.forEach((r) => push("6. Slug dupliqué", r, `${group.length} produits`));
  for (const group of byName.values()) if (group.length > 1) group.forEach((r) => push("7. Nom dupliqué", r, group.map((g) => g.slug).join(", ")));

  const names = rows.map((r) => ({ slug: r.slug, key: fold(r.name).replace(/\s*\d+\s*ml$/, "") }));

  // Images : principale + galerie
  const images = rows.flatMap((r) => ([r.image_url, ...(r.gallery ?? [])].filter(Boolean) as string[]).map((url) => ({ r, url })));
  await pool(images, 6, async ({ r, url }) => {
    const error = await checkImage(url);
    if (error) push("5. Image cassée", r, `${error} — ${url}`);
  });

  let complete = 0;
  const incomplete: { slug: string; name: string; missing: string[] }[] = [];
  const genders = { homme: 0, femme: 0, mixte: 0, inconnu: 0 };

  for (const r of rows) {
    const gender = normalizeGender(r.gender);
    genders[gender ?? "inconnu"]++;
    const brand = r.brands?.name ?? (r.brand_id ? "?" : null);
    const price = Number(r.price);
    const image = r.image_url || r.gallery?.[0] || null;
    const conc = normalizeConcentration(r.concentration);
    const notes = [normalizeNotes(r.notes_top), normalizeNotes(r.notes_heart), normalizeNotes(r.notes_base)];

    if (!gender) push("1. Sans genre", r, r.gender ? `valeur « ${r.gender} »` : "vide");
    if (!brand) push("2. Sans marque", r);
    if (!(price > 0)) push("3. Sans prix", r, `prix = ${r.price}`);
    if (!image) push("4. Sans image", r);

    if (r.gender && !["homme", "femme", "unisexe"].includes(r.gender)) push("8. Genre incohérent", r, `valeur brute « ${r.gender} »`);
    const stated = genderStatedInDescription(r.description, r.description_ar);
    if (gender && stated && stated !== gender) push("8. Genre incohérent", r, `fiche : ${gender} / description : ${stated}`);
    const cat = r.categories?.slug;
    if (gender && cat && ["homme", "femme", "unisexe"].includes(cat) && normalizeGender(cat) !== gender) push("8. Genre incohérent", r, `catégorie « ${cat} » ≠ genre ${gender}`);

    if (r.name !== cleanText(r.name)) push("9. Champ mal formaté", r, "nom : espaces superflus");
    if (r.concentration && looksLikeLongevity(r.concentration)) push("9. Champ mal formaté", r, `concentration « ${r.concentration} » = durée de tenue`);
    else if (r.concentration && conc?.label !== r.concentration) push("9. Champ mal formaté", r, `concentration « ${r.concentration} » non canonique`);
    (["notes_top", "notes_heart", "notes_base"] as const).forEach((k, i) => {
      if (JSON.stringify(notes[i]) !== JSON.stringify(r[k] ?? [])) push("9. Champ mal formaté", r, `${k} saisies en bloc`);
    });
    if (r.description) {
      const own = fold(r.name).replace(/\s*\d+\s*ml$/, "");
      // Même parfum en deux contenances (MAVRO 50 / 200 ml) : description partagée légitime.
      const twins = byDescription.get(fold(r.description))!.filter((g) => g.slug !== r.slug && fold(g.name).replace(/\s*\d+\s*ml$/, "") !== own);
      if (twins.length) push("9. Champ mal formaté", r, `description identique à ${twins.map((g) => g.slug).join(", ")}`);
      const opening = fold(r.description.slice(0, 80));
      // « Riwaya Chapter II… » commence légitimement par « Riwaya ».
      const other = names.find((n) => n.slug !== r.slug && n.key.length > 5 && opening.startsWith(n.key) && !opening.startsWith(own) && !own.startsWith(n.key));
      if (other) push("9. Champ mal formaté", r, `la description commence par un autre parfum : « ${other.slug} »`);
    }

    const c = completeness({
      brand, gender, price, image,
      concentration: conc?.label ?? null,
      volumeMl: r.size_ml,
      olfactoryFamily: cleanText(r.olfactory_family),
      topNotes: notes[0], heartNotes: notes[1], baseNotes: notes[2],
      description: cleanText(r.description),
    });
    if (c.complete) complete++;
    else {
      incomplete.push({ slug: r.slug, name: r.name, missing: [...c.missingEssential, ...c.missingDetails] });
      if (c.missingDetails.length) push("10. Informations détaillées insuffisantes", r, c.missingDetails.join(", "));
    }
  }

  const lines = [
    `# Audit catalogue — ${new Date().toISOString().slice(0, 10)}`,
    "",
    `Parfums : **${rows.length}** · Homme ${genders.homme} · Femme ${genders.femme} · Mixte ${genders.mixte} · genre inconnu ${genders.inconnu}`,
    `Complets (essentiel + détails) : **${complete}** · incomplets : **${incomplete.length}**`,
    "",
  ];
  for (const [title, list] of Object.entries(issues)) {
    lines.push(`## ${title} — ${list.length}`);
    for (const i of list) lines.push(`- ${i.name} (\`${i.slug}\`)${i.detail ? ` — ${i.detail}` : ""}`);
    lines.push("");
  }
  console.log(lines.join("\n"));

  const out = argValue("--json");
  if (out) writeFileSync(out, JSON.stringify({ total: rows.length, genders, complete, incomplete, issues }, null, 2));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
