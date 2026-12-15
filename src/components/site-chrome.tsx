"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BrandLogo } from "@/components/brand-logo";
import { WebsiteMessageButton } from "@/components/website-message-button";

type SiteChromeProps = {
  children: ReactNode;
  publicHeader: ReactNode;
  publicFooter: ReactNode;
  publicWhatsApp: ReactNode;
};

export function SiteChrome({
  children,
  publicHeader,
  publicFooter,
  publicWhatsApp,
}: SiteChromeProps) {
  const pathname = usePathname();
  const isAdminRoute = pathname === "/admin" || pathname.startsWith("/admin/");
  const isAdminLogin = pathname === "/admin/login";

  if (isAdminRoute) {
    return (
      <>
        {isAdminLogin && (
          <header className="admin-brand-header">
            <div className="admin-brand-wrap">
              <Link href="/" className="brand admin-brand-logo" aria-label="AHSecomX public website">
                <BrandLogo />
              </Link>
            </div>
          </header>
        )}
        <main className="admin-route-main">{children}</main>
        <WebsiteMessageButton />
      </>
    );
  }

  return (
    <>
      {publicHeader}
      <main>{children}</main>
      {publicFooter}
      {publicWhatsApp}
      <WebsiteMessageButton />
    </>
  );
}
