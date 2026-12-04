import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App";
import "./styles.css";
import { trackPageView } from "./visit-tracker";

// Old links used #/how-it-works; send them to the real page.
if (window.location.hash === "#/how-it-works") {
  window.location.replace("/how-it-works");
}

const root = document.getElementById("root")!;
// Pre-rendered pages record which route they were built for.
const app = (
  <StrictMode>
    <App path={root.dataset.path ?? window.location.pathname} />
  </StrictMode>
);

// Pages are pre-rendered to HTML at build time (scripts/prerender.mjs) so
// search engines see real content; attach React to that HTML instead of
// re-drawing it. Fall back to a fresh render in local dev.
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);

// Cookie-free visit counting (page views and time in view) for the LOVIZA admin Traffic tab.
trackPageView("landing", "https://app.loviza.click/api/public/track", window.location.pathname);
