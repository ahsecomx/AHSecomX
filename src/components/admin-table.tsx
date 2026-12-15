"use client";

import { useMemo, useState } from "react";
import { createClient } from "@/lib/supabase/client";

type Row = Record<string, unknown> & { id?: string; key?: string };

const fields: Record<string, string[]> = {
  team_members: ["name", "designation", "bio", "image_url", "skills", "social_links", "display_order", "is_published"],
  services: ["title", "slug", "summary", "description", "features", "benefits", "process", "seo_title", "seo_description", "is_published", "display_order"],
  service_features: ["service_id", "title", "description", "display_order"],
  service_faqs: ["service_id", "question", "answer", "display_order"],
  case_studies: ["title", "slug", "client_name", "marketplace", "industry", "challenge", "strategy", "solution", "cover_image", "is_published", "published_at"],
  case_study_metrics: ["case_study_id", "label", "value", "note", "display_order"],
  testimonials: ["client_name", "company", "role", "quote", "rating", "is_published", "display_order"],
  leads: ["status"],
  website_messages: ["name", "message", "phone", "status", "email", "subject"],
  lead_notes: ["lead_id", "note"],
  blog_posts: ["title", "slug", "excerpt", "content", "seo_title", "seo_description", "status", "published_at"],
  faqs: ["question", "answer", "category", "display_order", "is_published"],
  blog_categories: ["name", "slug", "description"],
  blog_tags: ["name", "slug"],
  site_settings: ["key", "value"],
  media_assets: ["name", "path", "mime_type", "alt_text"],
  user_roles: ["user_id", "role"],
  activity_logs: ["action", "entity_type", "entity_id", "details"],
};

const primaryKeys: Record<string, string> = { site_settings: "key" };
const jsonFields = ["skills", "social_links", "features", "benefits", "process", "content", "value", "details"];
const longFields = ["bio", "description", "quote", "content", "challenge", "strategy", "solution", "answer", "message", "excerpt", "note"];
const numericFields = ["display_order", "rating"];

function displayValue(value: unknown) {
  if (value === null || value === undefined || value === "") return "—";
  if (typeof value === "object") return JSON.stringify(value);
  return String(value);
}

