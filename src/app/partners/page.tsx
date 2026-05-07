"use client";
import Link from "next/link";
import { useState, useEffect } from "react";

type TabKey = "overview" | "sponsors" | "exhibitors" | "media" | "associations";

type Partner = {
  name: string;
  logo: string;
  desc: string;
  category?: string;
};

const LEGACY_STRATEGIC: Partner[] = [
  {
    name: "Tata Communications",
    logo: "/sponsors/tata-communications.png",
    category: "Strategic Sponsor",
    desc: "A global digital ecosystem enabler, Tata Communications connects enterprises across 190+ countries with cloud infrastructure, cybersecurity, collaboration, and IoT solutions. A subsidiary of the Tata Group, it powers the digital transformation of many of the world's largest organisations.",
  },
  {
    name: "Tata Teleservices",
    logo: "/sponsors/tata-teleservice.png",
    category: "Strategic Sponsor",
    desc: "Tata Teleservices is India's leading enterprise digital services provider, offering managed connectivity, cloud communications, IoT, and smart workspace solutions. It serves over 1.5 million businesses across the country, helping them thrive in a connected, digital-first economy.",
  },
];

const strategicSponsors = LEGACY_STRATEGIC;

const associateSponsors: Partner[] = [
  {
    name: "SurveySensum",
    logo: "/sponsors/SurveySensum.png",
    category: "Associate Sponsor",
    desc: "SurveySensum is an AI-powered CX feedback and insights platform that helps businesses collect, analyse, and act on customer feedback in real time. Trusted by leading brands across Asia, it transforms NPS, CSAT, and CES data into actionable intelligence that drives customer loyalty.",
  },
  {
    name: "Hyperface",
    logo: "/sponsors/hyperface.png",
    category: "Associate Sponsor",
    desc: "Hyperface is India's leading credit card infrastructure platform, enabling brands, fintechs, and banks to launch co-branded credit cards and embedded finance products at scale. Its full-stack API platform dramatically reduces the time and cost of bringing financial products to market.",
  },
  {
    name: "ICCS",
    logo: "/sponsors/iccs.png",
    category: "Associate Sponsor",
    desc: "ICCS (International Customer Contact Solutions) is a leading BPO and CX management company delivering omnichannel contact centre services across India. With deep expertise in customer support, sales, and back-office operations, ICCS partners with brands to deliver seamless customer journeys at scale.",
  },
  {
    name: "LimeChat",
    logo: "/sponsors/lime-chat.png",
    category: "Associate Sponsor",
    desc: "LimeChat is an AI-powered conversational commerce platform that helps consumer brands engage, support, and convert customers on WhatsApp, Instagram, and other messaging channels. Its human-like AI agents handle queries, drive sales, and reduce support costs — delivering measurable CX improvement.",
  },
  {
    name: "KonfHub",
    logo: "/sponsors/konfhub.png",
    category: "Associate Sponsor",
    desc: "KonfHub is a unified event management and ticketing platform purpose-built for conferences, workshops, and tech events across India and beyond. It streamlines registration, payments, check-ins, and networking — making it the go-to platform for large-scale professional events.",
  },
  {
    name: "Business Standard",
    logo: "/sponsors/business-standard.png",
    category: "Associate Sponsor",
    desc: "Business Standard is one of India's most respected business dailies and digital media platforms, delivering authoritative coverage of markets, economy, policy, and corporate strategy. With millions of readers, it is an essential source of business intelligence for decision-makers across India.",
  },
];

