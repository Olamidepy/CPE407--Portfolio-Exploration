import { GraduationCap } from "lucide-react";

import type { Profile } from "@/data/site";
import { cn } from "@/lib/utils";
import { BRAND_PATHS as PATHS } from "@/components/brand-paths";


export function BrandIcon({ icon, className }: { icon: Profile["icon"]; className?: string }) {
  if (icon === "futa") return <GraduationCap className={cn("size-4", className)} strokeWidth={1.6} aria-hidden />;
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={cn("size-4", className)} aria-hidden>
      <path d={PATHS[icon]} />
    </svg>
  );
}
