import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, Pause, Play, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useMotion, ease } from "@/components/motion";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: "#about", label: "About" },
  { href: "#research", label: "Research" },
  { href: "#innovation", label: "Innovation" },
  { href: "#publications", label: "Publications" },
  { href: "#events", label: "Events" },
];

export function Nav() {
  const { paused, toggle } = useMotion();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    document.querySelectorAll("main section[id]").forEach((s) => io.observe(s));
    return () => io.disconnect();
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
          scrolled ? "border-white/10 bg-neutral-950/80 shadow-2xl shadow-black/60 backdrop-blur-xl" : "border-white/5 bg-neutral-950/40 backdrop-blur-md"
        )}
      >
        <a href="#top" aria-label="Adesoba, back to top" className="shrink-0 transition-opacity hover:opacity-75">
          <img src="./logo-wordmark.png" alt="" width={720} height={120} className="h-[19px] w-auto md:h-[21px]" />
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={cn(
                "rounded-full px-4 py-2 text-sm font-normal transition-colors",
                active === l.href ? "bg-white/10 text-white" : "text-neutral-400 hover:text-white"
              )}
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={toggle}
            aria-pressed={paused}
            aria-label={paused ? "Play motion" : "Pause motion"}
            className="rounded-full text-neutral-400 hover:bg-white/5 hover:text-white"
          >
            {paused ? <Play /> : <Pause />}
            <span className="hidden sm:inline">{paused ? "Play motion" : "Pause motion"}</span>
          </Button>
          <Button asChild size="sm" className="hidden rounded-full px-4 md:inline-flex">
            <a href="#contact">Get in touch</a>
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
            className="mx-auto mt-3 max-w-6xl rounded-3xl border border-white/10 bg-neutral-950/95 p-3 backdrop-blur-xl lg:hidden"
          >
            {[...LINKS, { href: "#contact", label: "Contact" }].map((l, i) => (
              <motion.a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.04 * i, duration: 0.4, ease }}
                className="flex items-baseline justify-between rounded-2xl px-4 py-4 font-display text-2xl text-neutral-200 hover:bg-white/5"
              >
                {l.label}
                <span className="font-sans text-xs text-neutral-600">0{i + 1}</span>
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
