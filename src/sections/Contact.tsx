import { ArrowUpRight, Mail } from "lucide-react";

import { Reveal, SplitText } from "@/components/motion";
import { Eyebrow } from "@/components/SectionHeading";
import { BrandIcon } from "@/components/BrandIcon";
import { EMAIL, PROFILES } from "@/data/site";

export function Contact({ page }: { page?: boolean }) {
  return (
    <section id="contact" className={page ? "px-4 pt-36 pb-24 md:pt-44 md:pb-32" : "px-4 pt-26 pb-20 md:pt-36 md:pb-26"}>
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <Eyebrow>Contact</Eyebrow>
        </Reveal>
        <SplitText as={page ? "h1" : "h2"} text="Get in" muted="touch" className="text-5xl md:text-7xl" />
        <Reveal delay={0.1}>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-neutral-400 md:text-lg">
            For research collaboration, student supervision or speaking requests, reach out by email or through any of the profiles below.
          </p>
        </Reveal>

        <Reveal delay={0.15}>
          <a
            href={`mailto:${EMAIL}`}
            className="group mt-10 flex flex-col gap-5 rounded-[1.75rem] bg-brand p-6 text-white transition-colors hover:bg-brand/90 sm:flex-row sm:items-center sm:justify-between md:mt-12 md:p-8"
          >
            <span className="flex min-w-0 items-center gap-4 md:gap-5">
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-white/15">
                <Mail className="size-5" />
              </span>
              <span className="min-w-0">
                <span className="block text-sm text-white/70">Email</span>
                <span className="block truncate text-xl font-semibold tracking-tight md:text-3xl">{EMAIL}</span>
              </span>
            </span>
            <span className="inline-flex items-center gap-2 self-start rounded-full bg-black px-5 py-2.5 text-sm sm:self-auto">
              Send an email <ArrowUpRight className="size-4 transition-transform group-hover:rotate-45" />
            </span>
          </a>
        </Reveal>

        <ul className="mt-12 border-t border-white/10 md:mt-16">
          {PROFILES.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.04}>
              <li>
                <a
                  href={p.url}
                  target="_blank"
                  rel="noopener"
                  className="group relative flex items-center gap-5 overflow-hidden border-b border-white/10 px-2 py-5 md:gap-8 md:px-4 md:py-6"
                >
                  <span className="absolute inset-0 origin-bottom scale-y-0 bg-brand transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-y-100" />
                  <span className="relative grid size-11 shrink-0 place-items-center rounded-full border border-white/10 text-neutral-300 transition-colors group-hover:border-white/30 group-hover:text-white">
                    <BrandIcon icon={p.icon} />
                  </span>
                  <span className="relative flex-1 font-display text-xl font-semibold tracking-tight text-neutral-100 transition-colors group-hover:text-white md:text-3xl">
                    {p.name}
                  </span>
                  <span className="relative hidden text-sm text-neutral-500 transition-colors group-hover:text-white/80 sm:block">{p.handle}</span>
                  <ArrowUpRight className="relative size-5 text-neutral-500 transition-all duration-500 group-hover:rotate-45 group-hover:text-white" />
                </a>
              </li>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
