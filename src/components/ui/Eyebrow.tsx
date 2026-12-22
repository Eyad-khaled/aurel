import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Monospaced section label: `(01) — Philosophy`. */
export function Eyebrow({
  index,
  children,
  className,
}: {
  index?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <p className={cn("label-mono flex items-center gap-3 text-stone", className)}>
      {index && <span className="text-bronze-light">({index})</span>}
      <span aria-hidden className="h-px w-8 bg-current opacity-40" />
      <span>{children}</span>
    </p>
  );
}
