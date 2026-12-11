import { useEffect, useState } from "react";
import Logo from "./Logo";
import { cn } from "../utils/cn";
import type { RoutePath } from "../utils/useRoute";

const NAV_LINKS: { label: string; href: string; path: RoutePath }[] = [
  { label: "Home", href: "#/", path: "/" },
  { label: "Our Work", href: "#/work", path: "/work" },
  { label: "Solution", href: "#/solution", path: "/solution" },
  { label: "Academy", href: "#/academy", path: "/academy" },
  { label: "Ventures", href: "#/ventures", path: "/ventures" },
  { label: "Community", href: "#/community", path: "/community" },
  { label: "About", href: "#/about", path: "/about" },
];

const MOBILE_LINKS: { label: string; href: string; path: RoutePath }[] = [
  ...NAV_LINKS,
  { label: "Contact", href: "#/contact", path: "/contact" },
];

export default function Header({ currentRoute = "/" }: { currentRoute?: RoutePath }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <>
      <header className="site-header">
        <Logo />

        <nav className="site-nav" aria-label="Primary navigation">
          <div className="site-nav-links">
            {NAV_LINKS.map((link) => {
              const isActive = currentRoute === link.path;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={cn(isActive && "active")}
                >
                  {link.label}
                </a>
              );
            })}
          </div>

          <a className="button button-blue nav-cta" href="#/contact">
            Let&rsquo;s talk <span>↗</span>
          </a>
        </nav>

        <button
          className="menu-button"
          type="button"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <i />
          <i />
        </button>
      </header>

      {/* Full-Screen Fixed Mobile Slide-In Menu */}
      <div
        className={cn("mobile-drawer", open && "open")}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        aria-hidden={!open}
      >
        <div className="mobile-drawer-top">
          <span className="mobile-drawer-label">Menu</span>
          <button
            type="button"
            className="mobile-drawer-close"
            aria-label="Close navigation"
            onClick={() => setOpen(false)}
          >
            ✕
          </button>
        </div>

        <nav className="mobile-drawer-nav" aria-label="Mobile links">
          {MOBILE_LINKS.map((link, idx) => {
            const isActive = currentRoute === link.path;
            const num = String(idx + 1).padStart(2, "0");
            return (
              <a
                key={link.href}
                href={link.href}
                className={cn("mobile-drawer-link", isActive && "active")}
                onClick={() => setOpen(false)}
              >
                <span className="mobile-drawer-num">{num}.</span>
                <span className="mobile-drawer-text">{link.label}</span>
                <span className="mobile-drawer-arrow" aria-hidden="true">
                  ↗
                </span>
              </a>
            );
          })}
        </nav>
      </div>
    </>
  );
}
