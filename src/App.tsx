import { useEffect } from "react";
import { HashRouter, Route, Routes, useLocation } from "react-router";

import { MotionProvider } from "@/components/motion";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import HomePage from "@/pages/Home";
import AboutPage from "@/pages/About";
import ResearchPage from "@/pages/Research";
import PublicationsPage from "@/pages/Publications";
import InnovationPage from "@/pages/Innovation";
import EventsPage from "@/pages/Events";
import GalleryPage from "@/pages/Gallery";
import ContactPage from "@/pages/Contact";

const TITLES: Record<string, string> = {
  "/about": "About",
  "/research": "Research",
  "/publications": "Publications",
  "/innovation": "Innovation",
  "/events": "Events",
  "/gallery": "Gallery",
  "/contact": "Contact",
};

/** Scroll to the top on every page change, or to an anchor when the link has one. */
function RouteEffects() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    document.title = TITLES[pathname] ? `${TITLES[pathname]} | Engr. O. C. Adesoba` : "Engr. O. C. Adesoba | Computer Engineering, FUTA";
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        window.setTimeout(() => el.scrollIntoView(), 50);
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

export default function App() {
  return (
    <HashRouter>
      <MotionProvider>
        <RouteEffects />
        <a
          href="#main"
          onClick={(e) => {
            e.preventDefault();
            document.getElementById("main")?.focus();
          }}
          className="sr-only z-[60] rounded-md bg-white px-4 py-2 text-black focus:not-sr-only focus:fixed focus:top-4 focus:left-4">
          Skip to content
        </a>
        <Nav />
        <main id="main" tabIndex={-1} className="outline-none">
          <Routes>
            <Route index element={<HomePage />} />
            <Route path="about" element={<AboutPage />} />
            <Route path="research" element={<ResearchPage />} />
            <Route path="publications" element={<PublicationsPage />} />
            <Route path="innovation" element={<InnovationPage />} />
            <Route path="events" element={<EventsPage />} />
            <Route path="gallery" element={<GalleryPage />} />
            <Route path="contact" element={<ContactPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </main>
        <Footer />
      </MotionProvider>
    </HashRouter>
  );
}
