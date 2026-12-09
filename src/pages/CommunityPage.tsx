import { useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import member1Img from "../assets/team/member-1.jpg";
import member2Img from "../assets/team/member-2.jpg";
import member3Img from "../assets/team/member-3.jpg";
import Reveal from "../components/Reveal";
import { cn } from "../utils/cn";

interface WhatsAppRoom {
  id: string;
  chip: string;
  label: string;
  title: string;
  desc: string;
  members: string;
  inviteUrl: string;
}

const WHATSAPP_ROOMS: WhatsAppRoom[] = [
  {
    id: "all",
    chip: "#all-community",
    label: "All Community",
    title: "Viby Builders Hub",
    desc: "Main WhatsApp announcement hub for jobs, funding drops, AMAs & member introductions.",
    members: "1,200+ Builders · Open",
    inviteUrl: "https://chat.whatsapp.com/VibyBuildersCommunity",
  },
  {
    id: "jobs",
    chip: "#jobs-and-gigs",
    label: "Jobs & Gigs",
    title: "Jobs & Freelance Room",
    desc: "Verified internships, startup openings & paid freelance projects straight from founders.",
    members: "Direct Founder Hiring",
    inviteUrl: "https://chat.whatsapp.com/VibyJobsAndGigs",
  },
  {
    id: "funding",
    chip: "#funding-alerts",
    label: "Funding",
    title: "Startup Funding & Grants",
    desc: "Angel connects, grant alerts, pitch deck reviews & co-founder matching for early builders.",
    members: "Founders & Angels",
    inviteUrl: "https://chat.whatsapp.com/VibyFundingCircle",
  },
  {
    id: "networking",
    chip: "#help-and-networking",
    label: "Help & Networking",
    title: "Helping & Networking Room",
    desc: "Fast tech & UI troubleshooting, AI toolkits, Navsari/Surat meetups & peer support.",
    members: "24/7 Builder Support",
    inviteUrl: "https://chat.whatsapp.com/VibyHelpNetworking",
  },
];

const TICKER_ITEMS = [
  "JOB OPPORTUNITIES",
  "STARTUP FUNDING",
  "PEER HELPING",
  "FOUNDER NETWORKING",
  "PAID INTERNSHIPS",
  "AI WORKFLOWS",
  "LIVE AMAS & EVENTS",
];

export default function CommunityPage() {
  const [selectedRoomId, setSelectedRoomId] = useState<string>("all");
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [alertToggles, setAlertToggles] = useState({
    jobs: true,
    funding: false,
    help: true,
  });

  const activeRoom =
    WHATSAPP_ROOMS.find((room) => room.id === selectedRoomId) ?? WHATSAPP_ROOMS[0];

  const handleCopyInvite = () => {
    navigator.clipboard?.writeText(activeRoom.inviteUrl).catch(() => {});
    setCopiedUrl(true);
    window.setTimeout(() => setCopiedUrl(false), 2000);
  };

  const scrollToQr = (roomId?: string) => {
    if (roomId) setSelectedRoomId(roomId);
    const el = document.getElementById("community-qr-join");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  return (
    <div className="page community-page">
      {/* 1. Dark Bento Community Hero (No Extra Navbar) */}
      <section className="comm-bento-hero">
        <svg className="comm-bento-circles" aria-hidden="true">
          <defs>
            <pattern
              id="comm-circle-grid"
              width="104"
              height="104"
              patternUnits="userSpaceOnUse"
            >
              <circle
                cx="52"
                cy="52"
                r="51"
                fill="none"
                stroke="rgba(255, 255, 255, 0.085)"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#comm-circle-grid)" />
        </svg>

        <div className="comm-bento-inner">
          <h1 className="comm-bento-headline">
            <span className="comm-hl-row comm-hl-row-1">
              How
              <span className="comm-inline-avatar comm-inline-avatar-blue">
                <img src={member2Img} alt="" />
              </span>
              <span className="comm-word-periwinkle">Builders</span>
            </span>
            <span className="comm-hl-row comm-hl-row-2">
              <span className="comm-word-softblue">Grow</span>
              <span className="comm-inline-avatar comm-inline-avatar-mint">
                <img src={member1Img} alt="" />
              </span>
            </span>
            <span className="comm-hl-row comm-hl-row-3">Community.</span>
          </h1>

          <div className="comm-bento-stage">
            {/* Left Floating Bento UI Cards */}
            <div className="comm-bento-mockup">
              {/* Main Dashboard Card */}
              <div className="comm-dash-main">
                <div className="comm-dash-left">
                  <div className="comm-dash-avatars">
                    <img src={member1Img} alt="" />
                    <img src={member2Img} alt="" />
                    <img src={member3Img} alt="" />
                    <span className="comm-dash-count">+15K</span>
                  </div>

                  <div className="comm-dash-stats">
                    <div className="comm-stat-row">
                      <div className="comm-stat-block">
                        <span className="comm-stat-label">New members</span>
                        <div className="comm-stat-val">
                          +55
                          <svg
                            width="20"
                            height="12"
                            viewBox="0 0 20 12"
                            fill="none"
                            aria-hidden="true"
                          >
                            <path
                              d="M1 10.5L6.5 5.5L10.5 8L18.5 1.5M18.5 1.5H14.5M18.5 1.5V5.5"
                              stroke="#0331d0"
                              strokeWidth="1.8"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </div>
                      </div>
                      <div className="comm-skeleton-group" aria-hidden="true">
                        <span className="comm-skel comm-skel-lg" />
                        <span className="comm-skel comm-skel-sm" />
                      </div>
                    </div>

                    <div className="comm-stat-row comm-stat-row-bottom">
                      <div className="comm-skeleton-group" aria-hidden="true">
                        <span className="comm-skel comm-skel-md" />
                        <span className="comm-skel comm-skel-lg" />
                      </div>
                      <div className="comm-stat-block">
                        <span className="comm-stat-label">New messages</span>
                        <div className="comm-stat-val">+29,127</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="comm-dash-spaces">
                  <p className="comm-spaces-title">Top Rooms</p>
                  <div className="comm-space-pill">
                    <span className="comm-space-dot dot-blue">#</span>
                    <span>jobs-and-gigs</span>
                  </div>
                  <div className="comm-space-pill is-ghost">
                    <span className="comm-space-dot dot-indigo">₹</span>
                    <span className="comm-skel comm-skel-pill" aria-hidden="true" />
                  </div>
                  <div className="comm-space-pill">
                    <span className="comm-space-dot dot-wa">⚡</span>
                    <span>funding-alerts</span>
                  </div>
                  <div className="comm-space-pill is-ghost" aria-hidden="true">
                    <span className="comm-skel comm-skel-full" />
                  </div>
                </div>
              </div>

              {/* Overlapping Bottom-Left Automated Message */}
              <div className="comm-dash-welcome">
                <p className="comm-welcome-kicker">Automated Message</p>
                <div className="comm-welcome-row">
                  <img src={member2Img} alt="" className="comm-welcome-img" />
                  <div>
                    <strong>Diya Patel</strong>
                    <p>
                      Hi builder 👋 welcome to our WhatsApp community — the best first step is to
                      join #jobs-and-gigs &amp; #funding!
                    </p>
                  </div>
                </div>
              </div>

              {/* Overlapping Bottom-Right Automations */}
              <div className="comm-dash-toggles">
                <p className="comm-toggles-title">Automations</p>
                <button
                  type="button"
                  className="comm-toggle-item"
                  onClick={() =>
                    setAlertToggles((prev) => ({ ...prev, jobs: !prev.jobs }))
                  }
                >
                  <span className="comm-toggle-badge badge-dark">J</span>
                  <span className="comm-toggle-name">Job Alerts</span>
                  <span className={cn("comm-switch", alertToggles.jobs && "on")} />
                </button>
                <button
                  type="button"
                  className="comm-toggle-item is-muted"
                  onClick={() =>
                    setAlertToggles((prev) => ({ ...prev, funding: !prev.funding }))
                  }
                >
                  <span className="comm-skel comm-skel-toggle" aria-hidden="true" />
                  <span className={cn("comm-switch", alertToggles.funding && "on")} />
                </button>
                <button
                  type="button"
                  className="comm-toggle-item"
                  onClick={() =>
                    setAlertToggles((prev) => ({ ...prev, help: !prev.help }))
                  }
                >
                  <span className="comm-toggle-badge badge-blue">F</span>
                  <span className="comm-toggle-name">Funding Flow</span>
                  <span className={cn("comm-switch", alertToggles.help && "on")} />
                </button>
              </div>
            </div>

            {/* Right Copy + Single Pill CTA */}
            <div className="comm-bento-copy">
              <p>
                The only WhatsApp network you need to find jobs, raise funding, get peer help, and
                grow your community.
              </p>

              <div className="comm-bento-ctas">
                <a
                  href={activeRoom.inviteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="comm-bento-cta-pill"
                >
                  JOIN WHATSAPP COMMUNITY <span>↗</span>
                </a>
                <button
                  type="button"
                  className="comm-bento-qr-link"
                  onClick={() => scrollToQr()}
                >
                  Scan QR Code ↓
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Marquee Ticker Strip */}
        <div className="comm-hero-ticker" aria-hidden="true">
          <div className="comm-ticker-track">
            {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
              <span key={`${item}-${idx}`} className="comm-ticker-item">
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 1.5 Dotted Transition + Quote + Overlapping Black Dual Bento Showcase */}
      <section className="comm-showcase-section">
        {/* Top Cascading Circle Dots Transition */}
        <div className="comm-dots-strip" aria-hidden="true">
          <svg viewBox="0 0 1200 110" preserveAspectRatio="none" className="comm-dots-svg">
            {Array.from({ length: 44 }).map((_, col) =>
              Array.from({ length: 4 }).map((__, row) => {
                // Organic cascading edge matching reference
                const show =
                  row < 2 ||
                  (row === 2 && (col % 3 !== 1 || (col >= 7 && col <= 11))) ||
                  (row === 3 && ((col >= 8 && col <= 10) || col === 21 || col === 35));
                if (!show) return null;
                const isSoftBlue = (col + row) % 7 === 0;
                const isPeriwinkle = (col * 3 + row) % 11 === 0;
                const fill = isSoftBlue
                  ? "#7ea3ff"
                  : isPeriwinkle
                    ? "#c7d6ff"
                    : "#000000";
                return (
                  <circle
                    key={`${col}-${row}`}
                    cx={14 + col * 27}
                    cy={12 + row * 24}
                    r={9.5}
                    fill={fill}
                  />
                );
              }),
            )}
          </svg>
        </div>

        <div className="comm-showcase-inner">
          {/* Quote + Left Stepping Avatars Row */}
          <Reveal className="comm-quote-band">
            <div className="comm-quote-avatars" aria-hidden="true">
              <span className="comm-q-av comm-q-av-1">
                <img src={member3Img} alt="" />
              </span>
              <span className="comm-q-av comm-q-av-2">
                <img src={member2Img} alt="" />
              </span>
              <span className="comm-q-av comm-q-av-3">
                <img src={member1Img} alt="" />
              </span>
            </div>

            <div className="comm-quote-copy">
              <blockquote>
                &ldquo;Viby Community gives founders and learners real job leads, startup funding
                connects, and instant peer help every single week.&rdquo;
              </blockquote>
              <div className="comm-quote-author">
                <strong>Het Chag</strong>
                <span>Founder, Viby Solution · Navsari</span>
              </div>
            </div>
          </Reveal>

          {/* Black Rounded Spotlight Container + Overlapping Dual Bento Cards */}
          <div className="comm-dark-showcase-wrap">
            <div className="comm-dark-box">
              {/* Top-Right Clover Group Cutout */}
              <div className="comm-clover-cluster" aria-hidden="true">
                <svg width="0" height="0" className="comm-clover-defs">
                  <defs>
                    <clipPath id="viby-clover-clip" clipPathUnits="objectBoundingBox">
                      <circle cx="0.28" cy="0.28" r="0.25" />
                      <circle cx="0.72" cy="0.28" r="0.25" />
                      <circle cx="0.28" cy="0.72" r="0.25" />
                      <circle cx="0.72" cy="0.72" r="0.25" />
                    </clipPath>
                  </defs>
                </svg>

                <div className="comm-clover-masked">
                  <img src={member2Img} alt="" className="comm-clover-person person-left" />
                  <img src={member3Img} alt="" className="comm-clover-person person-center" />
                  <img src={member1Img} alt="" className="comm-clover-person person-right" />
                </div>

                <svg viewBox="0 0 200 200" className="comm-clover-star">
                  <path
                    d="M100 79 Q104.5 95.5 121 100 Q104.5 104.5 100 121 Q95.5 104.5 79 100 Q95.5 95.5 100 79 Z"
                    fill="#ffffff"
                  />
                </svg>
              </div>

              <h2 className="comm-dark-box-heading">
                <span className="comm-word-periwinkle">Connect with builders</span>
                <br />
                <span className="comm-word-periwinkle">across jobs</span>{" "}
                <span className="comm-dark-inline-icon" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M4 17V9l8-4 8 4v8"
                      stroke="#111111"
                      strokeWidth="2.1"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path d="M9 17v-5h6v5" stroke="#0331d0" strokeWidth="2.1" />
                  </svg>
                </span>{" "}
                while we grow
                <br />
                together{" "}
                <span className="comm-dark-inline-icon icon-soft" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M12 20V10M12 10l4 4M12 10l-4 4M5 6h14"
                      stroke="#0331d0"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>{" "}
                in the background.
              </h2>
            </div>

            {/* Two Overlapping Feature Bento Cards */}
            <div className="comm-dual-grid">
              {/* Left Card */}
              <Reveal className="comm-dual-card">
                <div className="comm-dual-copy">
                  <h3>Never miss real openings.</h3>
                  <p>
                    Start conversations with hiring startups, get paid freelance projects, and unlock
                    direct internships posted in real time on WhatsApp.
                  </p>
                  <button
                    type="button"
                    className="comm-dual-link"
                    onClick={() => scrollToQr("jobs")}
                  >
                    Explore Jobs Room <span aria-hidden="true">···</span>
                  </button>
                </div>

                <div className="comm-dual-ui-left">
                  <div className="comm-mini-school-card">
                    <div className="comm-mini-photo-wrap">
                      <span className="comm-mini-photo-bg" aria-hidden="true" />
                      <img src={member2Img} alt="" />
                      <img src={member3Img} alt="" />
                    </div>
                    <div className="comm-mini-card-body">
                      <strong>Viby Jobs &amp; Gigs</strong>
                      <span className="comm-skel comm-skel-title-bar" aria-hidden="true" />

                      <div className="comm-mini-meta-grid">
                        <div>
                          <span className="comm-mini-members">1,200+ members</span>
                          <span className="comm-skel comm-skel-md" aria-hidden="true" />
                        </div>
                        <div className="comm-mini-right-skels" aria-hidden="true">
                          <span className="comm-skel comm-skel-md" />
                          <span className="comm-skel comm-skel-sm" />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="comm-mini-checklist-card">
                    <div className="comm-chk-row is-ghost" aria-hidden="true">
                      <span className="comm-chk-dot dot-blue">V</span>
                      <span className="comm-skel comm-skel-pill" />
                    </div>
                    <div className="comm-chk-row">
                      <img src={member1Img} alt="" className="comm-chk-av" />
                      <span>DM @het_chag</span>
                      <span className="comm-chk-mark">✓</span>
                    </div>
                    <div className="comm-chk-row is-ghost" aria-hidden="true">
                      <span className="comm-chk-dot dot-blank" />
                      <span className="comm-skel comm-skel-pill" />
                    </div>
                    <div className="comm-chk-row">
                      <span className="comm-chk-dot dot-indigo">#</span>
                      <span>#jobs-and-gigs</span>
                      <span className="comm-chk-mark">✓</span>
                    </div>
                    <div className="comm-chk-actions" aria-hidden="true">
                      <span className="comm-chk-action-btn">
                        <svg width="11" height="11" viewBox="0 0 24 24" fill="none">
                          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2.1" />
                          <path d="M12 7v5l3 2" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
                        </svg>
                      </span>
                      <span className="comm-chk-action-btn">
                        <svg width="11" height="11" viewBox="0 0 24 24" fill="none">
                          <path
                            d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7Z"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                    </div>
                  </div>
                </div>
              </Reveal>

              {/* Right Card */}
              <Reveal delay={1} className="comm-dual-card">
                <div className="comm-dual-ui-right">
                  <div className="comm-tiles-2x2">
                    <div className="comm-tile-card">
                      <span className="comm-tile-dot dot-blue">F:</span>
                      <div className="comm-tile-text">
                        <span className="comm-tile-label">Funding Alerts</span>
                        <span className="comm-skel comm-skel-md" aria-hidden="true" />
                      </div>
                      <span className="comm-tile-chk">✓</span>
                    </div>
                    <div className="comm-tile-card" aria-hidden="true">
                      <span className="comm-tile-dot dot-dark">G</span>
                      <div className="comm-tile-text">
                        <span className="comm-skel comm-skel-sm" />
                        <span className="comm-skel comm-skel-lg" />
                      </div>
                      <span className="comm-tile-chk">✓</span>
                    </div>
                    <div className="comm-tile-card" aria-hidden="true">
                      <span className="comm-tile-dot dot-indigo">AI</span>
                      <div className="comm-tile-text">
                        <span className="comm-skel comm-skel-lg" />
                        <span className="comm-skel comm-skel-md" />
                      </div>
                      <span className="comm-tile-chk">✓</span>
                    </div>
                    <div className="comm-tile-card">
                      <span className="comm-tile-dot dot-periwinkle">C</span>
                      <div className="comm-tile-text">
                        <span className="comm-tile-label">#founder-circle</span>
                        <span className="comm-skel comm-skel-sm" aria-hidden="true" />
                      </div>
                      <span className="comm-tile-chk">✓</span>
                    </div>
                  </div>

                  <div className="comm-join-bar">
                    <div className="comm-join-bar-left">
                      <div className="comm-dash-avatars">
                        <img src={member1Img} alt="" />
                        <img src={member2Img} alt="" />
                        <img src={member3Img} alt="" />
                      </div>
                      <strong>+25</strong>
                    </div>
                    <button
                      type="button"
                      className="comm-join-bar-btn"
                      onClick={() => scrollToQr("funding")}
                    >
                      JOIN
                    </button>
                  </div>
                </div>

                <div className="comm-dual-copy comm-dual-copy-bottom">
                  <h3>Funding, help &amp; quick rooms.</h3>
                  <p>
                    Automatically enter startup funding chats, peer code debugging threads, and
                    Navsari/Surat founder circles without lifting a finger.
                  </p>
                  <button
                    type="button"
                    className="comm-dual-link"
                    onClick={() => scrollToQr("funding")}
                  >
                    Scan Room QR <span aria-hidden="true">···</span>
                  </button>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Three-Card Community Insights & Hub Bento Grid */}
      <section className="comm-peek-section">
        <div className="comm-peek-container">
          {/* Wide Full-Width Top Bento Card */}
          <Reveal className="comm-peek-wide">
            <div className="comm-peek-copy">
              <h2>Take a peek around.</h2>
              <p>
                Peruse live activity from job boards, startup funding threads, and peer help rooms
                to see how builders learn, ship, and grow together.
              </p>
              <button
                type="button"
                className="comm-dual-link"
                onClick={() => scrollToQr("all")}
              >
                Explore All Rooms <span aria-hidden="true">···</span>
              </button>
            </div>

            <div className="comm-peek-visual" aria-hidden="true">
              {/* Vertical dashed lines + black sweeping bezier curve */}
              <svg
                viewBox="0 0 560 280"
                fill="none"
                preserveAspectRatio="none"
                className="comm-peek-curve-svg"
              >
                <line x1="120" y1="0" x2="120" y2="280" stroke="rgba(17,17,17,0.16)" strokeWidth="1" strokeDasharray="2 3" />
                <line x1="280" y1="0" x2="280" y2="280" stroke="rgba(17,17,17,0.16)" strokeWidth="1" strokeDasharray="2 3" />
                <line x1="440" y1="0" x2="440" y2="280" stroke="rgba(17,17,17,0.16)" strokeWidth="1" strokeDasharray="2 3" />
                <path
                  d="M42 280 C92 178, 175 170, 212 195 C255 224, 286 155, 342 152 C408 148, 466 196, 514 82"
                  stroke="#111111"
                  strokeWidth="4.2"
                  strokeLinecap="round"
                />
              </svg>

              {/* Floating # Badges & Soft Nodes */}
              <span className="comm-float-hash hash-top">#</span>
              <span className="comm-float-hash hash-btm">#</span>

              {/* Card A: Top Center-Left (550 New Members) */}
              <div className="comm-peek-node node-members">
                <span className="comm-node-label">New members</span>
                <div className="comm-node-big">
                  <strong>550</strong>
                  <svg width="22" height="14" viewBox="0 0 22 14" fill="none">
                    <path
                      d="M1 12L7 6.5L11.5 9.5L20.5 1.5M20.5 1.5H16M20.5 1.5V6"
                      stroke="#0331d0"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <div className="comm-node-avatars">
                  <span className="comm-n-av ring-blue"><img src={member2Img} alt="" /></span>
                  <span className="comm-n-av ring-soft"><img src={member3Img} alt="" /></span>
                  <span className="comm-n-av ring-periwinkle"><img src={member1Img} alt="" /></span>
                  <span className="comm-n-av ring-soft"><img src={member2Img} alt="" /></span>
                </div>
              </div>

              {/* Card B: Bottom-Left (+8,173 New Messages) */}
              <div className="comm-peek-node node-messages">
                <div className="comm-node-top-row">
                  <span className="comm-node-ico ico-blue">W</span>
                  <div className="comm-node-skels">
                    <span className="comm-skel comm-skel-md" />
                    <span className="comm-skel comm-skel-sm" />
                  </div>
                </div>
                <span className="comm-node-label">New messages</span>
                <strong className="comm-node-mid">+8,173</strong>
              </div>

              {/* Small Floating Rocket/Spark Badge */}
              <span className="comm-float-circle circle-left">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M5 12h14M12 5l7 7-7 7" stroke="#111111" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>

              {/* Card C: Center-Right (305 Job placements / 1.2K Active) */}
              <div className="comm-peek-node node-enroll">
                <div className="comm-node-split">
                  <span className="comm-node-ico ico-wa">J:</span>
                  <div>
                    <span className="comm-node-label">Job referrals</span>
                    <strong className="comm-node-sm-val">305</strong>
                    <span className="comm-node-label">Active builders</span>
                    <strong className="comm-node-sm-val">1.2K</strong>
                  </div>
                </div>
              </div>

              {/* Small Floating Bolt Badge */}
              <span className="comm-float-circle circle-right">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8Z" stroke="#0331d0" strokeWidth="2" strokeLinejoin="round" fill="#ffffff" />
                </svg>
              </span>

              {/* Card D: Top-Right (+291 New Builders) */}
              <div className="comm-peek-node node-discord">
                <div className="comm-node-split">
                  <span className="comm-node-ico ico-indigo">₹</span>
                  <div>
                    <span className="comm-node-label">Funding leads</span>
                    <strong className="comm-node-sm-val">+291</strong>
                    <span className="comm-skel comm-skel-sm" />
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Two Equal-Width Bottom Bento Cards */}
          <div className="comm-peek-bottom-grid">
            {/* Bottom-Left Card: Gather Everything Under One Roof */}
            <Reveal className="comm-peek-half">
              <div className="comm-roof-ui">
                <div className="comm-roof-card">
                  <div className="comm-roof-icons" aria-hidden="true">
                    <span className="comm-roof-badge badge-dark">#</span>
                    <span className="comm-roof-badge badge-indigo is-selected">W</span>
                    <span className="comm-roof-badge badge-blue">J:</span>
                    <span className="comm-roof-badge badge-periwinkle">C</span>
                    <span className="comm-roof-badge badge-dark">₹</span>
                    <span className="comm-roof-badge badge-ghost" />
                    <span className="comm-roof-badge badge-ghost" />
                  </div>

                  <div className="comm-roof-profile">
                    <div className="comm-roof-person">
                      <img src={member2Img} alt="" />
                      <div>
                        <span>Name</span>
                        <strong>Diya Patel</strong>
                      </div>
                    </div>
                    <div>
                      <span>Messages</span>
                      <strong>9,127</strong>
                    </div>
                    <div>
                      <span>Helpful</span>
                      <strong>872 👍 🚀 ⚡</strong>
                    </div>
                  </div>
                </div>

                <div className="comm-roof-engage">
                  <div className="comm-roof-skel-col" aria-hidden="true">
                    <span className="comm-skel comm-skel-md" />
                    <span className="comm-skel comm-skel-sm" />
                  </div>
                  <div className="comm-engage-center">
                    <span>Engagement</span>
                    <strong>
                      High{" "}
                      <svg width="16" height="10" viewBox="0 0 18 12" fill="none">
                        <path d="M1 10L6 5.5L10 8L16.5 1.5M16.5 1.5H13M16.5 1.5V5" stroke="#0331d0" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </strong>
                  </div>
                  <div className="comm-roof-skel-col align-right" aria-hidden="true">
                    <span className="comm-skel comm-skel-lg" />
                    <span className="comm-skel comm-skel-md" />
                  </div>
                </div>
              </div>

              <div className="comm-peek-copy-sm">
                <h3>Gather everything you need under one roof.</h3>
                <p>
                  Access job alerts, startup funding updates, tech troubleshooting, and peer
                  profiles cleanly in one curated WhatsApp network.
                </p>
                <button
                  type="button"
                  className="comm-dual-link"
                  onClick={() => scrollToQr("all")}
                >
                  Open Hub QR <span aria-hidden="true">···</span>
                </button>
              </div>
            </Reveal>

            {/* Bottom-Right Card: Declunkify / Zero Noise */}
            <Reveal delay={1} className="comm-peek-half">
              <div className="comm-peek-copy-sm">
                <h3>Zero noise. Pure signal.</h3>
                <p>
                  Skip cluttered group chats. Track real opportunities across jobs, funding,
                  mentorship, and builder networking effortlessly.
                </p>
                <button
                  type="button"
                  className="comm-dual-link"
                  onClick={() => scrollToQr("networking")}
                >
                  Join Networking <span aria-hidden="true">···</span>
                </button>
              </div>

              <div className="comm-declunk-grid">
                {/* Left Column: Most Active */}
                <div className="comm-declunk-card">
                  <div className="comm-declunk-tabs">
                    <span className="is-active">Most Active</span>
                    <span className="comm-skel comm-skel-sm" aria-hidden="true" />
                  </div>

                  <div className="comm-active-list">
                    <div className="comm-active-row">
                      <span className="comm-act-av ring-soft">
                        <img src={member1Img} alt="" />
                      </span>
                      <div>
                        <strong>Het Chag</strong>
                        <span className="comm-skel comm-skel-md" aria-hidden="true" />
                      </div>
                    </div>

                    <div className="comm-active-row">
                      <span className="comm-act-av ring-blue">
                        <img src={member3Img} alt="" />
                      </span>
                      <div>
                        <strong>Rohan Desai</strong>
                        <span className="comm-act-role">AI &amp; Full-Stack</span>
                      </div>
                    </div>

                    <div className="comm-active-row">
                      <span className="comm-act-av ring-soft">
                        <img src={member2Img} alt="" />
                      </span>
                      <div>
                        <span className="comm-skel comm-skel-md" aria-hidden="true" />
                        <span className="comm-act-role">Creative &amp; UI/UX</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Column: Popular Days + Growth Chart */}
                <div className="comm-declunk-stack">
                  <div className="comm-declunk-card">
                    <span className="comm-declunk-label">Popular Days</span>
                    <div className="comm-bars-row" aria-hidden="true">
                      <span style={{ height: "28%" }} />
                      <span style={{ height: "42%" }} />
                      <span style={{ height: "38%" }} />
                      <span style={{ height: "62%" }} />
                      <span className="is-peak" style={{ height: "94%" }} />
                      <span style={{ height: "68%" }} />
                      <span style={{ height: "24%" }} />
                    </div>
                  </div>

                  <div className="comm-declunk-card">
                    <span className="comm-declunk-label">New Builders Weekly</span>
                    <div className="comm-growth-val">
                      <strong>+1.2K</strong>
                      <svg width="16" height="10" viewBox="0 0 18 12" fill="none">
                        <path d="M1 10L6 5.5L10 8L16.5 1.5M16.5 1.5H13M16.5 1.5V5" stroke="#0331d0" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                    <svg viewBox="0 0 180 46" fill="none" className="comm-spark-svg" aria-hidden="true">
                      <line x1="25" y1="0" x2="25" y2="46" stroke="#eceff4" strokeWidth="1" />
                      <line x1="65" y1="0" x2="65" y2="46" stroke="#eceff4" strokeWidth="1" />
                      <line x1="105" y1="0" x2="105" y2="46" stroke="#eceff4" strokeWidth="1" />
                      <line x1="145" y1="0" x2="145" y2="46" stroke="#eceff4" strokeWidth="1" />
                      <path
                        d="M2 40 L28 32 L54 37 L82 22 L106 28 L132 18 L156 26 L178 14"
                        stroke="#c7d6ff"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M2 36 L26 24 L52 33 L78 16 L104 26 L130 12 L154 20 L178 4"
                        stroke="#0331d0"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4. Bottom Patterned Discovery + React QR Code Join Section */}
      <section id="community-qr-join" className="section comm-qr-section">
        <div className="comm-qr-bg-grid" aria-hidden="true">
          <div className="comm-bg-card" />
          <div className="comm-bg-card" />
          <div className="comm-bg-card" />
          <div className="comm-bg-card" />
          <div className="comm-bg-card" />
          <div className="comm-bg-card" />
        </div>

        <Reveal className="comm-qr-center">
          <span className="team-pill">WhatsApp Community · React QR</span>
          <h2 className="comm-section-heading">
            Scan &amp; join on <span>WhatsApp.</span>
          </h2>
          <p className="comm-qr-sub">
            Switch between rooms below, scan the live React QR code with your phone camera, or click
            directly to enter.
          </p>

          {/* Room Tabs */}
          <div className="comm-qr-tabs" role="tablist" aria-label="WhatsApp Community Rooms">
            {WHATSAPP_ROOMS.map((room) => (
              <button
                key={room.id}
                type="button"
                role="tab"
                aria-selected={room.id === activeRoom.id}
                className={cn("comm-qr-tab", room.id === activeRoom.id && "active")}
                onClick={() => setSelectedRoomId(room.id)}
              >
                {room.label}
              </button>
            ))}
          </div>

          {/* React QR Card */}
          <div className="comm-qr-card">
            <div className="comm-qr-code-frame">
              <QRCodeSVG
                value={activeRoom.inviteUrl}
                size={176}
                level="M"
                bgColor="#ffffff"
                fgColor="#02249a"
                title={`Scan to join ${activeRoom.title} on WhatsApp`}
              />
            </div>

            <div className="comm-qr-info">
              <div className="comm-qr-meta-row">
                <span className="comm-wa-dot" aria-hidden="true" />
                <span>{activeRoom.members}</span>
              </div>
              <h3>{activeRoom.title}</h3>
              <p>{activeRoom.desc}</p>

              <div className="comm-qr-btns">
                <a
                  href={activeRoom.inviteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button button-blue comm-primary-btn"
                >
                  Open in WhatsApp <span>↗</span>
                </a>
                <button type="button" className="comm-btn-copy" onClick={handleCopyInvite}>
                  {copiedUrl ? "Link Copied ✓" : "Copy Invite Link"}
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
