import Reveal from "../components/Reveal";
import member1Img from "../assets/team/member-1.jpg";
import member2Img from "../assets/team/member-2.jpg";
import member3Img from "../assets/team/member-3.jpg";

const TICKER_SERVICES = [
  "WEB DEVELOPMENT",
  "BRANDING",
  "PRODUCT DESIGN",
  "DIGITAL MARKETING",
  "AI PHOTOGRAPHY",
];

const APPROACH_STEPS = [
  {
    num: "/01",
    title: "Discover",
    desc: "We start by listening and learning—diving deep into your brand, audience, and goals to uncover insights that shape every decision.",
    icon: (
      <svg viewBox="0 0 64 48" fill="none" stroke="currentColor" strokeWidth="1.2">
        <rect x="6" y="6" width="18" height="36" rx="9" />
        <rect x="16" y="6" width="18" height="36" rx="9" />
        <rect x="26" y="6" width="18" height="36" rx="9" />
        <rect x="36" y="6" width="18" height="36" rx="9" />
      </svg>
    ),
  },
  {
    num: "/02",
    title: "Create",
    desc: "With clarity in hand, we craft bold ideas and transform them into designs, stories, and experiences that resonate.",
    icon: (
      <svg viewBox="0 0 64 48" fill="none" stroke="currentColor" strokeWidth="1.2">
        <path d="M14 42c-8-10 8-18 0-30" />
        <path d="M24 42c-8-10 8-18 0-30" />
        <path d="M34 42c-8-10 8-18 0-30" />
        <path d="M44 42c-8-10 8-18 0-30" />
      </svg>
    ),
  },
  {
    num: "/03",
    title: "Deliver",
    desc: "From concept to launch, we ensure every detail is polished, impactful, and aligned with your vision for lasting results.",
    icon: (
      <svg viewBox="0 0 64 48" fill="none" stroke="currentColor" strokeWidth="1.2">
        <polygon points="18,6 28,24 18,42 8,24" />
        <polygon points="28,6 38,24 28,42 18,24" />
        <polygon points="38,6 48,24 38,42 28,24" />
        <polygon points="48,6 58,24 48,42 38,24" />
      </svg>
    ),
  },
];

const AWARDS = [
  { name: "Awwwards", detail: "7x Honorable Mention", year: "2024" },
  { name: "CSS Design", detail: "2x Website of the Day", year: "2025" },
  { name: "Dribbble", detail: "2x Design of the Day", year: "2025" },
  { name: "Behance", detail: "5x Featured Design", year: "2026" },
];

