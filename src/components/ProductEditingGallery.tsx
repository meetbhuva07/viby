import { useState, useEffect, useLayoutEffect, useCallback, useMemo, useRef } from "react";
import Reveal from "./Reveal";
import { cn } from "../utils/cn";

// Official showcase product images
import img1 from "../assets/products/1.png";
import img2 from "../assets/products/2.png";
import img3 from "../assets/products/3.png";
import img4 from "../assets/products/4.png";
import img5 from "../assets/products/5.png";
import img6 from "../assets/products/6.png";
import img7 from "../assets/products/7.png";
import img8 from "../assets/products/8.png";
import img9 from "../assets/products/9.png";
import img10 from "../assets/products/10.png";
import img11 from "../assets/products/11.png";
import img12 from "../assets/products/12.png";
import img13 from "../assets/products/13.png";
import img14 from "../assets/products/14.png";
import img15 from "../assets/products/15.png";
import img16 from "../assets/products/16.png";
import img17 from "../assets/products/17.png";
import img18 from "../assets/products/18.png";
import img19 from "../assets/products/19.png";
import img20 from "../assets/products/20.png";
import img21 from "../assets/products/21.png";
import img22 from "../assets/products/22.png";
import img23 from "../assets/products/23.png";
import img24 from "../assets/products/24.png";
import img25 from "../assets/products/25.png";
import img26 from "../assets/products/26.png";
import img27 from "../assets/products/27.png";
import img29 from "../assets/products/29.png";
import img30 from "../assets/products/30.png";
import img31 from "../assets/products/31.png";
import img32 from "../assets/products/32.png";

export type PhotoGalleryItem = {
  id: string;
  title: string;
  brand: string;
  category: string;
  categoryKey: "perfumes" | "wallets" | "belts";
  image: string;
  alt: string;
};

