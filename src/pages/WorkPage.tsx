import { Sparkles } from "lucide-react";
import Reveal from "../components/Reveal";
import Work from "../components/Work";
import Cta from "../components/Cta";

export default function WorkPage() {
  return (
    <div className="page work-page">
      {/* Hero */}
      <section className="work-hero">
        <span className="work-hero-blob blob-tr-1" aria-hidden="true" />
        <span className="work-hero-blob blob-tr-2" aria-hidden="true" />
        <span className="work-hero-blob blob-bl-1" aria-hidden="true" />

        <Reveal className="work-hero-inner">
          <h1 className="work-hero-title">
            <span className="work-title-row work-title-row-1">
              <span className="work-wave-badge" aria-hidden="true">
                <Sparkles size={20} strokeWidth={2.2} />
              </span>
              Things we&rsquo;ve
            </span>

            <span className="work-title-row work-title-row-2">
              <span>been building</span>
              <svg
                viewBox="0 0 46 32"
                fill="none"
                className="work-loop-arrow"
                aria-hidden="true"
              >
                <path
                  d="M4 22 C14 6, 30 6, 26 20 C22 29, 12 24, 18 14 C23 6, 36 10, 42 18"
                  stroke="#7da2ff"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                <path
                  d="M36 19 L42 18.5 L40.5 12.5"
                  stroke="#7da2ff"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="work-est-note">
                * Est. in Navsari ·<br />
                Digital Product Studio
              </span>
            </span>

            <span className="work-pill-wrap">
              <span className="work-agency-pill">OUR WORK</span>
              <span className="work-trust-badge">
                <span className="work-trust-dot" aria-hidden="true" />
                <span>
                  Trusted by
                  <br />
                  <strong>15+ Brands</strong>
                </span>
              </span>
            </span>
          </h1>

          <p className="work-hero-summary">
            A selection of projects across digital technology, e-commerce platforms, commercial
            product photo editing, and brand growth.
          </p>
        </Reveal>
      </section>

      {/* Projects List with Future Projects enabled */}
      <Work showAll />

      {/* CTA */}
      <Cta
        title="Have a project in mind?"
        desc="Let's build your next digital platform, e-commerce experience, or marketing engine."
        buttonText="Start a Project"
        buttonLink="#/contact"
        label="[ LET'S BUILD ]"
      />
    </div>
  );
}
