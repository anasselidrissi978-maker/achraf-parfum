"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { getLocaleFromPathname, localePath } from "@/lib/locale";
import { CONTACT } from "@/lib/nav";
import { formatPrice } from "@/lib/utils";
import { ButtonLink } from "@/components/ui/Button";
import { Crown } from "@/components/ui/Logo";

interface Order {
  ref: string;
  total: number;
  prenom: string;
  ville: string;
  whatsappLink?: string;
  items: { slug: string; name: string; qty: number; price: number; image: string }[];
}

export default function ConfirmationPage() {
  const locale = getLocaleFromPathname(usePathname());
  const tr = (fr: string, ar: string) => locale === "ar" ? ar : fr;
  const [order, setOrder] = useState<Order | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem("ap-order");
      if (raw) setOrder(JSON.parse(raw));
    } catch { /* The order summary is optional. */ }
    setReady(true);
  }, []);

  return <>
    <section className="bg-forest-deep py-16 text-center text-cream">
      <div className="shell">
        <Crown className="mx-auto h-6" />
        <h1 className="mt-6 text-d2 text-cream">
          {!ready ? tr("Confirmation", "تأكيد الطلب") : order ? tr("Commande enregistrée", "تم تسجيل طلبك") : tr("Récapitulatif indisponible", "ملخص الطلب غير متاح")}
        </h1>
        {order && <p className="mt-5 text-cream/80">
          {tr(`Merci, ${order.prenom}.`, `شكراً، ${order.prenom}.`)}
          {" "}{tr("Référence", "رقم الطلب")} <bdi className="font-medium text-gold-light">{order.ref}</bdi>
        </p>}
      </div>
    </section>
    <section className="shell max-w-3xl py-12">
      {order && <div className="border border-forest/12 bg-cream/35 p-6">
        <h2 className="text-d4">{tr("Votre commande", "ملخص الطلب")}</h2>
        <p className="mt-3 text-sm text-muted">{tr(`Livraison à ${order.ville} · Paiement en espèces à la livraison`, `التوصيل إلى ${order.ville} · الدفع نقداً عند الاستلام`)}</p>
        <ul className="mt-6 divide-y divide-forest/10">
          {order.items.map((item) => <li key={item.slug} className="flex items-center gap-4 py-3">
            <Image src={item.image} alt="" width={56} height={64} className="h-16 w-14 object-contain" />
            <div>
              <Link href={localePath(locale, `/parfum/${item.slug}`)} className="text-sm text-forest-deep underline">{item.name}</Link>
              <p className="text-sm text-muted">{item.qty} × {formatPrice(item.price, locale)}</p>
            </div>
          </li>)}
        </ul>
        <p className="mt-5 flex justify-between border-t border-forest/10 pt-5 text-lg">
          <span>{tr("Total", "المجموع")}</span><bdi>{formatPrice(order.total, locale)}</bdi>
        </p>
      </div>}
      <div className="mt-7 flex flex-wrap items-center gap-4">
        <ButtonLink href={localePath(locale, "/boutique")}>{tr("Retour à la boutique", "العودة إلى المتجر")}</ButtonLink>
        <a href={order?.whatsappLink ?? CONTACT.whatsapp} target="_blank" rel="noopener noreferrer" className="text-sm text-forest underline">
          {tr("Contacter la boutique sur WhatsApp", "تواصل مع المتجر عبر واتساب")}
        </a>
      </div>
    </section>
  </>;
}
