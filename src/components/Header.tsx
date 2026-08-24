"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/components/CartProvider";
import { useWishlist } from "@/components/WishlistProvider";
import { SearchOverlay } from "@/components/SearchOverlay";
import { COMPANY_INFO } from "@/types";
import { classNames } from "@/lib/utils";

const navigation = [
  { name: "Home", href: "/" },
  { name: "Mukut", href: "/collections/mukut" },
  { name: "Topor", href: "/collections/topor" },
  { name: "Gachkouto", href: "/collections/gachkouto" },
  { name: "Punya Kulo", href: "/collections/punya-kulo" },
  { name: "Borondala", href: "/collections/borondala" },
  { name: "Panpata", href: "/collections/panpata" },
  { name: "Vivaah Essentials", href: "/collections/vivaah-essentials" },
];

function SearchIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
    </svg>
  );
}

export function Header() {
  const { cartCount, setIsOpen: setCartOpen } = useCart();
  const { wishlistCount } = useWishlist();
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-50">
        <div className="bg-[#2A1518] py-2 px-4 text-center text-xs sm:text-sm text-[#F7EDE8] font-medium tracking-wide">
          Free Delivery On All Orders <span className="text-[#E3C766] mx-1">•</span> Flat 5% Off — Code: <span className="text-[#E3C766] font-semibold">FLAT05</span>
        </div>

        <nav className="bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-sm" aria-label="Main navigation">
          <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
            <div className="flex items-center justify-between h-16">
              <button
                onClick={() => setMenuOpen(true)}
                className="lg:hidden p-2 -ml-2 text-[#2A1518] hover:text-[#8C6A1F]"
                aria-label="Open menu"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>

              <Link href="/" className="flex items-baseline gap-2" aria-label="Sampradan Home">
                <span className="text-2xl sm:text-[1.7rem] text-[#2A1518]" style={{ fontFamily: "var(--font-rozha), serif" }}>Sampradan</span>
                <span className="hidden xl:inline text-[10px] text-[#8C6A1F] uppercase tracking-[0.2em] font-semibold whitespace-nowrap">Bridal &amp; Wedding</span>
              </Link>

              <div className="hidden lg:flex items-center gap-0.5 xl:gap-1">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="px-2 xl:px-3 py-2 text-[13px] xl:text-sm font-medium text-[#2A1518]/80 hover:text-[#8E1F2F] transition-colors relative group whitespace-nowrap"
                  >
                    {item.name}
                    <span className="absolute bottom-0.5 left-2 right-2 xl:left-3 xl:right-3 h-0.5 bg-[#8E1F2F] scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
                  </Link>
                ))}
              </div>

              <div className="flex items-center gap-1 sm:gap-2">
                <button
                  onClick={() => setSearchOpen(true)}
                  className="p-2.5 text-[#2A1518] hover:text-[#8C6A1F] hover:bg-[#F7EDE8] rounded-full transition-all"
                  aria-label="Search"
                >
                  <SearchIcon />
                </button>

                <Link
                  href="/wishlist"
                  className="relative p-2.5 text-[#2A1518] hover:text-[#8C6A1F] hover:bg-[#F7EDE8] rounded-full transition-all"
                  aria-label={`Wishlist (${wishlistCount} items)`}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                  {wishlistCount > 0 && <Badge count={wishlistCount} />}
                </Link>

                <button
                  onClick={() => setCartOpen(true)}
                  className="relative p-2.5 text-[#2A1518] hover:text-[#8C6A1F] hover:bg-[#F7EDE8] rounded-full transition-all"
                  aria-label={`Shopping cart (${cartCount} items)`}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                  </svg>
                  {cartCount > 0 && <Badge count={cartCount} />}
                </button>

                <a
                  href={`https://wa.me/${COMPANY_INFO.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden md:flex items-center gap-2 ml-2 px-4 xl:px-5 py-2.5 bg-[#25D366] text-white rounded-full text-sm font-semibold hover:bg-[#1DB954] transition-colors shadow-sm whitespace-nowrap"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.263.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.402h-.004a9.87 9.87 0 01-5.031-1.378 9.86 9.86 0 01-.474-.347l-.047-.041L4.521 7.48a9.87 9.87 0 011.378-5.03 9.87 9.87 0 018.126 1.378 9.87 9.87 0 012.895 7.938 9.87 9.87 0 01-2.135 3.966 9.87 9.87 0 01-4.884 1.352"/></svg>
                  Book Now
                </a>
              </div>
            </div>
          </div>
        </nav>
      </header>

      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />

      {/* Mobile menu drawer */}
      <div
        className={classNames(
          "fixed inset-0 bg-black/40 backdrop-blur-sm z-[60] lg:hidden transition-opacity duration-300",
          menuOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        )}
        onClick={() => setMenuOpen(false)}
        aria-hidden="true"
      />
      <aside
        className={classNames(
          "fixed top-0 left-0 h-full w-80 max-w-[85vw] bg-white z-[70] shadow-2xl transition-transform duration-300 flex flex-col lg:hidden",
          menuOpen ? "translate-x-0" : "-translate-x-full"
        )}
        role="dialog"
        aria-label="Menu"
      >
        <div className="flex items-center justify-between p-5 border-b border-[#EADFDA]">
          <span className="text-2xl text-[#2A1518]" style={{ fontFamily: "var(--font-rozha), serif" }}>Sampradan</span>
          <button onClick={() => setMenuOpen(false)} aria-label="Close menu" className="p-2 text-gray-500 hover:text-[#2A1518]">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <button
          onClick={() => { setMenuOpen(false); setSearchOpen(true); }}
          className="flex items-center gap-3 mx-5 mt-5 px-4 py-3 bg-[#F7EDE8] rounded-xl text-sm text-gray-500"
        >
          <SearchIcon />
          Search products...
        </button>

        <nav className="flex-1 overflow-y-auto p-5" aria-label="Mobile navigation">
          <ul className="space-y-1">
            {navigation.map((item) => (
              <li key={item.name}>
                <Link
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="block px-4 py-3 rounded-xl text-[15px] font-medium text-[#2A1518] hover:bg-[#F7EDE8] hover:text-[#8C6A1F] transition-colors"
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="p-5 border-t border-gray-100 space-y-3">
          <a
            href={`https://wa.me/${COMPANY_INFO.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp w-full !py-3"
          >
            Book on WhatsApp
          </a>
          <a href={`tel:+91${COMPANY_INFO.phone}`} className="btn-secondary w-full !py-3">
            Call +91 {COMPANY_INFO.phone}
          </a>
        </div>
      </aside>
    </>
  );
}

function Badge({ count }: { count: number }) {
  return (
    <span className="absolute -top-0.5 -right-0.5 bg-[#C9A227] text-white text-[10px] font-bold min-w-[18px] h-[18px] px-1 rounded-full flex items-center justify-center">
      {count > 9 ? "9+" : count}
    </span>
  );
}