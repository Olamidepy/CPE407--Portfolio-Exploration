import { useMemo, useState } from "react";
import { useSearchParams } from "react-router";
import { Search } from "lucide-react";

import { Reveal } from "@/components/motion";
import { PageHeader, StatTiles } from "@/components/SectionHeading";
import { PubList } from "@/components/PubList";
import { BrandIcon } from "@/components/BrandIcon";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AREAS, type AreaKey } from "@/data/site";
import { useContent } from "@/content/store";

export default function PublicationsPage() {
  const { text: t, metrics: METRICS, publications, profiles } = useContent();
  const PUBLICATIONS = useMemo(() => [...publications].sort((a, b) => b.year - a.year), [publications]);
  const scholar = profiles.find((p) => p.icon === "scholar")?.url;
  const rg = profiles.find((p) => p.icon === "researchgate")?.url;
  const [params, setParams] = useSearchParams();
  const fromUrl = params.get("area");
  const area: AreaKey | "all" = fromUrl && fromUrl in AREAS ? (fromUrl as AreaKey) : "all";
  const [q, setQ] = useState("");

  const setArea = (k: AreaKey | "all") => setParams(k === "all" ? {} : { area: k }, { replace: true, preventScrollReset: true });

  const counts = useMemo(() => {
    const c: Partial<Record<AreaKey, number>> = {};
    PUBLICATIONS.forEach((p) => (c[p.area] = (c[p.area] ?? 0) + 1));
    return c;
  }, [PUBLICATIONS]);

  const rows = PUBLICATIONS.filter((p) => {
    const hay = `${p.title} ${p.authors} ${p.venue} ${p.year}`.toLowerCase();
    return (area === "all" || p.area === area) && (!q || hay.includes(q.trim().toLowerCase()));
  });

  const filters: [AreaKey | "all", string, number][] = [
    ["all", "All", PUBLICATIONS.length],
    ...(Object.keys(AREAS) as AreaKey[]).filter((k) => counts[k]).map((k) => [k, AREAS[k], counts[k]!] as [AreaKey, string, number]),
  ];

  return (
    <>
      <PageHeader
        eyebrow="Publications"
        title={t["publications.title"]}
        muted={t["publications.muted"]}
        intro={t["publications.intro"]}
      />

      <section className="px-4 pt-16 md:pt-20">
        <div className="mx-auto max-w-6xl">
          <StatTiles
            items={[
              { value: String(METRICS.publications), label: "Publications" },
              { value: String(METRICS.citations), label: "Citations on Google Scholar" },
              { value: String(METRICS.hIndex), label: "h-index" },
              { value: String(METRICS.i10), label: "i10-index" },
            ]}
          />
          <p className="mt-4 text-xs text-neutral-600">Metrics from Google Scholar, {METRICS.asOf}.</p>
        </div>
      </section>

      <section className="px-4 py-20 md:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <Reveal className="flex flex-wrap gap-2" role="group" aria-label="Filter by research area">
              {filters.map(([k, label, n]) => (
                <Button
                  key={k}
                  size="sm"
                  variant={area === k ? "default" : "outline"}
                  aria-pressed={area === k}
                  onClick={() => setArea(k)}
                  className={area === k ? "rounded-full bg-brand px-4 text-white hover:bg-brand/90" : "rounded-full border-white/10 bg-transparent px-4 text-neutral-400"}
                >
                  {label}
                  <span className="text-[11px] opacity-60">{n}</span>
                </Button>
              ))}
            </Reveal>
            <Reveal className="relative w-full shrink-0 md:w-72">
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

          <div className="mt-10">
            <PubList rows={rows} />
            {rows.length === 0 && <p className="py-12 text-neutral-500">No publication matches that search.</p>}
          </div>

          <Reveal className="mt-10 flex flex-wrap gap-3">
            <Button asChild variant="outline" className="rounded-full border-white/15 bg-transparent px-5 hover:border-brand">
              <a href={scholar} target="_blank" rel="noopener">
                <BrandIcon icon="scholar" /> Google Scholar
              </a>
            </Button>
            <Button asChild variant="outline" className="rounded-full border-white/15 bg-transparent px-5 hover:border-brand">
              <a href={rg} target="_blank" rel="noopener">
                <BrandIcon icon="researchgate" /> ResearchGate
              </a>
            </Button>
          </Reveal>
        </div>
      </section>
    </>
  );
}
