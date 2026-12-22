"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  type ReactNode,
} from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { MOTION_QUERIES } from "@/lib/motion";

type ScrollTarget = number | string | HTMLElement;

interface SmoothScrollApi {
  scrollTo: (target: ScrollTarget, options?: { immediate?: boolean; offset?: number }) => void;
  lock: () => void;
  unlock: () => void;
}

const SmoothScrollContext = createContext<SmoothScrollApi | null>(null);

export const useSmoothScroll = () => {
  const ctx = useContext(SmoothScrollContext);
  if (!ctx) throw new Error("useSmoothScroll must be used inside <SmoothScroll>");
  return ctx;
};

/**
 * Lenis driven by GSAP's ticker, so ScrollTrigger and Lenis share one clock.
 * Disabled for reduced-motion users (native scrolling is used instead); touch
 * devices keep native scrolling because Lenis leaves `syncTouch` off.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const lockCount = useRef(0);
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia(MOTION_QUERIES.reduced).matches) return;

    const lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 0.95, anchors: false });
    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Each route starts at the top; refresh triggers once the new layout settles.
  useEffect(() => {
    lenisRef.current?.scrollTo(0, { immediate: true, force: true });
    window.scrollTo(0, 0);
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 120);
    return () => window.clearTimeout(id);
  }, [pathname]);

  // Late-loading fonts and images shift layout; keep trigger positions honest.
  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh);
    window.addEventListener("load", refresh);
    return () => window.removeEventListener("load", refresh);
  }, []);

  const scrollTo = useCallback<SmoothScrollApi["scrollTo"]>((target, options) => {
    const lenis = lenisRef.current;
    if (lenis) {
      lenis.scrollTo(target, {
        immediate: options?.immediate,
        offset: options?.offset ?? 0,
        duration: 1.6,
        easing: (t) => 1 - Math.pow(1 - t, 4),
        force: true,
      });
      return;
    }
    const top =
      typeof target === "number"
        ? target
        : (typeof target === "string" ? document.querySelector<HTMLElement>(target) : target)
            ?.getBoundingClientRect().top ?? 0;
    window.scrollTo({
      top: typeof target === "number" ? top : top + window.scrollY + (options?.offset ?? 0),
      behavior: options?.immediate ? "auto" : "smooth",
    });
  }, []);

  const lock = useCallback(() => {
    lockCount.current += 1;
    lenisRef.current?.stop();
    document.documentElement.style.overflow = "hidden";
  }, []);

  const unlock = useCallback(() => {
    lockCount.current = Math.max(0, lockCount.current - 1);
    if (lockCount.current > 0) return;
    lenisRef.current?.start();
    document.documentElement.style.overflow = "";
  }, []);

  const api = useMemo(() => ({ scrollTo, lock, unlock }), [scrollTo, lock, unlock]);

  return <SmoothScrollContext.Provider value={api}>{children}</SmoothScrollContext.Provider>;
}
