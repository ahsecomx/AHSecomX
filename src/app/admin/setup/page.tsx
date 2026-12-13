"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { adminPasswordError } from "@/lib/security/password";

type Mode = "signup" | "login";

export default function AdminSetup() {
  const router = useRouter();
  const [mode, setMode] = useState<Mode>("signup");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [setupToken, setSetupToken] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    setMessage("");

    if (setupToken.trim().length < 32) {
      setMessage("Enter the one-time owner setup key provided to you.");
      return;
    }
    if (mode === "signup" && password !== confirmPassword) {
      setMessage("The passwords do not match.");
      return;
    }
    if (mode === "signup") {
      const passwordError = adminPasswordError(password);
      if (passwordError) {
        setMessage(passwordError);
        return;
      }
    }

    setBusy(true);
    try {
      const supabase = createClient();

      if (mode === "signup") {
        const basePath = window.location.pathname.split("/admin/setup")[0];
        const emailRedirectTo = `${window.location.origin}${basePath}/admin/setup/`;
        const { data, error } = await supabase.auth.signUp({
          email: email.trim().toLowerCase(),
          password,
          options: {
            data: { full_name: fullName.trim() },
            emailRedirectTo,
          },
        });
        if (error) throw error;
        if (!data.session) {
          setMode("login");
          setPassword("");
          setConfirmPassword("");
          setMessage("Account created. Verify your email, then return here and sign in with the same email and password to finish the one-time owner setup.");
          return;
        }
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email: email.trim().toLowerCase(),
          password,
        });
        if (error) throw error;
      }

      const { error: claimError } = await supabase.functions.invoke("claim-owner", {
        body: { setup_token: setupToken.trim() },
      });
      if (claimError) throw new Error("Owner setup could not be completed. Check the one-time key and your signed-in session, then try again.");

      await supabase.auth.refreshSession();
      router.replace("/admin");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Unable to complete owner setup.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="section">
      <div className="container" style={{ maxWidth: 560 }}>
        <form className="service-card" onSubmit={submit}>
          <span className="eyebrow">One-time secure setup</span>
          <h1 style={{ fontSize: 36 }}>Create the AHSecomX owner account</h1>
          <p className="form-note">
            This setup key can be used once, expires automatically, and only works while no owner account exists. Ordinary visitors cannot grant themselves admin access. New passwords need 12+ characters, uppercase and lowercase letters, a number and a symbol.
          </p>

          {message && <p className="error" role="status" aria-live="polite">{message}</p>}

          <div className="button-row" style={{ marginBottom: 20 }}>
            <button type="button" className={mode === "signup" ? "button-primary" : "button-secondary"} onClick={() => { setMode("signup"); setMessage(""); }}>Create account</button>
            <button type="button" className={mode === "login" ? "button-primary" : "button-secondary"} onClick={() => { setMode("login"); setMessage(""); }}>I already signed up</button>
          </div>

          {mode === "signup" && (
            <div className="field">
              <label htmlFor="fullName">Your name</label>
              <input id="fullName" autoComplete="name" value={fullName} onChange={(event) => setFullName(event.target.value)} required maxLength={100} />
            </div>
          )}

          <div className="field" style={{ marginTop: 16 }}>
            <label htmlFor="email">Email address</label>
            <input id="email" type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} required maxLength={254} />
          </div>

          <div className="field" style={{ marginTop: 16 }}>
            <label htmlFor="password">{mode === "signup" ? "Create password" : "Password"}</label>
            <input id="password" type="password" autoComplete={mode === "signup" ? "new-password" : "current-password"} value={password} onChange={(event) => setPassword(event.target.value)} required minLength={mode === "signup" ? 12 : 1} />
          </div>

          {mode === "signup" && (
            <div className="field" style={{ marginTop: 16 }}>
              <label htmlFor="confirmPassword">Confirm password</label>
              <input id="confirmPassword" type="password" autoComplete="new-password" value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} required minLength={12} />
            </div>
          )}

          <div className="field" style={{ marginTop: 16 }}>
            <label htmlFor="setupToken">One-time owner setup key</label>
            <input id="setupToken" type="password" autoComplete="off" value={setupToken} onChange={(event) => setSetupToken(event.target.value)} required minLength={32} />
          </div>

          <button className="button-primary" style={{ marginTop: 22 }} disabled={busy}>
            {busy ? "Securing your account…" : mode === "signup" ? "Create owner account" : "Sign in and claim owner access"}
          </button>

          <p className="form-note" style={{ marginTop: 18 }}>
            Already have access? <Link className="text-link" href="/admin/login">Go to admin sign in</Link>.
          </p>
        </form>
      </div>
    </section>
  );
}
