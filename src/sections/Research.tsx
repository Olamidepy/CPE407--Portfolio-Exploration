import { useState } from "react";
import { Link } from "react-router";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Brain, Building2, Cpu, RadioTower, ScanEye } from "lucide-react";

import { Reveal, ease } from "@/components/motion";
import { PUBLICATIONS, type AreaKey } from "@/data/site";
import { cn } from "@/lib/utils";

/** Free Unsplash photos, served through Unsplash's own download link at a set width. */
const unsplash = (id: string, w = 1400) => `https://unsplash.com/photos/${id}/download?w=${w}`;

type Item = { key: AreaKey; icon: typeof Cpu; title: string; short: string; text: string; photo: string; alt: string };

export const RESEARCH_ITEMS: Item[] = [
  {
    key: "microwave",
    icon: RadioTower,
    title: "Microwave engineering and antennas",
    short: "UWB antennas for microwave imaging",
    text: "Ultra-wideband antenna design, with studies of input impedance and radiation pattern. The main application is microwave imaging for early breast cancer detection, using directional antennas modelled in CST Microwave Studio.",
    photo: "xpb438CRUnU",
    alt: "A dish antenna against a blue sky",
  },
  {
    key: "smart",
    icon: Cpu,
    title: "Smart systems and IoT",
    short: "Connected devices that solve local problems",
    text: "Low-cost connected systems built on NodeMCU and Firebase: home control, real-time waste monitoring and fingerprint-based attendance. The same thinking led to Imole De, a patented smart solar energy management system.",
    photo: "pfR18JNEMv8",
    alt: "Close view of a dark blue circuit board",
  },
  {
    key: "ai",
    icon: Brain,
    title: "Applied artificial intelligence",
    short: "Crop disease detection and health risk models",
    text: "Deep learning models for tomato and maize leaf disease detection, including lightweight attention-based networks that run on mobile phones in the field. Recent work extends to machine learning for malaria risk assessment.",
    photo: "gt8AFN5ehjg",
    alt: "Close view of green plant leaves",
  },
  {
    key: "integrity",
    icon: ScanEye,
    title: "Information integrity",
    short: "Detecting fake news with ensemble learning",
    text: "Ensemble learning methods that combine several classifiers to detect fake news more reliably, as part of wider work on limiting the spread of digital misinformation.",
    photo: "zAi2Is48-MA",
    alt: "Stacks of printed newspapers",
  },
  {
    key: "adoption",
    icon: Building2,
    title: "Technology adoption",
    short: "Digital tools and small business performance",
    text: "A study of how digital technology adoption affects the performance of small and medium enterprises in the food, drink and beverage industries in Ondo State, Nigeria.",
    photo: "iLv6fkrr6Jk",
    alt: "A shop owner standing in a small shop",
  },
];

const papersIn = (k: AreaKey) => PUBLICATIONS.filter((p) => p.area === k);
const label = (n: number) => `${n} ${n === 1 ? "paper" : "papers"}`;

function Photo({ id, alt, w, className }: { id: string; alt: string; w?: number; className?: string }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className={cn("relative overflow-hidden bg-neutral-900", className)}>
      {!failed && (
        <img
          src={unsplash(id, w)}
          alt={alt}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
          className="photo absolute inset-0 h-full w-full object-cover"
        />
      )}
      <div className="absolute inset-0 bg-black/20" />
    </div>
  );
}

/**
 * Home page preview: an index of the five areas on the left,
 * with the photo for the active one held on the right.
 */
