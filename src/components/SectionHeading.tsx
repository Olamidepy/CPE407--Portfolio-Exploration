import { Reveal, SplitText } from "@/components/motion";
import { cn } from "@/lib/utils";

/** Small label with the thin blue rule used across the site. */
export function Eyebrow({ children, className }: { children: string; className?: string }) {
  return (
    <p className={cn("mb-6 flex items-center gap-3 text-xs font-medium tracking-[0.2em] text-neutral-400 uppercase", className)}>
      <span className="h-px w-10 bg-brand" />
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  muted,
  intro,
  className,
}: {
  eyebrow: string;
  title: string;
  muted?: string;
  intro?: string;
  className?: string;
}) {
  return (
    <div className={cn("mb-12 max-w-3xl md:mb-16", className)}>
      <Reveal>
        <Eyebrow>{eyebrow}</Eyebrow>
      </Reveal>
      <SplitText text={title} muted={muted} className="text-4xl leading-[1.05] md:text-[3.5rem]" />
      {intro && (
        <Reveal delay={0.15}>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-neutral-400 md:text-lg">{intro}</p>
        </Reveal>
      )}
    </div>
  );
}

/** Title block at the top of every inner page. */
export function PageHeader({ eyebrow, title, muted, intro }: { eyebrow: string; title: string; muted?: string; intro?: string }) {
  return (
    <header className="relative border-b border-white/[0.07] px-4 pt-36 pb-16 md:pt-44 md:pb-20">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <Eyebrow>{eyebrow}</Eyebrow>
        </Reveal>
        <SplitText as="h1" text={title} muted={muted} className="max-w-4xl text-5xl leading-[1.02] md:text-7xl" />
        {intro && (
          <Reveal delay={0.2}>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-neutral-400 md:text-lg">{intro}</p>
          </Reveal>
        )}
      </div>
      <span className="absolute bottom-0 left-0 h-px w-24 bg-brand md:w-40" aria-hidden />
    </header>
  );
}

/** Black and blue stat tiles, laid out like a checkerboard on both 2 and 4 columns. */
const TILE = [
  "bg-neutral-950",
  "bg-brand text-white",
  "bg-brand text-white md:bg-neutral-950 md:text-foreground",
  "bg-neutral-950 md:bg-brand md:text-white",
];

export function StatTiles({ items }: { items: { value: string; label: string }[] }) {
  return (
    <div className="grid grid-cols-2 overflow-hidden rounded-2xl border border-white/[0.07] md:grid-cols-4">
      {items.slice(0, 4).map((s, i) => (
        <Reveal key={s.label} delay={i * 0.06} className={cn("flex min-h-40 flex-col justify-between p-6 md:min-h-48 md:p-7", TILE[i])}>
          <p className="text-4xl font-semibold tracking-tight md:text-5xl">{s.value}</p>
          <p className="text-sm opacity-75">{s.label}</p>
        </Reveal>
      ))}
    </div>
  );
}
