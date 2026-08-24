export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice: number;
  discount: number;
  images: string[];
  category: string;
  tags: string[];
  rating: number;
  reviewCount: number;
  isBestSeller: boolean;
  isNew: boolean;
  inStock: boolean;
  variants?: ProductVariant[];
}

export interface ProductVariant {
  id: string;
  name: string;
  price: number;
  stock: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
  variant?: ProductVariant;
}

export interface WishlistItem {
  product: Product;
  addedAt: Date;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  image: string;
  description?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  content: string;
  rating: number;
  image?: string;
}

export interface CompanyInfo {
  name: string;
  tagline: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  location: string;
  instagram: string;
  facebook: string;
}

export const COMPANY_INFO: CompanyInfo = {
  name: "Sampradan",
  tagline: "Bridal TOPOR-MUKUT & Wedding Items",
  phone: "9339414144",
  whatsapp: "919339414144",
  email: "sampradan.kalna@gmail.com",
  address: "Barui Para, Ambika Kalna, Burdwan, 713409",
  location: "Kalna, Purba Bardhaman, West Bengal",
  instagram: "https://www.instagram.com/sampra.dan",
  facebook: "https://www.facebook.com/p/সাম্প্রদানSampradan-61591231862613/",
};

export const CATEGORIES: Category[] = [
  { id: "mukut", name: "Bride's Mukut", slug: "mukut", image: "/images/categories/mukut.jpg", description: "The Crown of a Bengali Bride" },
  { id: "topor", name: "Groom's Topor", slug: "topor", image: "/images/categories/topor.jpg", description: "Where Craft Meets Ceremony" },
  { id: "gachkouto", name: "Gachkouto", slug: "gachkouto", image: "/images/categories/gachkouto.jpg", description: "Made for Moments That Matter" },
  { id: "punya-kulo", name: "Punya Kulo", slug: "punya-kulo", image: "/images/categories/punya-kulo.jpg", description: "Every Kulo Tells a Story" },
  { id: "borondala", name: "Borondala", slug: "borondala", image: "/images/categories/borondala.jpg", description: "Bodhu Boron" },
  { id: "panpata", name: "Panpata", slug: "panpata", image: "/images/categories/panpata.jpg", description: "Honouring the Ritual of First Sight" },
  { id: "dorpon", name: "Dorpon", slug: "dorpon", image: "/images/categories/dorpon.jpg", description: "The Mirror of New Beginnings" },
  { id: "tottosuchi", name: "Tottosuchi", slug: "tottosuchi", image: "/images/categories/tottosuchi.jpg", description: "The Tradition Behind Every Totto" },
];