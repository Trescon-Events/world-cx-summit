"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Logo from "@/components/Logo";

export default function AdminLogin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const res = await fetch("/api/admin-auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });
    setLoading(false);
    if (res.ok) {
      router.push("/admin/agenda");
    } else {
      setError("Incorrect password. Please try again.");
    }
  }

  return (
    <>
      <style>{`
        .adm-login-page {
          min-height: 100vh;
          background: var(--bg-primary);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 40px 24px;
          position: relative;
          overflow: hidden;
        }
        .adm-login-orb {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          pointer-events: none;
        }
        .adm-login-orb-1 {
          width: 500px; height: 500px;
          top: -150px; left: -150px;
          background: radial-gradient(circle, rgba(54,188,176,0.12) 0%, transparent 70%);
        }
        .adm-login-orb-2 {
          width: 400px; height: 400px;
          bottom: -100px; right: -100px;
          background: radial-gradient(circle, rgba(201,168,76,0.08) 0%, transparent 70%);
        }
        .adm-login-box {
          background: var(--bg-surface);
          border: 1px solid var(--border);
          padding: 48px 40px;
          width: 100%;
          max-width: 420px;
          position: relative;
          z-index: 2;
        }
        .adm-login-box::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 2px;
          background: linear-gradient(90deg, var(--coral), var(--gold));
        }
        .adm-login-logo {
          display: flex;
          justify-content: center;
          margin-bottom: 32px;
        }
        .adm-login-label {
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: var(--text-muted);
          text-align: center;
          margin-bottom: 8px;
        }
        .adm-login-title {
          font-size: 22px;
          font-weight: 900;
          color: #fff;
          text-align: center;
          margin-bottom: 32px;
          letter-spacing: -0.02em;
        }
        .adm-login-title span { color: var(--coral); }
        .adm-field {
          margin-bottom: 20px;
        }
        .adm-field label {
          display: block;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: var(--text-muted);
          margin-bottom: 8px;
        }
        .adm-field input {
          width: 100%;
          background: var(--bg-card);
          border: 1px solid var(--border);
          color: #fff;
          font-size: 14px;
          padding: 12px 16px;
          outline: none;
          font-family: inherit;
          transition: border-color 0.2s;
        }
        .adm-field input:focus { border-color: var(--coral); }
        .adm-error {
          font-size: 12px;
          color: var(--coral);
          margin-bottom: 16px;
          padding: 10px 14px;
          background: rgba(54,188,176,0.08);
          border: 1px solid rgba(54,188,176,0.2);
        }
        .adm-login-btn {
          width: 100%;
          background: var(--coral);
          color: #fff;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          padding: 14px;
          border: none;
          cursor: pointer;
          font-family: inherit;
          transition: background 0.2s;
        }
        .adm-login-btn:hover { background: var(--coral-light); }
        .adm-login-btn:disabled { opacity: 0.6; cursor: not-allowed; }
        .adm-login-back {
          text-align: center;
          margin-top: 20px;
          font-size: 12px;
          color: var(--text-muted);
        }
        .adm-login-back a {
          color: var(--coral);
          font-weight: 600;
        }
      `}</style>

      <div className="adm-login-page">
        <div className="adm-login-orb adm-login-orb-1" />
        <div className="adm-login-orb adm-login-orb-2" />
        <div className="adm-login-box">
          <div className="adm-login-logo">
            <Logo width={120} />
          </div>
          <div className="adm-login-label">Staff Portal</div>
          <div className="adm-login-title">Admin <span>Dashboard</span></div>
          <form onSubmit={handleLogin}>
            <div className="adm-field">
              <label>Username</label>
              <input
                type="text"
                value={username}
                onChange={e => setUsername(e.target.value)}
                placeholder="Enter username"
                required
                autoFocus
                autoComplete="username"
              />
            </div>
            <div className="adm-field">
              <label>Password</label>
              <input
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="Enter password"
                required
                autoComplete="current-password"
              />
            </div>
            {error && <div className="adm-error">{error}</div>}
            <button className="adm-login-btn" type="submit" disabled={loading}>
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>
          <div className="adm-login-back">
            <a href="/">Back to website</a>
          </div>
        </div>
      </div>
    </>
  );
}
