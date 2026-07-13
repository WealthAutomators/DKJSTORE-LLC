import { Category } from "@/types";

export const categories: Category[] = [
  {
    id: "1",
    slug: "electronics",
    name: "Electronics",
    image: "/categories/electronics.jpg",
    description: "Quiet tech for home, travel, and focused living.",
    productCount: 2,
  },
  {
    id: "2",
    slug: "kitchen",
    name: "Kitchen",
    image: "/categories/kitchen.jpg",
    description: "Tools and tableware for everyday cooking rituals.",
    productCount: 7,
  },
  {
    id: "3",
    slug: "home",
    name: "Home",
    image: "/categories/home.jpg",
    description: "Soft textiles and calm pieces for lived-in spaces.",
    productCount: 5,
  },
  {
    id: "4",
    slug: "bathroom",
    name: "Bathroom",
    image: "/categories/bathroom.jpg",
    description: "Spa-simple essentials for a serene routine.",
    productCount: 3,
  },
  {
    id: "5",
    slug: "beauty",
    name: "Beauty",
    image: "/categories/beauty.jpg",
    description: "Clean formulas and mindful self-care favorites.",
    productCount: 2,
  },
  {
    id: "6",
    slug: "fashion-accessories",
    name: "Fashion",
    image: "/categories/fashion-accessories.jpg",
    description: "Understated accessories with lasting wear.",
    productCount: 2,
  },
  {
    id: "7",
    slug: "office-supplies",
    name: "Office",
    image: "/categories/office-supplies.jpg",
    description: "Desk pieces that keep work calm and clear.",
    productCount: 2,
  },
  {
    id: "8",
    slug: "sports-outdoors",
    name: "Sports",
    image: "/categories/sports-outdoors.jpg",
    description: "Soft movement gear for home practice and outdoors.",
    productCount: 1,
  },
  {
    id: "9",
    slug: "gaming",
    name: "Gaming",
    image: "/categories/gaming.jpg",
    description: "Comfort-first gear for long, immersive sessions.",
    productCount: 2,
  },
  {
    id: "10",
    slug: "baby-products",
    name: "Baby",
    image: "/categories/baby-products.jpg",
    description: "Gentle, thoughtfully chosen pieces for little ones.",
    productCount: 1,
  },
  {
    id: "11",
    slug: "pet-supplies",
    name: "Pet",
    image: "/categories/pet-supplies.jpg",
    description: "Comfort and care designed for the animals you love.",
    productCount: 1,
  },
  {
    id: "12",
    slug: "health-wellness",
    name: "Health",
    image: "/categories/health-wellness.jpg",
    description: "Small daily rituals that support how you feel.",
    productCount: 2,
  },
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}
