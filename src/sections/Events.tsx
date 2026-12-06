import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { MapPin, Pause, Users, Volume2 } from "lucide-react";

import { Reveal, ease, useMotion } from "@/components/motion";
import { Lightbox } from "@/components/Lightbox";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { VIDEO } from "@/data/site";
import { useContent } from "@/content/store";
import { cld, cldVideo } from "@/lib/cloudinary";
import { cn } from "@/lib/utils";

export function EventVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const { paused } = useMotion();
  const [inView, setInView] = useState(false);
  const [withSound, setWithSound] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.35 });
    io.observe(v);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const v = ref.current;
    if (!v || withSound) return;
    if (inView && !paused) {
      v.preload = "auto";
      v.play().catch(() => {});
    } else v.pause();
  }, [inView, paused, withSound]);

  const toggleSound = () => {
    const v = ref.current;
    if (!v) return;
    if (withSound) {
      v.pause();
      v.muted = true;
      setWithSound(false);
    } else {
      v.muted = false;
      v.currentTime = 0;
      v.play().catch(() => {});
      setWithSound(true);
    }
  };

  return (
    <div className="relative aspect-video overflow-hidden rounded-[1.75rem] border border-white/[0.07] bg-neutral-950">
      <video
        ref={ref}
        muted
        loop
        playsInline
        preload="none"
        poster={cldVideo(`${VIDEO}.jpg`, "so_2,f_auto,q_auto,c_fill,w_1280,h_720")}
        className="h-full w-full object-cover"
      >
        <source src={cldVideo(`${VIDEO}.mp4`, "q_auto,c_limit,w_1280")} type="video/mp4" />
      </video>
      <Button onClick={toggleSound} size="sm" className="absolute bottom-4 left-4 rounded-full px-4">
        {withSound ? <Pause /> : <Volume2 />}
        {withSound ? "Pause" : "Watch with sound"}
      </Button>
    </div>
  );
}

export function EventCards() {
  const { events: EVENTS } = useContent();
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {EVENTS.map((e, i) => (
        <Reveal key={e.title + i} delay={i * 0.08}>
          <article className="group h-full overflow-hidden rounded-3xl border border-white/[0.07] bg-neutral-950 transition-colors duration-500 hover:border-brand/60">
            <div className="aspect-[4/3] overflow-hidden bg-neutral-900">
              <img src={cld(e.image, "c_fill,g_auto,w_720,h_540")} alt={e.title} loading="lazy" className="photo h-full w-full object-cover group-hover:scale-105" />
            </div>
            <div className="p-6 md:p-7">
              <p className="flex items-center gap-2 text-xs tracking-[0.15em] text-neutral-500 uppercase">
                <span className="size-1.5 bg-brand" aria-hidden />
                {e.kind}
              </p>
              <h3 className="mt-4 text-xl leading-snug text-white">{e.title}</h3>
              <p className="mt-2 flex items-center gap-1.5 text-sm text-neutral-400">
                <MapPin className="size-3.5" /> {e.place}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-neutral-500">{e.text}</p>
              <p className="mt-4 text-xs text-neutral-600">{e.partners}</p>
            </div>
          </article>
        </Reveal>
      ))}
    </div>
  );
}

export function LagosFeature() {
  const { events, text: t } = useContent();
  const ev = events[0];
  if (!ev) return null;
  return (
    <div className="grid items-center gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16">
      <Reveal>
        <EventVideo />
      </Reveal>
      <Reveal delay={0.1}>
        <div className="flex flex-wrap gap-2">
          <Badge variant="outline" className="rounded-full border-white/10 px-3 py-1 font-normal text-neutral-400">
            <MapPin /> {ev.place}
          </Badge>
          <Badge variant="outline" className="rounded-full border-brand/50 px-3 py-1 font-normal text-neutral-300">
            <Users /> {t["events.feature.badge"]}
          </Badge>
        </div>
        <h3 className="mt-6 text-3xl leading-tight text-white md:text-4xl">{t["events.feature.title"]}</h3>
        <p className="mt-6 text-base leading-[1.85] text-neutral-400">{ev.text}</p>
        <p className="mt-6 text-sm text-neutral-500">Partners: {ev.partners}</p>
      </Reveal>
    </div>
  );
}

type Span = { c: 1 | 2 | 4; r: 1 | 2 };

/**
 * Spans that tile a grid of `cols` columns with no holes, whatever the number of photos.
 * Full blocks use an editorial pattern; the remainder is laid out to close the last row.
 */
