"use client";

import { useCallback, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

type Message = {
  name: string;
  subject: string | null;
  message: string;
  status: string;
  created_at: string;
  admin_reply: string | null;
  replied_at: string | null;
};

export default function MessageStatusLookup() {
  const searchParams = useSearchParams();
  const initialCode = searchParams.get("code") ?? "";
  const [code, setCode] = useState(initialCode);
  const [message, setMessage] = useState<Message | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const lookup = useCallback(async (value: string) => {
    const token = value.trim().toLowerCase();
    if (!/^[a-f0-9]{64}$/.test(token)) {
      setError("Please enter the complete 64-character tracking code.");
      setMessage(null);
      return;
    }
    setBusy(true);
    setError("");
    setMessage(null);
    try {
      const supabase = createClient();
      const { data, error: invokeError } = await supabase.functions.invoke("message-lookup", {
        body: { token },
      });
      if (invokeError) throw invokeError;
      if (!data?.message) throw new Error(data?.error || "We could not find that message.");
      setMessage(data.message as Message);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Unable to check your message right now.");
    } finally {
      setBusy(false);
    }
  }, []);

  useEffect(() => {
    if (initialCode) void lookup(initialCode);
  }, [initialCode, lookup]);

  return (
    <section className="service-card" style={{ maxWidth: 700, margin: "30px auto", padding: "clamp(22px,4vw,38px)" }}>
      <span className="website-message-kicker">AHSecomX SUPPORT</span>
      <h1 style={{ margin: "10px 0", color: "#102e49" }}>Track your message</h1>
      <p className="form-note">Enter the private tracking code you received after sending your website message. You can use this page to read our reply.</p>
      <form onSubmit={(event) => { event.preventDefault(); void lookup(code); }} style={{ display: "grid", gap: 12, marginTop: 22 }}>
        <label className="website-message-field">Private tracking code
          <textarea rows={3} value={code} onChange={(event) => setCode(event.target.value)} placeholder="Paste your 64-character tracking code here" autoCapitalize="off" autoCorrect="off" spellCheck={false} required />
        </label>
        <button className="button-primary" type="submit" disabled={busy || !code.trim()}>{busy ? "Checking…" : "Check message"}</button>
      </form>
      {error && <p className="error" role="alert" style={{ marginTop: 18 }}>{error}</p>}
      {message && (
        <div style={{ marginTop: 26, borderTop: "1px solid #e2eaf2", paddingTop: 22 }}>
          <div style={{ display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
            <strong style={{ color: "#0b718f" }}>{message.status === "Replied" ? "Reply received" : "Message received"}</strong>
            <span className="form-note">{new Date(message.created_at).toLocaleString()}</span>
          </div>
          {message.subject && <h2 style={{ color: "#163650", margin: "12px 0 6px" }}>{message.subject}</h2>}
          <p style={{ color: "#52677b", whiteSpace: "pre-wrap", lineHeight: 1.8 }}>{message.message}</p>
          <div style={{ marginTop: 22, padding: 18, borderRadius: 12, background: "#f0f7fb", border: "1px solid #dcebf3" }}>
            <strong style={{ color: "#0b4668" }}>AHSecomX reply</strong>
            {message.admin_reply ? (
              <>
                <p style={{ color: "#28475e", whiteSpace: "pre-wrap", lineHeight: 1.8 }}>{message.admin_reply}</p>
                {message.replied_at && <span className="form-note">Replied: {new Date(message.replied_at).toLocaleString()}</span>}
              </>
            ) : (
              <p className="form-note">Our team has received your message. No reply has been posted yet. Please check again later using the same code.</p>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
