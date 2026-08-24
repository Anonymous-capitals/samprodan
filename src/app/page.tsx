import Link from "next/link";
import Image from "next/image";
import { HeroSlider } from "@/components/HeroSlider";
import { ProductCard } from "@/components/ProductCard";
import { BestSelectionTabs } from "@/components/BestSelectionTabs";
import { getBestSellers, getTrending, getProductsByCategory } from "@/lib/products";
import { COMPANY_INFO } from "@/types";

const chips = ["Traditional", "Jewelry", "Wedding", "Accessories", "Celebration", "Decor", "Exclusive"];

const weddingCategories = [
  { name: "Bride's Mukut", tagline: "The Crown of a Bengali Bride", slug: "mukut", image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=400&h=500&fit=crop&auto=format&q=80" },
  { name: "Groom's Topor", tagline: "Where Craft Meets Ceremony", slug: "topor", image: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=400&h=500&fit=crop&auto=format&q=80" },
  { name: "Gachkouto", tagline: "Made for Moments That Matter", slug: "gachkouto", image: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=400&h=500&fit=crop&auto=format&q=80" },
  { name: "Punya Kulo", tagline: "Every Kulo Tells a Story", slug: "punya-kulo", image: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=400&h=500&fit=crop&auto=format&q=80" },
  { name: "Borondala", tagline: "Bodhu Boron", slug: "borondala", image: "https://images.unsplash.com/photo-1571513722275-4b41940f54b8?w=400&h=500&fit=crop&auto=format&q=80" },
  { name: "Panpata", tagline: "Honouring the Ritual of First Sight", slug: "panpata", image: "https://images.unsplash.com/photo-1519741497674-611481863552?w=400&h=500&fit=crop&auto=format&q=80" },
  { name: "Dorpon", tagline: "The Mirror of New Beginnings", slug: "dorpon", image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=400&h=500&fit=crop&auto=format&q=80" },
  { name: "Tottosuchi", tagline: "The Tradition Behind Every Totto", slug: "tottosuchi", image: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=400&h=500&fit=crop&auto=format&q=80" },
];

const reels = [
  { label: "Mukut", slug: "mukut", image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=300&h=520&fit=crop&auto=format&q=80" },
  { label: "Panpata", slug: "panpata", image: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=300&h=520&fit=crop&auto=format&q=80" },
  { label: "Gachkouto", slug: "gachkouto", image: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=300&h=520&fit=crop&auto=format&q=80" },
  { label: "Vivaah Essentials", slug: "vivaah-essentials", image: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=300&h=520&fit=crop&auto=format&q=80" },
  { label: "Punya Kulo", slug: "punya-kulo", image: "https://images.unsplash.com/photo-1571513722275-4b41940f54b8?w=300&h=520&fit=crop&auto=format&q=80" },
];

export default function Home() {
  const mukut = getProductsByCategory("mukut");
  const deals = [...getBestSellers(), ...getTrending()].filter((p, i, a) => a.findIndex((x) => x.id === p.id) === i).slice(0, 8);
  const forever = getBestSellers();

  return (
    <>
      <HeroSlider />

      {/* Stats */}
      <section className="bg-[#1A1A2E] py-10">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
          <div><p className="text-3xl font-bold text-[#D4A574]">50K+</p><p className="text-white/80 mt-1">People Trust Us</p></div>
          <div><p className="text-3xl font-bold text-[#D4A574]">Free</p><p className="text-white/80 mt-1">Delivery For All Orders</p></div>
          <div><p className="text-3xl font-bold text-[#D4A574]">1000+</p><p className="text-white/80 mt-1">Verified Skilled Artists</p></div>
        </div>
      </section>

      {/* Category chips */}
      <section className="py-10 border-b border-gray-100">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-4 overflow-x-auto pb-2 snap-x">
            {chips.map((chip) => (
              <Link key={chip} href={`/collections/${chip.toLowerCase()}`} className="flex-shrink-0 snap-start px-6 py-3 rounded-full border border-gray-200 text-sm font-medium text-[#1A1A2E] hover:bg-[#F5F0E8] hover:border-[#D4A574] transition-all">
                {chip}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Our Best Selection */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-[#1A1A2E]">Our Best Selection</h2>
        </div>
        <BestSelectionTabs bestSellers={getBestSellers()} trending={getTrending()} />
        <div className="text-center mt-10">
          <Link href="/collections/bestseller" className="btn-secondary">View More</Link>
        </div>
      </section>

      {/* Reels */}
      <section className="bg-[#F5F0E8] py-12">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-[#1A1A2E] mb-10">#ReelSeDilTak</h2>
          <div className="flex gap-5 overflow-x-auto pb-2 snap-x">
            {reels.map((reel) => (
              <Link key={reel.slug} href={`/collections/${reel.slug}`} className="group relative flex-shrink-0 w-56 h-96 rounded-2xl overflow-hidden snap-start">
                <Image src={reel.image} alt={reel.label} fill className="object-cover group-hover:scale-105 transition-transform duration-500" sizes="224px" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <span className="absolute bottom-16 left-4 right-4 text-white font-semibold">{reel.label}</span>
                <span className="absolute bottom-5 left-4 bg-white text-[#1A1A2E] text-sm font-medium px-4 py-2 rounded-full">Shop Now</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Everything for Your Wedding */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-3xl font-bold text-center text-[#1A1A2E] mb-12">Everything for Your Wedding</h2>
        <ul className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {weddingCategories.map((cat) => (
            <li key={cat.name}>
              <Link href={`/collections/${cat.slug}`} className="group block relative rounded-2xl overflow-hidden aspect-[4/5]">
                <Image src={cat.image} alt={cat.name} fill className="object-cover group-hover:scale-105 transition-transform duration-500" sizes="(max-width: 768px) 50vw, 25vw" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A2E]/85 via-[#1A1A2E]/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4 text-center">
                  <p className="text-white/70 text-xs italic">{cat.tagline}</p>
                  <hr className="border-white/30 my-2 w-10 mx-auto" />
                  <p className="text-white font-semibold">{cat.name}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Save Bengal's Art */}
      <section className="bg-gradient-to-r from-[#1A1A2E] to-[#2A2A3E] py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-white leading-snug">Their art is the heartbeat of Bengal — don&apos;t let it fade away.</h2>
          <Link href="/contact" className="inline-block mt-8 btn-primary">Support Bengal&apos;s Artisans</Link>
        </div>
      </section>

      {/* Her Day, Her Mukut */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-10">
          <h2 className="text-3xl font-bold text-[#1A1A2E]">Her Day, Her Mukut</h2>
          <p className="text-gray-600 mt-2">More than an ornament — it&apos;s the emotion of becoming a bride.</p>
        </div>
        <ProductRow products={mukut} />
        <div className="text-center mt-10">
          <Link href="/collections/mukut" className="btn-secondary">View All</Link>
        </div>
      </section>

      {/* Steal the Deal */}
      <section className="bg-[#F5F0E8] py-12">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <h2 className="text-3xl font-bold text-[#1A1A2E]">Steal the Deal</h2>
            <p className="text-gray-600 mt-2 max-w-2xl mx-auto">Don&apos;t miss out on our hottest offers! Exclusive discounts and limited-time deals on your favourite picks.</p>
          </div>
          <ProductRow products={deals} />
        </div>
      </section>

      {/* For Your Forever */}
      <section className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-[#1A1A2E]"><span className="text-[#D4A574]">卍</span> For Your Forever! <span className="text-[#D4A574]">卍</span></h2>
          <p className="text-gray-600 mt-2">From one artisan&apos;s hand to another&apos;s heart — crafted to bless your special day.</p>
        </div>
        <ProductRow products={forever} />
        <div className="mt-14 rounded-3xl bg-[#1A1A2E] py-14 px-6 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-white">Need Help Choosing? Talk to Us</h2>
          <p className="text-white/70 mt-3 max-w-xl mx-auto">Call or WhatsApp us at +91 {COMPANY_INFO.phone} — we&apos;ll help you pick the perfect pieces for your big day.</p>
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            <a href={`https://wa.me/${COMPANY_INFO.whatsapp}`} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">WhatsApp Us</a>
            <a href={`tel:+91${COMPANY_INFO.phone}`} className="btn-primary">Call Now</a>
          </div>
        </div>
      </section>
    </>
  );
}

function ProductRow({ products }: { products: ReturnType<typeof getBestSellers> }) {
  return (
    <div className="flex gap-4 overflow-x-auto pb-4 snap-x">
      {products.map((product, i) => (
        <div key={product.id} className="flex-shrink-0 w-80 xl:w-[23rem] snap-start">
          <ProductCard product={product} priority={i < 2} />
        </div>
      ))}
    </div>
  );
}



