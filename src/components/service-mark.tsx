import {
  Store,
  TrendingUp,
  Megaphone,
  PackageSearch,
  PanelsTopLeft,
  Workflow,
  type LucideIcon,
} from "lucide-react";

type ServiceMarkProps = { slug: string; title: string };

const serviceIcons: Record<string, LucideIcon> = {
  "marketplace-management": Store,
  "growth-strategy": TrendingUp,
  advertising: Megaphone,
  "catalog-optimization": PackageSearch,
  "storefront-brand-experience": PanelsTopLeft,
  "operations-scaling": Workflow,
};

export function ServiceMark({ slug, title }: ServiceMarkProps) {
  const key = slug.trim().toLowerCase();

  if (key === "amazon") {
    return (
      <div className="service-icon service-mark service-mark-amazon" role="img" aria-label={title + " logo"}>
        <span className="service-amazon-word">
          amazon
          <svg viewBox="0 0 48 10" aria-hidden="true">
            <path d="M3 2.2C14 8.1 31 8.2 43 2" fill="none" stroke="#f3a847" strokeWidth="2.7" strokeLinecap="round"/>
            <path d="m37 1.2 6 1-3.2 4" fill="none" stroke="#f3a847" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </span>
      </div>
    );
  }

  if (key === "walmart") {
    return (
      <div className="service-icon service-mark service-mark-walmart" role="img" aria-label={title + " logo"}>
        <span className="service-walmart-word">
          Walmart
          <svg viewBox="0 0 24 24" aria-hidden="true" fill="#f5b829">
            <g transform="translate(12 12)">
              <rect x="-1.8" y="-10.5" width="3.6" height="7.2" rx="1.8"/>
              <rect x="-1.8" y="-10.5" width="3.6" height="7.2" rx="1.8" transform="rotate(60)"/>
              <rect x="-1.8" y="-10.5" width="3.6" height="7.2" rx="1.8" transform="rotate(120)"/>
              <rect x="-1.8" y="-10.5" width="3.6" height="7.2" rx="1.8" transform="rotate(180)"/>
              <rect x="-1.8" y="-10.5" width="3.6" height="7.2" rx="1.8" transform="rotate(240)"/>
              <rect x="-1.8" y="-10.5" width="3.6" height="7.2" rx="1.8" transform="rotate(300)"/>
            </g>
          </svg>
        </span>
      </div>
    );
  }

  if (key === "ebay") {
    return (
      <div className="service-icon service-mark service-mark-ebay" role="img" aria-label={title + " logo"}>
        <span className="service-ebay-word"><span>e</span><span>b</span><span>a</span><span>y</span></span>
      </div>
    );
  }

  if (key === "etsy") {
    return (
      <div className="service-icon service-mark service-mark-etsy" role="img" aria-label={title + " logo"}>
        <span className="service-etsy-word">Etsy</span>
      </div>
    );
  }

  if (key === "shopify") {
    return (
      <div className="service-icon service-mark service-mark-shopify" role="img" aria-label={title + " logo"}>
        <span className="service-shopify-word">
          <svg viewBox="0 0 28 32" aria-hidden="true">
            <path d="M5 8.5h18l2 21H3z" fill="#95bf47"/>
            <path d="M9 10V7a5 5 0 0 1 10 0v3" fill="none" stroke="#5e8e3e" strokeWidth="2.2" strokeLinecap="round"/>
            <path d="M14 14.5c-2.8 0-4.2 1.4-4.2 3 0 2.8 5.7 2.3 5.7 4.5 0 1.7-2.6 2-5.1 1.1" fill="none" stroke="#fff" strokeWidth="1.9" strokeLinecap="round"/>
          </svg>
          shopify
        </span>
      </div>
    );
  }

  if (key === "tiktok-shop") {
    return (
      <div className="service-icon service-mark service-mark-tiktok-shop" role="img" aria-label={title + " logo"}>
        <span className="service-tiktok-word">
          <svg viewBox="0 0 28 32" aria-hidden="true">
            <path d="M16 3v17.2a5.6 5.6 0 1 1-4.1-5.4" fill="none" stroke="#25f4ee" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M18 2.5c.6 4.7 3.1 7.3 7 8.1" fill="none" stroke="#fe2c55" strokeWidth="5" strokeLinecap="round"/>
            <path d="M14.7 2.5v17.2a5.6 5.6 0 1 1-4.1-5.4M16.7 2c.6 4.7 3.1 7.3 7 8.1" fill="none" stroke="#111" strokeWidth="2.5" strokeLinecap="round"/>
          </svg>
          TikTok
        </span>
      </div>
    );
  }

  if (key === "temu") {
    return (
      <div className="service-icon service-mark service-mark-temu" role="img" aria-label={title + " logo"}>
        <span className="service-temu-word">Temu</span>
      </div>
    );
  }

  const Icon = serviceIcons[key] ?? Store;
  return (
    <div className="service-icon service-mark service-mark-generic" role="img" aria-label={title + " icon"}>
      <Icon size={26} strokeWidth={1.9} aria-hidden="true"/>
    </div>
  );
}
