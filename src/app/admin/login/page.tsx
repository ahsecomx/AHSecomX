"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function AdminLogin() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mode, setMode] = useState<"login" | "reset">("login");
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setMessage("");
    setSuccess("");

    try {
      const supabase = createClient();

      if (mode === "reset") {
        const basePath = window.location.pathname.replace(/\/admin\/login\/?$/, "");
        const redirectTo = `${window.location.origin}${basePath}/admin/update-password/`;
        const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo });
        if (error) throw error;
        setSuccess("If an account exists for this email, a password reset link has been sent. Please check your inbox.");
        return;
      }

      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      router.replace("/admin");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Unable to complete your request.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="admin-login-shell">
      <div className="admin-login-container">
        <form className="service-card admin-login-card" onSubmit={submit}>
          <span className="eyebrow">Secure workspace</span>
          <h1 style={{ fontSize: 38 }}>{mode === "login" ? "Admin sign in" : "Reset your password"}</h1>
          <p className="form-note">
            {mode === "login"
              ? "Access is limited to approved AHSecomX team accounts. New public registrations do not receive admin access."
              : "Enter your administrator email address. We will send a secure password reset link if an account exists."}
          </p>

          {message && <p className="error" role="alert">{message}</p>}
          {success && <p className="success" role="status">{success}</p>}

          <div className="field">
            <label htmlFor="email">Email</label>
            <input id="email" type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
          </div>

          {mode === "login" && (
            <div className="field" style={{ marginTop: 16 }}>
              <label htmlFor="password">Password</label>
              <input id="password" type="password" autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} required />
            </div>
          )}

          <button className="button-primary" style={{ marginTop: 22 }} disabled={busy}>
            {busy ? "Please wait…" : mode === "login" ? "Sign in" : "Send reset link"}
          </button>

          <div style={{ marginTop: 18, display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
            {mode === "login" ? (
              <>
                <button type="button" className="text-link" onClick={() => { setMode("reset"); setMessage(""); setSuccess(""); }}>
                  Forgot password?
                </button>
                <Link className="text-link" href="/admin/setup">First-time owner setup ↗</Link>
              </>
            ) : (
              <button type="button" className="text-link" onClick={() => { setMode("login"); setMessage(""); setSuccess(""); }}>
                Back to sign in
              </button>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
