"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Product } from "@/types";
import { useCart } from "@/components/CartProvider";
import { useWishlist } from "@/components/WishlistProvider";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { formatPrice, classNames } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
  variant?: "default" | "compact" | "featured";
  priority?: boolean;
}

export function ProductCard({ product, variant = "default", priority = false }: ProductCardProps) {
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const inWishlist = isInWishlist(product.id);
  const [imageError, setImageError] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  if (variant === "compact") {
    return (
      <Link href={`/products/${product.id}`} className="flex gap-3 bg-white rounded-lg border border-gray-100 hover:border-[#8E1F2F]/30 transition-all p-2 group">
        <div className="relative w-20 h-20 flex-shrink-0 rounded-lg overflow-hidden bg-gray-50">
          {product.images[0] && !imageError && (
            <Image
              src={product.images[0]}
              alt={product.name}
              fill
              className="object-cover"
              sizes="80px"
            />
          )}
          {imageError && (
            <div className="w-full h-full flex items-center justify-center text-gray-400">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
          )}
        </div>
        <div className="flex-1 min-w-0 flex flex-col justify-between">
          <div>
            <p className="text-xs font-medium text-[#8C6A1F] uppercase tracking-wider">{product.category}</p>
            <h3 className="text-sm font-medium text-[#2A1518] line-clamp-1 group-hover:text-[#8E1F2F] transition-colors">{product.name}</h3>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-sm font-semibold text-[#2A1518]">{formatPrice(product.price)}</span>
              {product.originalPrice > product.price && (
                <span className="text-xs text-gray-400 line-through">{formatPrice(product.originalPrice)}</span>
              )}
              {product.discount > 0 && (
                <span className="text-xs bg-red-50 text-red-600 px-1.5 py-0.5 rounded">{product.discount}% OFF</span>
              )}
            </div>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Card hover className="flex flex-col h-full group relative">
      <div className="relative aspect-square overflow-hidden rounded-t-xl bg-[#F7EDE8]">
        <Link href={`/products/${product.id}`} className="absolute inset-0" aria-label={`View ${product.name}`}>
          {product.images[0] && !imageError && (
            <Image
              src={product.images[0]}
              alt={product.name}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              priority={priority}
              onError={() => setImageError(true)}
            />
          )}
          {imageError && (
            <div className="w-full h-full flex items-center justify-center text-gray-400">
              <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
          )}

          <div className="absolute top-3 left-3 right-3 flex justify-between">
            {product.isBestSeller && (
              <span className="bg-[#8E1F2F] text-white text-xs font-medium px-2 py-1 rounded">Best Seller</span>
            )}
            {product.isNew && (
              <span className="bg-[#8C6A1F] text-white text-xs font-medium px-2 py-1 rounded">New</span>
            )}
            {product.discount > 0 && (
              <span className="bg-red-500 text-white text-xs font-medium px-2 py-1 rounded">{product.discount}% OFF</span>
            )}
          </div>

          <button
            onClick={handleWishlist}
            className={classNames(
              "absolute top-3 right-3 p-2 rounded-full transition-all",
              "hover:scale-110",
              inWishlist
                ? "bg-red-500 text-white"
                : "bg-white/90 text-gray-600 hover:bg-red-50 hover:text-red-500"
            )}
            aria-label={inWishlist ? "Remove from wishlist" : "Add to wishlist"}
            aria-pressed={inWishlist}
          >
            <svg className="w-5 h-5" fill={inWishlist ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </button>
        </Link>

        <div className="absolute bottom-3 left-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-2 group-hover:translate-y-0">
          <Link
            href={`/products/${product.id}`}
            className="flex-1 bg-white text-[#2A1518] py-2 px-3 rounded-lg text-sm font-medium text-center hover:bg-[#F7EDE8] transition-colors shadow-md"
          >
            Quick View
          </Link>
        </div>
      </div>

      <div className="flex-1 flex flex-col p-4">
        <p className="text-xs font-medium text-[#8C6A1F] uppercase tracking-wider mb-1">{product.category}</p>
        <Link href={`/products/${product.id}`}>
          <h3 className="font-semibold text-[#2A1518] line-clamp-2 mb-2 group-hover:text-[#8E1F2F] transition-colors">{product.name}</h3>
        </Link>

        <div className="flex items-center gap-2 mb-2">
          <div className="flex items-center gap-1">
            <svg className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
            <span className="text-sm font-medium text-gray-700">{product.rating.toFixed(1)}</span>
            <span className="text-xs text-gray-400">({product.reviewCount})</span>
          </div>
        </div>

        <div className="flex items-center gap-3 mb-4">
          <span className="text-lg font-bold text-[#2A1518]">{formatPrice(product.price)}</span>
          {product.originalPrice > product.price && (
            <span className="text-sm text-gray-400 line-through">{formatPrice(product.originalPrice)}</span>
          )}
        </div>

        <div className="mt-auto pt-3 border-t border-gray-100">
          <Button
            onClick={handleAddToCart}
            className="w-full"
            size="md"
            aria-label={`Add ${product.name} to cart`}
          >
            Add to Cart
          </Button>
        </div>
      </div>
    </Card>
  );
}