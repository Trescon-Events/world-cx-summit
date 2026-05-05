"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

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

const typeConfig: Record<string, { label: string; dot: string; badge: string; badgeText: string }> = {
  keynote:      { label: "Keynote",       dot: "#36BCB0", badge: "rgba(54,188,176,0.12)",  badgeText: "#36BCB0"  },
  panel:        { label: "Panel",         dot: "#C9A84C", badge: "rgba(201,168,76,0.12)", badgeText: "#C9A84C"  },
  fireside:     { label: "Fireside Chat", dot: "#a78bfa", badge: "rgba(167,139,250,0.12)",badgeText: "#a78bfa"  },
  break:        { label: "Break",         dot: "rgba(255,255,255,0.3)", badge: "rgba(255,255,255,0.05)", badgeText: "rgba(255,255,255,0.45)" },
  registration: { label: "Registration",  dot: "rgba(255,255,255,0.3)", badge: "rgba(255,255,255,0.05)", badgeText: "rgba(255,255,255,0.45)" },
  networking:   { label: "Networking",    dot: "rgba(255,255,255,0.3)", badge: "rgba(255,255,255,0.05)", badgeText: "rgba(255,255,255,0.45)" },
  ceremony:     { label: "Opening",       dot: "#C9A84C", badge: "rgba(201,168,76,0.12)", badgeText: "#C9A84C"  },
  awards:       { label: "Awards",        dot: "#C9A84C", badge: "rgba(201,168,76,0.18)", badgeText: "#C9A84C"  },
};

