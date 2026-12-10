import { useState, lazy, Suspense } from "react";
import Reveal from "./Reveal";
import { cn } from "../utils/cn";
import aiJaminImg from "../assets/aijamin.png";
import kizzoImg from "../assets/kizzo.png";
import diamondFinanceImg from "../assets/diamondfinance.png";
import bharatLaunchImg from "../assets/bharatlaunch.png";
import appD2cImg from "../assets/apps/app-d2c.jpg";
import appFintechImg from "../assets/apps/app-fintech.jpg";
import appAiImg from "../assets/apps/app-ai.svg";

const ProductEditingGallery = lazy(() => import("./ProductEditingGallery"));
const GALLERY_COUNT = 32;

type Project = {
  name: string;
  category: string;
  desc: string;
  url: string;
  fullUrl: string;
  tags: string[];
  featured?: boolean;
  image: string;
  alt: string;
};

const PROJECTS: Project[] = [
  {
    name: "AI Jamin",
    category: "PropTech / AI Platform",
    desc: "An intelligent digital platform and marketplace transforming land, property, and agricultural real estate discovery.",
    url: "aijamin.in",
    fullUrl: "https://aijamin.in",
    tags: ["AI & PropTech", "Digital Platform", "Smart Ecosystem"],
    featured: true,
    image: aiJaminImg,
    alt: "AI Jamin - Gujarat's Trusted Marketplace for Agricultural & NA Land",
  },
  {
    name: "Kizzo",
    category: "E-commerce / Technology / Marketing",
    desc: "Working across e-commerce, digital presence, marketing and technology for a consumer brand.",
    url: "kizzo.in",
    fullUrl: "https://kizzo.in",
    tags: ["Shopify & E-commerce", "Digital Marketing", "Brand Growth"],
    featured: true,
    image: kizzoImg,
    alt: "Kizzo - E-commerce Brand & Premium Fragrances",
  },
  {
    name: "Diamond Finance",
    category: "FinTech / Web Application",
    desc: "A comprehensive financial intelligence and transaction ledger platform engineered for diamond brokers and gemstone enterprises.",
    url: "diamond-finance-delta.vercel.app",
    fullUrl: "https://diamond-finance-delta.vercel.app/",
    tags: ["FinTech Platform", "Transaction Ledger", "Broker Dashboard"],
    featured: true,
    image: diamondFinanceImg,
    alt: "Diamond Finance - Financial Intelligence & Brokerage Management Dashboard",
  },
  {
    name: "Bharat Launch",
    category: "Venture Ecosystem / Directory",
    desc: "The definitive directory and ecosystem intelligence platform tracking 500+ tech-forward Indian startups and venture funding.",
    url: "bharat-launch.vercel.app",
    fullUrl: "https://bharat-launch.vercel.app/",
    tags: ["Startup Directory", "Ecosystem Platform", "Funding Radar"],
    featured: true,
    image: bharatLaunchImg,
    alt: "Bharat Launch - The Definitive Pulse of India's Startup Ecosystem",
  },
];

