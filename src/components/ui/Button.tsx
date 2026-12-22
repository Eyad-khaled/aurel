import type { ComponentProps, ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Magnetic } from "./Magnetic";
import { TransitionLink } from "./TransitionLink";

type Variant = "solid" | "outline" | "dark";
type Size = "md" | "lg";

interface BaseProps {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  icon?: boolean;
  magnetic?: boolean;
  className?: string;
}

type ButtonAsLink = BaseProps & { href: string; external?: boolean };
type ButtonAsButton = BaseProps &
  Omit<ComponentProps<"button">, "children" | "className"> & { href?: undefined };

export type ButtonProps = ButtonAsLink | ButtonAsButton;

const VARIANTS: Record<Variant, { base: string; fill: string }> = {
  solid: { base: "bg-ivory text-ink", fill: "bg-bronze" },
  outline: { base: "border border-ivory/25 text-ivory", fill: "bg-ivory" },
  dark: { base: "bg-ink text-ivory", fill: "bg-bronze" },
};

const HOVER_TEXT: Record<Variant, string> = {
  solid: "group-hover/btn:text-ivory",
  outline: "group-hover/btn:text-ink",
  dark: "group-hover/btn:text-ivory",
};

const SIZES: Record<Size, string> = {
  md: "h-12 px-6 gap-3",
  lg: "h-14 px-8 gap-4 sm:h-16 sm:px-10",
};

/**
 * Pill button: a fill rises from below on hover while the label rolls to a
 * duplicate. Internal hrefs use the page transition; external ones open safely.
 */
export function Button(props: ButtonProps) {
  const { children, variant = "solid", size = "md", icon = true, magnetic = true, className } = props;

  const classes = cn(
    "group/btn relative inline-flex items-center justify-center overflow-hidden rounded-full font-sans text-[0.8125rem] font-medium tracking-[0.04em] uppercase transition-colors duration-500 disabled:pointer-events-none disabled:opacity-50",
    VARIANTS[variant].base,
    SIZES[size],
    className,
  );

  const inner = (
    <>
      <span
        aria-hidden
        className={cn(
          "absolute inset-0 translate-y-full rounded-[50%_50%_0_0/100%_100%_0_0] transition-[translate,border-radius] duration-700 ease-[var(--ease-luxe)] group-hover/btn:translate-y-0 group-hover/btn:rounded-none",
          VARIANTS[variant].fill,
        )}
      />
      <span className={cn("relative block overflow-hidden transition-colors duration-500", HOVER_TEXT[variant])}>
        <span className="block transition-transform duration-500 ease-[var(--ease-luxe)] group-hover/btn:-translate-y-full">
          {children}
        </span>
        <span
          aria-hidden
          className="absolute inset-0 block translate-y-full transition-transform duration-500 ease-[var(--ease-luxe)] group-hover/btn:translate-y-0"
        >
          {children}
        </span>
      </span>
      {icon && (
        <ArrowUpRight
          aria-hidden
          strokeWidth={1.25}
          className={cn(
            "relative size-4 transition-[color,rotate] duration-500 ease-[var(--ease-luxe)] group-hover/btn:rotate-45",
            HOVER_TEXT[variant],
          )}
        />
      )}
    </>
  );

  let element: ReactNode;
  if (props.href !== undefined) {
    element = props.external ? (
      <a href={props.href} target="_blank" rel="noopener noreferrer" className={classes}>
        {inner}
      </a>
    ) : (
      <TransitionLink href={props.href} className={classes}>
        {inner}
      </TransitionLink>
    );
  } else {
    const {
      children: _c,
      variant: _v,
      size: _s,
      icon: _i,
      magnetic: _m,
      className: _cn,
      href: _h,
      type = "button",
      ...rest
    } = props;
    element = (
      <button type={type} className={classes} {...rest}>
        {inner}
      </button>
    );
  }

  return magnetic ? <Magnetic strength={0.25}>{element}</Magnetic> : element;
}
