import { Reveal } from "@/components/motion";
import { Eyebrow, PageHeader } from "@/components/SectionHeading";
import { Innovation } from "@/sections/Innovation";
import { useContent } from "@/content/store";

export default function InnovationPage() {
  const { text: t, innovationSteps: STEPS } = useContent();
  return (
    <>
      <PageHeader
        eyebrow="Innovation"
        title={t["innovation.title"]}
        muted={t["innovation.muted"]}
        intro={t["innovation.intro"]}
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
              <Reveal key={s.title + i} delay={i * 0.08} className="bg-black p-7 md:p-9">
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
