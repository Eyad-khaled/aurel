import type { ReactNode } from "react";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { cn } from "@/lib/utils";
import { Eyebrow } from "./Eyebrow";

/** Eyebrow + editorial serif heading + optional aside, on the 12-column grid. */
export function SectionHeading({
  index,
  eyebrow,
  title,
  aside,
  className,
  titleClassName,
  as = "h2",
}: {
  index?: string;
  eyebrow: string;
  title: ReactNode;
  aside?: ReactNode;
  className?: string;
  titleClassName?: string;
  as?: "h1" | "h2" | "h3";
}) {
  return (
    <div className={cn("grid grid-cols-12 gap-x-6 gap-y-8", className)}>
      <div className="col-span-12 lg:col-span-8">
        <Eyebrow index={index} className="mb-8">
          {eyebrow}
        </Eyebrow>
        <SplitReveal as={as} className={cn("display-lg text-balance", titleClassName)}>
          {title}
        </SplitReveal>
      </div>
      {aside && (
        <div className="col-span-12 self-end lg:col-span-4 lg:pb-3">{aside}</div>
      )}
    </div>
  );
}
