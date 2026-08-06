"use client";
import Image from "next/image";
import Link from "next/link";
import { memo } from "react";
import { usePathname } from "next/navigation";
import type { Product } from "@/lib/types";
import { getHouse } from "@/lib/catalog";
import { getLocaleFromPathname, localePath } from "@/lib/locale";
import { useCart, useUI } from "@/lib/store";
import { term } from "@/lib/i18n/scent";
import { cx } from "@/lib/utils";
import { IconBag } from "@/components/ui/Icons";
import { Price } from "@/components/ui/primitives";

interface ProductCardProps { product: Product; priority?: boolean; index?: number; layout?: "grid" | "list"; showInspiration?: boolean; }
export const ProductCard = memo(function ProductCard({ product, priority, layout = "grid" }: ProductCardProps) {
  const locale = getLocaleFromPathname(usePathname()); const href = localePath(locale, `/parfum/${product.slug}`); const house = getHouse(product.house)?.name ?? product.house.replaceAll("-", " ");
  const add = useCart((state) => state.add); const openCart = useUI((state) => state.openCart); const toast = useUI((state) => state.toast);
  const order = () => { add(product.slug); toast({ title: locale === "ar" ? "تمت الإضافة إلى السلة" : "Ajouté au panier", body: product.name, image: product.images.card, href: "/panier", tone: "success" }); openCart(); };
  if (layout === "list") return <article className="grid grid-cols-[7.5rem_1fr] gap-5 border-b border-wine/10 py-6 sm:grid-cols-[11rem_1fr] sm:gap-8"><Link href={href} className="overflow-hidden rounded-xl bg-cream"><Image src={product.images.card} alt={product.name} width={400} height={500} sizes="(max-width: 640px) 120px, 176px" className="ratio-bottle w-full object-cover" /></Link><div className="flex min-w-0 flex-col justify-center"><p className="text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-gold-dark">{house}</p><h3 className="mt-1 font-display text-[1.35rem] font-semibold leading-tight text-forest-deep"><Link href={href}>{product.name}</Link></h3><p className="mt-2 text-sm text-muted">{term("gender", product.gender, locale)}</p><Price value={product.price} locale={locale} className="mt-3" /><button type="button" onClick={order} className="mt-4 flex min-h-12 w-full max-w-xs items-center justify-center gap-2 rounded-lg bg-wine px-5 text-xs font-bold uppercase tracking-[0.14em] text-white"><IconBag width={17} height={17} />{locale === "ar" ? "اطلب الآن" : "Commander"}</button></div></article>;
  return <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-wine/10 bg-white shadow-[0_10px_30px_rgba(78,15,31,0.06)]"><Link href={href} className="block overflow-hidden bg-[#f7f0e4]" aria-label={product.name}><Image src={product.images.card} alt={product.name} width={800} height={1000} priority={priority} loading={priority ? undefined : "lazy"} sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw" className="ratio-bottle w-full object-cover transition-transform duration-700 group-hover:scale-[1.035]" /></Link><div className="flex flex-1 flex-col p-4 sm:p-5"><p className="text-[0.62rem] font-bold uppercase tracking-[0.15em] text-gold-dark">{house}</p><h3 className="mt-1 font-display text-[1.18rem] font-semibold leading-tight text-forest-deep sm:text-[1.35rem]"><Link href={href}>{product.name}</Link></h3><p className="mt-2 text-xs text-muted">{term("gender", product.gender, locale)}</p><Price value={product.price} locale={locale} className="mt-3" /><button type="button" onClick={order} className="mt-4 flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-wine px-3 text-[0.7rem] font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#4b0b1d]"><IconBag width={17} height={17} />{locale === "ar" ? "اطلب الآن" : "Commander"}</button></div></article>;
});
export function ProductGrid({ products, className, layout = "grid", priorityCount = 2 }: { products: Product[]; className?: string; layout?: "grid" | "list"; priorityCount?: number; }) { return <div className={cx(layout === "grid" ? "grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4" : "grid", className)}>{products.map((product, index) => <ProductCard key={product.slug} product={product} priority={index < priorityCount} index={index} layout={layout} />)}</div>; }
