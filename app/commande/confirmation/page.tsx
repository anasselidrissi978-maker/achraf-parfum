"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { bestSellers } from "@/lib/catalog";
import { getLocaleFromPathname, localePath } from "@/lib/locale";
import { CONTACT } from "@/lib/nav";
import { formatPrice } from "@/lib/utils";
import { ProductRail } from "@/components/product/ProductRail";
import { ButtonLink } from "@/components/ui/Button";
import { IconArrowRight, IconMail, IconTruck, IconWhatsapp } from "@/components/ui/Icons";
import { Crown } from "@/components/ui/Logo";
import { RuleGold } from "@/components/ui/primitives";

const EASE = [0.16, 1, 0.3, 1] as const;

interface Order {
  ref: string;
  total: number;
  email: string;
  prenom: string;
  ville: string;
  mode: string;
  paiement: string;
  whatsappLink?: string;
  items: { slug: string; name: string; qty: number; price: number; image: string }[];
}

export default function ConfirmationPage() {
  const locale = getLocaleFromPathname(usePathname());
  const [order, setOrder] = useState<Order | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem("ap-order");
      if (raw) setOrder(JSON.parse(raw));
    } catch {
      /* ignore */
    }
    setReady(true);
  }, []);

  const eta = new Intl.DateTimeFormat("fr-MA", {
    weekday: "long",
    day: "numeric",
    month: "long",
  }).format(new Date(Date.now() + 2 * 86_400_000));

  return (
    <>
      {/* Confirmation */}
      <section className="relative overflow-hidden bg-forest-deep py-20 text-center text-cream lg:py-28">
        <div className="shell relative">
          <motion.div
            initial={{ scale: 0.4, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.9, ease: EASE }}
            className="flex justify-center"
          >
            <span className="grid size-20 place-items-center rounded-pill border border-gold/40">
              <Crown className="h-6" />
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: EASE }}
            className="eyebrow mt-9 text-gold-light"
          >
            Commande confirmée
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.42, ease: EASE }}
            className="mx-auto mt-5 max-w-3xl text-d2 text-cream"
          >
            Merci{order?.prenom ? `, ${order.prenom}` : ""}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
            className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-cream/62"
          >
            Votre commande est enregistrée. Nous préparons votre colis avec soin — et nous
            glissons un échantillon dans la boîte.
          </motion.p>

          {ready && order && (
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.75, ease: EASE }}
              className="mx-auto mt-10 inline-flex flex-wrap items-center justify-center gap-x-10 gap-y-3 border border-cream/15 px-8 py-5"
            >
              <div>
                <p className="text-2xs uppercase tracking-[0.16em] text-cream/40">
                  Référence
                </p>
                <p className="tnum mt-1 font-display text-[1.4rem] text-gold-light">
                  {order.ref}
                </p>
              </div>
              <span className="hidden h-8 w-px bg-cream/15 sm:block" />
              <div>
                <p className="text-2xs uppercase tracking-[0.16em] text-cream/40">Total</p>
                <p className="tnum mt-1 font-display text-[1.4rem] text-cream">
                  {formatPrice(order.total)}
                </p>
              </div>
              <span className="hidden h-8 w-px bg-cream/15 sm:block" />
              <div>
                <p className="text-2xs uppercase tracking-[0.16em] text-cream/40">
                  Livraison estimée
                </p>
                <p className="mt-1 font-display text-[1.4rem] text-cream">{eta}</p>
              </div>
            </motion.div>
          )}
        </div>
      </section>

      {/* Suite */}
      <section className="section bg-ivory">
        <div className="shell grid gap-14 lg:grid-cols-[1.3fr_1fr] lg:gap-20">
          <div>
            <p className="eyebrow">Et maintenant</p>
            <h2 className="mt-4 text-d3">Les prochaines étapes</h2>

            <ol className="mt-10 space-y-8">
              {[
                [
                  "Confirmation par e-mail",
                  order?.email
                    ? `Un récapitulatif part à l'instant vers ${order.email}. Vérifiez vos indésirables si vous ne le voyez pas.`
                    : "Un récapitulatif vous est envoyé par e-mail dans les minutes qui viennent.",
                ],
                [
                  "Préparation & expédition",
                  "Votre colis quitte notre boutique de Casablanca sous 24 h ouvrées. Vous recevez le numéro de suivi par SMS.",
                ],
                [
                  "Livraison",
                  order?.mode === "boutique"
                    ? `Votre commande vous attend en boutique — ${CONTACT.address} — sous 2 heures.`
                    : `Le livreur vous appelle avant de se présenter${order?.ville ? ` à ${order.ville}` : ""}.`,
                ],
              ].map(([t, b], i) => (
                <li key={t} className="flex gap-5">
                  <span className="tnum grid size-8 shrink-0 place-items-center rounded-pill border border-gold text-2xs text-gold-dark">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="font-display text-[1.3rem] font-light">{t}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">{b}</p>
                  </div>
                </li>
              ))}
            </ol>

            <RuleGold className="my-10" />

            <div className="flex flex-wrap gap-3">
              <ButtonLink href={localePath(locale, "/compte")} variant="outline">
                Suivre ma commande
              </ButtonLink>
              <a
                href={order?.whatsappLink ?? CONTACT.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-2.5 border border-forest/20 px-7 text-2xs uppercase tracking-[0.16em] text-forest transition-colors hover:bg-forest hover:text-cream"
              >
                <IconWhatsapp width={16} height={16} />
                {order?.whatsappLink ? "Confirmer sur WhatsApp" : "Une question ?"}
              </a>
            </div>
          </div>

          {/* Détail */}
          {ready && order && (
            <aside className="border border-forest/12 bg-cream/35 p-7">
              <h2 className="font-display text-[1.4rem] font-light">Votre commande</h2>
              <ul className="mt-6 space-y-4">
                {order.items.map((it) => (
                  <li key={it.slug} className="flex gap-3.5">
                    <Image
                      src={it.image}
                      alt=""
                      width={120}
                      height={150}
                      className="h-16 w-[3.25rem] shrink-0 object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <Link
                        href={localePath(locale, `/parfum/${it.slug}`)}
                        className="block truncate text-sm text-forest-deep link-underline"
                      >
                        {it.name}
                      </Link>
                      <p className="tnum text-2xs text-muted">
                        {it.qty} × {formatPrice(it.price)}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex items-baseline justify-between border-t border-forest/10 pt-5">
                <span className="font-display text-[1.25rem] font-light">Total</span>
                <span className="tnum font-display text-[1.4rem]">
                  {formatPrice(order.total)}
                </span>
              </div>

              <ul className="mt-6 space-y-2.5 border-t border-forest/10 pt-5 text-2xs text-muted">
                <li className="flex items-start gap-2.5">
                  <IconMail width={14} height={14} className="mt-0.5 shrink-0 text-gold-dark" />
                  Facture jointe au récapitulatif
                </li>
                <li className="flex items-start gap-2.5">
                  <IconTruck width={14} height={14} className="mt-0.5 shrink-0 text-gold-dark" />
                  Suivi envoyé par SMS dès l&apos;expédition
                </li>
              </ul>
            </aside>
          )}
        </div>
      </section>

      {/* Suggestions */}
      <section className="section border-t border-forest/10 bg-cream/40">
        <div className="shell">
          <p className="eyebrow">En attendant</p>
          <h2 className="mt-3 text-d4">Ce que nos clients prennent ensuite</h2>
          <ProductRail products={bestSellers.slice(0, 8)} className="mt-10" />
          <div className="mt-10">
            <ButtonLink
              href={localePath(locale, "/boutique")}
              variant="outline"
              icon={<IconArrowRight width={15} height={15} />}
            >
              Retour à la boutique
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
