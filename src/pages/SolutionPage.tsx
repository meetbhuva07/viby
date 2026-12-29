import { Rocket, Play, Zap, Users } from "lucide-react";
import Reveal from "../components/Reveal";
import Cta from "../components/Cta";

const SERVICES_DETAILED = [
  {
    num: "01",
    category: "Technology",
    tagline: "Build better digital experiences.",
    desc: "We create practical digital solutions that help businesses operate, sell and grow.",
    items: [
      "Website Development",
      "Shopify & E-commerce",
      "AI Tools & Implementation",
    ],
  },
  {
    num: "02",
    category: "Marketing",
    tagline: "Get discovered. Stay relevant. Grow.",
    desc: "We help businesses build their digital presence and connect with the people who matter.",
    items: [
      "Digital Marketing",
      "SEO",
      "Social Media",
      "Content Creation",
      "Performance Marketing",
      "Email & CRM",
    ],
  },
  {
    num: "03",
    category: "Business Development",
    tagline: "Find opportunities. Create growth.",
    desc: "Growth isn't always about spending more on marketing. Sometimes it's about finding the right market, customer or opportunity.",
    items: ["Lead Generation", "Market Research"],
  },
  {
    num: "04",
    category: "Consulting",
    tagline: "Sometimes, you just need a different perspective.",
    desc: "We work with businesses to understand challenges, evaluate opportunities and create practical strategies.",
    items: [
      "Business Strategy",
      "E-commerce Consulting",
      "Startup Consulting",
      "Technology Consulting",
      "Marketing Consulting",
    ],
  },
];

const APPROACH_STEPS = [
  {
    num: "01",
    title: "Understand",
    desc: "We learn about your business, goals and the problem you're trying to solve.",
  },
  {
    num: "02",
    title: "Think",
    desc: "We research, analyse and identify the most practical approach.",
  },
  {
    num: "03",
    title: "Build",
    desc: "We turn the plan into something real.",
  },
  {
    num: "04",
    title: "Improve",
    desc: "We measure, learn and make it better.",
  },
];

const AUDIENCE_STAGES = [
  {
    title: "Startups",
    desc: "From validating an idea to building the first version.",
  },
  {
    title: "Small Businesses",
    desc: "Helping traditional and service-based businesses adopt better technology and marketing.",
  },
  {
    title: "D2C Brands",
    desc: "Building and improving digital storefronts, marketing systems and customer journeys.",
  },
  {
    title: "Local Brands",
    desc: "Helping businesses build visibility and reach customers beyond their immediate location.",
  },
  {
    title: "Entrepreneurs",
    desc: "Turning business ideas into something structured, actionable and real.",
  },
];