// Curated list across Perfumes, Wallets, and Belts (bottom 10 moved to top, top 10 moved to bottom)
export const GALLERY_ITEMS: PhotoGalleryItem[] = [
  {
    id: "sagar-jack-black",
    title: "Sagar Perfume - Jack Black Classic",
    brand: "Sagar Perfume",
    category: "Perfumes",
    categoryKey: "perfumes",
    image: img4,
    alt: "Jack Black Classic Eau De Parfum resting on luxury plush fur",
  },
  {
    id: "hazzard-green-snap",
    title: "HAZZARD Green Leather - Brass Clasp Macro",
    brand: "HAZZARD",
    category: "Wallets",
    categoryKey: "wallets",
    image: img19,
    alt: "Macro detail of forest green leather wallet and antique brass snap",
  },
  {
    id: "sagar-trio-sand",
    title: "Sagar Perfume Trio - Sand Dune Edition",
    brand: "Sagar Perfume",
    category: "Perfumes",
    categoryKey: "perfumes",
    image: img8,
    alt: "Sagar Perfume Trio on golden sand dune with blue sky",
  },
  {
    id: "tan-leather-suit-wallet",
    title: "Tan Leather Compact Wallet - City Lifestyle",
    brand: "Urban Craft",
    category: "Wallets",
    categoryKey: "wallets",
    image: img27,
    alt: "Gentleman in beige blazer holding tan leather button wallet",
  },
  {
    id: "sagar-java-oud-purple",
    title: "Sagar Perfume - Java Oud Royal Purple",
    brand: "Sagar Perfume",
    category: "Perfumes",
    categoryKey: "perfumes",
    image: img14,
    alt: "Java Oud luxury purple flacon on aged timber with agarwood chips",
  },
  {
    id: "sagar-tag-me",
    title: "Sagar Perfume - Tag Me Pour Homme",
    brand: "Sagar Perfume",
    category: "Perfumes",
    categoryKey: "perfumes",
    image: img9,
    alt: "Tag Me Pour Homme perfume on rustic sand and driftwood",
  },
  {
    id: "sagar-aqua-freshener",
    title: "Sagar Perfume - Aqua Air Freshener Poolside",
    brand: "Sagar Perfume",
    category: "Perfumes",
    categoryKey: "perfumes",
    image: img16,
    alt: "Aqua Air Freshener spray bottle in crystal clear sunlit pool water",
  },
  {
    id: "sagar-jack-black-rope",
    title: "Sagar Perfume - Jack Black Suspended Ropes",
    brand: "Sagar Perfume",
    category: "Perfumes",
    categoryKey: "perfumes",
    image: img30,
    alt: "Jack Black Classic perfume flacon suspended in braided ropes",
  },
  {
    id: "sagar-nafizza-flatlay",
    title: "Sagar Perfume - Nafizza Handbag Flatlay",
    brand: "Sagar Perfume",
    category: "Perfumes",
    categoryKey: "perfumes",
    image: img11,
    alt: "Nafizza perfume flatlay with luxury sage handbag and gold watch",
  },
  {
    id: "sagar-kaivi-kiwi",
    title: "Sagar Perfume - Sagar Kaivi Kiwi Fresh Deodorant",
    brand: "Sagar Perfume",
    category: "Perfumes",
    categoryKey: "perfumes",
    image: img32,
    alt: "Sagar Kaivi metallic green deodorant can in basket with fresh kiwi fruits",
  },
  {
    id: "louis-philippe-studio-belt",
    title: "Louis Philippe Leather Belt - Studio Laydown",
    brand: "Louis Philippe",
    category: "Belts",
    categoryKey: "belts",
    image: img25,
    alt: "Louis Philippe embossed leather belt on clean white studio surface",
  },
  {
    id: "sagar-musk-chocolate",
    title: "Sagar Perfume - Musk Chocolate Edition",
    brand: "Sagar Perfume",
    category: "Perfumes",
    categoryKey: "perfumes",
    image: img3,
    alt: "Sagar Musk Chocolate perfume bottle with melting chocolate splash",
  },
  {
    id: "vintage-car-wallet",
    title: "Heritage Leather Wallet - Mercedes 280 SL",
    brand: "Heritage Leather",
    category: "Wallets",
    categoryKey: "wallets",
    image: img17,
    alt: "Brown leather snap wallet on classic vintage Mercedes 280 SL trunk",
  },
  {
    id: "sagar-love-drops",
    title: "Sagar Perfume - Love Drops Coastal Edit",
    brand: "Sagar Perfume",
    category: "Perfumes",
    categoryKey: "perfumes",
    image: img6,
    alt: "Sagar Love Drops perfume on sunlit beach towel with seashells",
  },
  {
    id: "louis-philippe-linen-belt",
    title: "Louis Philippe Leather Belt - Italian Linen",
    brand: "Louis Philippe",
    category: "Belts",
    categoryKey: "belts",
    image: img23,
    alt: "Louis Philippe brown leather belt styled with relaxed linen tailoring",
  },
  {
    id: "sagar-java-oud-dew",
    title: "Sagar Perfume - Java Luxury Oud Dewdrop",
    brand: "Sagar Perfume",
    category: "Perfumes",
    categoryKey: "perfumes",
    image: img15,
    alt: "Java Luxury Oud with water droplets, palm leaves, and botanical spices",
  },
  {
    id: "hazzard-green-unboxing",
    title: "HAZZARD Green Leather Wallet - Unboxing Edition",
    brand: "HAZZARD",
    category: "Wallets",
    categoryKey: "wallets",
    image: img26,
    alt: "HAZZARD green wallet inside premium branded presentation box",
  },
  {
    id: "sagar-java-positive",
    title: "Sagar Perfume - Java Positive Vibes Editorial",
    brand: "Sagar Perfume",
    category: "Perfumes",
    categoryKey: "perfumes",
    image: img7,
    alt: "Sagar Java Positive Vibes bottle on editorial magazine spread",
  },
  {
    id: "brut-textured-macro",
    title: "BRUT Leathercraft - Macro Grain Texture",
    brand: "BRUT Leather",
    category: "Wallets",
    categoryKey: "wallets",
    image: img13,
    alt: "Macro detail of BRUT embossed genuine full-grain leather wallet",
  },
  {
    id: "sagar-elixir-glass",
    title: "Sagar Perfume - Elixir Chilled Glass Feature",
    brand: "Sagar Perfume",
    category: "Perfumes",
    categoryKey: "perfumes",
    image: img29,
    alt: "Full glass presentation of Sagar Elixir with blackberries and ice",
  },
  {
    id: "travel-passport-wallet",
    title: "Executive Leather Wallet - Airport Lounge",
    brand: "Executive Travel",
    category: "Wallets",
    categoryKey: "wallets",
    image: img21,
    alt: "Burgundy leather wallet with passport and aviator glasses in VIP lounge",
  },
  {
    id: "brut-classic-wallet",
    title: "BRUT Leather Wallet - Quiet Luxury Tabletop",
    brand: "BRUT Leather",
    category: "Wallets",
    categoryKey: "wallets",
    image: img12,
    alt: "BRUT brown leather wallet with sunglasses and luxury watch",
  },
  {
    id: "sagar-trio-smoke",
    title: "Sagar Perfume Trio - Vivah, R-Full & Rose",
    brand: "Sagar Perfume",
    category: "Perfumes",
    categoryKey: "perfumes",
    image: img1,
    alt: "Sagar Perfume Trio bottles on pedestal with ambient smoke",
  },
  {
    id: "tommy-hilfiger-ribbed-belt",
    title: "Tommy Hilfiger Ribbed Texture Leather Belt",
    brand: "Tommy Hilfiger",
    category: "Belts",
    categoryKey: "belts",
    image: img24,
    alt: "Tommy Hilfiger ribbed black leather belt with gunmetal buckle",
  },
  {
    id: "sagar-java-oud-arch",
    title: "Sagar Perfume - Java Luxury Oud Gold Arch",
    brand: "Sagar Perfume",
    category: "Perfumes",
    categoryKey: "perfumes",
    image: img5,
    alt: "Java Luxury Oud perfume bottle framed by golden classical arches",
  },
  {
    id: "hazzard-navy-pocket",
    title: "HAZZARD Navy Leather Wallet - Pocket Carry",
    brand: "HAZZARD",
    category: "Wallets",
    categoryKey: "wallets",
    image: img18,
    alt: "Man in tailored navy suit slipping HAZZARD wallet into pocket",
  },
  {
    id: "sagar-night-london",
    title: "Sagar Perfume - Night In London Beach Edition",
    brand: "Sagar Perfume",
    category: "Perfumes",
    categoryKey: "perfumes",
    image: img2,
    alt: "Sagar Perfume Night In London on seaside stone table with fresh orange",
  },
  {
    id: "camel-leather-belt",
    title: "Camel Genuine Leather Belt - Denim Classic",
    brand: "Camel Active",
    category: "Belts",
    categoryKey: "belts",
    image: img22,
    alt: "Dark brown textured leather belt on white denim and chambray shirt",
  },
  {
    id: "sagar-black-london",
    title: "Sagar Perfume - Just Black London Chessboard",
    brand: "Sagar Perfume",
    category: "Perfumes",
    categoryKey: "perfumes",
    image: img10,
    alt: "Just Black London Eau De Parfum on monochrome designer chessboard",
  },
  {
    id: "hazzard-green-pedestal",
    title: "HAZZARD Green Leather Wallet - Sculpture Display",
    brand: "HAZZARD",
    category: "Wallets",
    categoryKey: "wallets",
    image: img20,
    alt: "Forest green HAZZARD leather wallet on modernist architectural pedestal",
  },
  {
    id: "sagar-java-model-editorial",
    title: "Sagar Perfume - Java Positive Vibes Model Portrait",
    brand: "Sagar Perfume",
    category: "Perfumes",
    categoryKey: "perfumes",
    image: img31,
    alt: "High-fashion model posing with Sagar Java Positive Vibes perfume bottle",
  },
];

