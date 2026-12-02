import { useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

export type LightboxItem = { src: string; caption: string };

export function Lightbox({
  items,
  index,
  onIndex,
}: {
  items: LightboxItem[];
  index: number | null;
  onIndex: (i: number | null) => void;
}) {
  const open = index !== null;
  const item = open ? items[index] : null;
  const many = items.length > 1;

  useEffect(() => {
    if (!open || !many) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") onIndex((index! + 1) % items.length);
      if (e.key === "ArrowLeft") onIndex((index! - 1 + items.length) % items.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, many, index, items.length, onIndex]);

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onIndex(null)}>
      <DialogContent className="max-h-[92vh] w-auto max-w-[94vw] gap-3 border-white/10 bg-black p-3 sm:max-w-[min(1100px,94vw)]">
        <DialogTitle className="sr-only">{item?.caption ?? "Image"}</DialogTitle>
        <DialogDescription className="sr-only">Use the arrow keys to move between images.</DialogDescription>
        {item && (
          <img key={item.src} src={item.src} alt={item.caption} className="animate-in fade-in zoom-in-95 max-h-[80vh] w-auto rounded-md object-contain duration-500" />
        )}
        <div className="flex items-center justify-between gap-4 px-1 pb-1">
          <p className="text-sm text-neutral-400">{item?.caption}</p>
          {many && (
            <div className="flex gap-2">
              <Button size="icon" variant="outline" className="rounded-full border-white/10 bg-transparent" aria-label="Previous image" onClick={() => onIndex((index! - 1 + items.length) % items.length)}>
                <ChevronLeft />
              </Button>
              <Button size="icon" variant="outline" className="rounded-full border-white/10 bg-transparent" aria-label="Next image" onClick={() => onIndex((index! + 1) % items.length)}>
                <ChevronRight />
              </Button>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
