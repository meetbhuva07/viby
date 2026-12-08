import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Reveal from "./Reveal";
import { GALLERY_ITEMS } from "./ProductEditingGallery";

const HERO_WORDS = ["Solution.", "Academy.", "Ventures."] as const;

// 14 curated items from ProductEditingGallery starting with center flagship at index 0
const HERO_CARDS = [
  GALLERY_ITEMS[0],
  GALLERY_ITEMS[14],
  GALLERY_ITEMS[20],
  GALLERY_ITEMS[8],
  GALLERY_ITEMS[27],
  GALLERY_ITEMS[29],
  GALLERY_ITEMS[4],
  GALLERY_ITEMS[18],
  GALLERY_ITEMS[30],
  GALLERY_ITEMS[10],
  GALLERY_ITEMS[21],
  GALLERY_ITEMS[2],
  GALLERY_ITEMS[15],
  GALLERY_ITEMS[24],
].filter(Boolean);

const SPLIT_DURATION_MS = 950;
const SPLIT_SETTLE_MS = 180;
const ROTATE_RAMP_MS = 650;
const ROTATE_SPEED_PX_PER_SEC = 105;

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

export default function Hero() {
  const [wordIndex, setWordIndex] = useState(0);
  const [typedText, setTypedText] = useState<string>(HERO_WORDS[0]);
  const [phase, setPhase] = useState<"pause" | "deleting" | "typing">("pause");

  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  // Looping backspace & typing animation for Solution. -> Academy. -> Ventures.
  useEffect(() => {
    const currentWord = HERO_WORDS[wordIndex];
    let timeoutId: number;

    if (phase === "pause") {
      timeoutId = window.setTimeout(() => {
        setPhase("deleting");
      }, 1700);
    } else if (phase === "deleting") {
      if (typedText.length > 0) {
        timeoutId = window.setTimeout(() => {
          setTypedText(currentWord.slice(0, typedText.length - 1));
        }, 55);
      } else {
        timeoutId = window.setTimeout(() => {
          setWordIndex((prev) => (prev + 1) % HERO_WORDS.length);
          setPhase("typing");
        }, 220);
      }
    } else {
      if (typedText.length < currentWord.length) {
        timeoutId = window.setTimeout(() => {
          setTypedText(currentWord.slice(0, typedText.length + 1));
        }, 90);
      } else {
        setPhase("pause");
      }
    }

    return () => window.clearTimeout(timeoutId);
  }, [typedText, phase, wordIndex]);

  // Phase 1: Center deck splits outward left/right on open.
  // Phase 2: Smooth 60fps auto-rotation where whichever card reaches center enlarges cleanly,
  // then returns to normal size as it moves past center.
  useLayoutEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const count = HERO_CARDS.length;
    let stageWidth = stage.clientWidth || window.innerWidth;
    let viewportHeight = window.innerHeight || 800;
    let lastSizeKey = "";
    const prevZ = new Array<number>(count).fill(-1);
    const prevOp = new Array<string>(count).fill("");
    const prevHidden = new Array<boolean>(count).fill(false);

    const getMetrics = (width: number, vh: number) => {
      const isMobile = width < 650;
      const isTablet = width >= 650 && width < 960;

      if (isMobile) {
        const baseScale = 0.66;
        const boostScale = 0.34; // Center hero image strictly spans ~80% of mobile viewport width
        const maxStageH = Math.min(540, Math.max(330, vh * 0.62));
        const gap = 14;
        const widthBasedW = Math.min(380, Math.max(248, width * 0.8));
        const heightBasedW = (maxStageH - 18) / 1.24;
        const rawBaseW = Math.max(220, Math.min(widthBasedW, heightBasedW));
        const baseW = Math.round(rawBaseW / 2) * 2;
        const baseH = Math.round((baseW * 1.24) / 2) * 2;
        const stageH = baseH + 18;
        const step = Math.round(baseW * 0.76 + gap);
        const maxPush = boostScale * baseW * 0.5;
        return { baseW, baseH, stageH, baseScale, boostScale, step, maxPush, isMobile: true };
      }

      const baseScale = 0.84;
      const boostScale = 0.28; // 1.12x center spotlight on tablet & desktop
      const maxStageH = isTablet
        ? Math.min(460, Math.max(300, vh * 0.52))
        : Math.min(560, Math.max(310, vh * 0.57));
      const widthBasedW = isTablet
        ? Math.min(290, Math.max(210, width * 0.31))
        : Math.min(370, Math.max(210, width * 0.25));
      const heightBasedW = (maxStageH - 18) / (1.333 * (baseScale + boostScale));
      const rawBaseW = Math.max(116, Math.min(widthBasedW, heightBasedW));
      const baseW = Math.round(rawBaseW / 2) * 2;
      const baseH = Math.round((baseW * 1.333) / 2) * 2;
      const stageH = Math.round((baseH * (baseScale + boostScale) + 18) / 2) * 2;
      const gap = Math.max(18, Math.round(baseW * 0.115));
      const step = baseW * baseScale + gap;
      const maxPush = boostScale * baseW * 1.55;
      return { baseW, baseH, stageH, baseScale, boostScale, step, maxPush, isMobile: false };
    };

    const setCardVisibility = (i: number, el: HTMLAnchorElement, isHidden: boolean) => {
      if (isHidden !== prevHidden[i]) {
        prevHidden[i] = isHidden;
        el.style.visibility = isHidden ? "hidden" : "visible";
        el.style.pointerEvents = isHidden ? "none" : "auto";
      }
    };

    const renderFrame = (splitProgress: number, scrollPx: number, width: number, vh: number) => {
      const { baseW, baseH, stageH, baseScale, boostScale, step, maxPush, isMobile } = getMetrics(
        width,
        vh
      );
      const loopWidth = count * step;
      const halfLoop = loopWidth / 2;
      const centerX = width / 2;
      const ty = stageH / 2 - baseH / 2;

      const sizeKey = `${Math.round(width)}x${baseW}`;
      const sizeChanged = sizeKey !== lastSizeKey;
      if (sizeChanged) {
        lastSizeKey = sizeKey;
        stage.style.height = `${stageH}px`;
      }

      for (let i = 0; i < count; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;

        if (sizeChanged) {
          el.style.width = `${baseW}px`;
          el.style.height = `${baseH}px`;
        }

        // Card 0 starts at dead center (rawOffset = 0), others symmetrically to left & right
        const signedIndex = i <= count / 2 ? i : i - count;
        const rawX = signedIndex * step - scrollPx;
        const wrappedX = (((rawX + halfLoop) % loopWidth) + loopWidth) % loopWidth - halfLoop;

        // Smooth spotlight zoom-in / zoom-out as cards rotate continuously past center
        const targetU = wrappedX / step;
        const pushOffset = maxPush * Math.tanh(targetU * (isMobile ? 0.72 : 0.6));
        const expandedX = wrappedX + pushOffset;
        const x = expandedX * splitProgress;

        const maxVisibleDist = isMobile ? width * 0.6 + baseW * 0.75 : width * 0.56 + baseW;
        const fadeStart = isMobile ? width * 0.62 : width * 0.43;
        let opacity = 1;
        if (splitProgress < 1 && Math.abs(signedIndex) > (isMobile ? 3 : 6)) {
          opacity = 0;
        } else if (splitProgress < 1 && Math.abs(signedIndex) > 0) {
          opacity = Math.min(1, splitProgress * 1.45);
        }

        if (Math.abs(x) > maxVisibleDist) {
          opacity = 0;
        } else if (splitProgress === 1 && Math.abs(x) > fadeStart) {
          const fadeSpan = Math.max(70, width * (isMobile ? 0.2 : 0.13));
          opacity = Math.max(0, Math.min(1, 1 - (Math.abs(x) - fadeStart) / fadeSpan));
        }

        const isHidden = opacity <= 0.01;
        setCardVisibility(i, el, isHidden);
        if (isHidden) continue;

        const opStr = opacity >= 0.995 ? "1" : opacity.toFixed(2);
        if (opStr !== prevOp[i]) {
          prevOp[i] = opStr;
          el.style.opacity = opStr;
        }

        const absU = Math.abs(targetU);
        const bell = Math.exp(-(absU * absU) / (isMobile ? 0.58 : 3.4));
        const restScale = baseScale + boostScale * bell;
        const splitScaleFactor =
          splitProgress < 1
            ? signedIndex === 0
              ? 0.9 + 0.1 * splitProgress
              : 0.84 + 0.16 * splitProgress
            : 1;
        const finalScale = restScale * splitScaleFactor;

        const zIndex = signedIndex === 0 && splitProgress < 1 ? 120 : Math.round(100 - absU * 10);
        if (zIndex !== prevZ[i]) {
          prevZ[i] = zIndex;
          el.style.zIndex = String(zIndex);
        }

        const tx = centerX + x - baseW / 2;
        const s = finalScale.toFixed(5);
        el.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty}px, 0) scale3d(${s}, ${s}, 1)`;
      }
    };

    const handleViewportUpdate = () => {
      stageWidth = stage.clientWidth || window.innerWidth;
      viewportHeight = window.innerHeight || 800;
    };

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        stageWidth = entry.contentRect.width || window.innerWidth;
      }
      viewportHeight = window.innerHeight || 800;
    });
    resizeObserver.observe(stage);
    window.addEventListener("resize", handleViewportUpdate, { passive: true });

    // Paint initial state before first animation frame
    renderFrame(0.02, 0, stageWidth, viewportHeight);

    let rafId = 0;
    const startTime = performance.now();
    let lastTime = startTime;
    let scrollPx = 0;

    const tick = (now: number) => {
      const dtSec = Math.min(0.05, Math.max(0, (now - lastTime) / 1000));
      lastTime = now;
      const elapsed = now - startTime;

      if (elapsed < SPLIT_DURATION_MS) {
        const t = easeOutCubic(elapsed / SPLIT_DURATION_MS);
        renderFrame(t, 0, stageWidth, viewportHeight);
      } else if (elapsed < SPLIT_DURATION_MS + SPLIT_SETTLE_MS) {
        renderFrame(1, 0, stageWidth, viewportHeight);
      } else {
        const rampElapsed = elapsed - SPLIT_DURATION_MS - SPLIT_SETTLE_MS;
        const rampFactor =
          rampElapsed < ROTATE_RAMP_MS
            ? 0.5 - 0.5 * Math.cos((Math.PI * rampElapsed) / ROTATE_RAMP_MS)
            : 1;
        const speedPxPerSec = stageWidth < 650 ? 120 : ROTATE_SPEED_PX_PER_SEC;
        scrollPx += dtSec * speedPxPerSec * rampFactor;
        renderFrame(1, scrollPx, stageWidth, viewportHeight);
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      window.removeEventListener("resize", handleViewportUpdate);
    };
  }, []);

  return (
    <section className="hero hero-centered" id="home">
      <div className="hero-header-block">
        <div className="hero-tools-field" aria-label="AI and design tools we build with">
          {/* Figma */}
          <span className="hero-tool-badge hero-tool-figma" title="Figma">
            <svg viewBox="-6 -2 50 61" width="26" height="26" aria-hidden="true">
              <path fill="#0ACF83" d="M9.5 57a9.5 9.5 0 0 0 9.5-9.5V38H9.5a9.5 9.5 0 0 0 0 19Z" />
              <path fill="#A259FF" d="M0 28.5A9.5 9.5 0 0 1 9.5 19H19v19H9.5A9.5 9.5 0 0 1 0 28.5Z" />
              <path fill="#F24E1E" d="M0 9.5A9.5 9.5 0 0 1 9.5 0H19v19H9.5A9.5 9.5 0 0 1 0 9.5Z" />
              <path fill="#FF7262" d="M19 0h9.5a9.5 9.5 0 1 1 0 19H19V0Z" />
              <path fill="#1ABCFE" d="M38 28.5a9.5 9.5 0 1 1-19 0 9.5 9.5 0 0 1 19 0Z" />
            </svg>
          </span>

          {/* ChatGPT / OpenAI (Black) */}
          <span className="hero-tool-badge hero-tool-chatgpt" title="ChatGPT">
            <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
              <path
                fill="#0D0D0D"
                d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z"
              />
            </svg>
          </span>

          {/* Canva */}
          <span className="hero-tool-badge hero-tool-canva" title="Canva">
            <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
              <defs>
                <linearGradient id="canva-grad" x1="3" y1="20" x2="21" y2="4" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#00C4CC" />
                  <stop offset="50%" stopColor="#2677F5" />
                  <stop offset="100%" stopColor="#7D2AE8" />
                </linearGradient>
              </defs>
              <circle cx="12" cy="12" r="11" fill="url(#canva-grad)" />
              <path
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="2.1"
                strokeLinecap="round"
                d="M15.35 8.95C14.75 7.15 12.55 6.45 10.45 7.55C8.05 8.85 7.45 12.35 8.45 14.95C9.35 17.05 12.25 17.75 14.75 16.25C15.45 15.85 16.05 15.15 16.4 14.45"
              />
              <path
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="2.65"
                strokeLinecap="round"
                d="M8.5 10.55C7.95 12.15 8.05 13.75 8.7 15.05"
              />
              <circle cx="15.05" cy="9.35" r="1.35" fill="#FFFFFF" />
            </svg>
          </span>

          {/* Gemini (Google 4-Color Sparkle) */}
          <span className="hero-tool-badge hero-tool-gemini" title="Gemini">
            <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
              <defs>
                <clipPath id="gem-sparkle-clip">
                  <path d="M12 1.2C12.35 7.45 16.55 11.65 22.8 12C16.55 12.35 12.35 16.55 12 22.8C11.65 16.55 7.45 12.35 1.2 12C7.45 11.65 11.65 7.45 12 1.2Z" />
                </clipPath>
                <radialGradient id="gem-red" cx="18%" cy="30%" r="55%">
                  <stop offset="0%" stopColor="#EA4335" />
                  <stop offset="100%" stopColor="#EA4335" stopOpacity="0" />
                </radialGradient>
                <radialGradient id="gem-yellow" cx="22%" cy="82%" r="58%">
                  <stop offset="0%" stopColor="#FBBC04" />
                  <stop offset="100%" stopColor="#FBBC04" stopOpacity="0" />
                </radialGradient>
                <radialGradient id="gem-green" cx="62%" cy="88%" r="55%">
                  <stop offset="0%" stopColor="#34A853" />
                  <stop offset="100%" stopColor="#34A853" stopOpacity="0" />
                </radialGradient>
              </defs>
              <g clipPath="url(#gem-sparkle-clip)">
                <rect x="0" y="0" width="24" height="24" fill="#4285F4" />
                <rect x="0" y="0" width="24" height="24" fill="url(#gem-red)" />
                <rect x="0" y="0" width="24" height="24" fill="url(#gem-yellow)" />
                <rect x="0" y="0" width="24" height="24" fill="url(#gem-green)" />
              </g>
            </svg>
          </span>

          {/* Claude */}
          <span className="hero-tool-badge hero-tool-claude" title="Claude">
            <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
              <g stroke="#D97757" strokeWidth="2.05" strokeLinecap="round">
                <line x1="12" y1="12" x2="12" y2="2.6" />
                <line x1="12" y1="12" x2="17.2" y2="3.9" />
                <line x1="12" y1="12" x2="20.6" y2="7.7" />
                <line x1="12" y1="12" x2="21.4" y2="12.6" />
                <line x1="12" y1="12" x2="19.8" y2="17.5" />
                <line x1="12" y1="12" x2="15.8" y2="20.9" />
                <line x1="12" y1="12" x2="11.1" y2="21.4" />
                <line x1="12" y1="12" x2="6.6" y2="19.6" />
                <line x1="12" y1="12" x2="3.4" y2="15.9" />
                <line x1="12" y1="12" x2="2.8" y2="11" />
                <line x1="12" y1="12" x2="5.1" y2="6.5" />
                <line x1="12" y1="12" x2="8.4" y2="3.6" />
              </g>
              <circle cx="12" cy="12" r="2.7" fill="#D97757" />
            </svg>
          </span>

          {/* React */}
          <span className="hero-tool-badge hero-tool-react" title="React">
            <svg viewBox="-11.5 -10.23174 23 20.46348" width="26" height="26" aria-hidden="true">
              <circle cx="0" cy="0" r="2.05" fill="#087EA4" />
              <g stroke="#087EA4" strokeWidth="1.25" fill="none">
                <ellipse rx="11" ry="4.2" />
                <ellipse rx="11" ry="4.2" transform="rotate(60)" />
                <ellipse rx="11" ry="4.2" transform="rotate(120)" />
              </g>
            </svg>
          </span>
        </div>

        <Reveal>
          <h1>
            <span className="hero-line-top">Building with</span>
            <span className="hero-line-bottom">
              <span>Viby</span>
              <span className="hero-typed-wrap">
                <span className="hero-typed-word">{typedText || "\u200B"}</span>
                <span className="hero-typed-cursor" aria-hidden="true" />
              </span>
            </span>
          </h1>
        </Reveal>
      </div>

      <div className="hero-showcase-wrap">
        <div
          ref={stageRef}
          className="hero-carousel-stage"
          aria-label="Viby AI Commercial Product Showcase slider"
        >
          {HERO_CARDS.map((item, idx) => (
            <a
              key={item.id}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              href="#ai-showcase"
              className="hero-carousel-card"
            >
              <img
                src={item.image}
                alt={item.alt}
                className="hero-card-photo"
                loading="eager"
                decoding="async"
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
