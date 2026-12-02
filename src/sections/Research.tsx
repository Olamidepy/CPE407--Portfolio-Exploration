import { useState } from "react";
import { Link } from "react-router";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

import { Reveal, ease } from "@/components/motion";
import { PUBLICATIONS, type AreaKey } from "@/data/site";
import { cn } from "@/lib/utils";

type Item = { key: AreaKey; title: string; short: string; text: string; tags: string[] };

export const RESEARCH_ITEMS: Item[] = [
  {
    key: "microwave",
    title: "Microwave engineering and antennas",
    short: "UWB antennas for microwave imaging",
    text: "Ultra-wideband antenna design, with studies of input impedance and radiation pattern. The main application is microwave imaging for early breast cancer detection, using directional antennas modelled in CST Microwave Studio.",
    tags: ["UWB antennas", "Microwave imaging", "CST Microwave Studio", "Radiation pattern"],
  },
  {
    key: "smart",
    title: "Smart systems and IoT",
    short: "Connected devices that solve local problems",
    text: "Low-cost connected systems built on NodeMCU and Firebase: home control, real-time waste monitoring and fingerprint-based attendance. The same thinking led to Imole De, a patented smart solar energy management system.",
    tags: ["ESP32", "NodeMCU", "Firebase", "GSM alerts", "Biometrics"],
  },
  {
    key: "ai",
    title: "Applied artificial intelligence",
    short: "Crop disease detection and health risk models",
    text: "Deep learning models for tomato and maize leaf disease detection, including lightweight attention-based networks that run on mobile phones in the field. Recent work extends to machine learning for malaria risk assessment.",
    tags: ["CNNs", "Transfer learning", "Knowledge distillation", "Mobile deployment"],
  },
  {
    key: "integrity",
    title: "Information integrity",
    short: "Detecting fake news with ensemble learning",
    text: "Ensemble learning methods that combine several classifiers to detect fake news more reliably, as part of wider work on limiting the spread of digital misinformation.",
    tags: ["Ensemble learning", "BERT", "Naive Bayes", "LIAR dataset"],
  },
  {
    key: "adoption",
    title: "Technology adoption",
    short: "Digital tools and small business performance",
    text: "A study of how digital technology adoption affects the performance of small and medium enterprises in the food, drink and beverage industries in Ondo State, Nigeria.",
    tags: ["SMEs", "Digital adoption", "Survey research", "Ondo State"],
  },
];

const papersIn = (k: AreaKey) => PUBLICATIONS.filter((p) => p.area === k);
const label = (n: number) => `${n} ${n === 1 ? "paper" : "papers"}`;

/** Typographic panel for an area: large index number, paper count and topic tags. */
function AreaPanel({ index, item, className }: { index: number; item: Item; className?: string }) {
  const n = papersIn(item.key).length;
  return (
    <div className={cn("relative flex flex-col justify-between overflow-hidden rounded-[2rem] border border-white/[0.07] bg-neutral-950 p-7 md:p-9", className)}>
      <span className="absolute top-0 left-0 h-1 w-20 bg-brand" aria-hidden />
      <div className="flex items-start justify-between gap-6">
        <span className="text-[5.5rem] leading-none font-semibold tracking-tighter text-white/[0.08] md:text-[8rem]">0{index + 1}</span>
        <span className="mt-3 text-right">
          <span className="block text-4xl font-semibold tracking-tight text-white md:text-5xl">{n}</span>
          <span className="text-sm text-neutral-500">{n === 1 ? "paper" : "papers"}</span>
        </span>
      </div>
      <ul className="mt-10 flex flex-wrap gap-2">
        {item.tags.map((t) => (
          <li key={t} className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-neutral-300">
            {t}
          </li>
        ))}
      </ul>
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
    <div className="grid gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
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

      <div className="relative hidden lg:block">
        <div className="sticky top-28">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={it.key}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease }}
            >
              <AreaPanel index={active} item={it} className="min-h-[26rem]" />
              <p className="mt-6 max-w-md text-sm leading-relaxed text-neutral-400">{it.text}</p>
            </motion.div>
          </AnimatePresence>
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
          <article key={r.key} id={r.key} className="grid scroll-mt-32 items-center gap-10 lg:grid-cols-12 lg:gap-16">
            <Reveal className={cn("lg:col-span-5", flip && "lg:order-2")}>
              <div>
                <AreaPanel index={i} item={r} className="min-h-72 md:min-h-[24rem]" />
              </div>
            </Reveal>

            <Reveal delay={0.1} className={cn("lg:col-span-7", flip && "lg:order-1")}>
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
                className="mt-4 inline-flex items-center gap-1.5 py-2 text-sm text-neutral-400 transition-colors hover:text-brand"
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
