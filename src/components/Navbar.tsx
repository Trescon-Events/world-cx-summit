"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Logo from "@/components/Logo";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "/",         label: "Home"     },
    { href: "/attend",   label: "Attend"   },
    { href: "/agenda",   label: "Agenda"   },
    { href: "/speakers", label: "Speakers" },
    { href: "/partners", label: "Partners" },
    { href: "/blog",     label: "Blog"     },
  ];

  return (
    <>
      <style>{`
        .wcx-nav {
          position: fixed;
          top: 0; left: 0; right: 0;
          z-index: 1000;
          transition: background 0.35s, box-shadow 0.35s, border-color 0.35s;
          border-bottom: 1px solid transparent;
        }
        .wcx-nav.scrolled {
          background: rgba(10,22,40,0.96);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border-bottom-color: rgba(54,188,176,0.18);
          box-shadow: 0 1px 0 rgba(54,188,176,0.08), 0 8px 32px rgba(0,0,0,0.4);
        }

        .wcx-nav-inner {
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 40px;
          height: 72px;
          display: flex;
          align-items: center;
          gap: 0;
        }

        /* Logo */
        .wcx-nav-logo {
          flex-shrink: 0;
          display: flex;
          align-items: center;
          gap: 16px;
        }
        .wcx-nav-logo-divider {
          width: 1px; height: 32px;
          background: rgba(255,255,255,0.15);
          flex-shrink: 0;
        }
        .wcx-nav-logo-meta {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }
        .wcx-nav-logo-date {
          font-size: 13px;
          font-weight: 800;
          color: #fff;
          letter-spacing: 0.04em;
          line-height: 1;
        }
        .wcx-nav-logo-venue {
          font-size: 10px;
          font-weight: 500;
          color: rgba(255,255,255,0.45);
          letter-spacing: 0.10em;
          text-transform: uppercase;
          line-height: 1.4;
        }

        /* Links */
        .wcx-nav-links {
          display: flex;
          align-items: center;
          gap: 28px;
          list-style: none;
          margin: 0 auto;
          padding: 0;
        }
        .wcx-nav-links a {
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.10em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.70);
          transition: color 0.2s;
          position: relative;
          padding-bottom: 2px;
        }
        .wcx-nav-links a::after {
          content: '';
          position: absolute;
          bottom: -2px; left: 0; right: 0;
          height: 1.5px;
          background: var(--coral);
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.25s ease;
        }
        .wcx-nav-links a:hover { color: #fff; }
        .wcx-nav-links a:hover::after { transform: scaleX(1); }

        /* Awards pill button */
        .wcx-nav-awards-pill {
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: var(--gold);
          border: 1px solid rgba(201,168,76,0.45);
          padding: 6px 14px;
          display: inline-flex; align-items: center; gap: 6px;
          transition: background 0.2s, border-color 0.2s, color 0.2s;
          white-space: nowrap;
          text-decoration: none;
          margin-left: 8px;
        }
        .wcx-nav-awards-pill:hover {
          background: rgba(201,168,76,0.10);
          border-color: var(--gold);
          color: var(--gold);
        }
        .wcx-nav-awards-pill svg { flex-shrink: 0; }

        /* CTAs */
        .wcx-nav-ctas {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-left: auto;
          flex-shrink: 0;
        }
        .wcx-nav-register {
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.10em;
          text-transform: uppercase;
          color: #fff;
          background: var(--coral);
          padding: 9px 20px;
          border: none;
          border-radius: 10px;
          cursor: pointer;
          transition: background 0.2s, box-shadow 0.2s;
          white-space: nowrap;
        }
        .wcx-nav-register:hover {
          background: var(--coral-light);
          box-shadow: 0 4px 16px rgba(54,188,176,0.35);
        }
        .wcx-nav-enquire {
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.10em;
          text-transform: uppercase;
          color: #fff;
          background: transparent;
          padding: 8px 20px;
          border: 1.5px solid rgba(255,255,255,0.25);
          border-radius: 10px;
          cursor: pointer;
          transition: border-color 0.2s, color 0.2s;
          white-space: nowrap;
        }
        .wcx-nav-enquire:hover {
          border-color: var(--coral);
          color: var(--coral);
        }

        /* Hamburger */
        .wcx-hamburger {
          display: none;
          flex-direction: column;
          gap: 5px;
          cursor: pointer;
          padding: 4px;
          margin-left: auto;
          background: none;
          border: none;
          outline: none;
          user-select: none;
          -webkit-tap-highlight-color: transparent;
        }
        .wcx-hamburger span {
          width: 22px; height: 2px;
          background: #fff;
          border-radius: 2px;
          transition: all 0.25s;
          display: block;
        }
        .wcx-hamburger.open span:nth-child(1) { transform: translateY(7px) rotate(45deg); }
        .wcx-hamburger.open span:nth-child(2) { opacity: 0; }
        .wcx-hamburger.open span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }

        /* Mobile menu */
        .wcx-mobile-menu {
          display: none;
          position: fixed;
          top: 72px; left: 0; right: 0; bottom: 0;
          background: rgba(10,22,40,0.98);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          z-index: 999;
          flex-direction: column;
          padding: 32px 24px;
          gap: 0;
          overflow-y: auto;
        }
        .wcx-mobile-menu.open { display: flex; }

        .wcx-mobile-menu a {
          font-size: 18px;
          font-weight: 700;
          color: rgba(255,255,255,0.85);
          padding: 16px 0;
          border-bottom: 1px solid rgba(54,188,176,0.12);
          display: block;
          letter-spacing: 0.01em;
          transition: color 0.2s;
        }
        .wcx-mobile-menu a:hover { color: var(--coral); }
        .wcx-mobile-menu .wcx-mobile-awards {
          color: var(--gold) !important;
          display: inline-flex; align-items: center; gap: 8px;
        }
        .wcx-mobile-menu .wcx-mobile-awards:hover { color: #DBC06A !important; }

        .wcx-mobile-btns {
          margin-top: 32px;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .wcx-mobile-btns a {
          border: none !important;
          padding: 0 !important;
          font-size: 0 !important;
        }

        @media (max-width: 1024px) {
          .wcx-nav-links { display: none; }
          .wcx-nav-ctas { display: none; }
          .wcx-hamburger { display: flex; }
        }
        @media (max-width: 768px) {
          .wcx-nav-inner { padding: 0 20px; }
          .wcx-nav-logo-meta { display: none; }
          .wcx-nav-logo-divider { display: none; }
        }
      `}</style>

      <nav className={`wcx-nav${scrolled ? " scrolled" : ""}`}>
        <div className="wcx-nav-inner">

          <Link href="/" className="wcx-nav-logo" aria-label="World CX Summit & Awards">
            <Logo width={100} />
            <div className="wcx-nav-logo-divider" />
            <div className="wcx-nav-logo-meta">
              <div className="wcx-nav-logo-date">4 JUNE 2026</div>
              <div className="wcx-nav-logo-venue">Bengaluru, India</div>
            </div>
          </Link>

          <ul className="wcx-nav-links">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
          </ul>

          <Link href="/awards" className="wcx-nav-awards-pill">
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
            Awards
          </Link>

          <div className="wcx-nav-ctas">
            <Link href="/enquire" className="wcx-nav-enquire">Enquire</Link>
            <Link href="/register" className="wcx-nav-register">Register</Link>
          </div>

          <button
            className={`wcx-hamburger${menuOpen ? " open" : ""}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span /><span /><span />
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div className={`wcx-mobile-menu${menuOpen ? " open" : ""}`}>
        {links.map((l) => (
          <Link key={l.href} href={l.href} onClick={() => setMenuOpen(false)}>
            {l.label}
          </Link>
        ))}
        <Link href="/awards" className="wcx-mobile-awards" onClick={() => setMenuOpen(false)}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
          Awards
        </Link>
        <div className="wcx-mobile-btns">
          <Link href="/enquire" className="wcx-btn-outline" onClick={() => setMenuOpen(false)}>Enquire</Link>
          <Link href="/register" className="wcx-btn-primary" onClick={() => setMenuOpen(false)}>Register</Link>
        </div>
      </div>
    </>
  );
}
