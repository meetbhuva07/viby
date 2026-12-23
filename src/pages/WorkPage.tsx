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
          <p className="work-est-note" style={{ marginBottom: "10px", fontSize: "14px", fontWeight: 600 }}>
            Things we&rsquo;ve been building
          </p>
          <h1 className="work-hero-title">
            Websites, Apps &amp; Digital Products Built in Navsari
          </h1>

          <p className="work-hero-summary">
            Explore our work in web development, ecommerce, product photo editing and brand growth.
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
        buttonLink="/contact"
        label="[ LET'S BUILD ]"
      />
    </div>
  );
}
