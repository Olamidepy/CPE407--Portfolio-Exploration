import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

import { Reveal } from "@/components/motion";
import { Eyebrow, SectionHeading } from "@/components/SectionHeading";
import { Lightbox } from "@/components/Lightbox";
import { cld } from "@/lib/cloudinary";
import { useContent } from "./store";
import { Rich } from "./Rich";
import type { CustomSection, PageKey, SectionItem } from "./types";

/** Cloudinary ID, or a full URL pasted by hand. */
const img = (id: string, t: string) => (/^https?:\/\//.test(id) ? id : cld(id, t));

function Paragraphs({ text, className }: { text: string; className?: string }) {
  return (
    <div className={className}>
      {text
        .split(/\n\s*\n/)
        .filter((p) => p.trim())
        .map((p, i) => (
          <p key={i} className={i ? "mt-5" : undefined}>
            <Rich text={p.trim()} />
          </p>
        ))}
    </div>
  );
}

function MaybeLink({ item, children, className }: { item: SectionItem; children: React.ReactNode; className?: string }) {
  if (!item.link) return <div className={className}>{children}</div>;
  return (
    <a href={item.link} target="_blank" rel="noopener" className={className}>
      {children}
    </a>
  );
}

function TextLayout({ s }: { s: CustomSection }) {
  const photo = s.items.find((it) => it.image);
  return (
    <div className={photo ? "grid gap-12 md:grid-cols-[0.8fr_1.2fr] md:gap-20" : undefined}>
      {photo && (
        <Reveal>
          <img src={img(photo.image, "c_fill,g_auto,w_800,h_1000")} alt={photo.title || s.title} loading="lazy" className="aspect-[4/5] w-full rounded-3xl object-cover" />
        </Reveal>
      )}
      <Reveal delay={0.1}>
        <Paragraphs text={s.body} className="max-w-3xl text-base leading-[1.85] text-neutral-400 md:text-[17px]" />
      </Reveal>
    </div>
  );
}

function CardsLayout({ s }: { s: CustomSection }) {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {s.items.map((it, i) => (
        <Reveal key={i} delay={i * 0.06}>
          <MaybeLink
            item={it}
            className="group block h-full overflow-hidden rounded-3xl border border-white/[0.07] bg-neutral-950 transition-colors duration-500 hover:border-brand/60"
          >
            {it.image && (
              <div className="aspect-[4/3] overflow-hidden bg-neutral-900">
                <img src={img(it.image, "c_fill,g_auto,w_720,h_540")} alt={it.title} loading="lazy" className="photo h-full w-full object-cover group-hover:scale-105" />
              </div>
            )}
            <div className="p-6 md:p-7">
              {it.subtitle && (
                <p className="flex items-center gap-2 text-xs tracking-[0.15em] text-neutral-500 uppercase">
                  <span className="size-1.5 bg-brand" aria-hidden />
                  {it.subtitle}
                </p>
              )}
              <h3 className="mt-4 flex items-start justify-between gap-3 text-xl leading-snug text-white">
                {it.title}
                {it.link && <ArrowUpRight className="mt-1 size-4 shrink-0 text-neutral-500 group-hover:text-brand" />}
              </h3>
              {it.text && <p className="mt-4 text-sm leading-relaxed text-neutral-500">{it.text}</p>}
            </div>
          </MaybeLink>
        </Reveal>
      ))}
    </div>
  );
}

function GalleryLayout({ s }: { s: CustomSection }) {
  const [lb, setLb] = useState<number | null>(null);
  const shots = s.items.filter((it) => it.image);
  return (
    <>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
        {shots.map((it, i) => (
          <Reveal key={i} delay={i * 0.04}>
            <button type="button" onClick={() => setLb(i)} className="group relative block aspect-[4/3] w-full overflow-hidden rounded-2xl bg-neutral-900">
              <img src={img(it.image, "c_fill,g_auto,w_700,h_525")} alt={it.title} loading="lazy" className="photo h-full w-full object-cover group-hover:scale-105" />
              {it.title && (
                <span className="absolute inset-x-0 bottom-0 bg-black/70 p-3 text-left text-xs text-neutral-200 md:text-sm">{it.title}</span>
              )}
            </button>
          </Reveal>
        ))}
      </div>
      <Lightbox items={shots.map((it) => ({ src: img(it.image, "c_limit,w_2000"), caption: it.title }))} index={lb} onIndex={setLb} />
    </>
  );
}

function TimelineLayout({ s }: { s: CustomSection }) {
  return (
    <ol className="relative max-w-3xl border-l border-white/10">
      {s.items.map((it, i) => (
        <Reveal key={i} delay={i * 0.06}>
          <li className="relative pb-10 pl-8 last:pb-0">
            <span className="absolute top-1.5 -left-[5px] size-[9px] bg-brand" aria-hidden />
            {it.subtitle && <p className="text-xs tracking-[0.15em] text-neutral-500 uppercase">{it.subtitle}</p>}
            <h3 className="mt-2 text-xl text-white">
              {it.link ? (
                <a href={it.link} target="_blank" rel="noopener" className="hover:text-brand">
                  {it.title}
                </a>
              ) : (
                it.title
              )}
            </h3>
            {it.text && <p className="mt-3 max-w-xl text-sm leading-relaxed text-neutral-500">{it.text}</p>}
          </li>
        </Reveal>
      ))}
    </ol>
  );
}

export function CustomSectionView({ s }: { s: CustomSection }) {
  return (
    <section className="border-t border-white/[0.06] px-4 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        {s.title ? (
          <SectionHeading eyebrow={s.eyebrow || " "} title={s.title} muted={s.muted || undefined} intro={s.layout !== "text" ? s.body || undefined : undefined} />
        ) : (
          s.eyebrow && (
            <Reveal>
              <Eyebrow>{s.eyebrow}</Eyebrow>
            </Reveal>
          )
        )}
        {s.layout === "text" && <TextLayout s={s} />}
        {s.layout === "cards" && <CardsLayout s={s} />}
        {s.layout === "gallery" && <GalleryLayout s={s} />}
        {s.layout === "timeline" && <TimelineLayout s={s} />}
      </div>
    </section>
  );
}

/** Sections added in the admin panel for one page, in the order they were arranged. */
export function CustomSections({ page }: { page: PageKey }) {
  const { sections } = useContent();
  const list = sections.filter((s) => s.page === page && !s.hidden);
  return (
    <>
      {list.map((s) => (
        <CustomSectionView key={s.id} s={s} />
      ))}
    </>
  );
}
