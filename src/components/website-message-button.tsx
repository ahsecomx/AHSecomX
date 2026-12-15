"use client";

import { useState } from "react";
import { MessageSquareText, Send, X } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export function WebsiteMessageButton() {
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("");
  const [failed, setFailed] = useState(false);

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
    try {
      const supabase = createClient();
      const { error } = await supabase.from("website_messages").insert({
        name, phone: phone || null, email: email || null,
        subject: subject || null, message, status: "New",
      });
      if (error) throw error;
      form.reset();
      setStatus("Your message has been sent. Thank you!");
    } catch (error) {
      console.error("Website message submission failed", error);
      setFailed(true);
      setStatus("We could not send your message. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <button className="website-message-float" type="button" onClick={() => { setOpen(true); setStatus(""); }} aria-label="Send a message to AHSecomX" title="Send us a message">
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
          </section>
        </div>
      )}
    </>
  );
}
