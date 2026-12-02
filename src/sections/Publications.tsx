import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, FileText, Search } from "lucide-react";

import { Reveal, ease } from "@/components/motion";
import { SectionHeading } from "@/components/SectionHeading";
import { BrandIcon } from "@/components/BrandIcon";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AREAS, PUBLICATIONS, type AreaKey } from "@/data/site";

export function Publications({ area, setArea }: { area: AreaKey | "all"; setArea: (a: AreaKey | "all") => void }) {
  const [q, setQ] = useState("");

  const counts = useMemo(() => {
    const c: Partial<Record<AreaKey, number>> = {};
    PUBLICATIONS.forEach((p) => (c[p.area] = (c[p.area] ?? 0) + 1));
    return c;
  }, []);

  const rows = PUBLICATIONS.filter((p) => {
    const hay = `${p.title} ${p.authors} ${p.venue} ${p.year ?? ""}`.toLowerCase();
    return (area === "all" || p.area === area) && (!q || hay.includes(q.trim().toLowerCase()));
  });

  const filters: [AreaKey | "all", string, number][] = [
    ["all", "All", PUBLICATIONS.length],
    ...(Object.keys(AREAS) as AreaKey[]).filter((k) => counts[k]).map((k) => [k, AREAS[k], counts[k]!] as [AreaKey, string, number]),
  ];

  return (
    <section id="publications" className="px-4 py-32 md:py-44">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading eyebrow="Publications" title="Selected" muted="publications" className="mb-0 md:mb-0" />
          <Reveal className="relative w-full md:w-80">
            <Search className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-neutral-500" />
            <Input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search title, author or journal"
              aria-label="Search publications"
              className="h-11 rounded-full border-white/10 bg-neutral-950 pl-11"
            />
          </Reveal>
        </div>

        <Reveal className="mt-12 mb-10 flex flex-wrap gap-2" role="group" aria-label="Filter by research area">
          {filters.map(([k, label, n]) => (
            <Button
              key={k}
              size="sm"
              variant={area === k ? "default" : "outline"}
              aria-pressed={area === k}
              onClick={() => setArea(k)}
              className={area === k ? "rounded-full px-4" : "rounded-full border-white/10 bg-transparent px-4 text-neutral-400"}
            >
              {label}
              <span className="text-[11px] opacity-50">{n}</span>
            </Button>
          ))}
        </Reveal>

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
                  className="group grid grid-cols-[1fr_auto] gap-x-6 gap-y-3 py-8 transition-colors md:grid-cols-[88px_1fr_auto] md:py-9"
                >
                  <span className="col-span-2 text-sm text-neutral-500 md:col-span-1 md:pt-1">
                    {p.year ?? <FileText className="size-4" aria-label="Year to be confirmed" />}
                  </span>
                  <span>
                    <span className="block text-base font-normal leading-snug text-neutral-100 transition-colors group-hover:text-white md:text-lg">
                      {p.title}
                    </span>
                    <span className="mt-2 block text-sm leading-relaxed text-neutral-500">
                      {p.authors}. <span className="italic">{p.venue}</span>
                    </span>
                    <span className="mt-4 flex flex-wrap gap-2">
                      <Badge variant="secondary" className="rounded-full font-normal text-neutral-300">{AREAS[p.area]}</Badge>
                      {p.doi && <Badge variant="outline" className="rounded-full border-white/10 font-normal text-neutral-500">DOI {p.doi}</Badge>}
                      {p.pending && <Badge variant="outline" className="rounded-full border-dashed border-white/15 font-normal text-neutral-500">Details to follow</Badge>}
                    </span>
                  </span>
                  <span className="row-start-2 grid size-11 place-items-center self-start rounded-full border border-white/10 text-neutral-400 transition-all duration-500 group-hover:rotate-45 group-hover:border-white group-hover:bg-white group-hover:text-black md:row-start-auto">
                    <ArrowUpRight className="size-4" />
                  </span>
                </a>
              </motion.li>
            ))}
          </AnimatePresence>
        </ol>
        {rows.length === 0 && <p className="py-12 text-neutral-500">No publication matches that search.</p>}

        <Reveal className="mt-14 flex flex-wrap gap-3">
          <Button asChild variant="outline" className="rounded-full border-white/15 bg-transparent px-5">
            <a href="https://scholar.google.com/citations?user=-TW3JmAAAAAJ&hl=en" target="_blank" rel="noopener">
              <BrandIcon icon="scholar" /> Google Scholar
            </a>
          </Button>
          <Button asChild variant="outline" className="rounded-full border-white/15 bg-transparent px-5">
            <a href="https://www.researchgate.net/profile/Olayiwola-Adesoba" target="_blank" rel="noopener">
              <BrandIcon icon="researchgate" /> ResearchGate
            </a>
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
