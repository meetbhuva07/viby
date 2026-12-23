import { useEffect, useRef, useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import member1Img from "../assets/team/member-1.jpg";
import member2Img from "../assets/team/member-2.jpg";
import member3Img from "../assets/team/member-3.jpg";
import Reveal from "./Reveal";

interface WhatsAppRoom {
  id: string;
  label: string;
  title: string;
  chip: string;
  desc: string;
  inviteUrl: string;
}

const WHATSAPP_ROOMS: WhatsAppRoom[] = [
  {
    id: "all",
    label: "All Community",
    title: "Viby Builders Hub",
    chip: "MAIN COMMUNITY HUB",
    desc: "Main WhatsApp announcement hub for jobs, funding drops, AMAs & member introductions.",
    inviteUrl: "https://chat.whatsapp.com/BG4AkOayYfhB62nwbnDRPk",
  },
  {
    id: "jobs",
    label: "Jobs & Gigs",
    title: "Viby Jobs & Gigs",
    chip: "HIRING & FREELANCE",
    desc: "Curated full-time roles, startup internships & verified freelance contracts from founders.",
    inviteUrl: "https://chat.whatsapp.com/HZ8n8aRYqAu2bnpdgBiueB",
  },
  {
    id: "funding",
    label: "Funding",
    title: "Viby Funding Circle",
    chip: "FOUNDERS & INVESTORS",
    desc: "Seed & angel pitch rooms, investor office hours, grant alerts & deck teardown threads.",
    inviteUrl: "https://chat.whatsapp.com/VibyFundingCircle",
  },
  {
    id: "help",
    label: "Help & Networking",
    title: "Viby Help & Networking",
    chip: "PEER SUPPORT",
    desc: "24/7 product teardowns, code & design feedback, co-founder matching & warm intros.",
    inviteUrl: "https://chat.whatsapp.com/BG4AkOayYfhB62nwbnDRPk",
  },
];

function CountUpStat({ target, suffix = "+" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let rafId = 0;

    const runAnimation = () => {
      cancelAnimationFrame(rafId);
      setCount(0);
      const duration = 900;
      const start = performance.now();

      const step = (now: number) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setCount(Math.round(eased * target));
        if (progress < 1) {
          rafId = requestAnimationFrame(step);
        }
      };

      rafId = requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            runAnimation();
          } else {
            cancelAnimationFrame(rafId);
            setCount(0);
          }
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(el);
    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [target]);

  return (
    <span ref={ref} className="home-comm-stat-value">
      {count}
      {suffix}
    </span>
  );
}

export function HomeStatsBar() {
  return (
    <div className="home-comm-stats-bar" aria-label="Viby key metrics">
      <div className="home-comm-stats">
        <div className="home-comm-stat">
          <CountUpStat target={500} />
          <span className="home-comm-stat-label">Builders</span>
        </div>
        <div className="home-comm-stat">
          <CountUpStat target={50} />
          <span className="home-comm-stat-label">Projects Shipped</span>
        </div>
        <div className="home-comm-stat">
          <CountUpStat target={15} />
          <span className="home-comm-stat-label">Partner Brands</span>
        </div>
      </div>
    </div>
  );
}

export default function HomeCommunitySection() {
  const [showQrModal, setShowQrModal] = useState(false);
  const [selectedRoomId, setSelectedRoomId] = useState<string>("all");
  const [copiedUrl, setCopiedUrl] = useState(false);

  useEffect(() => {
    if (!showQrModal) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setShowQrModal(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [showQrModal]);

  const activeRoom =
    WHATSAPP_ROOMS.find((room) => room.id === selectedRoomId) ?? WHATSAPP_ROOMS[0];

  const handleCopyInvite = () => {
    navigator.clipboard?.writeText(activeRoom.inviteUrl).catch(() => {});
    setCopiedUrl(true);
    setTimeout(() => setCopiedUrl(false), 2000);
  };

  return (
    <section className="home-comm-section" id="community-highlight">
      <div className="home-comm-glow" aria-hidden="true" />

      <div className="home-comm-inner">
        <Reveal>
          <div className="home-comm-stage">
            {/* Top-Center Portrait Tile */}
            <div className="home-comm-avatar home-comm-av-top" aria-hidden="true">
              <img loading="lazy" decoding="async" src={member1Img} alt="" />
            </div>

            {/* Left Portrait Tile */}
            <div className="home-comm-avatar home-comm-av-left" aria-hidden="true">
              <img loading="lazy" decoding="async" src={member2Img} alt="" />
            </div>

            {/* Right Portrait Tile */}
            <div className="home-comm-avatar home-comm-av-right" aria-hidden="true">
              <img loading="lazy" decoding="async" src={member3Img} alt="" />
            </div>

            {/* Hand-Drawn Doodle Accents */}
            <svg
              className="home-comm-doodle home-comm-doodle-burst"
              viewBox="0 0 44 36"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M6 6L22 14M4 22L19 25"
                stroke="#022fd1"
                strokeWidth="2.6"
                strokeLinecap="round"
              />
            </svg>

            <svg
              className="home-comm-doodle home-comm-doodle-swirl"
              viewBox="0 0 64 64"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M34 32c0-4 4-6 7-4 4 3 3 10-2 13-7 4-16-1-17-9-2-11 7-21 18-21 13 0 21 12 18 25-3 12-15 19-27 17"
                stroke="#7da2ff"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>

            <svg
              className="home-comm-doodle home-comm-doodle-squiggle"
              viewBox="0 0 54 34"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M6 10c2 11 14 18 24 14 6-2 9-9 17-7"
                stroke="#181a20"
                strokeWidth="2.8"
                strokeLinecap="round"
              />
            </svg>

            {/* Headline */}
            <h2 className="home-comm-title">
              <strong>
                One of the most
                <br />
                vibrant places
              </strong>
              <br />
              <span>to grow with Viby.</span>
            </h2>

            {/* Subtitle */}
            <p className="home-comm-sub">
              Connect with founders, designers, and developers building real products.
              <br className="home-comm-br" />
              Share opportunities, collaborate on projects, and grow together in the Viby Community!
            </p>

            {/* CTA Buttons */}
            <div className="home-comm-actions">
              <a href="#/community" className="home-comm-btn-primary">
                JOIN COMMUNITY
              </a>

              <button
                type="button"
                className="home-comm-btn-loop"
                onClick={() => setShowQrModal(true)}
              >
                <span>SCAN QR</span>
                <svg
                  className="home-comm-loop-svg"
                  viewBox="0 0 180 62"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M16 18C44 5 148 4 166 26C180 43 136 55 72 52"
                    stroke="rgba(24, 26, 32, 0.72)"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                  />
                  <path
                    d="M78 46L70 52L79 57"
                    stroke="rgba(24, 26, 32, 0.72)"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>
          </div>
        </Reveal>
      </div>

      {/* WhatsApp Community QR Modal */}
      {showQrModal && (
        <div
          className="comm-qr-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="home-comm-qr-title"
          onClick={() => setShowQrModal(false)}
        >
          <div className="comm-qr-modal" onClick={(e) => e.stopPropagation()}>
            <svg className="comm-qr-modal-circles" aria-hidden="true">
              <defs>
                <pattern
                  id="home-comm-modal-circle-grid"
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
              <rect width="100%" height="100%" fill="url(#home-comm-modal-circle-grid)" />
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
                      className={`comm-qr-tab relative${room.id === activeRoom.id ? " active" : ""}${
                        isSoon ? " opacity-65 cursor-not-allowed" : ""
                      }`}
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

                  <h3 id="home-comm-qr-title">{activeRoom.title}</h3>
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
    </section>
  );
}