// Strictly the 3 requested categories
export const CATEGORIES = [
  { key: "all", label: "All" },
  { key: "wallets", label: "Wallets" },
  { key: "belts", label: "Belts" },
  { key: "perfumes", label: "Perfumes" },
] as const;

// Uniform 3:4 portrait aspect ratio matching the 1st image across all gallery cards
const UNIFORM_CARD_ASPECT = "3 / 4";

type GalleryBatchItem = {
  item: PhotoGalleryItem;
  globalIndex: number;
  localIndex: number;
  aspect: string;
};

function getMasonryColumnCount(width: number) {
  if (width >= 1100) return 4;
  if (width >= 680) return 3;
  return 1;
}

export default function ProductEditingGallery() {
  const [activeFilter, setActiveFilter] = useState<string>("all");
  const [selectedItemIndex, setSelectedItemIndex] = useState<number | null>(null);
  const [isLightboxClosing, setIsLightboxClosing] = useState<boolean>(false);
  const [columnCount, setColumnCount] = useState<number>(() =>
    typeof window !== "undefined" ? getMasonryColumnCount(window.innerWidth) : 4
  );
  const [activeRowIndex, setActiveRowIndex] = useState<number>(0);

  const runwayRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const baseRowRef = useRef<HTMLDivElement | null>(null);
  const activeRowRef = useRef<number>(0);
  const pendingFractionRef = useRef<number>(0);
  const targetURef = useRef<number>(0);
  const currentURef = useRef<number>(0);
  const closeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const handleResize = () => {
      setColumnCount(getMasonryColumnCount(window.innerWidth));
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const filteredItems = useMemo(
    () =>
      activeFilter === "all"
        ? GALLERY_ITEMS
        : GALLERY_ITEMS.filter((item) => item.categoryKey === activeFilter),
    [activeFilter]
  );

  // Split items into rows of `columnCount`, keeping the trailing row cleanly without duplicating items
  const rows = useMemo<GalleryBatchItem[][]>(() => {
    if (filteredItems.length === 0) return [];
    const total = Math.max(1, Math.ceil(filteredItems.length / columnCount));

    return Array.from({ length: total }, (_, rowIdx) => {
      const start = rowIdx * columnCount;
      return filteredItems.slice(start, start + columnCount).map((item, colIdx) => ({
        item,
        globalIndex: start + colIdx,
        localIndex: colIdx,
        aspect: UNIFORM_CARD_ASPECT,
      }));
    });
  }, [filteredItems, columnCount]);

  const totalRows = rows.length;
  const maxStackIndex = Math.max(0, totalRows - 2);
  const safeRowIndex = Math.min(activeRowIndex, maxStackIndex);

  // Preload upcoming rows so stacking reveals zero image flash
  useEffect(() => {
    if (totalRows === 0) return;
    const indicesToPreload = [safeRowIndex + 2, safeRowIndex + 3, safeRowIndex - 1].filter(
      (idx) => idx >= 0 && idx < totalRows
    );
    indicesToPreload.forEach((idx) => {
      rows[idx]?.forEach(({ item }) => {
        const preloader = new Image();
        preloader.src = item.image;
        if (typeof preloader.decode === "function") {
          preloader.decode().catch(() => {});
        }
      });
    });
  }, [safeRowIndex, totalRows, rows]);

  // Measure row height & gap once per layout change (no per-frame height reflows during scroll)
  useLayoutEffect(() => {
    const viewport = viewportRef.current;
    const baseRow = baseRowRef.current;
    if (!viewport || !baseRow) return;

    const measure = () => {
      const rowHeight = baseRow.offsetHeight;
      if (rowHeight <= 0) return;
      const verticalGap =
        window.innerWidth <= 679
          ? 32
          : Math.round(Math.min(68, Math.max(44, window.innerWidth * 0.045)));
      const stride = rowHeight + verticalGap;
      const visibleHeight = (totalRows <= 1 ? rowHeight : rowHeight * 2 + verticalGap) + 16;

      viewport.style.setProperty("--row-stride", `${stride}px`);
      viewport.style.height = `${visibleHeight}px`;
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(baseRow);
    return () => ro.disconnect();
  }, [totalRows, columnCount, safeRowIndex]);

  // Sync `--stack-f` in the exact same paint frame as `activeRowIndex` transitions
  useLayoutEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    viewport.style.setProperty("--stack-f", String(pendingFractionRef.current));
  }, [safeRowIndex]);

  // Drive smooth GPU-only scroll stacking (`u` from `0` to `maxStackIndex`)
  useEffect(() => {
    if (totalRows <= 2) {
      targetURef.current = 0;
      currentURef.current = 0;
      activeRowRef.current = 0;
      pendingFractionRef.current = 0;
      setActiveRowIndex(0);
      if (viewportRef.current) {
        viewportRef.current.style.setProperty("--stack-f", "0");
      }
      return;
    }

    let rafId = 0;

    const applyStackU = (u: number) => {
      const viewport = viewportRef.current;
      if (!viewport) return;
      const clampedU = Math.max(0, Math.min(maxStackIndex, u));
      const nextK = Math.min(maxStackIndex, Math.floor(clampedU));
      const nextF = nextK >= maxStackIndex ? 0 : clampedU - nextK;

      if (nextK === activeRowRef.current) {
        pendingFractionRef.current = nextF;
        viewport.style.setProperty("--stack-f", String(nextF));
      } else {
        pendingFractionRef.current = nextF;
        activeRowRef.current = nextK;
        setActiveRowIndex(nextK);
      }
    };

    const tick = () => {
      rafId = 0;
      const diff = targetURef.current - currentURef.current;

      if (Math.abs(diff) < 0.0005) {
        currentURef.current = targetURef.current;
        applyStackU(currentURef.current);
        return;
      }

      currentURef.current += diff * 0.055;
      applyStackU(currentURef.current);
      rafId = requestAnimationFrame(tick);
    };

    const syncTargetFromScroll = (snapImmediately = false) => {
      const runway = runwayRef.current;
      const stage = stageRef.current;
      if (!runway || !stage) return;

      const stickyTop = window.innerWidth <= 650 ? 74 : 76;
      const runwayRect = runway.getBoundingClientRect();
      const scrollableDistance = runway.offsetHeight - stage.offsetHeight;

      if (scrollableDistance <= 8) {
        targetURef.current = 0;
      } else {
        const scrolled = Math.max(0, stickyTop - runwayRect.top);
        const progress = Math.min(1, scrolled / scrollableDistance);
        targetURef.current = progress * maxStackIndex;
      }

      if (snapImmediately) {
        currentURef.current = targetURef.current;
        applyStackU(currentURef.current);
        return;
      }

      if (!rafId) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const onScroll = () => syncTargetFromScroll(false);
    const onResize = () => syncTargetFromScroll(true);

    syncTargetFromScroll(true);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, [totalRows, maxStackIndex]);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
      document.body.style.overflow = "auto";
    };
  }, []);

  const selectedItem = selectedItemIndex !== null ? filteredItems[selectedItemIndex] : null;

  const handleOpenLightbox = (index: number) => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setIsLightboxClosing(false);
    setSelectedItemIndex(index);
    document.body.style.overflow = "hidden";
  };

  const handleCloseLightbox = useCallback(() => {
    if (selectedItemIndex === null || isLightboxClosing) return;
    setIsLightboxClosing(true);
    closeTimerRef.current = window.setTimeout(() => {
      setSelectedItemIndex(null);
      setIsLightboxClosing(false);
      document.body.style.overflow = "auto";
      closeTimerRef.current = null;
    }, 240);
  }, [selectedItemIndex, isLightboxClosing]);

  // Keyboard escape to close lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedItemIndex === null) return;
      if (e.key === "Escape") handleCloseLightbox();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedItemIndex, handleCloseLightbox]);

  const runwayBaseVh = columnCount === 1 ? 135 : 100;
  const perRowVh = columnCount === 1 ? 24 : columnCount === 3 ? 65 : 95;
  const runwayStyle =
    totalRows > 2
      ? ({ minHeight: `calc(${runwayBaseVh}vh + ${maxStackIndex * perRowVh}vh)` } as React.CSSProperties)
      : undefined;

  const renderRowCards = (items: GalleryBatchItem[]) =>
    items.map(({ item, globalIndex, aspect }) => (
      <div
        key={item.id}
        className="photo-gallery-item photo-pin-card"
        onClick={() => handleOpenLightbox(globalIndex)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            handleOpenLightbox(globalIndex);
          }
        }}
        aria-label={`View photo ${item.title}`}
      >
        <div className="photo-gallery-img-wrapper" style={{ aspectRatio: aspect }}>
          <img
            src={item.image}
            alt={item.alt}
            className="photo-gallery-img"
            decoding="async"
          />
          <div className="photo-pin-hover-overlay" aria-hidden="true">
            <span className="photo-pin-zoom-pill">
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="15 3 21 3 21 9" />
                <polyline points="9 21 3 21 3 15" />
                <line x1="21" y1="3" x2="14" y2="10" />
                <line x1="3" y1="21" x2="10" y2="14" />
              </svg>
            </span>
          </div>
        </div>
      </div>
    ));

  const baseRow = rows[safeRowIndex];
  const risingRow = safeRowIndex + 1 < totalRows ? rows[safeRowIndex + 1] : null;
  const incomingRow = safeRowIndex + 2 < totalRows ? rows[safeRowIndex + 2] : null;

  return (
    <div className="photo-editing-section" id="photo-editing">
      <div
        ref={runwayRef}
        className={cn("photo-scroll-runway", totalRows > 2 && "has-runway")}
        style={runwayStyle}
      >
        <div ref={stageRef} className="photo-sticky-stage">
          {/* Category Filter Pills */}
          <Reveal className="product-filter-container">
            <div className="product-filter-bar" role="tablist" aria-label="Filter photo gallery">
              {CATEGORIES.map((cat) => {
                const count =
                  cat.key === "all"
                    ? GALLERY_ITEMS.length
                    : GALLERY_ITEMS.filter((item) => item.categoryKey === cat.key).length;
                const isActive = activeFilter === cat.key;
                return (
                  <button
                    key={cat.key}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setActiveFilter(cat.key);
                      setSelectedItemIndex(null);
                      setIsLightboxClosing(false);
                      targetURef.current = 0;
                      currentURef.current = 0;
                      activeRowRef.current = 0;
                      pendingFractionRef.current = 0;
                      setActiveRowIndex(0);
                      if (viewportRef.current) {
                        viewportRef.current.style.setProperty("--stack-f", "0");
                      }
                      if (runwayRef.current) {
                        const stickyTop = window.innerWidth <= 650 ? 74 : 76;
                        const rect = runwayRef.current.getBoundingClientRect();
                        if (rect.top < stickyTop) {
                          window.scrollTo({
                            top: rect.top + window.scrollY - stickyTop,
                            behavior: "smooth",
                          });
                        }
                      }
                    }}
                    className={cn("product-filter-btn", isActive && "active")}
                  >
                    <span>{cat.label}</span>
                    <span className="filter-count">{count}</span>
                  </button>
                );
              })}
            </div>
          </Reveal>

          {/* Total 2 Rows — Row 2 stacks smoothly onto Row 1 as user scrolls */}
          <div ref={viewportRef} className="photo-stack-viewport">
            {baseRow && (
              <div
                ref={baseRowRef}
                key={`row-${activeFilter}-${safeRowIndex}`}
                className="photo-masonry-grid photo-stack-row photo-stack-row-base"
              >
                {renderRowCards(baseRow)}
              </div>
            )}

            {risingRow && (
              <div
                key={`row-${activeFilter}-${safeRowIndex + 1}`}
                className="photo-masonry-grid photo-stack-row photo-stack-row-rising"
              >
                {renderRowCards(risingRow)}
              </div>
            )}

            {incomingRow && (
              <div
                key={`row-${activeFilter}-${safeRowIndex + 2}`}
                className="photo-masonry-grid photo-stack-row photo-stack-row-incoming"
              >
                {renderRowCards(incomingRow)}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Single-Image Smooth Popup Box */}
      {selectedItem !== null && (
        <div
          className={cn("photo-lightbox-modal", isLightboxClosing && "is-closing")}
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.title}
        >
          <div className="photo-lightbox-backdrop" onClick={handleCloseLightbox} />

          <div className="photo-lightbox-box">
            <img
              key={selectedItem.id}
              src={selectedItem.image}
              alt={selectedItem.alt}
              className="photo-lightbox-single-img"
              decoding="async"
            />

            <button
              type="button"
              className="photo-lightbox-close"
              onClick={handleCloseLightbox}
              aria-label="Close photo preview"
              title="Close (Esc)"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
