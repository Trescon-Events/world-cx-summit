"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Logo from "@/components/Logo";

interface Session {
  id: string;
  time: string;
  endTime: string;
  type: string;
  title: string;
  desc: string;
  speaker: string;
  company: string;
  location: string;
}

const SESSION_TYPES = [
  { value: "keynote",      label: "Keynote"       },
  { value: "panel",        label: "Panel"         },
  { value: "fireside",     label: "Fireside Chat" },
  { value: "awards",       label: "Awards"        },
  { value: "ceremony",     label: "Opening"       },
  { value: "break",        label: "Break"         },
  { value: "registration", label: "Registration"  },
  { value: "networking",   label: "Networking"    },
];

const EMPTY: Omit<Session, "id"> = {
  time: "", endTime: "", type: "keynote",
  title: "", desc: "", speaker: "", company: "", location: "Main Stage",
};

export default function AdminAgenda() {
  const [sessions, setSessions]   = useState<Session[]>([]);
  const [editing, setEditing]     = useState<Session | null>(null);
  const [isNew, setIsNew]         = useState(false);
  const [saving, setSaving]       = useState(false);
  const [toast, setToast]         = useState("");
  const [deleting, setDeleting]   = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    fetch("/api/agenda")
      .then(r => { if (r.status === 401) { router.push("/admin"); return null; } return r.json(); })
      .then(d => d && setSessions(d));
  }, [router]);

  function showToast(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(""), 3000);
  }

  async function save(updated: Session[]) {
    setSaving(true);
    const res = await fetch("/api/agenda", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updated),
    });
    setSaving(false);
    if (res.status === 401) { router.push("/admin"); return; }
    setSessions(updated);
    showToast("Saved successfully");
  }

  function openNew() {
    setIsNew(true);
    setEditing({ id: String(Date.now()), ...EMPTY });
  }

  function openEdit(s: Session) {
    setIsNew(false);
    setEditing({ ...s });
  }

  function handleSaveSession() {
    if (!editing) return;
    const updated = isNew
      ? [...sessions, editing]
      : sessions.map(s => s.id === editing.id ? editing : s);
    setEditing(null);
    save(updated);
  }

  function handleDelete(id: string) {
    const updated = sessions.filter(s => s.id !== id);
    setDeleting(null);
    save(updated);
  }

  function moveUp(idx: number) {
    if (idx === 0) return;
    const updated = [...sessions];
    [updated[idx - 1], updated[idx]] = [updated[idx], updated[idx - 1]];
    save(updated);
  }

  function moveDown(idx: number) {
    if (idx === sessions.length - 1) return;
    const updated = [...sessions];
    [updated[idx], updated[idx + 1]] = [updated[idx + 1], updated[idx]];
    save(updated);
  }

  async function logout() {
    await fetch("/api/admin-auth", { method: "DELETE" });
    router.push("/admin");
  }

  return (
    <>
      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #0A1628; color: #fff; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; }

        .adm-layout { display: flex; min-height: 100vh; }

        /* Sidebar */
        .adm-side {
          width: 220px;
          background: #0F1E38;
          border-right: 1px solid rgba(255,255,255,0.07);
          display: flex;
          flex-direction: column;
          flex-shrink: 0;
          position: fixed;
          top: 0; left: 0; bottom: 0;
        }
        .adm-side-logo {
          margin: 12px;
          padding: 16px;
          background: rgba(255,255,255,0.06);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border: 1px solid rgba(255,255,255,0.12);
          border-radius: 4px;
          box-shadow: inset 0 1px 0 rgba(255,255,255,0.08);
        }
        .adm-side-label {
          font-size: 9px;
          font-weight: 700;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.3);
          padding: 20px 20px 8px;
        }
        .adm-side-link {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 11px 20px;
          font-size: 13px;
          font-weight: 600;
          color: rgba(255,255,255,0.55);
          cursor: pointer;
          transition: color 0.2s, background 0.2s;
          text-decoration: none;
          border: none;
          background: none;
          font-family: inherit;
          width: 100%;
          text-align: left;
        }
        .adm-side-link:hover { color: #fff; background: rgba(255,255,255,0.04); }
        .adm-side-link.active { color: var(--coral, #36BCB0); background: rgba(54,188,176,0.08); }
        .adm-side-link svg { flex-shrink: 0; opacity: 0.7; }
        .adm-side-bottom {
          margin-top: auto;
          padding: 16px 20px;
          border-top: 1px solid rgba(255,255,255,0.07);
        }
        .adm-logout-btn {
          display: flex; align-items: center; gap: 8px;
          font-size: 12px; font-weight: 600; color: rgba(255,255,255,0.4);
          cursor: pointer; background: none; border: none; font-family: inherit;
          padding: 8px 0; transition: color 0.2s; width: 100%;
        }
        .adm-logout-btn:hover { color: #36BCB0; }

        /* Main */
        .adm-main {
          margin-left: 220px;
          flex: 1;
          display: flex;
          flex-direction: column;
        }
        .adm-topbar {
          height: 60px;
          background: #0F1E38;
          border-bottom: 1px solid rgba(255,255,255,0.07);
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 32px;
          position: sticky; top: 0; z-index: 100;
        }
        .adm-topbar-title {
          font-size: 16px;
          font-weight: 800;
          color: #fff;
          letter-spacing: -0.01em;
        }
        .adm-topbar-sub {
          font-size: 12px;
          color: rgba(255,255,255,0.35);
          margin-top: 1px;
        }
        .adm-content { padding: 32px; }

        /* Toolbar */
        .adm-toolbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 24px;
          flex-wrap: wrap;
          gap: 12px;
        }
        .adm-count {
          font-size: 13px;
          color: rgba(255,255,255,0.45);
        }
        .adm-count strong { color: #fff; }

        .adm-btn {
          display: inline-flex; align-items: center; gap: 7px;
          font-size: 12px; font-weight: 700; letter-spacing: 0.08em;
          text-transform: uppercase; padding: 10px 20px;
          border: none; cursor: pointer; font-family: inherit;
          transition: background 0.2s, transform 0.2s;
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

        /* Session table */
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
          vertical-align: middle;
          font-size: 13px;
        }
        .adm-table tr:hover td { background: rgba(255,255,255,0.02); }
        .adm-table tr:last-child td { border-bottom: none; }

        .adm-type-badge {
          display: inline-flex; align-items: center; gap: 5px;
          font-size: 9px; font-weight: 700; letter-spacing: 0.12em;
          text-transform: uppercase; padding: 3px 9px;
          border-radius: 2px;
        }
        .adm-session-title-cell { font-weight: 700; color: #fff; max-width: 300px; }
        .adm-session-title-cell small { display: block; font-size: 11px; color: rgba(255,255,255,0.4); font-weight: 400; margin-top: 2px; }
        .adm-actions { display: flex; gap: 6px; white-space: nowrap; }
        .adm-icon-btn {
          display: inline-flex; align-items: center; justify-content: center;
          width: 30px; height: 30px;
          background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.10);
          color: rgba(255,255,255,0.55); cursor: pointer; transition: all 0.2s;
        }
        .adm-icon-btn:hover { background: rgba(255,255,255,0.10); color: #fff; }
        .adm-icon-btn:disabled { opacity: 0.25; cursor: default; }

        /* Modal */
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

        /* Form */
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
          outline: none; font-family: inherit; transition: border-color 0.2s;
          width: 100%;
        }
        .adm-form-field input:focus,
        .adm-form-field select:focus,
        .adm-form-field textarea:focus { border-color: #36BCB0; }
        .adm-form-field textarea { resize: vertical; min-height: 80px; }
        .adm-form-field select option { background: #152233; }

        /* Confirm delete */
        .adm-confirm-box {
          background: rgba(239,68,68,0.08); border: 1px solid rgba(239,68,68,0.25);
          padding: 20px 28px; margin: 0 28px 24px;
        }
        .adm-confirm-box p { font-size: 13px; color: rgba(255,255,255,0.8); margin-bottom: 14px; }

        /* Toast */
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
          <a href="/admin/agenda" className="adm-side-link active">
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
          <a href="/admin/sponsors" className="adm-side-link">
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
          <a href="/admin/testimonials" className="adm-side-link">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
            </svg>
            Testimonials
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
              <div className="adm-topbar-title">Agenda Manager</div>
              <div className="adm-topbar-sub">4 June 2026 · World CX Summit & Awards</div>
            </div>
            <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
              <a href="/agenda" target="_blank" style={{ fontSize: 12, color: "rgba(255,255,255,0.4)", textDecoration: "none", display: "flex", alignItems: "center", gap: 5 }}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                Live Preview
              </a>
            </div>
          </div>

          <div className="adm-content">
            <div className="adm-toolbar">
              <div className="adm-count">
                <strong>{sessions.length}</strong> sessions in agenda
              </div>
              <button className="adm-btn adm-btn-coral" onClick={openNew}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
                Add Session
              </button>
            </div>

            <div className="adm-table-wrap">
              <table className="adm-table">
                <thead>
                  <tr>
                    <th>Time</th>
                    <th>Type</th>
                    <th>Session</th>
                    <th>Speaker</th>
                    <th>Location</th>
                    <th>Order</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {sessions.map((s, idx) => {
                    const typeColors: Record<string, { bg: string; text: string }> = {
                      keynote:      { bg: "rgba(54,188,176,0.12)",  text: "#36BCB0" },
                      panel:        { bg: "rgba(201,168,76,0.12)", text: "#C9A84C" },
                      fireside:     { bg: "rgba(167,139,250,0.12)",text: "#a78bfa" },
                      awards:       { bg: "rgba(201,168,76,0.18)", text: "#C9A84C" },
                      ceremony:     { bg: "rgba(201,168,76,0.12)", text: "#C9A84C" },
                      break:        { bg: "rgba(255,255,255,0.05)",text: "rgba(255,255,255,0.4)" },
                      registration: { bg: "rgba(255,255,255,0.05)",text: "rgba(255,255,255,0.4)" },
                      networking:   { bg: "rgba(255,255,255,0.05)",text: "rgba(255,255,255,0.4)" },
                    };
                    const tc = typeColors[s.type] || typeColors.break;
                    return (
                      <tr key={s.id}>
                        <td style={{ color: "#fff", fontWeight: 700, fontSize: 13, whiteSpace: "nowrap" }}>
                          {s.time}<br />
                          <span style={{ fontSize: 11, color: "rgba(255,255,255,0.35)", fontWeight: 400 }}>{s.endTime}</span>
                        </td>
                        <td>
                          <span className="adm-type-badge" style={{ background: tc.bg, color: tc.text }}>
                            {SESSION_TYPES.find(t => t.value === s.type)?.label || s.type}
                          </span>
                        </td>
                        <td>
                          <div className="adm-session-title-cell">
                            {s.title}
                            {s.desc && <small>{s.desc.slice(0, 60)}{s.desc.length > 60 ? "…" : ""}</small>}
                          </div>
                        </td>
                        <td style={{ color: "rgba(255,255,255,0.55)", fontSize: 12 }}>
                          {s.speaker || "—"}
                          {s.company && <div style={{ fontSize: 11, color: "rgba(255,255,255,0.3)" }}>{s.company}</div>}
                        </td>
                        <td style={{ color: "rgba(255,255,255,0.45)", fontSize: 12 }}>{s.location || "—"}</td>
                        <td>
                          <div style={{ display: "flex", gap: 4 }}>
                            <button className="adm-icon-btn" onClick={() => moveUp(idx)} disabled={idx === 0} title="Move up">
                              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M18 15l-6-6-6 6"/></svg>
                            </button>
                            <button className="adm-icon-btn" onClick={() => moveDown(idx)} disabled={idx === sessions.length - 1} title="Move down">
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
                  {sessions.length === 0 && (
                    <tr>
                      <td colSpan={7} style={{ textAlign: "center", padding: "40px 16px", color: "rgba(255,255,255,0.3)", fontSize: 13 }}>
                        No sessions yet — click &quot;Add Session&quot; to get started.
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
        <div className="adm-modal-bg" onClick={() => setEditing(null)}>
          <div className="adm-modal" onClick={e => e.stopPropagation()}>
            <div className="adm-modal-header">
              <div className="adm-modal-title">{isNew ? "Add Session" : "Edit Session"}</div>
              <button className="adm-modal-close" onClick={() => setEditing(null)}>×</button>
            </div>
            <div className="adm-modal-body">
              <div className="adm-form-grid">
                <div className="adm-form-field">
                  <label>Start Time</label>
                  <input type="time" value={editing.time} onChange={e => setEditing({ ...editing, time: e.target.value })} />
                </div>
                <div className="adm-form-field">
                  <label>End Time</label>
                  <input type="time" value={editing.endTime} onChange={e => setEditing({ ...editing, endTime: e.target.value })} />
                </div>
                <div className="adm-form-field">
                  <label>Session Type</label>
                  <select value={editing.type} onChange={e => setEditing({ ...editing, type: e.target.value })}>
                    {SESSION_TYPES.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}
                  </select>
                </div>
                <div className="adm-form-field">
                  <label>Location</label>
                  <input type="text" value={editing.location} onChange={e => setEditing({ ...editing, location: e.target.value })} placeholder="Main Stage" />
                </div>
                <div className="adm-form-field adm-form-full">
                  <label>Session Title</label>
                  <input type="text" value={editing.title} onChange={e => setEditing({ ...editing, title: e.target.value })} placeholder="Enter session title" />
                </div>
                <div className="adm-form-field adm-form-full">
                  <label>Description</label>
                  <textarea value={editing.desc} onChange={e => setEditing({ ...editing, desc: e.target.value })} placeholder="Brief description of the session..." />
                </div>
                <div className="adm-form-field">
                  <label>Speaker Name</label>
                  <input type="text" value={editing.speaker} onChange={e => setEditing({ ...editing, speaker: e.target.value })} placeholder="Full name or TBA" />
                </div>
                <div className="adm-form-field">
                  <label>Company / Title</label>
                  <input type="text" value={editing.company} onChange={e => setEditing({ ...editing, company: e.target.value })} placeholder="Company name" />
                </div>
              </div>
            </div>
            <div className="adm-modal-footer">
              <button className="adm-btn adm-btn-outline" onClick={() => setEditing(null)}>Cancel</button>
              <button className="adm-btn adm-btn-coral" onClick={handleSaveSession} disabled={saving}>
                {saving ? "Saving..." : isNew ? "Add Session" : "Save Changes"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete confirm */}
      {deleting && (
        <div className="adm-modal-bg" onClick={() => setDeleting(null)}>
          <div className="adm-modal" style={{ maxWidth: 420 }} onClick={e => e.stopPropagation()}>
            <div className="adm-modal-header">
              <div className="adm-modal-title">Delete Session</div>
              <button className="adm-modal-close" onClick={() => setDeleting(null)}>×</button>
            </div>
            <div className="adm-confirm-box">
              <p>Are you sure you want to delete <strong>&quot;{sessions.find(s => s.id === deleting)?.title}&quot;</strong>? This cannot be undone.</p>
              <div style={{ display: "flex", gap: 10 }}>
                <button className="adm-btn adm-btn-outline" onClick={() => setDeleting(null)}>Cancel</button>
                <button className="adm-btn adm-btn-danger" onClick={() => handleDelete(deleting)}>Delete Session</button>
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
