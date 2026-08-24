import { Product } from "@/types";

// ponytail: real photos sourced from Wikimedia Commons, served locally so Brave shields/adblockers can't block them
const pair = (a: string, b: string) => [a, b];

export const PRODUCTS: Product[] = [
  // ---- Mukut ----
  { id: "golden-touch-mukut-bengali-bride", name: "Golden Touch Mukut Bengali Bride", description: "Elegant rajmukut with golden accents, handcrafted for the Bengali bride. Traditional design with a royal finish for her special day.", price: 949, originalPrice: 999, discount: 6, images: pair("/images/products/golden-touch-mukut-bengali-bride-1.jpg", "/images/products/golden-touch-mukut-bengali-bride-2.jpg"), category: "mukut", tags: ["bride", "rajmukut", "golden"], rating: 4.8, reviewCount: 18, isBestSeller: false, isNew: false, inStock: true },
  { id: "royal-classic-bridal-crown", name: "Royal Classic Bridal Crown", description: "Majestic bridal crown with classic design elements. Handcrafted with attention to detail for regal elegance.", price: 749, originalPrice: 999, discount: 26, images: pair("/images/products/royal-classic-bridal-crown-1.jpg", "/images/products/royal-classic-bridal-crown-2.jpg"), category: "mukut", tags: ["bride", "royal", "crown"], rating: 4.9, reviewCount: 31, isBestSeller: true, isNew: false, inStock: true },
  { id: "royal-designer-bridal-mukut-1", name: "Royal Designer Bridal Mukut", description: "Designer mukut blending contemporary aesthetics with traditional roots. A unique statement piece.", price: 829, originalPrice: 999, discount: 18, images: pair("/images/products/royal-designer-bridal-mukut-1-1.jpg", "/images/products/royal-designer-bridal-mukut-1-2.jpg"), category: "mukut", tags: ["bride", "designer"], rating: 4.8, reviewCount: 15, isBestSeller: false, isNew: true, inStock: true },
  { id: "shubhodrishti-bridal-mukut-classic-bengali-elegance", name: "Shubhodrishti Bridal Mukut – Classic Bengali Elegance", description: "'Shubhodrishti' means auspicious sight. A timeless mukut for the first look ceremony.", price: 819, originalPrice: 899, discount: 9, images: pair("/images/products/shubhodrishti-bridal-mukut-classic-bengali-elegance-1.jpg", "/images/products/shubhodrishti-bridal-mukut-classic-bengali-elegance-2.jpg"), category: "mukut", tags: ["bride", "classic", "bridal"], rating: 4.8, reviewCount: 19, isBestSeller: false, isNew: false, inStock: true },
  { id: "elegant-bridal-wedding-mukut", name: "Elegant Bridal Wedding Mukut", description: "Sophisticated mukut combining traditional craftsmanship with contemporary style.", price: 749, originalPrice: 979, discount: 24, images: pair("/images/products/elegant-bridal-wedding-mukut-1.jpg", "/images/products/elegant-bridal-wedding-mukut-2.jpg"), category: "mukut", tags: ["bride", "elegant"], rating: 4.7, reviewCount: 14, isBestSeller: false, isNew: true, inStock: true },
  { id: "golden-kundan-bridal-mukut", name: "Golden Kundan Bridal Mukut", description: "Kundan-studded golden mukut for the traditional Bengali bride.", price: 849, originalPrice: 999, discount: 16, images: pair("/images/products/golden-kundan-bridal-mukut-1.jpg", "/images/products/golden-kundan-bridal-mukut-2.jpg"), category: "mukut", tags: ["bride", "kundan", "golden"], rating: 4.7, reviewCount: 13, isBestSeller: false, isNew: false, inStock: true },
  { id: "bengali-red-white-bridal-mukut", name: "Bengali Red White Bridal Mukut", description: "Iconic red-and-white mukut, the classic symbol of a Bengali bride.", price: 689, originalPrice: 849, discount: 19, images: pair("/images/products/bengali-red-white-bridal-mukut-1.jpg", "/images/products/bengali-red-white-bridal-mukut-2.jpg"), category: "mukut", tags: ["bride", "red", "traditional"], rating: 4.0, reviewCount: 10, isBestSeller: false, isNew: false, inStock: true },
  { id: "sonarashi-golden-elegance-in-miniature", name: "SonaRashi – Golden Elegance Briddhi Mukut", description: "Miniature briddhi mukut in golden elegance, perfect for rituals.", price: 399, originalPrice: 699, discount: 43, images: pair("/images/products/sonarashi-golden-elegance-in-miniature-1.jpg", "/images/products/sonarashi-golden-elegance-in-miniature-2.jpg"), category: "mukut", tags: ["briddhi", "golden", "ritual"], rating: 4.6, reviewCount: 21, isBestSeller: true, isNew: false, inStock: true },
  { id: "subarna-shubho-bibaho-shola-mukut", name: "Subarna Shubho Bibaho Shola Mukut", description: "Handcrafted sholapith mukut in subarna gold tones for shubho bibaho.", price: 929, originalPrice: 1329, discount: 31, images: pair("/images/products/subarna-shubho-bibaho-shola-mukut-1.jpg", "/images/products/subarna-shubho-bibaho-shola-mukut-2.jpg"), category: "mukut", tags: ["sholapith", "gold", "wedding"], rating: 4.9, reviewCount: 17, isBestSeller: false, isNew: false, inStock: true },
  { id: "handcrafted-bengali-bridal-mukut-trio", name: "Handcrafted Bengali Bridal Mukut Trio", description: "A set of three handcrafted mukuts for all wedding rituals.", price: 1049, originalPrice: 1599, discount: 35, images: pair("/images/products/handcrafted-bengali-bridal-mukut-trio-1.jpg", "/images/products/handcrafted-bengali-bridal-mukut-trio-2.jpg"), category: "mukut", tags: ["trio", "set", "bride"], rating: 4.8, reviewCount: 12, isBestSeller: false, isNew: true, inStock: true },

  // ---- Topor ----
  { id: "regal-sholapith-topor-for-groom", name: "Regal Sholapith Topor for Groom (14 inch X 24 inch)", description: "Handcrafted traditional Bengali groom's topor in premium sholapith with intricate detailing.", price: 1349, originalPrice: 1699, discount: 21, images: pair("/images/products/regal-sholapith-topor-for-groom-a.jpg", "/images/products/regal-sholapith-topor-for-groom-b.jpg"), category: "topor", tags: ["groom", "sholapith", "bestseller"], rating: 5.0, reviewCount: 24, isBestSeller: true, isNew: false, inStock: true, variants: [{ id: "topor-standard", name: "Standard (14\" x 24\")", price: 1349, stock: 15 }, { id: "topor-large", name: "Large (16\" x 26\")", price: 1599, stock: 8 }] },
  { id: "classic-handcrafted-bengali-topor", name: "Classic Handcrafted Bengali Topor (14 inch X 24 inch)", description: "Classic groom's topor with authentic sholapith craftsmanship.", price: 1199, originalPrice: 1499, discount: 20, images: pair("/images/products/classic-handcrafted-bengali-topor-1.jpg", "/images/products/classic-handcrafted-bengali-topor-2.jpg"), category: "topor", tags: ["groom", "classic"], rating: 4.9, reviewCount: 27, isBestSeller: true, isNew: false, inStock: true },
  { id: "royal-white-topor-groom", name: "Royal White Topor for Groom", description: "Pristine white topor symbolising purity for the big day.", price: 999, originalPrice: 1299, discount: 23, images: pair("/images/products/royal-white-topor-groom-1.jpg", "/images/products/royal-white-topor-groom-2.jpg"), category: "topor", tags: ["groom", "white"], rating: 4.7, reviewCount: 11, isBestSeller: false, isNew: true, inStock: true },

  // ---- Gachkouto ----
  { id: "shubho-bibaho-gachkouto-wedding-essential", name: "Shubho Bibaho Gachkouto – Wedding Essential", description: "Beautifully decorated gachkouto symbolising growth and prosperity in married life.", price: 879, originalPrice: 999, discount: 13, images: pair("/images/products/shubho-bibaho-gachkouto-wedding-essential-1.jpg", "/images/products/shubho-bibaho-gachkouto-wedding-essential-2.jpg"), category: "gachkouto", tags: ["gachkouto", "auspicious"], rating: 4.9, reviewCount: 22, isBestSeller: true, isNew: false, inStock: true },
  { id: "handcrafted-green-leaf-kalka-gachkouto", name: "Handcrafted Green Leaf Kalka Gachkouto", description: "Unique gachkouto with green leaf and kalka design for new beginnings.", price: 579, originalPrice: 599, discount: 4, images: pair("/images/products/handcrafted-green-leaf-kalka-gachkouto-1.jpg", "/images/products/handcrafted-green-leaf-kalka-gachkouto-2.jpg"), category: "gachkouto", tags: ["green", "kalka"], rating: 5.0, reviewCount: 9, isBestSeller: true, isNew: false, inStock: true },
  { id: "3d-premium-designer-wedding-gachkouto", name: "3D Premium Designer Wedding Gachkouto", description: "Premium 3D designer gachkouto, a statement piece for the wedding venue.", price: 1029, originalPrice: 1299, discount: 21, images: pair("/images/products/3d-premium-designer-wedding-gachkouto-1.jpg", "/images/products/3d-premium-designer-wedding-gachkouto-2.jpg"), category: "gachkouto", tags: ["3d", "premium", "designer"], rating: 5.0, reviewCount: 16, isBestSeller: false, isNew: true, inStock: true },

  // ---- Punya Kulo ----
  { id: "chitrokari-shubho-bibaho-kulo", name: "Chitrokari Shubho Bibaho Kulo", description: "Artistically hand-painted kulo for wedding rituals, featuring traditional chitrokari designs.", price: 699, originalPrice: 899, discount: 23, images: pair("/images/products/chitrokari-shubho-bibaho-kulo-1.jpg", "/images/products/chitrokari-shubho-bibaho-kulo-2.jpg"), category: "punya-kulo", tags: ["kulo", "handpainted"], rating: 4.6, reviewCount: 11, isBestSeller: false, isNew: false, inStock: true },
  { id: "traditional-punya-kulo-red-border", name: "Traditional Punya Kulo with Red Border", description: "Classic punya kulo with red border, essential for every Bengali wedding.", price: 549, originalPrice: 699, discount: 21, images: pair("/images/products/traditional-punya-kulo-red-border-1.jpg", "/images/products/traditional-punya-kulo-red-border-2.jpg"), category: "punya-kulo", tags: ["kulo", "red", "traditional"], rating: 4.7, reviewCount: 14, isBestSeller: true, isNew: false, inStock: true },

  // ---- Borondala ----
  { id: "traditional-borondala-set", name: "Traditional Borondala Set", description: "Complete borondala set for the bodhu boron ceremony, beautifully decorated.", price: 1249, originalPrice: 1599, discount: 22, images: pair("/images/products/traditional-borondala-set-1.jpg", "/images/products/traditional-borondala-set-2.jpg"), category: "borondala", tags: ["borondala", "boron", "set"], rating: 4.8, reviewCount: 13, isBestSeller: true, isNew: false, inStock: true },
  { id: "decorated-borondala-premium", name: "Decorated Borondala – Premium", description: "Premium decorated borondala with traditional motifs for welcoming the bride.", price: 1449, originalPrice: 1799, discount: 20, images: pair("/images/products/decorated-borondala-premium-1.jpg", "/images/products/decorated-borondala-premium-2.jpg"), category: "borondala", tags: ["borondala", "premium"], rating: 4.9, reviewCount: 8, isBestSeller: false, isNew: true, inStock: true },

  // ---- Panpata ----
  { id: "divine-welcome-kalka-art-panpata", name: "Divine Welcome Kalka Art Panpata", description: "Traditional panpata with exquisite kalka art for the first-sight ritual.", price: 469, originalPrice: 599, discount: 22, images: pair("/images/products/divine-welcome-kalka-art-panpata-1.jpg", "/images/products/divine-welcome-kalka-art-panpata-2.jpg"), category: "panpata", tags: ["panpata", "kalka"], rating: 4.7, reviewCount: 12, isBestSeller: false, isNew: false, inStock: true },
  { id: "ceremonial-kalka-art-panpata", name: "Ceremonial Kalka Art Panpata", description: "Ceremonial panpata featuring intricate kalka artwork, made with premium materials.", price: 469, originalPrice: 599, discount: 22, images: pair("/images/products/ceremonial-kalka-art-panpata-1.jpg", "/images/products/ceremonial-kalka-art-panpata-2.jpg"), category: "panpata", tags: ["ceremonial", "kalka"], rating: 4.0, reviewCount: 8, isBestSeller: false, isNew: false, inStock: true },

  // ---- Dorpon ----
  { id: "traditional-bridal-dorpon", name: "Traditional Bridal Dorpon", description: "Ornate bridal dorpon (mirror) — the mirror of new beginnings.", price: 649, originalPrice: 899, discount: 28, images: pair("/images/products/traditional-bridal-dorpon-1.jpg", "/images/products/traditional-bridal-dorpon-2.jpg"), category: "dorpon", tags: ["dorpon", "mirror", "bride"], rating: 4.7, reviewCount: 10, isBestSeller: false, isNew: true, inStock: true },

  // ---- Tottosuchi ----
  { id: "complete-tottosuchi-set", name: "Complete Tottosuchi Set", description: "Complete tottosuchi (gift items) set honouring the tradition behind every totto.", price: 1899, originalPrice: 2499, discount: 24, images: pair("/images/products/complete-tottosuchi-set-1.jpg", "/images/products/complete-tottosuchi-set-2.jpg"), category: "tottosuchi", tags: ["totto", "gift", "set"], rating: 4.8, reviewCount: 9, isBestSeller: true, isNew: false, inStock: true },
];

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}

export function getProductsByCategory(category: string): Product[] {
  if (category === "all" || category === "vivaah-essentials") return PRODUCTS;
  const byCat = PRODUCTS.filter((p) => p.category === category);
  if (byCat.length > 0) return byCat;
  return PRODUCTS.filter((p) => p.tags.includes(category));
}

export function getBestSellers(): Product[] {
  return PRODUCTS.filter((p) => p.isBestSeller);
}

export function getTrending(): Product[] {
  return PRODUCTS.filter((p) => p.isNew || p.discount >= 20);
}

export function getRelatedProducts(productId: string, limit = 4): Product[] {
  const product = getProductById(productId);
  if (!product) return [];
  return PRODUCTS.filter((p) => p.id !== productId && p.category === product.category)
    .concat(PRODUCTS.filter((p) => p.id !== productId && p.category !== product.category))
    .slice(0, limit);
}
