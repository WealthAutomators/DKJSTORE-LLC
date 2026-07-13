import {
  Feature,
  HeroSlide,
  PromoBanner,
} from "@/types";

export const heroSlides: HeroSlide[] = [
  {
    id: "1",
    image: "/hero/hero-1.jpg",
    headline: "Designed For\nEveryday Comfort.",
    description:
      "Discover thoughtfully selected products for your home, work and everyday lifestyle.",
    ctaText: "Explore Collection",
    ctaLink: "/categories",
    secondaryCtaText: "View Best Sellers",
    secondaryCtaLink: "/best-sellers",
  },
];

export const heroBadge = "New Arrivals";

export const features: Feature[] = [
  {
    id: "1",
    icon: "truck",
    title: "Free Shipping",
    description: "Free shipping on orders over $50. Most orders arrive in 3–5 business days.",
  },
  {
    id: "2",
    icon: "shield",
    title: "Secure Checkout",
    description: "Your payment details are protected with industry-standard encryption.",
  },
  {
    id: "3",
    icon: "star",
    title: "Curated Quality",
    description: "Every product is carefully selected for design, performance, and lasting value.",
  },
  {
    id: "4",
    icon: "rotate",
    title: "Easy Returns",
    description: "Hassle-free 30-day returns on most items. We make it simple.",
  },
];

export const featuredCollections = [
  {
    id: "1",
    title: "Living Spaces",
    subtitle: "Soft textures and calm forms for the rooms you live in",
    href: "/categories/home",
    image: "/categories/home.jpg",
  },
  {
    id: "2",
    title: "Home Office",
    subtitle: "Quiet tools and light for focused, comfortable work",
    href: "/categories/office-supplies",
    image: "/categories/office-supplies.jpg",
  },
  {
    id: "3",
    title: "Modern Kitchen",
    subtitle: "Everyday cooking made simpler and more beautiful",
    href: "/categories/kitchen",
    image: "/categories/kitchen.jpg",
  },
  {
    id: "4",
    title: "Everyday Essentials",
    subtitle: "The small pieces that elevate daily rituals",
    href: "/shop",
    image: "/banners/featured.jpg",
  },
];

export const editorialBanner = {
  title: "Curated For Modern Living.",
  description:
    "We believe good design should feel effortless. DKJSTORE brings together warm materials, clean lines, and practical comfort — so your home feels collected, not cluttered.",
  ctaText: "Browse Collection",
  ctaLink: "/categories",
  image: "/banners/featured.jpg",
};

export const dealsEndTime = new Date(Date.now() + 1000 * 60 * 60 * 18).toISOString();

export const homepageDealsSlugs = [
  "linen-duvet-cover-set",
  "electric-kettle",
  "wool-throw-blanket",
  "air-fryer",
  "bath-towel-set",
  "scented-soy-candle",
] as const;

export const homepageTrendingSlugs = [
  "oak-serving-tray",
  "stoneware-mug-set",
  "wireless-earbuds",
  "bamboo-bathroom-set",
  "yoga-mat",
  "ceramic-dinnerware-set",
  "essential-oil-diffuser",
  "standing-desk-lamp",
] as const;

export const homepageBestsellerSlugs = [
  "linen-duvet-cover-set",
  "ceramic-dinnerware-set",
  "electric-kettle",
  "wool-throw-blanket",
  "bath-towel-set",
  "vitamin-c-serum-set",
  "oak-serving-tray",
  "bluetooth-speaker",
] as const;

export const homepageFeaturedSlugs = [
  "linen-duvet-cover-set",
  "oak-serving-tray",
  "ceramic-dinnerware-set",
  "wool-throw-blanket",
  "scented-soy-candle",
  "stoneware-mug-set",
  "standing-desk-lamp",
  "electric-kettle",
  "rattan-storage-basket",
  "olive-wood-cutting-board",
] as const;

export const homepageNewArrivalSlugs = [
  "linen-duvet-cover-set",
  "wool-throw-blanket",
  "scented-soy-candle",
  "bamboo-bathroom-set",
  "linen-apron",
  "cashmere-blend-scarf",
] as const;

export const promotionalBanner: PromoBanner = {
  id: "1",
  title: "Simple Living.\nBetter Choices.",
  description: "",
  buttonText: "Start Shopping",
  buttonLink: "/shop",
  image: "/banners/featured.jpg",
};

export const featuredCollection = {
  title: "Featured Products",
  description:
    "Hand-selected pieces for modern living — calm design, warm materials, lasting comfort.",
  bannerImage: "/banners/featured.jpg",
  categorySlug: "home",
};

export const bestSellerTabs = [
  { label: "All", slug: "all" },
  { label: "Home", slug: "home" },
  { label: "Kitchen", slug: "kitchen" },
  { label: "Beauty", slug: "beauty" },
  { label: "Electronics", slug: "electronics" },
];

export const newsletter = {
  title: "Stay Inspired.",
  description:
    "Receive exclusive offers, seasonal collections and member-only discounts.",
  placeholder: "Enter your email address",
  buttonText: "Subscribe",
};

export const sortOptions = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Top Rated" },
];

export const aboutSection = {
  title: "Curated For Modern Living.",
  description:
    "DKJSTORE LLC exists to make everyday life feel lighter. We select home, kitchen, beauty, and lifestyle pieces with the quiet confidence of Scandinavian design — natural materials, soft neutrals, and objects that earn their place. No noise. Just better choices for how you live.",
  checklist: [
    "Thoughtfully curated for calm, modern homes",
    "Warm materials and timeless silhouettes",
    "Quality over trends — pieces made to last",
    "Shopping that feels spacious, clear, and welcoming",
  ],
  buttonText: "Browse Collection",
  buttonLink: "/categories",
  image: "/banners/about.jpg",
};

export const homepageCategorySlugs = [
  "electronics",
  "kitchen",
  "home",
  "bathroom",
  "beauty",
  "fashion-accessories",
  "office-supplies",
  "sports-outdoors",
  "gaming",
  "baby-products",
  "pet-supplies",
  "health-wellness",
] as const;
