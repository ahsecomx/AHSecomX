"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { adminPasswordError } from "@/lib/security/password";

export default function AdminUpdatePassword() {
  const router = useRouter();
  const [ready, setReady] = useState(false);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const supabase = createClient();
    let active = true;

    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (!active) return;
      if (event === "PASSWORD_RECOVERY" && session) {
        setReady(true);
        setMessage("");
      }
    });

    void supabase.auth.getSession().then(({ data: { session } }) => {
      if (active && session) setReady(true);
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    setSuccess("");

    const passwordError = adminPasswordError(password);
    if (passwordError) {
      setMessage(passwordError);
      return;
    }
    if (password !== confirmPassword) {
      setMessage("The passwords do not match.");
      return;
    }

    setBusy(true);
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.updateUser({ password });
      if (error) throw error;
      setSuccess("Your password has been updated. You can now sign in with your new password.");
      setPassword("");
      setConfirmPassword("");
      await supabase.auth.signOut();
      window.setTimeout(() => router.replace("/admin/login"), 1200);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Unable to update your password.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="section">
      <div className="container" style={{ maxWidth: 520 }}>
        <form className="service-card" onSubmit={submit}>
          <span className="eyebrow">Account security</span>
          <h1 style={{ fontSize: 38 }}>Create a new password</h1>
          <p className="form-note">Use at least 12 characters with uppercase and lowercase letters, a number and a symbol.</p>

          {message && <p className="error" role="alert">{message}</p>}
          {success && <p className="success" role="status">{success}</p>}

          {!ready ? (
            <p className="form-note">Checking your secure reset link… If this page stays here, request a fresh reset link from the admin sign-in page.</p>
          ) : (
            <>
              <div className="field">
                <label htmlFor="new-password">New password</label>
                <input id="new-password" type="password" autoComplete="new-password" minLength={12} value={password} onChange={(event) => setPassword(event.target.value)} required />
              </div>
              <div className="field" style={{ marginTop: 16 }}>
                <label htmlFor="confirm-password">Confirm new password</label>
                <input id="confirm-password" type="password" autoComplete="new-password" minLength={12} value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} required />
              </div>
              <button className="button-primary" style={{ marginTop: 22 }} disabled={busy}>
                {busy ? "Updating password…" : "Save new password"}
              </button>
            </>
          )}

          <p className="form-note" style={{ marginTop: 18 }}>
            <Link href="/admin/login" className="text-link">Back to admin sign in</Link>
          </p>
        </form>
      </div>
    </section>
  );
}
