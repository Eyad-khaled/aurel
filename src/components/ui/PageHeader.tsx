import type { ReactNode } from "react";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { Reveal } from "@/components/motion/Reveal";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { cn } from "@/lib/utils";
import type { Photo } from "@/types";
import { Eyebrow } from "./Eyebrow";

/** Shared inner-page opener: eyebrow, oversized serif title, intro and optional photo band. */
export function PageHeader({
  eyebrow,
  title,
  intro,
  meta,
  image,
  className,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  meta?: ReactNode;
  image?: Photo;
  className?: string;
}) {
  return (
    <header data-section={eyebrow} className={cn("relative pt-[calc(var(--nav-h)+4rem)] sm:pt-[calc(var(--nav-h)+6rem)]", className)}>
      <div className="container-x">
        <Reveal y={16}>
          <Eyebrow className="mb-10">{eyebrow}</Eyebrow>
        </Reveal>
        <SplitReveal as="h1" trigger="load" type="lines" delay={0.15} className="display-xl max-w-[14ch] text-balance">
          {title}
        </SplitReveal>
        {(intro || meta) && (
          <Reveal className="mt-12 grid grid-cols-12 gap-x-6 gap-y-8 border-t border-ivory/12 pt-8 sm:mt-16" delay={0.3}>
            {intro && (
              <div data-reveal className="col-span-12 max-w-xl text-pretty text-[1.0625rem] leading-relaxed text-ivory/65 md:col-span-7">
                {intro}
              </div>
            )}
            {meta && (
              <div data-reveal className="col-span-12 md:col-span-4 md:col-start-9">
                {meta}
              </div>
            )}
          </Reveal>
        )}
      </div>
      {image && (
        <div className="container-x mt-16 sm:mt-24">
          <ImageReveal src={image.src} alt={image.alt} priority parallax={10} className="aspect-[16/10] sm:aspect-[21/9]" />
        </div>
      )}
    </header>
  );
}
