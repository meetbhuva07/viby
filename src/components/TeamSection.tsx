import { useState } from "react";
import { TEAM_MEMBERS } from "../data/teamMembers";
import { cn } from "../utils/cn";
import Reveal from "./Reveal";

const PORTRAIT_THEMES = [
  { bg: "linear-gradient(170deg, #eceff4 0%, #dde3ec 100%)", tone: "#aeb7c6", suit: "#2a3140" },
  { bg: "linear-gradient(170deg, #edeff3 0%, #dfe3ea 100%)", tone: "#b4bcc9", suit: "#1f2937" },
  { bg: "linear-gradient(170deg, #eaeef4 0%, #dbe1ea 100%)", tone: "#a7b1c2", suit: "#273043" },
  { bg: "linear-gradient(170deg, #eff1f5 0%, #e1e5ed 100%)", tone: "#b0b9c7", suit: "#1e2430" },
  { bg: "linear-gradient(170deg, #ebeff3 0%, #dde2ea 100%)", tone: "#aab4c4", suit: "#232a36" },
];

function StudioPortraitFallback({
  initials,
  variant,
}: {
  initials: string;
  variant: number;
}) {
  const theme = PORTRAIT_THEMES[variant % PORTRAIT_THEMES.length];

  return (
    <div
      className="team-card-photo"
      style={{
        background: theme.bg,
        display: "grid",
        placeItems: "center",
        position: "relative",
      }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 300 410"
        fill="none"
        style={{ width: "100%", height: "100%", display: "block" }}
      >
        <circle cx="150" cy="146" r="52" fill={theme.tone} />
        <path
          d="M44 410c10-86 50-132 106-132s96 46 106 132"
          fill={theme.suit}
          opacity="0.22"
        />
        <path
          d="M126 208h48v44c0 12-10 22-24 22s-24-10-24-22v-44Z"
          fill={theme.tone}
          opacity="0.65"
        />
      </svg>
      <span
        style={{
          position: "absolute",
          top: 16,
          right: 16,
          font: '600 11px "DM Mono", monospace',
          letterSpacing: "0.08em",
          color: "#4b5563",
          background: "rgba(255,255,255,0.78)",
          padding: "4px 9px",
          borderRadius: 999,
        }}
      >
        {initials}
      </span>
    </div>
  );
}

export function TeamSection() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [forcedPhotoId, setForcedPhotoId] = useState<string | null>(null);
  const [touchBlueId, setTouchBlueId] = useState<string | null>(null);

  const handleMediaClick = (memberId: string, isMouseHovered: boolean) => {
    if (isMouseHovered) {
      setForcedPhotoId((prev) => (prev === memberId ? null : memberId));
      return;
    }

    setTouchBlueId((prev) => (prev === memberId ? null : memberId));
  };

  return (
    <section className="section academy-team-section" aria-labelledby="academy-team-heading">
      <Reveal className="team-header-row">
        <div className="team-header-left">
          <span className="team-pill">Our Team</span>
          <h2 id="academy-team-heading">
            Meet the mentors
            <br />
            <span>building with you.</span>
          </h2>
        </div>
      </Reveal>

      <div className="team-carousel-track">
        {TEAM_MEMBERS.map((member) => {
          const isMouseHovered = hoveredId === member.id;
          const isBlueVisible =
            (isMouseHovered && forcedPhotoId !== member.id) ||
            (!isMouseHovered && touchBlueId === member.id);
          const isExternalPortfolio = member.portfolioUrl.startsWith("http");

          return (
            <article key={member.id} className="team-card">
              <div
                className={cn("team-card-media", isBlueVisible && "is-blue-visible")}
                role="button"
                tabIndex={0}
                aria-pressed={isBlueVisible}
                aria-label={`${member.name} — toggle mentor card`}
                onPointerEnter={(e) => {
                  if (e.pointerType === "mouse") {
                    setHoveredId(member.id);
                    setForcedPhotoId(null);
                  }
                }}
                onPointerLeave={(e) => {
                  if (e.pointerType === "mouse") {
                    setHoveredId((prev) => (prev === member.id ? null : prev));
                    setForcedPhotoId((prev) => (prev === member.id ? null : prev));
                  }
                }}
                onClick={() => handleMediaClick(member.id, isMouseHovered)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleMediaClick(member.id, isMouseHovered);
                  }
                }}
              >
                {member.photo ? (
                  <img
                    src={member.photo}
                    alt={member.name}
                    className="team-card-photo"
                    loading="lazy"
                    decoding="async"
                  />
                ) : (
                  <StudioPortraitFallback initials={member.initials} variant={member.variant} />
                )}

                <div className="team-card-blue-layer" aria-hidden={!isBlueVisible}>
                  <div>
                    <p className="team-blue-kicker">Mentor Spotlight</p>
                    <p className="team-blue-title">{member.name}</p>
                    <p className="team-blue-role">{member.role}</p>
                    {member.description && (
                      <p className="team-blue-desc">{member.description}</p>
                    )}
                  </div>
                </div>
              </div>

              <div className="team-card-body">
                <h3 className="team-card-name">{member.name}</h3>
                <p className="team-card-role">{member.role}</p>

                <div className="team-working-row">
                  <span className="team-working-label">Working At</span>
                  <span className="team-company-mark">
                    {member.companyLogo ? (
                      <img
                        src={member.companyLogo}
                        alt={member.companyName}
                        className="team-company-logo"
                      />
                    ) : (
                      <>
                        <span className="team-company-dot" aria-hidden="true" />
                        <span>{member.companyName}</span>
                      </>
                    )}
                  </span>
                </div>

                <div className="team-card-footer">
                  <a
                    className="team-linkedin-link"
                    href={member.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${member.name} LinkedIn Profile`}
                    title="LinkedIn Profile"
                  >
                    <span className="team-linkedin-badge" aria-hidden="true">
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
                      </svg>
                    </span>
                  </a>

                  <a
                    className="team-portfolio-link"
                    href={member.portfolioUrl}
                    target={isExternalPortfolio ? "_blank" : undefined}
                    rel={isExternalPortfolio ? "noopener noreferrer" : undefined}
                    aria-label={`${member.name} Portfolio`}
                    title="Portfolio"
                  >
                    <span className="team-portfolio-badge" aria-hidden="true">
                      <svg
                        width="15"
                        height="15"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.1"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <rect x="3" y="7" width="18" height="13" rx="2" />
                        <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                      </svg>
                    </span>
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
