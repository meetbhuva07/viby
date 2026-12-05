import Reveal from "./Reveal";
import navsariBanner from "../assets/navsari/navsari-banner.png";
import dandiMemorial from "../assets/navsari/dandi-memorial.jpg";
import dudhiyaTalav from "../assets/navsari/dudhiya-talav.jpg";
import heritageTower from "../assets/navsari/heritage-tower.jpg";
import aiJaminImg from "../assets/aijamin.png";
import kizzoImg from "../assets/kizzo.png";
import diamondFinanceImg from "../assets/diamondfinance.png";
import bharatLaunchImg from "../assets/bharatlaunch.png";

type MosaicTile = {
  src: string;
  alt: string;
  objectPosition?: string;
  tilted?: boolean;
};

type MosaicColumn = {
  id: string;
  ghostHeight: number;
  tiles: MosaicTile[];
  hideOnTablet?: boolean;
  hideOnMobile?: boolean;
};

const MOSAIC_COLUMNS: MosaicColumn[] = [
  {
    id: "col-1",
    ghostHeight: 130,
    hideOnTablet: true,
    hideOnMobile: true,
    tiles: [
      { src: heritageTower, alt: "Heritage Clock Tower, Navsari" },
      { src: dandiMemorial, alt: "Dandi Memorial, Navsari" },
    ],
  },
  {
    id: "col-2",
    ghostHeight: 64,
    hideOnMobile: true,
    tiles: [
      { src: dudhiyaTalav, alt: "Dudhiya Talav, Navsari" },
      { src: aiJaminImg, alt: "AI Jamin Platform built in Navsari" },
    ],
  },
  {
    id: "col-3",
    ghostHeight: 138,
    tiles: [
      {
        src: navsariBanner,
        alt: "Navsari Heritage Architecture",
        objectPosition: "14% center",
      },
    ],
  },
  {
    id: "col-4",
    ghostHeight: 74,
    hideOnMobile: true,
    tiles: [{ src: kizzoImg, alt: "Kizzo Digital Brand built in Navsari" }],
  },
  {
    id: "col-5",
    ghostHeight: 112,
    tiles: [{ src: dandiMemorial, alt: "Iconic Sands of Dandi, Navsari" }],
  },
  {
    id: "col-6",
    ghostHeight: 68,
    hideOnMobile: true,
    tiles: [{ src: diamondFinanceImg, alt: "Diamond Finance built in Navsari" }],
  },
  {
    id: "col-7",
    ghostHeight: 138,
    tiles: [
      {
        src: navsariBanner,
        alt: "Navsari Historic Landmarks",
        objectPosition: "86% center",
      },
    ],
  },
  {
    id: "col-8",
    ghostHeight: 64,
    hideOnMobile: true,
    tiles: [
      { src: bharatLaunchImg, alt: "Bharat Launch built in Navsari" },
      { src: heritageTower, alt: "Navsari Clock Tower Square", tilted: true },
    ],
  },
  {
    id: "col-9",
    ghostHeight: 130,
    hideOnTablet: true,
    hideOnMobile: true,
    tiles: [
      {
        src: navsariBanner,
        alt: "Dandi Statue, Navsari",
        objectPosition: "50% center",
      },
      { src: dudhiyaTalav, alt: "Dudhiya Talav Promenade, Navsari" },
    ],
  },
];

export default function NavsariSection() {
  return (
    <section className="navsari-section" id="city">
      <div className="navsari-container">
        {/* Staggered Arch Mosaic Wall */}
        <Reveal>
          <div className="navsari-mosaic-stage">
            <div className="navsari-mosaic-grid" aria-hidden="true">
              {MOSAIC_COLUMNS.map((col) => (
                <div
                  key={col.id}
                  className={[
                    "navsari-mosaic-col",
                    col.hideOnTablet ? "hide-tablet" : "",
                    col.hideOnMobile ? "hide-mobile" : "",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                >
                  <div
                    className="navsari-mosaic-ghost"
                    style={{ height: `${col.ghostHeight}px` }}
                  />
                  {col.tiles.map((tile, idx) => (
                    <div
                      key={`${col.id}-${idx}`}
                      className={
                        tile.tilted
                          ? "navsari-mosaic-card is-tilted"
                          : "navsari-mosaic-card"
                      }
                    >
                      <img
                        src={tile.src}
                        alt={tile.alt}
                        loading="lazy"
                        decoding="async"
                        style={
                          tile.objectPosition
                            ? { objectPosition: tile.objectPosition }
                            : undefined
                        }
                      />
                    </div>
                  ))}
                </div>
              ))}
            </div>

            {/* Centered Editorial Block nestled inside the Arch */}
            <div className="navsari-center-content">
              <div className="navsari-badge-wrap">
                <span className="live-dot" />
                <span className="navsari-badge">
                  ROOTED IN NAVSARI, GUJARAT · CRAFTING GLOBALLY
                </span>
              </div>

              <h2>
                Proudly Born &amp; Built in the
                <br />
                <em>Twin City of South Gujarat.</em>
              </h2>

              <p className="navsari-lead">
                From the legacy of <strong>Jamsetji Tata</strong> and{" "}
                <strong>Dadabhai Naoroji</strong> to the spirit of{" "}
                <strong>Dandi</strong>, Navsari inspires our vision. From{" "}
                <a href="#/contact" className="navsari-inline-link">
                  <strong>Central Business Hub, Jamalpore</strong>
                </a>
                , we build powerful digital products and scalable businesses.
              </p>

              <div className="navsari-cta-wrap">
                <a href="#/contact" className="button button-blue navsari-cta-btn">
                  Let&rsquo;s Build Something <span>↗</span>
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
