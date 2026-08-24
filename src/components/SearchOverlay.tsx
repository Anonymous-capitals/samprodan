"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { searchProducts } from "@/lib/search";
import { formatPrice } from "@/lib/utils";

export function SearchOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const results = searchProducts(query);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 50);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
      setQuery("");
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[80] bg-[#2A1518]/40 backdrop-blur-xl animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Search products"
    >
      <div className="max-w-2xl mx-auto pt-24 px-4" onClick={(e) => e.stopPropagation()}>
        <div className="relative">
          <svg className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search mukut, topor, gachkouto..."
            className="w-full pl-14 pr-14 py-4 rounded-2xl bg-white shadow-2xl text-lg text-[#2A1518] placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#C9A227]"
            aria-label="Search products"
          />
          <button onClick={onClose} aria-label="Close search" className="absolute right-4 top-1/2 -translate-y-1/2 p-2 text-gray-400 hover:text-[#2A1518]">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {query.trim() !== "" && (
          <div className="mt-4 bg-white rounded-2xl shadow-2xl overflow-hidden max-h-[60vh] overflow-y-auto">
            {results.length === 0 ? (
              <p className="p-8 text-center text-gray-500">No products found for &ldquo;{query}&rdquo;.</p>
            ) : (
              <ul className="divide-y divide-gray-100">
                {results.map((p) => (
                  <li key={p.id}>
                    <Link href={`/products/${p.id}`} onClick={onClose} className="flex items-center gap-4 p-4 hover:bg-[#F7EDE8] transition-colors">
                      <div className="relative w-14 h-14 rounded-lg overflow-hidden bg-gray-50 flex-shrink-0">
                        <Image src={p.images[0]} alt="" fill className="object-cover" sizes="56px" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-[#2A1518] truncate">{p.name}</p>
                        <p className="text-sm text-gray-500 capitalize">{p.category}</p>
                      </div>
                      <span className="font-bold text-[#2A1518]">{formatPrice(p.price)}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        {query.trim() === "" && (
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {["Mukut", "Topor", "Gachkouto", "Panpata", "Kulo"].map((term) => (
              <button key={term} onClick={() => setQuery(term)} className="px-4 py-2 rounded-full bg-white/80 text-sm font-medium text-[#2A1518] hover:bg-white transition-colors">
                {term}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}