import Reveal from "./Reveal";

export default function InternshipBannerSection() {
  return (
    <section className="intern-course-section" aria-label="Viby Internship Program">
      <svg
        viewBox="0 0 1200 520"
        preserveAspectRatio="none"
        fill="none"
        className="intern-section-bg-svg"
        aria-hidden="true"
      >
        <path
          d="M-20 430 C 180 390, 320 520, 420 260 C 500 55, 660 65, 760 270 C 860 475, 1020 310, 1220 140"
          stroke="rgba(3, 49, 208, 0.06)"
          strokeWidth="12"
          strokeLinecap="round"
        />
        <polygon
          points="605,82 614,104 638,107 620,123 625,147 605,135 585,147 590,123 572,107 596,104"
          fill="#0331d0"
        />
        <polygon
          points="1090,130 1096,144 1111,146 1100,156 1103,171 1090,163 1077,171 1080,156 1069,146 1084,144"
          fill="#0331d0"
        />
        <polygon
          points="735,418 739,427 749,428 742,435 744,445 735,439 726,445 728,435 721,428 731,427"
          fill="#0331d0"
        />
      </svg>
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
