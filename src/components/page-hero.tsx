import Image from "next/image";
import type { ReactNode } from "react";

type PageHeroProps = {
  eyebrow: string;
  title: ReactNode;
  description: string;
  image: string;
  imageAlt: string;
  creditUrl: string;
  creditLabel: string;
  children?: ReactNode;
};

export function PageHero({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
  creditUrl,
  creditLabel,
  children,
}: PageHeroProps) {
  return (
    <section className="page-hero page-hero-with-image">
      <div className="container page-hero-layout">
        <div className="page-hero-copy">
          <span className="eyebrow">{eyebrow}</span>
          <h1>{title}</h1>
          <p>{description}</p>
          {children ? <div className="page-hero-actions">{children}</div> : null}
        </div>
        <div className="page-hero-media">
          <Image
            src={image}
            alt={imageAlt}
            fill
            sizes="(max-width: 900px) 100vw, 48vw"
            unoptimized
            priority
          />
          <div className="page-hero-media-shade" aria-hidden="true" />
          <a className="page-hero-credit" href={creditUrl} target="_blank" rel="noreferrer">
            {creditLabel}
          </a>
        </div>
      </div>
    </section>
  );
}
