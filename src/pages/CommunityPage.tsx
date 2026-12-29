import { useEffect, useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import {
  ArrowUpRight,
  Briefcase,
  Building2,
  Check,
  Clock,
  Coins,
  Compass,
  Hash,
  HeartHandshake,
  MessageCircle,
  Rocket,
  Send,
  Sparkles,
  ThumbsUp,
  TrendingUp,
  Users,
  Wrench,
  Zap,
} from "lucide-react";
const member1Img = "/members/meet bhuva.png";
const member2Img = "/members/Dishant Mittha .jpeg";
const member3Img = "/members/Nishit Patel.png";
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
    inviteUrl: "https://chat.whatsapp.com/BG4AkOayYfhB62nwbnDRPk",
  },
  {
    id: "jobs",
    chip: "#jobs-and-gigs",
    label: "Jobs & Gigs",
    title: "Jobs & Freelance Room",
    desc: "Verified internships, startup openings & paid freelance projects straight from founders.",
    inviteUrl: "https://chat.whatsapp.com/HZ8n8aRYqAu2bnpdgBiueB",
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
    inviteUrl: "https://chat.whatsapp.com/BG4AkOayYfhB62nwbnDRPk",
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
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setShowQrModal(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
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
                <img loading="lazy" decoding="async" src={member2Img} alt="" />
              </span>
              <span className="comm-word-periwinkle">Builders</span>
            </span>
            <span className="comm-hl-row comm-hl-row-2">
              <span className="comm-word-softblue">Grow</span>
              <span className="comm-inline-avatar comm-inline-avatar-mint">
                <img loading="lazy" decoding="async" src={member1Img} alt="" />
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
                    <img loading="lazy" decoding="async" src={member1Img} alt="" />
                    <img loading="lazy" decoding="async" src={member2Img} alt="" />
                    <img loading="lazy" decoding="async" src={member3Img} alt="" />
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
                  <img loading="lazy" decoding="async" src="/members/diviya.jpeg" alt="Diya Patel" className="comm-welcome-img" />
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
                {activeRoom.id === "funding" ? (
                  <button
                    type="button"
                    disabled
                    className="comm-bento-cta-pill opacity-60 cursor-not-allowed"
                  >
                    COMING SOON
                  </button>
                ) : (
                  <a
                    href={activeRoom.inviteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="comm-bento-cta-pill"
                  >
                    JOIN WHATSAPP COMMUNITY <span>↗</span>
                  </a>
                )}
                <button
                  type="button"
                  disabled={activeRoom.id === "funding"}
                  className={cn(
                    "comm-bento-qr-link",
                    activeRoom.id === "funding" && "opacity-50 cursor-not-allowed"
                  )}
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
                  <img loading="lazy" decoding="async" src={member3Img} alt="" />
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
                  <img loading="lazy" decoding="async" src={member2Img} alt="" />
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
                  <img loading="lazy" decoding="async" src={member1Img} alt="" />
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
                      <img loading="lazy" decoding="async" src="/members/Hemee Bharwad.jpeg" alt="Hemisha Bharwad" />
                      <img loading="lazy" decoding="async" src="/members/Kinjal Bharwad.png" alt="Kinjal Bharwad" />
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
                      <img loading="lazy" decoding="async" src={member1Img} alt="" className="comm-chk-av" />
                      <span>DM @meet_bhuva</span>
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
                        <img loading="lazy" decoding="async" src={member1Img} alt="" />
                        <img loading="lazy" decoding="async" src={member2Img} alt="" />
                        <img loading="lazy" decoding="async" src={member3Img} alt="" />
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
                viewBox="0 0 560 300"
                fill="none"
                preserveAspectRatio="none"
                className="comm-peek-curve-svg"
              >
                <line x1="120" y1="0" x2="120" y2="300" stroke="rgba(17,17,17,0.16)" strokeWidth="1" strokeDasharray="2 3" />
                <line x1="300" y1="0" x2="300" y2="300" stroke="rgba(17,17,17,0.16)" strokeWidth="1" strokeDasharray="2 3" />
                <line x1="460" y1="0" x2="460" y2="300" stroke="rgba(17,17,17,0.16)" strokeWidth="1" strokeDasharray="2 3" />
                <path
                  d="M36 300 C84 185, 165 182, 214 218 C256 248, 288 158, 344 156 C394 154, 412 248, 456 218 C494 192, 504 68, 560 36"
                  stroke="#111111"
                  strokeWidth="4.4"
                  strokeLinecap="round"
                />
              </svg>

              {/* Floating # Badges */}
              <span className="comm-float-hash hash-top">#</span>
              <span className="comm-float-hash hash-btm">#</span>

              {/* Card A: Top Center-Left (550 New Members) */}
              <div className="comm-peek-node node-members">
                <span className="comm-node-label">New members</span>
                <div className="comm-node-big">
                  <strong>550</strong>
                  <TrendingUp size={17} strokeWidth={2.3} color="#0331d0" />
                </div>
                <div className="comm-node-avatars">
                  <span className="comm-n-av ring-blue"><img loading="lazy" decoding="async" src={member2Img} alt="" /></span>
                  <span className="comm-n-av ring-soft"><img loading="lazy" decoding="async" src={member3Img} alt="" /></span>
                  <span className="comm-n-av ring-periwinkle"><img loading="lazy" decoding="async" src={member1Img} alt="" /></span>
                  <span className="comm-n-av ring-soft"><img loading="lazy" decoding="async" src={member2Img} alt="" /></span>
                </div>
              </div>

              {/* Card B: Bottom-Left (+8,173 New Messages) */}
              <div className="comm-peek-node node-messages">
                <div className="comm-node-top-row">
                  <span className="comm-node-ico ico-blue">
                    <MessageCircle size={13} strokeWidth={2.3} />
                  </span>
                  <div className="comm-node-skels">
                    <span className="comm-skel comm-skel-md" />
                    <span className="comm-skel comm-skel-sm" />
                  </div>
                </div>
                <span className="comm-node-label">New messages</span>
                <strong className="comm-node-mid">+8,173</strong>
              </div>

              {/* Small Floating Medallion Left on Curve */}
              <span className="comm-float-circle circle-left">
                <Compass size={17} strokeWidth={2.1} color="#0331d0" />
              </span>

              {/* Card C: Center-Right (305 Job referrals / 1.2K Active) */}
              <div className="comm-peek-node node-enroll">
                <div className="comm-node-split">
                  <span className="comm-node-ico ico-wa">
                    <Briefcase size={13} strokeWidth={2.3} />
                  </span>
                  <div>
                    <span className="comm-node-label">Job referrals</span>
                    <strong className="comm-node-sm-val">305</strong>
                    <span className="comm-node-label">Active builders</span>
                    <strong className="comm-node-sm-val">1.2K</strong>
                  </div>
                </div>
              </div>

              {/* Larger Floating Medallion Right on Curve */}
              <span className="comm-float-circle circle-right">
                <Sparkles size={21} strokeWidth={2.1} color="#0331d0" />
              </span>

              {/* Card D: Top-Right (+291 Funding leads) */}
              <div className="comm-peek-node node-discord">
                <div className="comm-node-split">
                  <span className="comm-node-ico ico-indigo">
                    <Coins size={13} strokeWidth={2.3} />
                  </span>
                  <div>
                    <span className="comm-node-label">Funding leads</span>
                    <strong className="comm-node-sm-val">+291</strong>
                  </div>
                </div>
                <div className="comm-node-skels-btm">
                  <span className="comm-skel comm-skel-lg" />
                  <span className="comm-skel comm-skel-md" />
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
                    <span className="comm-roof-badge badge-dark">
                      <Hash size={13} strokeWidth={2.3} />
                    </span>
                    <span className="comm-roof-badge badge-indigo is-selected">
                      <MessageCircle size={14} strokeWidth={2.3} />
                    </span>
                    <span className="comm-roof-badge badge-blue">
                      <Briefcase size={13} strokeWidth={2.3} />
                    </span>
                    <span className="comm-roof-badge badge-periwinkle">
                      <Users size={13} strokeWidth={2.3} />
                    </span>
                    <span className="comm-roof-badge badge-dark">
                      <Coins size={13} strokeWidth={2.3} />
                    </span>
                    <span className="comm-roof-badge badge-ghost" />
                    <span className="comm-roof-badge badge-ghost" />
                  </div>

                  <div className="comm-roof-profile">
                    <div className="comm-roof-person">
                      <img loading="lazy" decoding="async" src="/members/diviya.jpeg" alt="Diya Patel" />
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
                      <strong className="comm-helpful-val">
                        872
                        <ThumbsUp size={11} strokeWidth={2.4} color="#0331d0" />
                        <Rocket size={11} strokeWidth={2.4} color="#7da2ff" />
                        <Zap size={11} strokeWidth={2.4} color="#0331d0" />
                      </strong>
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
                      High <TrendingUp size={14} strokeWidth={2.3} color="#0331d0" />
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
                        <img loading="lazy" decoding="async" src={member1Img} alt="" />
                      </span>
                      <div>
                        <strong>Meet Bhuva</strong>
                        <span className="comm-skel comm-skel-md" aria-hidden="true" />
                      </div>
                    </div>

                    <div className="comm-active-row">
                      <span className="comm-act-av ring-blue">
                        <img loading="lazy" decoding="async" src={member3Img} alt="" />
                      </span>
                      <div>
                        <strong>Nishit Patel</strong>
                        <span className="comm-act-role">AI &amp; Full-Stack</span>
                      </div>
                    </div>

                    <div className="comm-active-row">
                      <span className="comm-act-av ring-soft">
                        <img loading="lazy" decoding="async" src={member2Img} alt="" />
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
                      <TrendingUp size={15} strokeWidth={2.3} color="#0331d0" />
                    </div>
                    <svg viewBox="0 0 180 46" fill="none" className="comm-spark-svg" aria-hidden="true">
                      <line x1="25" y1="0" x2="25" y2="46" stroke="#eceff4" strokeWidth="1" />
                      <line x1="65" y1="0" x2="65" y2="46" stroke="#eceff4" strokeWidth="1" />
                      <line x1="105" y1="0" x2="105" y2="46" stroke="#eceff4" strokeWidth="1" />
                      <line x1="145" y1="0" x2="145" y2="46" stroke="#eceff4" strokeWidth="1" />
                      <path
                        d="M2 36 L26 24 L52 33 L78 16 L104 26 L130 12 L154 20 L178 4"
                        stroke="#022fd1"
                        strokeWidth="2.1"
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
          <div className="comm-love-masonry">
            {/* Mega Heading spanning Cols 1-2 */}
            <Reveal className="comm-love-heading-wrap">
              <h2 className="comm-love-heading">
                <span className="comm-love-line-1">Our</span>
                <span className="comm-love-line-2-row">
                  <span className="comm-love-line-2-text">members</span>
                  <span className="comm-love-line-3">
                    l
                    <span className="comm-love-badge" aria-hidden="true">
                      <HeartHandshake className="comm-love-badge-ico" strokeWidth={2.15} />
                    </span>
                    ve us.
                  </span>
                </span>
              </h2>
            </Reveal>

            {/* Column 3 spanning Rows 1-2: Card 1 + Card 5 */}
            <div className="comm-love-col-right">
              <Reveal delay={1} className="comm-love-card">
                <div className="comm-love-author">
                  <span className="comm-love-av">
                    <img loading="lazy" decoding="async" src="/members/aastha.jpeg" alt="Aastha Pankhaniya" />
                  </span>
                  <div>
                    <strong>Aastha Pankhaniya</strong>
                    <span>Web Designer at Viby Solution</span>
                  </div>
                </div>
                <p>
                  Being part of Viby has been such a great experience. Whenever I get stuck on a UI
                  layout or design idea, someone in the group is always ready to help out.
                </p>
              </Reveal>

              <Reveal delay={2} className="comm-love-card">
                <div className="comm-love-author">
                  <span className="comm-love-av">
                    <img loading="lazy" decoding="async" src={member2Img} alt="" />
                  </span>
                  <div>
                    <strong>Dishant Mittha</strong>
                    <span>Fullstack Developer · Biz Connect</span>
                  </div>
                </div>
                <p>
                  Working alongside other developers here pushed me to ship faster. We went from
                  building small components to launching full MERN and React Native apps.{" "}
                  <button
                    type="button"
                    className="comm-love-inline-link"
                    onClick={() => scrollToQr("funding")}
                  >
                    Read Case Study
                  </button>
                </p>
              </Reveal>
            </div>

            {/* Column 1 Row 2: 2 Stacked Cards */}
            <div className="comm-love-col-left">
              <Reveal className="comm-love-card">
                <div className="comm-love-author">
                  <span className="comm-love-av">
                    <img loading="lazy" decoding="async" src={member3Img} alt="" />
                  </span>
                  <div>
                    <strong>Nishit Patel</strong>
                    <span>Full Stack Developer at Viby Solution</span>
                  </div>
                </div>
                <p>
                  Honestly, the best part is the people. Everyone here is actually building real
                  projects, sharing feedback, and helping each other grow.{" "}
                  <button
                    type="button"
                    className="comm-love-inline-link"
                    onClick={() => scrollToQr("jobs")}
                  >
                    Read Case Study
                  </button>
                </p>
              </Reveal>

              <Reveal delay={1} className="comm-love-card">
                <div className="comm-love-author">
                  <span className="comm-love-av">
                    <img loading="lazy" decoding="async" src={member1Img} alt="" />
                  </span>
                  <div>
                    <strong>Meet Bhuva</strong>
                    <span>Frontend Developer · Viby Solution</span>
                  </div>
                </div>
                <p>
                  I joined as an intern and ended up learning way more than I expected. The
                  real-world project experience and support from the team made all the difference.
                </p>
              </Reveal>
            </div>

            {/* Column 2 Row 2: Middle Staggered Card */}
            <div className="comm-love-col-mid">
              <Reveal delay={1} className="comm-love-card">
                <div className="comm-love-author">
                  <span className="comm-love-av">
                    <img loading="lazy" decoding="async" src="/members/Tanmay Patel.jpeg" alt="Tanmay Patel" />
                  </span>
                  <div>
                    <strong>Tanmay Patel</strong>
                    <span>Full Stack Developer · AI Jamin</span>
                  </div>
                </div>
                <p>
                  Having a community where you can ask questions, debug together, and see what
                  others are building keeps me motivated every single day.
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
                  <span className="comm-word-periwinkle">Tools</span>
                  <br />
                  We&rsquo;ve got &rsquo;em
                </h2>
                <p>
                  Don&rsquo;t worry, we connect smoothly with the
                  <br className="comm-int-br" /> tools you&rsquo;re already using.
                </p>
              </div>

              <div className="comm-int-grid">
                {/* 1. Antigravity */}
                <div className="comm-int-card">
                  <div className="comm-int-tile" style={{ background: "#14161a", color: "#ffffff" }}>
                    <img src="/images/antigravity.png" alt="Antigravity" width={26} height={26} style={{ borderRadius: "6px", objectFit: "contain" }} />
                    <span className="comm-int-wordmark">Antigravity</span>
                  </div>
                  <div className="comm-int-meta">
                    <strong>Antigravity</strong>
                    <span>AI Coding &amp; Agents</span>
                  </div>
                </div>

                {/* 2. GitHub */}
                <div className="comm-int-card">
                  <div className="comm-int-tile tile-github">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="#ffffff" aria-hidden="true">
                      <path d="M12 0.5a11.5 11.5 0 0 0-3.64 22.41c.58.11.79-.25.79-.56v-2.16c-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.47.11-3.06 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.78 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.77.11 3.06.74.8 1.19 1.83 1.19 3.09 0 4.42-2.7 5.39-5.26 5.68.42.36.79 1.06.79 2.14v3.17c0 .31.21.68.8.56A11.5 11.5 0 0 0 12 0.5Z" />
                    </svg>
                    <span className="comm-int-wordmark">GitHub</span>
                  </div>
                  <div className="comm-int-meta">
                    <strong>GitHub</strong>
                    <span>Open Source &amp; Repos</span>
                  </div>
                </div>

                {/* 3. Figma */}
                <div className="comm-int-card">
                  <div className="comm-int-tile tile-figma">
                    <svg width="18" height="26" viewBox="0 0 18 27" aria-hidden="true">
                      <path d="M4.5 27A4.5 4.5 0 0 0 9 22.5V18H4.5a4.5 4.5 0 0 0 0 9Z" fill="#0ACF83" />
                      <path d="M0 13.5A4.5 4.5 0 0 1 4.5 9H9v9H4.5A4.5 4.5 0 0 1 0 13.5Z" fill="#A259FF" />
                      <path d="M0 4.5A4.5 4.5 0 0 1 4.5 0H9v9H4.5A4.5 4.5 0 0 1 0 4.5Z" fill="#F24E1E" />
                      <path d="M9 0h4.5a4.5 4.5 0 0 1 0 9H9V0Z" fill="#FF7262" />
                      <path d="M18 13.5a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0Z" fill="#1ABCFE" />
                    </svg>
                    <span className="comm-int-wordmark">Figma</span>
                  </div>
                  <div className="comm-int-meta">
                    <strong>Figma</strong>
                    <span>UI/UX &amp; Prototypes</span>
                  </div>
                </div>

                {/* 4. ChatGPT */}
                <div className="comm-int-card">
                  <div className="comm-int-tile" style={{ background: "#10a37f", color: "#ffffff" }}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="#ffffff" aria-hidden="true">
                      <path d="M22.28 9.82a5.98 5.98 0 0 0-.51-4.91 6.05 6.05 0 0 0-6.51-2.9A6.07 6.07 0 0 0 4.98 4.18a5.98 5.98 0 0 0-4 2.9 6.05 6.05 0 0 0 .74 7.1 5.98 5.98 0 0 0 .51 4.91 6.05 6.05 0 0 0 6.51 2.9A5.98 5.98 0 0 0 13.26 24a6.06 6.06 0 0 0 5.77-4.21 5.99 5.99 0 0 0 4-2.9 6.06 6.06 0 0 0-.75-7.07ZM13.26 22.43a4.48 4.48 0 0 1-2.88-1.04l.14-.08 4.78-2.76a.8.8 0 0 0 .39-.68v-6.74l2.02 1.17a.07.07 0 0 1 .04.05v5.58a4.5 4.5 0 0 1-4.49 4.5Zm-9.66-4.13a4.47 4.47 0 0 1-.54-3.01l.14.09 4.78 2.76a.77.77 0 0 0 .78 0l5.84-3.37v2.33a.08.08 0 0 1-.03.06l-4.83 2.79a4.5 4.5 0 0 1-6.14-1.65ZM2.34 7.9a4.49 4.49 0 0 1 2.37-1.97V11.6a.77.77 0 0 0 .39.68l5.81 3.35-2.02 1.17a.08.08 0 0 1-.07 0l-4.83-2.79A4.5 4.5 0 0 1 2.34 7.9Zm16.6 3.85-5.84-3.38 2.02-1.16a.08.08 0 0 1 .07 0l4.83 2.79a4.5 4.5 0 0 1-.68 8.12v-5.67a.79.79 0 0 0-.4-.7Zm2.01-3.02-.14-.09-4.77-2.78a.78.78 0 0 0-.79 0L9.41 9.23V6.9a.07.07 0 0 1 .03-.06l4.83-2.79a4.5 4.5 0 0 1 6.68 4.68ZM8.31 12.86l-2.02-1.16a.08.08 0 0 1-.04-.06V6.07a4.5 4.5 0 0 1 7.38-3.45l-.14.08-4.78 2.76a.8.8 0 0 0-.4.68v6.72Zm1.1-2.36 2.6-1.5 2.6 1.5v3l-2.6 1.5-2.6-1.5v-3Z" />
                    </svg>
                    <span className="comm-int-wordmark">ChatGPT</span>
                  </div>
                  <div className="comm-int-meta">
                    <strong>ChatGPT</strong>
                    <span>AI Assistant &amp; Copy</span>
                  </div>
                </div>

                {/* 5. Claude AI */}
                <div className="comm-int-card">
                  <div className="comm-int-tile" style={{ background: "#d97757", color: "#ffffff" }}>
                    <img src="https://cdn.simpleicons.org/claude/ffffff" alt="Claude AI" width={24} height={24} />
                    <span className="comm-int-wordmark">Claude AI</span>
                  </div>
                  <div className="comm-int-meta">
                    <strong>Claude AI</strong>
                    <span>Reasoning &amp; Code</span>
                  </div>
                </div>

                {/* 6. Shopify */}
                <div className="comm-int-card">
                  <div className="comm-int-tile" style={{ background: "#95bf47", color: "#ffffff" }}>
                    <img src="https://cdn.simpleicons.org/shopify/ffffff" alt="Shopify" width={24} height={24} />
                    <span className="comm-int-wordmark">Shopify</span>
                  </div>
                  <div className="comm-int-meta">
                    <strong>Shopify</strong>
                    <span>D2C &amp; E-Commerce</span>
                  </div>
                </div>

                {/* 7. Postman */}
                <div className="comm-int-card">
                  <div className="comm-int-tile" style={{ background: "#ff6c37", color: "#ffffff" }}>
                    <img src="https://cdn.simpleicons.org/postman/ffffff" alt="Postman" width={24} height={24} />
                    <span className="comm-int-wordmark">Postman</span>
                  </div>
                  <div className="comm-int-meta">
                    <strong>Postman</strong>
                    <span>API Testing &amp; Docs</span>
                  </div>
                </div>

                {/* 8. React */}
                <div className="comm-int-card">
                  <div className="comm-int-tile" style={{ background: "#20232a", color: "#61dafb" }}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#61dafb" strokeWidth="1.5" aria-hidden="true">
                      <circle cx="12" cy="12" r="2" fill="#61dafb" />
                      <ellipse cx="12" cy="12" rx="10" ry="4" />
                      <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" />
                      <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" />
                    </svg>
                    <span className="comm-int-wordmark" style={{ color: "#ffffff" }}>React</span>
                  </div>
                  <div className="comm-int-meta">
                    <strong>React</strong>
                    <span>Frontend &amp; Native</span>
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
              className="comm-mosaic-svg comm-mosaic-svg-desktop"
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
                  href="/members/meet bhuva.png"
                  x="0"
                  y="0"
                  width="190"
                  height="160"
                  preserveAspectRatio="xMidYMin slice"
                  style={{ mixBlendMode: "multiply", filter: "brightness(1.14) contrast(1.14)" }}
                />
                <image
                  href="/members/Dishant Mittha .jpeg"
                  x="186"
                  y="0"
                  width="190"
                  height="160"
                  preserveAspectRatio="xMidYMin slice"
                  style={{ mixBlendMode: "multiply", filter: "brightness(1.14) contrast(1.14)" }}
                />
                <image
                  href="/members/Nishit Patel.png"
                  x="372"
                  y="0"
                  width="190"
                  height="160"
                  preserveAspectRatio="xMidYMin slice"
                  style={{ mixBlendMode: "multiply", filter: "brightness(1.14) contrast(1.14)" }}
                />
                <image
                  href="/members/Tanmay Patel.jpeg"
                  x="558"
                  y="0"
                  width="190"
                  height="160"
                  preserveAspectRatio="xMidYMin slice"
                  style={{ mixBlendMode: "multiply", filter: "brightness(1.14) contrast(1.14)" }}
                />
                <image
                  href="/members/aastha.jpeg"
                  x="744"
                  y="0"
                  width="190"
                  height="160"
                  preserveAspectRatio="xMidYMin slice"
                  style={{ mixBlendMode: "multiply", filter: "brightness(1.14) contrast(1.14)" }}
                />
                <image
                  href="/members/diviya.jpeg"
                  x="930"
                  y="0"
                  width="190"
                  height="160"
                  preserveAspectRatio="xMidYMin slice"
                  style={{ mixBlendMode: "multiply", filter: "brightness(1.14) contrast(1.14)" }}
                />
              </g>
            </svg>

            <svg
              viewBox="0 0 576 144"
              preserveAspectRatio="xMidYMid meet"
              className="comm-mosaic-svg comm-mosaic-svg-mobile"
            >
              <defs>
                <pattern
                  id="comm-mosaic-pattern-mobile"
                  width="36"
                  height="36"
                  patternUnits="userSpaceOnUse"
                >
                  <circle cx="18" cy="18" r="17.4" fill="#ffffff" />
                </pattern>
                <mask id="comm-mosaic-mask-mobile">
                  <rect width="576" height="144" fill="#000000" />
                  <rect width="576" height="144" fill="url(#comm-mosaic-pattern-mobile)" />
                </mask>
              </defs>

              <g mask="url(#comm-mosaic-mask-mobile)">
                <rect width="576" height="144" fill="#c7d6ff" />
                <image
                  href="/members/arpit.jpeg"
                  x="0"
                  y="0"
                  width="192"
                  height="156"
                  preserveAspectRatio="xMidYMin slice"
                  style={{ mixBlendMode: "multiply", filter: "brightness(1.14) contrast(1.14)" }}
                />
                <image
                  href="/members/isha.jpeg"
                  x="192"
                  y="0"
                  width="192"
                  height="156"
                  preserveAspectRatio="xMidYMin slice"
                  style={{ mixBlendMode: "multiply", filter: "brightness(1.14) contrast(1.14)" }}
                />
                <image
                  href="/members/Tiya Patel.png"
                  x="384"
                  y="0"
                  width="192"
                  height="156"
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
                  <img loading="lazy" decoding="async" src={member2Img} alt="" />
                </span>{" "}
                <span className="comm-word-periwinkle">&rsquo;viby</span>
              </p>

              <div className="comm-qr-tabs" role="tablist" aria-label="WhatsApp Community Rooms">
                {WHATSAPP_ROOMS.map((room) => {
                  const isSoon = room.id === "funding";
                  return (
                    <button
                      key={room.id}
                      type="button"
                      role="tab"
                      disabled={isSoon}
                      aria-selected={room.id === activeRoom.id}
                      className={cn(
                        "comm-qr-tab relative",
                        room.id === activeRoom.id && "active",
                        isSoon && "opacity-65 cursor-not-allowed"
                      )}
                      onClick={() => !isSoon && setSelectedRoomId(room.id)}
                    >
                      <span className="comm-qr-tab-dot" aria-hidden="true" />
                      <span>{room.label}</span>
                      {isSoon && (
                        <span className="absolute -top-2.5 right-2 rounded-full border border-white/30 bg-[#0331d0] px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white shadow-sm">
                          Soon
                        </span>
                      )}
                    </button>
                  );
                })}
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
                      fgColor="#000000"
                      title={`Scan to join ${activeRoom.title} on WhatsApp`}
                    />
                  </div>

                  <span className="comm-qr-scan-tag">SCAN WITH WHATSAPP CAMERA</span>
                </div>

                <div className="comm-qr-detail-tile">
                  <div className="comm-qr-top-strip">
                    <div className="comm-qr-avatar-pill" aria-hidden="true">
                      <div className="comm-dash-avatars comm-qr-avs">
                        <img loading="lazy" decoding="async" src={member1Img} alt="" />
                        <img loading="lazy" decoding="async" src={member2Img} alt="" />
                        <img loading="lazy" decoding="async" src={member3Img} alt="" />
                      </div>
                      <span className="comm-qr-avatar-plus">+1.2K</span>
                    </div>
                  </div>

                  <h3 id="comm-qr-modal-title">{activeRoom.title}</h3>
                  <p className="comm-qr-desc">{activeRoom.desc}</p>

                  <div className="comm-qr-btns">
                    {activeRoom.id === "funding" ? (
                      <button
                        type="button"
                        disabled
                        className="comm-bento-cta-pill comm-qr-primary-btn opacity-60 cursor-not-allowed"
                      >
                        COMING SOON
                      </button>
                    ) : (
                      <a
                        href={activeRoom.inviteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="comm-bento-cta-pill comm-qr-primary-btn"
                      >
                        OPEN IN WHATSAPP <span>↗</span>
                      </a>
                    )}
                    <button
                      type="button"
                      disabled={activeRoom.id === "funding"}
                      className={cn(
                        "comm-btn-copy",
                        activeRoom.id === "funding" && "opacity-50 cursor-not-allowed"
                      )}
                      onClick={handleCopyInvite}
                    >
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
