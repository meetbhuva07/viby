import Reveal from "./Reveal";

export default function NavsariSection() {
  return (
    <section className="navsari-section" id="city">
      <div className="navsari-container">
        <Reveal>
          <div className="navsari-center-content">
            <div className="navsari-badge-wrap">
              <span className="live-dot" />
              <span className="navsari-badge">
                ROOTED IN NAVSARI, GUJARAT · CRAFTING GLOBALLY
              </span>
            </div>

            <h2>
              Proudly Born &amp; Built in
              <br />
              <em>The Twin City of South Gujarat.</em>
            </h2>

            <p className="navsari-lead">
              From the historic soil that gave India visionaries like{" "}
              <strong>Jamsetji&nbsp;Tata</strong> and{" "}
              <strong>Dadabhai&nbsp;Naoroji</strong> to the iconic sands of{" "}
              <strong>Dandi</strong>,
              <br className="navsari-desktop-br" /> Navsari is where our
              passion meets relentless execution. We engineer high-performance
              digital products
              <br className="navsari-desktop-br" /> and scalable businesses
              right from our headquarters at{" "}
              <a href="#/contact" className="navsari-inline-link">
                <strong>Central Business Hub,&nbsp;Jamalpore</strong>
              </a>
              .
            </p>

            <div className="navsari-cta-wrap">
              <a href="#/contact" className="button button-blue navsari-cta-btn">
                Let&rsquo;s Build Something <span>↗</span>
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
