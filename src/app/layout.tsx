import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { SiteChrome } from "@/components/site-chrome";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

export const metadata: Metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  title: {
    default: "AHSecomX | E-Commerce Growth & Marketplace Management",
    template: "%s | AHSecomX",
  },
  description: "Grow your e-commerce brand with strategic marketplace management, store optimization and hands-on operational support.",
  openGraph: {
    type: "website",
    siteName: "AHSecomX",
    title: "AHSecomX | E-Commerce Growth Partners",
    description: "A smarter way to grow across marketplaces.",
    url: siteUrl,
  },
  twitter: {
    card: "summary_large_image",
    title: "AHSecomX | E-Commerce Growth Partners",
    description: "A smarter way to grow across marketplaces.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <SiteChrome
          publicHeader={<Header />}
          publicFooter={<Footer />}
          publicWhatsApp={<WhatsAppButton />}
        >
          {children}
        </SiteChrome>
      </body>
    </html>
  );
}
