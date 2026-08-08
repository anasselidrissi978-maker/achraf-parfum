"use client";

import { useRef, useState, useTransition } from "react";
import Link from "next/link";
import { importProducts, type ImportReport, type ImportRowResult } from "@/app/admin/import-actions";
import { AdminIcon } from "./AdminIcon";

type Step = "idle" | "ready" | "importing" | "done";

export function ImportWizard() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [step, setStep] = useState<Step>("idle");
  const [report, setReport] = useState<ImportReport | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const [dragging, setDragging] = useState(false);

  function handleFile(f: File | null) {
    if (!f) return;
    const ext = f.name.split(".").pop()?.toLowerCase();
    if (!["xlsx", "xls", "csv"].includes(ext ?? "")) {
      setError("Format non supporté. Utilisez un fichier .xlsx ou .csv");
      return;
    }
    setFile(f);
    setStep("ready");
    setError(null);
    setReport(null);
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    setDragging(false);
    handleFile(e.dataTransfer.files[0] ?? null);
  }

  function handleImport() {
    if (!file) return;
    setError(null);
    setStep("importing");
    startTransition(async () => {
      try {
        const fd = new FormData();
        fd.append("file", file);
        const result = await importProducts(fd);
        setReport(result);
        setStep("done");
      } catch (err) {
        setError(err instanceof Error ? err.message : "Erreur inconnue");
        setStep("ready");
      }
    });
  }

  function reset() {
    setFile(null);
    setStep("idle");
    setReport(null);
    setError(null);
    if (inputRef.current) inputRef.current.value = "";
  }

  return (
    <div className="space-y-6">
      {/* Zone de dépôt */}
      {(step === "idle" || step === "ready") && (
        <div
          className={`relative flex flex-col items-center justify-center gap-4 rounded-sm border-2 border-dashed p-12 text-center transition ${dragging ? "border-gold bg-gold-pale/40" : "border-stone bg-cream/30 hover:border-gold/50"}`}
          onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
          onDragLeave={() => setDragging(false)}
          onDrop={handleDrop}
        >
          <div className="grid size-16 place-items-center rounded-full bg-gold-pale text-gold-dark">
            <AdminIcon name="upload" className="size-7" />
          </div>
          {file ? (
            <div className="space-y-1">
              <p className="font-semibold text-ink">{file.name}</p>
              <p className="text-sm text-muted">{(file.size / 1024).toFixed(0)} Ko · prêt à importer</p>
            </div>
          ) : (
            <div className="space-y-1">
              <p className="font-semibold text-ink">Glissez votre fichier ici</p>
              <p className="text-sm text-muted">ou cliquez pour sélectionner un fichier .xlsx ou .csv</p>
            </div>
          )}
          <input
            ref={inputRef}
            type="file"
            accept=".xlsx,.xls,.csv"
            className="absolute inset-0 cursor-pointer opacity-0"
            onChange={(e) => handleFile(e.target.files?.[0] ?? null)}
          />
        </div>
      )}

      {/* Message d'erreur */}
      {error && (
        <div className="flex items-start gap-3 rounded-sm border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          <AdminIcon name="close" className="mt-0.5 size-4 shrink-0" />
          <p>{error}</p>
        </div>
      )}

      {/* Actions */}
      {step === "ready" && (
        <div className="flex justify-end gap-3">
          <button onClick={reset} className="h-11 rounded-sm border border-stone bg-white px-5 text-sm text-ink-soft transition hover:border-ink-soft">
            Annuler
          </button>
          <button onClick={handleImport} disabled={isPending} className="h-11 rounded-sm bg-forest px-6 text-sm font-semibold text-white transition hover:bg-forest/90 disabled:opacity-50">
            Importer les produits
          </button>
        </div>
      )}

      {/* Progression */}
      {step === "importing" && (
        <div className="flex items-center justify-center gap-3 py-8 text-muted">
          <svg className="size-5 animate-spin" viewBox="0 0 24 24" fill="none">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4l3-3-3-3v4a8 8 0 00-8 8h4z" />
          </svg>
          <span className="text-sm">Import en cours…</span>
        </div>
      )}

      {/* Rapport */}
      {step === "done" && report && (
        <div className="space-y-5">
          {/* Résumé */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <StatCard label="Total lignes" value={report.total} color="text-ink" />
            <StatCard label="Créés" value={report.created} color="text-emerald-700" />
            <StatCard label="Ignorés" value={report.skipped} color="text-amber-700" />
            <StatCard label="Erreurs" value={report.errors} color="text-red-700" />
          </div>

          {/* Détail ligne par ligne */}
          <div className="overflow-hidden rounded-sm border border-stone">
            <table className="w-full min-w-[600px] text-left text-sm">
              <thead className="bg-white text-[10px] uppercase tracking-widest text-muted">
                <tr>
                  <th className="px-4 py-2.5 font-semibold">Ligne</th>
                  <th className="px-4 py-2.5 font-semibold">Produit</th>
                  <th className="px-4 py-2.5 font-semibold">SKU</th>
                  <th className="px-4 py-2.5 font-semibold">Statut</th>
                  <th className="px-4 py-2.5 font-semibold">Détail</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone">
                {report.rows.map((row) => (
                  <ReportRow key={row.row} row={row} />
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex justify-between">
            <Link href="/admin/produits" className="h-10 inline-flex items-center rounded-sm bg-forest px-5 text-sm font-semibold text-white hover:bg-forest/90">
              Voir les produits →
            </Link>
            <button onClick={reset} className="h-10 rounded-sm border border-stone bg-white px-5 text-sm text-ink-soft hover:border-ink-soft">
              Nouvel import
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function StatCard({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div className="rounded-sm border border-stone bg-white px-4 py-3">
      <p className="text-[11px] uppercase tracking-wider text-muted">{label}</p>
      <p className={`mt-1 text-2xl font-semibold ${color}`}>{value}</p>
    </div>
  );
}

function ReportRow({ row }: { row: ImportRowResult }) {
  const badge = {
    created: "bg-emerald-100 text-emerald-800",
    skipped: "bg-amber-100 text-amber-800",
    error: "bg-red-100 text-red-700",
  }[row.status];
  const label = { created: "Créé", skipped: "Ignoré", error: "Erreur" }[row.status];
  return (
    <tr className="hover:bg-sage-tint/30">
      <td className="px-4 py-2.5 text-muted">{row.row}</td>
      <td className="px-4 py-2.5 font-medium text-ink">{row.name}</td>
      <td className="px-4 py-2.5 text-muted">{row.sku ?? "—"}</td>
      <td className="px-4 py-2.5">
        <span className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${badge}`}>{label}</span>
      </td>
      <td className="px-4 py-2.5 text-sm text-muted">{row.reason ?? "—"}</td>
    </tr>
  );
}
