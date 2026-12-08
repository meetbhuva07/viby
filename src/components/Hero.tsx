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
        const baseScale = 0.68;
        const boostScale = 0.32; // Center hero image spans ~80% of mobile screen width while side cards peek smoothly
        const maxStageH = Math.min(500, Math.max(300, vh * 0.54));
        const gap = 12;
        const widthBasedW = Math.min(360, Math.max(248, width * 0.8));
        const heightBasedW = (maxStageH - 18) / 1.32;
        const rawBaseW = Math.max(220, Math.min(widthBasedW, heightBasedW));
        const baseW = Math.round(rawBaseW / 2) * 2;
        const baseH = Math.round((baseW * 1.32) / 2) * 2;
        const stageH = baseH + 18;
        const step = Math.round(baseW * 0.76 + gap);
        const maxPush = boostScale * baseW * 0.52;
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
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
              <path fill="#0ACF83" d="M8.5 21a3.5 3.5 0 0 0 3.5-3.5V14H8.5a3.5 3.5 0 0 0 0 7Z" />
              <path fill="#A259FF" d="M5 10.5A3.5 3.5 0 0 1 8.5 7H12v7H8.5A3.5 3.5 0 0 1 5 10.5Z" />
              <path fill="#F24E1E" d="M5 3.5A3.5 3.5 0 0 1 8.5 0H12v7H8.5A3.5 3.5 0 0 1 5 3.5Z" />
              <path fill="#FF7262" d="M12 0h3.5a3.5 3.5 0 1 1 0 7H12V0Z" />
              <path fill="#1ABCFE" d="M19 10.5a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0Z" />
            </svg>
          </span>

          {/* ChatGPT / OpenAI */}
          <span className="hero-tool-badge hero-tool-chatgpt" title="ChatGPT">
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
              <path
                fill="#10A37F"
                d="M21.2 10.1a5.2 5.2 0 0 0-.45-4.27 5.28 5.28 0 0 0-5.68-2.53A5.2 5.2 0 0 0 11.15 1.5a5.28 5.28 0 0 0-5.04 3.65 5.2 5.2 0 0 0-3.48 2.52 5.28 5.28 0 0 0 .65 6.19 5.2 5.2 0 0 0 .45 4.27 5.28 5.28 0 0 0 5.68 2.53 5.2 5.2 0 0 0 3.92 1.8 5.28 5.28 0 0 0 5.04-3.65 5.2 5.2 0 0 0 3.48-2.52 5.28 5.28 0 0 0-.65-6.19Zm-7.87 10.95a3.9 3.9 0 0 1-2.51-.9l.13-.07 4.16-2.4a.68.68 0 0 0 .34-.59v-5.86l1.76 1.02a.06.06 0 0 1 .03.05v4.85a3.93 3.93 0 0 1-3.91 3.9Zm-8.44-3.6a3.9 3.9 0 0 1-.47-2.63l.12.08 4.17 2.4a.68.68 0 0 0 .68 0l5.08-2.93v2.03a.06.06 0 0 1-.02.05l-4.21 2.43a3.93 3.93 0 0 1-5.35-1.43Zm-1.1-9.1A3.9 3.9 0 0 1 5.83 6.6v4.97a.68.68 0 0 0 .34.59l5.08 2.93-1.76 1.01a.06.06 0 0 1-.06 0L5.23 13.7a3.93 3.93 0 0 1-1.44-5.35Zm14.43 3.36-5.08-2.93 1.76-1.02a.06.06 0 0 1 .06 0l4.2 2.43a3.92 3.92 0 0 1-.61 7.08v-4.97a.68.68 0 0 0-.33-.59Zm1.75-2.64-.12-.08-4.17-2.4a.68.68 0 0 0-.68 0L9.81 9.52V7.49a.06.06 0 0 1 .02-.05l4.21-2.43a3.92 3.92 0 0 1 5.83 4.06ZM8.98 12.7l-1.76-1.02a.06.06 0 0 1-.03-.05V6.78a3.92 3.92 0 0 1 6.43-3l-.13.07-4.16 2.4a.68.68 0 0 0-.34.59l-.01 5.86Zm.95-2.06 2.26-1.3 2.26 1.3v2.6l-2.26 1.3-2.26-1.3v-2.6Z"
              />
            </svg>
          </span>

          {/* Antigravity */}
          <span className="hero-tool-badge hero-tool-antigravity" title="Antigravity">
            <svg viewBox="0 0 24 24" width="21" height="21" aria-hidden="true">
              <defs>
                <linearGradient id="ag-grad" x1="4" y1="20" x2="20" y2="4" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#0331D0" />
                  <stop offset="55%" stopColor="#3B82F6" />
                  <stop offset="100%" stopColor="#22C55E" />
                </linearGradient>
              </defs>
              <path
                fill="url(#ag-grad)"
                d="M12 3.2c-.8 0-1.45.48-1.85 1.25L4.3 18.1c-.45 1.03.32 2.02 1.33 1.72 1.85-.55 3.32-1.7 4.46-3.15.65-.83 1.27-1.72 1.91-1.72s1.26.89 1.91 1.72c1.14 1.45 2.61 2.6 4.46 3.15 1.01.3 1.78-.69 1.33-1.72L13.85 4.45C13.45 3.68 12.8 3.2 12 3.2Zm0 4.6 2.35 5.3a3.7 3.7 0 0 0-4.7 0L12 7.8Z"
              />
            </svg>
          </span>

          {/* Gemini */}
          <span className="hero-tool-badge hero-tool-gemini" title="Gemini">
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
              <defs>
                <linearGradient id="gem-grad" x1="2" y1="22" x2="22" y2="2" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#4285F4" />
                  <stop offset="50%" stopColor="#9B72CB" />
                  <stop offset="100%" stopColor="#D96570" />
                </linearGradient>
              </defs>
              <path
                fill="url(#gem-grad)"
                d="M12 2c.35 5.2 4.8 9.65 10 10-5.2.35-9.65 4.8-10 10-.35-5.2-4.8-9.65-10-10 5.2-.35 9.65-4.8 10-10Z"
              />
            </svg>
          </span>

          {/* Claude */}
          <span className="hero-tool-badge hero-tool-claude" title="Claude">
            <svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true">
              <path
                fill="#D97757"
                d="M12 2.5 13.45 9l5.8-3.25-3.25 5.8 6.5 1.45-6.5 1.45 3.25 5.8-5.8-3.25L12 23.5l-1.45-6.5-5.8 3.25 3.25-5.8-6.5-1.45 6.5-1.45-3.25-5.8 5.8 3.25L12 2.5Z"
              />
            </svg>
          </span>

          {/* React */}
          <span className="hero-tool-badge hero-tool-react" title="React">
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
              <circle cx="12" cy="12" r="2.1" fill="#0EA5E9" />
              <g fill="none" stroke="#0EA5E9" strokeWidth="1.45">
                <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
                <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
                <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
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
