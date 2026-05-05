"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

const BASE = "/speakers/";

interface DynamicSpeaker {
  id: string;
  name: string;
  title: string;
  company: string;
  photo: string;
  bio: string;
  edition: "2026" | "2025";
  display_order: number;
  created_at: string;
}

const LEGACY_SPEAKERS = [
  { name: "Gurpreet Jolly",      title: "Head - CX Operations & Service Delivery",              company: "AJIO",                  img: `${BASE}Gurpreet.png`              },
  { name: "Deepak Maloo",        title: "AVP, Customer Experience & Restaurant Experience",      company: "Swiggy",                img: `${BASE}Deepak.png`                },
  { name: "Priya Chakravarthy",  title: "Vice President - Experience",                           company: "BluSmart",               img: `${BASE}Priya.png`                 },
  { name: "Nikhil Godbole",      title: "Group Head of Customer Service",                        company: "Jupiter Money",          img: `${BASE}Nikhil.png`                },
  { name: "Rahul Poddar",        title: "Country Head - Martech",                                company: "Narayana Health",        img: `${BASE}Rahul.png`                 },
  { name: "Rahul Garg",          title: "Head - Customer Experience",                            company: "Tata Play",              img: `${BASE}Rahul-Garg.png`            },
  { name: "Deepak Nayak",        title: "Sr Vice President - Customer Experience",               company: "Gameskraft",             img: `${BASE}Deepak-Nayak.png`          },
  { name: "Satish Patil",        title: "Director - CX",                                         company: "Samsung Research India", img: `${BASE}Satish-Patil.png`          },
  { name: "Vindhya Shanmugam",   title: "Head - Customer Experience",                            company: "Myntra",                 img: `${BASE}Vindhya.png`               },
  { name: "Pinkustar Borah",     title: "Head - Customer Experience",                            company: "Hindustan Unilever",     img: `${BASE}Pinkustar.png`             },
  { name: "Kalyani Seshadri",    title: "Head - CX & Loyalty",                                   company: "Titan / Tanishq",        img: `${BASE}Kalyani.png`               },
  { name: "Satish Bettadapur",   title: "Director - Customer Experience",                        company: "HP",                     img: `${BASE}Satish.png`                },
  { name: "Lakshman Velayutham", title: "Head - Customer Service",                               company: "Ujjivan Small Finance Bank", img: `${BASE}Lakshman.png`          },
  { name: "Sirishkar B",         title: "Vice President - CX Solutions",                         company: "Tata Communications",    img: `${BASE}Sirishkar.png`             },
  { name: "Ankit Goenka",        title: "Chief Customer Officer",                                company: "Bajaj Allianz",          img: `${BASE}Ankit.png`                 },
  { name: "Komal Prasad B",      title: "Head - Customer Experience & CRM",                      company: "Prestige Group",         img: `${BASE}Komal.png`                 },
  { name: "Tanuj Diwan",         title: "Co-Founder",                                            company: "SurveySensum",           img: `${BASE}Tanuj.png`                 },
  { name: "Ramanathan RV",       title: "Head - Customer Success & CX",                          company: "Hyperface",              img: `${BASE}Ramanathan.png`            },
  { name: "Rakhi Rana",          title: "Head - Customer Experience",                            company: "Drools",                 img: `${BASE}Rakhi.png`                 },
  { name: "Kedar Ravangave",     title: "Head - Customer Experience",                            company: "Amazon India",           img: `${BASE}Kedar.png`                 },
  { name: "Rajnish Sharma",      title: "Chief Executive Officer",                               company: "ICCS",                   img: `${BASE}Rajnish.png`               },
  { name: "Anand Viswanathan",   title: "Vice President - CX Solutions",                         company: "Tata Communications",    img: `${BASE}Anand.png`                 },
  { name: "Aravindan S",         title: "Director - Customer Experience",                        company: "Tata Communications",    img: `${BASE}Aravindan.png`             },
];

