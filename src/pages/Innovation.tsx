import { Reveal } from "@/components/motion";
import { Eyebrow, PageHeader } from "@/components/SectionHeading";
import { Innovation } from "@/sections/Innovation";

const STEPS = [
  { when: "2024", title: "TETFund innovation program, Abuja", text: "A one-year program with Innov8 Tech Hub in which the FUTA team designed and built the system." },
  { when: "2024", title: "Prototype and exhibition", text: "Imole De shown as a working smart solar energy management system." },
  { when: "27 May 2025", title: "Patent granted", text: "Registered by the Federal Republic of Nigeria under reference NG/PT/NC/O/2025/17496." },
];

export default function InnovationPage() {
  return (
    <>
      <PageHeader
        eyebrow="Innovation"
        title="From research"
        muted="to a patent"
        intro="Imole De is a smart solar energy management system developed by a FUTA team, with Engr. Adesoba as one of four inventors."
      />
      <div className="pt-16 md:pt-20">
        <Innovation />
      </div>
      <section className="px-4 py-24 md:py-32">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <Eyebrow>Timeline</Eyebrow>
          </Reveal>
          <ol className="mt-4 grid gap-px overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.07] md:grid-cols-3">
            {STEPS.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.08} className="bg-black p-7 md:p-9">
                <li>
                  <p className="text-sm text-brand">{s.when}</p>
                  <h3 className="mt-6 text-xl text-white">{s.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-neutral-500">{s.text}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
