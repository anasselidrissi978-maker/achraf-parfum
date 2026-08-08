import Link from "next/link";
import { PageHeader } from "@/components/admin/AdminUI";
import { ImportWizard } from "@/components/admin/ImportWizard";
import { AdminIcon } from "@/components/admin/AdminIcon";

export const metadata = { title: "Import produits · Achraf Parfum" };

const COLUMNS = [
  { col: "nom *", desc: "Nom du produit (obligatoire)" },
  { col: "sku", desc: "Référence unique (ex : RIF-FRZ-100)" },
  { col: "slug", desc: "URL (généré automatiquement si absent)" },
  { col: "marque", desc: "Nom exact de la marque (doit exister)" },
  { col: "categorie", desc: "Nom exact de la catégorie (doit exister)" },
  { col: "genre", desc: "homme / femme / unisexe / mixte" },
  { col: "prix", desc: "Prix de vente (ex : 299)" },
  { col: "ancien_prix", desc: "Prix barré avant promotion" },
  { col: "stock", desc: "Quantité (défaut : 10)" },
  { col: "description", desc: "Description française" },
  { col: "description_ar", desc: "Description arabe" },
  { col: "concentration", desc: "EDP / EDT / Parfum…" },
  { col: "taille_ml", desc: "Volume en mL (ex : 100)" },
  { col: "famille_olfactive", desc: "Boisé / Floral / Oriental…" },
  { col: "notes_tete", desc: "Notes de tête séparées par virgule" },
  { col: "notes_coeur", desc: "Notes de cœur séparées par virgule" },
  { col: "notes_fond", desc: "Notes de fond séparées par virgule" },
  { col: "image_url", desc: "URL de l'image principale" },
  { col: "galerie", desc: "URLs séparées par virgule" },
  { col: "seo_titre", desc: "Titre SEO (max 60 car.)" },
  { col: "seo_description", desc: "Meta description (max 160 car.)" },
  { col: "actif", desc: "oui / non (défaut : oui)" },
  { col: "vedette", desc: "oui / non (défaut : non)" },
];

export default function ImportPage() {
  return (
    <>
      <PageHeader
        eyebrow="Catalogue"
        title="Import produits"
        description="Importez vos parfums en masse depuis un fichier Excel ou CSV."
        action={{ label: "← Retour aux produits", href: "/admin/produits" }}
      />

      <div className="mx-auto max-w-4xl space-y-8 px-4 pb-16">
        {/* Wizard upload */}
        <section className="rounded-sm border border-stone bg-white p-6 shadow-sm">
          <h2 className="mb-1 text-base font-semibold text-ink">Importer un fichier</h2>
          <p className="mb-6 text-sm text-muted">Formats acceptés : .xlsx, .xls, .csv · Maximum 500 lignes · 10 Mo</p>
          <ImportWizard />
        </section>

        {/* Télécharger le modèle */}
        <section className="rounded-sm border border-stone bg-white p-6 shadow-sm">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="mb-1 text-base font-semibold text-ink">Modèle à télécharger</h2>
              <p className="text-sm text-muted">Remplissez ce fichier Excel avec vos produits, puis importez-le ci-dessus.</p>
            </div>
            <a
              href="/modele-import-produits.xlsx"
              download
              className="inline-flex h-10 shrink-0 items-center gap-2 rounded-sm border border-stone bg-white px-4 text-sm font-medium text-ink-soft transition hover:border-gold hover:text-gold-dark"
            >
              <AdminIcon name="download" className="size-4" />
              Télécharger
            </a>
          </div>
        </section>

        {/* Référence des colonnes */}
        <section className="rounded-sm border border-stone bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-base font-semibold text-ink">Colonnes reconnues</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-stone text-[10px] uppercase tracking-wider text-muted">
                  <th className="pb-2 pr-6 text-left font-semibold">Colonne</th>
                  <th className="pb-2 text-left font-semibold">Description</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone/50">
                {COLUMNS.map(({ col, desc }) => (
                  <tr key={col}>
                    <td className="py-2 pr-6 font-mono text-xs text-forest">{col}</td>
                    <td className="py-2 text-muted">{desc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-4 rounded-sm bg-amber-50 border border-amber-200 px-4 py-3 text-sm text-amber-800">
            <strong>Avant d&apos;importer :</strong> les marques et catégories doivent déjà exister dans le dashboard.
            Créez-les dans{" "}
            <Link href="/admin/marques" className="underline">Marques</Link> et{" "}
            <Link href="/admin/categories" className="underline">Catégories</Link> si besoin.
          </div>
        </section>
      </div>
    </>
  );
}
