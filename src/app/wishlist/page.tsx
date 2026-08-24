"use client";

import Link from "next/link";
import Image from "next/image";
import { useWishlist } from "@/components/WishlistProvider";
import { useCart } from "@/components/CartProvider";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

export default function WishlistPage() {
  const { wishlist, toggleWishlist } = useWishlist();
  const { addToCart } = useCart();

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold text-[#1A1A2E]">My Wishlist</h1>

      {wishlist.length === 0 ? (
        <div className="text-center py-24">
          <svg className="w-16 h-16 text-gray-200 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
          <p className="text-gray-500 mt-4">Your wishlist is empty.</p>
          <Link href="/collections/all" className="btn-primary inline-flex mt-6">Explore Products</Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
          {wishlist.map((item) => (
            <div key={item.product.id} className="card p-4 flex gap-4">
              <Link href={`/products/${item.product.id}`} className="relative w-28 h-28 rounded-lg overflow-hidden bg-gray-50 flex-shrink-0">
                <Image src={item.product.images[0]} alt={item.product.name} fill className="object-cover" sizes="112px" />
              </Link>
              <div className="flex-1 min-w-0 flex flex-col">
                <Link href={`/products/${item.product.id}`} className="font-medium text-[#1A1A2E] line-clamp-2 hover:text-[#D4A574]">{item.product.name}</Link>
                <span className="font-bold mt-1">{formatPrice(item.product.price)}</span>
                <div className="mt-auto flex gap-2 pt-2">
                  <Button size="sm" onClick={() => addToCart(item.product)}>Add to Cart</Button>
                  <Button size="sm" variant="ghost" onClick={() => toggleWishlist(item.product)} aria-label={`Remove ${item.product.name} from wishlist`}>Remove</Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