export function ResearchIndex() {
  const [active, setActive] = useState(0);
  const it = RESEARCH_ITEMS[active];

  return (
    <div className="grid gap-10 md:grid-cols-[1.05fr_1fr] md:gap-16">
      <ol className="border-t border-white/10">
        {RESEARCH_ITEMS.map((r, i) => (
          <li key={r.key}>
            <Link
              to={`/research#${r.key}`}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              className="group relative flex items-center gap-5 border-b border-white/10 py-6 md:py-7"
            >
              <span
                className={cn(
                  "absolute top-[-1px] left-0 h-px bg-brand transition-all duration-700",
                  active === i ? "w-full" : "w-0"
                )}
              />
              <span className={cn("w-8 text-sm tabular-nums transition-colors", active === i ? "text-brand" : "text-neutral-600")}>0{i + 1}</span>
              <span className="flex-1">
                <span className={cn("block text-lg font-semibold tracking-tight transition-colors md:text-2xl", active === i ? "text-white" : "text-neutral-400")}>
                  {r.title}
                </span>
                <span className="mt-1 block text-sm text-neutral-500">{r.short}</span>
              </span>
              <span className="hidden text-sm text-neutral-500 sm:block">{label(papersIn(r.key).length)}</span>
              <ArrowUpRight className={cn("size-5 shrink-0 transition-all duration-500", active === i ? "rotate-45 text-white" : "text-neutral-600")} />
            </Link>
          </li>
        ))}
      </ol>

      <div className="relative hidden md:block">
        <div className="sticky top-28">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-white/[0.07] bg-neutral-950">
            <AnimatePresence initial={false}>
              <motion.div
                key={it.key}
                className="absolute inset-0"
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8, ease }}
              >
                <Photo id={it.photo} alt={it.alt} w={1000} className="h-full w-full" />
              </motion.div>
            </AnimatePresence>
            <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black via-black/70 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-8">
              <it.icon className="size-6 text-brand" strokeWidth={1.4} />
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-neutral-300">{it.text}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Research page: one wide editorial row per area, image and text alternating sides. */
export function ResearchRows() {
  return (
    <div className="space-y-24 md:space-y-36">
      {RESEARCH_ITEMS.map((r, i) => {
        const papers = papersIn(r.key);
        const flip = i % 2 === 1;
        return (
          <article key={r.key} id={r.key} className="grid scroll-mt-32 items-center gap-10 md:grid-cols-12 md:gap-14">
            <Reveal className={cn("md:col-span-7", flip && "md:order-2")}>
              <div className="relative">
                <Photo id={r.photo} alt={r.alt} className="aspect-[4/3] rounded-[2rem] border border-white/[0.07] md:aspect-[5/4]" />
                <span
                  className={cn(
                    "absolute -bottom-5 grid size-16 place-items-center rounded-2xl bg-brand text-white md:size-20",
                    flip ? "right-6 md:-right-5" : "left-6 md:-left-5"
                  )}
                >
                  <r.icon className="size-7 md:size-8" strokeWidth={1.4} />
                </span>
              </div>
            </Reveal>

            <Reveal delay={0.1} className={cn("md:col-span-5", flip && "md:order-1")}>
              <p className="flex items-center gap-3 text-xs font-medium tracking-[0.2em] text-neutral-500 uppercase">
                <span className="text-brand">0{i + 1}</span>
                <span className="h-px w-8 bg-white/15" />
                {label(papers.length)}
              </p>
              <h2 className="mt-5 text-3xl leading-[1.08] text-white md:text-[2.6rem]">{r.title}</h2>
              <p className="mt-5 text-base leading-relaxed text-neutral-400">{r.text}</p>

              <ul className="mt-8 space-y-px">
                {papers.map((p) => (
                  <li key={p.title}>
                    <a
                      href={p.url}
                      target="_blank"
                      rel="noopener"
                      className="group flex gap-4 border-t border-white/[0.08] py-4 text-sm leading-snug text-neutral-300 transition-colors hover:text-white"
                    >
                      <span className="shrink-0 tabular-nums text-neutral-600">{p.year}</span>
                      <span className="flex-1">{p.title}</span>
                      <ArrowUpRight className="size-4 shrink-0 text-neutral-600 transition-colors group-hover:text-brand" />
                    </a>
                  </li>
                ))}
              </ul>

              <Link
                to={`/publications?area=${r.key}`}
                className="mt-6 inline-flex items-center gap-1.5 text-sm text-neutral-400 transition-colors hover:text-brand"
              >
                Open in publications
                <ArrowUpRight className="size-4" />
              </Link>
            </Reveal>
          </article>
        );
      })}
    </div>
  );
}
