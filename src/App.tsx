import { lazy, Suspense, useLayoutEffect } from "react";
import { useRoute } from "./utils/useRoute";
import Header from "./components/Header";
import Footer from "./components/Footer";

// Eagerly load primary HomePage & GalleryPage so transitions never flash Suspense/Footer
import HomePage from "./pages/HomePage";
import GalleryPage from "./pages/GalleryPage";

// Lazy-loaded secondary pages on demand
const SolutionPage = lazy(() => import("./pages/SolutionPage"));
const AcademyPage = lazy(() => import("./pages/AcademyPage"));
const VenturesPage = lazy(() => import("./pages/VenturesPage"));
const CommunityPage = lazy(() => import("./pages/CommunityPage"));
const AboutPage = lazy(() => import("./pages/AboutPage"));
const WorkPage = lazy(() => import("./pages/WorkPage"));
const ContactPage = lazy(() => import("./pages/ContactPage"));

const PAGE_META: Record<string, { title: string; description: string }> = {
  "/": {
    title: "IT & Digital Marketing Company in Navsari | Viby",
    description:
      "Viby builds websites and apps, runs digital marketing, offers internships and grows a youth community in Navsari, Gujarat.",
  },
  "/solution": {
    title: "Viby Solution | Websites, Apps & Digital Marketing in Navsari",
    description:
      "Technology, marketing, business development and consulting to help startups, small businesses and D2C brands build and grow.",
  },
  "/academy": {
    title: "Job-Ready Training & Internships in Navsari | Viby Academy",
    description:
      "Viby Academy in Navsari offers job-ready training and internships in MERN stack development, digital marketing, ecommerce and graphic design.",
  },
  "/ventures": {
    title: "Viby Ventures | Building Startups & Digital Products",
    description:
      "Our venture-building arm focused on identifying problems, creating solutions, validating ideas and building businesses of our own.",
  },
  "/community": {
    title: "Viby Community | Youth Community in Navsari & Gujarat",
    description:
      "A WhatsApp community for the youth of Navsari and Gujarat with job updates, monthly meetups and weekly challenges with rewards.",
  },
  "/about": {
    title: "About Viby | Ideas Matter. Empowering Builders.",
    description:
      "Learn about Viby Info Media Private Limited in Navsari, Gujarat — our team, approach and four ways we create impact.",
  },
  "/work": {
    title: "Our Work: Websites, Apps & Ecommerce Projects | Viby Navsari",
    description:
      "See AI Jamin, Kizzo and other digital platforms built by Viby, a digital product studio in Navsari, Gujarat.",
  },
  "/gallery": {
    title: "AI Product Photography & Creative Gallery | Viby",
    description:
      "Commercial AI product imagery and creative showcase crafted by Viby.",
  },
  "/contact": {
    title: "Contact Viby | Navsari, Gujarat",
    description:
      "Get in touch with Viby for websites, apps, digital marketing, internships or community partnerships in Navsari, Gujarat.",
  },
};

export default function App() {
  const { route } = useRoute();

  // Guarantee instant scroll-to-top and per-page SEO meta tags on route switches
  useLayoutEffect(() => {
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;

    const meta = PAGE_META[route] || PAGE_META["/"];
    document.title = meta.title;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) {
      descEl.setAttribute("content", meta.description);
    }
  }, [route]);

  const renderCurrentPage = () => {
    switch (route) {
      case "/solution":
        return <SolutionPage />;
      case "/academy":
        return <AcademyPage />;
      case "/ventures":
        return <VenturesPage />;
      case "/community":
        return <CommunityPage />;
      case "/about":
        return <AboutPage />;
      case "/work":
        return <WorkPage />;
      case "/gallery":
        return <GalleryPage />;
      case "/contact":
        return <ContactPage />;
      case "/":
      default:
        return <HomePage />;
    }
  };

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Header currentRoute={route} />
      <main id="main-content" tabIndex={-1} style={{ minHeight: "calc(100vh - 78px)" }}>
        <Suspense fallback={<div style={{ minHeight: "calc(100vh - 78px)" }} />}>
          {renderCurrentPage()}
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
