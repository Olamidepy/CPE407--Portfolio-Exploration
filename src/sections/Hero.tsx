import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Reveal, SplitText, ease, useMotion } from "@/components/motion";
import { HERO_IMAGE } from "@/data/site";
import { cldSharp } from "@/lib/cloudinary";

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

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { paused } = useMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], [0, paused ? 0 : 90]);

  return (
    <section ref={ref} id="top" className="relative px-4 pt-24 md:pt-32">
      <div className="relative mx-auto max-w-6xl">
        <div className="grain relative overflow-hidden rounded-[2rem] border border-white/[0.07] bg-gradient-to-br from-neutral-900 via-neutral-950 to-black md:rounded-[2.5rem]">
          <div className="relative z-10 grid md:grid-cols-[1.2fr_0.8fr]">
            <div className="flex flex-col justify-center px-6 py-14 sm:px-10 md:py-20 md:pl-16 lg:py-24">
              <Reveal y={12}>
                <p className="mb-6 text-xs font-medium tracking-[0.2em] text-neutral-500 uppercase">
                  Department of Computer Engineering, FUTA
                </p>
              </Reveal>

              <SplitText
                as="h1"
                text="Engr. O.C Adesoba"
                muted="Lecturer and Researcher"
                breakMuted
                delay={0.15}
                className="text-[2.6rem] leading-[1.02] sm:text-6xl lg:text-[4.4rem]"
              />

              <Reveal delay={0.5}>
                <p className="mt-6 max-w-md text-base leading-relaxed text-neutral-400 md:text-lg">
                  Research interests in microwave engineering, smart systems and artificial intelligence, at the
                  Federal University of Technology, Akure.
                </p>
              </Reveal>

              <Reveal delay={0.6} className="mt-8 flex flex-wrap gap-3">
                <Button asChild size="lg" className="rounded-full px-7">
                  <a href="#publications">View publications</a>
                </Button>
                <Button asChild size="lg" variant="outline" className="rounded-full border-white/15 bg-transparent px-7">
                  <a href="#contact">Get in touch</a>
                </Button>
              </Reveal>

              <Reveal delay={0.7} className="mt-10 flex gap-10 sm:gap-14">
                {STATS.map((s) => (
                  <div key={s.label}>
                    <p className="text-3xl font-semibold tracking-tight text-white md:text-4xl">{s.value}</p>
                    <p className="mt-1 text-sm text-neutral-500">{s.label}</p>
                  </div>
                ))}
              </Reveal>
            </div>

            <div className="group relative min-h-[460px] md:min-h-0">
              <motion.div
                style={{ y: imgY }}
                initial={paused ? false : { opacity: 0, scale: 1.06 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.6, ease }}
                className="absolute inset-0"
              >
                <img
                  src={cldSharp(HERO_IMAGE, "c_fill,g_auto,w_1000,h_1250")}
                  srcSet={`${cldSharp(HERO_IMAGE, "c_fill,g_auto,w_640,h_800")} 640w, ${cldSharp(HERO_IMAGE, "c_fill,g_auto,w_1000,h_1250")} 1000w, ${cldSharp(HERO_IMAGE, "c_fill,g_auto,w_1400,h_1750")} 1400w`}
                  sizes="(max-width: 768px) 100vw, 45vw"
                  alt="Engr. O.C Adesoba"
                  fetchPriority="high"
                  className="photo h-full w-full object-cover object-top"
                />
              </motion.div>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent md:bg-gradient-to-r md:from-neutral-950 md:via-transparent" />

              <Reveal delay={0.9} className="absolute right-4 bottom-4 left-4 md:right-8 md:bottom-8 md:left-auto md:w-80">
                <a
                  href="#innovation"
                  className="flex items-end justify-between gap-4 rounded-2xl border border-white/10 bg-black/50 p-5 backdrop-blur-xl transition-colors hover:bg-black/70"
                >
                  <span>
                    <span className="block text-xs text-neutral-400">Co-inventor</span>
                    <span className="mt-1 block font-display text-lg font-semibold text-white">Imole De</span>
                    <span className="mt-1 block text-sm leading-snug text-neutral-400">
                      Smart solar energy management system, patented in 2025.
                    </span>
                  </span>
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-white text-black transition-transform group-hover:rotate-45">
                    <ArrowUpRight className="size-5" />
                  </span>
                </a>
              </Reveal>
            </div>
          </div>
        </div>
      </div>

      <div className="relative mx-auto mt-10 max-w-6xl overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
        <div className="flex w-max animate-marquee gap-14">
          {[...PARTNERS, ...PARTNERS].map((p, i) => (
            <span key={i} className="flex items-center gap-14 text-base whitespace-nowrap text-neutral-500 md:text-lg">
              {p}
              <span className="size-1 rounded-full bg-neutral-700" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
