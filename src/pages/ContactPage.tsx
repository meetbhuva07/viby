import { useState } from "react";
import Reveal from "../components/Reveal";

const GOOGLE_MAPS_DIRECT_URL =
  "https://maps.google.com/?q=138+Central+Business+Hub+Jamalpore+Navsari+Gujarat+India";

export default function ContactPage() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard?.writeText("vibysolution@gmail.com").catch(() => {});
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <div className="page contact-page">
      {/* Hero */}
      <section className="page-hero contact-hero">
        <Reveal>
          <div className="contact-hero-eyebrow">
            <span className="live-dot" />
            <span>GET IN TOUCH · NAVSARI, GUJARAT</span>
          </div>
          <h1>
            Let&rsquo;s build <em>something.</em>
          </h1>
          <div className="contact-hero-bulletins">
            <p>Have a business you&rsquo;re trying to grow?</p>
            <p>Need help with technology or marketing?</p>
            <p>Have a project in mind?</p>
            <p>Or simply want to talk?</p>
            <b>Reach out.</b>
          </div>
        </Reveal>
      </section>

      {/* Main Contact Bento Layout */}
      <section className="section contact-main-section">
        <div className="contact-bento-wrap">
          {/* Top Row: 3 Interactive Contact Channel Cards */}
          <div className="contact-channels-grid">
            {/* Email Card */}
            <Reveal delay={0} className="contact-channel-reveal">
              <a
                href="mailto:vibysolution@gmail.com"
                className="contact-channel-card"
              >
                <div className="contact-channel-top">
                  <span className="contact-channel-icon" aria-hidden="true">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <rect x="2" y="4" width="20" height="16" rx="2" />
                      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                    </svg>
                  </span>
                  <span className="contact-channel-arrow" aria-hidden="true">
                    ↗
                  </span>
                </div>

                <div className="contact-channel-body">
                  <span className="contact-channel-label">01 · EMAIL</span>
                  <h3>Email</h3>
                  <span className="contact-channel-value">
                    vibysolution@gmail.com
                  </span>
                  <p>For business enquiries, partnerships and general questions.</p>
                </div>

                <div className="contact-channel-footer">
                  <button
                    type="button"
                    className="contact-copy-btn"
                    onClick={handleCopyEmail}
                  >
                    {copiedEmail ? "Copied ✓" : "Copy Email"}
                  </button>
                </div>
              </a>
            </Reveal>

            {/* Instagram Card */}
            <Reveal delay={1} className="contact-channel-reveal">
              <a
                href="https://instagram.com/VibySolution"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-channel-card"
              >
                <div className="contact-channel-top">
                  <span className="contact-channel-icon" aria-hidden="true">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                    </svg>
                  </span>
                  <span className="contact-channel-arrow" aria-hidden="true">
                    ↗
                  </span>
                </div>

                <div className="contact-channel-body">
                  <span className="contact-channel-label">02 · SOCIAL</span>
                  <h3>Instagram</h3>
                  <span className="contact-channel-value">@VibySolution</span>
                  <p>
                    Follow us for what we&rsquo;re building, learning and working
                    on.
                  </p>
                </div>
              </a>
            </Reveal>

            {/* LinkedIn Card */}
            <Reveal delay={2} className="contact-channel-reveal">
              <a
                href="https://www.linkedin.com/in/het-chag/"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-channel-card"
              >
                <div className="contact-channel-top">
                  <span className="contact-channel-icon" aria-hidden="true">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                      <rect x="2" y="9" width="4" height="12" />
                      <circle cx="4" cy="4" r="2" />
                    </svg>
                  </span>
                  <span className="contact-channel-arrow" aria-hidden="true">
                    ↗
                  </span>
                </div>

                <div className="contact-channel-body">
                  <span className="contact-channel-label">03 · NETWORK</span>
                  <h3>LinkedIn</h3>
                  <span className="contact-channel-value">
                    Viby Solution / Het Chag
                  </span>
                  <p>Company updates, projects and opportunities.</p>
                </div>
              </a>
            </Reveal>
          </div>

          {/* Bottom Row: Headquarters Details + Interactive Map */}
          <Reveal delay={1}>
            <div className="contact-hq-card">
              <div className="contact-hq-details">
                <div>
                  <span className="contact-badge">LOCATION</span>
                  <h2>Viby Solution</h2>
                  <address>
                    138, Central Business Hub
                    <br />
                    Opposite Mahendra Brothers
                    <br />
                    Jamalpore, Navsari
                    <br />
                    Gujarat, India
                  </address>
                  <div className="location-pin-indicator">
                    <span className="pulse" />
                    Navsari, Gujarat · Headquarters
                  </div>
                </div>

                <div className="contact-hq-actions">
                  <a
                    href="mailto:vibysolution@gmail.com"
                    className="button button-blue"
                  >
                    Email Us <span>↗</span>
                  </a>
                  <a
                    href={GOOGLE_MAPS_DIRECT_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="button button-dark"
                  >
                    Open in Maps <span>↗</span>
                  </a>
                </div>
              </div>

              <div className="contact-hq-map">
                <iframe
                  title="Viby Solutions Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3372.392263581632!2d72.94266407471179!3d20.92781329123917!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be0f701651b0cc9%3A0x9bf3898f65da0b60!2scentral%20business%20hub%2C%20140%2C%20Gandevi%20Rd%2C%20opp.%20Mahendra%20brother%E2%80%99s%2C%20Vimal%20Park%2C%20Majur%20Mahajan%20Society%2C%20Jamalpore%2C%20Navsari%2C%20Chhapra%20Part%2C%20Gujarat%20396427!5e1!3m2!1sen!2sin!4v1788846703199!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  className="contact-map-frame"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
