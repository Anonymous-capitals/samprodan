"use client";

import { useState } from "react";
import { ProductCard } from "@/components/ProductCard";
import { Product } from "@/types";
import { classNames } from "@/lib/utils";

export function BestSelectionTabs({ bestSellers, trending }: { bestSellers: Product[]; trending: Product[] }) {
  const [tab, setTab] = useState<"bestseller" | "trending">("bestseller");
  const products = tab === "bestseller" ? bestSellers : trending;

  return (
    <div>
      <div className="flex justify-center gap-3 mb-10">
        {(["bestseller", "trending"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            aria-pressed={tab === t}
            className={classNames(
              "px-6 py-2.5 rounded-full text-sm font-medium capitalize transition-all border",
              tab === t
                ? "bg-[#1A1A2E] text-white border-[#1A1A2E]"
                : "bg-white text-[#1A1A2E] border-gray-200 hover:border-[#D4A574]"
            )}
          >
            {t}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 xl:gap-5">
        {products.slice(0, 8).map((product, i) => (
          <ProductCard key={product.id} product={product} priority={i < 4} />
        ))}
      </div>
    </div>
  );
}