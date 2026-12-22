/** Shared motion vocabulary, so timing stays consistent across the site. */
export const EASE = {
  luxe: "expo.out",
  soft: "power3.out",
  sharp: "power4.inOut",
  inOut: "expo.inOut",
} as const;

export const DURATION = {
  fast: 0.6,
  base: 1.1,
  slow: 1.6,
} as const;

/** gsap.matchMedia conditions used by every animated component. */
export const MOTION_QUERIES = {
  motion: "(prefers-reduced-motion: no-preference)",
  reduced: "(prefers-reduced-motion: reduce)",
  desktop: "(min-width: 1024px)",
  finePointer: "(hover: hover) and (pointer: fine)",
} as const;

export const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia(MOTION_QUERIES.reduced).matches;

/** Rough signal for devices that should skip expensive scroll effects. */
export const isLowPowerDevice = () => {
  if (typeof window === "undefined") return false;
  const cores = navigator.hardwareConcurrency ?? 8;
  const small = window.matchMedia("(max-width: 767px)").matches;
  return cores <= 4 || small;
};
