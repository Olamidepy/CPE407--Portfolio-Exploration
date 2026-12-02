import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ease } from "@/components/motion";
import { cn } from "@/lib/utils";

export const NAV_LINKS = [
  { to: "/about", label: "About" },
  { to: "/research", label: "Research" },
  { to: "/publications", label: "Publications" },
  { to: "/innovation", label: "Innovation" },
  { to: "/events", label: "Events" },
  { to: "/gallery", label: "Gallery" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 md:pt-5">
      <motion.nav
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease }}
        aria-label="Main"
        className={cn(
          "mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-full border px-3 py-2 pl-5 transition-all duration-500",
          scrolled || pathname !== "/" ? "border-white/10 bg-neutral-950/80 shadow-2xl shadow-black/60 backdrop-blur-xl" : "border-white/5 bg-neutral-950/40 backdrop-blur-md"
        )}
      >
        <Link to="/" aria-label="Adesoba, home" className="shrink-0 transition-opacity hover:opacity-75">
          <img src="./logo-wordmark.png" alt="" width={720} height={120} className="h-[17px] w-auto md:h-[19px]" />
        </Link>

        <div className="hidden items-center gap-0.5 lg:flex">
          {NAV_LINKS.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                cn("relative rounded-full px-3.5 py-2 text-sm transition-colors xl:px-4", isActive ? "text-white" : "text-neutral-400 hover:text-white")
              }
            >
              {({ isActive }) => (
                <>
                  {l.label}
                  {isActive && <motion.span layoutId="nav-dot" className="absolute bottom-0.5 left-1/2 h-0.5 w-4 -translate-x-1/2 rounded-full bg-brand" />}
                </>
              )}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <Button asChild size="sm" className="hidden rounded-full px-4 md:inline-flex">
            <Link to="/contact">Get in touch</Link>
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="rounded-full border-white/10 bg-transparent lg:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X /> : <Menu />}
          </Button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.4, ease }}
            className="mx-auto mt-3 max-h-[calc(100svh-6rem)] max-w-6xl overflow-y-auto rounded-3xl border border-white/10 bg-neutral-950/95 p-3 backdrop-blur-xl lg:hidden"
          >
            {[{ to: "/", label: "Home" }, ...NAV_LINKS, { to: "/contact", label: "Contact" }].map((l, i) => (
              <motion.div key={l.to} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.04 * i, duration: 0.4, ease }}>
                <NavLink
                  to={l.to}
                  end
                  className={({ isActive }) =>
                    cn(
                      "flex items-baseline justify-between rounded-2xl px-4 py-3.5 font-display text-2xl font-semibold tracking-tight hover:bg-white/5",
                      isActive ? "text-white" : "text-neutral-400"
                    )
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span className="flex items-center gap-3">
                        {isActive && <span className="size-2 bg-brand" />}
                        {l.label}
                      </span>
                      <span className="font-sans text-xs text-neutral-600">0{i + 1}</span>
                    </>
                  )}
                </NavLink>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
