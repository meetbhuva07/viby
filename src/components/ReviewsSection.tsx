const member1Img = "/members/meet bhuva.png";
const member2Img = "/members/Dishant Mittha .jpeg";
const member3Img = "/members/Nishit Patel.png";
import Reveal from "./Reveal";

interface ReviewDeckCard {
  id: string;
  tone: "light" | "dark";
  tilt: string;
  quote: string;
  author: string;
  role: string;
  avatar: string;
}

const REVIEW_DECK: ReviewDeckCard[] = [
  {
    id: "deck-1",
    tone: "light",
    tilt: "-6deg",
    quote:
      "I had the pleasure of working with Viby on our new digital storefront. Everything from design to launch felt seamless and impactful.",
    author: "Meet Bhuva",
    role: "Frontend Developer @ AI Jamin",
    avatar: member1Img,
  },
  {
    id: "deck-2",
    tone: "dark",
    tilt: "0deg",
    quote:
      "We worked with Viby on the full redesign of our brand, from concept to delivery. Clear, efficient, and aligned with user needs.",
    author: "Isha Nayka",
    role: "Full Stack Developer @ Kizzo",
    avatar: "/members/isha.jpeg",
  },
  {
    id: "deck-3",
    tone: "light",
    tilt: "-3deg",
    quote:
      "Viby has an incredible eye for design, which is exactly what we needed for our UI/UX-centered platform. 10/10 execution.",
    author: "Nishit Patel",
    role: "Full Stack Developer @ AI Jamin",
    avatar: member3Img,
  },
  {
    id: "deck-4",
    tone: "dark",
    tilt: "1deg",
    quote:
      "We partnered with Viby for AI product shoots and growth strategy. A reliable team that consistently exceeds expectations.",
    author: "Dishant Mittha",
    role: "Fullstack Developer @ Broker Streets",
    avatar: member2Img,
  },
  {
    id: "deck-5",
    tone: "light",
    tilt: "-4deg",
    quote:
      "Working with Viby Solution has been an absolute pleasure. Beyond creativity and professionalism, they truly care about results.",
    author: "Aastha Pankhaniya",
    role: "Web Designer @ Bharat Startup",
    avatar: "/members/aastha.jpeg",
  },
];

export default function ReviewsSection() {
  return (
    <section className="reviews-deck-section" aria-label="Rating and Reviews">
      <div className="reviews-deck-inner">
        <Reveal>
          <div className="reviews-deck-head">
            <svg
              className="rd-doodle rd-doodle-stars"
              viewBox="0 0 64 56"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M20 8L23 16L31 19L23 22L20 30L17 22L9 19L17 16L20 8Z"
                stroke="#7da2ff"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <path
                d="M46 28L48 34L54 36L48 38L46 44L44 38L38 36L44 34L46 28Z"
                stroke="#0331d0"
                strokeWidth="2"
                strokeLinejoin="round"
              />
            </svg>

            <svg
              className="rd-doodle rd-doodle-plus"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M12 3V21M3 12H21"
                stroke="rgba(17, 24, 39, 0.28)"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>

            <span className="reviews-deck-eyebrow">Rating &amp; Reviews</span>
            <h2 className="reviews-deck-title">Trusted by people</h2>
          </div>

          <div className="reviews-deck-row">
            {REVIEW_DECK.map((card) => (
              <article
                key={card.id}
                className={`rd-card rd-card-${card.tone}`}
                style={{ "--rd-tilt": card.tilt } as React.CSSProperties}
              >
                <div className="rd-card-top">
                  <span className="rd-stars" aria-label="5 out of 5 stars">
                    ★★★★★
                  </span>
                  <a href="/contact" className="rd-contact-pill">
                    <span>LET&rsquo;S TALK</span>
                    <span className="rd-contact-circle" aria-hidden="true">
                      ↗
                    </span>
                  </a>
                </div>

                <p className="rd-quote">{card.quote}</p>

                <div className="rd-author-row">
                  <img loading="lazy" decoding="async" src={card.avatar} alt={card.author} className="rd-avatar" />
                  <div>
                    <strong className="rd-author">{card.author}</strong>
                    <span className="rd-role">{card.role}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
