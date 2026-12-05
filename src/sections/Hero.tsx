import { useEffect, useState } from "react";
import { Link } from "react-router";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Download } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Reveal, ease, useMotion } from "@/components/motion";
import { useContent } from "@/content/store";
import { cldHero } from "@/lib/cloudinary";
import { cn } from "@/lib/utils";

const SLIDE_MS = 4000;
const FADE_S = 0.9;

const DESKTOP = "c_fill,g_auto,w_1920,h_1080";
const MOBILE = "c_fill,g_auto,w_900,h_1600";
const isMobile = () => window.matchMedia("(max-width: 767px)").matches;

function useSlide(count: number) {
  const { paused } = useMotion();
  const [i, setI] = useState(0);
  useEffect(() => {
    if (paused) return;
    const t = window.setInterval(() => setI((n) => (n + 1) % Math.max(count, 1)), SLIDE_MS);
    return () => window.clearInterval(t);
  }, [paused, count]);
  return count ? i % count : 0;
}

function Slideshow({ i, slides: HERO_SLIDES }: { i: number; slides: string[] }) {
  const { paused } = useMotion();

  // Load every slide once the first is up, so no crossfade ever lands on a blank frame.
  useEffect(() => {
    const t = window.setTimeout(() => {
      HERO_SLIDES.forEach((s) => {
        const img = new Image();
        img.src = cldHero(s, isMobile() ? MOBILE : DESKTOP);
      });
    }, 600);
    return () => window.clearTimeout(t);
  }, [HERO_SLIDES]);

  const id = HERO_SLIDES[i];
  if (!id) return <div className="absolute inset-0 bg-black" aria-hidden />;
  return (
    <div className="absolute inset-0 overflow-hidden bg-black" aria-hidden>
      <AnimatePresence initial={false}>
        <motion.picture
          key={id}
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: FADE_S, ease: "easeInOut" }}
        >
          <source media="(max-width: 767px)" srcSet={cldHero(id, MOBILE)} />
          <motion.img
            src={cldHero(id, DESKTOP)}
            alt=""
            fetchPriority={i === 0 ? "high" : "auto"}
            className="h-full w-full object-cover"
            initial={{ scale: 1 }}
            animate={{ scale: paused ? 1 : 1.15 }}
            transition={{ duration: SLIDE_MS / 1000 + FADE_S, ease: "linear" }}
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

/** One bar per slide; the active bar fills up over the slide's time on screen. */
function SlideDots({ count, active }: { count: number; active: number }) {
  const { paused } = useMotion();
  return (
    <div className="flex gap-1.5" aria-hidden>
      {Array.from({ length: count }).map((_, n) => (
        <span key={n} className="relative h-[3px] w-8 overflow-hidden rounded-full bg-white/20">
          {n === active && (
            <motion.span
              key={active}
              className="absolute inset-y-0 left-0 bg-brand"
              initial={{ width: paused ? "100%" : "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: paused ? 0 : SLIDE_MS / 1000, ease: "linear" }}
            />
          )}
        </span>
      ))}
    </div>
  );
}

/** Types each role, pauses, deletes it, then moves to the next. */
function TypedRole({ roles }: { roles: string[] }) {
  const ROLES = roles.length ? roles : [""];
  const { paused } = useMotion();
  const [role, setRole] = useState(0);
  const [len, setLen] = useState(paused ? ROLES[0].length : 0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (paused) {
      setLen(ROLES[role % ROLES.length].length);
      return;
    }
    const full = ROLES[role % ROLES.length];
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
  }, [len, deleting, role, paused, ROLES]);

  return (
    <p className="mt-6 flex min-h-8 items-center text-[17px] text-neutral-300 sm:text-lg md:min-h-10 md:text-2xl" aria-label={ROLES.join(". ")}>
      <span aria-hidden>{ROLES[role % ROLES.length].slice(0, len)}</span>
      <span aria-hidden className={cn("ml-1 inline-block h-6 w-[2px] bg-white md:h-8", !paused && "animate-pulse")} />
    </p>
  );
}

export function Hero() {
  const { heroSlides: HERO_SLIDES, heroRoles, heroStats: STATS, partners: PARTNERS, text: t } = useContent();
  const i = useSlide(HERO_SLIDES.length);
  return (
    <section id="top" className="relative">
      <div className="relative flex min-h-[100svh] flex-col overflow-hidden">
        <Slideshow i={i} slides={HERO_SLIDES} />

        <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-6 pt-32 pb-12 md:px-4 md:pt-36">
          <Reveal y={12}>
            <p className="mb-5 text-xs font-medium tracking-[0.25em] text-neutral-400 uppercase">{t["hero.kicker"]}</p>
          </Reveal>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, ease, delay: 0.15 }}
            className="max-w-4xl text-[2.9rem] leading-[0.98] font-semibold text-white sm:text-7xl lg:text-[6.2rem]"
          >
            {t["hero.name1"]}
            <br />
            {t["hero.name2"]}
          </motion.h1>

          <Reveal delay={0.35}>
            <TypedRole roles={heroRoles} />
          </Reveal>

          <Reveal delay={0.5} className="mt-10 flex flex-wrap gap-3">
            <Button asChild size="lg" className="rounded-full px-7">
              <Link to="/publications">View publications</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-full border-white/25 bg-black/20 px-7 backdrop-blur-sm hover:bg-white/10">
              <Link to="/about">About the work</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-full border-white/25 bg-black/20 px-7 backdrop-blur-sm hover:bg-white/10">
              <a href="./Adesoba-CV.pdf" download="Engr-O-C-Adesoba-CV.pdf">
                Download CV <Download />
              </a>
            </Button>
          </Reveal>
        </div>

        <div className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-8 md:px-4 md:pb-10">
          <Reveal delay={0.7} className="border-t border-white/15 pt-8">
            <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
              <div className="flex gap-8 sm:gap-14">
                {STATS.map((s, n) => (
                  <div key={s.label + n}>
                    <p className="text-3xl font-semibold tracking-tight text-white md:text-4xl">{s.value}</p>
                    <p className="mt-1 text-sm text-neutral-400">{s.label}</p>
                  </div>
                ))}
              </div>

              <Link
                to="/innovation"
                className="group flex items-center gap-4 self-start rounded-full border border-white/10 bg-black/40 py-2 pr-2 pl-5 backdrop-blur-xl transition-colors hover:border-brand/60 md:self-center"
              >
                <span className="text-sm leading-tight">
                  <span className="text-neutral-500">{t["hero.pillLead"]} </span>
                  <span className="font-medium text-white">{t["hero.pill"]}</span>
                </span>
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-white text-black transition-transform duration-500 group-hover:rotate-45">
                  <ArrowUpRight className="size-4" />
                </span>
              </Link>
            </div>
            <div className="mt-6">
              <SlideDots count={HERO_SLIDES.length} active={i} />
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
