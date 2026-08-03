"use client";

import { useRef } from "react";
import type { Product } from "@/lib/types";
import { cx } from "@/lib/utils";
import { IconArrowLeft, IconArrowRight } from "@/components/ui/Icons";
import { ProductCard } from "./ProductCard";

export function ProductRail({
  products,
  className,
  showInspiration = true,
}: {
  products: Product[];
  className?: string;
  showInspiration?: boolean;
}) {
  const ref = useRef<HTMLUListElement>(null);

  const scrollBy = (dir: 1 | -1) => {
    const el = ref.current;
    if (!el) return;
    const step = el.clientWidth * 0.66;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <div className={cx("relative", className)}>
      <ul ref={ref} className="rail gap-5 pb-2 lg:gap-8">
        {products.map((p, i) => (
          <li
            key={p.slug}
            className="w-[calc(50%-0.625rem)] sm:w-[calc(38%-1rem)] lg:w-[calc(25%-1.5rem)]"
          >
            <ProductCard product={p} index={i} showInspiration={showInspiration} />
          </li>
        ))}
      </ul>

      <div className="mt-8 flex justify-center gap-2 lg:justify-end">
        <button
          onClick={() => scrollBy(-1)}
          aria-label="Précédent"
          className="grid size-11 place-items-center border border-forest/15 text-forest-deep transition-all duration-400 hover:border-forest hover:bg-forest hover:text-cream"
        >
          <IconArrowLeft width={17} height={17} />
        </button>
        <button
          onClick={() => scrollBy(1)}
          aria-label="Suivant"
          className="grid size-11 place-items-center border border-forest/15 text-forest-deep transition-all duration-400 hover:border-forest hover:bg-forest hover:text-cream"
        >
          <IconArrowRight width={17} height={17} />
        </button>
      </div>
    </div>
  );
}
