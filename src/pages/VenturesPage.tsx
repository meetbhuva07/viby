import Reveal from "../components/Reveal";
import Cta from "../components/Cta";

const OUR_VENTURES = [
  {
    num: "01",
    name: "AI Jamin",
    desc: "A real estate marketplace for agricultural and non-agricultural (NA) land.",
    url: "https://aijamin.in/",
  },
  {
    num: "02",
    name: "Kizzo",
    desc: "A D2C brand selling perfumes, wallets, belts and brass idols through its Shopify store and Amazon.",
    url: "https://kizzo.in/",
  },
  {
    num: "03",
    name: "Broker Streets",
    desc: "A fintech SaaS product that helps diamond businesses manage deals, daily finance, bookkeeping and analytics.",
    url: "https://diamond-finance-delta.vercel.app/",
  },
  {
    num: "04",
    name: "Biz Connect",
    desc: "A launchpad and PR platform for Indian startups.",
    url: "https://bizzconnect-seven.vercel.app/",
  },
];

const VENTURE_STEPS = [
  {
    num: "01",
    title: "Identify",
    desc: "Find interesting problems, industry gaps and real consumer opportunities.",
  },
  {
    num: "02",
    title: "Validate",
    desc: "Talk to users, research market dynamics, and aggressively test assumptions.",
  },
  {
    num: "03",
    title: "Build",
    desc: "Create focused products, services, or lean business models around validated opportunities.",
  },
  {
    num: "04",
    title: "Launch",
    desc: "Put them into the real world to get real feedback and user traction.",
  },
  {
    num: "05",
    title: "Scale",
    desc: "Double down with technology, capital, and marketing on ideas that show genuine potential.",
  },
];

export default function VenturesPage() {
  return (
    <div className="page ventures-page">
      {/* 1. Editorial Hero */}
      <section className="ventures-hero">
        <Reveal>
          <span className="ventures-eyebrow">
            We don&rsquo;t just work on businesses. We build them too.
          </span>
          <h1 className="ventures-hero-title">
            Startups Built in Navsari by <span>Viby Ventures</span>
          </h1>
          <div className="ventures-hero-meta">
            <p className="ventures-hero-summary">
              Viby Ventures is our internal venture-building arm where we identify problems,
              explore opportunities and build products and businesses of our own.
            </p>
            <div className="ventures-hero-actions">
              <a className="ventures-btn-primary" href="#our-ventures">
                Explore Our Ventures <span>↓</span>
              </a>
              <a className="ventures-btn-ghost" href="/contact">
                Pitch an Idea <span>↗</span>
              </a>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 1.5 Our Ventures */}
      <section className="section ecosystem-section" id="our-ventures">
        <div className="section-heading">
          <h2>Our Ventures</h2>
        </div>

        <div className="ecosystem-grid">
          {OUR_VENTURES.map((venture, i) => (
            <Reveal
              as="article"
              key={venture.num}
              delay={(i % 3) as 0 | 1 | 2}
              className="ecosystem-card"
            >
              <div className="card-top">
                <span className="card-num">{venture.num}</span>
                <span className="card-pill">Venture</span>
              </div>
              <h3>{venture.name}</h3>
              <p>{venture.desc}</p>
              <a
                href={venture.url}
                target="_blank"
                rel="noopener noreferrer"
                className="card-action"
              >
                Visit {venture.name} ↗
              </a>
            </Reveal>
          ))}
        </div>

        <p style={{ textAlign: "center", marginTop: "28px", color: "#4b5563", fontSize: "15px" }}>
          More ventures are on the way.
        </p>
      </section>

      {/* 2. Dark 5-Step Venture Pipeline */}
      <section className="ventures-pipeline-section" id="what-we-do">
        <div className="ventures-pipeline-inner">
          <Reveal>
            <div className="ventures-kicker">
              <span className="ventures-kicker-dot" />
              <span>VENTURE PIPELINE</span>
            </div>
            <div className="ventures-pipeline-head">
              <h2>
                From problem to <span>possibility.</span>
              </h2>
              <p>We look for problems worth solving. Then we execute systematically.</p>
            </div>

            <div className="ventures-pipeline-grid">
              {VENTURE_STEPS.map((step) => (
                <article key={step.num} className="ventures-pipeline-card">
                  <span className="ventures-step-num">/{step.num}</span>
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. 2-Column Approach Split */}
      <section className="ventures-approach-band">
        <Reveal className="ventures-approach-grid">
          <div className="ventures-approach-left">
            <div className="ventures-kicker ventures-kicker-dark">
              <span className="ventures-kicker-dot" />
              <span>OUR APPROACH</span>
            </div>
            <h2>
              Think like a startup. <span>Build like a business.</span>
            </h2>
          </div>
          <div className="ventures-approach-right">
            <p className="ventures-approach-lead">
              We don&rsquo;t want to build products just because we can. We want to build things
              people actually need.
            </p>
            <p className="ventures-approach-body">
              That means starting small, testing quickly, learning from the market and improving
              along the way.
            </p>
          </div>
        </Reveal>
      </section>

      {/* 4. Blue Manifesto Card */}
      <section className="ventures-manifesto-section">
        <Reveal className="ventures-manifesto-card">
          <span className="ventures-manifesto-pill">HONEST VENTURE PHILOSOPHY</span>
          <h2>
            Some ideas stay ideas. <span>That&rsquo;s okay.</span>
          </h2>
          <p>
            The goal isn&rsquo;t to make every idea successful.{" "}
            <strong>The goal is to discover the ideas worth pursuing.</strong>
          </p>
        </Reveal>
      </section>

      {/* CTA */}
      <Cta
        title="Have an idea worth exploring?"
        desc="We'd love to hear it. Whether you're an entrepreneur, collaborator, or looking for a venture partner, reach out."
        buttonText="Pitch an Idea"
        buttonLink="/contact"
        label="[ VENTURE COLLABORATION ]"
      />
    </div>
  );
}
