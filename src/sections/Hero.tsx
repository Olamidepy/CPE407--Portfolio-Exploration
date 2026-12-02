import { useEffect, useState } from "react";
import { Link } from "react-router";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Reveal, ease, useMotion } from "@/components/motion";
import { HERO_SLIDES } from "@/data/site";
import { cldSharp } from "@/lib/cloudinary";
import { cn } from "@/lib/utils";

const SLIDE_MS = 6000;

const ROLES = [
  "Lecturer, Computer Engineering",
  "Researcher in microwave engineering",
  "Smart systems and AI",
  "Co-inventor of Imole De",
];

const STATS = [
  { value: "12", label: "Publications" },
  { value: "1", label: "Granted patent" },
  { value: "5", label: "Research areas" },
];

const PARTNERS = [
  "Federal University of Technology, Akure",
  "TETFund",
  "Google",
  "AIM Foundation",
  "Fate Foundation",
  "Innov8 Tech Hub, Abuja",
];

function useSlide() {
  const { paused } = useMotion();
  const [i, setI] = useState(0);
  useEffect(() => {
    if (paused) return;
    const t = window.setInterval(() => setI((n) => (n + 1) % HERO_SLIDES.length), SLIDE_MS);
    return () => window.clearInterval(t);
  }, [paused]);
  return i;
}

function Slideshow({ i }: { i: number }) {
  const { paused } = useMotion();

  // Warm the cache for the next photo so the crossfade never shows a blank frame.
  useEffect(() => {
    const next = new Image();
    next.src = cldSharp(HERO_SLIDES[(i + 1) % HERO_SLIDES.length], "c_fill,g_auto,w_1920,h_1080");
  }, [i]);

  const id = HERO_SLIDES[i];
  return (
    <div className="absolute inset-0 overflow-hidden bg-black" aria-hidden>
      <AnimatePresence initial={false}>
        <motion.picture
          key={id}
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.8, ease: "easeInOut" }}
        >
          <source media="(max-width: 767px)" srcSet={cldSharp(id, "c_fill,g_auto,w_900,h_1600")} />
          <motion.img
            src={cldSharp(id, "c_fill,g_auto,w_1920,h_1080")}
            srcSet={`${cldSharp(id, "c_fill,g_auto,w_1280,h_720")} 1280w, ${cldSharp(id, "c_fill,g_auto,w_1920,h_1080")} 1920w, ${cldSharp(id, "c_fill,g_auto,w_2560,h_1440")} 2560w`}
            sizes="100vw"
            alt=""
            fetchPriority={i === 0 ? "high" : "auto"}
            className="h-full w-full object-cover"
            initial={{ scale: 1.02 }}
            animate={{ scale: paused ? 1.02 : 1.12 }}
            transition={{ duration: (SLIDE_MS + 1800) / 1000, ease: "linear" }}
          />
        </motion.picture>
      </AnimatePresence>

      {/* Overlays keep the text readable on any photo. */}
      <div className="absolute inset-0 bg-black/55" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/40 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black via-black/60 to-transparent" />
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/70 to-transparent" />
    </div>
  );
}

function SlideDots({ count, active }: { count: number; active: number }) {
  return (
    <div className="flex gap-1.5" aria-hidden>
      {Array.from({ length: count }).map((_, n) => (
        <span key={n} className={cn("h-0.5 w-6 rounded-full transition-colors duration-700", n === active ? "bg-brand" : "bg-white/25")} />
      ))}
    </div>
  );
}