const LEGACY_ASSOCIATE = associateSponsors;
const mediaPartners: Partner[] = [
  {
    name: "Silicon India",
    logo: "/media-partners/silicon-india.webp",
    category: "Media Partner",
    desc: "Silicon India is a leading technology magazine and digital platform covering IT trends, CXO interviews, and innovation across India's thriving tech ecosystem. It reaches senior technology and business leaders with in-depth analysis and executive profiles.",
  },
  {
    name: "Analytics Insight",
    logo: "/media-partners/analytics-insight.png",
    category: "Media Partner",
    desc: "Analytics Insight is a premier digital platform covering artificial intelligence, big data, analytics, and emerging technology for enterprise leaders. It publishes research, rankings, and thought leadership content consumed by millions of technology professionals globally.",
  },
  {
    name: "CIO Tech",
    logo: "/media-partners/cio-tech.webp",
    category: "Media Partner",
    desc: "CIO Tech is a trusted publication for senior IT decision-makers, covering cloud computing, cybersecurity, digital transformation, and technology leadership. It provides CIOs and CTOs with the strategic insights needed to navigate fast-changing technology landscapes.",
  },
  {
    name: "CIO Look",
    logo: "/media-partners/cio-look.webp",
    category: "Media Partner",
    desc: "CIO Look is a global business and technology magazine that recognises inspiring leaders and technology innovators shaping the future of enterprise. It features in-depth profiles, leadership interviews, and coverage of the most impactful digital transformations worldwide.",
  },
  {
    name: "CIO Tech World",
    logo: "/media-partners/ciotechworld.webp",
    category: "Media Partner",
    desc: "CIO Tech World is a technology media platform focused on digital innovation, enterprise IT strategy, and CXO thought leadership. It bridges the gap between technology and business, helping leaders make informed decisions in an era of rapid digital disruption.",
  },
  {
    name: "CIO World Media",
    logo: "/media-partners/cio-world-media.png",
    category: "Media Partner",
    desc: "CIO World Media is a digital media brand covering CIO perspectives, enterprise technology, and digital strategy across Asia and beyond. It connects technology leaders through content, events, and community platforms that foster knowledge sharing and collaboration.",
  },
  {
    name: "Insights Success",
    logo: "/media-partners/insights-success.png",
    category: "Media Partner",
    desc: "Insights Success is a global business magazine featuring success stories, leadership insights, and innovation across industries. It has profiled thousands of companies and leaders worldwide, becoming a trusted platform for organisations to share their growth stories.",
  },
  {
    name: "Magnate Media",
    logo: "/media-partners/magnate-media.png",
    category: "Media Partner",
    desc: "Magnate Media is a dynamic media and content company covering business leadership, entrepreneurship, and industry trends. It produces editorial content and digital properties that celebrate innovation and highlight the leaders driving meaningful change across industries.",
  },
  {
    name: "CIO Prime",
    logo: "/media-partners/cio-prime.png",
    category: "Media Partner",
    desc: "CIO Prime is a specialist publication focused exclusively on chief information officers and technology leadership, covering IT strategy, digital transformation, and enterprise innovation. It provides CIOs with the peer insights and analysis needed to lead effectively.",
  },
  {
    name: "The Women Globe",
    logo: "/media-partners/the-women-globe.png",
    category: "Media Partner",
    desc: "The Women Globe is a global platform championing women leadership, entrepreneurship, and gender diversity in business. It spotlights trailblazing women across industries and advocates for more inclusive workplaces through compelling editorial and community initiatives.",
  },
  {
    name: "The Prime Today",
    logo: "/media-partners/the-prime-today.png",
    category: "Media Partner",
    desc: "The Prime Today is a digital news and content platform delivering timely coverage of business, technology, and lifestyle stories from around the globe. It reaches a broad audience of professionals and decision-makers with curated, credible content.",
  },
  {
    name: "The Dubai Icons",
    logo: "/media-partners/the-dubai-icons.png",
    category: "Media Partner",
    desc: "The Dubai Icons is a premium media brand recognising iconic leaders, businesses, and innovations that are shaping Dubai's standing on the global stage. It profiles the city's most influential figures and the companies driving its world-class ambitions.",
  },
  {
    name: "ZEX PR Wire",
    logo: "/media-partners/zex.webp",
    category: "Media Partner",
    desc: "ZEX PR Wire is a global press release distribution and digital PR platform that connects businesses with thousands of media outlets, journalists, and online publications worldwide. It helps brands amplify their announcements and build credibility at scale.",
  },
  {
    name: "The African Icons",
    logo: "/media-partners/the-african-icons.png",
    category: "Media Partner",
    desc: "The African Icons is a pan-African platform celebrating outstanding leaders, entrepreneurs, and innovators making a lasting impact across the continent. It tells the stories of Africa's most influential change-makers through compelling editorial and digital content.",
  },
  {
    name: "Healthcare Elites",
    logo: "/media-partners/healthcare-elites.png",
    category: "Media Partner",
    desc: "Healthcare Elites is a specialist publication spotlighting excellence in healthcare leadership, innovation, and patient experience globally. It connects healthcare professionals and decision-makers with the ideas, technologies, and leaders shaping the future of healthcare.",
  },
  {
    name: "News Karnataka",
    logo: "/media-partners/news-karnataka.png",
    category: "Media Partner",
    desc: "News Karnataka is Karnataka's leading digital news portal, delivering comprehensive coverage of regional, national, and business news to a wide and engaged readership. It is an essential media touchpoint for reaching audiences across Bengaluru and Karnataka.",
  },
  {
    name: "ACN Newswire",
    logo: "/media-partners/Acnnewswire.webp",
    category: "Media Partner",
    desc: "ACN Newswire is a leading press release distribution service across Asia Pacific, connecting businesses, startups, and enterprises with media, investors, and audiences across the region. It has been a trusted PR distribution partner for thousands of organisations across Asia.",
  },
  {
    name: "Startup News",
    logo: "/media-partners/startupnews.png",
    category: "Media Partner",
    desc: "Startup News is a digital platform dedicated to covering startup ecosystems, entrepreneurship, funding rounds, and innovation stories across India. It is the go-to source for founders, investors, and professionals who want to stay ahead of India's fast-moving startup landscape.",
  },
];

const LEGACY_MEDIA = mediaPartners;

const ASSOCIATION_PARTNERS: Partner[] = [
  {
    name: "Customer Experience Professionals Association",
    logo: "/sponsors/konfhub.png",
    category: "Association Partner",
    desc: "A global community of CX practitioners driving standards, education, and advocacy for customer experience excellence.",
  },
];

