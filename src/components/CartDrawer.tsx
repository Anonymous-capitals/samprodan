"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/components/CartProvider";
import { formatPrice } from "@/lib/utils";
import { COMPANY_INFO } from "@/types";
import { Button } from "@/components/ui/Button";

export function CartDrawer() {
  const { cart, isOpen, setIsOpen, updateQuantity, removeFromCart, cartTotal } = useCart();

  const whatsappOrderUrl = () => {
    const lines = cart.map(
      (item) =>
        `• ${item.product.name}${item.variant ? ` (${item.variant.name})` : ""} x${item.quantity} — ${formatPrice((item.variant?.price ?? item.product.price) * item.quantity)}`
    );
    const message = `Namaskar Sampradan! I would like to order:\n\n${lines.join("\n")}\n\nTotal: ${formatPrice(cartTotal)}`;
    return `https://wa.me/${COMPANY_INFO.whatsapp}?text=${encodeURIComponent(message)}`;
  };

  return (
    <>
      <div
        className={`fixed inset-0 bg-black/40 z-[60] transition-opacity duration-300 ${isOpen ? "opacity-100" : "opacity-0 pointer-events-none"}`}
        onClick={() => setIsOpen(false)}
        aria-hidden="true"
      />
      <aside
        className={`fixed top-0 right-0 h-full w-full max-w-md bg-white z-[70] shadow-xl transition-transform duration-300 flex flex-col ${isOpen ? "translate-x-0" : "translate-x-full"}`}
        role="dialog"
        aria-label="Shopping cart"
      >
        <div className="flex items-center justify-between p-5 border-b border-gray-100">
          <h2 className="text-lg font-semibold text-[#2A1518]">Your Cart</h2>
          <button onClick={() => setIsOpen(false)} aria-label="Close cart" className="p-2 text-gray-500 hover:text-[#2A1518]">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {cart.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center gap-4 p-8 text-center">
            <svg className="w-16 h-16 text-gray-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            <p className="text-gray-500">Your cart is empty.</p>
            <Link href="/collections/all" onClick={() => setIsOpen(false)} className="btn-primary">Start Shopping</Link>
          </div>
        ) : (
          <>
            <ul className="flex-1 overflow-y-auto divide-y divide-gray-100">
              {cart.map((item) => {
                const price = item.variant?.price ?? item.product.price;
                return (
                  <li key={`${item.product.id}-${item.variant?.id ?? ""}`} className="flex gap-4 p-5">
                    <div className="relative w-20 h-20 rounded-lg overflow-hidden bg-gray-50 flex-shrink-0">
                      <Image src={item.product.images[0]} alt={item.product.name} fill className="object-cover" sizes="80px" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <Link href={`/products/${item.product.id}`} onClick={() => setIsOpen(false)} className="font-medium text-sm text-[#2A1518] line-clamp-2 hover:text-[#8C6A1F]">
                        {item.product.name}
                      </Link>
                      {item.variant && <p className="text-xs text-gray-500 mt-0.5">{item.variant.name}</p>}
                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center border border-gray-200 rounded-lg">
                          <button onClick={() => updateQuantity(item.product.id, item.quantity - 1, item.variant?.id)} className="px-2.5 py-1 text-gray-600 hover:text-[#8C6A1F]" aria-label="Decrease quantity">−</button>
                          <span className="px-2 text-sm font-medium" aria-live="polite">{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.product.id, item.quantity + 1, item.variant?.id)} className="px-2.5 py-1 text-gray-600 hover:text-[#8C6A1F]" aria-label="Increase quantity">+</button>
                        </div>
                        <span className="text-sm font-bold text-[#2A1518]">{formatPrice(price * item.quantity)}</span>
                      </div>
                    </div>
                    <button onClick={() => removeFromCart(item.product.id, item.variant?.id)} aria-label={`Remove ${item.product.name}`} className="p-1 self-start text-gray-400 hover:text-red-500">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </li>
                );
              })}
            </ul>

            <div className="border-t border-gray-100 p-5 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Subtotal</span>
                <span className="text-xl font-bold text-[#2A1518]">{formatPrice(cartTotal)}</span>
              </div>
              <p className="text-xs text-gray-500">Free delivery on all orders. Coupon FLAT05 for 5% off.</p>
              <a href={whatsappOrderUrl()} target="_blank" rel="noopener noreferrer" className="btn-whatsapp w-full">
                Order on WhatsApp
              </a>
              <Button variant="outline" className="w-full" onClick={() => setIsOpen(false)}>
                Continue Shopping
              </Button>
            </div>
          </>
        )}
      </aside>
    </>
  );
}