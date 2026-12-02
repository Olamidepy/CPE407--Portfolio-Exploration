import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { MapPin, Pause, Users, Volume2 } from "lucide-react";

import { Reveal, ease, useMotion } from "@/components/motion";
import { SectionHeading } from "@/components/SectionHeading";
import { Lightbox } from "@/components/Lightbox";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { GALLERY, SETS, VIDEO, type GallerySet } from "@/data/site";
import { cld, cldVideo } from "@/lib/cloudinary";
import { cn } from "@/lib/utils";

function EventVideo() {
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
        className="h-full w-full object-cover grayscale-[0.35]"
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

export function Events() {
  const [set, setSet] = useState<"all" | GallerySet>("all");
  const [lb, setLb] = useState<number | null>(null);
  const shots = GALLERY.filter((g) => set === "all" || g.set === set);
  const lbItems = shots.map((s) => ({ src: cld(s.id, "c_limit,w_2000"), caption: s.caption }));

  return (
    <section id="events" className="px-4 py-32 md:py-44">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Events" title="Training and" muted="outreach" />

        <div className="grid items-center gap-12 md:grid-cols-[1.25fr_0.75fr] md:gap-16">
          <Reveal>
            <EventVideo />
          </Reveal>
          <Reveal delay={0.1}>
            <div className="flex flex-wrap gap-2">
              <Badge variant="outline" className="rounded-full border-white/10 px-3 py-1 font-normal text-neutral-400">
                <MapPin /> Lagos, Nigeria
              </Badge>
              <Badge variant="outline" className="rounded-full border-white/10 px-3 py-1 font-normal text-neutral-400">
                <Users /> Train-the-Trainer
              </Badge>
            </div>
            <h3 className="mt-6 text-3xl leading-tight text-white md:text-4xl">Africa AI Upskilling Program</h3>
            <p className="mt-6 text-base leading-[1.85] text-neutral-400">
              A Train-the-Trainer session sponsored by Google in collaboration with the AIM and Fate foundations. The program trains educators to teach practical AI skills in their
              own institutions.
            </p>
            <p className="mt-6 text-sm text-neutral-500">Partners: Google, AIM Foundation, Fate Foundation</p>
          </Reveal>
        </div>

        <div className="mt-28 flex flex-col justify-between gap-6 md:mt-36 md:flex-row md:items-end">
          <Reveal>
            <h3 className="text-3xl text-white md:text-4xl">Gallery</h3>
          </Reveal>
          <Reveal className="flex flex-wrap gap-2" role="group" aria-label="Filter gallery">
            {(Object.keys(SETS) as ("all" | GallerySet)[]).map((k) => (
              <Button
                key={k}
                size="sm"
                variant={set === k ? "default" : "outline"}
                aria-pressed={set === k}
                onClick={() => setSet(k)}
                className={set === k ? "rounded-full px-4" : "rounded-full border-white/10 bg-transparent px-4 text-neutral-400"}
              >
                {SETS[k]}
              </Button>
            ))}
          </Reveal>
        </div>

        <motion.div layout className="mt-10 grid auto-rows-[170px] grid-flow-dense grid-cols-2 gap-3 md:auto-rows-[230px] md:grid-cols-4 md:gap-4">
          <AnimatePresence mode="popLayout">
            {shots.map((s, i) => (
              <motion.button
                layout
                key={s.id}
                type="button"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.6, ease, delay: i * 0.03 }}
                onClick={() => setLb(i)}
                className={cn(
                  "group relative overflow-hidden rounded-2xl bg-neutral-900 text-left",
                  s.span === "wide" && "col-span-2",
                  s.span === "tall" && "row-span-2"
                )}
              >
                <img
                  src={cld(s.id, s.span === "wide" ? "c_fill,g_auto,w_900,h_480" : s.span === "tall" ? "c_fill,g_auto,w_480,h_960" : "c_fill,g_auto,w_520,h_480")}
                  alt={s.caption}
                  loading="lazy"
                  className="mono-img h-full w-full object-cover group-hover:scale-105"
                />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent p-4 pt-10 text-xs text-neutral-200 transition-opacity duration-500 md:text-sm md:opacity-0 md:group-hover:opacity-100">
                  {s.caption}
                </span>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
      <Lightbox items={lbItems} index={lb} onIndex={setLb} />
    </section>
  );
}
