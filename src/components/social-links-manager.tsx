"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Pencil, Save, Trash2, X } from "lucide-react";
import { AdminGate } from "@/components/admin-gate";
import { SocialBrandIcon } from "@/components/social-links";
import { createClient } from "@/lib/supabase/client";

type SocialRow = { id: string; platform: string; label: string; url: string | null; is_active: boolean; display_order: number };
type FormValues = { platform: string; label: string; url: string; is_active: boolean; display_order: string };
const blankForm: FormValues = { platform: "", label: "", url: "", is_active: true, display_order: "0" };

function SocialLinksWorkspace() {
  const [rows, setRows] = useState<SocialRow[]>([]);
  const [form, setForm] = useState<FormValues>(blankForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    let active = true;
    async function load() {
      const supabase = createClient();
      const { data, error: loadError } = await supabase.from("social_links").select("*").order("display_order", { ascending: true });
      if (!active) return;
      if (loadError) setError(loadError.message);
      else setRows((data ?? []) as SocialRow[]);
      setLoading(false);
    }
    void load();
    return () => { active = false; };
  }, []);

  function resetForm() {
    setEditingId(null);
    setForm(blankForm);
  }

  function startEdit(row: SocialRow) {
    setEditingId(row.id);
    setForm({ platform: row.platform, label: row.label, url: row.url ?? "", is_active: row.is_active, display_order: String(row.display_order) });
    setError("");
    setNotice("");
  }

  async function save(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    setBusy(true);
    setError("");
    setNotice("");
    const platform = form.platform.trim().toLowerCase().replace(/\s+/g, "-");
    const label = form.label.trim();
    const url = form.url.trim();

    try {
      if (!/^[a-z0-9][a-z0-9-]*$/.test(platform)) throw new Error("Platform must use lowercase letters, numbers or hyphens.");
      if (!label) throw new Error("Enter the platform name shown to visitors.");
      if (url) {
        let parsed: URL;
        try { parsed = new URL(url); } catch { throw new Error("Enter a complete social profile URL."); }
        if (parsed.protocol !== "https:") throw new Error("Social profile links must start with https://.");
      }
      const order = Number(form.display_order || 0);
      if (!Number.isInteger(order)) throw new Error("Display order must be a whole number.");

      const supabase = createClient();
      const payload = { platform, label, url: url || null, is_active: form.is_active, display_order: order };
      const result = editingId
        ? await supabase.from("social_links").update(payload).eq("id", editingId).select("*").single()
        : await supabase.from("social_links").insert(payload).select("*").single();
      if (result.error) throw result.error;

      const saved = result.data as SocialRow;
      setRows((current) => (editingId
        ? current.map((row) => row.id === editingId ? saved : row)
        : [...current, saved]).sort((a, b) => a.display_order - b.display_order));

      const { data: { user } } = await supabase.auth.getUser();
      await supabase.from("activity_logs").insert({ actor_id: user?.id, action: editingId ? "update" : "create", entity_type: "social_links", entity_id: saved.id, details: { platform: saved.platform, label: saved.label } });

      resetForm();
      setNotice(editingId ? "Social profile updated." : "Social profile added.");
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : "Could not save this social profile.");
    } finally {
      setBusy(false);
    }
  }

  async function remove(row: SocialRow) {
    if (!window.confirm(`Delete the ${row.label} profile from the footer? This cannot be undone.`)) return;
    setBusy(true);
    setError("");
    setNotice("");
    try {
      const supabase = createClient();
      const { error: deleteError } = await supabase.from("social_links").delete().eq("id", row.id);
      if (deleteError) throw deleteError;
      setRows((current) => current.filter((item) => item.id !== row.id));
      const { data: { user } } = await supabase.auth.getUser();
      await supabase.from("activity_logs").insert({ actor_id: user?.id, action: "delete", entity_type: "social_links", entity_id: row.id, details: { platform: row.platform, label: row.label } });
      if (editingId === row.id) resetForm();
      setNotice(`${row.label} removed from the footer.`);
    } catch (deleteError) {
      setError(deleteError instanceof Error ? deleteError.message : "Could not delete this social profile.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="section">
      <div className="container" style={{ maxWidth: 1050 }}>
        <Link className="text-link" href="/admin"><ArrowLeft size={15} /> Admin apps</Link>
        <span className="eyebrow" style={{ marginTop: 22 }}>Social & branding</span>
        <h1 style={{ fontSize: 42, marginBottom: 10 }}>Social Links</h1>
        <p className="form-note" style={{ maxWidth: 690 }}>
          Manage the real TikTok, Instagram, YouTube, LinkedIn, X and any other profile links shown in your public website footer. Add a URL when the account is ready, change it any time, hide it without deleting, or remove it completely.
        </p>
        {error && <p className="error" role="alert">{error}</p>}
        {notice && <p className="success" role="status">{notice}</p>}

        <div className="split" style={{ alignItems: "start", gridTemplateColumns: "minmax(0,1.05fr) minmax(300px,.95fr)", gap: 24 }}>
          <div className="service-card">
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, marginBottom: 18 }}>
              <h2 style={{ fontSize: 20, margin: 0 }}>{editingId ? "Edit social profile" : "Add a social profile"}</h2>
              {editingId && <button type="button" className="button-secondary" onClick={resetForm}><X size={14} /> Cancel</button>}
            </div>
            <form onSubmit={save}>
              <div className="form-grid">
                <div className="field">
                  <label htmlFor="social-platform">Platform key</label>
                  <input id="social-platform" value={form.platform} onChange={(event) => setForm((current) => ({ ...current, platform: event.target.value }))} placeholder="instagram" required />
                  <span className="form-note">Use a lowercase slug, e.g. tiktok, instagram, youtube, linkedin or x.</span>
                </div>
                <div className="field">
                  <label htmlFor="social-label">Display name</label>
                  <input id="social-label" value={form.label} onChange={(event) => setForm((current) => ({ ...current, label: event.target.value }))} placeholder="Instagram" maxLength={60} required />
                </div>
                <div className="field full">
                  <label htmlFor="social-url">Profile URL</label>
                  <input id="social-url" type="url" inputMode="url" value={form.url} onChange={(event) => setForm((current) => ({ ...current, url: event.target.value }))} placeholder="https://www.instagram.com/your-account/" />
                  <span className="form-note">Use a complete HTTPS profile link. Leave blank to display the logo without a link until you are ready.</span>
                </div>
                <div className="field">
                  <label htmlFor="social-order">Display order</label>
                  <input id="social-order" type="number" step="1" value={form.display_order} onChange={(event) => setForm((current) => ({ ...current, display_order: event.target.value }))} />
                </div>
                <div className="field">
                  <label htmlFor="social-active">Visibility</label>
                  <select id="social-active" value={String(form.is_active)} onChange={(event) => setForm((current) => ({ ...current, is_active: event.target.value === "true" }))}>
                    <option value="true">Show in public footer</option>
                    <option value="false">Hide from public footer</option>
                  </select>
                </div>
              </div>
              <button className="button-primary" style={{ marginTop: 20 }} disabled={busy}>
                <Save size={15} /> {busy ? "Saving…" : editingId ? "Save changes" : "Add profile"}
              </button>
            </form>
          </div>

          <div>
            <div className="section-head" style={{ marginBottom: 18 }}>
              <span className="eyebrow">Footer preview</span>
              <h2 style={{ fontSize: 25 }}>Your social profiles</h2>
              <p>Active profiles appear in the public footer. Profiles with no URL show their logo but cannot be opened.</p>
            </div>
            {loading ? <p className="form-note">Loading social profiles…</p> : rows.length === 0 ? <p className="empty-note">No social profiles yet. Add the first one using the form.</p> : (
              <div style={{ display: "grid", gap: 11 }}>
                {rows.map((row) => (
                  <article className="service-card" key={row.id} style={{ padding: 16, display: "flex", alignItems: "center", gap: 13 }}>
                    <span style={{ width: 43, height: 43, display: "grid", placeItems: "center", borderRadius: 12, background: "#edf4fa", color: "#0b3858", flex: "none" }}>
                      <span style={{ width: 20, height: 20, display: "inline-flex" }}><SocialBrandIcon platform={row.platform} /></span>
                    </span>
                    <div style={{ minWidth: 0, flex: 1 }}>
                      <strong style={{ color: "#123b58", fontSize: 13 }}>{row.label}</strong>
                      <p className="form-note" style={{ margin: "3px 0 0", overflowWrap: "anywhere" }}>{row.url || "Profile URL not added yet"}</p>
                      <span style={{ display: "inline-block", marginTop: 5, fontSize: 10, color: row.is_active ? "#08785d" : "#8b6470" }}>
                        {row.is_active ? row.url ? "Visible · Linked" : "Visible · URL needed" : "Hidden from footer"}
                      </span>
                    </div>
                    <div style={{ display: "flex", gap: 7, flex: "none" }}>
                      <button type="button" className="button-secondary" title="Edit profile" aria-label={`Edit ${row.label}`} disabled={busy} onClick={() => startEdit(row)}><Pencil size={15} /></button>
                      <button type="button" className="button-secondary" title="Delete profile" aria-label={`Delete ${row.label}`} disabled={busy} onClick={() => void remove(row)}><Trash2 size={15} /></button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default function SocialLinksManager() {
  return <AdminGate><SocialLinksWorkspace /></AdminGate>;
}
