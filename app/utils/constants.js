
// API Configuration
export const API_BASE_URL = "https://fakestoreapi.com";
export const API_ENDPOINTS = {
  PRODUCTS: "/products",
  PRODUCT_BY_ID: "/products",
  CATEGORIES: "/products/categories",
};

// Sort Options for Product Listing
export const SORT_OPTIONS = [
  { value: "recommended", label: "RECOMMENDED" },
  { value: "newest", label: "NEWEST FIRST" },
  { value: "popular", label: "POPULAR" },
  { value: "price-high", label: "PRICE: HIGH TO LOW" },
  { value: "price-low", label: "PRICE: LOW TO HIGH" },
];

// Filter Options for Sidebar
export const FILTER_CATEGORIES = {
  IDEAL_FOR: {
    title: "IDEAL FOR",
    options: ["Men", "Women", "Baby & Kids"],
  },
  OCCASION: {
    title: "OCCASION",
    options: ["Casual", "Formal", "Party", "Wedding", "Sports"],
  },
  WORK: {
    title: "WORK",
    options: ["Office", "Remote", "Hybrid", "Field Work"],
  },
  FABRIC: {
    title: "FABRIC",
    options: ["Cotton", "Silk", "Wool", "Linen", "Polyester", "Denim"],
  },
  SEGMENT: {
    title: "SEGMENT",
    options: ["Premium", "Regular", "Budget"],
  },
  SUITABLE_FOR: {
    title: "SUITABLE FOR",
    options: ["Summer", "Winter", "All Season", "Monsoon"],
  },
  RAW_MATERIALS: {
    title: "RAW MATERIALS",
    options: ["Organic Cotton", "Synthetic", "Blended", "Natural Fiber"],
  },
  PATTERN: {
    title: "PATTERN",
    options: ["Solid", "Striped", "Checkered", "Printed", "Embroidered"],
  },
};

// Navigation Menu Items
export const NAV_ITEMS = [
  { label: "SHOP", href: "/shop" },
  { label: "SKILLS", href: "/skills" },
  { label: "STORIES", href: "/stories" },
  { label: "ABOUT", href: "/about" },
  { label: "CONTACT US", href: "/contact" },
];

// Footer Links
export const FOOTER_LINKS = {
  METTA_MUSE: [
    "About Us",
    "Stories",
    "Artisans",
    "Boutiques",
    "Contact Us",
    "EU Compliances Docs",
  ],
  QUICK_LINKS: [
    "Orders & Shipping",
    "Join/Login as a Seller",
    "Payment & Pricing",
    "Return & Refunds",
    "FAQs",
    "Privacy Policy",
    "Terms & Conditions",
  ],
};

// Social Media Links
export const SOCIAL_LINKS = {
  INSTAGRAM: "https://instagram.com",
  FACEBOOK: "https://facebook.com",
  LINKEDIN: "https://linkedin.com",
};

// Language Options
export const LANGUAGES = [
  { code: "en", label: "ENG" },
  { code: "hi", label: "HIN" },
  { code: "fr", label: "FRE" },
];

// Currency Options
export const CURRENCIES = [
  { code: "USD", symbol: "$", label: "USD" },
  { code: "EUR", symbol: "€", label: "EUR" },
  { code: "INR", symbol: "₹", label: "INR" },
];

// Payment Methods
export const PAYMENT_METHODS = [
  "Visa",
  "Mastercard",
  "PayPal",
  "American Express",
  "Google Pay",
  "Apple Pay",
];
