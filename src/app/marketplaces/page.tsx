import { PageHero } from "@/components/page-hero";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { MarketplaceServiceCard } from "@/components/marketplace-service-card";
import { marketplaceProfiles } from "@/lib/marketplace-profiles";

export const metadata = {
  title: "E-commerce Marketplaces",
  description: "Explore AHSecomX marketplace management services for Amazon, Walmart, eBay, Etsy, Shopify, TikTok Shop and Temu.",
};

export default function Marketplaces() {
  return (
    <>
      <PageHero eyebrow="Platforms we support" title={<>One growth partner.<br/><span className="gradient-text">Multiple marketplaces.</span></>} description="Explore platform-specific account management, catalog, advertising and store-growth services across key international buyer markets." image="https://images.pexels.com/photos/7289725/pexels-photo-7289725.jpeg?auto=compress&cs=tinysrgb&w=1920" imageAlt="Online store owner preparing products for marketplace orders" creditUrl="https://www.pexels.com/photo/man-preparing-packages-7289725/" creditLabel="Kampus Production · Pexels"><div className="button-row"><Link className="button-primary" href="/contact">Discuss your marketplace goals <ArrowUpRight size={17}/></Link></div></PageHero>
      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Marketplace ecosystem</span>
            <h2>Services shaped around each platform.</h2>
            <p>Choose a marketplace to see the account, catalog and growth support available for that channel.</p>
          </div>
          <div className="marketplace-service-grid">
            {marketplaceProfiles.map((profile) => (
              <MarketplaceServiceCard key={profile.logoSlug} profile={profile}/>
            ))}
          </div>
          <p className="marketplace-market-note">Markets shown are target buyer markets, not a guarantee of seller-account eligibility. Registration, verification, payment and selling requirements vary by platform, seller location and business documentation.</p>
        </div>
      </section>
      <section className="cta-band">
        <div className="container">
          <div className="cta-panel">
            <div>
              <span className="eyebrow" style={{color:"#a9c8ff"}}>Not sure where to start?</span>
              <h2>Let’s find the right marketplace mix for your brand.</h2>
              <p>Tell us about your products, goals and current channels.</p>
            </div>
            <Link className="button-primary" href="/contact">Talk to our team <ArrowUpRight size={17}/></Link>
          </div>
        </div>
      </section>
    </>
  );
}