export default function AboutPage() {
  return (
    <div className="page about-page">
      {/* 1. Giant ABOUT US Hero + Ticker */}
      <section className="about-hero">
        <Reveal>
          <h1 className="about-giant-title">ABOUT US</h1>
        </Reveal>
      </section>

      <div className="about-ticker-bar" aria-label="Capabilities">
        <div className="about-ticker-track">
          {[
            ...TICKER_SERVICES,
            ...TICKER_SERVICES,
            ...TICKER_SERVICES,
            ...TICKER_SERVICES,
          ].map((item, idx) => (
            <span key={idx} className="about-ticker-item">
              <span>{item}</span>
              <span className="about-ticker-dot">•</span>
            </span>
          ))}
        </div>
      </div>

      {/* 2. Driven by Creativity + 2x2 Bento Stats */}
      <section className="about-results-section">
        <Reveal className="about-results-grid">
          <div className="about-results-left">
            <h2>
              Driven by creativity, defined by <span>results</span> that speak for themselves.
            </h2>
            <a href="/contact" className="about-talk-btn">
              LET&rsquo;S TALK
            </a>
          </div>

          <div className="about-bento-stats">
            <div className="about-bento-card about-bento-card-dark">
              <strong>4</strong>
              <span>Core divisions: Solution, Academy, Ventures &amp; Community</span>
            </div>
            <div className="about-bento-card">
              <strong>2–6 mo</strong>
              <span>Job-ready training &amp; internship programs</span>
            </div>
            <div className="about-bento-card">
              <strong>120 hrs</strong>
              <span>Hands-on internship for college students</span>
            </div>
            <div className="about-bento-card">
              <strong>Navsari</strong>
              <span>Serving businesses &amp; youth across Gujarat</span>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 2b. The Story Behind Viby (3-Column Bento) */}
      <section className="about-story-bento-section">
        <Reveal>
          <div className="about-story-bento-head">
            <span className="about-story-bento-kicker">
              <span className="about-kicker-dot" />
              THE STORY BEHIND VIBY
            </span>
            <h2>
              Built from the operational gaps
              <br />
              growing businesses face every day
            </h2>
          </div>

          <div className="about-story-bento-grid">
            <div className="about-story-col">
              <div className="about-story-photo">
                <img loading="lazy" decoding="async" src={member1Img} alt="Viby team collaboration" />
              </div>
              <div className="about-story-card">
                <h3>Problem we saw</h3>
                <p>
                  Businesses were scaling fast while disconnected tech, marketing, and strategy
                  quietly drained performance and growth.
                </p>
              </div>
            </div>

            <div className="about-story-col">
              <div className="about-story-card">
                <h3>Choice we made</h3>
                <p>
                  We stopped handing over fragmented advice and started owning measurable digital
                  and operational results instead.
                </p>
              </div>
              <div className="about-story-photo">
                <img loading="lazy" decoding="async" src={member2Img} alt="Viby strategy and execution" />
              </div>
            </div>

            <div className="about-story-col">
              <div className="about-story-photo">
                <img loading="lazy" decoding="async" src={member3Img} alt="Viby product builders" />
              </div>
              <div className="about-story-card">
                <h3>Why Viby exists</h3>
                <p>
                  To replace operational chaos with structured systems, talent, and products that
                  perform, scale, and last.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 3. Dark Our Approach Section */}
      <section className="about-approach-section">
        <div className="about-approach-inner">
          <Reveal>
            <div className="about-approach-kicker">
              <span className="about-kicker-dot" />
              <span>OUR APPROACH</span>
            </div>
            <div className="about-approach-head">
              <h2>
                Our approach to turning ideas into <span>impact.</span>
              </h2>
              <p>
                Every project begins with understanding, grows with creativity, and ends with
                impact. Our approach is built to keep things simple, effective, and tailored to
                your vision.
              </p>
            </div>

            <div className="about-approach-cards">
              {APPROACH_STEPS.map((step) => (
                <div key={step.num} className="about-approach-card">
                  <div className="about-approach-card-top">
                    <span className="about-approach-num">{step.num}</span>
                    <span className="about-approach-icon" aria-hidden="true">
                      {step.icon}
                    </span>
                  </div>
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. Awards Section */}
      <section className="about-awards-section">
        <Reveal className="about-awards-grid">
          <div className="about-awards-left">
            <span className="about-kicker-dot" />
            <span>AWARDS</span>
          </div>

          <div className="about-awards-right">
            <h2>
              Celebrating the <span>awards</span> that reflect our passion.
            </h2>

            <div className="about-awards-list">
              {AWARDS.map((award) => (
                <div key={award.name} className="about-award-row">
                  <span className="about-award-name">{award.name}</span>
                  <span className="about-award-detail">{award.detail}</span>
                  <span className="about-award-year">{award.year}</span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* 5. Who We Are / Built by Het Chag. */}
      <section className="about-who-section">
        <Reveal>
          <div className="about-who-head">
            <span className="about-who-pill">FOUNDER</span>
            <h2>Who we are</h2>
          </div>

          <div className="about-who-grid">
            <div className="about-who-photo">
              <img loading="lazy" decoding="async" src={member1Img} alt="Het Chag — Founder of Viby" />
            </div>

            <div className="about-who-card">
              <h3>Built by Het Chag &amp; Team.</h3>
              <p>
                Viby started with a practical vision: bringing technology, marketing, talent
                development, and venture building under one roof so businesses and young builders
                can grow together without disconnected silos.
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 4. Dark Got a project? CTA */}
      <section className="about-dark-cta">
        <div className="about-dark-cta-inner">
          <h2>
            Got a project?
            <br />
            Let&rsquo;s work <span>together.</span>
          </h2>
          <a href="/contact" className="about-book-btn">
            BOOK A CALL
          </a>
        </div>
      </section>
    </div>
  );
}
