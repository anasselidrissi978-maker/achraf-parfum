"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import type { Product } from "@/lib/types";
import { getHouse } from "@/lib/catalog";
import { getLocaleFromPathname } from "@/lib/locale";
import { useCart, useUI } from "@/lib/store";
import { IconBag } from "@/components/ui/Icons";
import { genderLabel } from "@/lib/utils";
import { Price } from "@/components/ui/primitives";
import { trackEcommerce } from "@/lib/ecommerce";

export function BuyBox({ product }: { product: Product }) {
  useEffect(() => {
    let sent = false;
    const send = () => {
      if (!sent) sent = trackEcommerce("view_item", [{ product, quantity: 1 }]);
    };
    send();
    window.addEventListener("achraf:analytics-ready", send);
    return () => window.removeEventListener("achraf:analytics-ready", send);
  }, [product]);
  const locale = getLocaleFromPathname(usePathname()); const house = product.brandName || getHouse(product.house)?.name || product.house.replaceAll("-", " "); const add = useCart((state) => state.add); const openCart = useUI((state) => state.openCart); const toast = useUI((state) => state.toast);
  const order = () => { add(product.slug); toast({ title: locale === "ar" ? "تمت الإضافة إلى السلة" : "Ajouté au panier", body: product.name, image: product.images.card, href: "/panier", tone: "success" }); openCart(); };
  return <div className="rounded-[14px] border border-forest/10 bg-white p-6 shadow-[0_16px_50px_rgba(7,31,24,0.08)] sm:p-9"><p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">{house}</p><h1 className="mt-3 font-display text-[2.3rem] font-normal leading-[0.98] text-forest-deep sm:text-[3.2rem]">{product.name}</h1><p className="mt-5 inline-flex rounded-full bg-gold-pale px-4 py-2 text-xs font-semibold text-forest">{genderLabel(product.gender, locale)}</p><div className="mt-7"><Price value={product.price} locale={locale} size="lg" /></div><button type="button" onClick={order} className="mt-8 flex min-h-14 w-full items-center justify-center gap-3 bg-forest px-6 text-sm font-semibold uppercase tracking-[0.16em] text-white transition-colors duration-300 hover:bg-forest-soft"><IconBag width={20} height={20} />{locale === "ar" ? "اطلب الآن" : "Commander"}</button><p className="mt-4 text-center text-xs leading-relaxed text-muted">{locale === "ar" ? "الدفع عند الاستلام · التوصيل في جميع أنحاء المغرب" : "Paiement à la livraison · Livraison partout au Maroc"}</p></div>;
}
