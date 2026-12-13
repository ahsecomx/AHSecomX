import Link from "next/link";
import { ArrowRight, CheckCircle2, MapPin } from "lucide-react";
import { PlatformMark } from "@/components/platform-mark";
import type { MarketplaceProfile } from "@/lib/marketplace-profiles";

type MarketplaceServiceCardProps = {
  profile: MarketplaceProfile;
};

export function MarketplaceServiceCard({ profile }: MarketplaceServiceCardProps) {
  return (
    <article className="marketplace-service-card">
      <div className="marketplace-service-card-top">
        <PlatformMark slug={profile.logoSlug} name={profile.name} />
        <div className="marketplace-service-heading">
          <h3>{profile.title}</h3>
          <div className="marketplace-service-markets" aria-label={`Target buyer markets: ${profile.markets.join(", ")}`}>
            <span className="marketplace-market-label"><MapPin size={13} aria-hidden="true"/> Target buyer markets</span>
            <div className="marketplace-market-tags">
              {profile.markets.map((market) => (
                <span className="marketplace-market-tag" key={market}>{market}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
      <p className="marketplace-service-summary">{profile.summary}</p>
      <ul className="marketplace-service-list">
        {profile.services.map((service) => (
          <li key={service}><CheckCircle2 size={15} aria-hidden="true"/><span>{service}</span></li>
        ))}
      </ul>
      <Link className="marketplace-service-link" href={`/services/${profile.serviceSlug}`}>
        Explore {profile.name} Services <ArrowRight size={16} aria-hidden="true"/>
      </Link>
    </article>
  );
}