function tile(n: number, cols: 2 | 4): Span[] {
  const out: Span[] = [];
  if (cols === 2) {
    for (let i = 0; i < n; i++) out.push(i % 3 === 0 && !(i === n - 2) ? { c: 2, r: 1 } : { c: 1, r: 1 });
    return out;
  }
  const blocks: Span[][] = [
    [{ c: 2, r: 1 }, { c: 1, r: 2 }, { c: 1, r: 1 }, { c: 1, r: 1 }, { c: 1, r: 1 }, { c: 1, r: 1 }],
    [{ c: 1, r: 2 }, { c: 1, r: 1 }, { c: 2, r: 1 }, { c: 1, r: 1 }, { c: 1, r: 1 }, { c: 1, r: 1 }],
  ];
  const full = Math.floor(n / 6);
  for (let b = 0; b < full; b++) out.push(...blocks[b % 2]);
  const rest: Record<number, Span[]> = {
    0: [],
    1: [{ c: 4, r: 1 }],
    2: [{ c: 2, r: 1 }, { c: 2, r: 1 }],
    3: [{ c: 2, r: 1 }, { c: 1, r: 1 }, { c: 1, r: 1 }],
    4: [{ c: 1, r: 1 }, { c: 1, r: 1 }, { c: 1, r: 1 }, { c: 1, r: 1 }],
    5: [{ c: 2, r: 1 }, { c: 1, r: 1 }, { c: 1, r: 1 }, { c: 2, r: 1 }, { c: 2, r: 1 }],
  };
  out.push(...rest[n % 6]);
  return out;
}

const MOBILE: Record<string, string> = { "1x1": "", "2x1": "col-span-2" };
const DESKTOP: Record<string, string> = {
  "1x1": "md:col-span-1 md:row-span-1",
  "2x1": "md:col-span-2 md:row-span-1",
  "4x1": "md:col-span-4 md:row-span-1",
  "1x2": "md:col-span-1 md:row-span-2",
};

function crop(sp: Span) {
  if (sp.r === 2) return "c_fill,g_auto,w_520,h_1000";
  if (sp.c === 4) return "c_fill,g_auto,w_1600,h_460";
  if (sp.c === 2) return "c_fill,g_auto,w_1000,h_480";
  return "c_fill,g_auto,w_520,h_480";
}

export function Gallery({ limit }: { limit?: number }) {
  const { gallery: GALLERY, albums } = useContent();
  const [set, setSet] = useState("all");
  const [lb, setLb] = useState<number | null>(null);
  const used = new Set(GALLERY.map((g) => g.set));
  const filters = [{ key: "all", label: "All" }, ...albums.filter((a) => used.has(a.key))];
  const shots = GALLERY.filter((g) => set === "all" || g.set === set).slice(0, limit);
  const lbItems = shots.map((s) => ({ src: cld(s.id, "c_limit,w_2000"), caption: s.caption }));
  const desk = tile(shots.length, 4);
  const mob = tile(shots.length, 2);

  return (
    <>
      {!limit && (
        <Reveal className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter gallery">
          {filters.map(({ key: k, label }) => (
            <Button
              key={k}
              size="sm"
              variant={set === k ? "default" : "outline"}
              aria-pressed={set === k}
              onClick={() => setSet(k)}
              className={set === k ? "rounded-full bg-brand px-4 text-white hover:bg-brand/90" : "rounded-full border-white/10 bg-transparent px-4 text-neutral-400"}
            >
              {label}
            </Button>
          ))}
        </Reveal>
      )}
      <motion.div layout className="grid auto-rows-[170px] grid-cols-2 gap-3 md:auto-rows-[230px] md:grid-cols-4 md:gap-4">
        <AnimatePresence mode="popLayout">
          {shots.map((s, i) => (
            <motion.button
              layout
              key={s.id + i}
              type="button"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.6, ease, delay: i * 0.03 }}
              onClick={() => setLb(i)}
              className={cn(
                "group relative overflow-hidden rounded-2xl bg-neutral-900 text-left",
                MOBILE[`${mob[i].c}x${mob[i].r}`],
                DESKTOP[`${desk[i].c}x${desk[i].r}`]
              )}
            >
              <img
                src={cld(s.id, crop(desk[i]))}
                alt={s.caption}
                loading="lazy"
                className="photo h-full w-full object-cover group-hover:scale-105"
              />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent p-4 pt-10 text-xs text-neutral-200 transition-opacity duration-500 md:text-sm md:opacity-0 md:group-hover:opacity-100">
                {s.caption}
              </span>
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>
      <Lightbox items={lbItems} index={lb} onIndex={setLb} />
    </>
  );
}