export default function SpeakersPage() {
  const [confirmedSpeakers, setConfirmedSpeakers] = useState<DynamicSpeaker[]>([]);

  useEffect(() => {
    fetch("/api/speakers")
      .then(r => r.ok ? r.json() : [])
      .then(data => setConfirmedSpeakers(
        data
          .filter((s: DynamicSpeaker) => s.edition === "2026")
          .sort((a: DynamicSpeaker, b: DynamicSpeaker) => a.display_order - b.display_order)
      ));
  }, []);

  return (
    <>
      <style>{`
        .spk-page {
          background: var(--bg-primary);
          min-height: 100vh;
          padding-top: 72px;
        }

        /* Hero */
        .spk-hero {
          background: var(--bg-surface);
          padding: 72px 40px 64px;
          position: relative;
          overflow: hidden;
          border-bottom: 1px solid rgba(201,168,76,0.12);
        }
        .spk-hero::before {
          content: '';
          position: absolute; inset: 0;
          background: radial-gradient(ellipse 50% 70% at 100% 50%, rgba(201,168,76,0.06) 0%, transparent 70%);
          pointer-events: none;
        }
        .spk-hero-inner {
          max-width: 1200px;
          margin: 0 auto;
          position: relative; z-index: 2;
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 32px;
          flex-wrap: wrap;
        }
        .spk-overline {
          display: inline-flex; align-items: center; gap: 10px;
          font-size: 10px; font-weight: 700; letter-spacing: 0.22em;
          text-transform: uppercase; color: var(--gold); margin-bottom: 14px;
        }
        .spk-overline::before {
          content: ''; width: 24px; height: 1.5px;
          background: var(--gold); flex-shrink: 0;
        }
        .spk-h1 {
          font-size: clamp(28px, 4vw, 52px);
          font-weight: 900; letter-spacing: -0.03em;
          color: #fff; line-height: 1.1; margin-bottom: 14px;
        }
        .spk-h1 span { color: var(--gold); }
        .spk-sub {
          font-size: 15px; color: var(--text-body);
          max-width: 540px; line-height: 1.7;
        }
        .spk-badge {
          display: inline-flex; align-items: center; gap: 8px;
          font-size: 11px; font-weight: 700; letter-spacing: 0.08em;
          text-transform: uppercase; color: var(--gold);
          background: rgba(201,168,76,0.10); border: 1px solid rgba(201,168,76,0.25);
          padding: 10px 18px; margin-top: 20px;
        }
        .spk-badge-dot {
          width: 6px; height: 6px; border-radius: 50%;
          background: var(--gold); box-shadow: 0 0 8px var(--gold);
          animation: spk-pulse 2s ease-in-out infinite;
        }
        @keyframes spk-pulse {
          0%,100% { opacity:1; transform:scale(1); }
          50%      { opacity:0.4; transform:scale(0.65); }
        }

        /* Body */
        .spk-body {
          max-width: 1200px;
          margin: 0 auto;
          padding: 64px 40px 100px;
        }

        /* 2026 Confirmed section */
        .spk-2026-section {
          margin-bottom: 64px;
        }
        .spk-2026-heading {
          display: flex; align-items: center; gap: 16px;
          margin-bottom: 32px;
        }
        .spk-2026-label {
          display: inline-flex; align-items: center; gap: 8px;
          font-size: 10px; font-weight: 700; letter-spacing: 0.2em;
          text-transform: uppercase; color: #36BCB0;
          border-left: 3px solid #36BCB0; padding-left: 12px;
        }
        .spk-2026-line {
          flex: 1; height: 1px;
          background: linear-gradient(90deg, rgba(54,188,176,0.3), transparent);
        }

        /* Section heading */
        .spk-section-head {
          display: flex; align-items: center; gap: 16px;
          margin-bottom: 32px;
        }
        .spk-section-label {
          font-size: 10px; font-weight: 700; letter-spacing: 0.2em;
          text-transform: uppercase; color: var(--text-muted);
        }
        .spk-section-line {
          flex: 1; height: 1px;
          background: linear-gradient(90deg, var(--border), transparent);
        }

        /* Grid */
        .spk-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 16px;
          margin-bottom: 64px;
        }

        /* Card */
        .spk-card {
          position: relative; overflow: hidden;
          background: var(--bg-surface);
          border: 1px solid var(--border);
          transition: border-color 0.3s, transform 0.3s, box-shadow 0.3s;
        }
        .spk-card:hover {
          border-color: rgba(201,168,76,0.30);
          transform: translateY(-4px);
          box-shadow: 0 16px 48px rgba(0,0,0,0.4), 0 0 0 1px rgba(201,168,76,0.10);
        }
        .spk-img-wrap {
          aspect-ratio: 3/4; overflow: hidden; position: relative;
        }
        .spk-img-wrap::after {
          content: '';
          position: absolute;
          inset: 0;
          box-shadow: inset 0 0 32px rgba(54,188,176,0.22),
                      inset 0 0 8px  rgba(54,188,176,0.10);
          pointer-events: none;
          z-index: 3;
        }
        .spk-img {
          width: 100%; height: 100%;
          object-fit: cover; object-position: center top;
          transition: transform 0.5s ease; display: block;
        }
        .spk-card:hover .spk-img { transform: scale(1.05); }
        .spk-img-tint { display: none; }
        .spk-img-overlay {
          position: absolute; inset: 0;
          background: linear-gradient(to bottom, transparent 50%, rgba(10,22,40,0.7) 80%, rgba(10,22,40,0.95) 100%);
          z-index: 2;
        }
        .spk-company-pill { z-index: 3; }
        .spk-fallback {
          width: 100%; height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, #0F1E38 0%, #152233 100%);
        }
        .spk-fallback-initials {
          font-size: 48px;
          font-weight: 900;
          letter-spacing: -0.03em;
          color: rgba(201,168,76,0.35);
          user-select: none;
        }
        .spk-company-pill {
          position: absolute; bottom: 14px; left: 14px;
          font-size: 10px; font-weight: 700; letter-spacing: 0.10em;
          text-transform: uppercase; color: var(--gold);
          background: rgba(10,22,40,0.80); backdrop-filter: blur(8px);
          border: 1px solid rgba(201,168,76,0.25); padding: 5px 12px;
          z-index: 3;
        }
        .spk-year-badge {
          position: absolute; top: 12px; right: 12px;
          font-size: 9px; font-weight: 700; letter-spacing: 0.14em;
          text-transform: uppercase; color: #C9A84C;
          background: rgba(201,168,76,0.15);
          border: 1px solid rgba(201,168,76,0.30);
          padding: 3px 8px; z-index: 4;
        }
        .spk-bar {
          height: 2px;
          background: linear-gradient(90deg, var(--coral), var(--gold));
          transform: scaleX(0); transform-origin: left;
          transition: transform 0.35s ease;
        }
        .spk-card:hover .spk-bar { transform: scaleX(1); }
        .spk-info { padding: 18px 20px 20px; }
        .spk-name {
          font-size: 15px; font-weight: 800; color: #fff;
          letter-spacing: -0.01em; line-height: 1.3; margin-bottom: 5px;
        }
        .spk-role { font-size: 11px; color: var(--text-muted); line-height: 1.5; }

        /* 2026 CTA section */
        .spk-cta-box {
          background: var(--bg-surface);
          border: 1px solid rgba(201,168,76,0.15);
          padding: 48px 40px;
          text-align: center;
          position: relative;
          overflow: hidden;
        }
        .spk-cta-box::before {
          content: '';
          position: absolute; top: 0; left: 0; right: 0;
          height: 2px;
          background: linear-gradient(90deg, transparent, var(--gold), transparent);
        }
        .spk-cta-h3 {
          font-size: 24px; font-weight: 900; color: #fff;
          letter-spacing: -0.02em; margin-bottom: 12px;
        }
        .spk-cta-h3 span { color: var(--gold); }
        .spk-cta-p {
          font-size: 14px; color: var(--text-body);
          max-width: 480px; margin: 0 auto 28px;
          line-height: 1.7;
        }
        .spk-cta-btns { display: flex; gap: 12px; justify-content: center; flex-wrap: wrap; }

        @media (max-width: 1024px) { .spk-grid { grid-template-columns: repeat(3, 1fr); } }
        @media (max-width: 768px) {
          .spk-grid { grid-template-columns: repeat(2, 1fr); }
          .spk-hero { padding: 56px 24px 48px; }
          .spk-body { padding: 40px 24px 72px; }
        }
        @media (max-width: 480px) {
          .spk-grid { grid-template-columns: repeat(2, 1fr); gap: 10px; }
          .spk-cta-box { padding: 36px 24px; }
        }
      `}</style>

      <div className="spk-page">

        {/* Hero */}
        <div className="spk-hero">
          <div className="spk-hero-inner">
            <div>
              <div className="spk-overline">Speaker Lineup</div>
              <h1 className="spk-h1"><span>Past Speakers</span><br />Who Shaped the Conversation</h1>
              <p className="spk-sub">
                World CX Summit has brought together the most senior customer experience minds from India&apos;s top enterprises. Here are the leaders from our previous edition.
              </p>
              {confirmedSpeakers.length === 0 && (
                <div className="spk-badge">
                  <span className="spk-badge-dot" />
                  2026 Speaker Lineup — Announcements Coming Soon
                </div>
              )}
            </div>
            <Link href="/enquire" className="wcx-btn-outline">
              Apply to Speak
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </Link>
          </div>
        </div>

        {/* Body */}
        <div className="spk-body">

          {/* 2026 Confirmed speakers */}
          {confirmedSpeakers.length > 0 && (
            <div className="spk-2026-section">
              <div className="spk-2026-heading">
                <div className="spk-2026-label">Confirmed Speakers &middot; 2026</div>
                <div className="spk-2026-line" />
              </div>
              <div className="spk-grid">
                {confirmedSpeakers.map(s => {
                  const initials = s.name.split(" ").slice(0,2).map(w => w[0]).join("");
                  return (
                    <div key={s.id} className="spk-card">
                      <div className="spk-img-wrap">
                        {s.photo ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={s.photo}
                            alt={s.name}
                            className="spk-img"
                            onError={e => {
                              const wrap = (e.target as HTMLImageElement).parentElement!;
                              (e.target as HTMLImageElement).style.display = "none";
                              if (!wrap.querySelector(".spk-fallback")) {
                                const fb = document.createElement("div");
                                fb.className = "spk-fallback";
                                fb.innerHTML = `<span class="spk-fallback-initials">${initials}</span>`;
                                wrap.prepend(fb);
                              }
                            }}
                          />
                        ) : (
                          <div className="spk-fallback">
                            <span className="spk-fallback-initials">{initials}</span>
                          </div>
                        )}
                        <div className="spk-img-overlay" />
                        <div className="spk-company-pill">{s.company}</div>
                        <div className="spk-year-badge">2026</div>
                      </div>
                      <div className="spk-bar" />
                      <div className="spk-info">
                        <div className="spk-name">{s.name}</div>
                        <div className="spk-role">{s.title}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* 2025 Legacy speakers */}
          <div className="spk-section-head">
            <div className="spk-section-label">Previous Edition — {LEGACY_SPEAKERS.length} Speakers</div>
            <div className="spk-section-line" />
          </div>

          <div className="spk-grid">
            {LEGACY_SPEAKERS.map((s) => {
              const initials = s.name.split(" ").slice(0,2).map((w) => w[0]).join("");
              return (
                <div key={s.name} className="spk-card">
                  <div className="spk-img-wrap">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={s.img}
                      alt={s.name}
                      className="spk-img"
                      onError={(e) => {
                        const wrap = (e.target as HTMLImageElement).parentElement!;
                        (e.target as HTMLImageElement).style.display = "none";
                        if (!wrap.querySelector(".spk-fallback")) {
                          const fb = document.createElement("div");
                          fb.className = "spk-fallback";
                          fb.innerHTML = `<span class="spk-fallback-initials">${initials}</span>`;
                          wrap.prepend(fb);
                        }
                      }}
                    />
                    <div className="spk-img-tint" />
                    <div className="spk-img-overlay" />
                    <div className="spk-company-pill">{s.company}</div>
                  </div>
                  <div className="spk-bar" />
                  <div className="spk-info">
                    <div className="spk-name">{s.name}</div>
                    <div className="spk-role">{s.title}</div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* 2026 CTA */}
          <div className="spk-cta-box">
            <div className="spk-cta-h3">Ready for <span>2026?</span></div>
            <p className="spk-cta-p">
              The 2026 speaker lineup is being curated right now. Applications to speak are open — join 400+ senior CX leaders on 4 June 2026 in Bengaluru.
            </p>
            <div className="spk-cta-btns">
              <Link href="/enquire" className="wcx-btn-gold">
                Apply to Speak
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </Link>
              <a href="https://konfhub.com/checkout/world-cx-summit-awards?ticketId=93844%7C1%3B&selectedCode=MKTWEBSITE" target="_blank" rel="noopener noreferrer" className="wcx-btn-primary">
                Get Your Pass
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </a>
            </div>
          </div>

        </div>
      </div>
    </>
  );
}
