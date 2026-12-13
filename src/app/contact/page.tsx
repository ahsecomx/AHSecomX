import { PageHero } from "@/components/page-hero";
"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

const requiredFields = ["first_name", "last_name", "email", "message"] as const;

export default function Contact() {
  const [status, setStatus] = useState("");
  const [failed, setFailed] = useState(false);
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;

    const form = e.currentTarget;
    const data = new FormData(form);
    setStatus("");
    setFailed(false);

    // Quiet bot trap: real visitors never see or fill this field.
    if (String(data.get("company_fax") || "").trim()) {
      setStatus("Thanks — your enquiry has been received.");
      return;
    }

    const values = Object.fromEntries(data.entries());
    for (const key of requiredFields) {
      if (typeof values[key] !== "string" || !values[key].trim()) {
        setFailed(true);
        setStatus("Please complete all required fields.");
        return;
      }
    }

    const firstName = String(values.first_name).trim();
    const lastName = String(values.last_name).trim();
    const email = String(values.email).trim().toLowerCase();
    const message = String(values.message).trim();

    if (firstName.length > 100 || lastName.length > 100 || email.length > 254 || message.length < 10 || message.length > 10000) {
      setFailed(true);
      setStatus("Please check your details. The message must be at least 10 characters.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setFailed(true);
      setStatus("Please enter a valid email address.");
      return;
    }

    setBusy(true);
    try {
      const supabase = createClient();
      const { error } = await supabase.from("leads").insert({
        first_name: firstName,
        last_name: lastName,
        email,
        phone: String(values.phone || "").trim() || null,
        brand: String(values.brand || "").trim() || null,
        website: String(values.website || "").trim() || null,
        service: String(values.service || "").trim() || null,
        marketplace: String(values.marketplace || "").trim() || null,
        country: String(values.country || "").trim() || null,
        budget: String(values.budget || "").trim() || null,
        message,
        status: "New",
      });
      if (error) throw error;
      setStatus("Thanks — your enquiry has been received. Our team will be in touch.");
      form.reset();
    } catch (error) {
      console.error("Lead submission failed", error);
      setFailed(true);
      setStatus("We could not submit your enquiry right now. Please try again in a moment.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <PageHero eyebrow="Start a conversation" title="Let’s talk about what’s next." description="Share a little about your brand and goals. We’ll take it from there." image="https://images.pexels.com/photos/7857532/pexels-photo-7857532.jpeg?auto=compress&cs=tinysrgb&w=1920" imageAlt="Small business team packing online orders" creditUrl="https://www.pexels.com/photo/woman-sitting-at-the-table-and-packing-orders-7857532/" creditLabel="Kampus Production · Pexels" />
      <section className="section">
        <div className="container" style={{ maxWidth: 850 }}>
          <form className="service-card" onSubmit={submit}>
            <h2>Tell us about your business</h2>
            {status && <p className={failed ? "error" : "success"} role="status" aria-live="polite">{status}</p>}
            <div className="form-grid">
              {([
                ["first_name", "First name", "text"],
                ["last_name", "Last name", "text"],
                ["email", "Work email", "email"],
                ["phone", "Phone", "tel"],
                ["brand", "Brand / company", "text"],
                ["website", "Website", "url"],
                ["country", "Country", "text"],
                ["budget", "Monthly budget", "text"],
              ] as const).map(([name, label, type]) => (
                <div className="field" key={name}>
                  <label htmlFor={name}>{label}</label>
                  <input id={name} name={name} type={type} maxLength={name === "email" ? 254 : 200} required={["first_name", "last_name", "email"].includes(name)} />
                </div>
              ))}
              <div className="field">
                <label htmlFor="service">Service of interest</label>
                <select id="service" name="service">
                  <option value="">Select a service</option>
                  {["Marketplace management", "Growth strategy", "Advertising & PPC", "Catalog optimization", "Storefront & brand experience", "Other"].map((item) => <option key={item}>{item}</option>)}
                </select>
              </div>
              <div className="field">
                <label htmlFor="marketplace">Marketplace</label>
                <select id="marketplace" name="marketplace">
                  <option value="">Select a marketplace</option>
                  {["Amazon", "Walmart", "eBay", "Etsy", "Shopify", "TikTok Shop", "Temu", "Multiple / Other"].map((item) => <option key={item}>{item}</option>)}
                </select>
              </div>
              <div className="field full">
                <label htmlFor="message">How can we help?</label>
                <textarea id="message" name="message" required minLength={10} maxLength={10000} />
              </div>
              <div className="field" aria-hidden="true" style={{ position: "absolute", left: "-10000px", width: 1, height: 1, overflow: "hidden" }}>
                <label htmlFor="company_fax">Leave this field empty</label>
                <input id="company_fax" name="company_fax" type="text" tabIndex={-1} autoComplete="off" />
              </div>
            </div>
            <p className="form-note">Please do not include confidential credentials.</p>
            <button className="button-primary" type="submit" disabled={busy}>{busy ? "Sending…" : "Send enquiry ↗"}</button>
          </form>
        </div>
      </section>
    </>
  );
}
