"use client";

import { useRouter } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { gsap } from "@/lib/gsap";
import { experience } from "@/lib/experience-store";
import { prefersReducedMotion } from "@/lib/motion";
import { useSmoothScroll } from "./SmoothScroll";

interface TransitionApi {
  navigate: (href: string, label?: string) => void;
}

const TransitionContext = createContext<TransitionApi | null>(null);

export const usePageTransition = () => {
  const ctx = useContext(TransitionContext);
  if (!ctx) throw new Error("usePageTransition must be used inside <PageTransition>");
  return ctx;
};

const ROUTE_LABELS: Record<string, string> = {
  "": "Home",
  properties: "Properties",
  locations: "Locations",
  about: "About",
  insights: "Insights",
  contact: "Contact",
};

const labelFor = (pathname: string) => {
  const segments = pathname.split("/").filter(Boolean);
  const last = segments.at(-1) ?? "";
  if (segments.length <= 1) return ROUTE_LABELS[last] ?? last;
  return last.replace(/-/g, " ");
};

/**
 * Cover → navigate → reveal. The cover panel wipes up from the bottom, the route
 * changes underneath it, then the panel exits through the top. The whole round
 * trip stays around a second so navigation never feels sluggish.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const router = useRouter();
  const { scrollTo } = useSmoothScroll();
  const overlayRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLSpanElement>(null);
  const pendingPath = useRef<string | null>(null);
  const busy = useRef(false);
  const fallbackTimer = useRef<number | undefined>(undefined);
  const [label, setLabel] = useState("");

  const reveal = useCallback(() => {
    const overlay = overlayRef.current;
    if (pendingPath.current === null) return;
    window.clearTimeout(fallbackTimer.current);
    pendingPath.current = null;
    if (!overlay) return;

    gsap
      .timeline({
        onComplete: () => {
          gsap.set(overlay, { visibility: "hidden" });
          busy.current = false;
        },
      })
      .add(() => experience.setCovering(false), 0.15)
      .to(overlay, { clipPath: "inset(0% 0% 100% 0%)", duration: 0.85, ease: "expo.inOut" }, 0.05)
      .to(overlay.querySelector("[data-transition-label]"), { yPercent: -60, opacity: 0, duration: 0.5, ease: "power3.in" }, 0);
  }, []);

  const navigate = useCallback<TransitionApi["navigate"]>(
    (href, customLabel) => {
      const url = new URL(href, window.location.href);
      if (url.origin !== window.location.origin) {
        window.location.href = href;
        return;
      }
      const target = url.pathname + url.search + url.hash;

      if (url.pathname === window.location.pathname) {
        if (url.hash && url.search === window.location.search) {
          scrollTo(url.hash);
          return;
        }
        router.push(target, { scroll: false });
        if (!url.hash && url.search === window.location.search) scrollTo(0);
        return;
      }

      if (busy.current) return;
      const overlay = overlayRef.current;
      if (!overlay || prefersReducedMotion()) {
        router.push(target);
        return;
      }

      busy.current = true;
      pendingPath.current = url.pathname;
      setLabel(customLabel ?? labelFor(url.pathname));
      router.prefetch(target);

      gsap.set(overlay, { visibility: "visible", clipPath: "inset(100% 0% 0% 0%)" });
      gsap.set(overlay.querySelector("[data-transition-label]"), { yPercent: 60, opacity: 0 });
      gsap.set(lineRef.current, { scaleX: 0 });

      gsap
        .timeline({
          onComplete: () => {
            experience.setCovering(true);
            router.push(target);
            // Safety net: never leave the cover up if a navigation stalls.
            fallbackTimer.current = window.setTimeout(reveal, 4000);
            // Reveal once the new URL is committed and has had a frame to paint.
            const started = performance.now();
            const waitForCommit = () => {
              if (pendingPath.current !== url.pathname) return;
              if (window.location.pathname === url.pathname) {
                requestAnimationFrame(() => requestAnimationFrame(reveal));
                return;
              }
              if (performance.now() - started < 4000) requestAnimationFrame(waitForCommit);
            };
            requestAnimationFrame(waitForCommit);
          },
        })
        .to(overlay, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.7, ease: "expo.inOut" })
        .to(overlay.querySelector("[data-transition-label]"), { yPercent: 0, opacity: 1, duration: 0.45, ease: "expo.out" }, 0.25)
        .to(lineRef.current, { scaleX: 1, duration: 0.5, ease: "power2.inOut" }, 0.2);
    },
    [router, scrollTo, reveal],
  );

  useEffect(() => () => window.clearTimeout(fallbackTimer.current), []);

  const api = useMemo(() => ({ navigate }), [navigate]);

  return (
    <TransitionContext.Provider value={api}>
      {children}
      <div
        ref={overlayRef}
        aria-hidden
        className="invisible fixed inset-0 z-[95] flex items-center justify-center bg-coal"
        style={{ clipPath: "inset(100% 0% 0% 0%)" }}
      >
        <div data-transition-label className="flex flex-col items-center gap-5 text-ivory">
          <span className="label-mono text-stone">AUREL — Now entering</span>
          <span className="display-md capitalize italic">{label}</span>
          <span className="relative block h-px w-40 overflow-hidden bg-ivory/15">
            <span ref={lineRef} className="absolute inset-0 origin-left bg-bronze" />
          </span>
        </div>
      </div>
    </TransitionContext.Provider>
  );
}
