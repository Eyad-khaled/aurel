"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useCallback, useEffect, useRef, type PointerEvent } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { cn, pad } from "@/lib/utils";
import { useSmoothScroll } from "@/components/layout/SmoothScroll";
import type { Photo } from "@/types";

interface LightboxProps {
  photos: Photo[];
  index: number | null;
  onChange: (index: number) => void;
  onClose: () => void;
  title: string;
}

/**
 * Fullscreen gallery: keyboard (← → Esc), swipe, thumbnails, scroll lock and
 * focus return. Rendered closed when `index` is null.
 */
export function Lightbox({ photos, index, onChange, onClose, title }: LightboxProps) {
  const root = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const returnFocus = useRef<Element | null>(null);
  const swipeStart = useRef<number | null>(null);
  const { lock, unlock } = useSmoothScroll();
  const open = index !== null;

  const go = useCallback(
    (delta: number) => {
      if (index === null) return;
      onChange((index + delta + photos.length) % photos.length);
    },
    [index, onChange, photos.length],
  );

  useEffect(() => {
    if (!open) return;
    returnFocus.current = document.activeElement;
    lock();
    closeBtn.current?.focus();
    return () => {
      unlock();
      (returnFocus.current as HTMLElement | null)?.focus?.();
    };
  }, [open, lock, unlock]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, go, onClose]);

  useGSAP(
    () => {
      if (!open) return;
      gsap.fromTo(root.current, { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "power2.out" });
      gsap.fromTo("[data-lb-ui]", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.05, delay: 0.15 });
    },
    { scope: root, dependencies: [open] },
  );

  useGSAP(
    () => {
      if (index === null) return;
      gsap.fromTo(
        "[data-lb-image]",
        { opacity: 0, scale: 1.04 },
        { opacity: 1, scale: 1, duration: 0.9, ease: "expo.out" },
      );
    },
    { scope: root, dependencies: [index] },
  );

  if (index === null) return null;
  const photo = photos[index];

  const onPointerDown = (e: PointerEvent) => {
    swipeStart.current = e.clientX;
  };
  const onPointerUp = (e: PointerEvent) => {
    if (swipeStart.current === null) return;
    const dx = e.clientX - swipeStart.current;
    swipeStart.current = null;
    if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
  };

  return (
    <div
      ref={root}
      role="dialog"
      aria-modal="true"
      aria-label={`${title}: photo ${index + 1} of ${photos.length}`}
      data-lenis-prevent
      className="fixed inset-0 z-[105] flex flex-col bg-ink/97 backdrop-blur-md"
    >
      <div data-lb-ui className="container-x flex h-20 shrink-0 items-center justify-between">
        <p className="label-mono text-stone">
          {title} <span className="ml-3 tabular-nums text-ivory">{pad(index + 1)} / {pad(photos.length)}</span>
        </p>
        <button
          ref={closeBtn}
          type="button"
          onClick={onClose}
          aria-label="Close gallery"
          className="flex size-11 items-center justify-center rounded-full border border-ivory/20 transition-colors hover:bg-ivory hover:text-ink"
        >
          <X strokeWidth={1.25} className="size-5" />
        </button>
      </div>

      <div
        className="relative flex-1 touch-pan-y select-none"
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        data-cursor="Drag"
      >
        <div data-lb-image key={photo.src} className="absolute inset-x-[var(--gutter)] inset-y-0 sm:inset-x-24">
          <Image src={photo.src} alt={photo.alt} fill sizes="100vw" quality={85} className="object-contain" priority />
        </div>
        {(["prev", "next"] as const).map((dir) => (
          <button
            key={dir}
            type="button"
            data-lb-ui
            onClick={() => go(dir === "next" ? 1 : -1)}
            aria-label={dir === "next" ? "Next photo" : "Previous photo"}
            className={cn(
              "absolute top-1/2 hidden size-14 -translate-y-1/2 items-center justify-center rounded-full border border-ivory/20 bg-ink/40 backdrop-blur transition-colors hover:bg-ivory hover:text-ink sm:flex",
              dir === "next" ? "right-6" : "left-6",
            )}
          >
            {dir === "next" ? <ChevronRight strokeWidth={1.25} /> : <ChevronLeft strokeWidth={1.25} />}
          </button>
        ))}
      </div>

      <div data-lb-ui className="container-x flex shrink-0 flex-col gap-4 py-5">
        <p className="text-center text-sm text-ivory/60">{photo.alt}</p>
        <div className="no-scrollbar flex justify-center gap-2 overflow-x-auto">
          {photos.map((p, i) => (
            <button
              key={p.src + i}
              type="button"
              onClick={() => onChange(i)}
              aria-label={`Show photo ${i + 1}`}
              aria-current={i === index}
              className={cn(
                "relative h-14 w-20 shrink-0 overflow-hidden transition-opacity duration-500",
                i === index ? "opacity-100 outline outline-1 outline-offset-2 outline-bronze-light" : "opacity-40 hover:opacity-80",
              )}
            >
              <Image src={p.src} alt="" fill sizes="80px" className="object-cover" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
