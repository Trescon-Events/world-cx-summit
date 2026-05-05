"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Logo from "@/components/Logo";

interface Sponsor {
  id: string;
  name: string;
  logo: string;
  description: string;
  tier: "lead" | "strategic" | "associate" | "media";
  section_label: string;
  website: string;
  display_order: number;
  created_at: string;
}

const EMPTY: Omit<Sponsor, "id" | "created_at"> = {
  name: "", logo: "", description: "", tier: "strategic",
  section_label: "", website: "", display_order: 0,
};

const TIER_COLORS: Record<Sponsor["tier"], { bg: string; color: string; label: string; row: string }> = {
  lead:       { bg: "rgba(201,168,76,0.15)",  color: "#C9A84C", label: "Lead",      row: "Top Row" },
  strategic:  { bg: "rgba(54,188,176,0.15)",  color: "#36BCB0", label: "Strategic", row: "Middle Row" },
  associate:  { bg: "rgba(99,102,241,0.15)",  color: "#818cf8", label: "Associate", row: "Bottom Row" },
  media:      { bg: "rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.5)", label: "Media", row: "Media Row" },
};

export default function AdminSponsors() {
  const [sponsors, setSponsors] = useState<Sponsor[]>([]);
  const [editing, setEditing] = useState<Sponsor | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState("");
  const [deleting, setDeleting] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    fetch("/api/sponsors")
      .then(r => { if (r.status === 401) { router.push("/admin"); return null; } return r.json(); })
      .then(d => d && setSponsors(d));
  }, [router]);

  function showToast(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(""), 3000);
  }

  async function logout() {
    await fetch("/api/admin-auth", { method: "DELETE" });
    router.push("/admin");
  }

  function openNew() {
    setIsNew(true);
    setEditing({ id: "", created_at: "", ...EMPTY });
  }

  function openEdit(s: Sponsor) {
    setIsNew(false);
    setEditing({ ...s });
  }

  async function handleSave() {
    if (!editing) return;
    setSaving(true);
    const method = isNew ? "POST" : "PUT";
    const res = await fetch("/api/sponsors", {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(editing),
    });
    setSaving(false);
    if (res.status === 401) { router.push("/admin"); return; }
    if (!res.ok) { showToast("Error saving sponsor"); return; }
    const saved: Sponsor = await res.json();
    if (isNew) {
      setSponsors(prev => [...prev, saved]);
    } else {
      setSponsors(prev => prev.map(s => s.id === saved.id ? saved : s));
    }
    setEditing(null);
    showToast(isNew ? "Sponsor added" : "Sponsor updated");
  }

  async function handleDelete(id: string) {
    const res = await fetch("/api/sponsors", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    if (res.ok) {
      setSponsors(prev => prev.filter(s => s.id !== id));
      showToast("Sponsor deleted");
    }
    setDeleting(null);
  }

  async function moveOrder(idx: number, dir: -1 | 1) {
    const sorted = [...sponsors].sort((a, b) => a.display_order - b.display_order);
    const target = sorted[idx];
    const swap = sorted[idx + dir];
    if (!swap) return;
    const a: Sponsor = { ...target, display_order: swap.display_order };
    const b: Sponsor = { ...swap, display_order: target.display_order };
    await Promise.all([
      fetch("/api/sponsors", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(a) }),
      fetch("/api/sponsors", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(b) }),
    ]);
    setSponsors(prev => prev.map(s => s.id === a.id ? a : s.id === b.id ? b : s));
  }

  const sorted = [...sponsors].sort((a, b) => a.display_order - b.display_order);

  return (
    <>
      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #0A1628; color: #fff; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; }
        .adm-layout { display: flex; min-height: 100vh; }
        .adm-side {
          width: 220px; background: #0F1E38;
          border-right: 1px solid rgba(255,255,255,0.07);
          display: flex; flex-direction: column; flex-shrink: 0;
          position: fixed; top: 0; left: 0; bottom: 0;
        }
        .adm-side-logo { margin: 12px; padding: 16px; background: rgba(255,255,255,0.06); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px); border: 1px solid rgba(255,255,255,0.12); border-radius: 4px; box-shadow: inset 0 1px 0 rgba(255,255,255,0.08); }
        .adm-side-label {
          font-size: 9px; font-weight: 700; letter-spacing: 0.2em;
          text-transform: uppercase; color: rgba(255,255,255,0.3);
          padding: 20px 20px 8px;
        }
        .adm-side-link {
          display: flex; align-items: center; gap: 10px;
          padding: 11px 20px; font-size: 13px; font-weight: 600;
          color: rgba(255,255,255,0.55); cursor: pointer;
          transition: color 0.2s, background 0.2s;
          text-decoration: none; border: none; background: none;
          font-family: inherit; width: 100%; text-align: left;
        }
        .adm-side-link:hover { color: #fff; background: rgba(255,255,255,0.04); }
        .adm-side-link.active { color: #36BCB0; background: rgba(54,188,176,0.08); }
        .adm-side-link svg { flex-shrink: 0; opacity: 0.7; }
        .adm-side-bottom {
          margin-top: auto; padding: 16px 20px;
          border-top: 1px solid rgba(255,255,255,0.07);
        }
        .adm-logout-btn {
          display: flex; align-items: center; gap: 8px;
          font-size: 12px; font-weight: 600; color: rgba(255,255,255,0.4);
          cursor: pointer; background: none; border: none; font-family: inherit;
          padding: 8px 0; transition: color 0.2s; width: 100%;
        }
        .adm-logout-btn:hover { color: #36BCB0; }
        .adm-main { margin-left: 220px; flex: 1; display: flex; flex-direction: column; }
        .adm-topbar {
          height: 60px; background: #0F1E38;
          border-bottom: 1px solid rgba(255,255,255,0.07);
          display: flex; align-items: center; justify-content: space-between;
          padding: 0 32px; position: sticky; top: 0; z-index: 100;
        }
        .adm-topbar-title { font-size: 16px; font-weight: 800; color: #fff; letter-spacing: -0.01em; }
        .adm-topbar-sub { font-size: 12px; color: rgba(255,255,255,0.35); margin-top: 1px; }
        .adm-content { padding: 32px; }
        .adm-toolbar {
          display: flex; align-items: center; justify-content: space-between;
          margin-bottom: 24px; flex-wrap: wrap; gap: 12px;
        }
        .adm-count { font-size: 13px; color: rgba(255,255,255,0.45); }
        .adm-count strong { color: #fff; }
        .adm-btn {
          display: inline-flex; align-items: center; gap: 7px;
          font-size: 12px; font-weight: 700; letter-spacing: 0.08em;
          text-transform: uppercase; padding: 10px 20px;
          border: none; cursor: pointer; font-family: inherit;
          transition: background 0.2s;
        }
        .adm-btn-coral { background: #36BCB0; color: #fff; }
        .adm-btn-coral:hover { background: #4ECFC4; }
        .adm-btn-outline {
          background: transparent; color: rgba(255,255,255,0.6);
          border: 1px solid rgba(255,255,255,0.15);
        }
        .adm-btn-outline:hover { border-color: rgba(54,188,176,0.5); color: #36BCB0; }
        .adm-btn-danger { background: rgba(239,68,68,0.12); color: #ef4444; border: 1px solid rgba(239,68,68,0.25); }
        .adm-btn-danger:hover { background: rgba(239,68,68,0.20); }
        .adm-btn-sm { padding: 6px 12px; font-size: 10px; }
        .adm-table-wrap { overflow-x: auto; }
        .adm-table { width: 100%; border-collapse: collapse; }
        .adm-table th {
          font-size: 10px; font-weight: 700; letter-spacing: 0.14em;
          text-transform: uppercase; color: rgba(255,255,255,0.35);
          padding: 10px 16px; border-bottom: 1px solid rgba(255,255,255,0.07);
          text-align: left; white-space: nowrap;
        }
        .adm-table td {
          padding: 14px 16px;
          border-bottom: 1px solid rgba(255,255,255,0.05);
          vertical-align: middle; font-size: 13px;
        }
        .adm-table tr:hover td { background: rgba(255,255,255,0.02); }
        .adm-table tr:last-child td { border-bottom: none; }
        .adm-actions { display: flex; gap: 6px; white-space: nowrap; }
        .adm-icon-btn {
          display: inline-flex; align-items: center; justify-content: center;
          width: 30px; height: 30px;
          background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.10);
          color: rgba(255,255,255,0.55); cursor: pointer; transition: all 0.2s;
        }
        .adm-icon-btn:hover { background: rgba(255,255,255,0.10); color: #fff; }
        .adm-icon-btn:disabled { opacity: 0.25; cursor: default; }
        .adm-modal-bg {
          position: fixed; inset: 0; background: rgba(0,0,0,0.75);
          display: flex; align-items: center; justify-content: center;
          z-index: 9999; padding: 20px;
        }
        .adm-modal {
          background: #0F1E38; border: 1px solid rgba(255,255,255,0.12);
          width: 100%; max-width: 580px; max-height: 90vh;
          overflow-y: auto; position: relative;
        }
        .adm-modal::before {
          content: ''; position: absolute; top: 0; left: 0; right: 0;
          height: 2px; background: linear-gradient(90deg, #36BCB0, #C9A84C);
        }
        .adm-modal-header {
          padding: 24px 28px 20px;
          border-bottom: 1px solid rgba(255,255,255,0.07);
          display: flex; align-items: center; justify-content: space-between;
        }
        .adm-modal-title { font-size: 17px; font-weight: 800; color: #fff; }
        .adm-modal-close {
          background: none; border: none; color: rgba(255,255,255,0.4);
          cursor: pointer; font-size: 20px; line-height: 1; padding: 4px;
          font-family: inherit; transition: color 0.2s;
        }
        .adm-modal-close:hover { color: #fff; }
        .adm-modal-body { padding: 24px 28px; }
        .adm-modal-footer {
          padding: 16px 28px 24px;
          display: flex; justify-content: flex-end; gap: 10px;
          border-top: 1px solid rgba(255,255,255,0.07);
        }
        .adm-form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
        .adm-form-full { grid-column: span 2; }
        .adm-form-field { display: flex; flex-direction: column; gap: 6px; }
        .adm-form-field label {
          font-size: 10px; font-weight: 700; letter-spacing: 0.14em;
          text-transform: uppercase; color: rgba(255,255,255,0.4);
        }
        .adm-form-field input,
        .adm-form-field select,
        .adm-form-field textarea {
          background: #152233; border: 1px solid rgba(255,255,255,0.10);
          color: #fff; font-size: 13px; padding: 10px 12px;
          outline: none; font-family: inherit; transition: border-color 0.2s; width: 100%;
        }
        .adm-form-field input:focus,
        .adm-form-field select:focus,
        .adm-form-field textarea:focus { border-color: #36BCB0; }
        .adm-form-field textarea { resize: vertical; min-height: 80px; }
        .adm-form-field select option { background: #152233; }
        .adm-toast {
          position: fixed; bottom: 32px; right: 32px;
          background: #152233; border: 1px solid rgba(54,188,176,0.3);
          color: #fff; font-size: 13px; font-weight: 600;
          padding: 14px 20px; z-index: 99999;
          display: flex; align-items: center; gap: 8px;
          box-shadow: 0 8px 32px rgba(0,0,0,0.5);
          animation: slide-in 0.25s ease;
        }
        @keyframes slide-in { from { transform: translateY(20px); opacity: 0; } }
        .adm-toast-dot { width: 8px; height: 8px; border-radius: 50%; background: #22c55e; flex-shrink: 0; }
        .logo-thumb {
          width: 40px; height: 40px; background: #fff;
          display: flex; align-items: center; justify-content: center;
          overflow: hidden;
        }
        .logo-thumb img { width: 100%; height: 100%; object-fit: contain; display: block; }
        .tier-badge {
          display: inline-flex; align-items: center;
          font-size: 9px; font-weight: 700; letter-spacing: 0.12em;
          text-transform: uppercase; padding: 3px 9px;
        }
        @media (max-width: 768px) {
          .adm-side { display: none; }
          .adm-main { margin-left: 0; }
          .adm-form-grid { grid-template-columns: 1fr; }
          .adm-form-full { grid-column: span 1; }
        }
      `}</style>

      <div className="adm-layout">

        {/* Sidebar */}
        <aside className="adm-side">
          <div className="adm-side-logo">
            <Logo width={90} />
          </div>
          <div className="adm-side-label">Content</div>
          <a href="/admin/agenda" className="adm-side-link">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
            </svg>
            Agenda
          </a>
          <a href="/admin/speakers" className="adm-side-link">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/>
            </svg>
            Speakers
          </a>
          <a href="/admin/sponsors" className="adm-side-link active">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/>
            </svg>
            Sponsors
          </a>
          <a href="/admin/blog" className="adm-side-link">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>
            </svg>
            Blog
          </a>
          <div className="adm-side-label" style={{ marginTop: 8 }}>Site</div>
          <a href="/" className="adm-side-link">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
            </svg>
            View Website
          </a>
          <div className="adm-side-bottom">
            <button className="adm-logout-btn" onClick={logout}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>
              </svg>
              Sign Out
            </button>
          </div>
        </aside>

        {/* Main */}
        <main className="adm-main">
          <div className="adm-topbar">
            <div>
              <div className="adm-topbar-title">Sponsors Manager</div>
              <div className="adm-topbar-sub">4 June 2026 · World CX Summit &amp; Awards</div>
            </div>
            <a href="/partners" target="_blank" style={{ fontSize: 12, color: "rgba(255,255,255,0.4)", textDecoration: "none", display: "flex", alignItems: "center", gap: 5 }}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
              View Public Page
            </a>
          </div>

          <div className="adm-content">
            <div className="adm-toolbar">
              <div className="adm-count">
                <strong>{sponsors.length}</strong> sponsors total
              </div>
              <button className="adm-btn adm-btn-coral" onClick={openNew}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
                Add Sponsor
              </button>
            </div>

            <div className="adm-table-wrap">
              <table className="adm-table">
                <thead>
                  <tr>
                    <th>Logo</th>
                    <th>Name</th>
                    <th>Tier / Row</th>
                    <th>Section Label</th>
                    <th>Description</th>
                    <th>Order within Row</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {sorted.map((s, idx) => {
                    const tc = TIER_COLORS[s.tier];
                    return (
                      <tr key={s.id}>
                        <td>
                          <div className="logo-thumb">
                            {s.logo
                              // eslint-disable-next-line @next/next/no-img-element
                              ? <img src={s.logo} alt={s.name} />
                              : <span style={{ fontSize: 10, color: "#ccc" }}>—</span>
                            }
                          </div>
                        </td>
                        <td style={{ fontWeight: 700, color: "#fff" }}>{s.name}</td>
                        <td>
                          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                            <span className="tier-badge" style={{ background: tc.bg, color: tc.color }}>
                              {tc.label}
                            </span>
                            <span style={{ fontSize: 10, color: "rgba(255,255,255,0.30)", letterSpacing: "0.05em" }}>
                              {tc.row}
                            </span>
                          </div>
                        </td>
                        <td style={{ color: "rgba(255,255,255,0.75)", fontSize: 12 }}>
                          {s.section_label || <span style={{ color: "rgba(255,255,255,0.25)" }}>—</span>}
                        </td>
                        <td style={{ color: "rgba(255,255,255,0.5)", maxWidth: 260 }}>
                          <span style={{ display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
                            {s.description}
                          </span>
                        </td>
                        <td>
                          <div style={{ display: "flex", gap: 4 }}>
                            <button className="adm-icon-btn" onClick={() => moveOrder(idx, -1)} disabled={idx === 0} title="Move up">
                              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M18 15l-6-6-6 6"/></svg>
                            </button>
                            <button className="adm-icon-btn" onClick={() => moveOrder(idx, 1)} disabled={idx === sorted.length - 1} title="Move down">
                              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M6 9l6 6 6-6"/></svg>
                            </button>
                          </div>
                        </td>
                        <td>
                          <div className="adm-actions">
                            <button className="adm-btn adm-btn-outline adm-btn-sm" onClick={() => openEdit(s)}>Edit</button>
                            <button className="adm-btn adm-btn-danger adm-btn-sm" onClick={() => setDeleting(s.id)}>Delete</button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                  {sorted.length === 0 && (
                    <tr>
                      <td colSpan={7} style={{ textAlign: "center", color: "rgba(255,255,255,0.25)", padding: "48px 0", fontSize: 13 }}>
                        No sponsors yet. Add your first sponsor.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>

      {/* Edit / Add Modal */}
      {editing && (
        <div className="adm-modal-bg" onClick={e => e.target === e.currentTarget && setEditing(null)}>
          <div className="adm-modal">
            <div className="adm-modal-header">
              <div className="adm-modal-title">{isNew ? "Add Sponsor" : "Edit Sponsor"}</div>
              <button className="adm-modal-close" onClick={() => setEditing(null)}>&#x2715;</button>
            </div>
            <div className="adm-modal-body">
              <div className="adm-form-grid">
                <div className="adm-form-field">
                  <label>Name</label>
                  <input value={editing.name} onChange={e => setEditing({...editing, name: e.target.value})} placeholder="Sponsor / partner name" />
                </div>
                <div className="adm-form-field">
                  <label>Row Position on Partners Page</label>
                  <select value={editing.tier} onChange={e => setEditing({...editing, tier: e.target.value as Sponsor["tier"]})}>
                    <option value="lead">Top Row — Lead / Title Sponsors</option>
                    <option value="strategic">Middle Row — Strategic / Gold Partners</option>
                    <option value="associate">Bottom Row — Associate / Silver Partners</option>
                    <option value="media">Media Row — Media &amp; Association Partners</option>
                  </select>
                </div>
                <div className="adm-form-field adm-form-full">
                  <label>Section Label — heading shown on partners page</label>
                  <input
                    value={editing.section_label}
                    onChange={e => setEditing({...editing, section_label: e.target.value})}
                    placeholder="e.g. Title Sponsor, Knowledge Partner, Gold Partner…"
                  />
                </div>
                <div className="adm-form-field adm-form-full">
                  <label>Logo URL</label>
                  <input value={editing.logo} onChange={e => setEditing({...editing, logo: e.target.value})} placeholder="https://..." />
                </div>
                <div className="adm-form-field adm-form-full">
                  <label>Website URL</label>
                  <input value={editing.website} onChange={e => setEditing({...editing, website: e.target.value})} placeholder="https://..." />
                </div>
                <div className="adm-form-field">
                  <label>Display Order</label>
                  <input type="number" value={editing.display_order} onChange={e => setEditing({...editing, display_order: Number(e.target.value)})} />
                </div>
                <div className="adm-form-field adm-form-full">
                  <label>Description</label>
                  <textarea value={editing.description} onChange={e => setEditing({...editing, description: e.target.value})} placeholder="Brief description..." rows={4} />
                </div>
              </div>
            </div>
            <div className="adm-modal-footer">
              <button className="adm-btn adm-btn-outline" onClick={() => setEditing(null)}>Cancel</button>
              <button className="adm-btn adm-btn-coral" onClick={handleSave} disabled={saving}>
                {saving ? "Saving..." : isNew ? "Add Sponsor" : "Save Changes"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirm Modal */}
      {deleting && (
        <div className="adm-modal-bg" onClick={e => e.target === e.currentTarget && setDeleting(null)}>
          <div className="adm-modal" style={{ maxWidth: 480 }}>
            <div className="adm-modal-header">
              <div className="adm-modal-title">Delete Sponsor</div>
              <button className="adm-modal-close" onClick={() => setDeleting(null)}>&#x2715;</button>
            </div>
            <div style={{ padding: "24px 28px" }}>
              <p style={{ fontSize: 13, color: "rgba(255,255,255,0.8)", marginBottom: 20 }}>
                Are you sure you want to delete this sponsor? This cannot be undone.
              </p>
              <div className="adm-actions">
                <button className="adm-btn adm-btn-outline" onClick={() => setDeleting(null)}>Cancel</button>
                <button className="adm-btn adm-btn-danger" onClick={() => handleDelete(deleting)}>Delete</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Toast */}
      {toast && (
        <div className="adm-toast">
          <div className="adm-toast-dot" />
          {toast}
        </div>
      )}
    </>
  );
}
