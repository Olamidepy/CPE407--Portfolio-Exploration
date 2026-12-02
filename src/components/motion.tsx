import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { MotionConfig, motion, type HTMLMotionProps } from "motion/react";

import { cn } from "@/lib/utils";

type MotionState = { paused: boolean; toggle: () => void };
const MotionCtx = createContext<MotionState>({ paused: false, toggle: () => {} });

function initialPaused() {
  if (typeof document === "undefined") return false;
  return document.documentElement.classList.contains("no-motion");
}

export function MotionProvider({ children }: { children: ReactNode }) {
  const [paused, setPaused] = useState(initialPaused);

  useEffect(() => {
    document.documentElement.classList.toggle("no-motion", paused);
  }, [paused]);

  // Follow the OS setting until the visitor makes their own choice.
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = (e: MediaQueryListEvent) => {
      let saved: string | null = null;
      try { saved = localStorage.getItem("oca-motion"); } catch { /* storage blocked */ }
      if (saved === null) setPaused(e.matches);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const toggle = useCallback(() => {
    setPaused((p) => {
      try { localStorage.setItem("oca-motion", p ? "on" : "off"); } catch { /* storage blocked */ }
      return !p;
    });
  }, []);

  return (
    <MotionCtx.Provider value={{ paused, toggle }}>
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