function LiveBrowser({ project }: { project: Project }) {
  return (
    <div className="browser browser-live">
      <div className="browser-bar">
        <span className="browser-dots">
          <i className="dot-red" />
          <i className="dot-yellow" />
          <i className="dot-green" />
        </span>
        <div className="browser-address">
          <svg
            className="lock-icon"
            width="10"
            height="10"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
          </svg>
          <span>{project.url}</span>
        </div>
        <a
          href={project.fullUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="browser-visit-btn"
          title={`Open ${project.url} in new tab`}
        >
          <span className="live-pulse" />
          <span className="live-text">Live</span>
          <span className="arrow">↗</span>
        </a>
      </div>
      <a
        href={project.fullUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="browser-screen"
        aria-label={`Visit ${project.name} website at ${project.url}`}
      >
        <img
          src={project.image}
          alt={project.alt}
          className="browser-screen-img"
          loading="lazy"
          decoding="async"
        />
        <div className="browser-screen-overlay">
          <span className="overlay-badge">
            <span>Explore {project.url}</span>
            <span className="badge-arrow">↗</span>
          </span>
        </div>
      </a>
    </div>
  );
}

type AppTrack = {
  badge: string;
  platform: string;
  title: string;
  desc: string;
  tags: string[];
  image: string;
  alt: string;
};

const APP_TRACKS: AppTrack[] = [
  {
    badge: "E-Commerce · Mobile App",
    platform: "iOS & Android",
    title: "Kizzo Shop Mobile",
    desc: "Fast, tactile React Native D2C shopping, drop alerts, and one-tap checkout app engineered for daily retention.",
    tags: ["React Native", "Push & Deep Links", "Checkout UX"],
    image: appD2cImg,
    alt: "Kizzo Shop Mobile D2C e-commerce app showcase",
  },
  {
    badge: "FinTech · Broker App",
    platform: "iOS & Android",
    title: "Diamond Ledger App",
    desc: "Secure mobile portfolio & transaction ledger companion for brokers to approve deals, track balances, and sync offline-first.",
    tags: ["Biometric Auth", "Live Sync", "Role Access"],
    image: appFintechImg,
    alt: "Diamond Ledger mobile FinTech app showcase",
  },
  {
    badge: "AI · Automation App",
    platform: "Cross-Platform",
    title: "Viby AI Desk",
    desc: "Smart AI booking and customer assistant mobile app connecting instant WhatsApp workflows directly with live schedules.",
    tags: ["AI Workflows", "WhatsApp API", "Cloud Backend"],
    image: appAiImg,
    alt: "Viby AI Desk smart assistant mobile app showcase",
  },
];

export default function Work({
  showAll = false,
  showToggle = true,
}: {
  showAll?: boolean;
  showToggle?: boolean;
}) {
  // Web Development is selected as default
  const [activeSubsection, setActiveSubsection] = useState<
    "web-dev" | "app-dev" | "photo-editing"
  >("web-dev");

  const currentTab = !showToggle ? "web-dev" : activeSubsection;

  return (
    <section className="section work" id="work">
      {/* Work Section Header & Subsection Selector */}
      <div className="section-heading work-heading">
        <div>
          {/* <span className="subsection-badge">[ OUR WORK ]</span> */}
          <h2>
            {currentTab === "web-dev" ? (
              <>
                Ideas are easy.
                <br />
                <span>Execution is the work.</span>
              </>
            ) : currentTab === "app-dev" ? (
              <>
                Mobile &amp; Cross-Platform.
                <br />
                <span>Apps built to scale.</span>
              </>
            ) : (
              <>
                AI Generated Imagery.
                <br />
                <span>Commercial Product Showcase.</span>
              </>
            )}
          </h2>
          <p className="pt-4">
            {currentTab === "web-dev"
              ? "We’ve engineered digital platforms, web applications, fintech ecosystems, and e-commerce infrastructure."
              : currentTab === "app-dev"
                ? "Native-feel iOS and Android applications, real-time operations dashboards, and mobile-first product experiences."
                : "A curated showcase of high-end AI product imagery, luxury product renders, and hyper-realistic commercial visuals."}
          </p>
        </div>

        {/* Subsection Switcher Tabs (Full Width 3-Part Toggle) */}
        {showToggle && (
          <div className="work-subsections-nav" role="tablist" aria-label="Work Subsections">
            <button
              type="button"
              role="tab"
              aria-selected={activeSubsection === "web-dev"}
              onClick={() => setActiveSubsection("web-dev")}
              className={cn("work-tab-btn", activeSubsection === "web-dev" && "active")}
            >
              <span className="tab-indicator" />
              <span>Web Development</span>
              <span className="tab-count-badge">{PROJECTS.length}</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeSubsection === "app-dev"}
              onClick={() => setActiveSubsection("app-dev")}
              className={cn("work-tab-btn", activeSubsection === "app-dev" && "active")}
            >
              <span className="tab-indicator" />
              <span>App Development</span>
              <span className="tab-count-badge">{APP_TRACKS.length}</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeSubsection === "photo-editing"}
              onClick={() => setActiveSubsection("photo-editing")}
              className={cn("work-tab-btn", activeSubsection === "photo-editing" && "active")}
            >
              <span className="tab-indicator" />
              <span>AI Images</span>
              <span className="tab-count-badge">{GALLERY_COUNT}</span>
            </button>
          </div>
        )}
      </div>

      {/* Subsection Content */}
      {currentTab === "web-dev" ? (
        <div className="projects-grid-2x2">
          {PROJECTS.map((project, i) => (
            <Reveal
              as="article"
              key={project.name}
              delay={(i % 2) as 0 | 1}
              className={cn("project", "project-featured")}
            >
              <LiveBrowser project={project} />
              <div className="project-info">
                <div>
                  <div className="project-meta-line">
                    <span className="project-cat">{project.category}</span>
                    <span className="project-status">Live Project</span>
                  </div>
                  <p>{project.name}</p>
                  <span>{project.desc}</span>
                </div>
                <div className="project-footer">
                  <ul>
                    {project.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                  <a
                    href={project.fullUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit ${project.name} at ${project.url}`}
                    title={`Open ${project.url}`}
                  >
                    ↗
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      ) : currentTab === "app-dev" ? (
        <div className="work-app-grid">
          {APP_TRACKS.map((track, i) => (
            <Reveal
              as="article"
              key={track.title}
              delay={(i % 3) as 0 | 1 | 2}
              className="project work-app-card"
            >
              <a href="#/contact" className="work-app-media" aria-label={`Start ${track.title} project`}>
                <img
                  src={track.image}
                  alt={track.alt}
                  className="work-app-img"
                  loading="lazy"
                  decoding="async"
                />
                <span className="work-app-platform">{track.platform}</span>
              </a>

              <div className="project-info">
                <div>
                  <div className="project-meta-line">
                    <span className="project-cat">{track.badge}</span>
                    <span className="project-status">App Concept</span>
                  </div>
                  <p>{track.title}</p>
                  <span>{track.desc}</span>
                </div>

                <div className="project-footer">
                  <ul>
                    {track.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                  <a
                    href="#/contact"
                    aria-label={`Build ${track.title}`}
                    title="Start an App Project"
                  >
                    ↗
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      ) : (
        <Suspense fallback={<div className="photo-gallery-loading" style={{ minHeight: "300px" }} />}>
          <ProductEditingGallery mode="board" />
        </Suspense>
      )}

      {showAll && (
        <Reveal className="future-projects-card">
          <span className="future-tag">FUTURE PROJECTS</span>
          <h3>More coming soon.</h3>
          <p>
            We&rsquo;re constantly working on new client projects, internal ventures, and creative
            shoots. Some will make it here. Some will become something much bigger.
          </p>
        </Reveal>
      )}

      {!showAll && (
        <div className="section-footer-action">
          <a className="button button-blue" href="#/work">
            View All Work <span>→</span>
          </a>
        </div>
      )}
    </section>
  );
}
