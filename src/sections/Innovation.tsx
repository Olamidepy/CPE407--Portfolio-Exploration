import { useState } from "react";
import { Download, Expand } from "lucide-react";

import { Reveal, SplitText } from "@/components/motion";
import { Eyebrow } from "@/components/SectionHeading";
import { Lightbox, type LightboxItem } from "@/components/Lightbox";
import { Button } from "@/components/ui/button";
import { cld } from "@/lib/cloudinary";

const FACTS = [
  { k: "Title", v: "Smart Solar Energy Management System" },
  { k: "Type", v: "Business method patent, Federal Republic of Nigeria" },
  { k: "Reference", v: "NG/PT/NC/O/2025/17496" },
  { k: "Granted", v: "27 May 2025" },
  { k: "Inventors", v: "Folasade Dahunsi, Olaide Agbolade, Olayiwola Adesoba, Charles Udekwe" },
];

const IMAGES: LightboxItem[] = [
  { src: cld("v1796223839/IMG_4775.jpg", "c_limit,w_2000"), caption: "Imole De" },
  { src: "./patent-certificate.jpg", caption: "Certificate of registration, 2025" },
  { src: cld("v1796223839/IMG_4868", "c_limit,w_2000"), caption: "Imole De at the exhibition" },
  { src: cld("v1796223837/IMG_3321.jpg", "c_limit,w_2000"), caption: "TETFund innovation program, Abuja, 2024" },
];

export function Innovation() {
  const [lb, setLb] = useState<number | null>(null);

  return (
    <section id="innovation" className="border-y border-white/[0.06] bg-neutral-950 px-4 py-32 md:py-44">
      <div className="mx-auto grid max-w-6xl items-center gap-16 md:grid-cols-2 md:gap-24">
        <Reveal>
          <button
            type="button"
            onClick={() => setLb(0)}
            className="group relative block aspect-[4/5] w-full overflow-hidden rounded-[2rem] bg-neutral-900"
            aria-label="Open the Imole De photo"
          >
            <img
              src={cld("v1796223839/IMG_4775.jpg", "c_fill,g_auto,w_900,h_1125")}
              alt="The Imole De smart solar energy management system"
              loading="lazy"
              className="mono-img h-full w-full object-cover group-hover:scale-[1.03]"
            />
            <span className="absolute bottom-5 left-5 inline-flex items-center gap-2 rounded-full bg-black/60 px-4 py-2 text-xs text-neutral-200 backdrop-blur-md">
              <Expand className="size-3.5" /> Hover for colour, click to enlarge
            </span>
          </button>
        </Reveal>

        <div>
          <Reveal>
            <Eyebrow>Innovation and patent</Eyebrow>
          </Reveal>
          <SplitText text="Imole De" className="text-5xl md:text-7xl" />
          <Reveal delay={0.1}>
            <p className="mt-4 text-sm text-neutral-500">Yoruba for "the light has come"</p>
            <p className="mt-8 text-base leading-[1.85] text-neutral-400 md:text-[17px]">
              A smart solar energy management system developed by a FUTA team during a one-year TETFund innovation program
              in Abuja in 2024. The system was registered as a patent by the Federal Republic of Nigeria in 2025.
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <dl className="mt-10 border-t border-white/10">
              {FACTS.map((f) => (
                <div key={f.k} className="grid grid-cols-[100px_1fr] gap-4 border-b border-white/10 py-4 text-sm">
                  <dt className="text-neutral-500">{f.k}</dt>
                  <dd className="text-neutral-200">{f.v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={0.2} className="mt-10 flex flex-wrap gap-3">
            <Button size="lg" className="rounded-full px-6" onClick={() => setLb(1)}>
              <Expand /> View certificate
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-full border-white/15 bg-transparent px-6">
              <a href="./docs/imole-de-patent-certificate.pdf" target="_blank" rel="noopener">
                <Download /> Download PDF
              </a>
            </Button>
          </Reveal>

          <Reveal delay={0.25} className="mt-12 grid grid-cols-3 gap-3">
            {[1, 2, 3].map((i) => (
              <button
                key={i}
                type="button"
                onClick={() => setLb(i)}
                className="group aspect-square overflow-hidden rounded-2xl bg-neutral-900"
                aria-label={`Open ${IMAGES[i].caption}`}
              >
                <img
                  src={i === 1 ? "./patent-certificate-sm.jpg" : IMAGES[i].src.replace("c_limit,w_2000", "c_fill,g_auto,w_400,h_400")}
                  alt={IMAGES[i].caption}
                  loading="lazy"
                  className="mono-img h-full w-full object-cover group-hover:scale-105"
                />
              </button>
            ))}
          </Reveal>
        </div>
      </div>
      <Lightbox items={IMAGES} index={lb} onIndex={setLb} />
    </section>
  );
}
