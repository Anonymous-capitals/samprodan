import Link from "next/link";
import { notFound } from "next/navigation";
import { getProductsByCategory } from "@/lib/products";
import { ProductCard } from "@/components/ProductCard";
import { CATEGORIES } from "@/types";

const validSlugs = [...CATEGORIES.map((c) => c.slug), "all", "vivaah-essentials", "bestseller"];

export function generateStaticParams() {
  return validSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = CATEGORIES.find((c) => c.slug === slug);
  const title = category ? category.name : slug === "all" ? "All Products" : slug === "bestseller" ? "Bestsellers" : slug.replace(/-/g, " ");
  return { title: `${title} — Collection` };
}

export default async function CollectionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!validSlugs.includes(slug)) notFound();

  let products = getProductsByCategory(slug);
  if (slug === "bestseller") {
    const { getBestSellers } = await import("@/lib/products");
    products = getBestSellers();
  }

  const category = CATEGORIES.find((c) => c.slug === slug);

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <nav aria-label="Breadcrumb" className="text-sm text-gray-500 mb-6">
        <Link href="/" className="hover:text-[#8C6A1F]">Home</Link>
        <span className="mx-2">/</span>
        <span className="text-[#2A1518] capitalize">{category?.name ?? slug.replace(/-/g, " ")}</span>
      </nav>

      <div className="mb-2">
        <p className="font-bengali text-[#8E1F2F] text-lg">শুভ দৃষ্টি</p>
        <h1 className="text-3xl sm:text-4xl text-[#2A1518]">{category?.name ?? (slug === "all" ? "All Products" : slug === "bestseller" ? "Bestsellers" : slug.replace(/-/g, " "))}</h1>
        {category?.description && <p className="text-[#6B5350] mt-2">{category.description}</p>}
        <p className="text-sm text-[#6B5350] mt-2">{products.length} products</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 xl:gap-5 mt-8">
        {products.map((product, i) => (
          <ProductCard key={product.id} product={product} priority={i < 4} />
        ))}
      </div>
    </div>
  );
}

