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
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      setTypedText(HERO_WORDS[0]);
      return;
    }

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

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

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
        const baseScale = 0.64;
        const boostScale = 0.36; // 1.00x center hero card, ~0.71x side cards (~40% visible left & right)
        const maxStageH = Math.min(440, Math.max(280, vh * 0.48));
        const gap = 11;
        // Budget: C + 0.80 * (0.712 * C) + 2*gap = width => C = (width - 2*gap) / 1.57
        const widthBasedW = Math.min(276, Math.max(198, (width - gap * 2) / 1.57));
        const heightBasedW = (maxStageH - 18) / 1.32;
        const rawBaseW = Math.max(190, Math.min(widthBasedW, heightBasedW));
        const baseW = Math.round(rawBaseW / 2) * 2;
        const baseH = Math.round((baseW * 1.32) / 2) * 2;
        const stageH = baseH + 18;
        // Keeps ~40% of left & right neighbor cards peeking inside the viewport while center card rests dead-center
        const step = Math.round(baseW * 0.74 + gap);
        const maxPush = boostScale * baseW * 0.58;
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

        const maxVisibleDist = isMobile ? width * 0.58 + baseW * 0.75 : width * 0.56 + baseW;
        const fadeStart = isMobile ? width * 0.56 : width * 0.43;
        let opacity = 1;
        if (splitProgress < 1 && Math.abs(signedIndex) > (isMobile ? 3 : 6)) {
          opacity = 0;
        } else if (splitProgress < 1 && Math.abs(signedIndex) > 0) {
          opacity = Math.min(1, splitProgress * 1.45);
        }

        if (Math.abs(x) > maxVisibleDist) {
          opacity = 0;
        } else if (splitProgress === 1 && Math.abs(x) > fadeStart) {
          const fadeSpan = Math.max(60, width * (isMobile ? 0.18 : 0.13));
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
        const bell = Math.exp(-(absU * absU) / (isMobile ? 0.62 : 3.4));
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
      if (prefersReducedMotion) {
        renderFrame(1, 0, stageWidth, viewportHeight);
      }
    };

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        stageWidth = entry.contentRect.width || window.innerWidth;
      }
      viewportHeight = window.innerHeight || 800;
      if (prefersReducedMotion) {
        renderFrame(1, 0, stageWidth, viewportHeight);
      }
    });
    resizeObserver.observe(stage);
    window.addEventListener("resize", handleViewportUpdate, { passive: true });

    if (prefersReducedMotion) {
      renderFrame(1, 0, stageWidth, viewportHeight);
      return () => {
        resizeObserver.disconnect();
        window.removeEventListener("resize", handleViewportUpdate);
      };
    }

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
