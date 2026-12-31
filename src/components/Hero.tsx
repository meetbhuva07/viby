import { ArrowRight, Calendar } from "lucide-react";
const member1Img = "/members/meet bhuva.png";
const member2Img = "/members/Dishant Mittha .jpeg";
const member3Img = "/members/Nishit Patel.png";
import BrandScroll from "./BrandScroll";
import Reveal from "./Reveal";

export default function Hero() {
  return (
    <section className="hero-mind" id="home">
      <div className="hero-mind-glow-left" aria-hidden="true" />
      <div className="hero-mind-glow-right" aria-hidden="true" />
      <div className="hero-mind-grid" aria-hidden="true">
        <span className="hero-m-plus hero-m-plus-tl" />
        <span className="hero-m-plus hero-m-plus-tr" />
        <span className="hero-m-plus hero-m-plus-bl" />
        <span className="hero-m-plus hero-m-plus-br" />
      </div>

      <div className="hero-mind-stage">
        {/* Top-Left Tilted Progress Card */}
        <div className="hero-m-float hero-m-tl" aria-hidden="true">
          <div className="hero-m-prog-card card-tilt-left">
            <div className="hero-m-prog-top">
              <img loading="lazy" decoding="async" src="/members/diviya.jpeg" alt="Diya Patel" />
              <div>
                <strong>Diya Patel</strong>
                <span>Started Mon 14 Oct, 2026</span>
              </div>
            </div>
            <div className="hero-m-prog-meta">Week 6, Day 5</div>
            <div className="hero-m-prog-bar">
              <i style={{ width: "68%" }} />
            </div>
          </div>
        </div>

        {/* Top-Right Tilted Progress Card */}
        <div className="hero-m-float hero-m-tr" aria-hidden="true">
          <div className="hero-m-prog-card card-tilt-right">
            <div className="hero-m-prog-top">
              <img loading="lazy" decoding="async" src="/members/Tanmay Patel.jpeg" alt="Tanmay Patel" />
              <div>
                <strong>Tanmay Patel</strong>
                <span>Started Wed 27 Oct, 2026</span>
              </div>
            </div>
            <div className="hero-m-prog-meta">Week 8, Day 3</div>
            <div className="hero-m-prog-bar">
              <i style={{ width: "84%" }} />
            </div>
          </div>
        </div>

        {/* Bottom-Left Dark Pill Chip */}
        <div className="hero-m-float hero-m-bl" aria-hidden="true">
          <div className="hero-m-speaker-pill pill-dark">
            <img loading="lazy" decoding="async" src="/members/meet bhuva.png" alt="Meet Bhuva" />
            <div>
              <strong>Meet Bhuva</strong>
              <span>Frontend Developer · Viby</span>
            </div>
            <span className="hero-m-cursor cursor-dark">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M5.5 3.21V20.8c0 .45.54.67.85.35l4.86-4.86a.5.5 0 0 1 .35-.15h6.87a.5.5 0 0 0 .35-.85L6.35 2.85a.5.5 0 0 0-.85.35Z" />
              </svg>
            </span>
          </div>
        </div>

        {/* Bottom-Right Blue Pill Chip */}
        <div className="hero-m-float hero-m-br" aria-hidden="true">
          <div className="hero-m-speaker-pill pill-blue">
            <img loading="lazy" decoding="async" src="/members/Dishant Mittha .jpeg" alt="" />
            <div>
              <strong>Dishant Mittha</strong>
              <span>Fullstack Developer</span>
            </div>
            <span className="hero-m-cursor cursor-blue">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M5.5 3.21V20.8c0 .45.54.67.85.35l4.86-4.86a.5.5 0 0 1 .35-.15h6.87a.5.5 0 0 0 .35-.85L6.35 2.85a.5.5 0 0 0-.85.35Z" />
              </svg>
            </span>
          </div>
        </div>

        {/* Center Typography + Overlapping Tilted Session Card */}
        <div className="hero-mind-center">
          <Reveal>
            <div className="hero-mind-headline-wrap">
              <p
                style={{
                  fontSize: "13px",
                  fontWeight: 600,
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  color: "#0331d0",
                  margin: "0 0 10px",
                }}
              >
                Ideas Matter. Empowering Builders.
              </p>
              <h1 className="hero-mind-title">
                Websites, Apps &amp;
                <br />
                Digital Marketing
                <br />
                <span className="hero-m-muted">Company in Navsari</span>
              </h1>

              {/* Center Tilted Floating Card */}
              <div className="hero-m-session-card" aria-hidden="true">
                <div className="hero-m-session-top">
                  <span className="hero-m-session-kicker">Strategy Call with</span>
                  <strong>Het Chag &amp; Team</strong>
                  <div className="hero-m-session-tags">
                    <span>
                      <i /> Web
                    </span>
                    <span>
                      <i /> AI &amp; App
                    </span>
                  </div>
                </div>
                <div className="hero-m-session-bottom">
                  <Calendar size={13} strokeWidth={2.2} />
                  <span>12:00 PM · Today</span>
                </div>
              </div>
            </div>

            <p className="hero-mind-sub">
              We help startups, small businesses and D2C brands build and grow online. We also train and intern the next generation of builders.
            </p>

            <div className="hero-mind-actions">
              <a href="#ecosystem" className="hero-m-btn-light">
                Learn More
              </a>
              <a href="/contact" className="hero-m-btn-dark">
                <span>Get Started</span>
                <ArrowRight size={15} strokeWidth={2.2} />
              </a>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Bottom Integrated Brand Strip */}
      <div className="hero-mind-brands">
        <BrandScroll label="" />
      </div>
    </section>
  );
}
