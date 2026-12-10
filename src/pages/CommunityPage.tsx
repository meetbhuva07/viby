import { useEffect, useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { ArrowUpRight, Building2, Wrench } from "lucide-react";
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
  inviteUrl: string;
}

const WHATSAPP_ROOMS: WhatsAppRoom[] = [
  {
    id: "all",
    chip: "#all-community",
    label: "All Community",
    title: "Viby Builders Hub",
    desc: "Main WhatsApp announcement hub for jobs, funding drops, AMAs & member introductions.",
    inviteUrl: "https://chat.whatsapp.com/VibyBuildersCommunity",
  },
  {
    id: "jobs",
    chip: "#jobs-and-gigs",
    label: "Jobs & Gigs",
    title: "Jobs & Freelance Room",
    desc: "Verified internships, startup openings & paid freelance projects straight from founders.",
    inviteUrl: "https://chat.whatsapp.com/VibyJobsAndGigs",
  },
  {
    id: "funding",
    chip: "#funding-alerts",
    label: "Funding",
    title: "Startup Funding & Grants",
    desc: "Angel connects, grant alerts, pitch deck reviews & co-founder matching for early builders.",
    inviteUrl: "https://chat.whatsapp.com/VibyFundingCircle",
  },
  {
    id: "networking",
    chip: "#help-and-networking",
    label: "Help & Networking",
    title: "Helping & Networking Room",
    desc: "Fast tech & UI troubleshooting, AI toolkits, Navsari/Surat meetups & peer support.",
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
  const [showQrModal, setShowQrModal] = useState(false);
  const [stepWelcomeOn, setStepWelcomeOn] = useState(true);
  const [alertToggles, setAlertToggles] = useState({
    jobs: true,
    funding: false,
    help: true,
  });

  useEffect(() => {
    if (!showQrModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setShowQrModal(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [showQrModal]);

  const activeRoom =
    WHATSAPP_ROOMS.find((room) => room.id === selectedRoomId) ?? WHATSAPP_ROOMS[0];

  const handleCopyInvite = () => {
    navigator.clipboard?.writeText(activeRoom.inviteUrl).catch(() => {});
    setCopiedUrl(true);
    window.setTimeout(() => setCopiedUrl(false), 2000);
  };

  const scrollToQr = (roomId?: string) => {
    if (roomId) setSelectedRoomId(roomId);
    setShowQrModal(true);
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
                              stroke="#022fd1"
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
                  Scan QR Code ↗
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
        {/* Top Cascading Halftone Circle Dots Transition */}
        <div className="comm-dots-strip" aria-hidden="true">
          <svg
            viewBox="0 0 1400 142"
            preserveAspectRatio="xMidYMin slice"
            className="comm-dots-svg"
          >
            {Array.from({ length: 50 }).map((_, col) =>
              Array.from({ length: 5 }).map((__, row) => {
                const show =
                  row < 2 ||
                  (row === 2 &&
                    col !== 3 &&
                    col !== 8 &&
                    col !== 15 &&
                    col !== 23 &&
                    col !== 31 &&
                    col !== 39 &&
                    col !== 46) ||
                  (row === 3 &&
                    (col === 10 ||
                      col === 11 ||
                      col === 20 ||
                      col === 28 ||
                      col === 41 ||
                      col === 42)) ||
                  (row === 4 && (col === 11 || col === 21 || col === 42));
                if (!show) return null;
                const isPrimary =
                  row > 0 &&
                  ((row === 1 && (col === 16 || col === 31)) ||
                    (row === 2 && (col === 18 || col === 43)) ||
                    (row === 3 && col === 28));
                const isSecondary =
                  row > 0 &&
                  ((row === 1 && (col === 6 || col === 22 || col === 44)) ||
                    (row === 2 && (col === 2 || col === 9 || col === 26 || col === 34)) ||
                    (row === 3 && (col === 10 || col === 20)) ||
                    (row === 4 && col === 42));
                const fill =
                  row === 0
                    ? "#000000"
                    : isPrimary
                      ? "#022fd1"
                      : isSecondary
                        ? "#7da2ff"
                        : "#000000";
                return (
                  <circle
                    key={`top-dot-${col}-${row}`}
                    cx={14 + col * 28}
                    cy={14 + row * 28}
                    r={13.8}
                    fill={fill}
                  />
                );
              }),
            )}
          </svg>
        </div>

        <div className="comm-showcase-inner">
          {/* Quote + Left Orbital Staggered Avatars Row */}
          <Reveal className="comm-quote-band">
            <div className="comm-quote-avatars" aria-hidden="true">
              <div className="comm-q-av comm-q-av-1">
                <svg viewBox="0 0 64 64" className="comm-q-ring" fill="none">
                  <circle cx="32" cy="32" r="29" stroke="#7da2ff" strokeWidth="1.6" />
                </svg>
                <div className="comm-q-av-img">
                  <img src={member3Img} alt="" />
                </div>
              </div>

              <div className="comm-q-av comm-q-av-2">
                <svg viewBox="0 0 82 82" className="comm-q-ring" fill="none">
                  <circle
                    cx="41"
                    cy="41"
                    r="38"
                    stroke="#022fd1"
                    strokeWidth="1.6"
                    strokeDasharray="165 75"
                    strokeLinecap="round"
                  />
                </svg>
                <div className="comm-q-av-img">
                  <img src={member2Img} alt="" />
                </div>
              </div>

              <div className="comm-q-av comm-q-av-3">
                <svg viewBox="0 0 110 110" className="comm-q-ring" fill="none">
                  <circle
                    cx="55"
                    cy="55"
                    r="51"
                    stroke="#111111"
                    strokeWidth="1.8"
                    strokeDasharray="240 90"
                    strokeLinecap="round"
                  />
                </svg>
                <div className="comm-q-av-img">
                  <img src={member1Img} alt="" />
                </div>
              </div>
            </div>

            <div className="comm-quote-copy">
              <blockquote>
                Viby gives us the tools to make intelligent builder connections and unlock real
                opportunities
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
              {/* Top-Right 4-Circle Clover Cutout */}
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
                <span className="comm-word-primary">Connect with your</span>
                <br />
                <span className="comm-word-primary">community</span>{" "}
                <span className="comm-dark-inline-icon" aria-hidden="true">
                  <Building2 className="comm-dark-react-ico" strokeWidth={2.2} />
                </span>{" "}
                while we get
                <br />
                busy{" "}
                <span className="comm-dark-inline-icon icon-soft" aria-hidden="true">
                  <Wrench className="comm-dark-react-ico" strokeWidth={2.2} />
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
                    Explore Jobs Room{" "}
                    <span className="comm-dual-link-badge" aria-hidden="true">
                      <ArrowUpRight className="comm-dual-link-ico" strokeWidth={2.4} />
                    </span>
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
                    Scan Room QR{" "}
                    <span className="comm-dual-link-badge" aria-hidden="true">
                      <ArrowUpRight className="comm-dual-link-ico" strokeWidth={2.4} />
                    </span>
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
                Explore All Rooms{" "}
                <span className="comm-dual-link-badge" aria-hidden="true">
                  <ArrowUpRight className="comm-dual-link-ico" strokeWidth={2.4} />
                </span>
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
                      stroke="#022fd1"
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
                  <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8Z" stroke="#022fd1" strokeWidth="2" strokeLinejoin="round" fill="#ffffff" />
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
                  Open Hub QR{" "}
                  <span className="comm-dual-link-badge" aria-hidden="true">
                    <ArrowUpRight className="comm-dual-link-ico" strokeWidth={2.4} />
                  </span>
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
                  Join Networking{" "}
                  <span className="comm-dual-link-badge" aria-hidden="true">
                    <ArrowUpRight className="comm-dual-link-ico" strokeWidth={2.4} />
                  </span>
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
                        <path d="M1 10L6 5.5L10 8L16.5 1.5M16.5 1.5H13M16.5 1.5V5" stroke="#022fd1" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                    <svg viewBox="0 0 180 46" fill="none" className="comm-spark-svg" aria-hidden="true">
                      <line x1="25" y1="0" x2="25" y2="46" stroke="#eceff4" strokeWidth="1" />
                      <line x1="65" y1="0" x2="65" y2="46" stroke="#eceff4" strokeWidth="1" />
                      <line x1="105" y1="0" x2="105" y2="46" stroke="#eceff4" strokeWidth="1" />
                      <line x1="145" y1="0" x2="145" y2="46" stroke="#eceff4" strokeWidth="1" />
                      <path
                        d="M2 40 L28 32 L54 37 L82 22 L106 28 L132 18 L156 26 L178 14"
                        stroke="#7da2ff"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M2 36 L26 24 L52 33 L78 16 L104 26 L130 12 L154 20 L178 4"
                        stroke="#022fd1"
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

      {/* 3. Staggered Pastel-Blue Builder Testimonials Section */}
      <section className="comm-love-section">
        <div className="comm-love-scallop" aria-hidden="true" />

        <div className="comm-love-inner">
          {/* Top Row: Mega Heading (2 cols) + Card 1 (Right Col) */}
          <div className="comm-love-top-grid">
            <Reveal className="comm-love-heading-wrap">
              <h2 className="comm-love-heading">
                <span className="comm-love-line-1">Our</span>
                <span className="comm-love-line-2">members</span>
                <span className="comm-love-line-3">
                  l
                  <span className="comm-love-badge" aria-hidden="true">
                    <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M12 20.5s-6.5-4.35-8.5-8.2C1.9 9.2 3.7 5.5 7.2 5.5c2 0 3.5 1.1 4.8 2.6 1.3-1.5 2.8-2.6 4.8-2.6 3.5 0 5.3 3.7 3.7 6.8-2 3.85-8.5 8.2-8.5 8.2Z"
                        fill="#022fd1"
                        stroke="#ffffff"
                        strokeWidth="1.5"
                      />
                    </svg>
                  </span>
                  ve us.
                </span>
              </h2>
            </Reveal>

            <Reveal delay={1} className="comm-love-card">
              <div className="comm-love-author">
                <span className="comm-love-av">
                  <img src={member2Img} alt="" />
                </span>
                <div>
                  <strong>Diya Patel</strong>
                  <span>Creative &amp; UI/UX Lead · Viby</span>
                </div>
              </div>
              <p>
                Viby Community is built around real builder connection — it helps interns land paid
                gigs faster while growing meaningful mentorship and peer energy every day.
              </p>
            </Reveal>
          </div>

          {/* Lower Row: 3 Staggered Columns */}
          <div className="comm-love-bottom-grid">
            {/* Column 1: 2 Stacked Cards */}
            <div className="comm-love-col-left">
              <Reveal className="comm-love-card">
                <div className="comm-love-author">
                  <span className="comm-love-av">
                    <img src={member3Img} alt="" />
                  </span>
                  <div>
                    <strong>Kavya Shah</strong>
                    <span>Brand Strategist · Kizzo</span>
                  </div>
                </div>
                <p>
                  A high-signal WhatsApp circle run by driven builders.{" "}
                  <button
                    type="button"
                    className="comm-love-inline-link"
                    onClick={() => scrollToQr("jobs")}
                  >
                    Explore Jobs
                  </button>
                </p>
              </Reveal>

              <Reveal delay={1} className="comm-love-card">
                <div className="comm-love-author">
                  <span className="comm-love-av">
                    <img src={member1Img} alt="" />
                  </span>
                  <div>
                    <strong>Yash Solanki</strong>
                    <span>Founder · D2C Ventures</span>
                  </div>
                </div>
                <p>
                  Viby helps me meet vetted developers, designers, and early hires straight inside
                  one active circle — the team energy is INCREDIBLE!
                </p>
              </Reveal>
            </div>

            {/* Column 2: Middle Staggered Card */}
            <div className="comm-love-col-mid">
              <Reveal delay={1} className="comm-love-card">
                <div className="comm-love-author">
                  <span className="comm-love-av">
                    <img src={member3Img} alt="" />
                  </span>
                  <div>
                    <strong>Rohan Desai</strong>
                    <span>AI &amp; Full-Stack Lead · Aijamin</span>
                  </div>
                </div>
                <p>
                  The peer helping room unblocks tough React bugs and AI workflows in minutes
                  instead of days.
                </p>
              </Reveal>
            </div>

            {/* Column 3: Right Staggered Card */}
            <div className="comm-love-col-right">
              <Reveal delay={2} className="comm-love-card">
                <div className="comm-love-author">
                  <span className="comm-love-av">
                    <img src={member2Img} alt="" />
                  </span>
                  <div>
                    <strong>Meera Joshi</strong>
                    <span>Product Mentor · Viby Academy</span>
                  </div>
                </div>
                <p>
                  Our cohort members got connected to 50+ warm founder intros in weeks.{" "}
                  <button
                    type="button"
                    className="comm-love-inline-link"
                    onClick={() => scrollToQr("funding")}
                  >
                    Join Circle
                  </button>
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 3.5 Integrations Dark Bento Block */}
      <section className="comm-int-section">
        <div className="comm-int-ticker" aria-hidden="true">
          <div className="comm-ticker-track">
            {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
              <span key={`int-${item}-${idx}`} className="comm-int-ticker-item">
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="comm-int-stage">
          <div className="comm-int-box-wrap">
            <Reveal className="comm-int-box">
              <div className="comm-int-header">
                <h2>
                  <span className="comm-word-periwinkle">Integrations</span>
                  <br />
                  We&rsquo;ve got &rsquo;em
                </h2>
                <p>
                  Don&rsquo;t worry, we connect smoothly with the tools and platforms builders are
                  already using.
                </p>
              </div>

              <div className="comm-int-grid">
                {/* 1. Notion */}
                <div className="comm-int-card">
                  <div className="comm-int-tile tile-navy">
                    <span className="comm-int-wordmark ls-wide">NOTION</span>
                  </div>
                  <div className="comm-int-meta">
                    <strong>Notion</strong>
                    <span>Funding Lists &amp; Playbooks</span>
                  </div>
                </div>

                {/* 2. WhatsApp */}
                <div className="comm-int-card">
                  <div className="comm-int-tile tile-emerald">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path
                        d="M12 21c4.97 0 9-3.82 9-8.5S16.97 4 12 4 3 7.82 3 12.5c0 1.98.72 3.8 1.93 5.24L4 21l3.6-.88c1.32.57 2.82.88 4.4.88Z"
                        stroke="#ffffff"
                        strokeWidth="2.1"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span className="comm-int-wordmark">WhatsApp</span>
                  </div>
                  <div className="comm-int-meta">
                    <strong>WhatsApp</strong>
                    <span>Daily Builder Rooms</span>
                  </div>
                </div>

                {/* 3. Google */}
                <div className="comm-int-card">
                  <div className="comm-int-tile tile-light">
                    <span className="comm-google-word" aria-label="Google">
                      <span className="g-blue">G</span>
                      <span className="g-red">o</span>
                      <span className="g-yellow">o</span>
                      <span className="g-blue">g</span>
                      <span className="g-green">l</span>
                      <span className="g-red">e</span>
                    </span>
                  </div>
                  <div className="comm-int-meta">
                    <strong>Google Workspace</strong>
                    <span>Live Meets &amp; Docs</span>
                  </div>
                </div>

                {/* 4. LinkedIn */}
                <div className="comm-int-card">
                  <div className="comm-int-tile tile-periwinkle">
                    <span className="comm-int-wordmark lg">LinkedIn</span>
                  </div>
                  <div className="comm-int-meta">
                    <strong>LinkedIn</strong>
                    <span>Hiring &amp; Warm Intros</span>
                  </div>
                </div>

                {/* 5. Figma */}
                <div className="comm-int-card">
                  <div className="comm-int-tile tile-viby">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <rect x="6" y="3" width="6" height="6" rx="3" fill="#ffffff" />
                      <rect x="12" y="3" width="6" height="6" rx="3" fill="#c7d6ff" />
                      <rect x="6" y="9" width="6" height="6" rx="3" fill="#c7d6ff" />
                      <circle cx="15" cy="12" r="3" fill="#ffffff" />
                      <path d="M6 18a3 3 0 0 1 3-3h3v3a3 3 0 0 1-6 0Z" fill="#ffffff" />
                    </svg>
                    <span className="comm-int-wordmark">Figma</span>
                  </div>
                  <div className="comm-int-meta">
                    <strong>Figma</strong>
                    <span>UI Critiques &amp; Kits</span>
                  </div>
                </div>

                {/* 6. Slack */}
                <div className="comm-int-card">
                  <div className="comm-int-tile tile-plum">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <rect x="4" y="10" width="5" height="2.4" rx="1.2" fill="#36c5f0" />
                      <rect x="10" y="4" width="2.4" height="5" rx="1.2" fill="#2eb67d" />
                      <rect x="15" y="11.6" width="5" height="2.4" rx="1.2" fill="#e01e5a" />
                      <rect x="11.6" y="15" width="2.4" height="5" rx="1.2" fill="#ecb22e" />
                    </svg>
                    <span className="comm-int-wordmark">slack</span>
                  </div>
                  <div className="comm-int-meta">
                    <strong>Slack</strong>
                    <span>Async Dev Channels</span>
                  </div>
                </div>

                {/* 7. GitHub */}
                <div className="comm-int-card">
                  <div className="comm-int-tile tile-teal">
                    <span className="comm-int-wordmark mono">github:live</span>
                  </div>
                  <div className="comm-int-meta">
                    <strong>GitHub</strong>
                    <span>Open Source &amp; Demos</span>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Bottom Cascading Dots Transition */}
            <div className="comm-dots-strip comm-dots-int" aria-hidden="true">
              <svg
                viewBox="0 0 1400 142"
                preserveAspectRatio="xMidYMin slice"
                className="comm-dots-svg"
              >
                {Array.from({ length: 50 }).map((_, col) =>
                  Array.from({ length: 5 }).map((__, row) => {
                    const show =
                      row < 2 ||
                      (row === 2 &&
                        col !== 4 &&
                        col !== 11 &&
                        col !== 17 &&
                        col !== 25 &&
                        col !== 33 &&
                        col !== 42) ||
                      (row === 3 &&
                        (col === 9 ||
                          col === 10 ||
                          col === 22 ||
                          col === 31 ||
                          col === 44)) ||
                      (row === 4 && (col === 10 || col === 23 || col === 44));
                    if (!show) return null;
                    const isPrimary =
                      row > 0 &&
                      ((row === 1 && (col === 16 || col === 32)) ||
                        (row === 2 && (col === 19 || col === 43)) ||
                        (row === 3 && col === 31));
                    const isSecondary =
                      row > 0 &&
                      ((row === 1 && (col === 7 || col === 24 || col === 45)) ||
                        (row === 2 && (col === 3 || col === 8 || col === 29 || col === 36)) ||
                        (row === 3 && (col === 9 || col === 22)) ||
                        (row === 4 && col === 44));
                    const fill =
                      row === 0
                        ? "#000000"
                        : isPrimary
                          ? "#022fd1"
                          : isSecondary
                            ? "#7da2ff"
                            : "#000000";
                    return (
                      <circle
                        key={`int-dot-${col}-${row}`}
                        cx={14 + col * 28}
                        cy={14 + row * 28}
                        r={13.8}
                        fill={fill}
                      />
                    );
                  }),
                )}
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Here's How It Works 3-Step Section */}
      <section className="comm-how-section">
        <div className="comm-how-inner">
          <Reveal className="comm-how-header">
            <h2 className="comm-how-title">
              Here&rsquo;s how <span className="comm-word-periwinkle">it works</span>
              <span className="comm-how-badge" aria-hidden="true">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M5 19h14M12 19V5l7 5h-7"
                    stroke="#111111"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path d="M17 10v4" stroke="#022fd1" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </span>
            </h2>
            <p className="comm-how-sub">You&rsquo;re busy, so we&rsquo;ll make joining easy.</p>
          </Reveal>

          <div className="comm-how-grid">
            {/* Step 1 */}
            <Reveal className="comm-how-card">
              <div className="comm-how-box">
                <div className="comm-step1-grid">
                  <div className="comm-step1-pill is-outlined">
                    <span className="comm-chk-dot dot-indigo">W</span>
                    <span>WhatsApp</span>
                    <span className="comm-chk-mark">✓</span>
                  </div>
                  <div className="comm-step1-pill is-ghost" aria-hidden="true">
                    <span className="comm-chk-dot dot-dark">G</span>
                    <span className="comm-skel comm-skel-sm" />
                  </div>
                  <div className="comm-step1-pill is-ghost" aria-hidden="true">
                    <span className="comm-chk-dot dot-blue">C</span>
                    <span className="comm-skel comm-skel-sm" />
                  </div>
                  <div className="comm-step1-pill is-outlined">
                    <span className="comm-chk-dot dot-indigo">#</span>
                    <span>Jobs Room</span>
                    <span className="comm-chk-mark">✓</span>
                  </div>
                  <div className="comm-step1-pill is-outlined" aria-hidden="true">
                    <span className="comm-chk-dot dot-blank" />
                    <span className="comm-skel comm-skel-sm" />
                    <span className="comm-chk-mark">✓</span>
                  </div>
                  <div className="comm-step1-pill is-ghost" aria-hidden="true">
                    <span className="comm-chk-dot dot-periwinkle">₹</span>
                    <span className="comm-skel comm-skel-sm" />
                  </div>
                </div>

                <div className="comm-step1-footer">
                  <span className="comm-skel comm-skel-lg" aria-hidden="true" />
                  <button
                    type="button"
                    className="comm-step-connect-btn"
                    onClick={() => scrollToQr("all")}
                  >
                    CONNECT
                  </button>
                </div>
              </div>

              <div className="comm-how-copy">
                <h3>Step 1</h3>
                <p>
                  Connect your WhatsApp account and pick your interest rooms—Jobs, Funding, Peer
                  Help, or Networking.
                </p>
              </div>
            </Reveal>

            {/* Step 2 */}
            <Reveal delay={1} className="comm-how-card">
              <div className="comm-how-box comm-step2-box">
                <span className="comm-step-kicker">Most Active</span>

                <div className="comm-step2-top">
                  <div className="comm-dash-avatars">
                    <img src={member2Img} alt="" />
                    <img src={member1Img} alt="" />
                    <img src={member3Img} alt="" />
                  </div>
                  <strong>500</strong>
                </div>

                <svg viewBox="0 0 220 96" fill="none" className="comm-step2-svg" aria-hidden="true">
                  <path
                    d="M36 6 C52 44, 78 44, 96 22 C110 6, 128 24, 146 34"
                    stroke="#111111"
                    strokeWidth="1.2"
                    strokeDasharray="3 3"
                  />
                  <circle cx="148" cy="35" r="2.8" fill="#111111" />
                  {/* Donut Chart */}
                  <circle cx="172" cy="54" r="26" stroke="#c7d6ff" strokeWidth="14" />
                  <circle
                    cx="172"
                    cy="54"
                    r="26"
                    stroke="#022fd1"
                    strokeWidth="14"
                    strokeDasharray="58 164"
                    strokeDashoffset="-12"
                  />
                  <circle
                    cx="172"
                    cy="54"
                    r="26"
                    stroke="#7da2ff"
                    strokeWidth="14"
                    strokeDasharray="44 164"
                    strokeDashoffset="-74"
                  />
                </svg>

                <span className="comm-step2-bottom-label">Messages Sent</span>
              </div>

              <div className="comm-how-copy">
                <h3>Step 2</h3>
                <p>
                  Discover real openings, share funding opportunities, and track peer insights and
                  discussions across every channel.
                </p>
              </div>
            </Reveal>

            {/* Step 3 */}
            <Reveal delay={2} className="comm-how-card">
              <div className="comm-how-box">
                <div className="comm-step3-head">
                  <span>Send Welcome Alert</span>
                  <button
                    type="button"
                    aria-label="Toggle welcome alerts"
                    className={cn("comm-switch", stepWelcomeOn && "on")}
                    onClick={() => setStepWelcomeOn((v) => !v)}
                  />
                </div>

                <div className="comm-step3-icons" aria-hidden="true">
                  <span className="comm-chk-dot dot-indigo">#</span>
                  <span className="comm-chk-dot dot-dark">W</span>
                  <span className="comm-chk-dot dot-blue">₹</span>
                </div>

                <div className="comm-step3-chart-row" aria-hidden="true">
                  <svg viewBox="0 0 110 38" fill="none" className="comm-step3-spark">
                    <line x1="28" y1="0" x2="28" y2="38" stroke="#e5e7eb" strokeDasharray="2 2" />
                    <line x1="62" y1="0" x2="62" y2="38" stroke="#e5e7eb" strokeDasharray="2 2" />
                    <line x1="94" y1="0" x2="94" y2="38" stroke="#e5e7eb" strokeDasharray="2 2" />
                    <path
                      d="M4 28 L22 14 L38 24 L56 10 L74 22 L92 14 L106 8"
                      stroke="#7da2ff"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <div className="comm-step3-skels">
                    <span className="comm-skel comm-skel-md" />
                    <span className="comm-skel comm-skel-lg" />
                  </div>
                </div>

                <div className="comm-step3-footer">
                  <span className="comm-step3-count">481 Scheduled</span>
                  <div className="comm-step3-actions">
                    <span className="comm-step3-clock" aria-hidden="true">
                      <svg width="11" height="11" viewBox="0 0 24 24" fill="none">
                        <circle cx="12" cy="12" r="9" stroke="#ffffff" strokeWidth="2.1" />
                        <path d="M12 7v5l3 2" stroke="#ffffff" strokeWidth="2.1" strokeLinecap="round" />
                      </svg>
                    </span>
                    <button
                      type="button"
                      className="comm-step3-send"
                      aria-label="Open WhatsApp QR"
                      onClick={() => scrollToQr("all")}
                    >
                      <svg width="11" height="11" viewBox="0 0 24 24" fill="none">
                        <path
                          d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7Z"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>

              <div className="comm-how-copy">
                <h3>Step 3</h3>
                <p>
                  Join daily room alerts, build warm founder relationships, and accelerate your
                  projects with the Viby community.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 5. Closing Dark CTA Section with Circle-Mosaic Portrait Strip */}
      <section className="comm-burbs-section">
        <div className="comm-burbs-card">
          <div className="comm-burbs-top">
            <h2 className="comm-burbs-title">
              Join us
              <br />
              in the
              <br />
              <span className="comm-word-periwinkle">&rsquo;viby</span>
            </h2>

            <div className="comm-burbs-copy">
              <p>
                We connect ambitious builders across jobs, startup funding, and fast peer help—so
                you always have the space and network to grow further.
              </p>

              <a
                href={activeRoom.inviteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="comm-bento-cta-pill comm-burbs-btn"
              >
                JOIN WHATSAPP COMMUNITY <span>↗</span>
              </a>
            </div>
          </div>

          <div className="comm-mosaic-strip" aria-hidden="true">
            <svg
              viewBox="0 0 1120 144"
              preserveAspectRatio="xMidYMid slice"
              className="comm-mosaic-svg"
            >
              <defs>
                <pattern
                  id="comm-mosaic-pattern"
                  width="36"
                  height="36"
                  patternUnits="userSpaceOnUse"
                >
                  <circle cx="18" cy="18" r="17.4" fill="#ffffff" />
                </pattern>
                <mask id="comm-mosaic-mask">
                  <rect width="1120" height="144" fill="#000000" />
                  <rect width="1120" height="144" fill="url(#comm-mosaic-pattern)" />
                </mask>
              </defs>

              <g mask="url(#comm-mosaic-mask)">
                <rect width="1120" height="144" fill="#c7d6ff" />
                <image
                  href={member2Img}
                  x="0"
                  y="0"
                  width="190"
                  height="160"
                  preserveAspectRatio="xMidYMin slice"
                  style={{ mixBlendMode: "multiply", filter: "brightness(1.14) contrast(1.14)" }}
                />
                <image
                  href={member1Img}
                  x="186"
                  y="0"
                  width="190"
                  height="160"
                  preserveAspectRatio="xMidYMin slice"
                  style={{ mixBlendMode: "multiply", filter: "brightness(1.14) contrast(1.14)" }}
                />
                <image
                  href={member3Img}
                  x="372"
                  y="0"
                  width="190"
                  height="160"
                  preserveAspectRatio="xMidYMin slice"
                  style={{ mixBlendMode: "multiply", filter: "brightness(1.14) contrast(1.14)" }}
                />
                <image
                  href={member2Img}
                  x="558"
                  y="0"
                  width="190"
                  height="160"
                  preserveAspectRatio="xMidYMin slice"
                  style={{ mixBlendMode: "multiply", filter: "brightness(1.14) contrast(1.14)" }}
                />
                <image
                  href={member1Img}
                  x="744"
                  y="0"
                  width="190"
                  height="160"
                  preserveAspectRatio="xMidYMin slice"
                  style={{ mixBlendMode: "multiply", filter: "brightness(1.14) contrast(1.14)" }}
                />
                <image
                  href={member3Img}
                  x="930"
                  y="0"
                  width="190"
                  height="160"
                  preserveAspectRatio="xMidYMin slice"
                  style={{ mixBlendMode: "multiply", filter: "brightness(1.14) contrast(1.14)" }}
                />
              </g>
            </svg>
          </div>
        </div>
      </section>

      {/* React QR Modal Popup (Styled in Community Bento Aesthetic) */}
      {showQrModal && (
        <div
          className="comm-qr-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="comm-qr-modal-title"
          onClick={() => setShowQrModal(false)}
        >
          <div className="comm-qr-modal" onClick={(e) => e.stopPropagation()}>
            <svg className="comm-qr-modal-circles" aria-hidden="true">
              <defs>
                <pattern
                  id="comm-modal-circle-grid"
                  width="86"
                  height="86"
                  patternUnits="userSpaceOnUse"
                >
                  <circle
                    cx="43"
                    cy="43"
                    r="42"
                    fill="none"
                    stroke="rgba(255, 255, 255, 0.08)"
                    strokeWidth="1"
                  />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#comm-modal-circle-grid)" />
            </svg>

            <button
              type="button"
              className="comm-qr-modal-close"
              aria-label="Close QR dialog"
              onClick={() => setShowQrModal(false)}
            >
              ✕
            </button>

            <div className="comm-qr-modal-head">
              <p className="comm-qr-modal-title-display">
                Scan to join{" "}
                <span className="comm-inline-avatar comm-inline-avatar-blue comm-modal-av">
                  <img src={member2Img} alt="" />
                </span>{" "}
                <span className="comm-word-periwinkle">&rsquo;viby</span>
              </p>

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
                    <span className="comm-qr-tab-dot" aria-hidden="true" />
                    <span>{room.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="comm-qr-bento-stage">
              <div className="comm-qr-bento-grid">
                <div className="comm-qr-scan-tile">
                  <div className="comm-qr-chip-pill">{activeRoom.chip}</div>

                  <div className="comm-qr-code-frame">
                    <span className="comm-qr-corner tl" aria-hidden="true" />
                    <span className="comm-qr-corner tr" aria-hidden="true" />
                    <span className="comm-qr-corner bl" aria-hidden="true" />
                    <span className="comm-qr-corner br" aria-hidden="true" />
                    <span className="comm-qr-scan-beam" aria-hidden="true" />
                    <QRCodeSVG
                      value={activeRoom.inviteUrl}
                      size={162}
                      level="M"
                      bgColor="#ffffff"
                      fgColor="#022fd1"
                      title={`Scan to join ${activeRoom.title} on WhatsApp`}
                    />
                  </div>

                  <span className="comm-qr-scan-tag">SCAN WITH WHATSAPP CAMERA</span>
                </div>

                <div className="comm-qr-detail-tile">
                  <div className="comm-qr-top-strip">
                    <div className="comm-qr-avatar-pill" aria-hidden="true">
                      <div className="comm-dash-avatars comm-qr-avs">
                        <img src={member1Img} alt="" />
                        <img src={member2Img} alt="" />
                        <img src={member3Img} alt="" />
                      </div>
                      <span className="comm-qr-avatar-plus">+1.2K</span>
                    </div>
                  </div>

                  <h3 id="comm-qr-modal-title">{activeRoom.title}</h3>
                  <p className="comm-qr-desc">{activeRoom.desc}</p>

                  <div className="comm-qr-btns">
                    <a
                      href={activeRoom.inviteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="comm-bento-cta-pill comm-qr-primary-btn"
                    >
                      OPEN IN WHATSAPP <span>↗</span>
                    </a>
                    <button type="button" className="comm-btn-copy" onClick={handleCopyInvite}>
                      {copiedUrl ? "Link Copied ✓" : "Copy Invite Link"}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