export default function SolutionPage() {
  return (
    <div className="page solution-page">
      {/* Page Hero */}
      <section
        className="page-hero"
        style={{
          position: "relative",
          overflow: "hidden",
          textAlign: "center",
          padding: "clamp(64px, 8vw, 108px) 20px clamp(48px, 6vw, 80px)",
          borderTop: "none",
          borderBottom: "none",
          backgroundColor: "#fefefe",
          backgroundImage:
            "radial-gradient(circle at 20% 25%, rgba(255, 214, 170, 0.14), transparent 45%), radial-gradient(circle at 80% 35%, rgba(3, 49, 208, 0.07), transparent 48%), linear-gradient(to right, rgba(17, 17, 17, 0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(17, 17, 17, 0.035) 1px, transparent 1px)",
          backgroundSize: "100% 100%, 100% 100%, 56px 56px, 56px 56px",
        }}
      >
        {/* Subtle decorative background shapes */}
        <span
          aria-hidden="true"
          style={{
            position: "absolute",
            top: "14%",
            left: "7%",
            width: "96px",
            height: "96px",
            borderRadius: "24px",
            background: "rgba(3, 49, 208, 0.04)",
            border: "1px solid rgba(3, 49, 208, 0.06)",
            pointerEvents: "none",
          }}
        />
        <span
          aria-hidden="true"
          style={{
            position: "absolute",
            top: "22%",
            right: "8%",
            width: "120px",
            height: "120px",
            borderRadius: "9999px",
            background: "rgba(255, 255, 255, 0.65)",
            border: "1px solid rgba(3, 49, 208, 0.07)",
            pointerEvents: "none",
          }}
        />
        <span
          aria-hidden="true"
          style={{
            position: "absolute",
            bottom: "10%",
            right: "16%",
            width: "72px",
            height: "72px",
            borderRadius: "18px",
            background: "rgba(3, 49, 208, 0.035)",
            border: "1px solid rgba(3, 49, 208, 0.05)",
            pointerEvents: "none",
          }}
        />
        <Reveal>
          <div style={{ maxWidth: "780px", margin: "0 auto" }}>
            <h1
              style={{
                fontSize: "clamp(34px, 5.2vw, 60px)",
                lineHeight: 1.12,
                letterSpacing: "-0.03em",
                fontWeight: 400,
                color: "#111111",
                margin: "0 auto 18px",
              }}
            >
              <strong style={{ fontWeight: 800, color: "#0331d0" }}>Build</strong>{" "}
              Digital Solutions That
              <br />
              Move Businesses{" "}
              <strong style={{ fontWeight: 800, color: "#0331d0" }}>Forward</strong>
            </h1>

            <p
              style={{
                maxWidth: "560px",
                margin: "0 auto 28px",
                fontSize: "clamp(15px, 1.5vw, 17px)",
                lineHeight: 1.6,
                color: "#5f636e",
              }}
            >
              Technology, marketing, business development, and consulting to help startups,
              small businesses, and D2C brands scale without the guesswork.
            </p>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "center",
                gap: "12px",
                marginBottom: "38px",
              }}
            >
              <a
                href="/contact"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "13px 24px",
                  borderRadius: "9999px",
                  background: "#0331d0",
                  color: "#ffffff",
                  fontWeight: 600,
                  fontSize: "14px",
                }}
              >
                <Rocket size={16} />
                <span>Start a Project</span>
              </a>
              <a
                href="#services-list"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "13px 24px",
                  borderRadius: "9999px",
                  background: "#eef2ff",
                  color: "#111111",
                  fontWeight: 600,
                  fontSize: "14px",
                }}
              >
                <Play size={15} />
                <span>View Services</span>
              </a>
            </div>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "center",
                gap: "28px 44px",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "12px", textAlign: "left" }}>
                <span
                  style={{
                    width: "40px",
                    height: "40px",
                    borderRadius: "9999px",
                    background: "#0331d0",
                    color: "#ffffff",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <Zap size={17} />
                </span>
                <div>
                  <strong style={{ display: "block", fontSize: "14px", color: "#111111" }}>
                    Fast Execution
                  </strong>
                  <span style={{ fontSize: "13px", color: "#5f636e" }}>
                    Practical solutions built to ship
                  </span>
                </div>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: "12px", textAlign: "left" }}>
                <span
                  style={{
                    width: "40px",
                    height: "40px",
                    borderRadius: "9999px",
                    background: "#0331d0",
                    color: "#ffffff",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <Users size={17} />
                </span>
                <div>
                  <strong style={{ display: "block", fontSize: "14px", color: "#111111" }}>
                    Direct Partnership
                  </strong>
                  <span style={{ fontSize: "13px", color: "#5f636e" }}>
                    Work directly with our builders
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Services Grid */}
      <section className="section" id="services-list">
        <div className="section-heading">
          <h2>
            What we do for <span>businesses.</span>
          </h2>
          <p>Four pillars designed to take your business from problem to practical solution.</p>
        </div>

        <div className="solution-services-grid">
          {SERVICES_DETAILED.map((service, i) => (
            <Reveal
              as="article"
              key={service.num}
              delay={(i % 2) as 0 | 1}
              className="solution-service-card"
            >
              <div className="card-top">
                <span className="card-num">{service.num}</span>
                <span className="card-pill">{service.category}</span>
              </div>
              <h3>{service.tagline}</h3>
              <p>{service.desc}</p>
              <div className="service-items-box">
                <span className="items-heading">Services &amp; Capabilities:</span>
                <ul>
                  {service.items.map((item) => (
                    <li key={item}>
                      <i>•</i> {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Approach */}
      <section className="section approach-section">
        <div className="section-heading">
          <h2>
            We keep it <span>simple.</span>
          </h2>
          <p>A clear, proven framework from first conversation to measurable result.</p>
        </div>

        <div className="approach-grid">
          {APPROACH_STEPS.map((step, i) => (
            <Reveal
              as="article"
              key={step.num}
              delay={(i % 2) as 0 | 1}
              className="approach-card"
            >
              <b>{step.num}</b>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Who We Work With */}
      <section className="section who-stages-section">
        <Reveal className="reasons-top">
          <h2>
            Small enough to understand you. <span>Ambitious enough to think big.</span>
          </h2>
          <p>
            We work with businesses at different stages, tailoring our approach to what actually
            creates momentum for your specific model.
          </p>
        </Reveal>

        <div className="stages-grid">
          {AUDIENCE_STAGES.map((stage, i) => (
            <Reveal
              as="article"
              key={stage.title}
              delay={(i % 2) as 0 | 1}
              className="stage-card"
            >
              <span className="stage-num">0{i + 1}</span>
              <h3>{stage.title}</h3>
              <p>{stage.desc}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <Cta
        title="Have a business problem?"
        desc="Tell us what you're working on, where you need support, and how we can help you build momentum."
        buttonText="Tell Us About Your Project"
        buttonLink="/contact"
        label="[ LET'S CONNECT ]"
      />
    </div>
  );
}
