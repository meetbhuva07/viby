import member1Img from "../assets/team/member-1.jpg";
import member2Img from "../assets/team/member-2.jpg";
import member3Img from "../assets/team/member-3.jpg";
import Reveal from "./Reveal";

const REEL_CARDS = {
  left: {
    href: "https://www.instagram.com/vibysolution/reel/DdGcvfwI1J7/",
    thumb:
      "https://data-image.sociablekit.com/sources/instagram-reels/vibysolution/DdGcvfwI1J7-thumbnail.webp?v=1789192636291",
    video:
      "https://scontent-ord5-2.cdninstagram.com/o1/v/t2/f2/m86/AQPqH1dpLoavL2gTnpUFiO7Ed41K6DZpMBizYRVEydcUcj0NNjGOYoyFSTHXi641tsd1f5MtmvwFVQdQU1Y2KxsZ-GY4iYYPUBaQ4Eo.mp4",
    fallback: member1Img,
  },
  center: {
    href: "https://www.instagram.com/vibysolution/reel/DdJfGfloT0I/",
    thumb:
      "https://data-image.sociablekit.com/sources/instagram-reels/vibysolution/DdJfGfloT0I-thumbnail.webp?v=1789192636289",
    video:
      "https://scontent-ord5-2.cdninstagram.com/o1/v/t2/f2/m86/AQM3wSlIyJaYYxmHGLpvptCrLaVfb1awbxN5HrhrA8rtI-LB9M7MhtKRVeqZSbns2wMvK1kSpnxbUsswQXTsKb2S7uFoFp8rgWmCK8g.mp4",
    fallback: member2Img,
  },
  right: {
    href: "https://www.instagram.com/vibysolution/reel/DdBwu1JoBlN/",
    thumb:
      "https://data-image.sociablekit.com/sources/instagram-reels/vibysolution/DdBwu1JoBlN-thumbnail.webp?v=1789192636291",
    video:
      "https://scontent-ord5-1.cdninstagram.com/o1/v/t2/f2/m86/AQNJ06Sokv8W4fUWymKrXKhbibWtdItCZpBaxLrNrskhqvdmWgvTmB6h15jBXQy-3G3io7tUCiy4ewu8DnMU5U1dOfoGbkuJ3UzauZk.mp4",
    fallback: member3Img,
  },
};

function ReelPlayBadge() {
  return (
    <span className="bt-reel-badge" aria-hidden="true">
      <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
        <polygon points="6 3 20 12 6 21 6 3" />
      </svg>
    </span>
  );
}

export default function BuildTogetherSection() {
  return (
    <section className="build-together-section" id="instagram-reels">
      <div className="build-together-inner">
        <Reveal>
          <div className="build-together-head">
            <h2 className="build-together-title">
              Follow along, watch
              <br />
              our latest Reels
            </h2>

            <p className="build-together-sub">
              Behind-the-scenes builds, AI product drops, and founder stories on @vibysolution
            </p>

            <a
              href="https://www.instagram.com/vibysolution/reels/"
              target="_blank"
              rel="noopener noreferrer"
              className="build-together-btn"
            >
              <span>Watch on Instagram</span>
              <span className="build-together-btn-circle" aria-hidden="true">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </span>
            </a>
          </div>
        </Reveal>

        <div className="build-together-stage">
          {/* Left Paper-Plane Trail Doodle */}
          <svg
            className="bt-doodle bt-doodle-plane"
            viewBox="0 0 110 92"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M8 10C10 34 28 46 46 38C55 34 52 24 44 27C34 31 38 52 68 68"
              stroke="#7da2ff"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M72 70L98 78L80 56L72 70ZM98 78L77 65"
              stroke="#0331d0"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          {/* Right Overlapping Hearts Doodle */}
          <svg
            className="bt-doodle bt-doodle-hearts"
            viewBox="0 0 74 68"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M24 34C17 27 10 21 14 13C17 7 25 9 28 16C32 9 40 8 42 15C44 23 33 30 24 34Z"
              stroke="#7da2ff"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M46 54C39 48 34 42 38 35C41 30 48 32 50 38C54 32 61 32 63 38C65 45 55 51 46 54Z"
              stroke="#7da2ff"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          {/* 1-Row Autoplaying 3-Card Instagram Reels Stack */}
          <div className="bt-cards-fan">
            <a
              href={REEL_CARDS.left.href}
              target="_blank"
              rel="noopener noreferrer"
              className="bt-card bt-card-left"
              aria-label="Watch Viby Instagram Reel"
            >
              <video
                src={REEL_CARDS.left.video}
                poster={REEL_CARDS.left.thumb}
                className="bt-card-bg"
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
              />
              <ReelPlayBadge />
            </a>

            <a
              href={REEL_CARDS.center.href}
              target="_blank"
              rel="noopener noreferrer"
              className="bt-card bt-card-center"
              aria-label="Watch featured Viby Instagram Reel"
            >
              <video
                src={REEL_CARDS.center.video}
                poster={REEL_CARDS.center.thumb}
                className="bt-card-bg"
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
              />
              <ReelPlayBadge />
              <div className="bt-quote-glass">
                <img src={member3Img} alt="" className="bt-quote-av" />
                <p>
                  &ldquo;Turning bold ideas into real products, one launch at a time.&rdquo;
                </p>
                <span>@vibysolution · Watch Reel ↗</span>
              </div>
            </a>

            <a
              href={REEL_CARDS.right.href}
              target="_blank"
              rel="noopener noreferrer"
              className="bt-card bt-card-right"
              aria-label="Watch Viby Instagram Reel"
            >
              <video
                src={REEL_CARDS.right.video}
                poster={REEL_CARDS.right.thumb}
                className="bt-card-bg"
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
              />
              <ReelPlayBadge />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
