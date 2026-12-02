import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { MotionConfig, motion, type HTMLMotionProps } from "motion/react";

import { cn } from "@/lib/utils";

type MotionState = { paused: boolean };
const MotionCtx = createContext<MotionState>({ paused: false });

const QUERY = "(prefers-reduced-motion: reduce)";

/** Follows the visitor's reduced-motion setting. Animations switch off when it is on. */
export function MotionProvider({ children }: { children: ReactNode }) {
  const [paused, setPaused] = useState(() => typeof window !== "undefined" && window.matchMedia(QUERY).matches);

  useEffect(() => {
    const mq = window.matchMedia(QUERY);
    const onChange = (e: MediaQueryListEvent) => setPaused(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("no-motion", paused);
  }, [paused]);

  return (
    <MotionCtx.Provider value={{ paused }}>
      <MotionConfig reducedMotion={paused ? "always" : "never"}>{children}</MotionConfig>
    </MotionCtx.Provider>
  );
}

export const useMotion = () => useContext(MotionCtx);

export const ease = [0.16, 1, 0.3, 1] as const;

/** Fades and lifts its children into place the first time they scroll into view. */
export function Reveal({ className, delay = 0, y = 28, ...props }: HTMLMotionProps<"div"> & { delay?: number; y?: number }) {
  const { paused } = useMotion();
  return (
    <motion.div
      className={className}
      initial={paused ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.9, ease, delay }}
      {...props}
    />
  );
}

/** Heading whose words rise in one after another. Screen readers get the plain text. */
export function SplitText({
  text,
  as: Tag = "h2",
  className,
  delay = 0,
  muted,
  breakMuted = false,
}: {
  text: string;
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  delay?: number;
  muted?: string;
  breakMuted?: boolean;
}) {
  const { paused } = useMotion();
  const main = text.split(" ");
  const rest = muted ? muted.split(" ") : [];

  const word = (w: string, i: number, dim: boolean) => (
    <span key={`${dim}-${i}`} aria-hidden className="inline-block overflow-hidden pb-[0.14em] -mb-[0.14em] align-top">
      <motion.span
        className={cn("inline-block", dim && "text-neutral-500")}
        initial={paused ? false : { y: "110%" }}
        whileInView={{ y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease, delay: delay + (dim ? main.length + i : i) * 0.06 }}
      >
        {w}
      </motion.span>
    </span>
  );
  const join = (ws: string[], dim: boolean) => ws.flatMap((w, i) => (i ? [" ", word(w, i, dim)] : [word(w, i, dim)]));

  return (
    <Tag className={className} aria-label={muted ? `${text} ${muted}` : text}>
      {join(main, false)}
      {muted && (breakMuted ? <span className="block">{join(rest, true)}</span> : <> {join(rest, true)}</>)}
    </Tag>
  );
}
