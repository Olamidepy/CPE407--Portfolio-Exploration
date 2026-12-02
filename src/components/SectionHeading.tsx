import { Reveal, SplitText } from "@/components/motion";
import { cn } from "@/lib/utils";

export function Eyebrow({ children, className }: { children: string; className?: string }) {
  return (
    <p className={cn("mb-6 flex items-center gap-3 text-xs font-medium tracking-[0.2em] text-neutral-500 uppercase", className)}>
      <span className="h-px w-8 bg-neutral-700" />
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  muted,
  intro,
  className,
}: {
  eyebrow: string;
  title: string;
  muted?: string;
  intro?: string;
  className?: string;
}) {
  return (
    <div className={cn("mb-12 max-w-3xl md:mb-20", className)}>
      <Reveal>
        <Eyebrow>{eyebrow}</Eyebrow>
      </Reveal>
      <SplitText text={title} muted={muted} className="text-4xl leading-[1.05] md:text-[3.5rem]" />
      {intro && (
        <Reveal delay={0.15}>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-neutral-400 md:text-lg">{intro}</p>
        </Reveal>
      )}
    </div>
  );
}
