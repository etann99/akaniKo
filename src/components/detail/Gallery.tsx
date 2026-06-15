import { useState } from "react";
import { Maximize } from "lucide-react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { t } from "@/lib/i18n";

export function Gallery({ images, title }: { images: string[]; title: string }) {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="grid grid-cols-4 grid-rows-2 gap-2 overflow-hidden rounded-lg">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="relative col-span-4 row-span-2 aspect-[16/9] overflow-hidden md:col-span-3"
          style={{ backgroundColor: "var(--surface)" }}
        >
          <img
            src={images[active]}
            alt={title}
            className="h-full w-full object-cover"
          />
          <span
            className="absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] uppercase tracking-wider backdrop-blur"
            style={{
              backgroundColor: "color-mix(in oklab, var(--bg) 85%, transparent)",
              color: "var(--accent)",
              border: "1px solid var(--line)",
            }}
          >
            <Maximize className="h-3 w-3" />
            {t.gallery_fullscreen}
          </span>
        </button>
        <div className="col-span-4 row-span-2 hidden grid-rows-2 gap-2 md:grid">
          {images.slice(1, 5).map((src, i) => (
            <button
              key={src}
              type="button"
              onClick={() => setActive(i + 1)}
              className={`relative overflow-hidden ${i >= 2 ? "hidden" : ""}`}
              style={{ backgroundColor: "var(--surface)" }}
            >
              <img
                src={src}
                alt=""
                className="h-full w-full object-cover transition-transform hover:scale-105"
              />
            </button>
          ))}
        </div>
      </div>

      <div className="mt-2 flex gap-2 overflow-x-auto pb-1">
        {images.map((src, i) => (
          <button
            key={src}
            type="button"
            onClick={() => setActive(i)}
            className="relative h-16 w-24 shrink-0 overflow-hidden rounded border transition-all"
            style={{
              borderColor: active === i ? "var(--accent)" : "var(--line)",
              opacity: active === i ? 1 : 0.45,
              boxShadow: active === i ? "0 0 8px var(--accent-glow)" : "none",
            }}
          >
            <img src={src} alt="" className="h-full w-full object-cover" />
          </button>
        ))}
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-5xl border-none bg-transparent p-0 shadow-none">
          <img src={images[active]} alt={title} className="w-full rounded-lg" />
        </DialogContent>
      </Dialog>
    </>
  );
}
