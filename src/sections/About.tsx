import { Award, BookOpen, Sparkles, Zap } from "lucide-react";

import { Reveal, SplitText } from "@/components/motion";
import { Eyebrow } from "@/components/SectionHeading";
import { Separator } from "@/components/ui/separator";

const DETAILS = [
  { k: "Position", v: "Lecturer and Researcher" },
  { k: "Department", v: "Computer Engineering" },
  { k: "Institution", v: "Federal University of Technology, Akure, Nigeria" },
  { k: "Qualifications", v: "B.Eng, M.Sc" },
  { k: "Interests", v: "Microwave engineering, smart systems, artificial intelligence" },
];

const RECOGNITION = [
  { icon: Award, title: "Patent, 2025", text: "Co-inventor of a smart solar energy management system registered in Nigeria." },
  { icon: Zap, title: "TETFund, 2024", text: "One-year innovation program in Abuja that produced Imole De." },
  { icon: Sparkles, title: "Africa AI Upskilling", text: "Train-the-Trainer cohort in Lagos, sponsored by Google." },
  { icon: BookOpen, title: "12 publications", text: "Journal articles and preprints from 2023 to 2026." },
];

export function About() {
  return (
    <section id="about" className="px-4 py-32 md:py-44">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <Eyebrow>About</Eyebrow>
        </Reveal>
        <SplitText
          text="Work across communication engineering and applied computing,"
          muted="from antenna design to deep learning on mobile devices."
          className="max-w-5xl text-3xl leading-[1.15] md:text-5xl lg:text-[3.4rem]"
        />

        <div className="mt-20 grid gap-16 md:mt-28 md:grid-cols-[1.15fr_0.85fr] md:gap-24">
          <Reveal className="space-y-6 text-base leading-[1.85] text-neutral-400 md:text-[17px]">
            <p>
              <span className="text-neutral-100">Engr. Olayiwola Charles Adesoba</span> is a lecturer and researcher in the
              Department of Computer Engineering at the Federal University of Technology, Akure (FUTA). The research sits in
              communication engineering, with interests in microwave engineering, smart systems and artificial intelligence.
            </p>
            <p>
              Recent work covers ultra-wideband antennas for microwave imaging, IoT systems for home control and waste
              monitoring, and lightweight deep learning models for detecting crop disease in the field. Engr. Adesoba is also a
              co-inventor of Imole De, a smart solar energy management system patented in Nigeria in 2025.
            </p>
            <p>
              Alongside teaching and supervision at FUTA, Engr. Adesoba took part in the Train-the-Trainer program of the
              Africa AI Upskilling initiative in Lagos.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <dl className="border-t border-white/10">
              {DETAILS.map((d) => (
                <div key={d.k} className="grid grid-cols-[120px_1fr] gap-4 border-b border-white/10 py-5 text-sm">
                  <dt className="text-neutral-500">{d.k}</dt>
                  <dd className="text-neutral-200">{d.v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <Separator className="my-24 md:my-32" />

        <div className="grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
          {RECOGNITION.map((r, i) => (
            <Reveal key={r.title} delay={i * 0.08} className="group">
              <r.icon className="size-6 text-neutral-300 transition-transform duration-500 group-hover:-translate-y-1" strokeWidth={1.4} />
              <h3 className="mt-6 text-lg text-white">{r.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-500">{r.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
