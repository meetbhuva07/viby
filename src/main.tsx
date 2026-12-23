import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";

const markLoaded = (img: HTMLImageElement) => {
  if (img.complete && img.naturalWidth > 0) {
    img.classList.add("img-loaded");
  } else {
    img.addEventListener("load", () => img.classList.add("img-loaded"), { once: true });
    img.addEventListener("error", () => img.classList.add("img-loaded"), { once: true });
  }
};

const initImageFadeIn = () => {
  document.querySelectorAll<HTMLImageElement>('img[loading="lazy"]').forEach(markLoaded);
  const observer = new MutationObserver((mutations) => {
    for (const m of mutations) {
      m.addedNodes.forEach((node) => {
        if (node instanceof HTMLImageElement && node.getAttribute("loading") === "lazy") {
          markLoaded(node);
        } else if (node instanceof Element) {
          node.querySelectorAll<HTMLImageElement>('img[loading="lazy"]').forEach(markLoaded);
        }
      });
    }
  });
  observer.observe(document.body, { childList: true, subtree: true });
};

initImageFadeIn();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