export function AdminTable({ table, initialRows }: { table: string; initialRows: Row[] }) {
  const [rows, setRows] = useState(initialRows);
  const [selected, setSelected] = useState<Row | null>(null);
  const [replyTarget, setReplyTarget] = useState<Row | null>(null);
  const [replyDraft, setReplyDraft] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<"success" | "error">("success");
  const [busy, setBusy] = useState(false);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sortKey, setSortKey] = useState(fields[table]?.[0] ?? "id");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc");
  const [page, setPage] = useState(1);
  const columns = fields[table] ?? [];
  const pk = primaryKeys[table] ?? "id";
  const pageSize = 20;

  const filteredRows = useMemo(() => {
    const needle = search.trim().toLowerCase();
    const filtered = rows.filter((row) => {
      const matchesSearch = !needle || columns.some((column) => displayValue(row[column]).toLowerCase().includes(needle));
      const matchesStatus = statusFilter === "all"
        || (statusFilter === "published" && row.is_published === true)
        || (statusFilter === "draft" && row.is_published === false)
        || (statusFilter === "published-post" && row.status === "published")
        || (statusFilter === "draft-post" && row.status === "draft")
        || (statusFilter === String(row.status));
      return matchesSearch && matchesStatus;
    });
    return filtered.sort((a, b) => {
      const left = displayValue(a[sortKey]).toLocaleLowerCase();
      const right = displayValue(b[sortKey]).toLocaleLowerCase();
      const comparison = left.localeCompare(right, undefined, { numeric: true });
      return sortDirection === "asc" ? comparison : -comparison;
    });
  }, [rows, columns, search, statusFilter, sortKey, sortDirection]);

  const pageCount = Math.max(1, Math.ceil(filteredRows.length / pageSize));
  const visibleRows = filteredRows.slice((page - 1) * pageSize, page * pageSize);

  function notify(text: string, type: "success" | "error" = "success") {
    setMessage(text);
    setMessageType(type);
  }

  async function save(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setMessage("");
    const raw = Object.fromEntries(new FormData(event.currentTarget).entries());
    const payload: Row = {};

    try {
      for (const [key, value] of Object.entries(raw)) {
        if (key === "is_published") payload[key] = value === "true";
        else if (numericFields.includes(key)) {
          if (value !== "" && !Number.isFinite(Number(value))) throw new Error(`${key.replaceAll("_", " ")} must be a valid number.`);
          payload[key] = value === "" ? null : Number(value);
        } else if (jsonFields.includes(key)) {
          try {
            payload[key] = JSON.parse(String(value));
          } catch {
            throw new Error(`Please enter valid JSON for ${key.replaceAll("_", " ")}.`);
          }
        } else payload[key] = value || null;
      }

      const supabase = createClient();
      const recordKey = selected?.[pk];
      const query = recordKey
        ? supabase.from(table).update(payload).eq(pk, recordKey)
        : supabase.from(table).insert(payload);
      const { data, error } = await query.select("*").single();
      if (error) throw error;

      const { data: { user } } = await supabase.auth.getUser();
      await supabase.from("activity_logs").insert({
        actor_id: user?.id,
        action: recordKey ? "update" : "create",
        entity_type: table,
        entity_id: data.id ?? null,
        details: { record_key: String(data[pk] ?? "") },
      });

      setRows((current) => recordKey
        ? current.map((row) => row[pk] === recordKey ? data : row)
        : [data, ...current]);
      setSelected(null);
      setPage(1);
      notify("Record saved successfully.");
    } catch (error) {
      notify(error instanceof Error ? error.message : "Unable to save this record.", "error");
    } finally {
      setBusy(false);
    }
  }

  async function saveReply() {
    if (!replyTarget?.id || !replyDraft.trim()) {
      notify("Please write a reply first.", "error");
      return;
    }
    setBusy(true);
    setMessage("");
    try {
      const supabase = createClient();
      const { data, error } = await supabase.from("website_messages").update({
        admin_reply: replyDraft.trim(),
        replied_at: new Date().toISOString(),
        status: "Replied",
      }).eq("id", replyTarget.id).select("*").single();
      if (error) throw error;
      setRows((current) => current.map((row) => row.id === data.id ? data : row));
      setReplyTarget(null);
      setReplyDraft("");
      notify("Reply published. The visitor can view it on the website using their private tracking code.");
    } catch (error) {
      notify(error instanceof Error ? error.message : "Unable to save this reply.", "error");
    } finally {
      setBusy(false);
    }
  }

  async function remove(row: Row) {
    const key = row[pk];
    if (!key || !window.confirm("Delete this record? This cannot be undone.")) return;
    setBusy(true);
    setMessage("");

    try {
      const supabase = createClient();
      if (table === "media_assets" && typeof row.path === "string") {
        const marker = "/storage/v1/object/public/site-media/";
        const objectPath = row.path.includes(marker) ? decodeURIComponent(row.path.split(marker)[1]) : "";
        if (objectPath) {
          const { error: storageError } = await supabase.storage.from("site-media").remove([objectPath]);
          if (storageError) throw storageError;
        }
      }

      const { error } = await supabase.from(table).delete().eq(pk, key);
      if (error) throw error;
      const { data: { user } } = await supabase.auth.getUser();
      await supabase.from("activity_logs").insert({
        actor_id: user?.id,
        action: "delete",
        entity_type: table,
        entity_id: typeof row.id === "string" ? row.id : null,
        details: { record_key: String(key) },
      });
      setRows((current) => current.filter((item) => item[pk] !== key));
      setPage(1);
      notify("Record deleted.");
    } catch (error) {
      notify(error instanceof Error ? error.message : "Unable to delete this record.", "error");
    } finally {
      setBusy(false);
    }
  }

  async function uploadTeamPhoto(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file || table !== "team_members" || !selected) return;
    if (!file.type.startsWith("image/")) {
      notify("Please choose an image file.", "error");
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      notify("Image must be 10 MB or smaller.", "error");
      return;
    }

    setBusy(true);
    setMessage("");
    try {
      const supabase = createClient();
      const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "-");
      const path = `team/${Date.now()}-${safeName}`;
      const { error } = await supabase.storage.from("site-media").upload(path, file, { contentType: file.type, upsert: false });
      if (error) throw error;
      const { data } = supabase.storage.from("site-media").getPublicUrl(path);
      setSelected((current) => current ? { ...current, image_url: data.publicUrl } : current);
      notify("Team photo uploaded. Save the profile to publish the new image URL.");
    } catch (error) {
      notify(error instanceof Error ? error.message : "Unable to upload this photo.", "error");
    } finally {
      setBusy(false);
      event.target.value = "";
    }
  }

  async function uploadMedia(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      notify("Please choose an image file.", "error");
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      notify("Image must be 10 MB or smaller.", "error");
      return;
    }

    setBusy(true);
    setMessage("");
    try {
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();
      const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "-");
      const path = `${Date.now()}-${safeName}`;
      const { error: uploadError } = await supabase.storage.from("site-media").upload(path, file, { contentType: file.type, upsert: false });
      if (uploadError) throw uploadError;

      const { data: publicData } = supabase.storage.from("site-media").getPublicUrl(path);
      const { data, error } = await supabase.from("media_assets").insert({
        name: file.name,
        path: publicData.publicUrl,
        mime_type: file.type,
        size_bytes: file.size,
        uploaded_by: user?.id ?? null,
      }).select("*").single();

      if (error) {
        await supabase.storage.from("site-media").remove([path]);
        throw error;
      }
      setRows((current) => [data, ...current]);
      setPage(1);
      notify("Image uploaded successfully.");
    } catch (error) {
      notify(error instanceof Error ? error.message : "Unable to upload this image.", "error");
    } finally {
      setBusy(false);
      event.target.value = "";
    }
  }

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", gap: 15, alignItems: "center", flexWrap: "wrap", margin: "24px 0" }}>
        <p className="form-note">{rows.length} records loaded (up to 500). Search, filter and sort the loaded records below.</p>
        {!["leads", "activity_logs", "website_messages"].includes(table) && (
          <button className="button-primary" type="button" onClick={() => setSelected({})}>Add record +</button>
        )}
      </div>

      {message && <p className={messageType === "error" ? "error" : "success"} role={messageType === "error" ? "alert" : "status"}>{message}</p>}

      {table === "website_messages" && replyTarget && (
        <div className="service-card" style={{ marginBottom: 20 }}>
          <h2>Reply to {displayValue(replyTarget.name)}</h2>
          <p className="form-note" style={{ whiteSpace: "pre-wrap" }}>{displayValue(replyTarget.message)}</p>
          {typeof replyTarget.admin_reply === "string" && replyTarget.admin_reply && <p><strong>Previous reply:</strong> {replyTarget.admin_reply}</p>}
          <div className="field">
            <label htmlFor="admin-message-reply">Your reply</label>
            <textarea id="admin-message-reply" rows={5} value={replyDraft} onChange={(event) => setReplyDraft(event.target.value)} placeholder="Write your response here…" />
          </div>
          <div className="button-row" style={{ marginTop: 16 }}>
            <button className="button-primary" type="button" disabled={busy || !replyDraft.trim()} onClick={() => void saveReply()}>{busy ? "Saving…" : "Save reply"}</button>
            <button className="button-secondary" type="button" disabled={busy} onClick={() => { setReplyTarget(null); setReplyDraft(""); }}>Cancel</button>
          </div>
          <p className="form-note">When you save this reply, it becomes visible to the visitor on the website&apos;s Track Your Message page. The visitor must use their private tracking code.</p>
        </div>
      )}

      {table === "media_assets" && (
        <div className="service-card" style={{ marginBottom: 20 }}>
          <label htmlFor="media-upload">Upload an image (max 10 MB)</label>
          <input id="media-upload" type="file" accept="image/jpeg,image/png,image/webp,image/avif,image/svg+xml" disabled={busy} onChange={uploadMedia} />
        </div>
      )}

      {selected && (
        <form className="service-card" onSubmit={save}>
          <h2>{selected[pk] ? "Edit record" : "New record"}</h2>
          <div className="form-grid">
            {columns.map((key) => (
              <div className="field" key={key}>
                <label htmlFor={`field-${key}`}>{key.replaceAll("_", " ")}</label>
                {key === "image_url" && table === "team_members" ? (
                  <>
                    <input id={`field-${key}`} name={key} defaultValue={String(selected[key] ?? "")} placeholder="Image URL (or upload below)" />
                    <input aria-label="Upload team portrait" type="file" accept="image/jpeg,image/png,image/webp,image/avif" disabled={busy} onChange={uploadTeamPhoto} />
                  </>
                ) : key === "is_published" ? (
                  <select id={`field-${key}`} name={key} defaultValue={String(selected[key] ?? "false")}>
                    <option value="false">Draft / hidden</option>
                    <option value="true">Published</option>
                  </select>
                ) : key === "status" && table === "leads" ? (
                  <select id={`field-${key}`} name={key} defaultValue={String(selected[key] ?? "New")}>
                    {["New", "Contacted", "Qualified", "Proposal Sent", "Converted", "Closed", "Spam"].map((status) => <option key={status}>{status}</option>)}
                  </select>
                ) : key === "status" && table === "website_messages" ? (
                  <select id={`field-${key}`} name={key} defaultValue={String(selected[key] ?? "New")}>
                    {["New", "Read", "Replied", "Archived", "Spam"].map((status) => <option key={status}>{status}</option>)}
                  </select>
                ) : key === "status" && table === "blog_posts" ? (
                  <select id={`field-${key}`} name={key} defaultValue={String(selected[key] ?? "draft")}>
                    <option value="draft">Draft</option>
                    <option value="published">Published</option>
                  </select>
                ) : numericFields.includes(key) ? (
                  <input id={`field-${key}`} name={key} type="number" step={key === "rating" ? "1" : "any"} min={key === "rating" ? 1 : undefined} max={key === "rating" ? 5 : undefined} defaultValue={selected[key] === undefined ? "" : String(selected[key])} />
                ) : longFields.includes(key) || jsonFields.includes(key) ? (
                  <textarea id={`field-${key}`} name={key} defaultValue={selected[key] === undefined ? "" : typeof selected[key] === "object" ? JSON.stringify(selected[key], null, 2) : String(selected[key])} placeholder={jsonFields.includes(key) ? "Use valid JSON for arrays or objects" : ""} />
                ) : (
                  <input id={`field-${key}`} name={key} defaultValue={selected[key] === undefined ? "" : String(selected[key])} type={key === "published_at" ? "datetime-local" : "text"} />
                )}
              </div>
            ))}
          </div>
          <div className="button-row" style={{ marginTop: 20 }}>
            <button className="button-primary" disabled={busy}>{busy ? "Saving…" : "Save record"}</button>
            <button type="button" className="button-secondary" disabled={busy} onClick={() => setSelected(null)}>Cancel</button>
          </div>
        </form>
      )}

      <div className="form-grid" style={{ marginTop: 24, marginBottom: 16 }}>
        <div className="field">
          <label htmlFor="table-search">Search records</label>
          <input id="table-search" type="search" value={search} onChange={(event) => { setSearch(event.target.value); setPage(1); }} placeholder="Search loaded records…" />
        </div>
        <div className="field">
          <label htmlFor="table-filter">Status filter</label>
          <select id="table-filter" value={statusFilter} onChange={(event) => { setStatusFilter(event.target.value); setPage(1); }}>
            <option value="all">All records</option>
            <option value="published">Published (content)</option>
            <option value="draft">Draft / hidden (content)</option>
            <option value="published-post">Published (blog posts)</option>
            <option value="draft-post">Draft (blog posts)</option>
            {table === "leads" && ["New", "Contacted", "Qualified", "Proposal Sent", "Converted", "Closed", "Spam"].map((status) => <option key={status} value={status}>{status}</option>)}
            {table === "website_messages" && ["New", "Read", "Replied", "Archived", "Spam"].map((status) => <option key={status} value={status}>{status}</option>)}
          </select>
        </div>
        <div className="field">
          <label htmlFor="table-sort">Sort by</label>
          <select id="table-sort" value={sortKey} onChange={(event) => { setSortKey(event.target.value); setPage(1); }}>
            {columns.map((column) => <option key={column} value={column}>{column.replaceAll("_", " ")}</option>)}
          </select>
        </div>
        <div className="field">
          <label htmlFor="table-direction">Order</label>
          <select id="table-direction" value={sortDirection} onChange={(event) => setSortDirection(event.target.value as "asc" | "desc")}>
            <option value="asc">Ascending</option>
            <option value="desc">Descending</option>
          </select>
        </div>
      </div>

      <p className="form-note">{filteredRows.length} matching records · Page {page} of {pageCount}</p>
      <div style={{ overflowX: "auto", marginTop: 12 }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
          <thead>
            <tr>
              {columns.slice(0, 4).map((column) => <th key={column} style={{ textAlign: "left", padding: 12, borderBottom: "1px solid #dbe3ee" }}>{column.replaceAll("_", " ")}</th>)}
              <th style={{ padding: 12 }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {visibleRows.map((row, index) => (
              <tr key={String(row[pk] ?? index)}>
                {columns.slice(0, 4).map((column) => (
                  <td key={column} style={{ padding: 12, borderBottom: "1px solid #e6ebf2", maxWidth: 260, overflow: "hidden", textOverflow: "ellipsis" }}>
                    {displayValue(row[column]).slice(0, 120)}
                  </td>
                ))}
                <td style={{ padding: 12, borderBottom: "1px solid #e6ebf2", whiteSpace: "nowrap" }}>
                  {table !== "activity_logs" && (
                    <>
                      {table === "website_messages" && <button className="text-link" type="button" disabled={busy} onClick={() => { setReplyTarget(row); setReplyDraft(typeof row.admin_reply === "string" ? row.admin_reply : ""); setSelected(null); }}>Reply</button>}
                      <button className="text-link" type="button" disabled={busy} onClick={() => setSelected(row)}>Edit</button>
                      <button className="text-link" type="button" disabled={busy} style={{ color: "#b42318", marginLeft: 12 }} onClick={() => void remove(row)}>Delete</button>
                    </>
                  )}
                </td>
              </tr>
            ))}
            {visibleRows.length === 0 && <tr><td colSpan={Math.max(1, columns.slice(0, 4).length + 1)} style={{ padding: 24, textAlign: "center" }}>No matching records found.</td></tr>}
          </tbody>
        </table>
      </div>

      <div className="button-row" style={{ justifyContent: "space-between", marginTop: 18 }}>
        <button className="button-secondary" type="button" disabled={page <= 1} onClick={() => setPage((current) => current - 1)}>← Previous</button>
        <span className="form-note">Showing {filteredRows.length === 0 ? 0 : (page - 1) * pageSize + 1}–{Math.min(page * pageSize, filteredRows.length)} of {filteredRows.length}</span>
        <button className="button-secondary" type="button" disabled={page >= pageCount} onClick={() => setPage((current) => current + 1)}>Next →</button>
      </div>
    </div>
  );
}
