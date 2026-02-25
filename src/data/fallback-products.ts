import type { Product } from "@/types/product";

export const FALLBACK_PRODUCTS: Product[] = [
  {
    id: 1,
    title: "Classic Cotton T-Shirt",
    price: 24.99,
    description: "Soft everyday t-shirt with a relaxed fit.",
    category: "men's clothing",
    image: "/images/product-placeholder.svg",
    rating: { rate: 4.2, count: 120 }
  },
  {
    id: 2,
    title: "Minimalist Backpack",
    price: 54.5,
    description: "Lightweight backpack for commute and travel.",
    category: "men's clothing",
    image: "/images/product-placeholder.svg",
    rating: { rate: 4.4, count: 86 }
  },
  {
    id: 3,
    title: "Gold Hoop Earrings",
    price: 34.0,
    description: "Polished everyday hoops with a modern profile.",
    category: "jewelery",
    image: "/images/product-placeholder.svg",
    rating: { rate: 4.1, count: 73 }
  },
  {
    id: 4,
    title: "Silver Chain Necklace",
    price: 41.75,
    description: "Simple chain necklace with subtle shine.",
    category: "jewelery",
    image: "/images/product-placeholder.svg",
    rating: { rate: 4.0, count: 58 }
  },
  {
    id: 5,
    title: "Wireless Earbuds",
    price: 89.99,
    description: "Compact earbuds with clear sound and fast pairing.",
    category: "electronics",
    image: "/images/product-placeholder.svg",
    rating: { rate: 4.3, count: 146 }
  },
  {
    id: 6,
    title: "Mechanical Keyboard",
    price: 129.0,
    description: "Tactile keyboard designed for long typing sessions.",
    category: "electronics",
    image: "/images/product-placeholder.svg",
    rating: { rate: 4.5, count: 91 }
  },
  {
    id: 7,
    title: "Linen Summer Dress",
    price: 62.25,
    description: "Breathable linen dress with a clean silhouette.",
    category: "women's clothing",
    image: "/images/product-placeholder.svg",
    rating: { rate: 4.2, count: 64 }
  },
  {
    id: 8,
    title: "High-Waist Denim",
    price: 58.0,
    description: "Comfortable denim with a structured fit.",
    category: "women's clothing",
    image: "/images/product-placeholder.svg",
    rating: { rate: 4.1, count: 102 }
  }
];
