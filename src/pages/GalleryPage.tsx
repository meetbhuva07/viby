import Reveal from "../components/Reveal";
import ProductEditingGallery from "../components/ProductEditingGallery";
import Cta from "../components/Cta";

export default function GalleryPage() {
  return (
    <div className="page gallery-page">
      <section className="page-hero">
        <Reveal>
          <a href="#/" className="gallery-back-link">
            <span aria-hidden="true">←</span> Back to Home
          </a>
          <h1>
            Commercial Product <em>Showcase.</em>
          </h1>
          <p className="page-hero-summary">
            Every AI-generated visual, luxury product render, and studio-edited frame curated
            across perfumes, leather wallets, and accessories.
          </p>
        </Reveal>
      </section>

      <section className="section gallery-page-section">
        <ProductEditingGallery mode="board" />
      </section>

      <Cta
        title="Need visuals like these for your brand?"
        desc="Let's create studio-grade AI product imagery and high-converting commercial creatives for your store."
        buttonText="Work With Us"
        buttonLink="#/contact"
      />
    </div>
  );
}
