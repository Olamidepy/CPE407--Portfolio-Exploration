import { Download } from "lucide-react";

import { Reveal } from "@/components/motion";
import { Eyebrow, PageHeader } from "@/components/SectionHeading";
import { EDUCATION, EXPERIENCE, MEMBERSHIPS, SKILLS } from "@/data/site";
import { cld } from "@/lib/cloudinary";
import { HERO_IMAGE } from "@/data/site";

function Timeline({ items }: { items: { title: string; sub: string; years: string; text?: string }[] }) {
  return (
    <ol className="relative border-l border-white/10">
      {items.map((it, i) => (
        <Reveal key={it.title + it.years} delay={i * 0.06}>
          <li className="relative pb-10 pl-8 last:pb-0">
            <span className="absolute top-1.5 -left-[5px] size-[9px] bg-brand" aria-hidden />
            <p className="text-xs tracking-[0.15em] text-neutral-500 uppercase">{it.years}</p>
            <h3 className="mt-2 text-xl text-white">{it.title}</h3>
            <p className="mt-1 text-sm text-neutral-400">{it.sub}</p>
            {it.text && <p className="mt-3 max-w-xl text-sm leading-relaxed text-neutral-500">{it.text}</p>}
          </li>
        </Reveal>
      ))}
    </ol>
  );
}

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title="Engr. Olayiwola"
        muted="Charles Adesoba"
        intro="Lecturer and researcher, Department of Computer Engineering, Federal University of Technology, Akure."
      />

      <section className="px-4 py-20 md:py-28">
        <div className="mx-auto grid max-w-6xl gap-14 md:grid-cols-[0.8fr_1.2fr] md:gap-20">
          <Reveal>
            <div className="sticky top-28 overflow-hidden rounded-3xl bg-neutral-900">
              <img src={cld(HERO_IMAGE, "c_fill,g_auto,w_800,h_1000")} alt="Engr. O. C. Adesoba" className="aspect-[4/5] w-full object-cover" />
              <div className="flex items-center justify-between border-t border-white/10 bg-neutral-950 px-5 py-4 text-sm">
                <span className="text-neutral-400">Akure, Nigeria</span>
                <span className="flex items-center gap-2 text-neutral-200">
                  <span className="size-1.5 rounded-full bg-brand" /> COREN registered
                </span>
              </div>
            </div>
          </Reveal>

          <div>
            <Reveal className="space-y-6 text-base leading-[1.85] text-neutral-400 md:text-[17px]">
              <p>
                <span className="text-neutral-100">Engr. Olayiwola Charles Adesoba</span> is a lecturer and researcher in the
                Department of Computer Engineering at the Federal University of Technology, Akure (FUTA). The research sits in
                communication engineering, with interests in microwave engineering, smart systems and artificial intelligence.
              </p>
              <p>
                Engr. Adesoba holds an M.Sc. in Wireless Mobile Communication Systems Engineering from the University of
                Greenwich, completed with Distinction, and a B.Eng. in Electrical and Electronics Engineering from FUTA. Before
                joining the academic staff in 2023, Engr. Adesoba worked as a System Programmer at the university from 2020 and
                still serves as a Senior System Programmer.
              </p>
              <p>
                Recent work covers ultra-wideband antennas for microwave imaging, IoT systems for homes, waste monitoring and
                attendance, and deep learning models for crop disease and malaria risk. Engr. Adesoba is a co-inventor of Imole
                De, a smart solar energy management system patented in Nigeria in 2025, and a registered engineer with COREN.
              </p>
              <a
                href="./Adesoba-CV.pdf"
                download="Engr-O-C-Adesoba-CV.pdf"
                className="inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-brand/90"
              >
                Download CV <Download className="size-4" />
              </a>
            </Reveal>

            <div className="mt-20">
              <Reveal>
                <Eyebrow>Education</Eyebrow>
              </Reveal>
              <Timeline items={EDUCATION.map((e) => ({ title: e.degree, sub: e.school, years: e.years, text: e.note }))} />
            </div>

            <div className="mt-20">
              <Reveal>
                <Eyebrow>Appointments</Eyebrow>
              </Reveal>
              <Timeline items={EXPERIENCE.map((e) => ({ title: e.role, sub: e.org, years: e.years, text: e.text }))} />
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-white/[0.07] bg-neutral-950 px-4 py-20 md:py-28">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <Eyebrow>Professional registration</Eyebrow>
          </Reveal>
          <div className="grid gap-4 md:grid-cols-3">
            {MEMBERSHIPS.map((m, i) => (
              <Reveal key={m.body} delay={i * 0.06}>
                <div className={i === 0 ? "h-full rounded-3xl bg-brand p-7 text-white" : "h-full rounded-3xl border border-white/10 p-7"}>
                  <p className={i === 0 ? "text-sm text-white/75" : "text-sm text-neutral-500"}>Since {m.year}</p>
                  <h3 className="mt-2 text-lg leading-snug">{m.status}</h3>
                  <p className={i === 0 ? "mt-2 text-sm text-white/80" : "mt-2 text-sm text-neutral-400"}>{m.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-20 md:py-28">
        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[0.8fr_1.2fr] md:gap-20">
          <Reveal>
            <Eyebrow>Skills and tools</Eyebrow>
            <h2 className="text-3xl leading-tight md:text-4xl">Expertise</h2>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-neutral-500">
              Areas of technical skill drawn from teaching, research and the professional record.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <ul className="flex flex-wrap gap-2">
              {SKILLS.map((s) => (
                <li key={s} className="rounded-full border border-white/10 px-4 py-2 text-sm text-neutral-300 transition-colors hover:border-brand hover:text-white">
                  {s}
                </li>
              ))}
            </ul>
            <p className="mt-10 flex items-center gap-2 text-sm text-neutral-500">
              Secondary education: Federal Government College, Ikirun
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
