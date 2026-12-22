import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { TransitionLink } from "./TransitionLink";

/** Understated text link with a travelling arrow. */
export function ArrowLink({
  href,
  children,
  className,
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <TransitionLink
      href={href}
      className={cn("group/al label-mono inline-flex items-center gap-3 text-ivory", className)}
    >
      <span className="link-underline pb-1">{children}</span>
      <span className="relative flex size-8 items-center justify-center overflow-hidden rounded-full border border-current/25">
        <ArrowRight
          strokeWidth={1.25}
          className="size-3.5 transition-transform duration-500 ease-[var(--ease-luxe)] group-hover/al:translate-x-8"
        />
        <ArrowRight
          strokeWidth={1.25}
          className="absolute size-3.5 -translate-x-8 transition-transform duration-500 ease-[var(--ease-luxe)] group-hover/al:translate-x-0"
        />
      </span>
    </TransitionLink>
  );
}
