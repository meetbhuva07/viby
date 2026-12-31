import { useEffect, useRef } from "react";
import Reveal from "./Reveal";

const REEL_CARDS = [
  {
    id: "left",
    className: "bt-card bt-card-left",
    href: "https://www.instagram.com/reel/DcP92APoBAO/?jplx=anlyeHJmN256b2dm",
    video: "/1.mp4",
    label: "Watch Viby Instagram Reel 1",
  },
  {
    id: "center",
    className: "bt-card bt-card-center",
    href: "https://www.instagram.com/reel/DdBwu1JoBlN/?lqvp=ZHBtendsaHF6cjd3",
    video: "/2.mp4",
    label: "Watch Viby Instagram Reel 2",
  },
  {
    id: "right",
    className: "bt-card bt-card-right",
    href: "https://www.instagram.com/reel/Ddk8kxVoxZb/?jplx=MzM1NDQ5dW1mODA4",
    video: "/3.mp4",
    label: "Watch Viby Instagram Reel 3",
  },
  {
    id: "fourth",
    className: "bt-card bt-card-right",
    href: "https://www.instagram.com/vibysolution/reels/",
    video: "/4.mp4",
    label: "Watch Viby Instagram Reel 4",
  },
];

function AutoPlayReelVideo({ src }: { src: string }) {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;

    el.defaultMuted = true;
    el.muted = true;
    el.playsInline = true;

    const tryPlay = () => {
      if (el.paused) {
        el.play().catch(() => {});
      }
    };

    tryPlay();

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          tryPlay();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);

    return () => observer.disconnect();
  }, [src]);

  return (
    <video
      ref={videoRef}
      src={src}
      className="bt-card-bg"
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      onCanPlay={(e) => {
        const el = e.currentTarget;
        el.muted = true;
        if (el.paused) {
          el.play().catch(() => {});
        }
      }}
    />
  );
}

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
              Follow along with us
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
            {REEL_CARDS.map((card) => (
              <a
                key={card.id}
                href={card.href}
                target="_blank"
                rel="noopener noreferrer"
                className={card.className}
                aria-label={card.label}
              >
                <AutoPlayReelVideo src={card.video} />
                <ReelPlayBadge />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
