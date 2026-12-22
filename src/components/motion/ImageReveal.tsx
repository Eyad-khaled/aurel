"use client";

import Image, { type ImageProps } from "next/image";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { MOTION_QUERIES } from "@/lib/motion";
import { cn } from "@/lib/utils";

type Direction = "up" | "down" | "left" | "right";

const CLIP_FROM: Record<Direction, string> = {
  up: "inset(100% 0% 0% 0%)",
  down: "inset(0% 0% 100% 0%)",
  left: "inset(0% 0% 0% 100%)",
  right: "inset(0% 100% 0% 0%)",
};

interface ImageRevealProps extends Omit<ImageProps, "fill" | "className"> {
  className?: string;
  imageClassName?: string;
  direction?: Direction;
  /** Adds a scroll-scrubbed vertical drift to the photograph. */
  parallax?: number;
  delay?: number;
}

/**
 * A photograph that is unveiled by a clip-path wipe while the image inside
 * settles from a slight zoom. Optional parallax drift once revealed.
 */
export function ImageReveal({
  className,
  imageClassName,
  direction = "up",
  parallax = 0,
  delay = 0,
  alt,
  sizes = "100vw",
  ...imageProps
}: ImageRevealProps) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const img = el.querySelector("[data-reveal-img]");
      const mm = gsap.matchMedia();

      mm.add(MOTION_QUERIES.motion, () => {
        gsap
          .timeline({ scrollTrigger: { trigger: el, start: "top 90%", once: true }, delay })
          .fromTo(
            el,
            { clipPath: CLIP_FROM[direction] },
            { clipPath: "inset(0% 0% 0% 0%)", duration: 1.5, ease: "expo.inOut" },
          )
          .from(img, { scale: 1.3, duration: 2, ease: "expo.out" }, 0.1);

        if (parallax) {
          gsap.fromTo(
            el.querySelector("[data-reveal-parallax]"),
            { yPercent: -parallax },
            {
              yPercent: parallax,
              ease: "none",
              scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
            },
          );
        }
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className={cn("relative overflow-hidden bg-graphite", className)}>
      <div
        data-reveal-parallax
        className="absolute inset-0"
        style={parallax ? { top: `-${parallax}%`, bottom: `-${parallax}%` } : undefined}
      >
        <div data-reveal-img className="relative h-full w-full">
          <Image fill alt={alt} sizes={sizes} className={cn("object-cover", imageClassName)} {...imageProps} />
        </div>
      </div>
    </div>
  );
}
