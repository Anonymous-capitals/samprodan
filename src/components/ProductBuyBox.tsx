"use client";

import { useState } from "react";
import { Product } from "@/types";
import { useCart } from "@/components/CartProvider";
import { Button } from "@/components/ui/Button";
import { formatPrice } from "@/lib/utils";
import { COMPANY_INFO } from "@/types";

export function ProductBuyBox({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const [variantId, setVariantId] = useState<string | undefined>(product.variants?.[0]?.id);
  const [qty, setQty] = useState(1);

  const variant = product.variants?.find((v) => v.id === variantId);
  const unitPrice = variant?.price ?? product.price;
  const total = unitPrice * qty;

  const whatsappOrderUrl = () => {
    const message = `Namaskar Sampradan! I want to book/order:\n\n• ${product.name}${variant ? ` (${variant.name})` : ""}\n• Quantity: ${qty}\n• Total: ${formatPrice(total)}\n\nPlease confirm availability.`;
    return `https://wa.me/${COMPANY_INFO.whatsapp}?text=${encodeURIComponent(message)}`;
  };

  return (
    <div className="space-y-5">
      {product.variants && product.variants.length > 0 && (
        <div>
          <p className="text-sm font-medium text-[#1A1A2E] mb-2">Size / Variant</p>
          <div className="flex flex-wrap gap-2">
            {product.variants.map((v) => (
              <button
                key={v.id}
                onClick={() => setVariantId(v.id)}
                aria-pressed={variantId === v.id}
                disabled={v.stock === 0}
                className={`px-4 py-2 rounded-lg border text-sm transition-all disabled:opacity-40 ${
                  variantId === v.id ? "border-[#D4A574] bg-[#F5F0E8] font-medium" : "border-gray-200 hover:border-gray-400"
                }`}
              >
                {v.name} — {formatPrice(v.price)}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="flex items-center gap-4">
        <div className="flex items-center border border-gray-200 rounded-lg">
          <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="px-4 py-2.5 text-lg text-gray-600 hover:text-[#D4A574]" aria-label="Decrease quantity">−</button>
          <span className="w-10 text-center font-medium">{qty}</span>
          <button onClick={() => setQty((q) => q + 1)} className="px-4 py-2.5 text-lg text-gray-600 hover:text-[#D4A574]" aria-label="Increase quantity">+</button>
        </div>
        <span className="text-sm text-gray-500">Total: <strong className="text-[#1A1A2E] text-base">{formatPrice(total)}</strong></span>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <Button onClick={() => addToCart(product, variantId)} size="lg" className="flex-1">
          Add to Cart
        </Button>
        <a href={whatsappOrderUrl()} target="_blank" rel="noopener noreferrer" className="btn-whatsapp flex-1 !py-3.5 text-lg">
          Book on WhatsApp
        </a>
      </div>
      <a href={`tel:+91${COMPANY_INFO.phone}`} className="block text-center text-sm text-gray-500 hover:text-[#D4A574]">
        Or call us to book: +91 {COMPANY_INFO.phone}
      </a>
    </div>
  );
}