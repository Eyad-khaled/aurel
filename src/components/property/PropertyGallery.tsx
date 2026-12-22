"use client";

import Image from "next/image";
import { Expand } from "lucide-react";
import { useCallback, useLayoutEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/motion/Reveal";
import type { Photo } from "@/types";
import { Lightbox } from "./Lightbox";

/** Editorial mosaic: every frame has its own proportion, all open the lightbox. */
const CELLS = [
  "sm:col-span-12 aspect-[16/9]",
  "sm:col-span-5 aspect-[4/5]",
  "sm:col-span-7 aspect-[4/5] sm:aspect-auto",
  "sm:col-span-7 aspect-[4/3]",
  "sm:col-span-5 aspect-[4/3] sm:aspect-auto",
];

export function PropertyGallery({ photos, title }: { photos: Photo[]; title: string }) {
  const [index, setIndex] = useState<number | null>(null);
  const close = useCallback(() => setIndex(null), []);

  // Close if Activity hides this page while the lightbox is open.
  useLayoutEffect(() => () => setIndex(null), []);

  return (
    <>
      <Reveal className="grid grid-cols-1 gap-3 sm:grid-cols-12 sm:gap-4" stagger={0.1} y={60}>
        {photos.map((photo, i) => (
          <button
            key={photo.src + i}
            type="button"
            data-reveal
            data-cursor="Expand"
            onClick={() => setIndex(i)}
            aria-label={`Open photo ${i + 1}: ${photo.alt}`}
            className={cn("group relative block overflow-hidden bg-graphite", CELLS[i % CELLS.length])}
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes={i === 0 ? "100vw" : "(min-width: 640px) 58vw, 100vw"}
              className="object-cover transition-transform duration-[1.4s] ease-[var(--ease-luxe)] group-hover:scale-[1.04]"
            />
            <span className="absolute right-4 bottom-4 flex size-10 items-center justify-center rounded-full bg-ink/50 text-ivory opacity-0 backdrop-blur transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
              <Expand strokeWidth={1.25} className="size-4" />
            </span>
          </button>
        ))}
      </Reveal>
      <Lightbox photos={photos} index={index} onChange={setIndex} onClose={close} title={title} />
    </>
  );
}
