import Reveal from "./Reveal";

export default function InternshipBannerSection() {
  return (
    <section className="intern-course-section" aria-label="Viby Internship Program">
      <div className="intern-course-inner">
        <Reveal>
          <div className="intern-course-grid">
            <div className="intern-course-main">
              <h2 className="intern-course-title">
                Find the right
                <br />
                <span>internship</span> for you
              </h2>
              <p className="intern-course-sub">
                Hands-on internships in Web, App, UI/UX, and AI product building based on your
                interests and goals.
              </p>
              <div className="intern-course-actions">
                <a href="#/academy" className="intern-course-btn">
                  Find internship
                </a>
                <a href="#/contact" className="intern-course-link">
                  Apply now <span>↗</span>
                </a>
              </div>

              <div className="intern-stat-cards">
                <div className="intern-stat-card intern-stat-white">
                  <span className="intern-stat-tag intern-tag-blue">Tech &amp; Design</span>
                  <span className="intern-stat-label">tracks</span>
                  <strong className="intern-stat-num">+10</strong>
                </div>

                <div className="intern-stat-card intern-stat-lavender">
                  <span className="intern-stat-tag intern-tag-gold">Live</span>
                  <span className="intern-stat-label">projects</span>
                  <strong className="intern-stat-num">+50</strong>
                </div>

                <div className="intern-stat-card intern-stat-yellow">
                  <span className="intern-stat-tag intern-tag-white">★★★★★ 5.0</span>
                  <span className="intern-stat-label">interns trained</span>
                  <strong className="intern-stat-num">+100</strong>
                </div>
              </div>
            </div>

            <div className="intern-illustration-placeholder">
              <img
                src="/images/intership.png"
                alt="Viby Internship Illustration"
                className="intern-girl-img"
                loading="lazy"
                decoding="async"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
