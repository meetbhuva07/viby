import { useState, useEffect, useCallback } from "react";

export type RoutePath =
  | "/"
  | "/solution"
  | "/academy"
  | "/ventures"
  | "/community"
  | "/about"
  | "/work"
  | "/gallery"
  | "/contact";

function parsePath(pathname: string, hash = ""): RoutePath {
  const raw = (hash.startsWith("#/") ? hash.slice(1) : pathname)
    .replace(/^\/+|\/+$/g, "")
    .toLowerCase();

  switch (raw) {
    case "solution":
    case "viby-solution":
    case "services":
      return "/solution";
    case "academy":
    case "viby-academy":
      return "/academy";
    case "ventures":
    case "viby-ventures":
      return "/ventures";
    case "community":
    case "whatsapp":
    case "whatsapp-community":
      return "/community";
    case "about":
    case "about-us":
      return "/about";
    case "work":
    case "our-work":
    case "projects":
      return "/work";
    case "gallery":
    case "showcase":
    case "visuals":
      return "/gallery";
    case "contact":
    case "lets-talk":
      return "/contact";
    default:
      return "/";
  }
}

export function useRoute() {
  const [route, setRoute] = useState<RoutePath>(() =>
    parsePath(window.location.pathname, window.location.hash)
  );

  const navigate = useCallback((path: RoutePath) => {
    if (window.location.pathname !== path) {
      window.history.pushState({}, "", path);
    }
    window.scrollTo(0, 0);
    setRoute(path);
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      const newRoute = parsePath(window.location.pathname, window.location.hash);
      window.scrollTo(0, 0);
      setRoute(newRoute);
    };

    const handleLinkClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
        return;
      }
      const target = (e.target as Element | null)?.closest("a");
      if (!target) return;
      const href = target.getAttribute("href");
      if (!href || !href.startsWith("/") || href.startsWith("//")) return;
      if (target.getAttribute("target") === "_blank" || target.hasAttribute("download")) return;

      e.preventDefault();
      navigate(parsePath(href));
    };

    window.addEventListener("popstate", handlePopState);
    document.addEventListener("click", handleLinkClick);
    return () => {
      window.removeEventListener("popstate", handlePopState);
      document.removeEventListener("click", handleLinkClick);
    };
  }, [navigate]);

  return { route, navigate };
}
