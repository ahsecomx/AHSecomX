import type { ReactNode } from "react";

type PlatformMarkProps = { slug: string; name: string };

function AmazonMark() {
  return <span className="platform-wordmark amazon-platform-wordmark">
    <span>amazon</span>
    <svg viewBox="0 0 78 16" aria-hidden="true">
      <path d="M7 3.5C25 14 54 14 69 3" fill="none" stroke="#f3a847" strokeWidth="3.2" strokeLinecap="round"/>
      <path d="m61 2.5 8 .5-3.5 6" fill="none" stroke="#f3a847" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  </span>;
}

function WalmartMark() {
  return <span className="platform-wordmark walmart-platform-wordmark">
    <span>Walmart</span>
    <svg viewBox="0 0 28 28" aria-hidden="true" fill="#f5b829">
      <g transform="translate(14 14)">
        {Array.from({length:6},(_,i)=><rect key={i} x="-2.1" y="-12" width="4.2" height="8" rx="2.1" transform={`rotate(${i*60})`}/>)}
      </g>
    </svg>
  </span>;
}

function EbayMark() {
  return <span className="platform-wordmark ebay-platform-wordmark" aria-label="eBay">
    <span>e</span><span>b</span><span>a</span><span>y</span>
  </span>;
}

function EtsyMark() {
  return <span className="platform-wordmark etsy-platform-wordmark">Etsy</span>;
}

function ShopifyMark() {
  return <span className="platform-wordmark shopify-platform-wordmark">
    <svg viewBox="0 0 36 42" aria-hidden="true">
      <path d="M7 10h22l3 29H4z" fill="#95bf47"/>
      <path d="M12 12V8a6 6 0 0 1 12 0v4" fill="none" stroke="#5e8e3e" strokeWidth="2.6" strokeLinecap="round"/>
      <path d="M19.3 19c-3.4-1-6.2.7-6.2 3.2 0 3.2 7.2 2.4 7.2 5.2 0 2.3-3.3 3.2-6.7 1.7" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round"/>
    </svg>
    <span>shopify</span>
  </span>;
}

function TikTokMark() {
  return <span className="platform-wordmark tiktok-platform-wordmark">
    <svg viewBox="0 0 34 40" aria-hidden="true">
      <path d="M19 4v21.5a7 7 0 1 1-5.3-6.8" fill="none" stroke="#25f4ee" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" transform="translate(-1 0)"/>
      <path d="M21 3.5c.8 5.8 4 9 9 9.8" fill="none" stroke="#fe2c55" strokeWidth="6" strokeLinecap="round"/>
      <path d="M17 3v21.5a7 7 0 1 1-5.3-6.8M19 2.5c.8 5.8 4 9 9 9.8" fill="none" stroke="#111827" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
    <span>TikTok</span>
  </span>;
}

function TemuMark() {
  return <span className="platform-wordmark temu-platform-wordmark">
    <svg viewBox="0 0 34 34" aria-hidden="true">
      <path d="M5 7h24v5H20v17h-6V12H5z" fill="#f36c21"/>
      <circle cx="27" cy="26" r="3" fill="#f6a623"/>
    </svg>
    <span>Temu</span>
  </span>;
}

const marks: Record<string, () => ReactNode> = {
  amazon: AmazonMark,
  walmart: WalmartMark,
  ebay: EbayMark,
  etsy: EtsyMark,
  shopify: ShopifyMark,
  tiktok: TikTokMark,
  "tiktok-shop": TikTokMark,
  temu: TemuMark,
};

export function PlatformMark({ slug, name }: PlatformMarkProps) {
  const key = slug.toLowerCase();
  let mark: ReactNode;

  switch (key) {
    case "amazon":
      mark = <AmazonMark />;
      break;
    case "walmart":
      mark = <WalmartMark />;
      break;
    case "ebay":
      mark = <EbayMark />;
      break;
    case "etsy":
      mark = <EtsyMark />;
      break;
    case "shopify":
      mark = <ShopifyMark />;
      break;
    case "tiktok":
    case "tiktok-shop":
      mark = <TikTokMark />;
      break;
    case "temu":
      mark = <TemuMark />;
      break;
    default:
      mark = <span className="platform-wordmark">{name}</span>;
  }

  return (
    <span
      className={`platform-mark platform-mark-${key.replace(/[^a-z0-9-]/g, "-")}`}
      role="img"
      aria-label={`${name} logo`}
    >
      {mark}
    </span>
  );
}
