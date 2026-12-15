import Link from "next/link";
import { Mail, Phone, MessageCircle } from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";
import { SocialLinks } from "@/components/social-links";

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div>
          <Link href="/" className="brand footer-brand"><BrandLogo footer /></Link>
          <p className="footer-copy">Your partner for thoughtful e-commerce growth and marketplace management.</p>
          <div className="footer-contact">
            <a href="mailto:ahsecomx@gmail.com"><Mail size={16} /> ahsecomx@gmail.com</a>
            <a href="tel:+923017029453"><Phone size={16} /> +92 301 7029453</a>
            <a href="tel:+923421010231"><Phone size={16} /> +92 342 1010231</a>
            <a href="https://wa.me/923017029453" target="_blank" rel="noreferrer"><MessageCircle size={16} /> WhatsApp us</a>
          </div>
          <div style={{ marginTop: 22 }}>
            <strong style={{ display: "block", marginBottom: 11, color: "#dce7f2", fontSize: 11, letterSpacing: ".35px" }}>Follow AHSecomX</strong>
            <SocialLinks />
          </div>
        </div>
        <div className="footer-links">
          <div>
            <b>Explore</b>
            <Link href="/about">About us</Link>
            <Link href="/services">Services</Link>
            <Link href="/marketplaces">Marketplaces</Link>
            <Link href="/case-studies">Case studies</Link>
            <Link href="/blog">Insights</Link>
            <Link href="/team">Our team</Link>
          </div>
          <div>
            <b>Get in touch</b>
            <Link href="/contact">Contact form</Link>
            <Link href="/faqs">FAQs</Link>
            <a href="mailto:ahsecomx@gmail.com">Email us</a>
            <a href="https://wa.me/923017029453" target="_blank" rel="noreferrer">WhatsApp</a>
          </div>
          <div>
            <b>Legal</b>
            <Link href="/privacy">Privacy policy</Link>
            <Link href="/terms">Terms of service</Link>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} AHSecomX. All rights reserved.</span>
        <span>Built for ambitious commerce brands.</span>
      </div>
    </footer>
  );
}
