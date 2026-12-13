export type MarketplaceProfile = {
  name: string;
  logoSlug: string;
  title: string;
  serviceSlug: string;
  markets: string[];
  summary: string;
  services: string[];
};

export const marketplaceProfiles: MarketplaceProfile[] = [
  {
    name: "Amazon",
    logoSlug: "amazon",
    title: "Amazon Account Management",
    serviceSlug: "amazon",
    markets: ["USA", "UK"],
    summary: "Manage your Amazon seller account with stronger listings, organized operations and performance-led advertising.",
    services: ["Seller account setup & health", "Product listings & SEO", "FBA, inventory & order coordination", "Amazon PPC & advertising", "Brand Store & growth optimization"],
  },
  {
    name: "Walmart Marketplace",
    logoSlug: "walmart",
    title: "Walmart Marketplace Management",
    serviceSlug: "walmart",
    markets: ["USA", "Canada", "Mexico", "Chile"],
    summary: "Build your Walmart Marketplace presence with catalog quality, seller operations and practical growth support.",
    services: ["Seller account onboarding", "Product catalog & listing management", "Item content & search optimization", "Walmart Connect advertising", "Inventory, orders & performance monitoring"],
  },
  {
    name: "eBay",
    logoSlug: "ebay",
    title: "eBay Store Management",
    serviceSlug: "ebay",
    markets: ["USA", "UK"],
    summary: "Improve your eBay store with optimized listings, clear merchandising and consistent seller-account operations.",
    services: ["eBay store setup & optimization", "Product listings & item specifics", "Promoted Listings strategy", "Inventory & order management", "Seller performance & account health"],
  },
  {
    name: "Etsy",
    logoSlug: "etsy",
    title: "Etsy Shop Growth",
    serviceSlug: "etsy",
    markets: ["USA", "UK"],
    summary: "Make your Etsy shop easier to discover with thoughtful product content, shop branding and customer-first operations.",
    services: ["Etsy shop setup & branding", "Listing titles, tags & SEO", "Product images & descriptions", "Etsy Ads & promotions", "Shop performance & customer experience"],
  },
  {
    name: "Shopify",
    logoSlug: "shopify",
    title: "Shopify Store Management",
    serviceSlug: "shopify",
    markets: ["USA", "UK"],
    summary: "Create a polished direct-to-customer store and improve the shopping journey from product discovery to checkout.",
    services: ["Shopify store setup & theme styling", "Product, collection & catalog management", "Storefront UX & conversion optimization", "Apps, checkout & payment setup", "SEO, analytics & growth support"],
  },
  {
    name: "TikTok Shop",
    logoSlug: "tiktok",
    title: "TikTok Shop Management",
    serviceSlug: "tiktok-shop",
    markets: ["USA", "UK"],
    summary: "TikTok Shop setup, catalog management and content-led commerce strategy.",
    services: ["TikTok Shop setup", "Product listing", "Catalog management", "Shop optimization", "Product content strategy"],
  },
  {
    name: "Temu",
    logoSlug: "temu",
    title: "Temu Marketplace Support",
    serviceSlug: "temu",
    markets: ["USA", "UK"],
    summary: "Organize your Temu seller operations with product readiness, catalog support and marketplace performance planning.",
    services: ["Seller account onboarding", "Product listing & catalog setup", "Product content & pricing optimization", "Promotions & product visibility", "Order, fulfillment & performance support"],
  },
];