export default function PartnersPage() {
  const [active, setActive] = useState<Partner | null>(null);
  const [tab, setTab] = useState<TabKey>("overview");

  // Lock body scroll when modal is open
  useEffect(() => {
    if (active) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [active]);

  // Close on Escape key
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  return (
    <>
      <style>{`
        .pt-page {
          background: var(--bg-primary);
          min-height: 100vh;
          padding-top: 72px;
        }

        /* ── Hero ── */
        .pt-hero {
          background: #060F1C;
          padding: 64px 40px 56px;
          text-align: center;
          position: relative;
          overflow: hidden;
        }
        .pt-hero::before {
          content: '';
          position: absolute; inset: 0;
          background:
            radial-gradient(ellipse 60% 50% at 50% 100%, rgba(54,188,176,0.10) 0%, transparent 65%),
            radial-gradient(ellipse 40% 40% at 20% 80%, rgba(201,168,76,0.06) 0%, transparent 55%),
            radial-gradient(ellipse 40% 40% at 80% 80%, rgba(201,168,76,0.06) 0%, transparent 55%);
          pointer-events: none;
        }
        .pt-hero::after {
          content: '';
          position: absolute; bottom: 0; left: 0; right: 0; height: 1px;
          background: linear-gradient(90deg, transparent, var(--coral) 40%, var(--gold) 60%, transparent);
          opacity: 0.30;
        }
        .pt-hero-inner {
          max-width: 860px; margin: 0 auto;
          position: relative; z-index: 2;
          display: flex; align-items: center;
          justify-content: space-between; gap: 32px;
          flex-wrap: wrap;
        }
        .pt-hero-left { text-align: left; }
        .pt-overline {
          display: inline-flex; align-items: center; gap: 10px;
          font-size: 9px; font-weight: 700; letter-spacing: 0.28em;
          text-transform: uppercase; color: var(--coral); margin-bottom: 10px;
        }
        .pt-overline::before {
          content: ''; width: 20px; height: 1px;
          background: var(--coral); flex-shrink: 0; opacity: 0.60;
        }
        .pt-h1 {
          font-size: clamp(28px, 4vw, 54px);
          font-weight: 900; letter-spacing: -0.03em;
          line-height: 1.12; color: #fff; margin: 0;
        }
        .pt-h1 em { font-style: normal; color: var(--coral); }

        /* ── Tab bar ── */
        .pt-tabbar {
          background: var(--bg-surface);
          border-bottom: 1px solid rgba(255,255,255,0.07);
          position: sticky; top: 72px; z-index: 50;
        }
        .pt-tabbar-inner {
          max-width: 1240px; margin: 0 auto;
          padding: 0 40px;
          display: flex; gap: 0;
          overflow-x: auto; scrollbar-width: none;
        }
        .pt-tabbar-inner::-webkit-scrollbar { display: none; }
        .pt-tab {
          font-size: 11px; font-weight: 700; letter-spacing: 0.14em;
          text-transform: uppercase; color: rgba(255,255,255,0.4);
          padding: 16px 22px; cursor: pointer;
          border: none; background: none; font-family: inherit;
          border-bottom: 2px solid transparent; white-space: nowrap;
          transition: color 0.2s, border-color 0.2s;
        }
        .pt-tab:hover { color: rgba(255,255,255,0.7); }
        .pt-tab.active { color: var(--coral); border-bottom-color: var(--coral); }

        /* ── Section ── */
        .pt-section {
          max-width: 1240px; margin: 0 auto; padding: 56px 40px;
        }
        .pt-section-alt {
          background: var(--bg-surface);
          border-top: 1px solid rgba(255,255,255,0.05);
          border-bottom: 1px solid rgba(255,255,255,0.05);
        }
        .pt-section-alt .pt-section { padding: 56px 40px; }

        /* Section page-level heading */
        .pt-block-head {
          display: flex; align-items: baseline; justify-content: space-between;
          gap: 16px; margin-bottom: 32px;
          padding-bottom: 16px;
          border-bottom: 1px solid rgba(255,255,255,0.06);
          flex-wrap: wrap;
        }
        .pt-block-title {
          font-size: clamp(18px, 2vw, 26px);
          font-weight: 900; letter-spacing: -0.02em; color: #fff;
        }
        .pt-block-title em { font-style: normal; color: var(--coral); }
        .pt-block-count {
          font-size: 11px; font-weight: 700; letter-spacing: 0.12em;
          text-transform: uppercase; color: var(--text-muted);
        }
        .pt-sec-head { text-align: center; margin-bottom: 40px; }
        .pt-sec-overline {
          display: inline-flex; align-items: center; gap: 10px;
          font-size: 10px; font-weight: 700; letter-spacing: 0.22em;
          text-transform: uppercase; color: var(--coral); margin-bottom: 10px;
        }
        .pt-sec-overline::before, .pt-sec-overline::after {
          content: ''; width: 20px; height: 1.5px;
          background: var(--coral); opacity: 0.55;
        }
        .pt-sec-h2 {
          font-size: clamp(26px, 3vw, 40px);
          font-weight: 900; letter-spacing: -0.03em;
          color: #fff; line-height: 1.1; margin: 0;
        }
        .pt-sec-h2 em { font-style: normal; color: var(--coral); }
        .pt-sec-sub {
          font-size: 14px; color: var(--text-body);
          line-height: 1.7; max-width: 500px; margin: 10px auto 0;
        }

        /* ── Tier label ── */
        .pt-tier-label {
          display: flex; align-items: center; justify-content: center;
          gap: 16px; margin-bottom: 20px; margin-top: 8px;
        }
        .pt-tier-text {
          font-size: 11px; font-weight: 700;
          letter-spacing: 0.20em; text-transform: uppercase;
          white-space: nowrap; line-height: 1;
        }
        .pt-tier-text.coral { color: var(--coral); }
        .pt-tier-text.gold  { color: var(--gold); }
        .pt-tier-line { width: 48px; height: 1px; flex-shrink: 0; }
        .pt-tier-line.coral { background: rgba(54,188,176,0.40); }
        .pt-tier-line.gold  { background: rgba(201,168,76,0.35); }

        /* ── Shared tile base ── */
        .pt-tile {
          background: #fff;
          cursor: pointer;
          position: relative; overflow: hidden;
          display: flex; align-items: center; justify-content: center;
          transition: box-shadow 0.3s, transform 0.25s, border-color 0.3s;
        }
        .pt-tile::after {
          content: '';
          position: absolute; top: 0; left: 0; right: 0; height: 3px;
          background: linear-gradient(90deg, var(--coral), var(--gold));
          transform: scaleX(0); transform-origin: left;
          transition: transform 0.35s ease;
        }
        .pt-tile:hover::after { transform: scaleX(1); }

        /* info hint bottom-right */
        .pt-tile-hint {
          position: absolute; bottom: 6px; right: 8px;
          font-size: 8px; font-weight: 700; letter-spacing: 0.08em;
          text-transform: uppercase; color: rgba(10,22,40,0.25);
          display: flex; align-items: center; gap: 3px;
          transition: color 0.2s;
          pointer-events: none;
        }
        .pt-tile:hover .pt-tile-hint { color: var(--coral); }

        /* ── Strategic ── */
        .pt-strategic-row {
          display: flex; gap: 16px; justify-content: center;
          flex-wrap: wrap; margin-bottom: 44px;
        }
        .pt-strategic-tile {
          flex: 1; min-width: 240px; max-width: 360px;
          padding: 28px 32px; min-height: 100px;
          border: 1px solid rgba(54,188,176,0.18);
        }
        .pt-strategic-tile:hover {
          border-color: rgba(54,188,176,0.45);
          box-shadow: 0 0 28px rgba(54,188,176,0.14), 0 8px 32px rgba(0,0,0,0.30);
          transform: translateY(-3px);
        }
        .pt-strategic-tile img {
          width: 92%; max-height: 135px;
          height: auto; object-fit: contain; display: block;
        }
        .pt-strategic-badge {
          position: absolute; top: 8px; right: 10px;
          font-size: 7px; font-weight: 700; letter-spacing: 0.16em;
          text-transform: uppercase; color: var(--coral);
          background: rgba(54,188,176,0.06);
          border: 1px solid rgba(54,188,176,0.18);
          padding: 2px 7px;
        }

        /* ── Associate ── */
        .pt-associate-grid {
          display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px;
        }
        .pt-associate-tile {
          padding: 20px 24px; min-height: 88px;
          border: 1px solid rgba(255,255,255,0.07);
        }
        .pt-associate-tile:hover {
          border-color: rgba(201,168,76,0.32);
          box-shadow: 0 0 20px rgba(201,168,76,0.09), 0 6px 22px rgba(0,0,0,0.25);
          transform: translateY(-2px);
        }
        .pt-associate-tile img {
          width: 85%; max-height: 72px;
          height: auto; object-fit: contain; display: block;
        }

        /* ── Media ── */
        .pt-media-grid {
          display: grid; grid-template-columns: repeat(6, 1fr); gap: 10px;
        }
        .pt-media-tile {
          padding: 14px 12px; min-height: 72px;
          border: 1px solid rgba(255,255,255,0.05);
        }
        .pt-media-tile:hover {
          border-color: rgba(54,188,176,0.22);
          box-shadow: 0 0 18px rgba(54,188,176,0.09), 0 6px 18px rgba(0,0,0,0.25);
          transform: translateY(-2px);
        }
        .pt-media-tile img {
          width: 88%; max-height: 58px;
          height: auto; object-fit: contain; display: block;
        }

        /* ── Modal overlay ── */
        .pt-modal-overlay {
          position: fixed; inset: 0; z-index: 9000;
          background: rgba(8,6,22,0.82);
          backdrop-filter: blur(6px);
          display: flex; align-items: center; justify-content: center;
          padding: 24px;
          animation: pt-fade-in 0.18s ease;
        }
        @keyframes pt-fade-in {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        .pt-modal {
          background: var(--bg-surface);
          border: 1px solid rgba(255,255,255,0.09);
          width: 100%; max-width: 480px;
          position: relative; overflow: hidden;
          animation: pt-slide-up 0.22s ease;
        }
        @keyframes pt-slide-up {
          from { transform: translateY(18px); opacity: 0; }
          to   { transform: translateY(0);    opacity: 1; }
        }
        /* top accent bar */
        .pt-modal::before {
          content: '';
          position: absolute; top: 0; left: 0; right: 0; height: 3px;
          background: linear-gradient(90deg, var(--coral), var(--gold), transparent);
        }

        .pt-modal-logo-area {
          background: #fff;
          display: flex; align-items: center; justify-content: center;
          padding: 32px 40px; min-height: 120px;
        }
        .pt-modal-logo-area img {
          max-height: 72px; max-width: 220px;
          width: auto; height: auto; object-fit: contain; display: block;
        }

        .pt-modal-body {
          padding: 28px 28px 32px;
        }
        .pt-modal-cat {
          font-size: 9px; font-weight: 700; letter-spacing: 0.22em;
          text-transform: uppercase; color: var(--coral);
          margin-bottom: 8px;
          display: flex; align-items: center; gap: 8px;
        }
        .pt-modal-cat::before {
          content: ''; width: 16px; height: 1px; background: var(--coral);
        }
        .pt-modal-name {
          font-size: 20px; font-weight: 900; letter-spacing: -0.02em;
          color: #fff; line-height: 1.2; margin-bottom: 14px;
        }
        .pt-modal-desc {
          font-size: 13.5px; color: var(--text-body);
          line-height: 1.80;
        }

        /* Close button */
        .pt-modal-close {
          position: absolute; top: 14px; right: 14px;
          width: 34px; height: 34px;
          background: rgba(255,255,255,0.06);
          border: 1px solid rgba(255,255,255,0.12);
          color: rgba(255,255,255,0.60);
          display: flex; align-items: center; justify-content: center;
          cursor: pointer;
          transition: background 0.2s, color 0.2s, border-color 0.2s;
          z-index: 10;
          /* large tap target on mobile */
          touch-action: manipulation;
        }
        .pt-modal-close:hover {
          background: rgba(54,188,176,0.15);
          border-color: rgba(54,188,176,0.40);
          color: var(--coral);
        }
        .pt-modal-close:active {
          background: rgba(54,188,176,0.25);
          transform: scale(0.94);
        }

        /* ── CTA ── */
        .pt-cta {
          background: linear-gradient(120deg, #0A1628 0%, #0F3A36 50%, #0A2040 100%);
          padding: 72px 40px; text-align: center;
          position: relative; overflow: hidden;
        }
        .pt-cta::before {
          content: '';
          position: absolute; inset: 0;
          background: radial-gradient(ellipse 50% 80% at 50% 120%, rgba(0,0,0,0.25) 0%, transparent 60%);
          pointer-events: none;
        }
        .pt-cta-inner { max-width: 640px; margin: 0 auto; position: relative; z-index: 2; }
        .pt-cta-h2 {
          font-size: clamp(24px, 3.5vw, 42px);
          font-weight: 900; letter-spacing: -0.03em;
          color: #fff; line-height: 1.1; margin-bottom: 14px;
        }
        .pt-cta-p { font-size: 15px; color: rgba(255,255,255,0.82); line-height: 1.7; margin-bottom: 32px; }
        .pt-cta-btns { display: flex; gap: 14px; justify-content: center; flex-wrap: wrap; }
        .pt-btn-white {
          display: inline-flex; align-items: center; gap: 8px;
          font-size: 12px; font-weight: 700; letter-spacing: 0.10em; text-transform: uppercase;
          background: #fff; color: #0A1628; padding: 14px 28px; text-decoration: none;
          transition: background 0.25s, transform 0.25s;
        }
        .pt-btn-white:hover { background: rgba(255,255,255,0.88); transform: translateY(-1px); }
        .pt-btn-ghost {
          display: inline-flex; align-items: center; gap: 8px;
          font-size: 12px; font-weight: 700; letter-spacing: 0.10em; text-transform: uppercase;
          background: rgba(0,0,0,0.20); color: #fff;
          border: 1px solid rgba(255,255,255,0.45);
          padding: 14px 28px; text-decoration: none;
          transition: background 0.25s, border-color 0.25s;
        }
        .pt-btn-ghost:hover { background: rgba(0,0,0,0.35); border-color: rgba(255,255,255,0.75); }

        /* ── Responsive ── */
        @media (max-width: 1024px) {
          .pt-media-grid { grid-template-columns: repeat(4, 1fr); }
          .pt-associate-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 768px) {
          .pt-hero { padding: 48px 24px 40px; }
          .pt-hero-inner { flex-direction: column; align-items: flex-start; gap: 20px; }
          .pt-section { padding: 40px 24px; }
          .pt-media-grid { grid-template-columns: repeat(3, 1fr); }
          .pt-strategic-row { flex-direction: column; align-items: stretch; }
          .pt-strategic-tile { max-width: 100%; min-width: unset; padding: 20px 28px; }
          .pt-modal { max-width: 100%; }
          .pt-modal-body { padding: 20px 18px 26px; }
          .pt-modal-logo-area { padding: 20px 24px; }
        }
        @media (max-width: 480px) {
          .pt-media-grid { grid-template-columns: repeat(3, 1fr); }
          .pt-associate-grid { grid-template-columns: repeat(2, 1fr); }
          .pt-modal-overlay { padding: 12px; align-items: flex-end; }
          .pt-modal { max-width: 100%; }
          .pt-tier-text { font-size: 11px; }
        }
      `}</style>

      <div className="pt-page">

        {/* ── Hero ── */}
        <div className="pt-hero">
          <div className="pt-hero-inner">
            <div className="pt-hero-left">
              <div className="pt-overline">World CX Summit 2026</div>
              <h1 className="pt-h1">Our <em>Partners</em><br />&amp; Sponsors</h1>
            </div>
            <Link href="/enquire" className="wcx-btn-primary">
              Become a Partner
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </Link>
          </div>
        </div>

        {/* ── Tab Bar ── */}
        <div className="pt-tabbar">
          <div className="pt-tabbar-inner">
            {([
              ["overview",     "Overview"],
              ["sponsors",     "Sponsors"],
              ["exhibitors",   "Exhibitors"],
              ["media",        "Media"],
              ["associations", "Associations"],
            ] as [TabKey, string][]).map(([id, label]) => (
              <button key={id} className={`pt-tab${tab === id ? " active" : ""}`} onClick={() => setTab(id)}>
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* ── OVERVIEW TAB ── */}
        {tab === "overview" && (
          <>
            <div className="pt-section">
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 2, background: "rgba(255,255,255,0.04)", marginBottom: 48 }}>
                {[
                  { val: "2", lbl: "Strategic Sponsors" },
                  { val: `${associateSponsors.length}`, lbl: "Associate Sponsors" },
                  { val: `${mediaPartners.length}`, lbl: "Media Partners" },
                  { val: "40+", lbl: "Countries Reached" },
                ].map(s => (
                  <div key={s.lbl} style={{ background: "var(--bg-surface)", padding: "28px 24px", textAlign: "center" }}>
                    <div style={{ fontSize: 32, fontWeight: 900, letterSpacing: "-0.04em", color: "var(--gold)", marginBottom: 8 }}>{s.val}</div>
                    <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: "rgba(255,255,255,0.45)" }}>{s.lbl}</div>
                  </div>
                ))}
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16 }}>
                {[
                  { title: "Strategic Sponsors", count: `${strategicSponsors.length} Partner${strategicSponsors.length !== 1 ? "s" : ""}`, desc: "Category-exclusive, premium brand positioning across all summit touchpoints — from keynote branding to delegate bags.", cta: "sponsors" as TabKey, accent: "var(--coral)" },
                  { title: "Associate Sponsors", count: `${associateSponsors.length} Partners`, desc: "Strong visibility with exhibition space, delegate communications, and session branding opportunities.", cta: "sponsors" as TabKey, accent: "var(--gold)" },
                  { title: "Media Partners", count: `${mediaPartners.length} Publications`, desc: "Pan-India and global media coverage across digital, print, and broadcast reaching millions of business readers.", cta: "media" as TabKey, accent: "var(--coral)" },
                ].map(item => (
                  <div key={item.title} style={{ background: "var(--bg-surface)", border: "1px solid var(--border)", padding: "28px 24px", cursor: "pointer", transition: "border-color 0.3s" }}
                    onClick={() => setTab(item.cta)}>
                    <div style={{ fontSize: 9, fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase", color: item.accent, marginBottom: 8 }}>{item.count}</div>
                    <div style={{ fontSize: 16, fontWeight: 800, color: "#fff", marginBottom: 10 }}>{item.title}</div>
                    <div style={{ fontSize: 13, color: "var(--text-body)", lineHeight: 1.65 }}>{item.desc}</div>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ background: "var(--bg-surface)", borderTop: "1px solid rgba(255,255,255,0.06)", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
              <div className="pt-section">
                <div className="pt-sec-head">
                  <div className="pt-sec-overline">Why Partner</div>
                  <h2 className="pt-sec-h2">The <em>Partnership</em> Advantage</h2>
                  <p className="pt-sec-sub">400+ senior CX decision-makers. 40+ countries. One day that defines the year.</p>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16 }}>
                  {[
                    { num: "01", title: "Qualified Audience", desc: "Every delegate is Head of CX, VP, or C-suite. Zero filler — your message reaches buyers and influencers only." },
                    { num: "02", title: "Category Leadership", desc: "Be the definitive brand in your category at India's most prestigious CX event of the year." },
                    { num: "03", title: "Lead Generation", desc: "Live demos, hosted buyer meetings, and lead scanning turn conversations into pipeline at the event." },
                    { num: "04", title: "Content Integration", desc: "Sponsor panels, whitepapers, and fireside chats — put your expertise at the heart of the programme." },
                    { num: "05", title: "Media Amplification", desc: "18+ media partners amplify your participation to millions of business readers across India and globally." },
                    { num: "06", title: "Awards Presence", desc: "The World CX Awards Gala — India's most prestigious CX evening — is the highest-impact branding moment of the year." },
                  ].map(item => (
                    <div key={item.num} style={{ background: "var(--bg-surface)", border: "1px solid var(--border)", padding: "28px 24px" }}>
                      <div style={{ fontSize: 32, fontWeight: 900, letterSpacing: "-0.04em", color: "var(--gold)", opacity: 0.3, marginBottom: 12 }}>{item.num}</div>
                      <div style={{ fontSize: 14, fontWeight: 800, color: "#fff", marginBottom: 8 }}>{item.title}</div>
                      <div style={{ fontSize: 12, color: "var(--text-body)", lineHeight: 1.7 }}>{item.desc}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </>
        )}

        {/* ── SPONSORS TAB ── */}
        {tab === "sponsors" && (
        <div className="pt-section">

          <div className="pt-block-head">
            <div className="pt-block-title">Official <em>Sponsors</em></div>
            <div className="pt-block-count">{strategicSponsors.length + LEGACY_ASSOCIATE.length} Partners · 4 June 2026</div>
          </div>

          {strategicSponsors.length > 0 && (
            <>
              <div className="pt-tier-label">
                <div className="pt-tier-line coral" />
                <span className="pt-tier-text coral">Strategic Sponsors</span>
                <div className="pt-tier-line coral" />
              </div>
              <div className="pt-strategic-row">
                {strategicSponsors.map((s) => (
                  <div key={s.name} className="pt-tile pt-strategic-tile" onClick={() => setActive(s)} role="button" tabIndex={0} onKeyDown={(e) => e.key === "Enter" && setActive(s)} aria-label={`Learn more about ${s.name}`}>
                    <div className="pt-strategic-badge">Strategic</div>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={s.logo} alt={s.name} />
                    <div className="pt-tile-hint">
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                      About
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          {LEGACY_ASSOCIATE.length > 0 && (
            <>
              <div className="pt-tier-label">
                <div className="pt-tier-line gold" />
                <span className="pt-tier-text gold">Associate Sponsors</span>
                <div className="pt-tier-line gold" />
              </div>
              <div className="pt-associate-grid">
                {LEGACY_ASSOCIATE.map((s) => (
                  <div key={s.name} className="pt-tile pt-associate-tile" onClick={() => setActive(s)} role="button" tabIndex={0} onKeyDown={(e) => e.key === "Enter" && setActive(s)} aria-label={`Learn more about ${s.name}`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={s.logo} alt={s.name} />
                    <div className="pt-tile-hint">
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                      About
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
        )}

        {/* ── EXHIBITORS TAB ── */}
        {tab === "exhibitors" && (
          <div className="pt-section">
            <div className="pt-block-head">
              <div className="pt-block-title">Exhibition <em>Floor</em></div>
              <div className="pt-block-count">4 June 2026 · Bengaluru</div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, alignItems: "start", marginBottom: 48 }}>
              <div>
                <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.22em", textTransform: "uppercase", color: "var(--coral)", marginBottom: 12 }}>Exhibition Opportunity</div>
                <h2 style={{ fontSize: "clamp(22px, 3vw, 38px)", fontWeight: 900, letterSpacing: "-0.02em", color: "#fff", lineHeight: 1.15, marginBottom: 16 }}>Showcase Your <span style={{ color: "var(--gold)" }}>CX Solutions</span></h2>
                <p style={{ fontSize: 15, color: "var(--text-body)", lineHeight: 1.8, marginBottom: 24 }}>
                  The World CX Summit exhibition floor gives technology providers, solution vendors, and service companies direct access to 400+ senior CX decision-makers in a single day. Live demos, real conversations, and qualified pipeline.
                </p>
                <Link href="/enquire" className="wcx-btn-primary" style={{ display: "inline-flex" }}>
                  Enquire About Exhibition Space
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                </Link>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {[
                  { num: "01", title: "Prime Exhibition Space", desc: "High-traffic floor positions in the main networking and break area — maximum dwell time." },
                  { num: "02", title: "Live Product Demonstrations", desc: "Dedicated demo slots to show your solution in action to pre-qualified buyers." },
                  { num: "03", title: "Lead Scanning Technology", desc: "Scan delegate badges to capture qualified leads with full contact details and session interests." },
                  { num: "04", title: "Hosted Buyer Programme", desc: "Pre-arranged 1:1 meetings with senior CX decision-makers matched to your target profile." },
                  { num: "05", title: "Exhibition Catalogue Listing", desc: "Full profile in the delegate app and printed event guide distributed to all 400+ attendees." },
                  { num: "06", title: "Post-Event Follow-Up Support", desc: "Lead list and introductions to delegates who visited your stand after the event." },
                ].map(item => (
                  <div key={item.num} style={{ background: "var(--bg-surface)", border: "1px solid var(--border)", padding: "18px 22px", display: "flex", gap: 16 }}>
                    <div style={{ fontSize: 11, fontWeight: 900, color: "var(--gold)", opacity: 0.5, minWidth: 24 }}>{item.num}</div>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 800, color: "#fff", marginBottom: 4 }}>{item.title}</div>
                      <div style={{ fontSize: 12, color: "var(--text-body)", lineHeight: 1.65 }}>{item.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div style={{ background: "rgba(201,168,76,0.06)", border: "1px solid rgba(201,168,76,0.15)", padding: "24px 28px", textAlign: "center" }}>
              <p style={{ fontSize: 14, color: "var(--gold)", fontWeight: 600, marginBottom: 12 }}>Exhibition spaces are limited. Early bookings receive preferred floor positioning.</p>
              <Link href="/enquire" className="wcx-btn-outline" style={{ display: "inline-flex" }}>Request Exhibition Pack</Link>
            </div>
          </div>
        )}

        {/* ── MEDIA TAB ── */}
        {tab === "media" && (
          <div className="pt-section-alt">
            <div className="pt-section">
              <div className="pt-sec-head">
                <div className="pt-sec-overline">Media Partners</div>
                <h2 className="pt-sec-h2">Our <em>Media</em> Network</h2>
                <p className="pt-sec-sub">{mediaPartners.length} publications across India and globally amplifying World CX Summit coverage.</p>
              </div>
              <div className="pt-media-grid">
                {LEGACY_MEDIA.map((m) => (
                  <div key={m.name} className="pt-tile pt-media-tile" onClick={() => setActive(m)} role="button" tabIndex={0} onKeyDown={(e) => e.key === "Enter" && setActive(m)} aria-label={`Learn more about ${m.name}`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={m.logo} alt={m.name} />
                    <div className="pt-tile-hint">
                      <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                      Info
                    </div>
                  </div>
                ))}
              </div>
              <div style={{ marginTop: 40, textAlign: "center" }}>
                <Link href="/enquire" className="wcx-btn-primary" style={{ display: "inline-flex" }}>
                  Become a Media Partner
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* ── ASSOCIATIONS TAB ── */}
        {tab === "associations" && (
          <div className="pt-section">
            <div className="pt-block-head">
              <div className="pt-block-title">Association <em>Partners</em></div>
              <div className="pt-block-count">Industry Bodies · Professional Communities</div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, alignItems: "start", marginBottom: 48 }}>
              <div>
                <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.22em", textTransform: "uppercase", color: "var(--coral)", marginBottom: 12 }}>Association Partnership</div>
                <h2 style={{ fontSize: "clamp(22px, 3vw, 38px)", fontWeight: 900, letterSpacing: "-0.02em", color: "#fff", lineHeight: 1.15, marginBottom: 16 }}>Grow Your <span style={{ color: "var(--gold)" }}>CX Community</span></h2>
                <p style={{ fontSize: 15, color: "var(--text-body)", lineHeight: 1.8, marginBottom: 24 }}>
                  Association partnerships give professional bodies and industry organisations the opportunity to engage their members with India&apos;s leading CX event. Co-promote to your network, run joint initiatives, and position your association at the centre of CX leadership in India.
                </p>
                <Link href="/enquire" className="wcx-btn-primary" style={{ display: "inline-flex" }}>
                  Enquire About Association Partnership
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                </Link>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {[
                  { title: "Member Discount Codes", desc: "Exclusive delegate pass discounts distributed to your members — a tangible benefit that drives engagement." },
                  { title: "Co-Branded Marketing", desc: "Joint promotions across your email, social, and event channels. Combined reach, shared credibility." },
                  { title: "Panel Representation", desc: "Opportunity to nominate a speaker or panellist from your association to the programme committee." },
                  { title: "Exhibition Presence", desc: "Dedicated association area on the exhibition floor for member-to-member engagement during networking sessions." },
                ].map(item => (
                  <div key={item.title} style={{ background: "var(--bg-surface)", border: "1px solid var(--border)", padding: "18px 22px" }}>
                    <div style={{ fontSize: 13, fontWeight: 800, color: "#fff", marginBottom: 6 }}>{item.title}</div>
                    <div style={{ fontSize: 12, color: "var(--text-body)", lineHeight: 1.65 }}>{item.desc}</div>
                  </div>
                ))}
              </div>
            </div>

            {ASSOCIATION_PARTNERS.length > 0 && (
              <>
                <div className="pt-tier-label">
                  <div className="pt-tier-line coral" />
                  <span className="pt-tier-text coral">Current Association Partners</span>
                  <div className="pt-tier-line coral" />
                </div>
                <div className="pt-associate-grid">
                  {ASSOCIATION_PARTNERS.map((s) => (
                    <div key={s.name} className="pt-tile pt-associate-tile" onClick={() => setActive(s)} role="button" tabIndex={0} onKeyDown={(e) => e.key === "Enter" && setActive(s)} aria-label={`Learn more about ${s.name}`}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={s.logo} alt={s.name} />
                      <div className="pt-tile-hint">
                        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                        About
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        )}

        {/* ── CTA — shown on all tabs ── */}
        <div className="pt-cta">
          <div className="pt-cta-inner">
            <h2 className="pt-cta-h2">Partner with World CX Summit</h2>
            <p className="pt-cta-p">
              Position your brand in front of 400+ senior CX leaders, technology heads and innovators. Explore exclusive sponsorship and media partnership opportunities.
            </p>
            <div className="pt-cta-btns">
              <Link href="/enquire" className="pt-btn-white">
                Enquire Now
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </Link>
              <Link href="/register" className="pt-btn-ghost">
                View Packages
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </Link>
            </div>
          </div>
        </div>

      </div>

      {/* ── Modal ── */}
      {active && (
        <div className="pt-modal-overlay" onClick={() => setActive(null)} role="dialog" aria-modal="true" aria-label={active.name}>
          <div className="pt-modal" onClick={(e) => e.stopPropagation()}>
            {/* X close button */}
            <button className="pt-modal-close" onClick={() => setActive(null)} aria-label="Close">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            </button>

            {/* Logo on white */}
            <div className="pt-modal-logo-area">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={active.logo} alt={active.name} />
            </div>

            {/* Text */}
            <div className="pt-modal-body">
              {active.category && <div className="pt-modal-cat">{active.category}</div>}
              <div className="pt-modal-name">{active.name}</div>
              <p className="pt-modal-desc">{active.desc}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
