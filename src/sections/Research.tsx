import { ArrowUpRight, Brain, Building2, Cpu, RadioTower, ScanEye } from "lucide-react";

import { Reveal } from "@/components/motion";
import { SectionHeading } from "@/components/SectionHeading";
import { Card, CardContent } from "@/components/ui/card";
import { PUBLICATIONS, type AreaKey } from "@/data/site";
import { cn } from "@/lib/utils";

const ITEMS: { key: AreaKey; icon: typeof Cpu; title: string; text: string }[] = [
  {
    key: "microwave",
    icon: RadioTower,
    title: "Microwave engineering and antennas",
    text: "Ultra-wideband antenna design, input impedance and radiation pattern studies, with applications in microwave imaging for breast cancer detection.",
  },
  {
    key: "smart",
    icon: Cpu,
    title: "Smart systems and IoT",
    text: "Connected systems built on NodeMCU and Firebase, including home control and real-time waste monitoring.",
  },
  {
    key: "ai",
    icon: Brain,
    title: "Artificial intelligence for agriculture",
    text: "Convolutional and attention-based models for tomato and maize disease detection, designed to run on mobile devices.",
  },
  {
    key: "integrity",
    icon: ScanEye,
    title: "Information integrity",
    text: "Ensemble learning methods for detecting fake news and limiting the spread of misinformation.",
  },
  {
    key: "adoption",
    icon: Building2,
    title: "Technology adoption",
    text: "How digital technology affects the performance of small and medium enterprises in Ondo State.",
  },
];

export function Research({ onPick }: { onPick: (k: AreaKey) => void }) {
  const count = (k: AreaKey) => PUBLICATIONS.filter((p) => p.area === k).length;
  return (
    <section id="research" className="px-4 py-32 md:py-44">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Research" title="Areas of" muted="research" />
        <div className="grid gap-4 md:grid-cols-6">
          {ITEMS.map((it, i) => (
            <Reveal key={it.key} delay={(i % 3) * 0.08} className={cn(i < 3 ? "md:col-span-2" : "md:col-span-3")}>
              <Card className="group relative h-full gap-0 overflow-hidden rounded-3xl border-white/[0.07] bg-neutral-950 py-0 transition-colors duration-500 hover:border-white/20 hover:bg-neutral-900/70">
                <CardContent className="flex h-full flex-col p-8 md:p-9">
                  <div className="flex items-start justify-between">
                    <it.icon className="size-7 text-neutral-300 transition-transform duration-700 group-hover:scale-110" strokeWidth={1.3} />
                    <span className="text-xs text-neutral-600">0{i + 1}</span>
                  </div>
                  <h3 className="mt-16 text-xl leading-snug text-white">{it.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-neutral-500">{it.text}</p>
                  <button
                    type="button"
                    onClick={() => onPick(it.key)}
                    className="mt-8 inline-flex items-center gap-1.5 self-start text-sm text-neutral-300 transition-colors hover:text-white"
                  >
                    {count(it.key)} {count(it.key) === 1 ? "paper" : "papers"}
                    <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
