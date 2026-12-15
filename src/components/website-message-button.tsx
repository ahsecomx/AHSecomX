"use client";

import { useState } from "react";
import Link from "next/link";
import { MessageSquareText, Send, X, Copy, ExternalLink } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

async function hashToken(token: string) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(token));
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

function createTrackingToken() {
  const bytes = crypto.getRandomValues(new Uint8Array(32));
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
}

export function WebsiteMessageButton() {
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("");
  const [failed, setFailed] = useState(false);
  const [trackingToken, setTrackingToken] = useState("");

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const email = String(data.get("email") || "").trim().toLowerCase();
    const subject = String(data.get("subject") || "").trim();
    const message = String(data.get("message") || "").trim();

    if (!name || name.length > 120 || message.length < 2 || message.length > 10000) {
      setFailed(true);
      setStatus("Please enter your name and a message (at least 2 characters).");
      return;
    }
    if (email && !/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email)) {
      setFailed(true);
      setStatus("Please enter a valid email address.");
      return;
    }
    if (phone.length > 40 || subject.length > 160) {
      setFailed(true);
      setStatus("Please check your phone number or subject.");
      return;
    }

    setBusy(true);
    setStatus("");
    setFailed(false);
    setTrackingToken("");
    try {
      const token = createTrackingToken();
      const accessTokenHash = await hashToken(token);
      const supabase = createClient();
      const { error } = await supabase.from("website_messages").insert({
        name, phone: phone || null, email: email || null,
        subject: subject || null, message, status: "New",
        access_token_hash: accessTokenHash,
      });
      if (error) throw error;
      form.reset();
      setTrackingToken(token);
      setStatus("Your message has been sent. Keep this private tracking code to view our reply.");
    } catch (error) {
      console.error("Website message submission failed", error);
      setFailed(true);
      setStatus("We could not send your message. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  async function copyCode() {
    if (!trackingToken) return;
    try {
      await navigator.clipboard.writeText(trackingToken);
      setStatus("Tracking code copied. Keep it private to view your reply.");
    } catch {
      setStatus("Copy is unavailable here. Please select and copy the tracking code.");
    }
  }

  return (
    <>
      <button className="website-message-float" type="button" onClick={() => { setOpen(true); setStatus(""); setFailed(false); }} aria-label="Send a message to AHSecomX" title="Send us a message">
        <MessageSquareText size={23} aria-hidden="true" />
        <span>Message us</span>
      </button>
      {open && (
        <div className="website-message-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget && !busy) setOpen(false); }}>
          <section className="website-message-dialog" role="dialog" aria-modal="true" aria-labelledby="website-message-title">
            <div className="website-message-heading">
              <div><span className="website-message-kicker">AHSecomX SUPPORT</span><h2 id="website-message-title">Send us a message</h2><p>Write to our team. Your message will reach our admin inbox.</p></div>
              <button className="website-message-close" type="button" onClick={() => setOpen(false)} aria-label="Close message form" disabled={busy}><X size={20}/></button>
            </div>
            {status && <p className={failed ? "error" : "success"} role={failed ? "alert" : "status"}>{status}</p>}
            {trackingToken ? (
              <div className="service-card" style={{ marginTop: 16 }}>
                <strong>Your private tracking code</strong>
                <p className="form-note">Save this code. Anyone with it can view this message and its reply, so do not share it publicly.</p>
                <code style={{ display: "block", overflowWrap: "anywhere", padding: 12, margin: "12px 0", borderRadius: 9, background: "#eef4fa", color: "#17334f", fontSize: 12 }}>{trackingToken}</code>
                <div className="button-row">
                  <button className="button-secondary" type="button" onClick={() => void copyCode()}><Copy size={15}/> Copy code</button>
                  <Link className="button-primary" href={`/message-status/?code=${trackingToken}`}>View message <ExternalLink size={15}/></Link>
                </div>
              </div>
            ) : (
              <form onSubmit={submit}>
                <label className="website-message-field">Your name<input name="name" autoComplete="name" maxLength={120} required placeholder="Full name"/></label>
                <div className="website-message-grid">
                  <label className="website-message-field">Phone (optional)<input name="phone" type="tel" autoComplete="tel" maxLength={40} placeholder="+92…"/></label>
                  <label className="website-message-field">Email (optional)<input name="email" type="email" autoComplete="email" maxLength={254} placeholder="you@example.com"/></label>
                </div>
                <label className="website-message-field">Subject (optional)<input name="subject" maxLength={160} placeholder="How can we help?"/></label>
                <label className="website-message-field">Message<textarea name="message" minLength={2} maxLength={10000} required rows={4} placeholder="Type your message here…"/></label>
                <button className="website-message-submit" type="submit" disabled={busy}>{busy ? "Sending…" : "Send message"} <Send size={16}/></button>
              </form>
            )}
          </section>
        </div>
      )}
    </>
  );
}
