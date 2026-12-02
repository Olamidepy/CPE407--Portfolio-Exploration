import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

import { ease } from "@/components/motion";
import { Badge } from "@/components/ui/badge";
import { AREAS, type Publication } from "@/data/site";
import { cn } from "@/lib/utils";

/** A slice of the abstract on a paper-like sheet that blurs and fades out at the bottom. */
function Preview({ text, venue, className }: { text: string; venue: string; className?: string }) {
  return (
    <span
      className={cn(
        "relative block overflow-hidden rounded-xl bg-[#f6f5f1] shadow-[0_18px_40px_-12px_rgba(0,0,0,0.9)] ring-1 ring-black/5 transition-all duration-500 group-hover:-translate-y-0.5 group-hover:ring-2 group-hover:ring-brand",
        className
      )}
    >
      <span className="block px-5 pt-4 pb-5">
        <span className="block truncate border-b border-neutral-300 pb-2 text-[10px] text-neutral-500 italic">{venue}</span>
        <span className="mt-3 flex items-center gap-2 text-[10px] font-semibold tracking-[0.2em] text-brand uppercase">
          <span className="h-px w-5 bg-brand" />
          Abstract
        </span>
        <span className="mt-2 block text-[13px] leading-relaxed text-neutral-800">{text}</span>
      </span>
      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-16 backdrop-blur-[2px] [mask-image:linear-gradient(to_bottom,transparent,black_75%)]"
      />
      <span aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#f6f5f1] via-[#f6f5f1]/80 to-transparent" />
    </span>
  );
}

export function PubList({ rows }: { rows: Publication[] }) {
  return (
    <ol className="border-t border-white/10" aria-live="polite">
      <AnimatePresence initial={false} mode="popLayout">
        {rows.map((p) => (
          <motion.li
            key={p.url}
            layout
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease }}
            className="border-b border-white/10"
          >
            <a
              href={p.url}
              target="_blank"
              rel="noopener"
              className="group grid grid-cols-[1fr_auto] gap-x-6 gap-y-3 py-7 md:grid-cols-[88px_1fr_auto] md:py-8 lg:grid-cols-[88px_1fr_340px_auto] lg:gap-x-8"
            >
              <span className="col-span-2 flex items-center gap-2 text-sm text-neutral-500 md:col-span-1 md:col-start-1 md:row-start-1 md:items-start md:pt-1">
                <span className="size-1.5 rounded-full bg-brand md:mt-1.5" aria-hidden />
                {p.year}
              </span>
              <span className="row-start-2 md:col-start-2 md:row-start-1">
                <span className="block text-base leading-snug font-normal text-neutral-100 transition-colors group-hover:text-white md:text-lg">
                  {p.title}
                </span>
                <span className="mt-2 block text-sm leading-relaxed text-neutral-500">
                  {p.authors}. <span className="italic">{p.venue}</span>
                </span>
                <span className="mt-4 flex flex-wrap gap-2">
                  <Badge variant="secondary" className="rounded-full font-normal text-neutral-300">{AREAS[p.area]}</Badge>
                  {p.doi && <Badge variant="outline" className="rounded-full border-white/10 font-normal text-neutral-500">DOI {p.doi}</Badge>}
                </span>
              </span>
              {p.preview && (
                <Preview
                  text={p.preview}
                  venue={p.venue}
                  className="col-span-2 h-40 md:col-span-1 md:col-start-2 md:row-start-2 lg:col-start-3 lg:row-start-1 lg:h-48"
                />
              )}
              <span className="col-start-2 row-start-2 grid size-11 place-items-center self-start rounded-full border border-white/10 text-neutral-400 transition-all duration-500 group-hover:rotate-45 group-hover:border-brand group-hover:bg-brand group-hover:text-white md:col-start-3 md:row-start-1 lg:col-start-4">
                <ArrowUpRight className="size-4" />
              </span>
            </a>
          </motion.li>
        ))}
      </AnimatePresence>
    </ol>
  );
}