export default function AgendaPage() {
  const [sessions, setSessions] = useState<Session[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/agenda")
      .then(r => r.json())
      .then(d => { setSessions(d); setLoading(false); });
  }, []);

  return (
    <>
      <style>{`
        .ag-page {
          background: var(--bg-primary);
          min-height: 100vh;
          padding-top: 72px;
        }

        /* Hero banner */
        .ag-hero {
          background: var(--bg-surface);
          padding: 72px 40px 64px;
          position: relative;
          overflow: hidden;
          border-bottom: 1px solid rgba(54,188,176,0.12);
        }
        .ag-hero::before {
          content: '';
          position: absolute;
          inset: 0;
          background:
            radial-gradient(ellipse 60% 80% at 0% 50%, rgba(54,188,176,0.08) 0%, transparent 70%),
            radial-gradient(ellipse 40% 60% at 100% 30%, rgba(201,168,76,0.05) 0%, transparent 70%);
          pointer-events: none;
        }
        .ag-hero-inner {
          max-width: 1200px;
          margin: 0 auto;
          position: relative;
          z-index: 2;
        }
        .ag-overline {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: var(--coral);
          margin-bottom: 16px;
        }
        .ag-overline::before {
          content: '';
          width: 24px; height: 1.5px;
          background: var(--coral);
          flex-shrink: 0;
        }
        .ag-h1 {
          font-size: clamp(28px, 4vw, 52px);
          font-weight: 900;
          letter-spacing: -0.03em;
          color: #fff;
          line-height: 1.1;
          margin-bottom: 16px;
        }
        .ag-h1 span { color: var(--coral); }
        .ag-sub {
          font-size: 15px;
          color: var(--text-body);
          max-width: 560px;
          line-height: 1.7;
          margin-bottom: 28px;
        }
        .ag-meta-row {
          display: flex;
          gap: 24px;
          flex-wrap: wrap;
        }
        .ag-meta-item {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 13px;
          font-weight: 600;
          color: rgba(255,255,255,0.70);
        }
        .ag-meta-item svg { color: var(--coral); }

        /* Legend */
        .ag-legend {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          margin-bottom: 40px;
        }
        .ag-legend-item {
          display: flex;
          align-items: center;
          gap: 7px;
          font-size: 11px;
          font-weight: 600;
          color: rgba(255,255,255,0.55);
          letter-spacing: 0.04em;
        }
        .ag-legend-dot {
          width: 8px; height: 8px;
          border-radius: 50%;
          flex-shrink: 0;
        }

        /* Main content */
        .ag-body {
          max-width: 1200px;
          margin: 0 auto;
          padding: 56px 40px 100px;
          display: grid;
          grid-template-columns: 1fr 3fr;
          gap: 48px;
          align-items: start;
        }

        /* Sidebar */
        .ag-sidebar {
          position: sticky;
          top: 96px;
        }
        .ag-sidebar-card {
          background: var(--bg-surface);
          border: 1px solid var(--border);
          border-radius: 16px;
          padding: 28px 24px;
          margin-bottom: 16px;
          transition: border-color 0.3s, box-shadow 0.3s;
        }
        .ag-sidebar-card:hover {
          border-color: rgba(54,188,176,0.35);
          box-shadow: 0 0 0 1px rgba(54,188,176,0.12), 0 0 28px rgba(54,188,176,0.20), 0 0 56px rgba(54,188,176,0.10);
        }
        .ag-sidebar-title {
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: var(--text-muted);
          margin-bottom: 16px;
        }
        .ag-sidebar-date {
          font-size: 22px;
          font-weight: 900;
          color: var(--gold);
          letter-spacing: -0.02em;
          line-height: 1.2;
          margin-bottom: 6px;
        }
        .ag-sidebar-venue {
          font-size: 13px;
          color: var(--text-body);
          line-height: 1.5;
        }
        .ag-sidebar-note {
          font-size: 11px;
          color: var(--text-muted);
          line-height: 1.6;
          font-style: italic;
        }

        /* Timeline */
        .ag-timeline {
          position: relative;
        }

        /* Vertical line container */
        .ag-line {
          position: absolute;
          left: 0; top: 0; bottom: 0;
          width: 2px;
          background: rgba(255,255,255,0.06);
          overflow: hidden;
        }

        /* Travelling sparkle */
        .ag-line-light {
          position: absolute;
          left: 0; right: 0;
          height: 120px;
          top: -120px;
          background: linear-gradient(
            to bottom,
            transparent,
            rgba(54,188,176,0.6),
            #C9A84C,
            rgba(255,255,255,0.9),
            #C9A84C,
            rgba(54,188,176,0.6),
            transparent
          );
          animation: ag-travel 9s linear infinite;
        }

        @keyframes ag-travel {
          0%   { top: -120px; }
          100% { top: 100%; }
        }

        /* Session card */
        .ag-session {
          display: grid;
          grid-template-columns: 80px 1fr;
          gap: 24px;
          padding: 0 0 32px 28px;
          position: relative;
        }
        .ag-session::before {
          content: '';
          position: absolute;
          left: -5px;
          top: 6px;
          width: 12px; height: 12px;
          border-radius: 50%;
          border: 2px solid var(--bg-primary);
          background: var(--coral);
          flex-shrink: 0;
        }
        .ag-session.break-type::before,
        .ag-session.registration-type::before,
        .ag-session.networking-type::before {
          background: rgba(255,255,255,0.25);
        }
        .ag-session.awards-type::before,
        .ag-session.ceremony-type::before {
          background: var(--gold);
        }
        .ag-session-time {
          padding-top: 4px;
        }
        .ag-session-time-start {
          font-size: 13px;
          font-weight: 800;
          color: #fff;
          line-height: 1;
          margin-bottom: 3px;
        }
        .ag-session-time-end {
          font-size: 11px;
          color: var(--text-muted);
        }
        .ag-session-card {
          background: var(--bg-surface);
          border: 1px solid var(--border);
          border-radius: 14px;
          padding: 22px 24px;
          transition: border-color 0.3s, transform 0.3s, box-shadow 0.3s;
        }
        .ag-session.break-type .ag-session-card,
        .ag-session.registration-type .ag-session-card,
        .ag-session.networking-type .ag-session-card {
          background: transparent;
          border-color: rgba(255,255,255,0.05);
        }
        .ag-session-card:hover {
          border-color: rgba(54,188,176,0.35);
          transform: translateX(4px);
          box-shadow: 0 0 0 1px rgba(54,188,176,0.12), 0 0 24px rgba(54,188,176,0.18), 0 0 48px rgba(54,188,176,0.08);
        }
        .ag-session.awards-type .ag-session-card:hover,
        .ag-session.ceremony-type .ag-session-card:hover {
          border-color: rgba(201,168,76,0.35);
          box-shadow: 0 0 0 1px rgba(201,168,76,0.12), 0 0 24px rgba(201,168,76,0.18), 0 0 48px rgba(201,168,76,0.08);
        }
        .ag-session-head {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          margin-bottom: 10px;
          flex-wrap: wrap;
        }
        .ag-session-badge {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          font-size: 9px;
          font-weight: 700;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          padding: 4px 10px;
          border-radius: 6px;
          flex-shrink: 0;
        }
        .ag-session-title {
          font-size: 15px;
          font-weight: 800;
          color: #fff;
          line-height: 1.4;
          margin-bottom: 8px;
          letter-spacing: -0.01em;
        }
        .ag-session-desc {
          font-size: 13px;
          color: var(--text-body);
          line-height: 1.7;
          margin-bottom: 12px;
        }
        .ag-session-meta {
          display: flex;
          gap: 16px;
          flex-wrap: wrap;
        }
        .ag-session-meta-item {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 11px;
          color: var(--text-muted);
          font-weight: 600;
          letter-spacing: 0.04em;
        }
        .ag-session-meta-item svg { flex-shrink: 0; }

        /* Upcoming banner */
        .ag-upcoming {
          background: rgba(201,168,76,0.06);
          border: 1px solid rgba(201,168,76,0.15);
          border-radius: 14px;
          padding: 20px 24px;
          text-align: center;
          margin-top: 16px;
        }
        .ag-upcoming p {
          font-size: 13px;
          color: var(--gold);
          font-weight: 600;
        }

        @media (max-width: 900px) {
          .ag-body { grid-template-columns: 1fr; gap: 32px; }
          .ag-sidebar { position: static; }
          .ag-hero { padding: 56px 24px 48px; }
          .ag-body { padding: 40px 24px 72px; }
        }
        @media (max-width: 600px) {
          .ag-session { grid-template-columns: 64px 1fr; gap: 14px; padding-left: 20px; }
          .ag-session-card { padding: 16px; }
        }
      `}</style>

      <div className="ag-page">

        {/* Hero */}
        <div className="ag-hero">
          <div className="ag-hero-inner">
            <div className="ag-overline">Event Programme</div>
            <h1 className="ag-h1">Summit <span>Agenda</span></h1>
            <p className="ag-sub">
              One full day of keynotes, panels, fireside chats, product showcases and the World CX Awards ceremony — curated for senior CX leaders.
            </p>
            <div className="ag-meta-row">
              <div className="ag-meta-item">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
                </svg>
                4 June 2026
              </div>
              <div className="ag-meta-item">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/><circle cx="12" cy="9" r="2.5"/>
                </svg>
                Bengaluru, India
              </div>
              <div className="ag-meta-item">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
                </svg>
                08:00 – 21:00 IST
              </div>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="ag-body">

          {/* Sidebar */}
          <aside className="ag-sidebar">
            <div className="ag-sidebar-card">
              <div className="ag-sidebar-title">Date & Venue</div>
              <div className="ag-sidebar-date">4 June 2026</div>
              <div className="ag-sidebar-venue">Bengaluru, India<br />Venue TBA</div>
            </div>
            <div className="ag-sidebar-card">
              <div className="ag-sidebar-title">Format</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {[
                  { type: "keynote",  label: "Keynote" },
                  { type: "panel",    label: "Panel Discussion" },
                  { type: "fireside", label: "Fireside Chat" },
                  { type: "awards",   label: "Awards Ceremony" },
                  { type: "break",    label: "Break / Networking" },
                ].map(({ type, label }) => {
                  const cfg = typeConfig[type];
                  return (
                    <div key={type} className="ag-legend-item">
                      <div className="ag-legend-dot" style={{ background: cfg.dot }} />
                      {label}
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="ag-sidebar-card">
              <div className="ag-sidebar-note">
                Agenda is subject to change. Speaker announcements will be made on a rolling basis. Check back regularly.
              </div>
            </div>
            <div style={{ marginTop: 16 }}>
              <a href="https://konfhub.com/checkout/world-cx-summit-awards?ticketId=93844%7C1%3B&selectedCode=MKTWEBSITE" target="_blank" rel="noopener noreferrer" className="wcx-btn-primary" style={{ width: "100%", justifyContent: "center" }}>
                Get Your Pass
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </a>
            </div>
          </aside>

          {/* Timeline */}
          <div>
            {loading ? (
              <div style={{ color: "var(--text-muted)", fontSize: 14, padding: "40px 0" }}>Loading agenda...</div>
            ) : (
              <div className="ag-timeline">
                <div className="ag-line"><div className="ag-line-light" /></div>
                {sessions.map((s) => {
                  const cfg = typeConfig[s.type] || typeConfig.break;
                  const isLight = ["break", "registration", "networking"].includes(s.type);
                  return (
                    <div
                      key={s.id}
                      className={`ag-session ${s.type}-type`}
                    >
                      <div className="ag-session-time">
                        <div className="ag-session-time-start">{s.time}</div>
                        <div className="ag-session-time-end">{s.endTime}</div>
                      </div>
                      <div className="ag-session-card">
                        <div className="ag-session-head">
                          <span
                            className="ag-session-badge"
                            style={{ background: cfg.badge, color: cfg.badgeText, border: `1px solid ${cfg.badgeText}22` }}
                          >
                            <span style={{ width: 5, height: 5, borderRadius: "50%", background: cfg.dot, display: "inline-block", flexShrink: 0 }} />
                            {cfg.label}
                          </span>
                        </div>
                        <div className="ag-session-title">{s.title}</div>
                        {s.desc && <div className="ag-session-desc">{s.desc}</div>}
                        <div className="ag-session-meta">
                          {s.speaker && (
                            <div className="ag-session-meta-item">
                              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                                <circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/>
                              </svg>
                              {s.speaker}{s.company ? ` — ${s.company}` : ""}
                            </div>
                          )}
                          {s.location && (
                            <div className="ag-session-meta-item">
                              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/><circle cx="12" cy="9" r="2"/>
                              </svg>
                              {s.location}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            <div className="ag-upcoming">
              <p>More sessions and confirmed speakers will be announced soon. Register now to secure your place.</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
