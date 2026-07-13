import { NavLink } from "@/types";

export const navigationLinks: NavLink[] = [
  { label: "Collections", href: "/categories" },
  { label: "Home", href: "/" },
  { label: "Living", href: "/categories/home" },
  { label: "Kitchen", href: "/categories/kitchen" },
  { label: "Electronics", href: "/categories/electronics" },
  { label: "Beauty", href: "/categories/beauty" },
  { label: "Deals", href: "/shop?sale=true" },
  { label: "Contact", href: "/contact" },
];

/** Kept for backwards compatibility with any remaining references */
export const leftNavLinks: NavLink[] = navigationLinks.slice(0, 4);
export const rightNavLinks: NavLink[] = navigationLinks.slice(4);

export const announcementText = "Fresh Picks Every Week";

export const utilityBarLinks: { label: string; href: string }[] = [];

export const footerLinks = {
  shop: [
    { label: "Shop All", href: "/shop" },
    { label: "Collections", href: "/categories" },
    { label: "Living", href: "/categories/home" },
    { label: "Kitchen", href: "/categories/kitchen" },
    { label: "Electronics", href: "/categories/electronics" },
    { label: "Beauty", href: "/categories/beauty" },
    { label: "Deals", href: "/shop?sale=true" },
  ],
  customerCare: [
    { label: "FAQs", href: "/faq" },
    { label: "Shipping", href: "/shipping" },
    { label: "Returns", href: "/returns" },
    { label: "Track Order", href: "/track-order" },
    { label: "Contact Us", href: "/contact" },
  ],
  policies: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms & Conditions", href: "/terms" },
    { label: "Refund Policy", href: "/refund" },
    { label: "About Us", href: "/about" },
  ],
  contact: [
    { label: "Contact Us", href: "/contact" },
    { label: "About Us", href: "/about" },
  ],
  /** Kept for backwards compatibility */
  support: [
    { label: "FAQs", href: "/faq" },
    { label: "Shipping", href: "/shipping" },
    { label: "Returns", href: "/returns" },
    { label: "Refund Policy", href: "/refund" },
    { label: "Track Order", href: "/track-order" },
    { label: "Privacy", href: "/privacy" },
    { label: "Terms", href: "/terms" },
  ],
  marketplace: [
    { label: "Shop All", href: "/shop" },
    { label: "Collections", href: "/categories" },
    { label: "New Arrivals", href: "/new-arrivals" },
    { label: "Best Sellers", href: "/best-sellers" },
  ],
  customerService: [
    { label: "FAQs", href: "/faq" },
    { label: "Shipping", href: "/shipping" },
    { label: "Returns", href: "/returns" },
    { label: "Track Order", href: "/track-order" },
  ],
};

export const paymentMethods = [
  { name: "Visa", icon: "/payments/visa.svg" },
  { name: "Mastercard", icon: "/payments/mastercard.svg" },
  { name: "Amex", icon: "/payments/amex.svg" },
  { name: "PayPal", icon: "/payments/paypal.svg" },
  { name: "Apple Pay", icon: "/payments/apple-pay.svg" },
];
