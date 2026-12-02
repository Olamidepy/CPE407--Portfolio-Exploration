import { Link } from "react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { Reveal } from "@/components/motion";
import { SectionHeading, StatTiles } from "@/components/SectionHeading";
import { PubList } from "@/components/PubList";
import { Button } from "@/components/ui/button";
import { Hero } from "@/sections/Hero";
import { ResearchIndex } from "@/sections/Research";
import { Innovation } from "@/sections/Innovation";
import { Gallery, LagosFeature } from "@/sections/Events";
import { HERO_IMAGE, METRICS, PUBLICATIONS } from "@/data/site";
import { cld } from "@/lib/cloudinary";

function MoreLink({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <Link to={to} className="group inline-flex shrink-0 items-center gap-2 py-1 text-sm whitespace-nowrap text-neutral-300 transition-colors hover:text-white">
      {children}
      <span className="grid size-8 place-items-center rounded-full border border-white/15 transition-colors group-hover:border-brand group-hover:bg-brand">
        <ArrowRight className="size-4" />
      </span>
    </Link>
  );
}

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* Short introduction */}
      <section className="px-4 pt-24 pb-16 md:pt-32 md:pb-20">
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[0.8fr_1.2fr] md:gap-20">
          <Reveal>
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-white/[0.07] bg-neutral-900">
              <img src={cld(HERO_IMAGE, "c_fill,g_face,w_800,h_1000")} alt="Engr. O.C Adesoba" loading="lazy" className="h-full w-full object-cover" />
              <span className="absolute top-0 left-0 h-1 w-24 bg-brand" aria-hidden />
            </div>
          </Reveal>
          <div className="flex flex-col justify-center">
            <SectionHeading
              eyebrow="About"
              title="Engineer, lecturer"
              muted="and researcher"
              className="mb-8 md:mb-10"
            />
            <Reveal delay={0.1}>
              <p className="text-base leading-[1.85] text-neutral-400 md:text-[17px]">
                Engr. Olayiwola Charles Adesoba lectures in the Department of Computer Engineering at the Federal University of
                Technology, Akure. He holds an M.Sc. in Wireless Mobile Communication Systems Engineering from the University of
                Greenwich, earned with Distinction, and is a COREN registered electrical engineer.
              </p>
              <p className="mt-5 text-base leading-[1.85] text-neutral-400 md:text-[17px]">
                His work runs from ultra-wideband antennas for microwave imaging to IoT systems and deep learning for crop
                disease detection. He is a co-inventor of Imole De, a patented smart solar energy management system.
              </p>
            </Reveal>
            <Reveal delay={0.15} className="mt-8">
              <MoreLink to="/about">Full biography and qualifications</MoreLink>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="px-4 pb-24 md:pb-32">
        <div className="mx-auto max-w-6xl">
          <StatTiles
            items={[
              { value: String(METRICS.publications), label: "Publications" },
              { value: String(METRICS.citations), label: "Citations" },
              { value: String(METRICS.hIndex), label: "h-index" },
              { value: "1", label: "Granted patent" },
            ]}
          />
        </div>
      </section>

      {/* Research */}
      <section className="border-t border-white/[0.06] px-4 py-24 md:py-32">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading eyebrow="Research" title="Five areas," muted="one practical aim" className="mb-0 md:mb-0" />
            <Reveal>
              <MoreLink to="/research">All research</MoreLink>
            </Reveal>
          </div>
          <div className="mt-14 md:mt-20">
            <ResearchIndex />
          </div>
        </div>
      </section>

      <Innovation />

      {/* Latest publications */}
      <section className="px-4 py-24 md:py-32">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading eyebrow="Publications" title="Recent" muted="papers" className="mb-0 md:mb-0" />
            <Reveal>
              <MoreLink to="/publications">All {PUBLICATIONS.length} publications</MoreLink>
            </Reveal>
          </div>
          <div className="mt-12">
            <PubList rows={PUBLICATIONS.slice(0, 4)} />
          </div>
        </div>
      </section>

      {/* Events */}
      <section className="border-t border-white/[0.06] px-4 py-24 md:py-32">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading eyebrow="Talks and events" title="Training" muted="and outreach" className="mb-0 md:mb-0" />
            <Reveal>
              <MoreLink to="/events">All events</MoreLink>
            </Reveal>
          </div>
          <div className="mt-14">
            <LagosFeature />
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="px-4 pb-24 md:pb-32">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading eyebrow="Gallery" title="In" muted="pictures" className="mb-0 md:mb-0" />
            <Reveal>
              <MoreLink to="/gallery">Open gallery</MoreLink>
            </Reveal>
          </div>
          <Gallery limit={5} />
        </div>
      </section>

      {/* Contact band */}
      <section className="px-4 pb-24 md:pb-32">
        <Reveal className="mx-auto flex max-w-6xl flex-col gap-8 rounded-[2rem] bg-brand p-8 text-white md:flex-row md:items-center md:justify-between md:p-14">
          <div>
            <p className="text-sm text-white/70">Collaboration, supervision or speaking</p>
            <h2 className="mt-3 text-3xl leading-tight md:text-5xl">Let us work together.</h2>
            <a href="mailto:ocadesoba@gmail.com" className="mt-4 inline-block py-1 text-base text-white/85 underline-offset-4 hover:underline md:text-lg">
              ocadesoba@gmail.com
            </a>
          </div>
          <Button asChild size="lg" className="rounded-full bg-black px-7 text-white hover:bg-neutral-900">
            <Link to="/contact">
              Get in touch <ArrowUpRight />
            </Link>
          </Button>
        </Reveal>
      </section>
    </>
  );
}