/** Types each role, pauses, deletes it, then moves to the next. */
function TypedRole() {
  const { paused } = useMotion();
  const [role, setRole] = useState(0);
  const [len, setLen] = useState(paused ? ROLES[0].length : 0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (paused) {
      setLen(ROLES[role].length);
      return;
    }
    const full = ROLES[role];
    let delay = deleting ? 28 : 70;
    if (!deleting && len === full.length) delay = 2200;
    if (deleting && len === 0) delay = 350;
    const t = window.setTimeout(() => {
      if (!deleting && len === full.length) setDeleting(true);
      else if (deleting && len === 0) {
        setDeleting(false);
        setRole((r) => (r + 1) % ROLES.length);
      } else setLen((l) => l + (deleting ? -1 : 1));
    }, delay);
    return () => window.clearTimeout(t);
  }, [len, deleting, role, paused]);

  return (
    <p className="mt-6 flex h-8 items-center text-lg text-neutral-300 md:h-10 md:text-2xl" aria-label={ROLES.join(". ")}>
      <span aria-hidden>{ROLES[role].slice(0, len)}</span>
      <span aria-hidden className={cn("ml-1 inline-block h-6 w-[2px] bg-white md:h-8", !paused && "animate-pulse")} />
    </p>
  );
}

export function Hero() {
  const i = useSlide();
  return (
    <section id="top" className="relative">
      <div className="relative flex min-h-[100svh] flex-col overflow-hidden">
        <Slideshow i={i} />

        <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-6 pt-32 pb-12 md:px-4 md:pt-36">
          <Reveal y={12}>
            <p className="mb-5 text-xs font-medium tracking-[0.25em] text-neutral-400 uppercase">Meet</p>
          </Reveal>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, ease, delay: 0.15 }}
            className="max-w-4xl text-[2.9rem] leading-[0.98] font-semibold text-white sm:text-7xl lg:text-[6.2rem]"
          >
            Engr. O.C
            <br />
            Adesoba
          </motion.h1>

          <Reveal delay={0.35}>
            <TypedRole />
          </Reveal>

          <Reveal delay={0.5} className="mt-10 flex flex-wrap gap-3">
            <Button asChild size="lg" className="rounded-full px-7">
              <Link to="/publications">View publications</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-full border-white/25 bg-black/20 px-7 backdrop-blur-sm hover:bg-white/10">
              <Link to="/about">About the work</Link>
            </Button>
          </Reveal>
        </div>

        <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-8 md:px-4 md:pb-10">
          <Reveal delay={0.7} className="flex flex-col gap-8 border-t border-white/15 pt-8 md:flex-row md:items-end md:justify-between">
            <div className="flex gap-10 sm:gap-14">
              {STATS.map((s) => (
                <div key={s.label}>
                  <p className="text-3xl font-semibold tracking-tight text-white md:text-4xl">{s.value}</p>
                  <p className="mt-1 text-sm text-neutral-400">{s.label}</p>
                </div>
              ))}
            </div>

            <div className="flex items-end gap-6">
              <div className="hidden md:block">
                <SlideDots count={HERO_SLIDES.length} active={i} />
              </div>
              <Link
                to="/innovation"
                className="group flex w-full items-center justify-between gap-5 rounded-2xl border border-white/15 bg-black/40 p-4 pl-5 backdrop-blur-xl transition-colors hover:bg-black/60 md:w-80"
              >
                <span>
                  <span className="block text-xs text-neutral-400">Co-inventor</span>
                  <span className="mt-0.5 block font-semibold text-white">Imole De</span>
                  <span className="mt-0.5 block text-sm leading-snug text-neutral-400">Smart solar energy system, patented 2025</span>
                </span>
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white text-black transition-transform duration-500 group-hover:rotate-45">
                  <ArrowUpRight className="size-5" />
                </span>
              </Link>
            </div>
          </Reveal>
        </div>

      </div>

      <div className="relative mx-auto mt-12 max-w-6xl overflow-hidden px-4 [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
        <div className="flex w-max animate-marquee gap-14">
          {[...PARTNERS, ...PARTNERS].map((p, n) => (
            <span key={n} className="flex items-center gap-14 text-base whitespace-nowrap text-neutral-500 md:text-lg">
              {p}
              <span className="size-1 bg-brand/70" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
