import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getProductById, getRelatedProducts, PRODUCTS } from "@/lib/products";
import { formatPrice } from "@/lib/utils";
import { ProductBuyBox } from "@/components/ProductBuyBox";
import { ProductCard } from "@/components/ProductCard";
import { COMPANY_INFO } from "@/types";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = getProductById(id);
  if (!product) return { title: "Product Not Found" };
  return {
    title: product.name,
    description: product.description,
    openGraph: { images: [{ url: product.images[0] }] },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = getProductById(id);
  if (!product) notFound();

  const related = getRelatedProducts(product.id);

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <nav aria-label="Breadcrumb" className="text-sm text-gray-500 mb-6">
        <Link href="/" className="hover:text-[#8C6A1F]">Home</Link>
        <span className="mx-2">/</span>
        <Link href={`/collections/${product.category}`} className="hover:text-[#8C6A1F] capitalize">{product.category}</Link>
        <span className="mx-2">/</span>
        <span className="text-[#2A1518]">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div>
          <div className="relative aspect-square rounded-2xl overflow-hidden bg-gray-50">
            <Image src={product.images[0]} alt={product.name} fill priority className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
            {product.discount > 0 && (
              <span className="absolute top-4 left-4 bg-red-500 text-white text-sm font-medium px-3 py-1.5 rounded-full">{product.discount}% OFF</span>
            )}
          </div>
          <div className="flex gap-3 mt-4">
            {product.images.map((image, i) => (
              <div key={i} className="relative w-20 h-20 rounded-lg overflow-hidden border border-gray-200">
                <Image src={image} alt={`${product.name} view ${i + 1}`} fill className="object-cover" sizes="80px" />
              </div>
            ))}
          </div>
        </div>

        <div>
          <p className="text-xs font-medium text-[#8C6A1F] uppercase tracking-widest mb-2">{product.category}</p>
          <h1 className="text-3xl font-bold text-[#2A1518]">{product.name}</h1>

          <div className="flex items-center gap-2 mt-3">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <svg key={i} className={`w-4 h-4 ${i < Math.round(product.rating) ? "text-yellow-400" : "text-gray-200"} fill-current`} viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
              ))}
            </div>
            <span className="text-sm text-gray-500">{product.rating.toFixed(1)} ({product.reviewCount} reviews)</span>
          </div>

          <div className="flex items-center gap-3 mt-5">
            <span className="text-3xl font-bold text-[#2A1518]">{formatPrice(product.price)}</span>
            {product.originalPrice > product.price && (
              <>
                <span className="text-lg text-gray-400 line-through">{formatPrice(product.originalPrice)}</span>
                <span className="badge badge-red">Save {formatPrice(product.originalPrice - product.price)}</span>
              </>
            )}
          </div>

          <p className="text-gray-600 mt-5 leading-relaxed">{product.description}</p>

          <p className="mt-4 text-sm">
            {product.inStock ? (
              <span className="text-green-600 font-medium">✓ In Stock — Free Delivery</span>
            ) : (
              <span className="text-red-500 font-medium">Out of Stock</span>
            )}
          </p>

          <div className="mt-8 border-t border-gray-100 pt-8">
            <ProductBuyBox product={product} />
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-20">
          <h2 className="text-2xl font-bold text-[#2A1518] mb-8">You May Also Like</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {related.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      )}

      <section className="mt-16 rounded-2xl bg-[#F7EDE8] p-8 text-center">
        <h2 className="text-xl font-semibold text-[#2A1518]">Have questions about this product?</h2>
        <p className="text-gray-600 mt-2">Call or WhatsApp us at +91 {COMPANY_INFO.phone} — we&apos;re happy to help.</p>
        <a href={`https://wa.me/${COMPANY_INFO.whatsapp}?text=${encodeURIComponent(`Namaskar! I have a question about: ${product.name}`)}`} target="_blank" rel="noopener noreferrer" className="btn-whatsapp inline-flex mt-5">
          Ask on WhatsApp
        </a>
      </section>
    </div>
  );
}

