"use client";

import Link from "next/link";
import type { ComponentProps, MouseEvent } from "react";
import { usePageTransition } from "@/components/layout/PageTransition";

type Props = Omit<ComponentProps<typeof Link>, "href"> & {
  href: string;
  transitionLabel?: string;
};

const isModifiedClick = (e: MouseEvent<HTMLAnchorElement>) =>
  e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0;

/** next/link with the AUREL page transition. Modified clicks behave natively. */
export function TransitionLink({ href, onClick, transitionLabel, target, ...rest }: Props) {
  const { navigate } = usePageTransition();

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented || isModifiedClick(e) || target === "_blank") return;
    e.preventDefault();
    navigate(href, transitionLabel);
  };

  return <Link href={href} target={target} onClick={handleClick} {...rest} />;
}
